import * as T from 'three'

// A single field keeps the damp band continuous across neighbouring pieces.
// Vertical runs are mirrored by tiny highlights in the stone's specular channel.
export function weather(mats, field) {
  for (const mat of mats) {
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.dampNoise = { value: field }
      shader.vertexShader =
        'varying vec3 chapelPos;\n' +
        shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n chapelPos=position;')
      shader.fragmentShader =
        'uniform sampler2D dampNoise; varying vec3 chapelPos;\n' +
        shader.fragmentShader
          .replace(
            '#include <color_fragment>',
            `
        #include <color_fragment>
        vec2 site=vec2(chapelPos.x*.917+chapelPos.z,chapelPos.y);
        vec3 crust=texture2D(dampNoise,site*vec2(.18,.132)).rgb;
        vec2 grime=texture2D(dampNoise,site*vec2(.491,.032)+crust.r*.034).rg;
        float moisture=1.-smoothstep(.04,2.13,chapelPos.y+3.37*(crust.r-.5));
        float runnels=smoothstep(.42,.71,grime.r+.48*(crust.g-.52));
        float rot=smoothstep(.48,.72,crust.r+grime.g*.264+crust.b*.231-.22);
        float niches=smoothstep(4.12,7.4,abs(chapelPos.x)+2.*crust.g);
        float falloff=1.-.32*niches-.16*smoothstep(4.8,13.,chapelPos.y);
        diffuseColor.rgb*=mix(vec3(1.1,1.1,1.06),vec3(.33,.38,.26),rot*.84);
        diffuseColor.rgb*=mix(vec3(1.),vec3(.09,.12,.12),runnels*(.52+.39*moisture));
        diffuseColor.rgb*=falloff*mix(1.1,.68,moisture);
        `,
          )
          .replace(
            '#include <specularmap_fragment>',
            `
        #include <specularmap_fragment>
        specularStrength*=mix(.33,1.84,moisture*.61+runnels*.53)*(.6+crust.g*.73)*falloff;
        `,
          )
    }
  }
}

