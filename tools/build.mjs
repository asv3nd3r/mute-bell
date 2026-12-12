import { build } from 'esbuild'
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'
import { basename } from 'node:path'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'
process.chdir(fileURLToPath(new URL('../', import.meta.url)))
const read = (file) => fs.readFileSync(file, 'utf-8')
const encode = (bytes, type) => 'data:' + type + ';base64,' + bytes.toString('base64')
const data = (file, type) => encode(fs.readFileSync(file), type)
const mode = process.argv.includes('--qa')
const site = process.argv.includes('--site')
if (mode && site) throw Error('The debug build must stay local')
if (site) {
  fs.mkdirSync('docs/assets', { recursive: true })
  fs.mkdirSync('docs/audio', { recursive: true })
  fs.writeFileSync('docs/.nojekyll', '')
}
function publish(file, bytes) {
  fs.writeFileSync('docs/' + file, bytes)
  const version = createHash('sha256').update(bytes).digest('hex').slice(0, 12)
  return './' + file + '?v=' + version
}

// Keep the original PNGs as sources. Building also works on a machine
// without the optional WebP encoder, using the original bytes in that case.
let webp = true
const textures = []
function artwork(file) {
  const image = (bytes, ext) => {
    if (!site) return encode(bytes, 'image/' + ext)
    const url = publish('assets/' + basename(file, '.png') + '.' + ext, bytes)
    if (basename(file) !== 'title.png') textures.push(url)
    return url
  }
  if (webp) {
    try {
      const options = site ? ['-q', '89', '-sharp_yuv'] : ['-lossless', '-exact']
      const bytes = execFileSync(
        'cwebp',
        ['-quiet', ...options, '-m', '4', '-mt', '-metadata', 'icc', file, '-o', '-'],
        { maxBuffer: 16 * 1024 * 1024 },
      )
      return image(bytes, 'webp')
    } catch (err) {
      if (err.code !== 'ENOENT') throw err
      webp = false
      console.warn('cwebp not installed. Using original PNGs.')
    }
  }
  return image(fs.readFileSync(file), 'png')
}

// Keep megabytes of media out of the JS parser. Each sound is read only
// when the decoder asks for it, and local file playback stays self-contained.
const chunks = []
function embed(url) {
  const id = 'asset-' + chunks.length
  chunks.push('<script type="application/octet-stream" id="' + id + '">' + url + '</script>')
  return 'document.getElementById("' + id + '").textContent'
}
const audio = []
for (const file of fs.readdirSync('audio')) {
  if (file !== 'eleven.json' && !file.endsWith('.mp3')) continue
  if (site && file.endsWith('.mp3')) {
    fs.copyFileSync('audio/' + file, 'docs/audio/' + file)
    continue
  }
  const url = data('audio/' + file, file.endsWith('.json') ? 'application/json' : 'audio/mpeg')
  audio.push('get ' + JSON.stringify('./audio/' + file) + '(){return ' + embed(url) + '}')
}
const font = (part) =>
  data(
    'node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-' + part + '-600-normal.woff2',
    'font/woff2',
  )
const title = artwork('art/title.png')
const css = (read('src/style.css') + '\n' + read('src/online.css'))
  .replace('TITLEIMAGE', title)
  .replace('CYRFONT', font('cyrillic'))
  .replace('LATINFONT', font('latin'))
const licenses = ['three', '@fontsource/cormorant-garamond']
  .map((name) => read('node_modules/' + name + '/LICENSE'))
  .join('\n')
const options = {
  bundle: true,
  minify: true,
  legalComments: 'inline',
  define: { BELL_QA: String(mode), BELL_SITE: String(site) },
  target: 'es2021',
  plugins: [
    {
      name: 'embedded-scans',
      setup(b) {
        b.onLoad({ filter: /\.png$/ }, ({ path }) => ({
          contents: 'export default ' + (site ? JSON.stringify(artwork(path)) : embed(artwork(path))),
        }))
      },
    },
  ],
  write: false,
}
// Keep the menu, language switch and scores responsive while Three.js loads.
// The offline build bundles the same dynamic import into the standalone HTML.
let sceneURL
if (site) {
  const scene = await build({ ...options, entryPoints: ['src/visual.js'], format: 'esm' })
  sceneURL = publish('game.js', scene.outputFiles[0].contents)
  options.plugins = [{
    name: 'hosted-scene',
    setup(b) {
      b.onResolve({ filter: /^\.\/visual\.js$/ }, () => ({ path: sceneURL, external: true }))
    },
  }]
}
const result = await build({ ...options, entryPoints: ['src/main.js'] })
const script = '<script>' + result.outputFiles[0].text.replace(/<\/script/gi, '<\\/script') + '</script>'
const sharing = site ? `
<link rel="preload" as="image" href="${title}" fetchpriority="high">
<link rel="modulepreload" href="${sceneURL}">
${textures.sort().map(url => '<link rel="preload" as="image" href="' + url + '" fetchpriority="high">').join('\n')}
<meta name="description" content="Every toll brings another wave. Survive the flooded church in this browser horror FPS. Play in English or Russian.">
<meta property="og:type" content="website">
<meta property="og:title" content="The Mute Bell · Немой колокол">
<meta property="og:description" content="How many waves can you survive? Сколько волн ты продержишься в затопленном храме?">
<meta property="og:image" content="https://asv3nd3r.github.io/mute-bell/preview.jpg">
<meta property="og:image:alt" content="The Mute Bell · Немой колокол">
<meta name="twitter:card" content="summary_large_image">
` : ''
const output = read('src/index.html')
  .replace('<style>', () => sharing + '<style>')
  .replace('/*STYLE*/', () => css)
  .replace('<!--MEDIA-->', () => chunks.join('\n'))
  .replace('/*SOUND*/', () => 'globalThis.BELL_AUDIO={' + audio.join(',') + '}')
  .replace('<script>/*GAME*/</script>', () => script)
  .replace('</body>', () => '<!--\n' + licenses + '\n-->\n</body>')
const path = mode ? 'preview.html' : site ? 'docs/index.html' : 'index.html'
fs.writeFileSync(path, output)
console.log('Built ' + path + ' (' + (Buffer.byteLength(output) / 1048576).toFixed(2) + ' MiB)')
