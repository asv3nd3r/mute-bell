import { scan } from './scans.js'
import altarScan from '../art/chapelStone.png'
import floorScan from '../art/chapelFloor.png'
import * as THREE from 'three'

// Repeatable textures. Turbulence is periodic, including at the outer mortar seams.
export function* makeTextureSteps(random) {
  function texture(canvas, color = true) {
    const t = new THREE.CanvasTexture(canvas)
    t.colorSpace = color ? THREE.SRGBColorSpace : THREE.NoColorSpace
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.anisotropy = 4
    return t
  }
  function makeNoise(n) {
    const grid = new Float32Array(n * n)
    for (let i = 0; i < grid.length; i++) grid[i] = random() - 0.5
    return (x, y) => {
      x *= n
      y *= n
      const i = Math.floor(x),
        j = Math.floor(y),
        u = i & (n - 1),
        v = (j & (n - 1)) * n,
        u1 = (i + 1) & (n - 1),
        v1 = ((j + 1) & (n - 1)) * n
      x -= i
      y -= j
      x = x * x * (3 - 2 * x)
      y = y * y * (3 - 2 * y)
      return (
        (grid[u + v] * (1 - x) + grid[u1 + v] * x) * (1 - y) +
        (grid[u + v1] * (1 - x) + grid[u1 + v1] * x) * y
      )
    }
  }
  const n = [4, 8, 16, 32, 64, 128, 256].map(makeNoise)
  function canvas(w, h = w) {
    const c = document.createElement('canvas')
    c.width = w
    c.height = h
    return c
  }
  // All seven maps share exactly the same periodic noise lattice. Visit it
  // once, reserving each material's original random sequence in advance.
  function field(size = 512) {
    const surface = canvas(size),
      ctx = surface.getContext('2d')
    const pixels = ctx.createImageData(size, size)
    const grain = new Float64Array(size * size)
    for (let i = 0; i < grain.length; i++) grain[i] = 0.2 * (random() - 0.5)
    return {
      data: pixels.data,
      grain,
      finish(color = true) {
        ctx.putImageData(pixels, 0, 0)
        return texture(surface, color)
      },
    }
  }
  function write(data, p, r, g, b) {
    data[p] = r
    data[p + 1] = g
    data[p + 2] = b
    data[p + 3] = 255
  }
  function tile(data, p, countX, countY, x, y, c, s, d, f, g, h) {
    const offset = (f + 0.6 * g + 0.3 * h) * 0.025
    y = y * countY + offset
    const j = Math.floor(y)
    y -= j
    x = x * countX + 0.45 * (j & 1) + 0.15 * Math.sin((j * 2 * Math.PI) / countY) + offset * 0.6
    const i = Math.floor(x)
    x -= i
    const m = Math.min((Math.min(x, 1 - x) * countY) / countX, Math.min(y, 1 - y))
    const k = Math.min(1, m * 31),
      light = m < 0.047 ? (y < 0.05 || x < 0.04 ? 1 : -1) * 0.2 : 0
    const value =
      (160 +
        48 * c +
        125 * s +
        14 * Math.sin(((i + 1) * 2 * Math.PI) / countX + (j * 2 * Math.PI) / countY)) *
      (0.25 + 0.75 * k + light * k)
    const stain = Math.max(0, d * 2 + f * 0.4)
    write(data, p, value * (0.98 + 0.05 * stain), value * 0.98, value * (1.01 - 0.12 * stain))
  }
  const stone = field(),
    metal = field()
  yield
  const flood = field(),
    glass = field(256),
    wood = field()
  yield
  const banner = canvas(256, 640),
    ctx = banner.getContext('2d')
  ctx.fillStyle = '#590d14'
  ctx.fillRect(0, 0, 256, 640)
  ctx.strokeStyle = '#b1874f'
  ctx.lineWidth = 4
  ctx.strokeRect(12, 10, 232, 609)
  ctx.strokeRect(22, 20, 212, 589)
  ctx.translate(128, 240)
  for (let i = 0; i < 24; i++) {
    ctx.rotate(Math.PI / 12)
    ctx.beginPath()
    ctx.moveTo(0, 40)
    ctx.lineTo(0, i % 3 === 0 ? 88 : 62)
    ctx.stroke()
  }
  ctx.beginPath()
  ctx.arc(0, 0, 38, 0, Math.PI * 2)
  ctx.stroke()
  ctx.fillStyle = '#b1874f'
  ctx.beginPath()
  ctx.moveTo(0, -27)
  ctx.lineTo(12, 0)
  ctx.lineTo(0, 27)
  ctx.lineTo(-12, 0)
  ctx.fill()
  ctx.fillRect(-5, 39, 10, 184)
  ctx.resetTransform()
  for (let i = 0; i < 6000; i++) {
    ctx.fillStyle = 'rgba(15,12,8,' + random() * 0.42 + ')'
    ctx.fillRect(random() * 256, random() * 640, random() * 6, random() * 6)
  }
  ctx.globalCompositeOperation = 'destination-out'
  for (let x = 0; x < 256; x += 5) {
    const len = random() * 70 + Math.abs(x - 128) * 0.75
    ctx.beginPath()
    ctx.moveTo(x - 10, 640)
    ctx.lineTo(x + 4, 640 - len)
    ctx.lineTo(x + 10, 640)
    ctx.fillStyle = '#fff'
    ctx.fill()
  }
  for (let i = 0; i < 120; i++) {
    ctx.beginPath()
    ctx.ellipse(random() * 256, random() * 640, random() * 2, random() ** 3 * 45, 0.02, 0, Math.PI * 2)
    ctx.fill()
  }
  yield
  const floor = field(256),
    wall = field()
  yield
  for (let j = 0, p = 0; j < 512; j++) {
    const y = j / 512
    for (let i = 0; i < 512; i++, p++) {
      const x = i / 512
      const a = n[0](x, y),
        b = n[1](x, y),
        d = n[2](x, y),
        e = n[3](x, y),
        f = n[4](x, y),
        g = n[5](x, y),
        h = n[6](x, y)
      const c = 0.8 * a + 0.6 * b + 0.43 * d + 0.3 * e
      const grain = 0.3 * f + 0.25 * g + 0.2 * h
      const q = p * 4
      const v = 158 + 57 * c + 135 * (grain + stone.grain[p]) + 17 * g + 18 * h
      const grime = Math.max(0, d + f + c * 0.5)
      write(stone.data, q, v, v - 6 * grime, v - 25 * grime)
      const patina = Math.max(0, Math.min(1, (-c + d * 0.4 + g * 0.27 - 0.16) * 3))
      const bronze =
        174 + 62 * c + 95 * (grain + metal.grain[p]) + 12 * Math.sin((y + d * 0.002) * 510 * Math.PI)
      write(
        metal.data,
        q,
        bronze * (1 - 0.67 * patina),
        bronze * (0.84 - 0.06 * patina),
        bronze * (0.63 + 0.15 * patina),
      )
      write(
        flood.data,
        q,
        128 + 78 * (c + 0.34 * d + 0.5 * e + 0.27 * f + 0.17 * g),
        128 + 124 * (n[3](x + 0.5, y + 0.1) + 0.74 * f + 0.55 * g + 0.4 * h),
        128 + 163 * (grain + flood.grain[p]),
      )
      const oak =
        152 +
        58 * c +
        85 * (grain + wood.grain[p]) +
        53 * n[5](x + 0.01 * c, y * 0.125) +
        39 * n[6](x + 0.004 * d, y * 0.0625)
      write(wood.data, q, oak, oak * 0.75, oak * 0.56)
      tile(wall.data, q, 4, 8, x, y, c, grain + wall.grain[p], d, f, g, h)
      if (((i | j) & 1) === 0) {
        const k = (j >> 1) * 256 + (i >> 1)
        const tint = 180 + 85 * c + 88 * (grain + glass.grain[k])
        write(glass.data, 4 * k, 0.815 * tint, 0.915 * tint, tint)
        tile(floor.data, 4 * k, 6, 6, x, y, c, grain + floor.grain[k], d, f, g, h)
      }
    }
    if (j % 64 === 63 || j === 7) yield
  }
  const flags = floor.finish(),
    rubble = stone.finish()
  function textureScan(url, t) {
    t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping
    scan(url, t)
  }
  const worn = texture(rubble.image)
  textureScan(altarScan, worn)
  yield
  textureScan(floorScan, flags)
  yield
  return {
    brick: wall.finish(),
    flags,
    rubble,
    bronze: metal.finish(),
    water: flood.finish(false),
    stained: glass.finish(),
    oak: wood.finish(),
    banner: texture(banner),
    worn,
  }
}
