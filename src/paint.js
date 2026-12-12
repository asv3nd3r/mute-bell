// Keep this function self-contained. The very same code runs on a worker
// when possible, and on the main thread when local workers are unavailable.
export function paint(name) {
  const { PI, sin, pow, max, min, abs } = Math
  const tau = PI * 2,
    N = 512,
    A = new Uint8Array(N * N * 4)
  let seed = 73
  const random = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
  const lerp = (x, y, t) => (1 - t) * x + t * y
  const seeds = Float32Array.from({ length: 65536 }, random)
  const pick = (x, y, w, h) => seeds[((y & (h - 1)) << 8) + (x & (w - 1))]
  function noise(x, y, w, h = w) {
    x *= w
    y *= h
    const i = Math.floor(x),
      j = Math.floor(y)
    return lerp(
      lerp(pick(i, j, w, h), pick(i + 1, j, w, h), x - i),
      lerp(pick(i, j + 1, w, h), pick(i + 1, j + 1, w, h), x - i),
      y - j,
    )
  }
  for (let y = 0, i = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      const u = x / N,
        v = y / N
      let c
      if (name === 'shadow' || name === 'halo') {
        const distance = Math.hypot(u - 0.5, v - 0.5) * 2
        c = pow(max(0, 1 - distance), name === 'halo' ? 3 : 1.6) * 255
        A[i++] = A[i++] = A[i++] = 255
        A[i++] = c
        continue
      }
      const f = 0.45 * noise(u, v, 8) + 0.31 * noise(u, v, 32) + 0.24 * noise(u, v, 128)
      c = 38 + 190 * f + 78 * random()
      if (name === 'wood') {
        const knot = u + 0.018 * noise(u, v, 8, 4) + 0.01 * noise(u, v, 16, 8) + 0.003 * noise(u, v, 64, 16)
        c -= pow(abs(sin(knot * tau * 47)), 30) * 68 + pow(noise(knot, v, 128, 4), 3) * 92
        c -= max(0, noise(knot, v, 256, 8) - 0.71) * 324
      } else if (name === 'iron') {
        c -= pow(noise(u, v, 128), 6) * 90 + pow(noise(u, v, 16, 256), 7) * 65
        c += 103 * (noise(u, v, 16, 16) - 0.5)
        c -= max(0, noise(u, v, 64, 64) - 0.807) * 527
        c += pow(noise(u, v, 4, 256), 10) * 57
      } else {
        c += 16 * sin((x * PI) / 2) * sin((y * PI) / 2) - 54 * pow(noise(u, v, 128, 8), 2) + 26
      }
      const sat = max(6, min(c, 255))
      A[i++] = sat
      A[i++] = sat
      A[i++] = sat
      A[i++] = 255
    }
  return A
}

// Transferring the five buffers avoids a second copy of the pixel data.
export function startPainting() {
  if (typeof Worker === 'undefined') return null
  const program = `
    const paint = ${paint}
    const maps = {}
    for (const name of ['wood','wool','iron','halo','shadow']) maps[name] = paint(name)
    postMessage(maps,Object.values(maps).map(a=>a.buffer))
  `
  return new Promise((resolve) => {
    let worker, url, timer
    function done(maps) {
      clearTimeout(timer)
      worker?.terminate()
      if (url) URL.revokeObjectURL(url)
      resolve(maps)
    }
    try {
      url = URL.createObjectURL(new Blob([program], { type: 'text/javascript' }))
      worker = new Worker(url)
      worker.onmessage = (event) => done(event.data)
      worker.onerror = (event) => {
        event.preventDefault()
        done(null)
      }
      timer = setTimeout(() => done(null), 4000)
    } catch {
      done(null)
    }
  })
}