// Build a family of broken blocks from irregular octagonal prisms.
// Unlike random scale alone, each block has a chipped rim and uneven facets.
function chip(r) {
  const points = [],
    idx = [],
    ao = []
  const cuts = Array.from({ length: 8 }, () => 0.04 + r() * 0.33)
  const side = [
    [-1 + cuts[0], -1],
    [1 - cuts[1], -1],
    [1, -1 + cuts[2]],
    [1, 1 - cuts[3]],
    [1 - cuts[4], 1],
    [-1 + cuts[5], 1],
    [-1, 1 - cuts[6]],
    [-1, -1 + cuts[7]],
  ]
  for (let j = 0; j < 4; j++) {
    for (let i = 0; i < 8; i++) {
      const m = j === 0 || j === 3 ? 0.74 + r() * 0.19 : 1
      points.push(side[i][0] * m, [-1, -0.72, 0.61, 1][j] + r() * 0.21, side[i][1] * m)
      ao.push([0.34, 0.78, 0.92, 1][j])
      if (j > 0) {
        const a = j * 8 + i,
          b = j * 8 + ((i + 1) % 8)
        idx.push(a - 8, a, b, a - 8, b, b - 8)
      }
      if ((j === 0 || j === 3) && i > 1)
        idx.push(j * 8, j * 8 + (j === 3 ? i : i - 1), j * 8 + (j === 3 ? i - 1 : i))
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(points, 3))
  geo.setIndex(idx)
  const out = geo.toNonIndexed()
  out.computeVertexNormals()
  out.userData.ao = idx.map((i) => ao[i])
  return out
}

export function* collapse(kit) {
  const {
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
    deep,
    rust,
    black,
    candles,
    stain,
    panel,
  } = kit
  const { sin, cos, PI, min, max, floor } = Math
  const tau = 2 * PI
  const blocks = Array.from({ length: 9 }, () => chip(r))
  const fragment = new T.IcosahedronGeometry(1, 0)
  const faceted = surfaceClone(stone)
  const link = surfaceClone(iron)
  kit.sectional.add(faceted)
  kit.sectional.add(link)
  faceted.emissiveMap = faceted.map
  faceted.emissive.setHex(0x31353b)
  faceted.shininess = 14
  link.emissive.setHex(0x0d0a08)
  link.shininess = 29
  const rubbleTones = [rock, trim, 0xa39d91, 0x756960, 0xaaa8a5, 0x6c675e, 0x797469]
  const browns = [0x8e743e, 0xb49a73, 0x644538, 0x6e6557]
  const boneTones = [0xceb997, 0x9d8563, 0xd7ccaf, 0x97896e, 0xaf9d7e]
  const choose = (a) => a[Math.floor(r() * a.length)]
  const rockAt = (x, y, z, sx, sy, sz, ax, ay, az) =>
    bake(choose(blocks), faceted, choose(rubbleTones), x, y, z, sx, sy, sz, rot(ax, ay, az))
  const head = cranium(16, 13)
  const dead = (x, y, z, yaw, roll, size = 1, tilt = -0.04) => {
    const orientation = new T.Quaternion().setFromEuler(new T.Euler(tilt, yaw, roll, 'YXZ'))
    const base = vec(0, 0.145 * size, 0).applyQuaternion(orientation)
    bake(
      head,
      skullMat,
      choose(boneTones),
      x - base.x,
      y + 0.135 * size - base.y,
      z - base.z,
      size,
      size,
      size,
      orientation,
    )
  }
  // Sagging chains are sampled in equal lengths, alternating the planes of the links.
  function sag(points, spacing, shade = rust) {
    const curve = new T.CatmullRomCurve3(points)
    const count = max(1, Math.round(curve.getLength() / spacing))
    const dir = vec(0, 1, 0),
      twist = new T.Quaternion(),
      orientation = new T.Quaternion()
    for (let i = 0; i <= count; i++) {
      const p = curve.getPointAt(i / count)
      orientation.setFromUnitVectors(dir, curve.getTangentAt(i / count))
      twist.setFromAxisAngle(dir, 0.31 + (i % 2) * PI * 0.5 + r() * 0.23)
      bake(
        ringGeo,
        link,
        shade,
        p.x,
        p.y,
        p.z,
        spacing * 0.49,
        spacing * 0.766,
        spacing * 0.713,
        orientation.multiply(twist),
      )
    }
  }
  function splinter(A, B, radius, mat = wood) {
    const shade = choose(browns)
    rod(mat, shade, A, B, radius, 5, radius * 0.78)
    const v = B.clone().sub(A).normalize()
    for (let i = 0; i < 5; i++) {
      const a = r() * tau
      const p = vec(sin(a) * radius * 0.64, cos(a) * radius * 0.45, sin(a + 1.4) * radius * 0.72).add(B)
      rod(mat, shade, p, p.clone().addScaledVector(v, radius * (0.35 + 2.6 * r())), radius * 0.28, 3, 0.002)
    }
  }
  function rubble(x, z, width, depth, h, n) {
    // Stack the heaviest blocks at the center with a tapering scatter of scree.
    for (let i = 0; i < n; i++) {
      const u = r() ** 0.865,
        a = r() * tau
      const xx = x + cos(a) * width * u,
        zz = z + sin(a) * depth * u
      const sx = (0.1 + 0.19 * r()) * (1.07 - u * 0.6),
        sy = sx * (0.31 + 0.59 * r()),
        sz = sx * (0.5 + 0.63 * r())
      const fill = h * (1 - u) ** 1.63
      rockAt(
        xx,
        fill * (0.41 + 0.59 * r()) + sy * 0.39,
        zz,
        sx,
        sy,
        sz,
        (r() - 0.5) * 0.85,
        r() * PI,
        (r() - 0.5) * 0.77,
      )
    }
    for (let i = 0; i < n * 1.15; i++) {
      const u = 0.61 + r() * 0.91,
        a = r() * tau,
        s = 0.009 + 0.079 * r() ** 1.6
      bake(
        fragment,
        faceted,
        choose(rubbleTones),
        x + cos(a) * width * u,
        0.013,
        z + sin(a) * depth * u,
        s * 1.37,
        s * 0.71,
        s,
        rot(r(), r(), r()),
      )
    }
  }
  function ossuary(x, z, y, width, depth, height, heads, limbs) {
    const sample = (base = 0.05) => {
      const u = Math.sqrt(r()),
        a = tau * r()
      return vec(
        x + cos(a) * width * u,
        y + base + height * (1 - u * u) * (0.27 + 0.73 * r()),
        z + sin(a) * depth * u,
      )
    }
    for (let i = 0; i < limbs; i++) {
      const A = sample(0.022),
        a = r() * tau,
        d = 0.093 + r() * 0.246
      const B = A.clone().add(vec(cos(a) * d, (r() - 0.5) * 0.16, sin(a) * d))
      B.y = max(y + 0.012, B.y)
      const w = 0.012 + 0.013 * r(),
        shade = choose(boneTones)
      rod(bone, shade, A, B, w, 5, w * 0.79)
      for (const p of [A, B])
        bake(fragment, bone, shade, p.x, p.y, p.z, w * 2.13, w * 1.46, w * 1.84, rot(r() * tau, r(), r()))
    }
    for (let i = 0; i < heads; i++) {
      const P = sample(-0.028)
      dead(P.x, P.y, P.z, (r() - 0.5) * 3.35, (r() - 0.5) * 2.35, 0.77 + 0.37 * r(), -0.48 + r() * 0.81)
    }
  }
  function ribcage(x, y, z, tilt) {
    const map = (a, b, c) => vec(x + a * cos(tilt) + c * sin(tilt), y + b, z - a * sin(tilt) + c * cos(tilt))
    for (let j = 0; j < 10; j++) {
      const bend = 0.152 + 0.05 * sin(j * 0.47),
        h = 0.132 + 0.041 * cos(j * 0.32),
        d = j * 0.043 - 0.18
      const verts = []
      for (let i = 0; i < 9; i++) {
        const a = i * 0.62 - 0.87
        verts.push(map(bend * cos(a), 0.112 + h * sin(a), d + 0.031 * cos(a * 0.75)))
      }
      tube(bone, choose(boneTones), verts, 0.01 + r() * 0.005, 10, 4)
      const v = map(0.006, 0.214, d)
      bake(fragment, bone, 0xb9ac88, v.x, v.y, v.z, 0.052, 0.051, 0.031, rot(tilt, 0, 0.1))
    }
  }
  function cage(x, y, z, w, h) {
    sag([vec(x + 0.38, 8, z - 0.16), vec(x, y + h, z)], 0.148)
    for (const ratio of [0, 0.129, 0.72, 0.86]) {
      const radius = ratio > 0.75 ? 0.72 : 1
      const hoop = new T.TorusGeometry(w * radius, 0.031, 5, 19)
      bake(hoop, iron, rust, x, y + h * ratio, z, 1, 1, 1, rot(PI / 2))
    }
    for (let i = 0; i < 10; i++) {
      const a = (i * PI) / 5,
        X = w * sin(a),
        Z = w * cos(a)
      if (i === 3 || i === 4) continue
      tube(
        iron,
        deep,
        [
          vec(x + X, y, z + Z),
          vec(x + X, y + h * 0.67, z + Z),
          vec(x + X * 0.75, y + h * 0.86, z + Z * 0.75),
          vec(x, y + h, z),
        ],
        0.019,
        7,
        5,
      )
    }
    rod(wood, 0xa1937e, vec(x, y - 0.018, z), vec(x, y + 0.012, z), w, 13)
    dead(x - 0.04, y + 0.034, z + 0.11, 0.42, 0.58)
    bones(x, y + 0.09, z, 8)
    ribcage(x, y + 0.226, z, -0.39)
  }

  // The nave has two distinct histories. Fallen reliquaries and burial niches
  // line the west aisle. In the east aisle a roof bay has collapsed.
  sag(
    [vec(-5.07, 7.42, 0.69), vec(-7.16, 5.76, -0.33), vec(-9.18, 5.83, -1.39), vec(-10.85, 6.93, -2.9)],
    0.207,
  )
  sag(
    [
      vec(-5.46, 6.93, -0.41),
      vec(-6.32, 5.41, -1.17),
      vec(-7.49, 4.77, -2.11),
      vec(-9.87, 5.75, -3.11),
      vec(-10.78, 6.9, -4.42),
    ],
    0.144,
    0xbc9476,
  )
  sag([vec(5.6, 7.65, 0.18), vec(7.48, 5.75, -2.3), vec(9.37, 6.01, -4.09), vec(10.59, 7.6, -6.4)], 0.236)
  sag(
    [
      vec(-5.06, 6.32, 0.77),
      vec(-4.47, 5.02, -1.22),
      vec(-4.42, 3.45, -3.23),
      vec(-4.49, 3.66, -5.2),
      vec(-5.12, 6.03, -7.12),
    ],
    0.164,
  )
  sag(
    [
      vec(5.75, 5.68, -7.76),
      vec(6.43, 3.98, -7.2),
      vec(7.28, 3.66, -6.76),
      vec(9.63, 4.76, -6.8),
      vec(10.8, 5.88, -7.59),
    ],
    0.18,
  )
  yield
  cage(-6.45, 2.58, -2.12, 0.379, 1.49)
  cage(8.17, 3.17, 6.31, 0.32, 1.16)
  cage(-8.87, 3.81, 11.16, 0.474, 1.62)
  for (const [X, Z] of [
    [-10.8, -6.68],
    [-10.89, 1.78],
    [-8.36, -14.71],
  ]) {
    yield
    const rear = Z < -12
    const P = (u, y, w) => (rear ? vec(X + u, y, Z + w) : vec(X + w, y, Z + u))
    const board = (u, y, w, width, height, depth, mat = wood, color = 0x98816d) => {
      const p = P(u, y, w)
      box(mat, color, p.x, p.y, p.z, width, height, depth, rear ? 0 : PI * 0.5)
    }
    board(0, 2.12, 0.15, 1.48, 4.04, 0.19, iron, black)
    for (const i of [-1, 1]) board(i * 0.77, 2.04, 0.27, 0.129, 4.29, 0.39, stone, rock)
    for (let j = 0; j < 9; j++) {
      const y = 0.18 + 0.422 * j
      board(0, y, 0.295, 1.46, 0.067, 0.36)
      for (let i = 0; i < 5; i++) {
        if (r() > 0.83) continue
        const p = P((i - 2) * 0.279, y + 0.06, 0.39)
        dead(p.x, p.y, p.z, (rear ? 0 : PI * 0.5) + r() - 0.5, r() - 0.5, 0.77 + r() * 0.38, -0.12 + r() * 0.32)
      }
    }
    const a = P(0.42, 3.81, 0.61),
      b = P(-0.67, 0.27, 0.61)
    rod(wood, rust, a, b, 0.042, 5)
  }
  yield
  for (const [x, z, w, d, h, n] of [
    [-5.05, 0.23, 1.13, 1.55, 0.7, 64],
    [5.05, -0.03, 1.65, 2.11, 1.12, 113],
    [5.12, -8, 1.36, 1.39, 0.62, 59],
    [-10.84, -2.21, 0.85, 1.88, 1.04, 47],
    [-2.65, 7.63, 0.84, 0.95, 0.42, 35],
    [2.61, 7.6, 0.86, 1.31, 0.26, 28],
    [10.66, -4.39, 1.03, 3.44, 1.87, 116],
    [8.65, -12.1, 2.71, 2.48, 2.15, 127],
    [-9.1, 14.58, 2.32, 1.34, 1.41, 55],
    [-4.55, -12.7, 1.99, 1.43, 1.63, 78],
    [9.94, 11.46, 0.99, 2.05, 0.86, 72],
  ]) {
    rubble(x, z, w, d, h, n)
    yield
  }
  for (const [x, z, y, w, d, h, heads, limbs] of [
    [-4.69, 0.79, 0.034, 1.04, 0.94, 0.48, 17, 96],
    [-9.94, -5.73, 0.031, 0.56, 1.36, 0.56, 12, 77],
    [-5.69, -8.3, 0.09, 0.7, 1.39, 0.38, 9, 53],
    [8.63, -11.8, 0.111, 1.27, 0.77, 0.698, 14, 39],
    [-2.44, 7.98, 0.066, 0.69, 0.53, 0.24, 8, 65],
    [2.76, 7.45, 0.061, 0.76, 0.51, 0.23, 4, 33],
    [3.77, -12.11, 0.58, 0.74, 1.02, 0.68, 13, 77],
    [-6.45, 14.56, 0.056, 2.36, 0.61, 0.53, 11, 67],
    [10.38, 10.82, 0.02, 0.62, 0.86, 0.32, 8, 58],
  ]) {
    yield
    ossuary(x, z, y, w, d, h, heads, limbs)
  }
  yield
  // Blocks fallen from the collapsed arch and splintered roof timbers.
  for (let j = 0; j < 7; j++) {
    const angle = 0.45 + j * 0.137
    rockAt(
      10.92 - 0.31 * sin(angle),
      0.39 + j * 0.349,
      -4.95 + 0.76 * cos(angle),
      0.419,
      0.263,
      0.51,
      r() * 0.298,
      r() * 0.49,
      -0.19,
    )
  }
  for (let i = 0; i < 5; i++) {
    const A = vec(10.38 + r() * 0.22, 0.13, -2.14 - r() * 1.19),
      B = vec(10.73, 2.64 + r() * 1.92, -4.16 - r() * 1.198)
    splinter(A, B, 0.102 + r() * 0.124)
  }
  for (const [x, z, y, dx, dz] of [
    [10.44, -5.97, 3.43, 0, 4.2],
    [8.3, -14.51, 3.92, -1.97, 1.8],
    [5.27, 0.65, 4.35, 0.31, -0.027],
    [-10.55, -4.29, 2.15, 0.13, 1.97],
    [-7.24, 14.54, 2.67, 2.14, 0.187],
  ]) {
    splinter(vec(x, 0.08, z), vec(x + dx, y, z + dz), 0.157)
    splinter(vec(x + 0.16, 0.12, z + 0.17), vec(x + dx * 0.84, y * 0.77, z + dz * 0.86), 0.091)
  }
  // Half-buried relics sit below shin height outside the collision masks.
  ribcage(-3.98, 0.056, 0.54, 0.42)
  ribcage(-1.91, 0.018, 7.698, -1.19)
  ribcage(5.82, 0.28, 1.42, 0.46)
  ribcage(-3.57, 0.08, -9.71, -0.68)
  for (let j = 0; j < 59; j++) {
    const a = tau * r(),
      x = (r() < 0.5 ? -1 : 1) * (2.5 + r() * 7.3),
      z = -9.82 + 22.54 * r()
    const d = 0.13 + r() * 0.51
    splinter(vec(x, 0.038, z), vec(x + d * sin(a), 0.012 + r() * 0.066, z + d * cos(a)), 0.023 + r() * 0.046)
  }
  yield
  // Broken reliquary at the entrance. One end of its chain has fallen in the water.
  sag(
    [
      vec(-2.89, 0.831, 7.32),
      vec(-2.54, 0.91, 7.54),
      vec(-2.24, 0.826, 7.66),
      vec(-2.035, 0.61, 7.681),
      vec(-2.027, 0.213, 7.731),
      vec(-1.75, 0.095, 7.687),
      vec(-1.26, 0.033, 7.398),
    ],
    0.103,
    0xab8766,
  )
  sag([vec(2.265, 0.82, 7.37), vec(2.177, 0.81, 7.212), vec(2.13, 0.31, 7.036), vec(2.01, 0.09, 6.847)], 0.093)
  for (let i = 0; i < 4; i++) {
    const a = 0.97 + i * 0.791
    rockAt(-2.297, 0.202 + i * 0.114, 7.34, 0.234, 0.106, 0.267, 0.062 * i, a, 0.086)
  }
  for (let j = 0; j < 11; j++)
    rockAt(
      5.02 + 0.411 * sin(j * 1.35),
      0.199 + j * 0.092,
      0.74 + 0.243 * cos(j),
      0.391,
      0.149,
      0.366,
      r() * 0.161,
      r() * 1.783,
      r() * 0.28,
    )
  sag([vec(5.11, 5.6, 0.876), vec(5.27, 4.88, 0.907), vec(5.808, 3.67, 0.49), vec(5.598, 2.51, -0.11)], 0.12)
  // Burned devotional stakes and a discarded torn banner by the iron gate.
  for (const [x, y, z, X, Y, Z] of [
    [-4.9, 1.903, 0.633, -4.42, 2.11, 1.31],
    [4.68, 2.44, 0.361, 4.31, 2.91, 0.91],
    [-5.143, 1.8, -7.35, -5.181, 1.89, -6.47],
    [-10.59, 2.19, -4.039, -10.14, 2.31, -3.84],
    [-10.59, 2.08, -3.796, -10.074, 2.09, -3.918],
    [0.63, 2.84, 14.48, 0.772, 2.48, 13.81],
  ]) {
    splinter(vec(x, y, z), vec(X, Y, Z), 0.049)
  }
  // A veil of old iron-oxide and much fresher blood below the bell. The long
  // threads are anchored to the interrupted mouldings of the altar.
  function stainSheet() {
    const c = document.createElement('canvas')
    c.width = 512
    c.height = 768
    const ctx = c.getContext('2d')
    for (let i = 0; i < 87; i++) {
      const x = 256 + (r() - 0.5) * 442
      const w = 0.7 + r() ** 4 * 11
      const d = 67 + r() ** 1.81 * 633
      ctx.lineWidth = w
      ctx.lineCap = 'round'
      const color = 'rgba(' + (72 + floor(r() * 61)) + ',10,6,' + (0.21 + r() * 0.68) + ')'
      ctx.strokeStyle = color
      ctx.fillStyle = color
      ctx.beginPath()
      ctx.moveTo(x, -5)
      for (let j = 1; j < 20; j++) ctx.lineTo(x + sin(j * 0.53 + i) * 2 + r() * 1.8, (d * j) / 20)
      ctx.stroke()
      ctx.beginPath()
      ctx.ellipse(x, d, w * 0.49, w * 0.92, 0, 0, tau)
      ctx.fill()
    }
    for (let i = 0; i < 3100; i++) {
      const x = 256 + (r() - 0.5) * 492,
        y = r() ** 4 * 702
      const radius = 0.13 + r() ** 2 * 5
      ctx.fillStyle = 'rgba(89,7,7,' + (0.13 + r() * 0.68) + ')'
      ctx.beginPath()
      ctx.ellipse(x, y, radius * 0.76, radius * 1.36, r() - 0.5, 0, tau)
      ctx.fill()
    }
    const map = new T.CanvasTexture(c)
    map.colorSpace = T.SRGBColorSpace
    return new T.MeshPhongMaterial({
      map,
      side: T.DoubleSide,
      depthWrite: false,
      transparent: true,
      specular: 0x551714,
      shininess: 26,
      emissiveMap: map,
      emissive: 0x730800,
    })
  }
  yield
  const drips = stainSheet()
  const mounted = (x, y, z, width, height, yaw) =>
    bake(panel, drips, 0xffffff, x, y - height * 0.5, z, width, height, 1, rot(0, yaw))
  mounted(0.082, 2.113, -12.439, 1.24, 1.26, 0)
  mounted(-10.588, 2.177, -4.01, 0.96, 2.06, PI * 0.5)
  mounted(-10.589, 2.04, -3.83, 0.51, 1.026, PI * 0.5)
  mounted(0.703, 2.816, 14.532, 0.846, 2.182, PI)
  mounted(-4.191, 0.629, 0.516, 0.573, 0.532, 0)
  mounted(2.126, 0.714, 7.59, 0.75, 0.577, -PI * 0.5)
  mounted(-2.128, 0.714, 7.62, 0.59, 0.676, PI * 0.5)
  for (const [x, z, w, h, yaw] of [
    [-10.588, -4.179, 1.31, 1.41, PI * 0.5],
    [0.722, 14.542, 1.399, 1.613, PI],
    [10.584, -5.031, 0.719, 0.661, -PI * 0.5],
  ]) {
    bake(panel, stain, 0xffffff, x, yaw === PI ? 2.668 : 1.926, z, w, h, 1, rot(0, yaw))
  }
  // Slack cross-braces and a waterlogged drape on the collapsed eastern arch.
  const broken = new T.PlaneGeometry(1.266, 2.37, 21, 18)
  const verts = broken.attributes.position
  for (let j = 0; j < verts.count; j++) {
    const x = verts.getX(j),
      y = verts.getY(j)
    verts.setX(j, x + y * 0.138 + 0.082 * sin(3.8 * y))
    verts.setZ(j, 0.143 * sin(16 * x + 2 * y) + 0.084 * cos(24 * x - 1.3 * y))
    verts.setY(j, y + 0.36 * x)
  }
  broken.computeVertexNormals()
  bake(broken, fabric, 0x9b6f69, 10.186, 2.69, -4.81, 1, 1, 1, rot(-0.11, -PI * 0.5))
  sag(
    [vec(10.415, 4.45, -5.12), vec(10.083, 3.74, -4.67), vec(10.063, 3.799, -4.133), vec(10.406, 4.44, -3.62)],
    0.083,
    0x9c7855,
  )
  // A thurible hangs beneath the cracked arch at player's right.
  const x = 6.87,
    z = -4.46
  sag([vec(7.44, 10.01, -4.02), vec(x, 3.83, z)], 0.151)
  for (let i = 0; i < 3; i++) {
    const a = (i * tau) / 3
    sag([vec(x, 3.81, z), vec(x + 0.377 * sin(a), 2.994, z + 0.377 * cos(a))], 0.074, 0xb09066)
  }
  pillar(
    metal,
    rust,
    x,
    z,
    [
      [0.031, 2.58],
      [0.169, 2.639],
      [0.278, 2.777],
      [0.362, 2.948],
      [0.396, 2.994],
      [0.396, 3.029],
      [0.313, 3.049],
      [0.253, 2.901],
      [0.001, 2.892],
    ],
    21,
  )
  candles(x, 2.904, z, 7, 0.253)
  // The intact plinth is ringed with old femurs and heavy votive chains.
  for (let i = 0; i < 6; i++) {
    const start = vec(-2.519 + r() * 0.19, 0.788 + r() * 0.04, 7.897)
    const end = vec(-2.17 + r() * 0.18, 0.812 + i * 0.024, 7.59 + 0.157 * r())
    rod(bone, choose(boneTones), start, end, 0.021, 7, 0.016)
    for (const p of [start, end]) sphere(bone, choose(boneTones), p.x, p.y, p.z, 0.036, 0.031, 0.047, r())
  }
  sag(
    [
      vec(-2.59, 0.912, 7.699),
      vec(-2.26, 0.993, 7.592),
      vec(-2.16, 0.872, 7.526),
      vec(-2.092, 0.67, 7.432),
      vec(-2.123, 0.31, 7.289),
      vec(-1.93, 0.067, 7.15),
    ],
    0.108,
    0xaf9576,
  )
  for (let j = 0; j < 7; j++) {
    const h = 0.206 + j * 0.12
    rockAt(10.209, h, 3.187 + r() * 0.42, 0.244 + r() * 0.076, 0.125, 0.27, 0.147, r(), r() * 0.042)
  }
  // Separate tonal masses for relief carvings against the otherwise black bays.
  const torn = surfaceClone(wood)
  for (const [sx, sz] of [
    [-9.984, -6.47],
    [-9.917, 1.543],
    [10.155, 1.92],
  ]) {
    const x = sx < 0 ? -10.093 : 10.082
    for (let j = 0; j < 2; j++) {
      const z = sz + j * 0.27
      const bottom = vec(x, 0.243, z + 0.064),
        top = vec(x + 0.078, 1.59 + j * 0.319, z)
      rod(torn, 0x56402c, bottom, top, 0.046, 5)
    }
  }
}
function surfaceClone(m) {
  const out = m.clone()
  out.onBeforeCompile = m.onBeforeCompile
  return out
}
