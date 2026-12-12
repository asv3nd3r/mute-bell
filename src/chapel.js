import { scan } from './scans.js'
import { collapse, weather } from './chapel-decay.js'
import panelUrl from '../art/panels.png'
import * as THREE from 'three'
import { makeTextureSteps } from './chapel-texture.js'
import { createWater } from './chapel-water.js'

const PI = Math.PI,
  TAU = PI * 2
const { sin, cos } = Math
const vec = (x, y, z) => new THREE.Vector3(x, y, z)
const WHITE = 0xffffff
const signs = [-1, 1]
export function createChapel(scene, renderer) {
  const steps = createChapelSteps(scene, renderer)
  let result
  do {
    result = steps.next()
  } while (!result.done)
  return result.value
}

export function* createChapelSteps(scene, renderer) {
  let seed = 395481
  const r = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const tex = yield* makeTextureSteps(r)
  yield
  const room = new THREE.Group()
  room.name = 'Собор'
  const bell = new THREE.Group()
  bell.name = 'Немой колокол'
  bell.position.set(0, 8.635, -11.84)
  bell.scale.set(1.147, 1.129, 1.11)
  room.add(bell)
  scene.add(room)
  scene.background = new THREE.Color(0x19242d)
  scene.fog = new THREE.FogExp2(0x434e58, 0.0256)
  const hemi = new THREE.HemisphereLight(0xc5dff9, 0x8f8492, 0.73)
  const moon = new THREE.DirectionalLight(0xc2ddff, 1.57)
  moon.position.set(-5, 12, -12)
  const fill = new THREE.DirectionalLight(0xd2e3ff, 0.62)
  fill.position.set(6, 6, 9)
  const red = new THREE.PointLight(0xff1c08, 0, 12, 1.55)
  const shrineLight = new THREE.PointLight(0xffad59, 0.73, 4.6, 1.71)
  shrineLight.position.set(6.87, 3.31, -4.46)
  const coldSide = new THREE.PointLight(0x729cc0, 5.18, 7.37, 1.39)
  coldSide.position.set(-8, 4.711, 3.224)
  room.add(shrineLight, coldSide)
  red.position.set(0, 2.85, -11.1)
  room.add(hemi, moon, fill, red)
  const lamps = [],
    stands = []
  for (const x of signs)
    for (const z of [-8, 0, 8]) {
      const light = new THREE.PointLight(0xff9946, 1.55, 4.5, 1.65)
      light.position.set(x * 3.94, 1.32, z + 0.34)
      lamps.push(light)
      room.add(light)
    }
  // Static geometry is batched by surface, with contact shadows and warm
  // bounced candle light baked into individual vertex colours.
  function surface(map, scale, shine, spec, bump, opts = {}) {
    const mat = new THREE.MeshPhongMaterial({
      map,
      vertexColors: true,
      shininess: shine,
      specular: spec,
      bumpMap: bump ? map : null,
      bumpScale: bump,
      ...opts,
    })
    mat.userData.scale = scale
    return mat
  }
  const masonry = surface(tex.brick, 0.195, 17, 0x222524, 0.17)
  const stone = surface(tex.worn, 0.55, 22, 0x3c4146, 0.113)
  const metal = surface(tex.bronze, 0.97, 49, 0x7f756c, 0.074)
  const iron = surface(tex.rubble, 0.88, 38, 0x504c45, 0.024)
  const wood = surface(tex.oak, 0.34, 12, 0x24231e, 0.07)
  const bone = surface(tex.rubble, 1.15, 10, 0x201711, 0.018)
  const fabric = surface(tex.banner, 0, 5, 0x120d0c, 0, { side: THREE.DoubleSide, alphaTest: 0.5 })
  const current = { value: 0 },
    shock = { value: 15 }
  weather([masonry, stone, wood, iron], tex.water)
  fabric.onBeforeCompile = (shader) => {
    shader.uniforms.windTime = current
    shader.uniforms.hitAge = shock
    shader.vertexShader =
      'uniform float windTime,hitAge;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
      #include <begin_vertex>
      float loose=pow(1.-uv.y,1.57);
      float blow=exp(-2.3*hitAge)*sin(hitAge*7.6);
      transformed.z+=loose*(.089+.066*sin(windTime*.79+position.x+position.y*1.74)+.8*blow);
      transformed.x+=loose*.073*sin(windTime*1.48+position.z+position.y*.93);
      transformed.y+=loose*(.044*sin(windTime*1.45+position.x*5.)+.14*blow);
    `,
      )
  }
  const dark = new THREE.MeshBasicMaterial({ vertexColors: true })
  const panels = scan(panelUrl)
  panels.colorSpace = THREE.SRGBColorSpace
  panels.anisotropy = 4
  const entry = surface(panels, 0, 28, 0x514132, 0.071)
  // Keep contours readable where the light grazing the ironwork dies out.
  entry.emissiveMap = panels
  entry.emissive.setHex(0x49505d)
  iron.emissiveMap = tex.rubble
  iron.emissive.setHex(0x1a1d20)
  stone.emissiveMap = tex.worn
  stone.emissive.setHex(0x1c2124)
  wood.emissiveMap = tex.oak
  wood.emissive.setHex(0x261e1c)
  function carvedDoor(x, z, yaw, width, height) {
    const plane = new THREE.PlaneGeometry(width, height, 8, 8),
      uv = plane.attributes.uv
    for (let i = 0; i < uv.count; i++) uv.setX(i, 0.004 + 0.492 * uv.getX(i))
    bake(plane, entry, 0xf7f3ed, x, height * 0.5, z, 1, 1, 1, rot(0, yaw))
  }
  const glowglass = new THREE.MeshBasicMaterial({
    vertexColors: true,
    map: panels,
    side: THREE.DoubleSide,
    fog: false,
  })
  const fireglass = new THREE.MeshBasicMaterial({
    vertexColors: true,
    side: THREE.DoubleSide,
    color: 0x330700,
  })
  const batches = new Map()
  // Keep opaque detail grouped by bay. A single nave-wide bounding sphere used
  // to submit every bone and chain even when half the room was behind us.
  const sectional = new Set([stone, bone, iron])
  function sector(mat, x, z) {
    if (group !== room || !sectional.has(mat)) return mat.id * 100
    const col = x < -7 ? 0 : x < -3 ? 1 : x < 3 ? 2 : x < 7 ? 3 : 4
    const row = z < -10 ? 0 : z < -4 ? 1 : z < 4 ? 2 : z < 10 ? 3 : 4
    return mat.id * 100 + 1 + row * 5 + col
  }
  let group = room
  const q = new THREE.Quaternion(),
    m = new THREE.Matrix4(),
    nmat = new THREE.Matrix3(),
    c = new THREE.Color(),
    p = vec(),
    n = vec()
  const identity = new THREE.Quaternion()
  const cube = new THREE.BoxGeometry(),
    orb = new THREE.SphereGeometry(1, 6, 4)
  // Links are only a few pixels wide. Smooth normals retain their highlights.
  const ringGeo = new THREE.TorusGeometry(1, 0.15, 4, 9)
  const axes = vec(0, 1, 0)
  // Grow typed staging buffers by bay. This avoids millions of boxed
  // numbers and the full conversion pass when static geometry is sealed.
  const origin = vec(),
    dimensions = vec()
  function allocate(array, length, Type) {
    const grown = new Type(length)
    if (array) grown.set(array)
    return grown
  }
  function reserve(b, vertices, indices) {
    if (vertices > b.capacity) {
      const size = Math.max(256, vertices, b.capacity * 2)
      b.pos = allocate(b.pos, size * 3, Float32Array)
      b.nor = allocate(b.nor, size * 3, Float32Array)
      b.uv = allocate(b.uv, size * 2, Float32Array)
      b.col = allocate(b.col, size * 3, Float32Array)
      b.capacity = size
    }
    if (!b.idx || indices > b.idx.length)
      b.idx = allocate(b.idx, Math.max(768, indices, 2 * (b.idx?.length || 0)), Uint32Array)
  }
  function bake(g, mat, color, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, rot = identity) {
    const cell = sector(mat, x, z)
    let b = batches.get(cell)
    if (!b) {
      b = { mat, count: 0, used: 0, capacity: 0, pos: null, nor: null, uv: null, col: null, idx: null }
      batches.set(cell, b)
    }
    m.compose(origin.set(x, y, z), rot, dimensions.set(sx, sy, sz))
    nmat.getNormalMatrix(m)
    const { position, normal, uv } = g.attributes
    const base = b.count,
      scale = mat.userData.scale
    const circumference = g.userData.uvLength
    b.count += position.count
    const indices = g.index?.array
    reserve(b, b.count, b.used + (indices?.length ?? position.count))
    const { pos, nor, col, uv: coords, idx } = b
    const shaded = group === room && mat.isMeshPhongMaterial,
      ao = g.userData.ao
    c.set(color)
    for (let i = 0; i < position.count; i++) {
      p.fromBufferAttribute(position, i).applyMatrix4(m)
      n.fromBufferAttribute(normal, i).applyNormalMatrix(nmat)
      const j = (base + i) * 3,
        k = (base + i) * 2
      pos[j] = p.x
      pos[j + 1] = p.y
      pos[j + 2] = p.z
      nor[j] = n.x
      nor[j + 1] = n.y
      nor[j + 2] = n.z
      if (scale && circumference) {
        coords[k] = uv.getX(i) * circumference * scale + x
        coords[k + 1] = p.y * scale
      } else if (scale) {
        const horizontal = Math.abs(n.y) > 0.72
        coords[k] = (!horizontal && Math.abs(n.x) > Math.abs(n.z) ? p.z : p.x) * scale
        coords[k + 1] = (horizontal ? p.z : p.y) * scale
      } else {
        coords[k] = uv?.getX(i) || 0
        coords[k + 1] = uv?.getY(i) || 0
      }
      let v = 1,
        amber = 0
      if (shaded) {
        const h = Math.max(p.y, 0)
        v = (0.45 + 0.55 * Math.min(1, h / 0.65)) * (1 - 0.47 * Math.min(1, Math.max(h - 7, 0) / 8))
        if (mat === masonry) v *= 0.88
        if (h < 3) {
          const fz = Math.abs(p.z - Math.round(p.z / 8) * 8)
          const dx = Math.abs(p.x) - 4.26
          amber = 0.29 / Math.max(0.35, (h - 1.05) ** 2 + dx * dx + fz * fz)
          if (mat === bone) amber += 0.4
        }
      }
      if (ao) {
        v *= ao[i]
        amber = 0
      }
      col[j] = c.r * (v + amber)
      col[j + 1] = c.g * (v + amber * 0.3)
      col[j + 2] = c.b * (v + amber * 0.08)
    }
    let cursor = b.used
    if (indices) {
      for (let i = 0; i < indices.length; i++) idx[cursor++] = base + indices[i]
    } else for (let i = 0; i < position.count; i++) idx[cursor++] = base + i
    b.used = cursor
  }
  function* flush() {
    let processed = 0
    for (const b of batches.values()) {
      const mat = b.mat
      const g = new THREE.BufferGeometry()
      for (const [name, attr, size] of [
        ['position', b.pos, 3],
        ['normal', b.nor, 3],
        ['uv', b.uv, 2],
        ['color', b.col, 3],
      ]) {
        const length = b.count * size
        const view = length < attr.length * 0.9 ? attr.slice(0, length) : attr.subarray(0, length)
        g.setAttribute(name, new THREE.BufferAttribute(view, size))
      }
      const indices = b.idx.subarray(0, b.used)
      g.setIndex(new THREE.BufferAttribute(b.count > 65535 ? indices.slice() : new Uint16Array(indices), 1))
      g.computeBoundingSphere()
      const mesh = new THREE.Mesh(g, mat)
      mesh.matrixAutoUpdate = false
      group.add(mesh)
      processed += g.attributes.position.count
      if (processed > 95000) {
        processed = 0
        yield
      }
    }
    batches.clear()
  }
  const angles = new THREE.Euler()
  const rot = (x = 0, y = 0, z = 0) => q.setFromEuler(angles.set(x, y, z))
  const box = (mat, color, x, y, z, w, h, d, ry = 0, rz = 0, rx = 0) =>
    bake(cube, mat, color, x, y, z, w, h, d, rot(rx, ry, rz))
  const sphere = (mat, color, x, y, z, w, h, d, ry = 0, rz = 0) =>
    bake(orb, mat, color, x, y, z, w, h, d, rot(0, ry, rz))
  function tube(mat, color, points, radius, steps = 12, sides = 6) {
    const curve = new THREE.CatmullRomCurve3(points)
    bake(new THREE.TubeGeometry(curve, steps, radius, sides, false), mat, color)
  }
  function rod(mat, color, start, end, radius, sides = 7, endRadius = radius) {
    const v = end.clone().sub(start),
      len = v.length(),
      o = start.clone().lerp(end, 0.5)
    bake(
      new THREE.CylinderGeometry(endRadius, radius, len, sides, 1, radius < 0.028 && mat === bone),
      mat,
      color,
      o.x,
      o.y,
      o.z,
      1,
      1,
      1,
      q.setFromUnitVectors(axes, v.normalize()),
    )
  }
  // The clustered piers share repeated mouldings and shafts.
  const columnProfiles = new Map()
  function pillar(mat, color, x, z, profile, sides = 16, start = 0, sweep = TAU) {
    const key = profile.length >= 10 ? [sides, start, sweep, ...profile].join(',') : null
    if (key && columnProfiles.has(key)) {
      bake(columnProfiles.get(key), mat, color, x, 0, z)
      return
    }
    const pts = profile.map(([radius, y]) => new THREE.Vector2(radius, y))
    const geo = new THREE.LatheGeometry(pts, sides, start, sweep)
    geo.userData.uvLength = (profile.reduce((sum, row) => sum + row[0], 0) * sweep) / profile.length
    if (key) columnProfiles.set(key, geo)
    bake(geo, mat, color, x, 0, z)
  }
  const rock = 0xb8b5ac,
    trim = 0xd9d3be,
    deep = 0x484a4b,
    marble = 0x777679
  const brass = 0xba9e6f,
    rust = 0x947867,
    black = 0x363332
  function corner(x, z, size, y, scale = 1) {
    pillar(
      stone,
      rock,
      x,
      z,
      [
        [size * 1.2, y],
        [size * 1.2, y + 0.2 * scale],
        [size, y + 0.25 * scale],
        [size * 0.84, y + 0.53 * scale],
        [size * 0.9, y + 0.59 * scale],
        [size * 0.55, y + 0.64 * scale],
        [0.001, y + 0.64 * scale],
      ],
      8,
    )
  }
  // Three-centred lancets. Each half is built separately to keep a sharp apex.
  function arch(a, b, height, radius, mat = stone, color = trim) {
    const mid = a.clone().lerp(b, 0.5)
    mid.y += height
    for (const foot of [a, b]) {
      const pts = []
      for (let i = 0; i <= 8; i++) {
        const u = i / 8,
          k = (1 - Math.cos(u * 1.32)) / (1 - Math.cos(1.32))
        const p = foot.clone().lerp(mid, k)
        p.y = foot.y + (height * sin(u * 1.18)) / sin(1.18)
        pts.push(p)
      }
      tube(mat, color, pts, radius, 9, 7)
    }
  }
  function col(x, z) {
    pillar(
      stone,
      rock,
      x,
      z,
      [
        [1.04, -0.05],
        [1.04, 0.18],
        [0.97, 0.22],
        [0.97, 0.35],
        [0.83, 0.41],
        [0.88, 0.46],
        [0.88, 0.55],
        [0.76, 0.61],
        [0.68, 0.84],
        [0.68, 0.92],
        [0.73, 0.97],
        [0.73, 1.05],
        [0.62, 1.09],
        [0.6, 6.62],
        [0.66, 6.68],
        [0.66, 6.91],
        [0.74, 7.05],
        [0.78, 7.55],
        [1, 7.63],
        [1, 7.82],
        [0.9, 7.86],
        [0.95, 8.04],
        [0, 8.04],
      ],
      12,
      PI / 12,
    )
    for (let i = 0; i < 8; i++) {
      const a = (i * PI) / 4,
        s = i % 2 === 0 ? 0.166 : 0.125,
        X = x + sin(a) * 0.614,
        Z = z + cos(a) * 0.614
      pillar(
        stone,
        i % 2 === 0 ? trim : rock,
        X,
        Z,
        [
          [s * 1.32, 0.49],
          [s * 1.35, 0.63],
          [s, 0.82],
          [s, 1.09],
          [s * 1.15, 1.18],
          [s * 0.95, 1.25],
          [s * 0.95, 6.55],
          [s * 1.2, 6.6],
          [s * 1.2, 6.72],
          [s, 6.78],
          [s * 1.12, 7.04],
          [s * 1.41, 7.42],
          [s * 1.35, 7.58],
        ],
        7,
      )
      // Carved acanthus bosses at the capitals
      sphere(stone, trim, x + sin(a) * 0.79, 7.24, z + cos(a) * 0.79, 0.12, 0.22, 0.14, a, 0)
    }
    for (const h of [1.22, 6.68, 7.65])
      pillar(
        iron,
        rust,
        x,
        z,
        [
          [0.75, h],
          [0.8, h + 0.026],
          [0.8, h + 0.072],
          [0.75, h + 0.095],
        ],
        24,
      )
  }
  for (const sign of signs) {
    box(masonry, marble, sign * 11.25, 8.35, 0, 0.5, 16.9, 30)
    box(masonry, marble, 0, 8.35, sign * 15.25, 22, 16.9, 0.5)
    for (const y of [0.25, 1.22, 7.8, 8.28, 13]) {
      const w = y < 1 ? 0.4 : 0.16
      box(stone, rock, 10.91 * sign, y, 0, w * 1.4, w, 30)
      box(stone, rock, 0, y, 14.91 * sign, 22, w, w * 1.4)
    }
    for (const z of [-14.78, -8, 0, 8, 14.78]) {
      yield
      col(5.1 * sign, z)
      col(11.12 * sign, z)
      arch(vec(5.1 * sign, 7.84, z), vec(11 * sign, 7.84, z), 4.12, 0.21)
    }
    for (const [a, b] of [
      [-15, -8],
      [-8, 0],
      [0, 8],
      [8, 15],
    ]) {
      yield
      for (const x of [5.1, 10.85]) {
        arch(vec(sign * x, 7.84, a), vec(sign * x, 7.84, b), 5.08, 0.36, stone, rock)
        for (const offset of [-0.34, 0.34]) {
          arch(vec(sign * x + offset, 7.7, a), vec(sign * x + offset, 7.7, b), 5.1, 0.105)
        }
      }
      for (const z of [a, b]) {
        const points = [
          vec(sign * 5.1, 7.8, z),
          vec(sign * 4.55, 10.8, z + (a + b - 2 * z) * 0.045),
          vec(sign * 2.45, 14.1, z + (a + b - 2 * z) * 0.247),
          vec(0, 15.23, (a + b) / 2),
        ]
        tube(stone, rock, points, 0.2)
      }
    }
  }
  box(masonry, deep, 0, 16.65, 0, 22, 0.4, 30)
  for (const z of [-14.72, -8, 0, 8, 14.72]) {
    arch(vec(-5.1, 7.85, z), vec(5.1, 7.85, z), 7.45, 0.35, stone, rock)
    for (const dz of [-0.33, 0.33]) arch(vec(-5.1, 7.7, z + dz), vec(5.1, 7.7, z + dz), 7.36, 0.12)
  }
  yield
  columnProfiles.clear()
  // Canted glass panels, mouldings and stone tracery
  function lancet(x, z, w, y, spring, height, yaw, color, ornate = false) {
    const P = (u, v, f = 0) => vec(x + cos(yaw) * u + sin(yaw) * f, v, z - sin(yaw) * u + cos(yaw) * f)
    const shape = new THREE.Shape()
    shape.moveTo(-w, y)
    shape.lineTo(w, y)
    shape.lineTo(w, spring)
    shape.bezierCurveTo(w, spring + height * 0.44, w * 0.65, spring + height * 0.8, 0, spring + height)
    shape.bezierCurveTo(-w * 0.65, spring + height * 0.8, -w, spring + height * 0.44, -w, spring)
    shape.closePath()
    const glass = new THREE.ShapeGeometry(shape, 16)
    const uv = glass.attributes.uv
    for (let i = 0; i < uv.count; i++)
      uv.setXY(i, (uv.getX(i) / (2 * w) + 0.5) * 0.492 + 0.506, (uv.getY(i) - y) / (spring + height - y))
    bake(glass, color ? glowglass : dark, color || 0x0d1217, x, 0, z, 1, 1, 1, rot(0, yaw))
    const rad = ornate ? 0.19 : 0.13
    for (let f = 0; f < 2; f++) {
      const side = w + f * 0.18
      arch(
        P(-side, spring, 0.06),
        P(side, spring, 0.06),
        height + f * 0.19,
        rad * (1 - f * 0.3),
        stone,
        f ? trim : rock,
      )
      for (const k of signs)
        rod(stone, rock, P(side * k, y, 0.06), P(side * k, spring, 0.06), rad * (1 - f * 0.3), 8)
    }
    const sill = P(0, y, 0.04)
    box(stone, trim, sill.x, y, sill.z, w * 2 + 0.44, 0.21, 0.39, yaw)
    if (!color) return
    const number = ornate ? 6 : 3
    for (let i = 0; i <= number; i++) {
      const u = ((i / number) * 2 - 1) * w
      rod(iron, deep, P(u, y, 0.03), P(u, spring, 0.03), ornate ? 0.061 : 0.035, 6)
      if (i < number) {
        const step = (w * 2) / number
        arch(P(u, spring, 0.03), P(u + step, spring, 0.03), step * 1.1, step * 0.055, iron, deep)
      }
    }
    for (let v = y + 1; v < spring; v += 1.24) rod(iron, deep, P(-w, v, 0.02), P(w, v, 0.02), 0.024, 5)
    const cy = spring + height * 0.52
    const rosette = (u, v, radius, R) => {
      const o = P(u, v, 0.06)
      bake(new THREE.TorusGeometry(radius, R, 4, 14), stone, deep, o.x, o.y, o.z, 1, 1, 1, rot(0, yaw))
    }
    const rad2 = height * 0.32
    rosette(0, cy, rad2, w * 0.041)
    rosette(0, cy, rad2 * 0.25, w * 0.025)
    for (let i = 0; i < 8; i++) {
      rosette(cos((i * PI) / 4) * rad2 * 0.68, cy + sin((i * PI) / 4) * rad2 * 0.68, rad2 * 0.287, w * 0.02)
    }
    if (ornate)
      for (const k of signs) arch(P(0, spring, 0.07), P(w * k, spring, 0.07), height * 0.57, 0.088, stone, deep)
  }
  lancet(0, -14.74, 3.45, 2.47, 9.23, 5.12, 0, 0xaabecf, true)
  for (const s of signs) {
    yield
    for (const z of [-11.5, -4, 4, 11.5]) {
      const light = z === 4 || z === -11.5 ? 0x59626c : 0
      lancet(s * 10.78, z, 1.58, light ? 2.44 : 0.04, 5.08, 2.17, (-s * PI) / 2, light)
      if (!light) {
        for (let j = -2; j <= 2; j++) box(wood, 0xa39788, s * 10.68, 2.4, z + j * 0.594, 0.113, 4.73, 0.57)
        if (z === -4) carvedDoor(s * 10.606, z, -s * PI * 0.5, 2.96, 4.755)
        else for (const h of [0.42, 2.58, 4.35]) box(iron, 0x54504d, s * 10.57, h, z, 0.086, 0.14, 3.05)
        if (z !== -4)
          for (let j = -2; j <= 2; j++)
            for (const h of [0.42, 2.58, 4.35])
              sphere(iron, brass, s * 10.525, h, z + j * 0.594, 0.054, 0.054, 0.054)
      }
    }
    for (const k of signs)
      lancet(s * 8, k * 14.81, 1.52, 0.9, 5.15, 2.17, k === -1 ? 0 : PI, k === 1 ? 0x46505b : 0)
    for (const z of [-8, 0, 8]) {
      if ((s < 0 && z === 0) || (s > 0 && z === -8)) continue
      const width = (s < 0 ? 1.046 : 1.32) * (z === 0 ? 0.86 : 1)
      const length = s < 0 ? (z === -8 ? 2.78 : 4.33) : z === 0 ? 5.01 : 3.036
      const g = new THREE.PlaneGeometry(width, length, 41, 23)
      const pos = g.attributes.position
      const slope = s < 0 ? -0.19 : 0.132
      const offset = (z === 0 ? 0.05 : -0.074) * s
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i),
          y = pos.getY(i)
        const t = 1 - g.attributes.uv.getY(i)
        const rag = (0.221 * sin(x * 9.13 + z) + 0.087 * sin(x * 38.81) + 0.518 * s * x) * t * t
        pos.setXYZ(
          i,
          x + offset * t + t * 0.088 * sin(0.88 * y + z),
          y + slope * x + rag,
          0.124 * sin(x * 12.5 + z + y * 0.29) + 0.069 * sin(21 * x - y * 0.45),
        )
      }
      g.computeVertexNormals()
      bake(g, fabric, s < 0 ? 0xb39b78 : 0xe3c1b1, s * 5.1, 7.27 - length * 0.5, z + 0.849)
      rod(metal, brass, vec(s * 5.1 - 0.83, 7.27, z + 0.841), vec(s * 5.1 + 0.83, 7.27, z + 0.841), 0.034)
    }
  }
  lancet(0, 14.78, 2.8, 0, 4.6, 3.1, PI, 0)
  for (let i = -7; i <= 7; i++) {
    const h = 7.57 - Math.pow(Math.abs(i) / 7, 1.6) * 2.75
    box(wood, 0x9e8c7f, i * 0.367, h / 2, 14.72, 0.354, h, 0.23)
    for (const y of [0.44, 1.86, 3.63]) sphere(iron, brass, i * 0.367, y, 14.53, 0.045, 0.045, 0.04)
  }
  carvedDoor(0, 14.57, PI, 5.42, 4.69)
  arch(vec(-2.67, 4.48, 14.51), vec(2.67, 4.48, 14.51), 2.86, 0.29, stone, rock)
  arch(vec(-2.88, 4.59, 14.57), vec(2.88, 4.59, 14.57), 3.04, 0.125, metal, brass)
  for (let i = -3; i <= 3; i++) {
    const x = i * 0.62
    rod(iron, deep, vec(x, 4.45, 14.55), vec(x, 7.08 - Math.abs(i) * 0.28, 14.55), 0.062)
  }
  for (const s of signs) {
    for (const y of [0.43, 3.64]) box(iron, deep, s * 1.423, y, 14.56, 2.66, 0.15, 0.096)
    box(iron, rust, 2.59 * s, 2.32, 14.53, 0.14, 4.7, 0.11)
    bake(ringGeo, metal, brass, s * 0.553, 2.03, 14.427, 0.174, 0.174, 0.174)
  }
  yield
  // Altar and processional stair
  for (let i = 0; i < 5; i++) {
    box(masonry, rock, 0, 0.088 + i * 0.176, -13 - 0.16 * i, 9.65 - i * 0.56, 0.176, 4 - i * 0.32)
    box(stone, trim, 0, 0.156 + i * 0.176, -11 - 0.32 * i, 9.69 - i * 0.56, 0.056, 0.122)
    box(wood, 0x84262b, 0, 0.181 + i * 0.176, -11.16 - 0.32 * i, 1.72, 0.017, 0.36)
  }
  box(stone, rock, 0, 1.46, -13.23, 4.2, 1.15, 1.31)
  box(stone, trim, 0, 2.04, -13.23, 4.56, 0.17, 1.52)
  box(stone, trim, 0, 0.963, -13.23, 4.43, 0.16, 1.47)
  for (let i = -3; i <= 3; i++) {
    const x = i * 0.56
    box(iron, deep, x, 1.409, -12.554, 0.46, 0.69, 0.061)
    arch(vec(x - 0.23, 1.57, -12.49), vec(x + 0.23, 1.57, -12.49), 0.335, 0.041, metal, brass)
    rod(metal, brass, vec(x - 0.23, 1, -12.49), vec(x - 0.23, 1.57, -12.49), 0.042)
    rod(metal, brass, vec(x + 0.23, 1, -12.49), vec(x + 0.23, 1.57, -12.49), 0.042)
  }
  const fire = []
  const stoneChunk = new THREE.IcosahedronGeometry(1, 0)
  function candles(x, y, z, count, spread) {
    for (let i = 0; i < count; i++) {
      const a = i * 2.399963,
        rad = spread * Math.sqrt(i / count),
        u = x + cos(a) * rad,
        v = z + sin(a) * rad
      const h = 0.09 + r() ** 1.32 * 0.371,
        w = 0.033 + r() * 0.039
      const wax = r() > 0.12 ? 0xfce2bd : 0xe4b98a
      const close = Math.abs(x) < 3.4 && z > 7
      if (close) {
        pillar(
          bone,
          wax,
          u,
          v,
          [
            [w * 1.08, y],
            [w + 0.004, y + 0.022],
            [w * 0.97, y + h * 0.85],
            [w, y + h - 0.02],
            [w * 0.91, y + h - 0.001],
            [w * 0.743, y + h + 0.008],
            [w * 0.44, y + h - 0.013],
            [0, y + h - 0.017],
          ],
          12,
        )
        rod(wood, black, vec(u, y + h - 0.023, v), vec(u + 0.003, y + h + 0.022, v), 0.003, 5)
        for (let j = 0; j < 12; j++) {
          const a = (j * PI) / 6,
            h0 = h - 0.037 - 0.13 * (0.5 + 0.5 * cos(a * 2.17))
          const lo = vec(u + w * 0.979 * sin(a), y + Math.max(0.018, h0), v + w * 0.979 * cos(a))
          const hi = vec(u + w * 0.913 * sin(a), y + h - 0.004, v + w * 0.913 * cos(a))
          rod(bone, wax, lo, hi, 0.006, 5, 0.017)
          sphere(bone, wax, lo.x, lo.y, lo.z, 0.006, 0.014, 0.006)
        }
      } else rod(bone, wax, vec(u, y, v), vec(u, y + h, v), w, 8, w * 0.88)
      for (let j = 0; j < (close ? 0 : 3); j++) {
        const angle = r() * TAU
        const P = vec(u + w * 0.83 * sin(angle), y + h - 0.013, v + w * 0.83 * cos(angle))
        rod(bone, wax, vec(P.x, y + h * (0.22 + 0.6 * r()), P.z), P, 0.01, 4, 0.022)
      }
      fire.push([u, y + h + 0.063, v, 0.046 + r() * 0.029, r() * 50])
    }
  }
  // Model the eye sockets and nasal cavity into one continuous cranial surface.
  // The distance into each socket also controls the baked cavity occlusion.
  function cranium(segments, rows) {
    const geo = new THREE.BufferGeometry(),
      pos = [],
      cols = [],
      uv = [],
      ids = []
    const profile = [
      [0.018, 0.057, -0.026, 0.124],
      [0.045, 0.064, -0.061, 0.139],
      [0.082, 0.076, -0.122, 0.142],
      [0.112, 0.106, -0.135, 0.124],
      [0.144, 0.112, -0.141, 0.126],
      [0.187, 0.112, -0.146, 0.136],
      [0.229, 0.117, -0.135, 0.123],
      [0.262, 0.106, -0.119, 0.098],
      [0.287, 0.081, -0.086, 0.065],
      [0.302, 0.05, -0.051, 0.035],
      [0.31, 0.001, -0.001, 0.001],
    ]
    for (let j = 0; j <= rows; j++) {
      const h = 0.018 + (0.292 * j) / rows
      const nxt = profile.findIndex((row) => row[0] >= h - 1e-7),
        hi = profile[nxt],
        lo = profile[Math.max(0, nxt - 1)]
      const t = (h - lo[0]) / Math.max(0.001, hi[0] - lo[0])
      const k = (i) => lo[i] + t * (hi[i] - lo[i])
      const radius = k(1),
        back = k(2),
        front = k(3)
      for (let i = 0; i <= segments; i++) {
        const a = PI * ((i * 2) / segments - 1),
          c = cos(a),
          u = sin(a),
          X = u * radius,
          x = Math.abs(X)
        let y = h
        let z = (front + back) * 0.5 + (front - back) * 0.5 * c
        const eye = Math.hypot((x - 0.053) / 0.039, (y - 0.151 + 0.065 * x) / 0.031)
        const nasal = Math.hypot(x / Math.max(0.005, 0.014 + 0.245 * (0.094 - y)), (y - 0.098) / 0.031)
        const socket = 1 - THREE.MathUtils.smoothstep(eye, 0.67, 1.18)
        const nose = 1 - THREE.MathUtils.smoothstep(nasal, 0.6, 1.3)
        const cheek = Math.exp(-(((x - 0.083) / 0.026) ** 2 + ((y - 0.109) / 0.017) ** 2))
        const brow = Math.exp(-(((x - 0.052) / 0.048) ** 2 + ((y - 0.186) / 0.015) ** 2))
        const rim = Math.exp(-(((eye - 1.19) / 0.245) ** 2))
        let shade = 0.8 + 0.18 * sin(y * 46 + u * 5) + 0.04 * cos(a * 12 + h * 25)
        if (c > 0) {
          z += 0.035 * cheek + 0.014 * brow + 0.008 * rim - 0.039 * socket - 0.029 * nose
          z += 0.012 * Math.exp(-((x / 0.017) ** 2 + ((y - 0.147) / 0.039) ** 2))
          y -= 0.008 * cheek
          shade =
            Math.max(0.004, shade * Math.pow((1 - 0.998 * socket) * (1 - 0.995 * nose), 3.5)) +
            0.078 * cheek +
            0.09 * rim
        }
        pos.push(X, y, z)
        cols.push(shade)
        uv.push(i / segments, j / rows)
        if (i && j) {
          const a = j * (segments + 1) + i
          ids.push(a - segments - 2, a - segments - 1, a, a - segments - 2, a, a - 1)
        }
      }
    }
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
    geo.setIndex(ids)
    geo.userData.ao = cols
    geo.userData.uvLength = 0.72
    geo.computeVertexNormals()
    return geo
  }
  const skullGeo = cranium(21, 16),
    nearSkull = cranium(58, 40)
  const skullMat = surface(tex.rubble, 1.81, 9, 0x1b160f, 0.011)
  sectional.add(skullMat)
  function skull(x, y, z, a, size) {
    const near = size > 1.2
    bake(near ? nearSkull : skullGeo, skullMat, 0xe6dac2, x, y, z, size, size, size, rot(-0.07, a, -0.03))
    for (const k of signs)
      for (let i = 0; i < 4; i++) {
        const angle = k * (i + 0.5) * 0.207
        const u = sin(angle) * 0.071,
          v = cos(angle) * 0.064 + 0.049,
          h = 0.026 + 0.004 * sin(i * 34 + x * 123 + k)
        box(
          skullMat,
          0xe7d9b7,
          x + (u * cos(a) + v * sin(a)) * size,
          y + (0.015 + h * 0.5) * size,
          z + (v * cos(a) - u * sin(a)) * size,
          0.014 * size,
          h * size,
          0.023 * size,
          a + angle,
          k * 0.062,
          0.027,
        )
      }
  }
  function bones(x, y, z, count) {
    for (let j = 0; j < count; j++) {
      const a = TAU * r(),
        b = TAU * r(),
        u = x + 0.14 * sin(b),
        v = z + 0.135 * cos(b)
      const length = 0.11 + 0.13 * r(),
        h = y + 0.04 + r() * 0.077
      const p = vec(u + cos(a) * length, h, v + sin(a) * length),
        q = vec(u - cos(a) * length, y + 0.049, v - sin(a) * length)
      rod(bone, 0xb0a18c, p, q, 0.022, 5)
      for (const pt of [p, q])
        bake(stoneChunk, bone, 0xcebb95, pt.x, pt.y, pt.z, 0.069, 0.048, 0.052, rot(r(), r()))
    }
  }
  for (const sign of signs) {
    yield
    candles(sign * 1.73, 2.132, -13.08, 8, 0.342)
    for (const z of [-8, 0, 8]) {
      const x = sign * 4.26
      // Low stone votive niches hugging column bases
      box(stone, rock, x, 0.28, z, 0.71, 0.56, 1.03)
      box(stone, trim, x, 0.602, z, 0.76, 0.097, 1.15)
      candles(x, 0.65, z + 0.14, sign < 0 ? (z === 0 ? 9 : 2) : z === 0 ? 2 : 6, 0.28)
      skull(x, 0.65, z - 0.291, -sign * 1.12, 1.03)
      bones(x, 0.65, z - 0.246, 3)
      box(stone, rock, sign * 5.3, 0.27, z + 0.89, 0.51, 0.55, 0.38)
      if (z * sign < 0) candles(sign * 5.3, 0.55, z + 0.885, 3, 0.155)
      for (let j = 0; j < 18; j++) {
        const a = r() * TAU,
          d = 0.87 + r() * 0.39
        bake(
          stoneChunk,
          stone,
          r() > 0.33 ? rock : deep,
          5.1 * sign + sin(a) * d,
          0.02,
          z + cos(a) * d,
          0.07 + r() * 0.19,
          0.04 + r() * 0.2,
          0.15 + r() * 0.16,
          rot(r(), r()),
        )
      }
    }
    for (const z of sign === -1 ? [-11.3, -0.845, 6.41, 11.42] : [-11.7, -9.92, -0.39, 3.86]) {
      const x = sign * 10.54
      box(masonry, rock, x, 0.437, z, 1, 0.894, 1.67)
      box(stone, trim, x, 0.936, z, 1.09, 0.13, 1.71)
      candles(x, 1, z - 0.25, 3 + Math.floor(r() * 9), 0.363)
      skull(x - sign * 0.168, 1, z + 0.29, -sign * 1.244, 1.09)
      bones(x - sign * 0.1, 1, z + 0.287, 5)
    }
    for (const k of signs) {
      const x = k * 3.8,
        z = sign * 14.512
      const y = sign === 1 ? 0 : 0.88
      corner(x, z, 0.56, y)
      candles(x, y + 0.64, z, 6, 0.339)
    }
    for (let j = 0; j < 7; j++) {
      const xx = sign * (2.22 + r() * 2.35),
        zz = -11.05 - r() * 0.066
      bake(
        stoneChunk,
        stone,
        rock,
        xx,
        0.2,
        zz,
        0.43 * r(),
        0.21 + r() * 0.68,
        0.25 + r() * 0.37,
        rot(r(), r()),
      )
    }
  }
  yield
  // Iron suspension chains
  function chain(a, b, len, mat, color) {
    const dir = b.clone().sub(a),
      count = Math.floor(dir.length() / len),
      rotation = new THREE.Quaternion().setFromUnitVectors(axes, dir.normalize())
    for (let i = 0; i <= count; i++) {
      const p = a.clone().lerp(b, i / count)
      const twist = new THREE.Quaternion().setFromAxisAngle(axes, (i % 2) * PI * 0.5 + 0.27 + 0.19 * r())
      bake(
        ringGeo,
        mat,
        color,
        p.x,
        p.y,
        p.z,
        len * 0.422,
        len * 0.76,
        len * 0.608,
        rotation.clone().multiply(twist),
      )
    }
  }
  const drippingWax = surface(tex.rubble, 2, 13, 0x502c1c, 0.014)
  const agedWood = surface(tex.oak, 0.45, 12, 0x241e14, 0.04)
  // Pairs of candle stands flank the initial view. Loose chains, bone fragments,
  // broken ribs, individual pools of wax and wax trails add detail at arm's length.
  function trails(x, y, z, scale) {
    for (let j = 0; j < 19; j++) {
      const u = x + (r() - 0.5) * 0.81 * scale
      const start = vec(u, y + 0.022, z + 0.013)
      let len = (0.068 + 0.38 * r() ** 2) * scale
      const end = vec(u + 0.025 * r(), y - len, z + 0.016)
      const w = 0.01 + r() * 0.029
      rod(drippingWax, 0xd7bb87, start, end, w, 5, w * 0.44)
      sphere(drippingWax, 0xd7bb87, end.x, end.y, end.z, w * 0.56, w, w * 0.56)
      sphere(drippingWax, 0xddc79c, u, y + 0.013, z - 0.068, w * 1.5, w * 0.53, 0.112)
    }
  }
  for (const side of signs) {
    yield
    const X = side * 2.68,
      Z = 7.6
    const plinth = (y, width, height, color, mat = stone) => {
      box(mat, color, X, y, Z, width, height, width)
    }
    plinth(0.092, 1.1, 0.21, rock)
    plinth(0.348, 0.97, 0.33, trim)
    plinth(0.47, 0.98, 0.09, deep, iron)
    plinth(0.544, 0.876, 0.099, deep)
    plinth(0.65, 1.066, 0.13, rock)
    plinth(0.714, 1.03, 0.031, trim)
    for (const k of signs) {
      box(iron, rust, X + k * 0.372, 0.362, Z + 0.51, 0.065, 0.33, 0.043)
      for (const y of [0.246, 0.44]) sphere(metal, brass, X + k * 0.372, y, Z + 0.53, 0.022, 0.022, 0.023)
    }
    bake(ringGeo, iron, rust, X, 0.461, Z + 0.586, 0.136, 0.139, 0.134, rot(0, side * 0.19, 0.1))
    candles(X - side * 0.077, 0.732, Z - 0.146, side < 0 ? 4 : 8, 0.31)
    for (let j = 0; j < (side < 0 ? 2 : 4); j++) {
      const u = X - side * (0.386 + 0.042 * (j % 2)),
        v = Z - 0.298 + j * 0.172
      const h = 0.732 + (side < 0 ? [0.536, 0.226] : [0.167, 0.482, 0.271, 0.397])[j]
      pillar(
        bone,
        0xf8dbab,
        u,
        v,
        [
          [0.079, 0.732],
          [0.066, 0.816],
          [0.061, h - 0.023],
          [0.065, h],
          [0.042, h - 0.002],
          [0, h - 0.019],
        ],
        13,
      )
      for (let i = 0; i < 13; i++) {
        const a = (i * TAU) / 13 + 0.112 * sin(i * 1.62),
          H = 0.733 + (h - 0.735) * (0.61 + 0.28 * sin(7.61 * a) + 0.16 * cos(3.1 * a))
        rod(
          bone,
          0xf1d7ac,
          vec(u + 0.061 * sin(a), Math.max(H, 0.733), v + 0.061 * cos(a)),
          vec(u + 0.061 * sin(a), h - 0.004, v + 0.061 * cos(a)),
          0.007,
          5,
          0.019,
        )
      }
      fire.push([u, h + 0.071, v, 0.068, 8.7 + 3.7 * (j + 0.2)])
    }
    if (side < 0) {
      skull(X + 0.24, 0.719, Z + 0.096, 0.317, 1.33)
      skull(X + 0.023, 0.74, Z + 0.068, 0.68, 1.15)
      bones(X + 0.13, 0.762, Z + 0.293, 10)
      bones(X + 0.39, 0.729, Z + 0.174, 6)
    } else {
      skull(X - 0.034, 0.726, Z + 0.248, -0.86, 1.04)
      bones(X - 0.216, 0.727, Z + 0.31, 5)
    }
    bones(X + side * 0.141, 0.73, Z + 0.232, 7)
    skull(X + side * 0.271, 0.728, Z - 0.226, -side * 1.48, 1.15)
    skull(X - side * 0.234, 0.021, Z + 0.578, -side * 0.37, 1.15)
    trails(X, 0.728, Z + 0.535, 1)
    for (let j = 0; j < 7; j++) {
      const axis = Z - 0.34 + 0.049 * j
      const d = 0.728 - (j % 3 === 0 ? 0.29 : 0.113 + 0.052 * sin(j * 2.42))
      rod(
        drippingWax,
        0xceac7c,
        vec(X - side * 0.531, d, axis),
        vec(X - side * 0.534, 0.729, axis),
        0.011,
        6,
        0.027,
      )
      sphere(drippingWax, 0xd9bc8d, X - side * 0.5, 0.731, axis, 0.083, 0.012, 0.044)
    }
    // Low ambient fill on the stand falls off before reaching the playing area.
    const standLight = new THREE.PointLight(0xffbf78, 0.235, 3.25, 1.64)
    standLight.position.set(X - side * 0.468, 1.331, Z + 0.086)
    room.add(standLight)
    stands.push(standLight)
    for (let j = 0; j < 8; j++) {
      const points = []
      for (let i = 0; i <= 6; i++) {
        const a = PI * (0.07 + i / 7)
        points.push(
          vec(
            X + side * 0.56 + cos(a) * (0.07 + j * 0.012),
            0.06 + sin(a) * (0.096 + j * 0.009),
            Z + 0.1 + j * 0.049,
          ),
        )
      }
      tube(bone, 0xbba487, points, 0.014, 7, 4)
    }
    for (let j = 0; j < 29; j++) {
      const a = r() * TAU,
        d = 0.52 + r() * 0.29
      bake(
        stoneChunk,
        stone,
        r() > 0.27 ? trim : deep,
        X + sin(a) * d,
        0.013,
        Z + cos(a) * d,
        0.026 + r() * 0.129,
        0.01 + r() * 0.119,
        0.021 + r() * 0.144,
        rot(r(), r()),
      )
    }
    chain(vec(X + side * 0.475, 0.806, Z + 0.451), vec(X - 0.017, 0.811, Z + 0.465), 0.088, iron, rust)
    chain(vec(X - 0.017, 0.811, Z + 0.465), vec(X + side * 0.095, 0.583, Z + 0.6), 0.088, iron, rust)
    chain(vec(X + side * 0.095, 0.583, Z + 0.6), vec(X + side * 0.13, 0.091, Z + 0.611), 0.088, iron, rust)
    chain(vec(X + side * 0.13, 0.091, Z + 0.611), vec(X + side * 0.749, 0.044, Z + 0.542), 0.088, iron, rust)
    for (const z of [-8, 0, 8]) {
      yield
      trails(side * 4.26, 0.652, z + 0.571, 0.76)
      bones(side * 4.226, 0.022, z + 0.814, 5)
      skull(side * 4.733, 0.026, z + 0.947, -side * 0.56, 0.88)
      // Chains, bells and clamps hang from the pillars beside the banners.
      const x = 5.1 * side
      for (const sign of signs) {
        const cx = x + sign * 0.729,
          cy = 4.75 + r() * 1.25
        bake(ringGeo, metal, brass, cx, 7.27, z + 0.824, 0.077, 0.082, 0.077, rot(0, 0, 0.04))
        chain(vec(cx, 7.25, z + 0.895), vec(cx, cy, z + 0.914), 0.097, iron, rust)
        pillar(
          metal,
          rust,
          cx,
          z + 0.914,
          [
            [0.141, cy - 0.29],
            [0.148, cy - 0.256],
            [0.106, cy - 0.2],
            [0.086, cy - 0.065],
            [0.039, cy - 0.003],
            [0, cy + 0.011],
          ],
          8,
        )
        sphere(iron, rust, cx, cy - 0.258, z + 0.914, 0.055, 0.052, 0.052)
      }
      for (let j = 0; j < 12; j++) {
        const a = (j * TAU) / 12
        sphere(metal, brass, x + 0.809 * cos(a), 1.267, z + 0.809 * sin(a), 0.025, 0.025, 0.025)
      }
    }
    for (let j = 0; j < 24; j++) {
      const a = r() * TAU,
        d = 1 + r() * 0.82
      const x = side * (5.1 + d * cos(a)),
        z = -8 + sin(a) * d
      bake(stoneChunk, stone, trim, x, 0.022, z, 0.228 * r(), 0.094 * r(), 0.126 * r(), rot(r(), r()))
      if (j % 5 === 0) skull(x, 0, z, -r() * TAU, 0.89 + r() * 0.37)
    }
    for (const z of side < 0 ? [-8, 8] : [0]) {
      const u = side * 10.198
      box(agedWood, 0xb09576, u, 0.482, z + 1.464, 0.68, 0.63, 1.76, side * 0.08)
      bones(u, 0.813, z + 1.392, 9)
      for (let i = 0; i < 5; i++)
        skull(u + 0.084 * (r() - 0.5), 0.794, z + 0.911 + 0.256 * i, -side * (1.14 + 0.67 * r()), 0.85)
      rod(iron, black, vec(u - side * 0.227, 0.833, z + 0.647), vec(u - side * 0.227, 0.833, z + 2.247), 0.025)
    }
  }
  yield
  // Fine silk ribbons: the alpha map preserves the gaps between individual
  // strands and is shared by every web in the room.
  const silk = document.createElement('canvas')
  silk.width = silk.height = 512
  const ctx = silk.getContext('2d')
  const webLines = []
  for (let i = 0; i <= 16; i++) {
    const angle = (i / 16) * PI * 0.5
    const radius = 475 - 150 * sin(2 * angle) + r() * 19
    const p = [506 - cos(angle) * radius, 4 + sin(angle) * radius]
    webLines.push(p)
    ctx.beginPath()
    ctx.moveTo(507, 4)
    ctx.quadraticCurveTo((506 + p[0]) * 0.5, (4 + p[1]) * 0.5 + r() * 73, p[0], p[1])
    ctx.lineWidth = 0.32 + r() * 1.86
    ctx.strokeStyle = 'rgba(213,221,218,.77)'
    ctx.stroke()
  }
  for (let i = 0; i < 21; i++) {
    const f = 0.13 + i * 0.043
    let x, y
    for (const [j, q] of webLines.entries()) {
      const u = 506 + f * (q[0] - 506),
        v = 4 + f * (q[1] - 4) + f * (1 - f) * 56
      if (j && r() > 0.18) {
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.quadraticCurveTo((u + x) / 2, (v + y) / 2 + 1 + r() * 11, u, v)
        ctx.strokeStyle = 'rgba(202,216,224,' + (0.24 + r() * 0.43) + ')'
        ctx.lineWidth = 0.4 + 1.77 * r()
        ctx.stroke()
      }
      x = u
      y = v
    }
  }
  for (let j = 0; j < 42; j++) {
    const x = 350 + r() * 151,
      y = 70 + r() * 240
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.quadraticCurveTo(x + r() * 18, y + 30, x + r() * 16, y + 60 + r() * 135)
    ctx.strokeStyle = 'rgba(201,210,223,.47)'
    ctx.lineWidth = 0.33 + r() * 0.77
    ctx.stroke()
  }
  const web = new THREE.MeshBasicMaterial({
    map: new THREE.CanvasTexture(silk),
    transparent: true,
    side: THREE.DoubleSide,
    vertexColors: true,
    depthWrite: false,
    opacity: 0.27,
  })
  const silkPlane = new THREE.PlaneGeometry(1, 1, 8, 8)
  const silkPos = silkPlane.attributes.position
  for (let i = 0; i < silkPos.count; i++)
    silkPos.setZ(i, 0.13 * cos(silkPos.getX(i) * 4) * cos(silkPos.getY(i) * 5))
  for (const side of signs) {
    for (const z of [-8, 0, 8]) {
      const angle = side > 0 ? 0.29 : PI - 0.29
      bake(silkPlane, web, WHITE, side * 3.713, 6.22, z + 0.22, 1.71, 2.19, 1, rot(0, angle))
      bake(silkPlane, web, WHITE, side * 6.37, 6.62, z + 0.22, 1.59, 2.11, 1, rot(0, angle + PI))
      bake(silkPlane, web, WHITE, side * 10.398, 6.09, z + 1.66, 2.09, 2.63, 1, rot(0, PI / 2))
    }
    bake(silkPlane, web, WHITE, side * 2.87, 0.498, 8.143, 0.379, 0.42, 0.29, rot(0, side * 0.17))
    bake(silkPlane, web, WHITE, side * 2.58, 4.381, 14.223, 1.29, 1.83, 1, rot(0, side > 0 ? 0.38 : PI - 0.38))
  }
  // Cut-stone jambs, corbels, hinge straps and a small rose above the west door.
  for (const s of signs) {
    for (let i = 0; i < 8; i++) {
      const y = i * 0.55
      box(stone, i % 3 === 0 ? rock : trim, s * 2.704, y + 0.275, 14.541, 0.42, 0.54, 0.39)
    }
    for (let i = 0; i < 6; i++) {
      const x = s * (0.42 + i * 0.38)
      const h = 6.887 - (i / 5) ** 1.6 * 1.88
      box(iron, rust, x, 0.5 * (4.45 + h), 14.385, 0.065, h - 4.45, 0.039)
      sphere(metal, rust, x, 4.485, 14.357, 0.06, 0.064, 0.04)
    }
    box(iron, black, s * 1.31, 4.411, 14.397, 2.68, 0.129, 0.094)
    for (const h of [0.448, 1.865, 3.633]) {
      for (const t of signs) {
        tube(
          iron,
          deep,
          [
            vec(s * 1.834, h, 14.506),
            vec(s * 1.334, h + t * 0.074, 14.505),
            vec(s * 1.23, h + t * 0.328, 14.5),
            vec(s * 1.44, h + t * 0.319, 14.495),
            vec(s * 1.481, h + t * 0.192, 14.479),
          ],
          0.053,
          8,
          5,
        )
        sphere(metal, rust, s * 1.481, h + t * 0.192, 14.474, 0.058, 0.053, 0.035)
      }
    }
    chain(vec(s * 2.336, 3.67, 14.477), vec(s * 0.37, 1.753, 14.269), 0.177, iron, rust)
    chain(vec(s * 0.37, 1.753, 14.269), vec(-s * 0.283, 1.095, 14.184), 0.177, iron, rust)
    chain(vec(s * 0.283, 1.095, 14.184), vec(s * 0.278, 0.063, 14.227), 0.177, iron, rust)
  }
  const circle = new THREE.CircleGeometry(1.76, 48)
  bake(circle, glowglass, 0x677a8d, 0, 10.65, 14.79)
  for (const d of [0.351, 0.71, 1.697, 1.946]) {
    bake(new THREE.TorusGeometry(d, d < 1 ? 0.089 : 0.135, 7, 38), stone, rock, 0, 10.65, 14.68)
  }
  for (let j = 0; j < 12; j++) {
    const a = (TAU * j) / 12
    const radial = (R) => vec(R * sin(a), 10.65 + R * cos(a), 14.589)
    rod(iron, deep, radial(0.32), radial(1.684), 0.045, 7)
    bake(
      new THREE.TorusGeometry(0.306, 0.052, 4, 12),
      stone,
      rock,
      sin(a + 0.2618) * 1.25,
      10.65 + cos(a + 0.2618) * 1.25,
      14.658,
    )
  }
  // Stains on stone follow the grain and collect under the altar.
  const scar = document.createElement('canvas')
  scar.width = scar.height = 384
  const cx = scar.getContext('2d')
  for (let j = 0; j < 280; j++) {
    const u = 0.5 + (r() - 0.5) * (0.3 + r() * 0.64),
      v = 0.08 + r() ** 2 * 0.93
    const w = 0.43 + r() ** 6 * 12
    cx.fillStyle = 'rgba(69,7,6,' + (0.35 + 0.56 * r()) + ')'
    cx.beginPath()
    cx.ellipse(u * 384, v * 384, w, Math.max(w, r() ** 4 * 72), r() * 0.12 - 0.06, 0, TAU)
    cx.fill()
  }
  const stainMap = new THREE.CanvasTexture(scar)
  stainMap.colorSpace = THREE.SRGBColorSpace
  const stain = new THREE.MeshPhongMaterial({
    map: stainMap,
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: false,
    shininess: 33,
    specular: 0x301411,
  })
  const panel = new THREE.PlaneGeometry()
  bake(panel, stain, WHITE, 0.19, 1.598, -12.444, 0.94, 1.075, 1)
  bake(panel, stain, WHITE, 0.086, 1.002, -11.84, 1.12, 1.12, 1, rot(-PI / 2))
  for (let i = 0; i < 5; i++)
    bake(panel, stain, WHITE, 0.06 - i * 0.055, 0.088 + i * 0.176, -10.928 - 0.32 * i, 0.58, 0.182, 1)
  for (const s of signs) {
    for (const z of [-8, 0, 8]) {
      bake(panel, stain, WHITE, s * 4.298, 0.314, z + 0.537, 0.61, 0.473, 1)
      bake(panel, stain, WHITE, s * 4.287, 0.663, z + 0.312, 0.65, 0.38, 1, rot(-PI / 2))
    }
    bake(panel, stain, WHITE, s * 2.68, 0.733, 7.594, 0.945, 0.945, 1, rot(-PI / 2))
  }
  yield
  yield* collapse({
    sectional,
    r,
    vec,
    bake,
    rot,
    box,
    rod,
    tube,
    sphere,
    ringGeo,
    pillar,
    skull,
    skullMat,
    cranium,
    bones,
    stone,
    wood,
    iron,
    metal,
    bone,
    fabric,
    rock,
    trim,
    brass,
    deep,
    rust,
    black,
    candles,
    stain,
    panel,
    web,
  })
  yield
  const crown = vec(0, 8.64, -11.84)
  for (const side of signs) {
    chain(crown, vec(5.06 * side, 13.7, -8), 0.34, iron, deep)
    chain(crown, vec(4.9 * side, 13.98, -14.86), 0.27, iron, black)
    for (const z of [-8, 8]) {
      const x = side * 5.1
      chain(vec(x, 8, z + 0.86), vec(x, 5.29, z + 0.86), 0.115, iron, black)
    }
  }
  chain(crown, vec(0, 16.4, -11.9), 0.34, iron, deep)
  yield
  yield* flush()
  group = bell
  const B = -4.97
  // Bell profile is closed on the inside to give a heavy, hollow bronze lip.
  const profile = [
    [0.001, 4.11],
    [1.36, 3.98],
    [1.56, 3.64],
    [1.66, 2.47],
    [1.87, 1.25],
    [2.19, 0.49],
    [2.56, 0.04],
    [2.82, 0],
    [2.88, 0.044],
    [2.86, 0.155],
    [2.62, 0.55],
    [2.49, 0.77],
    [2.35, 0.87],
    [2.22, 1.21],
    [2.107, 1.51],
    [1.988, 2.17],
    [1.876, 3.61],
    [1.86, 3.92],
    [1.895, 4.07],
    [1.84, 4.22],
    [1.58, 4.42],
    [1.21, 4.55],
    [0.61, 4.61],
    [0.55, 4.69],
    [0.02, 4.69],
  ]
  const bellBronze = 0x958c81
  pillar(
    metal,
    bellBronze,
    0,
    0,
    profile.map(([s, h]) => [s, B + h]),
    72,
  )
  bake(new THREE.TorusGeometry(0.424, 0.148, 9, 32), metal, rust, 0, -0.01, 0)
  rod(iron, deep, vec(0, B + 0.55, 0), vec(0, B + 4.37, 0), 0.124)
  sphere(metal, brass, 0, B + 0.377, 0, 0.343, 0.39, 0.343)
  function braid(rad, h, thickness, col) {
    bake(new THREE.TorusGeometry(rad, thickness, 5, 56), metal, col, 0, B + h, 0, 1, 1, 1, rot(PI / 2))
  }
  for (const [rad, h, t] of [
    [2.86, 0.084, 0.043],
    [2.73, 0.375, 0.024],
    [2.54, 0.712, 0.039],
    [2.415, 0.85, 0.039],
    [2.177, 1.33, 0.05],
    [2.105, 1.53, 0.033],
    [1.89, 3.76, 0.035],
    [1.86, 3.92, 0.02],
    [1.89, 4.062, 0.052],
    [1.77, 4.277, 0.027],
    [0.595, 4.65, 0.052],
  ])
    braid(rad, h, t, brass)
  const polar = (a, rad, h) => vec(rad * sin(a), B + h, rad * cos(a))
  for (let i = 0; i < 16; i++) {
    const a = (TAU * i) / 16,
      l = a - PI / 16,
      r = a + PI / 16
    rod(metal, brass, polar(l, 2.106, 1.53), polar(l, 1.94, 3.08), 0.041)
    arch(polar(l, 1.93, 3.08), polar(r, 1.93, 3.08), 0.59, 0.046, metal, brass)
    const foot = polar(a, 2.11, 1.616),
      top = polar(a, 1.97, 2.61)
    rod(metal, 0x928675, foot, top, 0.213, 7, 0.113)
    const head = polar(a, 1.96, 2.747)
    sphere(metal, brass, head.x, head.y, head.z, 0.132, 0.205, 0.122, a)
    const halo = polar(a, 1.952, 2.775)
    bake(ringGeo, metal, brass, halo.x, halo.y, halo.z, 0.21, 0.212, 0.21, rot(0.069, a))
    for (const k of signs)
      rod(metal, brass, polar(a + k * 0.05, 2.027, 2.288), polar(a + k * 0.092, 2.07, 2.537), 0.055, 5, 0.044)
    const pip = polar(a, 1.923, 3.184)
    bake(stoneChunk, metal, brass, pip.x, pip.y, pip.z, 0.08, 0.131, 0.083, rot(0, a))
  }
  for (let i = 0; i < 48; i++) {
    const a = (i * TAU) / 48
    const o = polar(a, 2.29, 1.076)
    bake(stoneChunk, metal, rust, o.x, o.y, o.z, 0.118, 0.168, 0.061, rot(0.31, a))
    const top = polar(a, 1.849, 4.194)
    sphere(metal, brass, top.x, top.y, top.z, 0.068, 0.063, 0.067)
  }
  const crack = [
    [0.012, 2.913, 0.031],
    [0.144, 2.913, 0.045],
    [0.178, 2.85, 0.098],
    [0.287, 2.798, 0.078],
    [0.31, 2.773, 0.165],
    [0.437, 2.691, 0.189],
    [0.451, 2.691, 0.241],
    [0.56, 2.656, 0.18],
    [0.647, 2.612, 0.28],
    [0.858, 2.491, 0.311],
    [0.946, 2.373, 0.37],
    [1.041, 2.359, 0.36],
    [1.14, 2.307, 0.49],
    [1.39, 2.216, 0.6],
    [1.55, 2.166, 0.597],
    [1.81, 2.084, 0.72],
  ]
  for (let i = 1; i < crack.length; i++) {
    const pt = (k) => polar(crack[k][2], crack[k][1], crack[k][0])
    const radius = 0.15 * (1 - i / crack.length) + 0.015
    rod(dark, 0x110b0b, pt(i - 1), pt(i), radius, 6)
    const toward = vec(0.002, 0, radius * 0.997)
    rod(fireglass, WHITE, pt(i - 1).add(toward), pt(i).add(toward), radius * 0.24, 5)
  }
  for (let i = 0; i < 33; i++) {
    const a = r() * TAU
    rod(iron, 0x4d1515, polar(a, 2.79, 0.039), polar(a, 2.79, -(r() ** 2) * 0.29), r() * 0.04 + 0.01, 5, 0.004)
  }
  yield
  yield* flush()
  yield
  // Blood beads retain the bell's lateral velocity when they leave the lip.
  const bead = new THREE.SphereGeometry(1, 6, 5)
  const running = new THREE.MeshPhongMaterial({ color: 0x450607, shininess: 42, specular: 0x934947 })
  const drops = new THREE.InstancedMesh(bead, running, 37)
  drops.frustumCulled = false
  const falling = Array.from({ length: 37 }, () => ({ age: 20 }))
  let nextDrop = 0,
    lastDrop = 0,
    roofDrip = 0
  function precipitation(t, dt) {
    if (t >= lastDrop || t < lastDrop - 1) {
      const start = polar(0.032, 2.859, 0.013)
        .multiplyScalar(bell.scale.x)
        .applyEuler(bell.rotation)
        .add(bell.position)
      const vel = 4.912 * 3.65 * Math.cos(passed * 3.65) * Math.exp(-passed * 0.51) * 0.254
      const part = falling[nextDrop++ % falling.length]
      Object.assign(part, { start, age: 0, velocity: vel + 0.12 * (r() - 0.5), size: 0.011 + 0.016 * r() })
      lastDrop = t + 0.034 + r() ** 3 * 0.12
    }
    let count = 0
    for (const part of falling) {
      const age = (part.age += dt)
      if (age >= 1) continue
      const xx = part.start.x + age * part.velocity,
        yy = part.start.y - (0.55 + 4.9 * age) * age,
        zz = part.start.z
      if (yy < 0) {
        part.age = 2
        if (count % 3 === 0) water.ripple(xx, zz)
        continue
      }
      const w = part.size
      m.makeScale(w, 0.08 + age * 0.135, w)
      m.setPosition(xx, yy, zz)
      drops.setMatrixAt(count++, m)
    }
    drops.count = count
    drops.instanceMatrix.needsUpdate = true
    if (t >= roofDrip || t < roofDrip - 1.95) {
      roofDrip = t + 0.34 + r() * 1.1
      water.ripple((r() - 0.5) * 9.2, (r() - 0.5) * 17.2)
    }
  }
  room.add(drops)
  const time = current,
    alarm = { value: 0 },
    attack = { value: 0 }
  function spriteCloud(points, kind) {
    const g = new THREE.InstancedBufferGeometry()
    const plane = new THREE.PlaneGeometry(2, 2)
    g.index = plane.index
    g.setAttribute('position', plane.attributes.position)
    g.setAttribute(
      'source',
      new THREE.InstancedBufferAttribute(new Float32Array(points.flatMap((p) => p.slice(0, 3))), 3),
    )
    g.setAttribute(
      'flicker',
      new THREE.InstancedBufferAttribute(new Float32Array(points.flatMap((p) => p.slice(3))), 2),
    )
    g.instanceCount = points.length
    const mat = new THREE.ShaderMaterial({
      uniforms: { t: time, alarm, attack, shock, noise: { value: tex.water } },
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      transparent: true,
      vertexShader: `
      attribute vec3 source;
      attribute vec2 flicker;
      uniform float t,shock;
      varying vec2 p;
      varying float seed,amp,blow;
      void main(){
        seed=flicker.y;
        blow=shock-distance(source.xz,vec2(0.,-11.84))*.042;
        amp=.91+.11*sin(t*5.+seed)+.066*sin(t*11.1+seed*3.)+.034*sin(14.*t+seed*5.34);
        vec4 view=modelViewMatrix*vec4(source,1.);
        p=position.xy;
        view.xy+=p*flicker.x*vec2(${kind === 0 ? '8.,8.' : kind === 1 ? '1.,.31' : '1.,1.'});
        gl_Position=projectionMatrix*view;
      }`,
      fragmentShader: `
      varying vec2 p;
      varying float seed,amp,blow;
      uniform sampler2D noise;
      uniform float t,alarm,attack;
      void main(){
        float d=length(p);
        if(d>1.)discard;
        vec3 color;
        ${
          kind === 0
            ? `
          vec2 q=p*vec2(27.,6.2);
          q.y/=amp;
          q.x+=sin(t*7.+seed)*max(0.,q.y)*.34;
          q.x*=1.+max(-.5,q.y)*.76;
          float hot=1.-smoothstep(.16,1.,length(q));
          float gust=smoothstep(-.05,.08,blow)*(1.-smoothstep(.37,1.13,blow));
          float relit=seed>7.1?0.:1.;
          float fade=1.-max(gust,attack*(1.-relit)*smoothstep(-.08,.106,blow));
          color=vec3(1.,.39,.102)*(.052*pow(1.-d,3.)+.27*exp(-10.*d))*amp;
          color+=vec3(3.34,1.61,.54)*hot;
          color*=fade;
          if(blow>0.&&blow<2.21){
            float rise=blow*.49;
            vec2 plume=p-vec2(sin(4.1*blow+seed)*.134*rise,rise);
            plume.x+=.064*sin(seed+plume.y*9.-2.*blow);
            float vapor=exp(-dot(plume*vec2(7.,3.),plume*vec2(7.,3.)));
            color+=vec3(.106,.133,.151)*vapor*(1.-smoothstep(.44,1.91,blow))*gust;
          }
        `
            : kind === 1
              ? `
          float n=texture2D(noise,p*.37+vec2(t*.018+seed,-t*.006)).r;
          color=vec3(.43,.53,.61)*n*n*pow(1.-d,2.)*.088;
        `
              : `
          color=vec3(.31,.41,.56)*pow(1.-d,2.)*.117;
        `
        }
        gl_FragColor=vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    })
    const mesh = new THREE.Mesh(g, mat)
    mesh.frustumCulled = false
    mesh.renderOrder = kind === 0 ? 4 : 1
    room.add(mesh)
  }
  spriteCloud(fire, 0)
  const haze = []
  for (let i = 0; i < 26; i++)
    haze.push([(r() - 0.5) * 19, 0.32 + r() * 1.29, (r() - 0.5) * 25, 2.45 + r() * 3.44, r() * 31])
  spriteCloud(haze, 1)
  spriteCloud(
    [
      [0, 8.24, -14.1, 7.27, 0],
      [-10.4, 4.2, -11.5, 4, 0],
      [10.4, 4.2, -11.5, 4, 0],
      [-10.4, 4.2, 4, 4, 0],
      [10.4, 4.2, 4, 4, 0],
    ],
    2,
  )
  function shaft(from, to, top, bottom, warm = false) {
    const length = to.distanceTo(from)
    const mat = new THREE.ShaderMaterial({
      uniforms: { t: time, alarm, attack, shock, noise: { value: tex.water } },
      depthWrite: false,
      transparent: true,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        varying vec2 vUv;varying float facing;
        void main(){
          vec4 eye=modelViewMatrix*vec4(position,1.);
          facing=abs(dot(normalize(normalMatrix*normal),normalize(eye.xyz)));
          vUv=uv;
          gl_Position=projectionMatrix*eye;
        }`,
      fragmentShader: `
        varying vec2 vUv;
        varying float facing;
        uniform sampler2D noise;
        uniform float t,alarm;
        void main(){
          float n=texture2D(noise,vec2(vUv.x,vUv.y*.32+t*.011)).r;
          vec3 c=${warm ? 'vec3(.39,.014,.002)*alarm' : 'vec3(.021,.026,.032)'};
          float v=sin(3.14159*clamp(vUv.y*.81+.014,.0,1.));
          gl_FragColor=vec4(c*v*(.2+n*n)*facing,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    })
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(top, bottom, length, 22, 1, true), mat)
    cone.position.copy(from).lerp(to, 0.5)
    cone.quaternion.setFromUnitVectors(axes, from.clone().sub(to).normalize())
    room.add(cone)
    return cone
  }
  const aura = shaft(vec(0, 3.46, -11.85), vec(0, 0.07, -11.85), 1.84, 3.15, true)
  for (let i = 0; i < 4; i++)
    shaft(
      vec(-2.19 + i * 1.21, 11.74 - i * 0.27, -14.66),
      vec(0.17 + i * 1.66, 0.06, -2.8),
      i === 2 ? 0.75 : 0.21,
      i === 2 ? 1.71 : 0.94,
    )
  for (const s of signs)
    for (const z of [-11.5, 4]) {
      if (z === 4 && s === 1) continue
      shaft(vec(s * 10.62, 6.44, z), vec(s * 2, 0.04, z + 3.2), 0.67, 1.68)
    }
  for (let i = 0; i < 3; i++)
    shaft(vec(-10.66, 5.71, 3.42 + 0.418 * i), vec(-3.58, 0.04, 5.27 + 0.568 * i), 0.253, 0.738)
  const motes = new THREE.BufferGeometry()
  motes.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
      Array.from({ length: 1200 }, () => [(r() - 0.5) * 21, r() * 9, (r() - 0.5) * 29]).flat(),
      3,
    ),
  )
  const dust = new THREE.Points(
    motes,
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { t: time },
      vertexShader: `
      uniform float t;
      varying float fade;
      void main(){
        vec3 p=position;
        p.x+=.19*sin(t*.44+p.y);
        p.y+=.31*sin(t*.31+p.x)+.11*cos(t*.71+p.z);
        p.z+=.17*sin(t*.27+p.x);
        vec4 eye=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*eye;
        gl_PointSize=clamp(7./(-eye.z),1.,3.);
        fade=.15*(.45+.55*sin(t*1.2+position.z))*smoothstep(.2,3.,-eye.z)*(1.-smoothstep(7.,19.,-eye.z));
      }`,
      fragmentShader: `
      varying float fade;
      void main(){gl_FragColor=vec4(vec3(.65,.77,.9)*max(fade,0.),1.);}
    `,
    }),
  )
  room.add(dust)
  // Keep the dynamic actors, bell, window, walls and flames in the water.
  // The reflected columns are silhouettes, so the carved stone, side chains
  // and tiny metal trim no longer go through a second geometry pass.
  room.traverse((o) => {
    if (
      o.isLight ||
      o.parent === bell ||
      o.material === glowglass ||
      o.material === masonry ||
      o.material === dark ||
      o === aura ||
      o.renderOrder === 4
    )
      o.layers.enable(2)
  })
  const mirrorPiers = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(0.68, 0.91, 8, 9),
    new THREE.MeshBasicMaterial({ color: 0x151821 }),
    10,
  )
  let pier = 0
  for (const sx of signs)
    for (const z of [-14.78, -8, 0, 8, 14.78]) {
      m.makeTranslation(sx * 5.1, 4, z)
      mirrorPiers.setMatrixAt(pier++, m)
    }
  mirrorPiers.layers.set(2)
  room.add(mirrorPiers)
  // Most lamps have a range of only a few metres. Skip their attenuation,
  // specular powers and BRDF terms completely outside that exact radius.
  const lightChunk = THREE.ShaderChunk.lights_fragment_begin
  const nearLights = lightChunk.replace(
    /getPointLightInfo\( pointLight,[\s\S]*?RE_Direct\( directLight,[^;]+;/,
    (body) => `{ vec3 toLamp=pointLight.position-geometryPosition;
      if(pointLight.distance<=0. || dot(toLamp,toLamp)<pointLight.distance*pointLight.distance){
        ${body}
      }
    }`,
  )
  const optimized = new Set()
  room.traverse((o) => {
    const mat = o.material
    if (!mat?.isMeshPhongMaterial || optimized.has(mat)) return
    optimized.add(mat)
    const previous = mat.onBeforeCompile
    const key = mat.customProgramCacheKey()
    mat.customProgramCacheKey = () => key + '-local-lights'
    mat.onBeforeCompile = function (shader, renderer) {
      previous.call(this, shader, renderer)
      shader.fragmentShader = shader.fragmentShader.replace('#include <lights_fragment_begin>', nearLights)
    }
  })
  const water = createWater(scene, renderer, tex)
  let passed = 10
  const candlePower = [0.651, 1.49, 0.99, 1.16, 0.57, 1.355]
  const afterGlow = [0.14, 0.064, 0.25, 0.084, 0.036, 0.19]
  const api = {
    maps: tex,
    reset() {
      passed = shock.value = 15
      time.value = attack.value = alarm.value = 0
      roofDrip = lastDrop = 0
      for (const b of falling) b.age = 20
      water.reset()
    },
    reflections: true,
    ripple: water.ripple,
    toll() {
      passed = 0
      water.ripple(0, -10.66)
    },
    update(t, dt, combat) {
      passed += dt
      const swing = Math.exp(-passed * 0.51),
        a = sin(passed * 3.65) * swing * 0.254
      bell.rotation.z = a
      bell.rotation.x = 0.025 * swing * sin(passed * 4.5)
      const heat = Math.min(1.52, combat * (0.95 + 0.055 * sin(t * 5.2)) + 0.76 * swing)
      alarm.value = heat
      attack.value = combat
      shock.value = passed
      const darken = Math.max(0, 1 - passed / 1.1)
      hemi.intensity = 0.658 - 0.136 * combat - 0.19 * darken
      fill.intensity = 0.608 - 0.144 * combat - 0.25 * darken
      moon.intensity = 1.474 + 0.15 * sin(t * 0.354) + 0.732 * darken
      glowglass.color.setScalar(0.863 + 0.081 * sin(t * 0.268) + 0.296 * darken)

      time.value = t
      red.intensity = heat * 25.7
      shrineLight.intensity = (0.751 + 0.079 * sin(t * 5.146) + 0.081 * sin(t * 9.27)) * (1 - 0.894 * combat)
      coldSide.intensity = 8.05 + 0.266 * sin(t * 0.673) + 1.041 * darken
      red.position.x = 4.51 * a
      red.position.y = 2.85 + Math.abs(a) * 0.69
      aura.position.x = a * 3.5
      aura.rotation.z = a * 0.42
      fireglass.color.setRGB(0.024 + heat * 1.495, 0.001 + heat * 0.012, 0.001 + heat * 0.003)
      const shade = (z, remaining) => {
        const u = passed - (z + 11.84) * 0.042
        return (
          1 -
          THREE.MathUtils.smoothstep(u, -0.016, 0.091) *
            (1 -
              remaining * THREE.MathUtils.smoothstep(u, 0.42, 1.29) * combat -
              (1 - combat) * THREE.MathUtils.smoothstep(u, 0.68, 1.52))
        )
      }
      for (let i = 0; i < lamps.length; i++) {
        const l = lamps[i]
        l.intensity =
          candlePower[i] *
          (1 + 0.13 * sin(t * 5.93 + i * 8) + 0.062 * cos(t * 17 + i)) *
          shade(l.position.z, afterGlow[i])
      }
      stands[0].intensity = 0.37 * (1 + 0.167 * sin(t * 5.57) + 0.068 * sin(t * 13)) * shade(7.6, 0.097)
      stands[1].intensity = 0.346 * (1 + 0.087 * cos(t * 6.227)) * shade(7.6, 0.164)
      water.update(t, combat, api.reflections)
      precipitation(t, dt)
    },
  }
  return api
}
