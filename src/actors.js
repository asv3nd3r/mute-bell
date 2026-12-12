import { scan } from './scans.js'
/* Articulated figures for The Mute Bell. Geometry is baked by joint, then
   shared by every figure of that kind. The local forward axis is +Z. */
import * as T from 'three'
import { paint, startPainting } from './paint.js'
import atlasURL from '../art/actors.png'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

const PI = Math.PI,
  tau = PI * 2,
  { sin, cos, pow, max, min, abs } = Math
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z)
const rng = (seed) => () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
const smooth = (x, a, b) => T.MathUtils.smoothstep(x, a, b)
const lerp = T.MathUtils.lerp
const sides = [-1, 1]
const geoCache = new Map(),
  textures = {}
// All four photographic material studies travel inside the standalone game.
// The packed, full-resolution scans are read as raw pigment data.
const atlas = typeof document !== 'undefined' ? scan(atlasURL) : null
if (atlas) atlas.anisotropy = 4

// While the chapel is being assembled we only need the texture handles.
// Finish populating them before the first GPU upload.
let painting = typeof document !== 'undefined' ? startPainting() : null
let maps
export const surfacesReady = painting?.then((result) => {
  maps = result
  painting = null
  for (const [name, t] of Object.entries(textures)) t.image.data = maps?.[name] || paint(name)
})
export function surface(name) {
  if (textures[name]) return textures[name]
  const pixels = painting ? null : maps?.[name] || paint(name)
  const t = new T.DataTexture(pixels, 512, 512)
  t.generateMipmaps = true
  t.minFilter = T.LinearMipmapLinearFilter
  t.magFilter = T.LinearFilter
  t.wrapS = t.wrapT = T.RepeatWrapping
  t.anisotropy = 4
  t.needsUpdate = true
  return (textures[name] = t)
}
function finish(map, roughness, metalness, bump) {
  const tex = surface(map)
  const material = new T.MeshStandardMaterial({
    map: tex,
    vertexColors: true,
    roughness,
    metalness,
    bumpMap: bump ? tex : null,
    bumpScale: bump,
    side: T.DoubleSide,
  })
  // Pair the scanned pigment with procedural height, metal wear and roughness.
  const clock = (material.userData.wind = { value: 0 })
  const wet = (material.userData.wet = { value: 0 })
  const ash = (material.userData.ash = { value: 0 })
  const gust = (material.userData.gust = { value: 0 })
  material.onBeforeCompile = (shader) => {
    shader.uniforms.clothTime = clock
    shader.uniforms.wet = wet
    shader.uniforms.rot = ash
    shader.uniforms.gust = gust
    shader.uniforms.pigment = { value: atlas }
    shader.vertexShader =
      'attribute vec2 scanUV; attribute float drag; varying vec2 albedoUV; uniform float clothTime; uniform float gust;\n' +
      shader.vertexShader
        .replace(
          '#include <uv_vertex>',
          `
      #include <uv_vertex>
      albedoUV = scanUV;
    `,
        )
        .replace(
          '#include <begin_vertex>',
          `
      #include <begin_vertex>
      if (drag < -2.0) {
        // Keep the toe pads against the water when the knee rotates.
        vec3 up=normalize(vec3(modelMatrix[0].y,modelMatrix[1].y,modelMatrix[2].y));
        vec3 right=normalize(vec3(up.y,-up.x,0.)+vec3(0.0001,0.,0.));
        vec3 anchor=vec3(0.,-.508,0.);
        transformed=anchor+mat3(right,up,cross(right,up))*(position-anchor);
      } else if (drag>0.0) {
        float wave=clothTime + position.y*5.5 + position.x*7.;
        transformed.x += drag * (.055*sin(wave)+.025*cos(1.71*wave)+gust*.06*sin(2.41*wave));
        transformed.y += drag*gust*(.124+.074*sin(1.5*wave));
        transformed.z -= drag * (.051+.068*cos(wave*1.41)+gust*(.261+.063*cos(22.*position.x+wave)));
      } else if(drag<0.0) {
        float twitch = sin(clothTime*2.21+position.x*27.0)*.22 + .08*cos(clothTime*5.72);
        float angle = -drag*(.23 + twitch + .17*gust);
        vec2 knuckles=transformed.yz-vec2(-.135,.018);
        transformed.yz=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*knuckles+vec2(-.135,.018);
      }
    `,
        )
    shader.fragmentShader =
      'uniform sampler2D pigment; varying vec2 albedoUV; uniform float rot; uniform float wet;\n' +
      shader.fragmentShader
        .replace(
          '#include <map_fragment>',
          `
      #include <map_fragment>
      vec3 scan = texture2D(pigment,albedoUV).rgb;
      bool litMetal = albedoUV.y > .5;
      bool gilt = albedoUV.x > .5;
      vec3 balance = litMetal
        ? (gilt ? vec3(3.17,4.12,5.18) : vec3(4.11,4.26,4.31))
        : (gilt ? vec3(1.77,2.27,2.86) : vec3(5.58,6.65,6.44));
      float rawWear = dot(scan, vec3(.32,.57,.11));
      float ember=0.;
      if(rot>0.){
        float erosion=rawWear*.63+texture2D(map,vMapUv*.17).r*.52;
        if(erosion<rot) discard;
        ember=1.0-smoothstep(.0,.015,erosion-rot);
      }
      vec3 pigmentColor = clamp(scan*balance, vec3(.16),vec3(2.42));
      diffuseColor.rgb *= mix(vec3(1.0),pigmentColor*pigmentColor,litMetal ? .77 : .65);
      float wear = clamp(rawWear * (litMetal?2.13:1.48),.09,1.);
    `,
        )
        .replace(
          '#include <roughnessmap_fragment>',
          `
      #include <roughnessmap_fragment>
      roughnessFactor = clamp(roughnessFactor + .195 - wear*.375,.302,.94);
    `,
        )
        .replace(
          '#include <normal_fragment_maps>',
          `
      float ridge = rawWear + texture2D(map,vMapUv).r*.233;
      vec2 relief = vec2(dFdx(ridge),dFdy(ridge));
      normal=perturbNormalArb(-vViewPosition, normal, relief*(litMetal?.61:(gilt?.41:.73)),faceDirection);
    `,
        )
        .replace(
          '#include <opaque_fragment>',
          `
      outgoingLight += ember*vec3(1.16,.106,.011);
      float grazing = pow(1.0-clamp(dot(normal,normalize(vViewPosition)),0.0,1.0),3.0);
      outgoingLight += vec3(.064,.085,.131)*grazing*(.13+.83*wear)*(.33+.67*max(0.0,normal.y));
      float crest = .45*dot(normal,normalize(vec3(-.57,.71,.16)))+.55;
      outgoingLight *= 1.0+.33*wet;
      outgoingLight += wet*(vec3(.038,.053,.067)*crest*crest +
        vec3(.008,.004,.002)*max(normal.y,.0))*(.31+.63*wear);
      #include <opaque_fragment>
    `,
        )
  }
  return material
}

// The baked paths never change after construction. Cache each centripetal
// Catmull-Rom span once instead of solving it again for all 201 arc samples.
// Keep the same interpolation order as Three so the Float32 rings match.
class BakedPath extends T.Curve {
  constructor(points) {
    super()
    const count = (this.count = points.length - 1)
    const spans = (this.spans = new Float64Array(count * 12))
    let index = 0
    function axis(a, b, c, d, s0, s1, s2) {
      const m = ((b - a) / s0 - (c - a) / (s0 + s1) + (c - b) / s1) * s1
      const n = ((c - b) / s1 - (d - b) / (s1 + s2) + (d - c) / s2) * s1
      spans[index++] = b
      spans[index++] = m
      spans[index++] = -3 * b + 3 * c - 2 * m - n
      spans[index++] = 2 * b - 2 * c + m + n
    }
    // Three r180 uses the same extrapolated endpoint temporary on both
    // ends of a two-point path. Preserve that special case for old stitches.
    const tail = V()
      .subVectors(points[count], points[count - 1])
      .add(points[count])
    const head = count === 1 ? tail : V().subVectors(points[0], points[1]).add(points[0])
    for (let i = 0; i < count; i++) {
      const a = points[i - 1] || head,
        b = points[i],
        c = points[i + 1],
        d = points[i + 2] || tail
      let s0 = pow(a.distanceToSquared(b), 0.25),
        s1 = pow(b.distanceToSquared(c), 0.25),
        s2 = pow(c.distanceToSquared(d), 0.25)
      if (s1 < 1e-4) s1 = 1
      if (s0 < 1e-4) s0 = s1
      if (s2 < 1e-4) s2 = s1
      axis(a.x, b.x, c.x, d.x, s0, s1, s2)
      axis(a.y, b.y, c.y, d.y, s0, s1, s2)
      axis(a.z, b.z, c.z, d.z, s0, s1, s2)
    }
    const n = this.arcLengthDivisions,
      lengths = (this.cacheArcLengths = new Float64Array(n + 1))
    const last = this.getPoint(0),
      p = V()
    for (let i = 1; i <= n; i++) {
      this.getPoint(i / n, p)
      lengths[i] = lengths[i - 1] + p.distanceTo(last)
      last.copy(p)
    }
  }
  getPoint(t, out = V()) {
    const x = t * this.count,
      i = min(Math.floor(x), this.count - 1),
      f = x - i,
      g = f * f,
      h = g * f,
      a = this.spans,
      k = i * 12
    return out.set(
      a[k] + a[k + 1] * f + a[k + 2] * g + a[k + 3] * h,
      a[k + 4] + a[k + 5] * f + a[k + 6] * g + a[k + 7] * h,
      a[k + 8] + a[k + 9] * f + a[k + 10] * g + a[k + 11] * h,
    )
  }
}

// Immutable unit primitives are copied only when a transform would
// overwrite the template. UV and index buffers remain read-only.
const templates = new Map()
function primitive(key, make, copy) {
  let base = templates.get(key)
  if (!base) {
    base = make()
    templates.set(key, base)
  }
  if (!copy) return base
  const g = new T.BufferGeometry()
  g.type = base.type
  g.index = base.index
  g.setAttribute('uv', base.attributes.uv)
  g.setAttribute('position', base.attributes.position.clone())
  g.setAttribute('normal', base.attributes.normal.clone())
  return g
}

// Cloth sheets and tubes reuse a small set of tessellations. Only the
// position and normal buffers change between uses; add() copies them out
// synchronously. The two surface types use different triangle diagonals.
function layout(nx, ny, tube) {
  const key = (tube ? 'tube' : 'sheet') + nx + ':' + ny
  if (templates.has(key)) return templates.get(key)
  const g = new T.BufferGeometry(),
    count = (nx + 1) * (ny + 1)
  const coords = new Float32Array(count * 2),
    Index = count < 65536 ? Uint16Array : Uint32Array,
    index = new Index(nx * ny * 6)
  let p = 0
  for (let j = 0; j <= ny; j++)
    for (let i = 0; i <= nx; i++) {
      const k = j * (nx + 1) + i
      coords[2 * k] = tube ? j / ny : i / nx
      coords[2 * k + 1] = tube ? i / nx : j / ny
      if (!i || !j) continue
      const a = k - nx - 2,
        b = k - nx - 1,
        d = k - 1
      index[p++] = a
      index[p++] = tube ? d : b
      index[p++] = tube ? b : k
      index[p++] = tube ? d : a
      index[p++] = k
      index[p++] = tube ? b : d
    }
  g.setIndex(new T.BufferAttribute(index, 1))
  g.setAttribute('uv', new T.BufferAttribute(coords, 2))
  g.setAttribute('position', new T.BufferAttribute(new Float32Array(count * 3), 3))
  if (tube) g.type = 'TubeGeometry'
  templates.set(key, g)
  return g
}

class Batch {
  constructor(label) {
    this.label = label
    // Only the merged geometry survives the synchronous bake. Release
    // all staging templates before the next frame.
    if (!templates.size) queueMicrotask(() => templates.clear())
    this.count = this.capacity = this.indices = 0
  }
  // Keep only one set of staging arrays for the whole batch. Rounded parts
  // and rings add many tiny segments; avoid growing seven JS arrays per part.
  reserve(n) {
    if (n <= this.capacity) return
    const size = (this.capacity = max(128, 2 ** Math.ceil(Math.log2(n))))
    const allocate = (old, width, Type = Float32Array) => {
      const data = new Type(size * width)
      if (old) data.set(old)
      return data
    }
    this.scan = allocate(this.scan, 2)
    this.drag = allocate(this.drag, 1)
    this.pos = allocate(this.pos, 3)
    this.uv = allocate(this.uv, 2)
    this.rgb = allocate(this.rgb, 3)
    this.nrm = allocate(this.nrm, 3)
    // A rectangular grid contributes at most six triangle indices per vertex.
    this.idx = allocate(this.idx, 6, Uint32Array)
  }
  add(g, c, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, shade = null) {
    if (rx || ry || rz) g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx, ry, rz)))
    const b = this.count,
      { position: p, normal: n, uv } = g.attributes
    this.count += p.count
    this.reserve(this.count)
    const col = new T.Color(c)
    const skirt = this.label.endsWith('skirt'),
      mantle = this.label.endsWith('torso')
    const weapon = this.label.startsWith('caster-')
    const ironwork = this.label.startsWith('caster-iron'),
      hand = this.label.startsWith('caster-glove'),
      glove = this.label === 'caster-glove',
      stake = this.label === 'caster-stake',
      bell = this.label.endsWith('bell'),
      talons = this.label.includes('talons'),
      feet = this.label.endsWith('feet') && (y < -0.5 || c === nail)
    const metal = weapon
      ? ironwork || (hand && c !== 0x403637 && c !== 0x382d2e && c !== 0x43393a)
      : bell ||
        [
          gold,
          patina,
          brass,
          0x614e41,
          0x524037,
          0xb9a283,
          0x937c58,
          0x91846e,
          skin,
          0x755f56,
          0x968576,
          0x6b5c51,
          0x382c26,
        ].includes(c)
    const inlay = metal ? col.r > col.b * 1.97 : weapon && !hand
    const box = g.type === 'BoxGeometry' || g.type === 'RoundedBoxGeometry'
    const salt = Math.abs(sin(b * 541.023))
    const span = weapon ? 0.208 : 0.78
    const tile = (q) => 0.5 + 0.5 * Math.cos(Math.PI * q)
    // Machined surfaces and the foregrip use planar grain at physical scale.
    // The UV seams follow the silhouette on all cloth shells and bell castings.
    this.nrm.set(n.array, b * 3)
    for (let i = 0; i < p.count; i++) {
      const j = b + i,
        k = 3 * j,
        m = 2 * j
      const px = x + p.array[3 * i],
        py = y + p.array[3 * i + 1],
        pz = z + p.array[3 * i + 2]
      this.pos[k] = px
      this.pos[k + 1] = py
      this.pos[k + 2] = pz
      let u = uv.array[2 * i],
        v = uv.array[2 * i + 1]
      if (box) {
        const nx = abs(n.getX(i)),
          ny = abs(n.getY(i)),
          nz = abs(n.getZ(i))
        const useZ = nz > max(nx, ny),
          useY = ny > nx
        const w1 = useZ ? p.getX(i) : p.getZ(i),
          w2 = useZ || !useY ? p.getY(i) : p.getX(i)
        if (!metal && inlay) {
          u = tile(w2 / span + salt)
          v = tile(w1 / span + 0.3)
        } else {
          u = tile(w1 / span + 0.13 + salt)
          v = tile(w2 / span + 0.33)
        }
      } else if (g.type === 'TubeGeometry' && !metal && !weapon) {
        const old = u
        u = 0.24 * v + 0.68 * salt
        v = old * 0.61
      } else if (g.type === 'TubeGeometry' || g.type === 'TorusGeometry') {
        v = 0.35 * v + 0.49 * salt
      }
      this.uv[m] = u
      this.uv[m + 1] = v
      this.scan[m] = (inlay ? 0.5 : 0) + 0.009 + 0.482 * u
      this.scan[m + 1] = (metal ? 0.5 : 0) + 0.009 + 0.482 * v
      const drift = feet
        ? -3
        : talons
          ? -smooth(-py, 0.126, 0.359)
          : skirt
            ? max(0, -py - 0.138) ** 1.53
            : mantle && (pz < -0.113 || abs(px) > 0.343)
              ? max(0, 0.594 - py)
              : 0
      this.drag[j] = drift
      let ao = 1
      if (weapon) {
        if (stake) {
          for (const collar of [-0.309, -0.109, 0.124])
            ao *= 0.54 + 0.46 * smooth(abs(pz - collar), 0, 0.057)
          ao *= 0.42 + 0.58 * smooth(py, -0.006, 0.026)
        } else if (ironwork) {
          ao *= 0.73 + 0.27 * smooth(py, -0.083, 0.04)
          if (!inlay) ao *= 0.73 + 0.27 * smooth(abs(px), 0.02, 0.061)
        } else if (glove) ao *= 0.58 + 0.42 * smooth(-px, 0.016, 0.103)
        else if (hand) ao *= 1.19 + 0.26 * smooth(py, -0.04, 0.05)
      } else if (bell) {
        ao *= 0.61 + 0.39 * smooth(pz, -0.011, 0.128)
        ao *= 1 - 0.42 * smooth(py, 0.112, 0.198)
      } else if (mantle) {
        ao *= 0.65 + 0.35 * smooth(abs(px) + abs(pz), 0.191, 0.365)
      } else if (skirt) {
        ao *= 0.53 + 0.47 * smooth(py, -1, -0.51)
      }
      const light = shade ? shade[i] : 1
      this.rgb[k] = col.r * ao * light
      this.rgb[k + 1] = col.g * ao * light
      this.rgb[k + 2] = col.b * ao * light
    }
    if (g.index) for (let i = 0; i < g.index.count; i++) this.idx[this.indices++] = b + g.index.array[i]
    else for (let i = 0; i < p.count; i++) this.idx[this.indices++] = i + b
  }
  // A parametric sheet, with optional vertex shading for cavities.
  sheet(nx, ny, c, f) {
    const g = layout(nx, ny, false),
      xyz = g.attributes.position.array,
      shade = new Float64Array((nx + 1) * (ny + 1))
    let k = 0
    for (let j = 0; j <= ny; j++)
      for (let i = 0; i <= nx; i++) {
        const pt = f(i / nx, j / ny, i, j)
        xyz[3 * k] = pt[0]
        xyz[3 * k + 1] = pt[1]
        xyz[3 * k + 2] = pt[2]
        shade[k++] = pt[3] ?? 1
      }
    g.computeVertexNormals()
    this.add(g, c, 0, 0, 0, 0, 0, 0, shade)
  }
  box(c, x, y, z, w, h, d, r = 0, rx = 0, ry = 0, rz = 0) {
    const g = primitive(
      'b' + [w, h, d, r],
      () => (r ? new RoundedBoxGeometry(w, h, d, 1, r) : new T.BoxGeometry(w, h, d)),
      rx || ry || rz,
    )
    this.add(g, c, x, y, z, rx, ry, rz)
  }
  bulb(c, x, y, z, w, h, d, n = 8, rx = 0, ry = 0, rz = 0) {
    this.add(
      primitive('s' + n, () => new T.SphereGeometry(1, n, max(4, Math.floor(n * 0.63))), true).scale(
        w,
        h,
        d,
      ),
      c,
      x,
      y,
      z,
      rx,
      ry,
      rz,
    )
  }
  hoop(c, x, y, z, r, t, rotX = 0, rotY = 0, n = 16) {
    this.add(
      primitive('r' + [r, t, n], () => new T.TorusGeometry(r, t, 5, n), rotX || rotY),
      c,
      x,
      y,
      z,
      rotX,
      rotY,
    )
  }
  tube(c, points, radii, facets = 6, segments = points.length * 2) {
    const path = new BakedPath(points.map((a) => V(...a)))
    const frames = path.computeFrenetFrames(segments, false)
    const g = layout(facets, segments, true),
      pos = g.attributes.position.array
    const point = V(),
      normal = V(),
      round = Math.fround
    let k = 0
    for (let j = 0; j <= segments; j++) {
      const f = (j * (radii.length - 1)) / segments,
        a = Math.floor(f)
      const offset = lerp(radii[a], radii[min(a + 1, radii.length - 1)], f - a) - 1
      path.getPointAt(j / segments, point)
      const n = frames.normals[j],
        b = frames.binormals[j]
      for (let i = 0; i <= facets; i++) {
        const angle = (i / facets) * tau,
          x = -cos(angle),
          y = sin(angle)
        normal.set(x * n.x + y * b.x, x * n.y + y * b.y, x * n.z + y * b.z).normalize()
        // Preserve the two Float32 rounding steps of the original unit
        // TubeGeometry followed by radius correction.
        pos[k++] = round(point.x + normal.x) + offset * round(normal.x)
        pos[k++] = round(point.y + normal.y) + offset * round(normal.y)
        pos[k++] = round(point.z + normal.z) + offset * round(normal.z)
      }
    }
    g.computeVertexNormals()
    this.add(g, c)
  }
  done() {
    const g = new T.BufferGeometry()
    const Index = this.count < 65536 ? T.Uint16BufferAttribute : T.Uint32BufferAttribute
    g.setIndex(new Index(this.idx.subarray(0, this.indices), 1))
    for (const [key, a, n] of [
      ['position', this.pos, 3],
      ['normal', this.nrm, 3],
      ['uv', this.uv, 2],
      ['scanUV', this.scan, 2],
      ['drag', this.drag, 1],
      ['color', this.rgb, 3],
    ]) {
      g.setAttribute(key, new T.Float32BufferAttribute(a.subarray(0, this.count * n), n))
    }
    return g
  }
}
const skin = 0x645358,
  nail = 0x91846e,
  gold = 0xb28a53,
  soot = 0x211e20
function robes(B, rnd, c, yTop, yHem, rTop, rHem, depth, tilt, gap = 0, tear = 0.14, folds = 15) {
  const steps = folds * 6,
    ribbons = Array.from({ length: steps + 1 }, () => pow(rnd(), 3) * tear)
  ribbons[steps] = ribbons[0]
  B.sheet(steps, 7, c, (u, v, i) => {
    const p = 1 - v,
      a = u * tau + gap * p * p * (1 - u * 2) + sin(v * 4) * 0.04
    const pleat = sin(a * folds + sin(a * 4 + v * 3) * 0.8 + v * 0.7)
    const w =
      (1 + 0.112 * pleat + 0.052 * sin(a * 6 + v * 3) + 0.025 * sin(a * 19 + v * 8)) *
      (rTop + (rHem - rTop) * p)
    const h =
      lerp(yTop, yHem, p) -
      p ** 4 * ribbons[i] +
      p * (0.045 * sin(5 * a) + 0.018 * pleat + 0.017 * sin(9 * a))
    return [sin(a) * w, h, cos(a) * w * depth + tilt * p, (0.75 + 0.405 * pleat) * (0.68 + 0.32 * v)]
  })
}

function head(B, heavy, crawl) {
  const brass = heavy ? 0xc59154 : crawl ? 0xa8877b : 0xab936f
  B.bulb(soot, 0, 0.008, 0, 0.152, 0.18, 0.13, 10)
  // Interrupted, flared casting with an irregular glowing split.
  const profile = [
    [0.194, -0.197],
    [0.195, -0.18],
    [0.177, -0.16],
    [0.148, -0.083],
    [0.138, 0.038],
    [0.135, 0.112],
    [0.116, 0.155],
    [0.082, 0.179],
    [0.006, 0.203],
  ]
  const rim = [0, 0.011, -0.007, 0.009, -0.005, 0.011, 0.004, -0.01, 0]
  B.sheet(42, profile.length - 1, brass, (u, v, i, j) => {
    const a = 0.028 + u * (tau - 0.056) + rim[j] * 5,
      [r, y] = profile[j]
    return [r * sin(a), y, r * cos(a), (0.83 + 0.08 * sin(a * 12)) * (i === 0 || i === 42 ? 0.47 : 1)]
  })
  for (const [r, h, t] of [
    [0.191, -0.183, 0.008],
    [0.163, -0.119, 0.005],
    [0.156, -0.099, 0.003],
    [0.137, 0.049, 0.004],
    [0.134, 0.108, 0.004],
  ]) {
    B.hoop(gold, 0, h, 0, r, t, PI / 2, 0, 26)
  }
  for (let i = 1; i <= 11; i++) {
    const a = (i * tau) / 12
    B.bulb(0xd5b980, sin(a) * 0.171, -0.145, cos(a) * 0.171, 0.007, 0.011, 0.007, 5)
    if (i < 4 || i > 8) {
      const pos = (da, y, r) => [sin(a + da) * r, y, cos(a + da) * r]
      B.tube(
        patina,
        [
          pos(-0.21, -0.088, 0.151),
          pos(-0.16, -0.025, 0.146),
          pos(0, 0.029, 0.143),
          pos(0.16, -0.025, 0.146),
          pos(0.21, -0.088, 0.151),
        ],
        [0.0037],
        4,
        7,
      )
      B.tube(
        gold,
        [pos(0, -0.091, 0.154), pos(0, -0.061, 0.149), pos(0, -0.031, 0.146), pos(0, -0.012, 0.147)],
        [0.0057, 0.003, 0.005, 0.0005],
        4,
        4,
      )
    }
  }
  // Nicks, patina and rain on the bell's split lip.
  const aging = rng(407)
  for (let j = 0; j < 15; j++) {
    const a = aging() * PI - 0.74,
      w = 0.008 + aging() * 0.012
    const x = sin(a) * 0.192,
      z = cos(a) * 0.192
    B.tube(
      j % 2 ? 0x511d1b : 0x452921,
      [
        [x, -0.177, z],
        [x, -0.202, z],
        [x + 0.002, -0.202 - w, z],
      ],
      [w * 0.5, w * 0.29, 0.00066],
      4,
      3,
    )
  }
  if (heavy) {
    for (const s of sides) {
      B.tube(
        gold,
        [
          [s * 0.05, 0.066, 0.127],
          [s * 0.155, 0.151, 0.068],
          [s * 0.211, 0.242, 0.029],
          [s * 0.222, 0.373, -0.068],
        ],
        [0.023, 0.04, 0.024, 0.001],
        6,
        7,
      )
      B.tube(
        0x916a42,
        [
          [s * 0.08, 0.117, 0.11],
          [s * 0.125, 0.242, 0.095],
          [s * 0.095, 0.312, 0.04],
        ],
        [0.021, 0.015, 0.0005],
        6,
        6,
      )
    }
  }
}
function eye(B) {
  B.tube(
    0xf35926,
    [
      [0, -0.188, 0.196],
      [0.007, -0.148, 0.176],
      [-0.003, -0.127, 0.168],
      [0.004, -0.116, 0.163],
      [-0.006, -0.071, 0.15],
      [0.003, -0.052, 0.152],
      [-0.003, -0.027, 0.149],
      [0.005, 0.039, 0.139],
      [-0.009, 0.114, 0.134],
      [0.005, 0.144, 0.122],
    ],
    [0.001, 0.002, 0.004, 0.002, 0.005, 0.004, 0.006, 0.003, 0.002, 0.0001],
    5,
    22,
  )
  B.tube(
    0xcb330f,
    [
      [0.002, -0.026, 0.15],
      [-0.019, -0.047, 0.148],
      [-0.033, -0.052, 0.147],
      [-0.048, -0.078, 0.143],
    ],
    [0.002, 0.0015, 0.001, 0.0001],
    4,
    5,
  )
  B.bulb(0xffe0a0, 0, -0.013, 0.148, 0.012, 0.017, 0.012, 8)
}
// The hood and bronze casting share a moving neck socket. Back folds are
// pulled into the shoulders while the opening turns to follow sound.
function shroud(B, heavy, crawl, rnd, cloth, hem) {
  const shade = heavy ? 0x592833 : crawl ? 0x502d2f : 0x523b3c
  const contour = (a, v) => {
    const crown = Math.max(0, cos(a))
    const root = 1 - v
    const ripple = 0.009 * sin(17 * a + 8 * v) + 0.007 * sin(a * 8 - v * 4) + 0.005 * cos(22 * a + v)
    const taper = 0.84 + 0.16 * smooth(v, 0, 0.35)
    const fold = 0.076 * sin(PI * v) + 0.029 * (1 - v) + ripple
    const w = (0.173 + fold) * taper
    const h = (0.245 + fold * 0.73) * taper
    const drop = 0.112 * root * root + 0.04 * (1 - crown)
    return [
      w * sin(a) + 0.014 * sin(4 * v) * root,
      h * cos(a) + 0.026 - drop,
      -0.481 +
        v * (0.574 + 0.113 * crown - 0.065 * max(0, -cos(a))) +
        v * v * (0.014 * sin(6 * a) + 0.013 * cos(11 * a)),
      0.79 + 0.16 * sin(17 * a + 8 * v) + 0.14 * cos(8 * a - 4 * v),
    ]
  }
  B.sheet(72, 14, shade, (u, v) => contour((u - 0.5) * tau, v))
  B.bulb(cloth, 0, -0.103, -0.456, 0.204, 0.256, 0.144, 15)
  // Folded seams catch narrow highlights around the opening.
  for (const [off, thick, c] of [
    [0, 0.012, hem],
    [0.036, 0.007, shade],
    [0.052, 0.0028, 0x85604a],
  ]) {
    const path = []
    for (let i = 0; i <= 62; i++) {
      const a = (i / 62 - 0.5) * tau,
        [x, y, z] = contour(a, 1 - off)
      path.push([x + sin(a) * 0.006, y + cos(a) * 0.007, z])
    }
    B.tube(c, path, [thick], 5, 67)
  }
  for (const s of sides) {
    B.sheet(13, 12, cloth, (u, v) => {
      const a = s * (1.32 + u * 1.73)
      const [x, y, z] = contour(a, 0.925)
      const taper = 1 - v
      const r = 0.048 * sin(4 * PI * u + 2 * v) + 0.014 * sin(22 * u - 6 * v)
      return [
        x + s * (taper * (0.042 + 0.104 * u) + r * 0.54),
        y - taper * (0.269 + 0.057 * sin(u * 9)),
        z - taper * (0.04 + u * 0.127) + r,
        0.59 + 0.26 * sin(14 * u + v * 3),
      ]
    })
    for (let k = 0; k < 13; k++) {
      const a = s * (1.18 + 1.22 * rnd()),
        [x, y, z] = contour(a, 0.963)
      const len = 0.078 + 0.408 * rnd(),
        w = 0.002 + 0.016 * rnd(),
        phase = rnd() * tau
      B.sheet(2, 6, k % 2 ? hem : cloth, (u, v) => {
        const d = (1 - v) * len
        return [
          x + s * (d * 0.17 + w * (u - 0.5) * v + 0.014 * sin(v * 5 + phase)),
          y - d,
          z + d * (u * 0.08 - 0.33) + 0.012 * cos(8 * v + phase),
          0.57 + 0.37 * u,
        ]
      })
    }
  }
  // Torn lip, showing single loose threads.
  for (let i = 0; i < 12; i++) {
    const a = (rnd() - 0.5) * 2.3
    const [x, y, z] = contour(a, 1)
    const h = 0.01 + 0.064 * rnd()
    B.tube(
      hem,
      [
        [x, y, z],
        [x + sin(a) * 0.009, y - h * 0.54, z + 0.003],
        [x - 0.003, y - h, z + 0.011],
      ],
      [0.004, 0.002, 0.0001],
      3,
      4,
    )
  }
}

function mantle(B, heavy, crawl, rnd, cloth, hem) {
  // Humped shoulder mass, and a torn half cape wrapped in deeply sagging folds.
  B.bulb(cloth, 0, 0.754, -0.092, 0.388, 0.291, 0.245, 16)
  B.bulb(hem, 0.018, 0.878, -0.081, 0.328, 0.263, 0.235, 14)
  for (let k = 0; k < 3; k++) {
    const splits = Array.from({ length: 85 }, () => rnd() ** 3 * (k === 1 ? 0.177 : 0.102))
    const color = [cloth, hem, heavy ? 0x572a32 : 0x493436][k]
    B.sheet(84, 13, color, (u, v, i) => {
      const a = u * tau,
        f = 0.5 + 0.5 * cos(a),
        p = 1 - v
      const wave = sin(9 * a - 1.37 * v + 0.55 * sin(a * 3 + v * 5))
      const pleat = 0.029 * wave + 0.013 * sin(14 * a + 7 * v) + 0.009 * cos(24 * a + v * 6)
      const width = lerp(0.215 + 0.012 * k, 0.474 - 0.013 * k, p ** 0.79) + pleat + 0.026 * sin(PI * v)
      const shoulder = Math.abs(sin(a)) ** 3
      const low = 0.362 + 0.125 * k + shoulder * 0.13 - (1 - f) * 0.196
      const y =
        lerp(low, 1.028 - 0.133 * f, v) +
        0.021 * wave +
        0.024 * sin(a * 6 + v * 4) -
        p ** 6 * splits[i] -
        0.304 * f ** 6 * p
      return [
        width * sin(a),
        y,
        cos(a) * (0.274 + 0.031 * k + 0.054 * sin(PI * v) + pleat) + 0.043 * v - 0.061 * (1 - f),
        0.66 + 0.26 * wave + 0.094 * sin(24 * a + v * 6),
      ]
    })
  }
  // Curved hems hanging between the two shoulders.
  for (let k = 0; k < 4; k++) {
    const tint = [0x533a3b, 0x413338, hem, cloth][k]
    B.sheet(44, 5, tint, (u, v) => {
      const a = (u - 0.5) * 2,
        side = Math.abs(a)
      const drape = Math.pow(side, 1.59)
      const rip = 0.021 * sin(19 * a + 3 * v + k * 2) + 0.013 * cos(35 * a + v * 4)
      return [
        a * (0.398 - 0.026 * k),
        0.196 + k * 0.103 + drape * (0.487 - 0.071 * k) + v * 0.201 + rip,
        0.307 + 0.04 * k - 0.184 * drape + 0.047 * sin(PI * v) + rip,
        0.42 + 0.49 * sin(PI * (v + 0.07)) + 0.141 * cos(a * 12 + 2 * v),
      ]
    })
  }
  // Long frayed streamers and loose strands, separately weighted in the wind shader.
  for (let k = 0; k < 58; k++) {
    const s = k % 2 ? -1 : 1,
      x = s * (0.243 + 0.184 * rnd()),
      z = -0.23 + 0.36 * rnd(),
      y = 0.613 + 0.05 * rnd()
    const h = (crawl ? 0.49 : 1.16) * (0.26 + rnd() * 0.85),
      w = 0.006 + 0.056 * rnd(),
      phase = rnd() * tau
    B.sheet(2, 6, k % 3 ? cloth : hem, (u, v) => {
      const d = 1 - v,
        p = phase + d * 6,
        offset = 0.052 * sin(p) * d + 0.079 * d
      return [
        x + s * (offset + u * w * (0.113 + 0.89 * v)),
        y - d * h + 0.035 * d * sin(u * 2 + phase),
        z - d * (0.096 + h * 0.08) + 0.026 * sin(6 * u + p) + 0.035 * d * cos(12 * v + phase),
        0.35 + 0.5 * u + 0.07 * cos(p),
      ]
    })
  }
}

function torso(B, heavy, crawl, rnd, cloth, hem) {
  // Robed skeleton under layers of tattered velvet.
  B.bulb(cloth, 0, 0.39, 0, 0.27, 0.426, 0.203, 12)
  B.bulb(soot, 0, 0.672, 0.041, 0.396, 0.18, 0.231, 12)
  robes(B, rnd, cloth, 0.643, 0.076, 0.338, 0.227, 0.818, -0.028, 0, 0.07)
  robes(B, rnd, hem, 0.728, 0.5, 0.35, 0.442, 0.74, 0.024, 0.06, 0.094)
  const hood = crawl ? 0x72353a : heavy ? 0x692536 : 0x654c4d
  mantle(B, heavy, crawl, rnd, cloth, hem)
  for (const s of sides) {
    // Trailing stoles and cords.
    for (let n = 0; n < 3; n++) {
      const x = s * (0.133 + 0.059 * n),
        start = 0.63 - 0.042 * n
      B.sheet(4, 7, n % 2 ? hood : cloth, (u, v) => {
        const p = 1 - v
        return [
          x + s * (0.105 * u + 0.08 * sin(5 * p + n) * p),
          start - p * (crawl ? 0.46 : 1.21) + 0.165 * p * u,
          -0.135 - p * (crawl ? 0.285 : 0.351) + 0.066 * sin(p * 7 + u * 3 + n),
          0.64 + 0.3 * sin(u * 5 + p),
        ]
      })
    }
    // Cracked votive chains hang below the shoulder mantle.
    const drops = heavy ? 10 : 8
    B.tube(
      0x695034,
      Array.from({ length: 8 }, (_, n) => {
        const u = n / 7
        return [
          s * (0.012 + 0.306 * u),
          0.265 + u * u * 0.259 + (heavy ? 0.056 : 0),
          0.371 - 0.091 * u - 0.081 * u * u,
        ]
      }),
      [0.0055],
      4,
      9,
    )
    for (let j = 0; j < drops; j++) {
      const u = j / drops
      const x = s * (0.012 + 0.306 * u),
        y = 0.265 + u * u * 0.259 + (heavy ? 0.056 : 0),
        z = 0.371 - 0.091 * u - 0.081 * u * u
      if (j % 2) B.hoop(0x795c3f, x, y, z, 0.016, 0.004, 0, 0.514, 7)
      else B.bulb(0x7a654f, x, y, z, 0.011, 0.017, 0.013, 5)
    }
    if (heavy)
      for (let j = 0; j < 3; j++) {
        const x = 0.218 + j * 0.081
        B.tube(
          0xb9a283,
          [
            [s * x, 0.717, 0.006],
            [s * (x + 0.081), 0.844 - 0.029 * j, -0.07],
            [s * (x + 0.104), 1.04 - j * 0.08, -0.25],
            [s * (x + 0.034), 1.128 - j * 0.09, -0.318],
          ],
          [0.073, 0.046, 0.024, 0.002],
          8,
          7,
        )
      }
    if (crawl)
      for (let j = 0; j < 3; j++) {
        const y = 0.24 + 0.13 * j
        B.tube(
          nail,
          [
            [s * 0.093, y, -0.127],
            [s * 0.157, y, -0.32],
            [s * 0.17, y - 0.1, -0.471],
          ],
          [0.06, 0.028, 0.002],
          6,
          5,
        )
      }
  }
  // Loose warp threads break the otherwise solid silhouette.
  for (let j = 0; j < 35; j++) {
    const a = j * 2.399
    const x = sin(a) * 0.404,
      z = cos(a) * 0.266
    const h = 0.07 + 0.264 * rnd()
    B.sheet(2, 3, j % 4 ? hem : cloth, (u, v) => [
      x + 0.023 * u * v + 0.034 * sin(a + 3 * v),
      0.56 - h * (1 - v),
      z - 0.094 * (1 - v) + 0.008 * u,
      0.51 + 0.27 * u,
    ])
  }
  const h = heavy ? 0.292 : 0.241
  B.hoop(0x927051, 0.003, h, 0.373, 0.037, 0.007, 0, 0, 12)
  B.tube(
    gold,
    [
      [0, h + 0.019, 0.373],
      [0, h, 0.381],
      [0, h - 0.096, 0.348],
    ],
    [0.006, 0.015, 0.0001],
  )
}
function skirt(B, heavy, crawl, rnd, cloth, hem) {
  if (!crawl) {
    robes(B, rnd, cloth, 0.19, -0.81, 0.22, 0.406, 0.846, -0.06, 0.62, 0.201)
    robes(B, rnd, hem, 0.114, -0.57, 0.241, 0.335, 0.96, -0.066, 0.42, 0.164)
    robes(B, rnd, cloth, 0.071, -0.271, 0.25, 0.312, 0.86, -0.023, 0.24, 0.135)
    for (let j = 0; j < 36; j++) {
      const a = (0.08 + j / 43) * tau
      const depth = rnd() * 0.34,
        cx = 0.251 + 0.076 * rnd()
      B.sheet(2, 4, j % 3 ? cloth : hem, (u, v) => {
        const r = cx + 0.112 * (1 - v)
        return [
          sin(a) * r + 0.033 * u * v + 0.031 * sin(a + 4 * v),
          -0.37 - (0.33 + depth) * (1 - v),
          cos(a) * r * 0.86 - 0.085 * (1 - v) + 0.012 * u,
          0.51 + 0.4 * u,
        ]
      })
    }
  } else {
    robes(B, rnd, cloth, 0.16, -0.213, 0.26, 0.328, 0.95, -0.222, 0.62, 0.134)
  }
  for (let j = 0; j < 3; j++) {
    B.hoop(0x674630, 0, 0.068 + j * 0.019, 0, 0.264, 0.009, PI / 2 + j * 0.062, 0, 18)
  }
  B.hoop(0x956d40, 0, 0.063, 0.274, 0.038, 0.008)
  for (const s of sides) {
    const h = crawl ? -0.118 : s > 0 ? -0.324 : -0.254
    const tip = s > 0 ? 0.071 : -0.045
    B.tube(
      0x846441,
      [
        [s * 0.02, 0.106, 0.281],
        [s * 0.027, -0.036, 0.307],
        [s * 0.046, -0.113, 0.321],
        [tip, h, 0.282],
      ],
      [0.011, 0.009, 0.008, 0.013],
      6,
      10,
    )
    B.bulb(0x765637, tip, h, 0.283, 0.022, 0.028, 0.023, 7)
    for (let i = 0; i < 6; i++) {
      const w = (i - 2.5) * 0.007
      B.tube(
        i % 2 ? 0x987953 : 0x755b38,
        [
          [tip + w * 0.5, h, 0.283],
          [tip + w, h - 0.037, 0.284],
          [tip + w * 1.35, h - 0.079 + 0.008 * sin(i * 7), 0.283 + w * 0.3],
        ],
        [0.005, 0.005, 0.001],
        4,
        3,
      )
    }
    if (heavy) {
      B.tube(
        gold,
        [
          [s * 0.093, 0.066, 0.251],
          [s * 0.133, -0.081, 0.311],
          [s * 0.169, -0.193, 0.322],
        ],
        [0.014, 0.013, 0.009],
        5,
        4,
      )
      B.hoop(patina, s * 0.171, -0.196, 0.336, 0.032, 0.009)
      B.tube(
        0x917959,
        [
          [s * 0.164, -0.197, 0.337],
          [s * 0.219, -0.283, 0.334],
          [s * 0.231, -0.407, 0.332],
        ],
        [0.012, 0.029, 0.001],
        6,
        5,
      )
    }
  }
}
function arm(B, s, heavy, crawl, rnd, cloth, hem) {
  B.bulb(skin, 0, -0.051, 0, 0.111, 0.15, 0.126, 8)
  B.tube(
    skin,
    [
      [0, 0, 0],
      [s * 0.013, -0.184, 0.029],
      [0, -0.374, 0],
      [0, -0.49, 0],
    ],
    [0.08, 0.1, 0.065, 0.056],
    7,
    5,
  )
  robes(B, rnd, cloth, 0.022, -0.286, 0.143, 0.121, 0.92, 0.011, 0, 0.174, 7)
  robes(B, rnd, hem, 0.053, -0.118, 0.131, 0.157, 0.97, 0.006, 0, 0.104, 7)
  for (let j = 0; j < 13; j++) {
    const a = j * 2.39,
      x = 0.121 * sin(a),
      z = 0.122 * cos(a),
      h = 0.058 + rnd() * 0.371
    B.sheet(2, 3, j % 3 ? cloth : hem, (u, v) => [
      x + s * (0.032 * u * v + 0.048 * (1 - v)),
      -0.112 - h * (1 - v),
      z - 0.149 * (1 - v) + 0.042 * sin(v * 3 + j),
      0.61 + 0.33 * u,
    ])
  }
  if (heavy) {
    B.bulb(0x614e41, s * 0.054, -0.032, 0.014, 0.212, 0.178, 0.177)
    for (let j = -2; j <= 2; j++) {
      const a = j * 0.35
      B.bulb(0x937c58, s * (0.054 + sin(a) * 0.19), -0.042, 0.172 * cos(a), 0.014, 0.018, 0.015, 5)
      B.tube(
        0x473b37,
        [
          [s * (0.054 + sin(a) * 0.19), -0.028, 0.176 * cos(a)],
          [s * (0.054 + sin(a) * 0.176), 0.048, 0.149 * cos(a)],
          [s * 0.054, 0.136, 0],
        ],
        [0.008, 0.012, 0.006],
        5,
        4,
      )
    }
    for (let j = 0; j < 2; j++)
      B.hoop(gold, s * 0.062, -0.093 - 0.042 * j, 0.014, 0.175 - 0.028 * j, 0.015, PI / 2)
    B.tube(
      nail,
      [
        [s * 0.113, 0.012, 0],
        [s * 0.254, 0.079, 0],
        [s * 0.436, 0.133, 0.017],
      ],
      [0.068, 0.052, 0.002],
    )
  }
}
function claw(B, s, heavy, crawl) {
  B.bulb(skin, 0, 0, 0, 0.068, 0.071, 0.072)
  B.tube(
    skin,
    [
      [0, 0, 0],
      [s * 0.012, -0.128, 0.02],
      [0, -0.276, 0.011],
      [0, -0.523, 0],
    ],
    [0.069, 0.084, 0.056, 0.028],
    9,
    7,
  )
  for (const k of sides) {
    B.tube(
      0x755f56,
      [
        [k * 0.039, -0.052, 0.039],
        [k * 0.047, -0.148, 0.062],
        [k * 0.032, -0.296, 0.037],
        [k * 0.016, -0.503, 0.018],
      ],
      [0.018, 0.015, 0.012, 0.008],
      5,
      6,
    )
  }
  // Thin tendons, waterlogged wrappings and a broken shackle.
  for (let i = -1; i <= 1; i++) {
    const u = i * 0.025
    B.tube(
      i === 0 ? 0x6b5c51 : 0x382c26,
      [
        [u, -0.04, 0.076],
        [u - 0.004 * s, -0.153, 0.094 - abs(u) * 0.31],
        [u * 0.9, -0.258, 0.075 - abs(u) * 0.34],
        [u * 1.09, -0.396, 0.052 - abs(u) * 0.5],
        [u * 0.75, -0.514, 0.032],
      ],
      [0.004, 0.009, 0.007, 0.005, 0.001],
      5,
      7,
    )
  }
  if (!heavy && !crawl) {
    for (let n = 0; n < 3; n++) {
      const y = -0.152 - 0.031 * n - 0.08 * (1 - s)
      B.hoop(
        n === 0 ? patina : 0x3a2924,
        0,
        y,
        0.013,
        s === 1 ? 0.078 - n * 0.004 : 0.056 - n * 0.005,
        0.011,
        PI / 2 + 0.31 * sin(n * 5),
        0.06,
        11,
      )
    }
    B.tube(
      0x443130,
      [
        [0.046 * s, -0.19, 0.043],
        [0.096 * s, -0.296, 0.038],
        [0.104 * s, -0.409, 0.016],
        [0.12 * s, -0.48, -0.012],
      ],
      [0.011, 0.008, 0.008, 0.0004],
      4,
      7,
    )
  }
  if (heavy || crawl) {
    B.tube(
      0x524037,
      [
        [0, -0.072, 0],
        [0, -0.138, 0.017],
        [0, -0.336, 0.017],
      ],
      [0.122, 0.114, 0.071],
      9,
      4,
    )
    for (let j = 0; j < 3; j++)
      B.hoop(gold, 0, -0.094 - 0.11 * j, 0.017, 0.119 - 0.019 * j, 0.008, PI / 2, 0, 9)
  }
}
// Claws begin at the wrist. Their tips slide with a delayed curl during a swipe.
function palm(B, s, heavy, crawl) {
  const hook = crawl ? 1.12 : heavy ? 1.07 : 1
  B.bulb(skin, 0, -0.031, 0.016, 0.041, 0.072, 0.036, 9, -0.23)
  B.bulb(skin, 0, -0.097, 0.022, 0.084, 0.083, 0.041, 11, 0.09)
  for (let j = 0; j < 4; j++) {
    const i = j - 1.42,
      bend = i * 0.031 + 0.012 * sin(j * 4 + s)
    const x = s * i * 0.049,
      y = -0.161 + 0.012 * abs(i)
    const ht = [0.151, 0.184, 0.147, 0.105][j]
    const knuckle = [x, y, 0.009 + abs(bend) * 0.315]
    const joint = [x * 1.41, y - ht * 0.46, -0.022 + bend * 0.45]
    const claw = [x * 1.69, y - ht * 0.73, 0.026 + bend]
    const mid = [x * 1.531, y - ht, 0.086 * hook + bend]
    const end = [x * 1.169, y - ht * 0.935, (0.146 + 0.033 * sin(j * 4)) * hook + bend]
    B.tube(
      skin,
      [[x * 0.231, -0.009, 0.016], [x * 0.627, -0.094, -0.006], knuckle, joint, claw],
      [0.014, 0.021, 0.023, 0.017, 0.012],
      7,
      10,
    )
    B.tube(
      0x755f56,
      [
        [x * 0.36, -0.044, -0.027],
        [x * 0.729, -0.112, -0.021],
        [x, y, -0.009 + abs(bend) * 0.21],
      ],
      [0.003, 0.009, 0.004],
      4,
      5,
    )
    for (const [p, r] of [
      [knuckle, 0.026],
      [joint, 0.021],
      [claw, 0.016],
    ])
      B.bulb(skin, ...p, r * 0.93, r, r, 7)
    B.tube(0x382c26, [joint, claw, mid, end], [0.013, 0.017, 0.009, 0.0005], 6, 10)
    B.tube(nail, [claw, [mid[0], mid[1] - 0.007, mid[2]], end], [0.006, 0.005, 0.0001], 4, 6)
  }
  B.tube(
    skin,
    [
      [-s * 0.03, -0.064, 0.018],
      [-s * 0.094, -0.082, 0.073],
      [-s * 0.131, -0.138, 0.133],
    ],
    [0.039, 0.023, 0.017],
    7,
  )
  B.tube(
    nail,
    [
      [-s * 0.131, -0.138, 0.133],
      [-s * 0.112, -0.191, 0.158],
      [-s * 0.061, -0.192, 0.166],
    ],
    [0.016, 0.011, 0.0002],
    6,
  )
  if (heavy) {
    B.bulb(patina, 0, -0.093, -0.009, 0.086, 0.071, 0.031, 9)
    for (let i = -1; i <= 1; i++) B.bulb(gold, i * 0.045, -0.103, -0.039, 0.011, 0.014, 0.009, 6)
  }
}
function thigh(B, s, heavy, crawl, rnd, cloth, hem) {
  B.tube(
    skin,
    [
      [0, 0.026, 0],
      [0, -0.237, 0.045],
      [0, -0.461, 0],
    ],
    [0.105, 0.099, 0.055],
    8,
  )
  robes(B, rnd, hem, 0, -0.313, 0.123, 0.122, 0.994, 0.015, 0, 0.145, 7)
  robes(B, rnd, cloth, -0.041, -0.167, 0.14, 0.144, 0.984, 0.021, 0, 0.097, 7)
}
function foot(B, heavy) {
  B.bulb(skin, 0, -0.004, 0.017, 0.073, 0.093, 0.084)
  B.tube(
    skin,
    [
      [0, 0, 0],
      [0, -0.145, -0.017],
      [0, -0.361, -0.073],
      [0, -0.484, -0.017],
    ],
    [0.066, 0.073, 0.032, 0.036],
    8,
  )
  B.tube(
    0x968576,
    [
      [0, 0, 0.089],
      [0, -0.146, 0.05],
      [0, -0.382, -0.046],
      [0, -0.465, 0.019],
    ],
    [0.023, 0.016, 0.01, 0.012],
    5,
    6,
  )
  B.bulb(skin, 0, -0.509, 0.061, 0.065, 0.051, 0.149, 8, -0.071)
  for (let n = -1; n <= 1; n++)
    B.tube(
      nail,
      [
        [n * 0.04, -0.519, 0.112],
        [n * 0.063, -0.53, 0.193],
        [n * 0.073, -0.552, 0.242],
      ],
      [0.024, 0.017, 0.002],
      5,
      3,
    )
  if (heavy) B.bulb(0x94744d, 0, 0, 0.045, 0.109, 0.137, 0.076)
}

function joint(base, key, mat, parent, x, y, z, build) {
  const name = base + key
  if (!geoCache.has(name)) {
    const batch = new Batch(name)
    build(batch)
    geoCache.set(name, batch.done())
  }
  const mesh = new T.Mesh(geoCache.get(name), mat)
  mesh.name = name
  mesh.position.set(x, y, z)
  parent.add(mesh)
  return mesh
}
const group = (parent, x = 0, y = 0, z = 0) => {
  const g = new T.Group()
  if (parent) parent.add(g)
  g.position.set(x, y, z)
  return g
}
const shadowGeometry = new T.PlaneGeometry(1.92, 1.63).rotateX(-PI / 2)
const castGeometry = new T.PlaneGeometry(1.28, 3.11).rotateX(-PI / 2).translate(0, 0, 1.01)

export function createEnemy(type = 'monk') {
  const crawl = type === 'crawler',
    heavy = type === 'warden',
    rnd = rng(crawl ? 19 : heavy ? 71 : 373)
  const root = group(),
    model = group(root),
    hips = group(model),
    body = group(hips)
  const size = heavy ? 1.24 : crawl ? 0.95 : 1,
    width = heavy ? 1.54 : crawl ? 0.94 : 1
  const cloth = crawl ? 0x4e383d : heavy ? 0x613439 : 0x4e4347,
    hem = heavy ? 0x8b4634 : crawl ? 0x773732 : 0x674f4e
  const linen = finish('wool', 0.627, 0.061, 0.012),
    bronze = finish('iron', 0.372, 0.531, 0.004)
  linen.userData.wet.value = 0.743
  bronze.userData.wet.value = 0.94
  const hot = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide })
  model.scale.set(width, size, size)
  const add = (id, parent, x, y, z, f, mat = linen) => joint(type, id, mat, parent, x, y, z, f)
  const chest = add('torso', body, 0, 0, 0, (b) => torso(b, heavy, crawl, rnd, cloth, hem))
  const hemMesh = add('skirt', hips, 0, 0, 0, (b) => skirt(b, heavy, crawl, rnd, cloth, hem))
  const headSocket = add('shroud', chest, 0, 0.963, 0.381, (b) => shroud(b, heavy, crawl, rnd, cloth, hem))
  const mask = add('bell', model, 0, 0, 0, (b) => head(b, heavy, crawl), bronze)
  add('ember', mask, 0, 0, 0, eye, hot)
  const spark = new T.Sprite(
    new T.SpriteMaterial({
      color: crawl ? 0xff5222 : heavy ? 0xff8525 : 0xff4e0d,
      map: surface('halo'),
      blending: T.AdditiveBlending,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    }),
  )
  mask.add(spark)
  spark.position.set(0, -0.014, 0.17)
  const shadow = new T.Mesh(
    shadowGeometry,
    new T.MeshBasicMaterial({
      color: 0x050409,
      map: surface('shadow'),
      transparent: true,
      opacity: 0.89,
      depthWrite: false,
    }),
  )
  shadow.position.y = 0.033
  model.add(shadow)
  const cast = new T.Mesh(castGeometry, shadow.material.clone())
  cast.scale.set(width, 1, crawl ? 0.56 : size)
  cast.position.y = 0.031
  root.add(cast)
  const limbs = sides.map((s) => {
    const shoulder = add(
      'shoulder' + s,
      chest,
      s * (crawl ? 0.329 : 0.375),
      crawl ? 0.579 : 0.744,
      -0.029,
      (b) => arm(b, s, heavy, crawl, rnd, cloth, hem),
    )
    const hand = add('hand' + s, shoulder, 0, -0.49, 0, (b) => claw(b, s, heavy, crawl))
    const wrist = add('talons' + s, hand, 0, -0.523, 0, (b) => palm(b, s, heavy, crawl))
    const leg = add('leg' + s, hips, 0.145 * s, -0.018, 0, (b) =>
      thigh(b, s, heavy, crawl, rnd, cloth, hem),
    )
    const shin = add('feet', leg, 0, -0.461, 0, (b) => foot(b, heavy))
    return { s, shoulder, hand, wrist, leg, shin }
  })
  // Two-bone IK in figure space. The elbow stays behind the hanging wrist,
  // then swings out around the shoulder on the clawing stroke.
  const qSpine = new T.Quaternion(),
    invSpine = new T.Quaternion(),
    invHips = new T.Quaternion()
  const tmpQ = new T.Quaternion(),
    qBone = new T.Quaternion(),
    qChild = new T.Quaternion()
  const qPalm = new T.Quaternion(),
    qRest = new T.Quaternion(),
    euler = new T.Euler()
  const base = V(),
    target = V(),
    reach = V(),
    elbow = V(),
    pole = V()
  const tx = V(),
    ty = V(),
    tz = V(),
    guide = V(0, 0, 1),
    mat = new T.Matrix4()
  const tilt = new T.Quaternion().setFromEuler(new T.Euler(-1.279, -0.346, -0.81))
  const height = heavy ? 2.8 : crawl ? 1.12 : 2.15

  function aim(q, a, b, s) {
    ty.subVectors(a, b).normalize()
    // Keep the long bone's lateral axis parallel to the flexion plane.
    tx.crossVectors(guide, reach)
    if (tx.lengthSq() < 0.001) tx.set(s, 0, 0).cross(ty)
    tx.normalize()
    tz.crossVectors(tx, ty).normalize()
    return q.setFromRotationMatrix(mat.makeBasis(tx, ty, tz))
  }
  function solve(upper, lower, invParent, upperLength, lowerLength, s) {
    reach.subVectors(target, base)
    // A soft reach limit replaces full extension, where the derivative of
    // the elbow angle would otherwise become infinite.
    const reachLength = reach.length()
    const length = upperLength + lowerLength
    const margin = upperLength === 0.49 ? 0.117 : 0.038
    const excess = reachLength - (length - margin)
    const dist =
      excess > 0
        ? length - margin * Math.exp(-excess / margin) - 0.0002
        : Math.max(0.13, reachLength) - 0.0002
    if (reachLength < 0.0001) reach.set(0, -1, 0)
    else reach.multiplyScalar(1 / reachLength)
    target.copy(base).addScaledVector(reach, dist)
    const along = (dist * dist + upperLength * upperLength - lowerLength * lowerLength) / (2 * dist)
    pole.addScaledVector(reach, -reach.dot(pole))
    if (pole.lengthSq() < 0.0064) {
      guide.set(0.36 * s, 0.54, upperLength === 0.49 ? -0.82 : 0.82)
      guide.addScaledVector(reach, -reach.dot(guide))
      pole.addScaledVector(guide, 0.15 * (1 - smooth(pole.length(), 0, 0.08)))
    }
    pole.normalize()
    elbow
      .copy(base)
      .addScaledVector(reach, along)
      .addScaledVector(pole, Math.sqrt(Math.max(0, upperLength * upperLength - along * along)))
    guide.copy(pole).multiplyScalar(upperLength === 0.49 ? -1 : 1)
    // Derive both orientations from a shared plane. A single plane prevents
    // sudden wrist inversions at the top of an overhead strike.
    aim(qBone, base, elbow, s)
    aim(qChild, elbow, target, s)
    upper.quaternion.multiplyQuaternions(invParent, qBone)
    lower.quaternion.copy(qBone).invert().multiply(qChild)
  }
  // Filter in figure space so a moving torso does not amplify wrist speed.
  // Parents precede children. All buffers live with the model in the pool.
  const channels = []
  const register = (joint, parent, frequency, limit) => {
    const entry = {
      joint,
      parent,
      frequency,
      limit,
      goal: new T.Quaternion(),
      stage: new T.Quaternion(),
      out: new T.Quaternion(),
    }
    channels.push(entry)
    return entry
  }
  const pelvisChannel = register(hips, null, 48, 5)
  const chestChannel = register(body, pelvisChannel, 45, 6)
  register(hemMesh, pelvisChannel, 38, 5)
  register(headSocket, chestChannel, 43, 5)
  for (const { shoulder, hand, wrist, leg, shin } of limbs) {
    const armChannel = register(shoulder, chestChannel, 39, 10)
    const forearmChannel = register(hand, armChannel, 39, 11)
    register(wrist, forearmChannel, 41, 12.2)
    const kneeChannel = register(leg, pelvisChannel, 50, 9)
    register(shin, kneeChannel, 49, 10)
  }
  const pelvis = V(),
    neck = V(),
    defaultPose = {}
  let lastTime = -Infinity,
    owner = null,
    cycle = 0,
    locomotion = 0,
    surge = 0,
    attention = 0,
    damage = 0,
    spasm = 0
  function dampRig(dt, reset) {
    for (const { joint, parent, frequency, limit, goal, stage, out } of channels) {
      if (parent) goal.multiplyQuaternions(parent.goal, joint.quaternion)
      else goal.copy(joint.quaternion)
      if (reset) {
        stage.copy(goal)
        out.copy(stage)
      } else {
        const alpha = 1 - Math.exp(-dt * frequency)
        stage.slerp(goal, alpha)
        const angle = out.angleTo(stage)
        out.slerp(stage, Math.min(alpha, (limit * dt) / (angle + 0.000001)))
        if (parent) joint.quaternion.copy(parent.out).invert().multiply(out)
        else joint.quaternion.copy(out)
      }
    }
    pelvis.lerp(hips.position, reset ? 1 : 1 - Math.exp(-32 * dt))
    neck.lerp(headSocket.position, reset ? 1 : 1 - Math.exp(-31 * dt))
    hips.position.copy(pelvis)
    headSocket.position.copy(neck)
  }
  function animate(t, speed = 0, attack = 0, hurt = 0, decay = 0, pose = defaultPose) {
    const key = pose.id ?? pose.phase ?? defaultPose
    const elapsed = t - lastTime
    const reset = owner !== key || elapsed < 0 || elapsed > 0.275
    const dt = reset ? 0 : elapsed
    owner = key
    lastTime = t
    // Keep one phase per actor, integrate cadence rather than multiplying
    // absolute time by a rapidly changing walk or rush speed.
    const response = reset ? 1 : 1 - Math.exp(-23 * dt)
    locomotion = lerp(locomotion, speed, response)
    attention = lerp(attention, pose.listen || 0, response)
    surge = lerp(surge, pose.rush || 0, response)
    speed = locomotion
    const injury = Math.min(1, Math.max(0, hurt))
    const tick = Math.min(1, Math.max(0, pose.twitch || 0))
    const impulse = injury * smooth(1 - injury, 0, 0.26)
    const flutter = tick * smooth(1 - tick, 0, 0.31)
    damage = lerp(damage, impulse, reset ? 1 : 1 - Math.exp(-39 * dt))
    spasm = lerp(spasm, flutter, response)
    const wound = hurt
    hurt = damage
    const spawn = pose.spawn ?? 1,
      rest = 1 - smooth(spawn, 0.28, 1)
    const rush = surge,
      listen = attention,
      twitch = spasm
    // Overlapping anticipation and recovery keep the arm away from the
    // shoulder singularity. Peak extension anticipates the impact at 0.65.
    const move =
      attack +
      (heavy ? 0.018 : crawl ? 0.045 : 0.047) * smooth(attack, 0.0, 0.39) * (1 - smooth(attack, 0.752, 1))
    const strike = smooth(move, 0.253, 0.583) * (1 - smooth(move, 0.631, 0.954))
    const windup = smooth(move, 0, 0.268) * (1 - smooth(move, 0.342, 0.656))
    const follow = smooth(move, 0.608, 0.837) * (1 - smooth(move, 0.837, 1))
    const fall = smooth(decay, 0.012, 0.373),
      gone = smooth(decay, 0.59, 0.85),
      fallen = smooth(decay, 0.073, 0.334)
    const haste = (1 - 0.81 * listen) * (1 - 0.92 * strike) * (1 - fall)
    const gait = Math.min(1.08, speed) * haste
    const inertia = sin(t * 1.981 + 0.24 * sin(4.04 * t))
    const breath = sin((heavy ? 1.691 : 2.58) * t + 0.34 * sin(1.73 * t))
    const flinch = twitch * (0.54 * cos((1 - tick) * 3.94) + 0.11 * sin(t * 8.2))
    const gulp = pow(max(0, cos(3.093 * t + 0.735 * sin(2.078 * t))), 14)
    const tremor = (0.11 * sin(t * 11.7) + 0.14 * sin(t * 8.63)) * (gulp + 0.1 + 0.54 * listen) + flinch
    const cadence = heavy ? 4.61 : crawl ? 8.81 : 5.84
    if (reset) cycle = t * cadence
    else cycle += dt * cadence * (0.63 + 0.37 * gait + 0.25 * rush)
    const beat = cycle
    // One leg drags. The uneven load transfer carries through the pelvis
    // and shoulder, reaching the hanging bell a fraction of a beat later.
    const phase = beat + 0.052 * sin(beat * 2 + 0.42) + 0.122 * sin(beat - 0.773)
    const step = sin(phase),
      transfer = cos(phase)
    const shift = sin(phase - 0.316) * gait
    const transferWeight = cos(phase + 0.171) * gait
    const lurch = (0.168 * sin(phase * 2 + 0.424) + pow(max(0, cos(phase + 0.31)), 7)) * gait
    const idle = (1 - min(1, gait)) * (1 - strike) * (1 - fall)
    const stoop =
      (crawl ? 0.905 : heavy ? 0.129 : 0.375) +
      0.032 * breath +
      0.024 * lurch +
      0.041 * rush +
      0.046 * listen
    const slump = (heavy ? 0.042 : crawl ? 0.068 : 0.111) * idle
    const standing = crawl ? 0.514 : heavy ? 0.986 : 0.948
    const footfall = pow(abs(step), 3.4) * gait
    const center = standing + 0.009 * breath + (crawl ? 0.049 : 0.026) * transferWeight - 0.041 * footfall
    const shoulderDip = slump + 0.105 * transferWeight + 0.036 * inertia
    const weightX = 0.068 * transferWeight + 0.028 * idle + sin(t * 4.79) * 0.031 * rush
    const surgeZ = 0.033 * lurch + 0.039 * rush + 0.043 * listen
    const rigid = 1 - 0.62 * fall
    linen.userData.wind.value = t * (crawl ? 5.11 : 3.389)
    linen.userData.gust.value = (0.61 * gait + 1.34 * rush + 1.54 * strike + rest * 0.85) * rigid
    linen.userData.ash.value = smooth(decay, 0.159, 0.8) * 0.942

    hips.position.set(
      weightX + 0.044 * flinch + 0.087 * fall,
      (center -
        0.036 * windup +
        (crawl ? 0.181 : -0.024) * strike -
        0.07 * follow -
        (crawl ? 0.237 : 0.051) * rest) *
        (1 - 0.769 * fall),
      (heavy ? 0.045 : crawl ? -0.228 : -0.104) + surgeZ + 0.116 * strike - 0.06 * windup - 0.101 * hurt,
    )
    hips.rotation.set(0, -shift * 0.153 - 0.093 * idle, 0.037 * transferWeight)
    hips.scale.setScalar(max(0.0001, 1 - gone))
    hips.visible = gone < 0.994
    body.rotation.set(
      stoop -
        0.164 * windup +
        (crawl ? -0.308 : 0.084) * strike +
        0.119 * follow +
        (crawl ? 0.351 : 0.248) * rest -
        0.196 * hurt +
        0.054 * flinch -
        1.563 * fall,
      shift * (crawl ? 0.323 : heavy ? 0.236 : 0.347) +
        0.222 * idle +
        0.115 * listen -
        0.326 * windup +
        0.252 * strike +
        0.224 * follow +
        0.114 * flinch,
      shoulderDip -
        0.064 * listen +
        0.13 * hurt +
        0.084 * flinch -
        0.148 * windup +
        0.184 * strike -
        0.13 * follow +
        0.389 * fall,
      'YXZ',
    )
    hemMesh.rotation.set(
      0.039 + 0.036 * speed * sin(phase * 2) + 0.08 * rush - 0.19 * strike + 0.137 * rest,
      0.091 * shift + 0.054 * breath,
      0.048 * transferWeight - 0.057 * idle,
    )
    qSpine.multiplyQuaternions(hips.quaternion, body.quaternion)
    invSpine.copy(qSpine).invert()
    invHips.copy(hips.quaternion).invert()
    const crane = (0.058 * listen + 0.026 * gulp + 0.012 * sin(t * 2.81)) * (1 - fall)
    headSocket.position.set(
      0.018 * flinch,
      0.963 + crane * 0.28 - 0.048 * gulp - 0.033 * rest,
      0.381 + crane,
    )
    euler.set(
      0.053 +
        0.059 * breath +
        0.124 * gulp -
        0.201 * listen +
        0.195 * tremor -
        0.268 * hurt -
        0.133 * windup -
        0.12 * strike +
        0.41 * rest +
        0.261 * fall,
      -0.11 * idle +
        0.147 * sin(t * 1.267) -
        0.365 * listen +
        0.22 * tremor -
        0.206 * shift +
        0.11 * strike,
      -0.113 * inertia -
        0.09 * idle +
        0.542 * listen -
        0.128 * gulp +
        0.204 * tremor -
        0.303 * hurt +
        0.168 * strike -
        0.21 * fall,
      'YXZ',
    )
    headSocket.quaternion.copy(invSpine).multiply(tmpQ.setFromEuler(euler))
    // Keep the shroud connected during the final collapse.
    if (fall) headSocket.quaternion.slerp(qRest.identity(), fall * 0.83)

    for (const { s, shoulder, hand, wrist, leg, shin } of limbs) {
      const side = s * step * gait
      const lift = smooth(s * transfer, -0.16, 1) * gait
      const front = s < 0
      const raise = lift ** 1.25
      const stall = front ? 0.73 : 1.07
      const knee = front ? -0.318 : 0.286
      // Footfall follows the ground. On the planted half of the step the
      // stride runs backward relative to the body, not around a circle.
      const travel = (0.342 * step + 0.044 * step ** 3) * s * gait
      base.copy(leg.position).applyQuaternion(hips.quaternion).add(hips.position)
      if (crawl) {
        target.set(
          s * (0.306 + 0.116 * lift),
          0.049 + 0.122 * raise,
          -0.694 + travel * 0.819 + idle * knee * 0.634 - 0.113 * strike,
        )
        pole.set(s * 1.1, 0.6, 0.554)
      } else {
        target.set(
          s * (0.142 + 0.054 * raise) + 0.061 * weightX,
          0.051 + 0.143 * raise * stall + 0.043 * rest,
          -0.085 + travel * 0.806 + knee * idle + 0.075 * strike,
        )
        pole.set(s * (0.285 + 0.116 * lift), 0.028, 1)
      }
      solve(leg, shin, invHips, 0.461, 0.508, s)
      const oldY = (crawl ? 0.58 : 0.312) + raise * 0.26
      if (fall > 0) {
        leg.quaternion.slerp(tmpQ.setFromEuler(euler.set(-0.83, 0.1 * s, 0.472 * s)), fall)
        shin.quaternion.slerp(tmpQ.setFromEuler(euler.set(oldY, 0, 0)), fall)
      }

      // Uneven shoulders and outward elbows make the creature's outline
      // readable in silhouette. The crawler pulls itself up by its hands.
      base.copy(shoulder.position).applyQuaternion(qSpine).add(hips.position)
      const tremble = 0.062 * flinch * s + 0.011 * sin(6.39 * t + s)
      const curl = front ? 1 : 0.41
      if (crawl) {
        const reachUp = (front ? 1 : 0.66) * smooth(spawn, 0.068, 0.513) * (1 - smooth(spawn, 0.52, 0.887))
        target.set(
          s * (0.654 - 0.16 * reachUp + 0.052 * side),
          0.131 + 0.233 * smooth(-s * transfer, -0.16, 1) * gait + 0.656 * reachUp,
          0.566 - 0.331 * side + 0.245 * reachUp + 0.077 * breath,
        )
        pole.set(s * 1.052, 0.52, -0.55)
      } else {
        target.set(
          s *
            ((heavy ? 0.644 : 0.562) +
              0.051 * inertia +
              0.069 * transferWeight +
              0.078 * listen +
              0.025 * rush) +
            tremble,
          (front ? 0.673 : 0.795) +
            0.037 * breath +
            0.101 * side +
            0.058 * transferWeight +
            (front ? 0.18 : -0.059) * listen +
            0.092 * rush +
            tremble,
          (front ? 0.46 : 0.193) - 0.334 * side + 0.123 * inertia + 0.1 * rush + 0.132 * listen,
        )
        pole.set(s * (0.924 + 0.298 * listen), 0.093, -0.856 + 0.184 * side)
      }
      if (rest > 0 && !crawl) {
        target.y += 0.52 * rest * curl
        target.z += 0.27 * rest
      }
      // Draw the strike back, lash forward, then cross the midline.
      const lead = heavy ? 1 : front ? 1 : 0.492
      target.x = lerp(target.x, s * (heavy ? 0.867 : 0.829), windup * lead)
      target.y = lerp(target.y, (crawl ? 1.041 : heavy ? 1.885 : 2.013) + 0.12 * s, windup * lead)
      target.z = lerp(target.z, crawl ? 0.714 : 0.356, windup * lead)
      target.x = lerp(target.x, s * (heavy ? 0.31 : 0.227), strike * lead)
      target.y = lerp(target.y, crawl ? 1.286 : heavy ? 1.235 : 1.57, strike * lead)
      target.z = lerp(target.z, crawl ? 1.222 : heavy ? 1.136 : 1.254, strike * lead)
      target.x = lerp(target.x, -s * 0.14, follow * lead)
      target.y = lerp(target.y, crawl ? 0.118 : 0.857, follow * lead)
      target.z = lerp(target.z, 0.89, follow * lead)
      target.y += hurt * (front ? 0.413 : 0.195) + fall * 0.43
      target.z -= fall * 0.716
      pole.y += 0.721 * strike - 0.627 * windup
      pole.z -= 1.173 * windup
      solve(shoulder, hand, invSpine, 0.49, 0.523, s)
      // The wrist hangs almost limply while stalking. A delayed snap turns
      // the hooked fingers inward during the final third of the attack.
      const flex = 0.125 * breath + 0.096 * sin(4.58 * t + 2 * s) + 0.307 * tremor
      if (crawl) {
        euler.set(-1.191 + 0.412 * side + 0.075 * inertia, -s * 0.22, s * 0.17, 'YXZ')
      } else {
        euler.set(
          -0.108 + 0.252 * side + 0.165 * s + 0.19 * inertia + flex,
          s * (-1.177 + 0.22 * breath - 0.145 * side),
          s * (0.159 + 0.165 * breath) + flex * 0.31,
          'YXZ',
        )
      }
      qPalm.setFromEuler(euler)
      qPalm.slerp(qRest.setFromEuler(euler.set(-2.35, -s * 0.816, s * 0.082, 'YXZ')), windup * lead)
      qPalm.slerp(
        qRest.setFromEuler(euler.set(crawl ? 1.25 : 1.708, -s * 0.184, PI + s * 0.411, 'YXZ')),
        strike * lead,
      )
      qPalm.slerp(qRest.setFromEuler(euler.set(0.49, -s * 1.326, s * 0.439, 'YXZ')), follow * lead)
      wrist.quaternion.copy(qChild).invert().multiply(qPalm)
    }
    dampRig(dt, reset)
    // Resolve the face socket relative to 'model' without touching the caller's transform.
    mask.position.copy(headSocket.position)
    mask.quaternion.copy(headSocket.quaternion)
    for (let p = headSocket.parent; p !== model; p = p.parent) {
      mask.position.multiply(p.scale).applyQuaternion(p.quaternion).add(p.position)
      mask.quaternion.premultiply(p.quaternion)
    }
    if (decay > 0) {
      mask.position.x = lerp(mask.position.x, 0.269, fallen)
      mask.position.y =
        lerp(mask.position.y, 0.209, fallen) +
        0.056 * abs(sin(max(0, decay - 0.342) * 27)) * max(0, 1 - decay * 1.52)
      mask.position.z = lerp(mask.position.z, 0.564, fallen)
      mask.quaternion.slerp(tilt, fallen)
    }
    mask.scale.setScalar(max(0.001, 1 - smooth(decay, 0.775, 0.99)))
    mask.visible = decay < 0.99
    const energy =
      (1 + 0.152 * breath + 1.07 * windup + 0.63 * strike + 0.37 * twitch + 0.26 * listen) *
      (1 - smooth(decay, 0.253, 0.844))
    spark.scale.setScalar((heavy ? 0.473 : 0.317) * energy)
    spark.material.opacity = min(
      0.84,
      energy * (0.31 + 0.43 * speed + 0.68 * windup + 0.66 * strike + 0.36 * rush),
    )
    hot.color.setScalar((1.66 + 0.87 * speed) * energy)
    // The wound is lit locally by the impact in the hall. Only the fractured metal glows.
    const h = wound ** 4
    bronze.emissive.setRGB(h * 0.052, h * 0.005, h * 0.0007)
    shadow.material.opacity = 0.95 * (1 - smooth(decay, 0.161, 0.83))
    cast.rotation.y = 0.394 - root.rotation.y + 0.054 * shift
    cast.material.opacity = shadow.material.opacity * 0.42 * (1 - fall)
  }
  animate(0)
  const surfaces = [chest, hemMesh, headSocket, mask]
  for (const { shoulder, hand, wrist, leg, shin } of limbs) surfaces.push(shoulder, hand, wrist, leg, shin)
  return { root, height, animate, mask, surfaces }
}

// The reliquary: dark oak, smoke-blue steel, ribbed arches and gilt studs.
const iron = 0x49494f,
  edge = 0x7f796d,
  steel = 0x6b696d,
  brass = 0x976637,
  patina = 0x63513d,
  dark = 0x242227
function rail(B) {
  B.box(dark, 0, -0.038, -0.036, 0.105, 0.043, 0.583, 0.011)
  B.box(steel, 0, -0.012, -0.062, 0.088, 0.013, 0.523, 0.004)
  for (const s of sides) {
    B.box(iron, 0.045 * s, 0.007, -0.054, 0.022, 0.034, 0.548, 0.005)
    B.box(iron, 0.044 * s, 0.022, -0.046, 0.013, 0.003, 0.525, 0.0014)
    B.box(dark, 0.041 * s, 0.023, -0.047, 0.004, 0.003, 0.514, 0.001)
    B.box(steel, 0.055 * s, -0.027, -0.065, 0.019, 0.022, 0.532, 0.003)
    B.box(patina, 0.067 * s, -0.031, -0.061, 0.003, 0.004, 0.49, 0.001)
    B.box(iron, 0.062 * s, -0.104, -0.062, 0.011, 0.015, 0.489, 0.003)
    B.box(brass, 0.068 * s, -0.11, -0.062, 0.003, 0.004, 0.481, 0.001)
    // Recessed pointed tracery along each side.
    for (let n = 0; n < 4; n++) {
      const z = -0.244 + n * 0.115
      for (const j of sides) {
        const arch = [
          [s * 0.067, -0.106, z + j * 0.052],
          [s * 0.067, -0.075, z + j * 0.052],
          [s * 0.067, -0.062, z + j * 0.044],
          [s * 0.067, -0.041, z],
        ]
        B.tube(iron, arch, [0.012, 0.009, 0.008, 0.006], 7, 8)
        B.tube(
          gold,
          arch.map(([x, y, w]) => [x + s * 0.008, y, w]),
          [0.002],
          5,
          7,
        )
        B.hoop(brass, s * 0.064, -0.083, z + j * 0.014, 0.015, 0.003, 0, PI / 2)
      }
      B.tube(
        brass,
        [
          [s * 0.064, -0.089, z],
          [s * 0.064, -0.051, z],
        ],
        [0.004, 0.001],
        6,
        3,
      )
      B.hoop(edge, s * 0.069, -0.08, z, 0.007, 0.003, 0, PI / 2, 9)
      B.bulb(gold, s * 0.068, -0.074, z, 0.005, 0.009, 0.006)
    }
    // Dented riveted bands and pale edge wear.
    for (let j = 0; j < 5; j++) {
      const z = -0.302 + j * 0.115
      B.box(iron, s * 0.067, -0.062, z, 0.018, 0.109, 0.022, 0.003)
      B.box(patina, s * 0.077, -0.062, z, 0.005, 0.093, 0.012, 0.002)
      for (const y of [-0.024, -0.092]) {
        B.bulb(dark, s * 0.079, y, z, 0.007, 0.01, 0.01, 8)
        B.bulb(edge, s * 0.083, y, z, 0.006, 0.006, 0.006, 7)
      }
    }
  }
  for (const [z, r, w] of [
    [-0.309, 0.044, 0.009],
    [-0.109, 0.046, 0.011],
    [0.124, 0.05, 0.013],
  ]) {
    for (const s of sides) {
      B.box(iron, s * r, 0.004, z, 0.032, 0.049, w * 2.39, 0.004)
      B.bulb(edge, s * (r + 0.018), 0.009, z, 0.005, 0.008, 0.008)
    }
  }
  // Raised breech with a baroque crown.
  B.box(dark, 0, -0.037, 0.234, 0.156, 0.183, 0.157, 0.024)
  B.box(iron, 0, -0.019, 0.229, 0.166, 0.125, 0.197, 0.019)
  for (const s of sides) {
    B.box(patina, s * 0.062, 0.027, 0.267, 0.029, 0.097, 0.132, 0.007, -0.224)
    B.box(steel, s * 0.055, 0.037, 0.267, 0.036, 0.093, 0.097, 0.009, -0.312)
    B.bulb(edge, s * 0.079, 0.039, 0.253, 0.008, 0.012, 0.012)
    B.box(patina, s * 0.082, -0.023, 0.243, 0.012, 0.024, 0.16, 0.002)
    for (let j = 0; j < 9; j++) {
      B.box(gold, s * 0.09, -0.021, 0.163 + j * 0.018, 0.003, 0.013, 0.003, 0.001, 0.464)
    }
  }
  for (let j = 0; j < 3; j++) {
    const z = 0.171 + j * 0.035
    B.add(new T.CylinderGeometry(0.064, 0.066, 0.037, 22), j === 1 ? patina : iron, 0, 0.011, z, PI / 2)
    B.hoop(gold, 0, 0.011, z - 0.017, 0.065, 0.003, 0, 0, 24)
  }
  for (let j = 0; j < 11; j++) {
    const a = (j - 5) * 0.258
    B.bulb(gold, 0.066 * sin(a), 0.011 + 0.066 * cos(a), 0.204, 0.003, 0.003, 0.009, 7)
  }
  B.box(brass, 0, 0.087, 0.243, 0.033, 0.015, 0.034, 0.004)
  B.box(iron, 0, 0.097, 0.24, 0.021, 0.018, 0.018, 0.003)
  B.hoop(edge, 0, 0.108, 0.242, 0.021, 0.004)
  B.hoop(patina, 0, 0.108, 0.242, 0.016, 0.0017)
  B.bulb(dark, 0, 0.108, 0.239, 0.017, 0.017, 0.009, 13)
  for (let i = 0; i < 8; i++) {
    const a = (tau * i) / 8
    B.tube(
      gold,
      [
        [0.015 * sin(a), 0.108 + 0.015 * cos(a), 0.244],
        [0.006 * sin(a), 0.108 + 0.006 * cos(a), 0.248],
      ],
      [0.0018, 0.0009],
      4,
      2,
    )
  }
  B.hoop(0xbf8962, 0, 0.108, 0.249, 0.0054, 0.0014, 0, 0, 11)
  for (const s of sides) {
    for (let i = 0; i < 4; i++) {
      const z = 0.231 + i * 0.021,
        y = 0.077 + 0.00634 * i
      B.box(iron, s * 0.055, y, z, 0.023, 0.004, 0.018, 0.001, -0.312)
      B.bulb(patina, s * 0.058, y + 0.002, z, 0.003, 0.002, 0.003, 5)
    }
    B.box(brass, s * 0.055, 0.076, 0.236, 0.039, 0.004, 0.003, 0.001)
    // Bound, incised borders on the arched housing.
    for (let n = 0; n < 2; n++) {
      const x = s * (0.042 + 0.026 * n)
      B.tube(
        n ? patina : brass,
        [
          [x, 0.071, 0.223],
          [x, 0.081, 0.249],
          [x, 0.099, 0.312],
        ],
        [0.0017, 0.0018, 0.0014],
        5,
        7,
      )
    }
    for (let i = 0; i < 8; i++) {
      const x = 0.054 * s,
        z = 0.224 + i * 0.012,
        y = 0.078 + (z - 0.224) * 0.288
      B.box(i % 4 === 0 ? gold : patina, x, y, z, 0.014, 0.002, 0.002, 0.0008, -0.302, 0.5)
    }
    for (let j = 0; j < 6; j++) {
      const z = -0.234 + 0.06 * j
      B.bulb(patina, s * 0.048, 0.023, z, 0.0036, 0.0019, 0.0036, 7)
      B.bulb(steel, s * 0.048, 0.024, z, 0.0017, 0.0017, 0.0017, 6)
    }
  }
}
function furniture(B) {
  B.box(0x8e5430, 0, -0.066, -0.055, 0.121, 0.078, 0.515, 0.009)
  B.box(0x73462b, 0, -0.095, 0.186, 0.152, 0.085, 0.269, 0.009)
  const random = rng(220)
  for (let i = 0; i < 68; i++) {
    const z = -0.303 + random() * 0.414,
      y = -0.042 - random() * 0.056
    B.tube(
      i % 2 ? 0x391d10 : 0x995a32,
      [
        [-0.0606, y, z],
        [-0.0606, y + random() * 0.003, z + 0.029],
        [-0.0606, y, z + 0.094],
      ],
      [0.0001, 0.00081, 0.00016],
      3,
      3,
    )
  }
}
// The pads stay on the contact plane. Each short chain starts there and
// bends back into the palm, so breathing cannot slide a finger along the wood.
function gauntlet(parent, material) {
  const B = new Batch('caster-glove'),
    bones = [],
    ids = [],
    weights = []
  const hide = 0x403637,
    seam = 0x43393a,
    crease = 0x382d2e
  function bone(at, pivot) {
    const b = new T.Bone()
    b.position.copy(at)
    if (pivot) {
      b.position.sub(pivot.rest)
      pivot.add(b)
    }
    b.rest = at
    b.slot = bones.length
    bones.push(b)
    return b
  }
  // Assign a rigid part, or blend the rings of a continuous leather surface.
  function bind(a, b = a, blend = () => 0) {
    const start = ids.length / 4,
      end = B.count
    for (let i = start; i < end; i++) {
      const f = blend(i - start)
      ids.push(a.slot, b.slot, 0, 0)
      weights.push(1 - f, f, 0, 0)
    }
  }
  // Palm up, across the underside. Left thenar eminence sits next to the
  // observer, with the first metacarpal pointing forward along the left cheek.
  const palm = bone(V(-0.033, -0.132, -0.098)),
    wrist = bone(V(-0.106, -0.14, -0.057), palm)
  B.bulb(hide, -0.003, -0.134, -0.108, 0.091, 0.036, 0.078, 25, 0, 0.12, 0.013)
  B.bulb(crease, 0.032, -0.139, -0.105, 0.046, 0.036, 0.073, 19)
  B.bulb(hide, -0.069, -0.124, -0.089, 0.053, 0.043, 0.067, 23, -0.12, -0.28, 0.05)
  // The fleshy heel blends into the thumb web above the wrist seam.
  const heel = (u, v, off = 0) => {
    const a = tau * u,
      b = PI * v
    const wave =
      0.00145 * sin(37 * v + 3 * sin(a) + sin(12 * a + 6 * v)) +
      0.00072 * cos(78 * v + 4 * sin(3 * a)) +
      off
    return [
      -0.078 - (0.046 + wave) * cos(a) * sin(b),
      -0.119 + (0.042 + wave) * sin(a) * sin(b),
      -0.072 + 0.054 * cos(b),
    ]
  }
  B.sheet(34, 32, hide, (u, v) => [...heel(u, v), 1.8 + 0.57 * cos(tau * (u - 0.1))])
  for (const v of [0.22, 0.249, 0.326]) {
    const line = (u) => heel(u, v + 0.027 * sin(9 * u + 0.2), 0.00065)
    B.tube(
      v === 0.249 ? patina : seam,
      Array.from({ length: 19 }, (_, i) => line(i / 39 - 0.083)),
      [0.001, 0.0017, 0.0015, 0.00042],
      6,
      19,
    )
    if (v === 0.326) {
      for (let i = 0; i < 12; i++) {
        const u = i / 34 - 0.044
        B.tube(i % 3 === 0 ? patina : brass, [line(u), line(u + 0.012)], [0.00077], 5, 2)
      }
    }
  }
  B.tube(
    crease,
    [
      [-0.066, -0.11, -0.135],
      [-0.088, -0.124, -0.136],
      [-0.115, -0.122, -0.124],
      [-0.119, -0.114, -0.092],
      [-0.112, -0.119, -0.07],
    ],
    [0.004, 0.008, 0.012, 0.01, 0.004],
    12,
    18,
  )
  bind(palm)

  // Weights are shared by the leather, piping and individual stitches.
  function skin(a, b, f) {
    ids.push(a.slot, b.slot, 0, 0)
    weights.push(1 - f, f, 0, 0)
  }
  const thumbPath = new T.CatmullRomCurve3([
    V(-0.075, -0.14, -0.052),
    V(-0.1, -0.107, -0.077),
    V(-0.11, -0.068, -0.115),
    V(-0.101, -0.042, -0.151),
    V(-0.085, -0.029, -0.175),
    V(-0.075, -0.032, -0.19),
  ])
  const thumbPad = bone(thumbPath.getPoint(0.8)),
    thumbIP = bone(thumbPath.getPoint(0.6), thumbPad),
    thumbMCP = bone(thumbPath.getPoint(0.4), thumbIP)
  const thumbSkin = (v) => {
    if (v < 0.4) skin(palm, thumbMCP, smooth(v, 0.1, 0.39))
    else if (v < 0.6) skin(thumbMCP, thumbIP, smooth(v, 0.4, 0.57))
    else skin(thumbIP, thumbPad, smooth(v, 0.61, 0.76))
  }
  function thumbPoint(u, v, offset = 0) {
    const centre = thumbPath.getPoint(v),
      d = thumbPath.getTangent(v)
    const outer = V(-1, 0, 0).addScaledVector(d, d.x).normalize()
    const across = V().crossVectors(d, outer)
    const a = tau * u
    // The rolled hide is fuller over the joint and flattened against the object.
    const knuckle = Math.exp(-(((v - 0.4) / 0.084) ** 2))
    const crease = Math.exp(-(((v - 0.607) / 0.052) ** 2))
    const fold = sin(v * 129 + 1.9 * sin(2 * a) + 0.84 * sin(3 * a + v * 11))
    const w =
      0.038 -
      0.016 * smooth(v, 0.03, 0.47) -
      0.0031 * smooth(v, 0.46, 0.8) +
      0.0027 * knuckle -
      0.0019 * crease +
      0.00089 * fold * (0.44 + knuckle + crease)
    const cap = Math.sqrt(max(0.0005, 1 - smooth(v, 0.81, 1) ** 1.65))
    const r = w * cap + offset
    centre
      .addScaledVector(outer, r * cos(a) * (0.89 + 0.105 * cos(a)))
      .addScaledVector(across, r * sin(a) * 1.06)
    const flat = smooth(v, 0.6, 0.79) * (1 - smooth(v, 0.87, 1)) * smooth(-cos(a), 0.24, 0.91)
    centre.x = lerp(centre.x, -0.062, flat)
    return centre.toArray()
  }
  B.sheet(26, 64, hide, (u, v) => [
    ...thumbPoint(u, v),
    (1.32 + 0.48 * cos((u - 0.1) * tau)) * (1.47 + 0.21 * sin(104 * v + sin(8 * u))),
  ])
  for (let j = 0; j <= 64; j++) for (let i = 0; i <= 26; i++) thumbSkin(j / 64)
  // A stitched leather thumb gusset, two recessed joints and a small scuffed plate.
  function ridge(points, c, radii) {
    const spans = points.length * 2
    B.tube(
      c,
      points.map(([u, v, h]) => thumbPoint(u, v, h)),
      radii,
      6,
      spans,
    )
    for (let j = 0; j <= spans; j++) {
      const x = (j * (points.length - 1)) / spans,
        i = Math.floor(x)
      const v = lerp(points[i][1], points[min(i + 1, points.length - 1)][1], x - i)
      for (let k = 0; k < 7; k++) thumbSkin(v)
    }
  }
  for (const sign of [-1, 1]) {
    const seamAt = (v) => sign * (0.159 + 0.017 * sin(9 * v) + 0.021 * cos(12 * v))
    const piping = Array.from({ length: 33 }, (_, i) => {
      const v = 0.076 + i * 0.026
      return [seamAt(v), v, 0.00018]
    })
    ridge(piping, seam, [0.001, 0.00155, 0.00132, 0.0005])
    for (let j = 0; j < 16; j++) {
      const v = 0.129 + 0.047 * j
      ridge(
        [
          [seamAt(v) - sign * 0.023, v, 0.00036],
          [seamAt(v + 0.021) - sign * 0.009, v + 0.021, 0.00047],
        ],
        j % 4 === 3 ? patina : edge,
        [0.00072],
      )
    }
  }
  for (const [v, c] of [
    [0.217, crease],
    [0.263, seam],
    [0.525, seam],
    [0.565, crease],
    [0.626, seam],
    [0.718, seam],
  ]) {
    ridge(
      Array.from({ length: 15 }, (_, j) => [(j / 14 - 0.5) * 0.43, v + 0.017 * sin(j * 0.39), 0.00018]),
      c,
      [0.00017, 0.00115, 0.00091, 0.00018],
    )
  }
  const tab = (u, v) => [
    (u - 0.5) * 0.216,
    0.312 + v * 0.168 + 0.027 * sin(PI * u),
    0.0015 + 0.0011 * sin(PI * v),
  ]
  B.sheet(14, 9, steel, (u, v) => [...thumbPoint(...tab(u, v)), 1.6 + 0.97 * sin(PI * u)])
  for (let j = 0; j <= 9; j++) for (let i = 0; i <= 14; i++) thumbSkin(tab(i / 14, j / 9)[1])
  for (const v of [0, 1])
    ridge(
      Array.from({ length: 15 }, (_, i) => tab(i / 14, v)),
      patina,
      [0.0013],
    )
  for (const u of [0.22, 0.78]) {
    const q = tab(u, 0.5)
    B.bulb(gold, ...thumbPoint(...q), 0.0035, 0.0035, 0.0035, 9)
    while (ids.length / 4 < B.count) thumbSkin(q[1])
  }

  // A doubled weathered leather patch follows the rounded tip.
  function cap(u, v) {
    return [(u - 0.5) * 0.32 + 0.04, 0.705 + v * 0.207 + 0.025 * sin(PI * u), 0.0013 + 0.0009 * sin(v * PI)]
  }
  B.sheet(16, 11, seam, (u, v) => [...thumbPoint(...cap(u, v)), 2.12 + 0.72 * sin(PI * u)])
  for (let j = 0; j <= 11; j++) for (let i = 0; i <= 16; i++) thumbSkin(cap(i / 16, j / 11)[1])
  ridge(
    Array.from({ length: 17 }, (_, i) => cap(i / 16, 0)),
    patina,
    [0.00055, 0.00116, 0.0007],
  )
  for (const u of [0, 1])
    ridge(
      Array.from({ length: 12 }, (_, i) => cap(u, i / 11)),
      crease,
      [0.0004, 0.0011, 0.00017],
    )

  // The four remaining fingers turn up on the far side, from the longer
  // index and middle fingers at the front to the little finger at the wrist.
  const fingers = []
  for (let i = 0; i < 4; i++) {
    const z = -0.162 + i * 0.034,
      h = [0.005, 0.013, 0.004, -0.013][i],
      r = [0.016, 0.017, 0.016, 0.014][i]
    const knuckle = V(0.089, -0.083 + h * 0.47, z + 0.002)
    const curl = V(0.088, -0.047 + h, z)
    const pad = V(0.071, -0.041 + h, z - 0.004)
    const tip = bone(pad),
      middle = bone(curl, tip),
      proximal = bone(knuckle, middle)
    fingers.push({ tip, middle, proximal })
    const path = new T.CatmullRomCurve3([
      V(0.022, -0.143, z + 0.009),
      V(0.07, -0.126, z + 0.005),
      knuckle,
      curl,
      pad,
      V(0.059, -0.049 + h, z - 0.006),
    ])
    const ring = (u, v, radius) => {
      const p = path.getPoint(v),
        d = path.getTangent(v),
        a = tau * u
      return [p.x + radius * d.y * cos(a), p.y - radius * d.x * cos(a), p.z - radius * 0.94 * sin(a)]
    }
    const radius = (v) =>
      r *
      (1 + 0.18 * sin(PI * v) + 0.039 * sin(v * 98 + i) - 0.13 * pow(abs(sin((v - 0.08) * 5 * PI)), 9)) *
      (1 - 0.97 * smooth(v, 0.826, 1))
    B.sheet(15, 32, hide, (u, v) => [...ring(u, v, radius(v)), 0.9 + 0.23 * cos(u * tau)])
    for (let j = 0; j <= 32; j++)
      for (let k = 0; k <= 15; k++) {
        const v = j / 32
        if (v < 0.3) skin(palm, proximal, smooth(v, 0.08, 0.3))
        else if (v < 0.56) skin(proximal, middle, smooth(v, 0.34, 0.55))
        else skin(middle, tip, smooth(v, 0.58, 0.77))
      }
    for (const [t, b] of [
      [0.26, proximal],
      [0.414, proximal],
      [0.542, middle],
      [0.715, tip],
    ]) {
      const points = Array.from({ length: 10 }, (_, j) => ring((j / 9 - 0.5) * 0.44, t, radius(t) * 1.006))
      B.tube(t === 0.542 ? patina : seam, points, [0.00045, 0.0015, 0.0013, 0.00035], 6, 10)
      bind(b)
    }
  }
  // The elbow bends below the frame. Cuffs keep their original spacing along the sleeve.
  const sleeve = (u, v, raise = 0) => {
    const a = u * tau,
      r = (0.052 + 0.03 * min(v, 1) + raise) * (1 - smooth(v, 1.56, 1.6))
    return [
      -0.075 - 0.277 * v + 0.666 * r * sin(a),
      -0.136 - 0.045 * v - 0.59 * max(0, v - 0.88) ** 2 + 0.93 * r * cos(a),
      -0.09 + 0.249 * v + 0.744 * r * sin(a),
    ]
  }
  B.sheet(35, 118, hide, (u, t) => {
    const v = 1.6 * t
    const pleat = sin(76 * v + 1.38 * sin(3 * tau * u + 7 * v))
    const soft = 0.0049 * pleat + 0.0013 * sin(163 * v + cos(21 * u) * 1.9)
    return [...sleeve(u, v, soft), 1.3 + 0.6 * pleat]
  })
  bind(palm, wrist, (i) => smooth((1.6 * Math.floor(i / 36)) / 118, 0.02, 0.35))
  const bands = []
  for (const [i, at] of [0.323, 0.496, 0.676].entries()) {
    const band = bone(V(...sleeve(0, at, -0.052 - 0.03 * at)), wrist)
    bands.push(band)
    const cuff = (u, v) =>
      sleeve(u, at + (v - 0.5) * 0.085 + 0.014 * cos(tau * u + 0.7 * i), 0.008 + 0.0015 * sin(v * PI))
    B.sheet(34, 6, seam, (u, v) => [...cuff(u, v), 1.68 + 0.61 * sin(PI * v)])
    for (const v of [0, 1]) {
      B.tube(
        i === 0 ? brass : iron,
        Array.from({ length: 27 }, (_, j) => cuff(j / 26, v)),
        [0.0026],
        8,
        32,
      )
    }
    for (let j = -9; j < 8; j++) {
      const u = j / 44
      if (j % 4 === 0) B.bulb(brass, ...cuff(u, 0.48), 0.0041, 0.003, 0.0041, 8)
      else B.tube(patina, [cuff(u, 0.41), cuff(u + 0.012, 0.55)], [0.0012], 5, 2)
    }
    if (i === 0) {
      // A skewed bronze buckle over the near edge of the cuff.
      const rim = (u, v) => sleeve(u, at + (v - 0.5) * 0.104 + 0.012 * cos(tau * u), 0.015)
      for (const j of [0, 1]) {
        B.tube(
          brass,
          Array.from({ length: 9 }, (_, k) => rim(-0.086 + k * 0.018, j)),
          [0.0026],
          7,
          10,
        )
        B.tube(brass, [rim(-0.086 + j * 0.144, 0), rim(-0.086 + j * 0.144, 1)], [0.0028], 7, 4)
      }
      B.tube(edge, [rim(-0.086, 0.52), rim(-0.025, 0.5), rim(0.065, 0.41)], [0.0025, 0.0021, 0.0016], 7, 8)
    }
    bind(band)
  }
  const g = B.done()
  g.setAttribute('skinIndex', new T.Uint16BufferAttribute(ids, 4))
  g.setAttribute('skinWeight', new T.Float32BufferAttribute(weights, 4))
  material.color.setRGB(1.34, 1.17, 1.03)
  const glove = new T.SkinnedMesh(g, material)
  glove.name = 'caster-glove'
  for (const b of bones) if (!b.parent) glove.add(b)
  glove.bind(new T.Skeleton(bones))
  glove.frustumCulled = false
  parent.add(glove)
  return (gesture, kick, shift) => {
    const { grip = 0, tension = 0, sway = 0, lift = 0, run = 0, adjust = 0, reload = 0 } = gesture
    const squeeze = 0.73 * grip + 0.34 * tension + 0.19 * run + 0.28 * kick
    // Roll around the thumb pad under load. The pad is only repositioned
    // during a deliberate regrasp or a short settling motion.
    const roll = 0.58 * adjust + 0.42 * reload
    thumbPad.position.copy(thumbPad.rest)
    thumbPad.position.z += 0.013 * adjust - 0.009 * reload
    thumbPad.position.y += 0.006 * adjust + 0.004 * reload
    thumbPad.position.x -= 0.002 * roll
    thumbPad.rotation.set(0.073 * squeeze - 0.148 * adjust, 0.096 * squeeze - 0.165 * roll, 0.034 * shift)
    thumbIP.rotation.set(-0.115 * squeeze + 0.221 * roll, -0.168 * squeeze + 0.106 * roll, -0.048 * lift)
    thumbMCP.rotation.set(0.049 * squeeze - 0.13 * roll, 0.108 * squeeze + 0.07 * adjust, 0.042 * sway)
    for (let i = 0; i < 4; i++) {
      const { tip, middle, proximal } = fingers[i]
      const flex = squeeze * (0.84 + 0.077 * i)
      const loosen = smooth(adjust, 0.025 + 0.12 * (3 - i), 1 - 0.077 * i) * [0.16, 0.42, 0.83, 1][i]
      tip.position.x = tip.rest.x + 0.006 * loosen
      tip.position.y = tip.rest.y + 0.004 * loosen
      tip.rotation.z = -0.124 * flex + 0.215 * loosen
      middle.rotation.z = 0.183 * flex - 0.12 * loosen - 0.04 * shift
      proximal.rotation.z = -0.112 * flex - 0.117 * loosen + 0.058 * shift
      proximal.rotation.x = 0.041 * (i - 1.4) * loosen
    }
    palm.rotation.set(0.028 * lift + 0.046 * kick, -0.038 * sway, 0.026 * squeeze - 0.05 * adjust)
    wrist.rotation.set(
      0.119 * lift + 0.113 * kick - 0.095 * shift,
      -0.136 * sway + 0.072 * adjust,
      -0.074 * squeeze + 0.165 * adjust,
    )
    for (let i = 0; i < bands.length; i++) {
      const b = bands[i]
      b.position.y =
        b.rest.y - wrist.rest.y + 0.0021 * (i + 1) * (shift - kick * 0.32) + 0.0013 * i * adjust
      b.rotation.z = (0.039 * sway - 0.053 * adjust + 0.041 * shift) * (i + 1) * 0.55
    }
  }
}
function shaft(B) {
  const rnd = rng(473)
  // Hand-hewn asymmetrical tip, with seams extended through the grain.
  const n = 21
  const cuts = Array.from({ length: n }, () => rnd() * 0.038)
  B.add(new T.CylinderGeometry(0.029, 0.029, 0.007, 21), 0x98704b, 0, 0.023, 0.195, PI / 2)
  B.hoop(0x70432b, 0, 0.023, 0.198, 0.024, 0.0012, 0, 0, 21)
  B.hoop(0x523320, 0, 0.023, 0.198, 0.016, 0.001, 0, 0, 19)
  B.hoop(0x7b5830, 0, 0.023, 0.181, 0.029, 0.0027, 0, 0, 22)
  B.hoop(0x9d7246, 0, 0.023, 0.171, 0.029, 0.0013, 0, 0, 22)
  B.sheet(n, 4, 0xddc8ae, (u, v, i, j) => {
    const a = tau * u,
      r = [0.00016, 0.027, 0.028, 0.029, 0.029][j] + (j === 0 ? 0 : 0.00088 * sin(a * 5))
    return [
      r * sin(a),
      0.023 + r * cos(a),
      [-0.671, -0.485 + cuts[i % n], -0.321, -0.02, 0.196][j],
      j === 0 ? 1.32 : j === 1 ? 0.93 + 0.33 * cos(a * 7) : 0.92,
    ]
  })
  for (let i = 0; i < 83; i++) {
    const a = tau * rnd(),
      z = -0.429 + rnd() * 0.496,
      r = 0.0285
    const points = [0, 0.039, 0.086 + 0.019 * rnd()].map((d) => [
      r * sin(a + d * 0.131),
      0.023 + r * cos(a + d * 0.131),
      z + d,
    ])
    B.tube(i % 4 === 0 ? 0xe8c296 : 0x63412a, points, [0.0001, 0.00036 + rnd() * 0.00078, 0.0001], 3, 3)
  }
}
// A single packed relief painting in the caster's local space. The slant lets
// marks continue over the carved bands, from the crown down the near side.
// R dried stains, G fresh droplets, B caked silt, A incised and scuffed edges.
function casterResidue() {
  const width = 768,
    height = 1792,
    data = new Uint8Array(width * height * 4)
  const rand = rng(91217),
    scatter = () => rand() + rand() - 1
  // Paint in millimetres, with two texels per millimetre.
  function dab(channel, x, y, radius, length, angle, strength = 1) {
    const u = x * 2 + 465,
      v = y * 2 + 560
    const a = cos(angle),
      b = sin(angle)
    const r = max(0.72, radius * 2),
      l = max(0.72, length * 2)
    const dx = abs(a) * l + abs(b) * r,
      dy = abs(b) * l + abs(a) * r
    const left = max(0, Math.floor(u - dx)),
      right = min(width - 1, Math.ceil(u + dx))
    for (let j = max(0, Math.floor(v - dy)); j <= min(height - 1, v + dy); j++)
      for (let i = left; i <= right; i++) {
        const q = ((i - u) * a + (j - v) * b) / l,
          s = ((j - v) * a - (i - u) * b) / r
        const f = 1 - q * q - s * s
        if (f <= 0) continue
        const k = (j * width + i) * 4 + channel
        data[k] = min(255, data[k] + (255 - data[k]) * strength * min(1, f * 3.4) + 0.5)
      }
  }
  // Patches of clay broken into grains and dragged across the surface.
  function smear(c, x, y, r, len, a) {
    for (let i = 0; i < 142; i++) {
      const along = scatter() * len,
        across = scatter() * r
      const w = 0.21 + r * 0.29 * rand() ** 4
      dab(
        c,
        x + along * cos(a) - across * sin(a),
        y + along * sin(a) + across * cos(a),
        w,
        w * (1 + rand() * 2.3),
        a + scatter() * 0.42,
        0.09 + 0.6 * rand(),
      )
    }
    for (let i = 0; i < 360; i++) {
      const along = scatter() * len * 1.48,
        across = scatter() * r * 1.72
      const w = 0.16 + rand() ** 4 * 1.54
      dab(
        c,
        x + along * cos(a) - across * sin(a),
        y + along * sin(a) + across * cos(a),
        w,
        w * (1 + rand()),
        rand() * PI,
        rand(),
      )
    }
  }
  for (const [x, y, r, l, a] of [
    [-41, -177, 21, 37, 0.22],
    [21, -128, 11, 35, 0.78],
    [91, -193, 17, 27, 1.4],
    [-78, -34, 26, 44, 1.86],
    [-39, 132, 14, 59, 1.39],
    [-8, 242, 16, 38, 0.44],
    [-137, 72, 19, 49, 1.12],
    [-172, -55, 26, 60, 1.6],
    [7, 369, 10, 45, 1.51],
  ])
    smear(2, x, y, r, l, a)
  for (const [x, y, r, l, a] of [
    [15, 468, 16, 54, 1.38],
    [27, 362, 9, 32, 1.73],
    [13, 82, 17, 57, 1.48],
    [-29, -82, 19, 67, -0.92],
    [5, -175, 14, 36, 0.81],
    [59, -176, 12, 27, 0.35],
    [88, -117, 27, 43, 1.36],
    [-103, 102, 18, 48, -0.57],
    [-151, -61, 17, 33, 0.66],
  ])
    smear(0, x, y, r, l, a)
  // A few large, irregular impact stars trailing progressively smaller beads.
  function spray(x, y, r, axis) {
    for (let i = 0; i < 42; i++) {
      const a = axis + (i < 26 ? scatter() * 1.42 : rand() * tau)
      const len = r * (0.65 + rand() ** 3 * 4.6),
        w = r * (0.075 + 0.21 * rand())
      for (let j = 0; j < 8; j++) {
        const s = j / 8,
          d = len * s,
          b = w * (1 - 0.83 * s)
        dab(1, x + d * cos(a), y + d * sin(a), b, b + len * 0.08, a, 0.66)
      }
    }
    for (let i = 0; i < 168; i++) {
      const a = axis + (i < 115 ? scatter() : rand() * tau)
      const d = r * (0.9 + rand() ** 1.6 * 15),
        w = 0.16 + r * rand() ** 5 * 0.28
      dab(1, x + cos(a) * d, y + sin(a) * d, w, w * (1 + rand() ** 3 * 2.7), a, 0.61 + rand() * 0.4)
    }
  }
  spray(24, 228, 6.3, 1.84)
  spray(-8, -96, 8.5, -2.19)
  spray(36, -181, 5.6, 0.27)
  spray(-98, 37, 5.7, -1.26)
  spray(22, 416, 3.9, -1.5)
  for (let i = 0; i < 1350; i++) {
    const w = 0.22 + rand() ** 5 * 1.85
    dab(i % 3, scatter() * 149, rand() * 675 - 242, w, w * (1 + rand() ** 4 * 5), -0.72 + scatter(), rand())
  }
  // Slow runs down one cheek, with darker beads where the run ends.
  for (const [x, y, d, w] of [
    [-8, -95, 39, 1.7],
    [-12, -99, 29, 0.94],
    [32, -181, 27, 1.22],
    [-101, 37, 20, 0.75],
  ]) {
    let u = x,
      v = y
    for (let j = 0; j < d; j++) {
      u -= 0.71 + 0.08 * scatter()
      v -= 0.42 + 0.27 * scatter()
      dab(1, u, v, w * (1 - (j / d) * 0.52), 1.3, 0.52, 0.78)
    }
    dab(1, u, v, w * 1.26, w * 1.79, 0.48)
  }
  // Abrasion comes in bundles. Leave the cuts thin enough to catch a sliver of light.
  for (let i = 0; i < 118; i++) {
    const x = rand() * 267 - 159,
      y = rand() * 588 - 242,
      a = rand() * PI
    for (let j = 0; j < 2 + rand() * 5; j++)
      dab(
        3,
        x + scatter() * 5,
        y + scatter() * 9,
        0.2 + rand() * 0.28,
        3 + rand() ** 2 * 19,
        a + scatter() * 0.11,
        rand() * 0.66 + 0.28,
      )
  }
  const map = new T.DataTexture(data, width, height)
  map.generateMipmaps = true
  map.minFilter = T.LinearMipmapLinearFilter
  map.magFilter = T.LinearFilter
  map.anisotropy = 4
  map.needsUpdate = true
  return map
}
function weatherCaster(material, residue) {
  const finishBase = material.onBeforeCompile
  material.customProgramCacheKey = () => 'reliquary-residue'
  material.onBeforeCompile = (shader) => {
    finishBase(shader)
    shader.uniforms.residue = { value: residue }
    shader.uniforms.grit = { value: surface('iron') }
    shader.vertexShader =
      'varying vec2 stainUV;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
      #include <begin_vertex>
      stainUV=(vec2(dot(position,vec3(.70,.73,0.)),dot(position,vec3(-.27,.43,-.84)))*2000.+vec2(465.,560.))/vec2(768.,1792.);
      `,
      )
    shader.fragmentShader =
      'varying vec2 stainUV; uniform sampler2D residue, grit;\n' +
      shader.fragmentShader
        .replace(
          '#include <metalnessmap_fragment>',
          `
        #include <metalnessmap_fragment>
        vec2 grains=stainUV*vec2(1.5,3.5);
        float dust=texture2D(grit,grains*.56).r;
        float gritFine=texture2D(grit,grains*1.84).r;
        float gritHeight=.61*dust+.39*gritFine;
        vec2 broad=vec2(sin(grains.x*39.+1.7*cos(112.*grains.y)),sin(grains.y*64.+cos(128.*grains.x)));
        vec2 warp=vec2(dust-.64,gritFine-.62)*vec2(.009,.0035)+broad*vec2(.004,.00164);
        float clots=texture2D(grit,grains*.29+vec2(.2,.67)).r;
        vec4 soil=texture2D(residue,stainUV+warp);
        float cut=texture2D(residue,stainUV).a*(litMetal?1.:.47);
        float clay=smoothstep(.07,.85,soil.b*(.9+1.6*(gritHeight-.58)+.67*(clots-.58)));
        float crust=smoothstep(.032,.76,soil.r*(.95+1.34*(dust-.63)));
        float drops=smoothstep(.064,.83,soil.g);
        float cover=max(max(clay,crust),drops);
        float pit=smoothstep(.23,.54,gritHeight);
        vec3 dry=vec3(.107,.021,.009)*(.33+1.1*gritHeight);
        vec3 dirt=mix(vec3(.076,.035,.015),vec3(.284,.193,.116),smoothstep(.44,.86,clots))*(.16+2.1*gritHeight*gritHeight);
        vec3 fresh=vec3(.141,.004,.002)*(.35+.61*soil.g+.47*clots);
        vec3 nick=litMetal?vec3(.43,.37,.29):vec3(.45,.294,.156);
        vec3 base=diffuseColor.rgb*(.67+gritHeight*.67);
        if(litMetal){
          // Cool burnished crests above warm earth and old oxides.
          base+=mix(vec3(.047,.049,.052),vec3(.092,.064,.031),float(gilt))*(.45+rawWear);
          base=mix(base,vec3(.138,.048,.012),.48*(1.-pit));
        }
        base=mix(base,nick,cut*.95);
        base=mix(base,dirt,clay*.9);
        base=mix(base,base*.18+dry*.82,crust);
        diffuseColor.rgb=mix(base,fresh,drops*.97);
        metalnessFactor*=.65*(1.-cover);
        roughnessFactor=mix(min(.94,roughnessFactor+.065),.91,max(crust,clay));
        roughnessFactor=mix(roughnessFactor,.28,drops);
        float buildup=clay*(.16+.68*gritFine+.27*clots)+.13*crust+.48*sqrt(drops)-.27*cut;
      `,
        )
        .replace('float ridge = rawWear', 'float ridge = buildup + rawWear')
        .replace(
          '#include <opaque_fragment>',
          `
        float sheen=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
        float lip=clamp(dFdy(buildup)-.46*dFdx(buildup),-.4,.4);
        outgoingLight*=1.+.78*lip;
        outgoingLight+=vec3(.102,.073,.044)*max(0.,lip)*clay+vec3(.018,.012,.006)*clay*gritFine +
          vec3(.018,.002,.001)*drops + vec3(.088,.067,.054)*drops*sheen+
          vec3(.19,.14,.117)*max(lip,0.)*drops+.026*cut*(1.-cover);
        #include <opaque_fragment>
      `,
        )
  }
}

// Folding half arches of the reliquary. The tips part around the incoming
// wood and settle with the bright chime at the end of the gesture.
function arches(parent, mat) {
  const leaves = []
  for (const [j, [z, r, w]] of [
    [-0.309, 0.044, 0.009],
    [-0.109, 0.046, 0.011],
    [0.124, 0.05, 0.013],
  ].entries()) {
    for (const side of sides) {
      const half = joint('caster-iron', 'arch' + j + ':' + side, mat, parent, side * r, 0.016, z, (B) => {
        const path = []
        for (let i = 0; i <= 11; i++) {
          const a = (i * PI) / 22
          path.push([side * r * (cos(a) - 1), r * sin(a), 0])
        }
        B.tube(iron, path, [w], 8, 16)
        for (const s of sides)
          B.tube(
            patina,
            path.map(([x, y]) => [x, y, s * w * 0.94]),
            [0.0017],
            6,
            13,
          )
        B.bulb(gold, -side * r, r, 0, w * 0.76, w * 1.09, w * 1.06, 10)
      })
      leaves.push({ half, side, j })
    }
  }
  return (u) => {
    for (const { half, side, j } of leaves) {
      const lift = smooth(u, 0.075 + 0.018 * j, 0.276 + 0.01 * j)
      const lower = smooth(u, 0.655 + 0.014 * j, 0.789 + 0.012 * j)
      const settle = 0.052 * sin(41 * (u - 0.8)) * smooth(u, 0.79, 0.825) * (1 - smooth(u, 0.83, 1))
      half.rotation.z = -side * (1.57 * (lift - lower) + settle)
    }
  }
}

// The second hand has its own wrist and four articulated fingers. The wood
// travels with the palm until release. The wrist continues up and out of shot.
function returningHand(parent, leather) {
  const hand = group(parent)
  hand.name = 'returning-hand'
  const hide = 0x403637,
    seam = 0x43393a,
    crease = 0x382d2e
  function part(id, parent, x, y, z, build) {
    return joint('caster-glove', id, leather, parent, x, y, z, build)
  }
  const wrist = part('right', hand, 0, 0, 0, (B) => {
    B.bulb(hide, 0.073, 0.073, 0.002, 0.069, 0.035, 0.078, 22, -0.12, -0.12, -0.11)
    B.bulb(hide, 0.117, 0.058, 0.017, 0.053, 0.044, 0.063, 19, -0.09, 0.06, -0.28)
    const sleeve = (u, v, extra = 0) => {
      const a = u * tau,
        r = 0.049 + 0.036 * v + extra
      return [
        0.106 + 0.36 * v - 0.36 * r * sin(a) + 0.17 * r * cos(a),
        0.062 - 0.075 * v + r * cos(a),
        0.012 + 0.149 * v + 0.93 * r * sin(a),
      ]
    }
    B.sheet(28, 63, hide, (u, v) => {
      const f = sin(71 * v + sin(17 * u + v * 7))
      return [...sleeve(u, v, 0.005 * f), 1.4 + 0.38 * f]
    })
    for (const at of [0.17, 0.32, 0.54]) {
      const cuff = (u, v) => sleeve(u, at + 0.081 * (v - 0.5), 0.009 + 0.0034 * sin(PI * v))
      B.sheet(28, 6, seam, (u, v) => [...cuff(u, v), 1.54 + 0.5 * sin(v * PI)])
      for (const v of [0, 1])
        B.tube(
          at === 0.17 ? brass : iron,
          Array.from({ length: 35 }, (_, i) => cuff(i / 34, v)),
          [0.0017],
          6,
          34,
        )
      for (let j = 0; j < 7; j++) B.bulb(edge, ...cuff(j / 15, 0.49), 0.0034, 0.0034, 0.0034, 7)
    }
    for (let i = 0; i < 4; i++) {
      const z = -0.057 + i * 0.036
      B.tube(
        hide,
        [
          [0.024, 0.069, z],
          [0.059, 0.093, z],
          [0.086, 0.09, z + 0.003],
          [0.144, 0.062, z * 0.5 + 0.013],
        ],
        [0.018, 0.016, 0.014, 0.009],
        11,
        13,
      )
      B.tube(
        seam,
        [
          [0.028, 0.089, z],
          [0.059, 0.11, z],
          [0.094, 0.104, z + 0.007],
          [0.136, 0.095, z * 0.5 + 0.012],
        ],
        [0.0013, 0.0018, 0.0017, 0.0004],
        6,
        12,
      )
    }
    B.bulb(crease, 0.086, 0.052, 0.05, 0.039, 0.039, 0.034, 15)
  })
  const fingers = []
  for (let i = 0; i < 4; i++) {
    const z = -0.055 + 0.035 * i
    const root = part('moving' + i, hand, 0.027, 0.071, z, (B) => {
      B.tube(
        hide,
        [
          [0.026, 0.013, 0],
          [0, 0.004, 0],
          [-0.026, -0.001, 0],
          [-0.052, -0.012, 0],
        ],
        [0.019, 0.021, 0.0175, 0.017],
        12,
        18,
      )
      B.bulb(seam, 0.002, 0.009, 0, 0.022, 0.017, 0.018, 15)
      B.bulb(iron, -0.002, 0.021, 0, 0.018, 0.006, 0.014, 12, 0, 0, 0.16)
      B.bulb(brass, -0.005, 0.027, 0, 0.0036, 0.002, 0.0036, 9)
      for (const d of [-1, 1])
        B.tube(
          seam,
          [
            [0.02, 0.019, d * 0.012],
            [-0.008, 0.02, d * 0.014],
            [-0.035, 0.01, d * 0.012],
            [-0.052, 0.002, d * 0.013],
          ],
          [0.0015],
          7,
          10,
        )
    })
    const pad = part('curled' + i, root, -0.049, -0.011, 0, (B) => {
      B.tube(
        hide,
        [
          [0.011, 0.003, 0],
          [-0.008, -0.003, 0],
          [-0.02, -0.022, 0],
          [-0.021, -0.041, 0],
        ],
        [0.016, 0.017, 0.015, 0.013],
        12,
        16,
      )
      B.bulb(seam, -0.021, -0.041, 0, 0.013, 0.013, 0.013, 11)
      B.tube(
        crease,
        [
          [-0.014, 0.008, 0.012],
          [-0.03, -0.017, 0.012],
          [-0.032, -0.034, 0.008],
          [-0.025, -0.051, 0],
        ],
        [0.0017],
        6,
        12,
      )
      for (const y of [-0.014, -0.021])
        B.tube(
          seam,
          [
            [-0.028, y, 0.012],
            [-0.036, y, 0.002],
            [-0.03, y, -0.012],
          ],
          [0.0017],
          6,
          8,
        )
    })
    fingers.push({ root, pad })
  }
  const thumb = part('opposable', hand, 0.089, 0.055, 0.054, (B) => {
    B.tube(
      hide,
      [
        [0.011, 0.003, -0.009],
        [-0.012, -0.006, 0.009],
        [-0.03, -0.021, 0.014],
        [-0.043, -0.034, 0.013],
      ],
      [0.026, 0.027, 0.022, 0.019],
      13,
      15,
    )
    B.bulb(hide, -0.043, -0.034, 0.013, 0.018, 0.017, 0.018, 13)
    B.tube(
      seam,
      [
        [0.007, -0.009, 0.022],
        [-0.011, -0.015, 0.035],
        [-0.034, -0.028, 0.034],
        [-0.051, -0.039, 0.027],
      ],
      [0.0019],
      6,
      10,
    )
  })
  return (u, carry, visible) => {
    hand.visible = visible && u > 0.135 && u < 0.951
    if (!hand.visible) return
    const free = smooth(u, 0.58, 0.83)
    hand.position.copy(carry.position)
    hand.position.x += 0.69 * free
    hand.position.y += 0.109 * free + 0.076 * sin(PI * free)
    hand.position.z += 0.12 * free
    hand.rotation.copy(carry.rotation)
    wrist.rotation.x = -0.12 * sin(PI * free)
    for (let i = 0; i < 4; i++) {
      const relax = smooth(u, 0.505 + 0.016 * i, 0.74 + 0.021 * i)
      fingers[i].root.rotation.z = -0.48 * relax + 0.038 * (i - 1)
      fingers[i].pad.rotation.z = -0.96 * relax
    }
    thumb.rotation.z = 0.29 * smooth(u, 0.55, 0.72)
  }
}

export function createCaster() {
  const root = group(),
    arm = group(root),
    pivot = group(arm)
  const metal = finish('iron', 0.615, 0.613, 0.0033),
    oak = finish('wood', 0.715, 0.042, 0.0021)
  const leather = finish('wool', 0.546, 0.198, 0.00057)
  const residue = casterResidue()
  for (const material of [metal, oak, leather]) weatherCaster(material, residue)
  function add(key, mat, f) {
    return joint('caster-', key, mat, pivot, 0, 0, 0, f)
  }
  add('oak', oak, furniture)
  add('iron', metal, rail)
  const poseHand = gauntlet(pivot, leather)
  const stake = add('stake', oak, shaft)
  const seal = joint('caster-iron', 'seal', metal, stake, 0, 0.023, 0.199, (B) => {
    B.hoop(patina, 0, 0, 0, 0.0245, 0.0024, 0, 0, 23)
    B.hoop(brass, 0, 0, 0.0006, 0.014, 0.0012, 0, 0, 18)
    B.tube(
      iron,
      [
        [-0.017, -0.014, 0.001],
        [-0.006, -0.003, 0.001],
        [0.003, 0.002, 0.001],
        [0.009, 0.017, 0.001],
      ],
      [0.0012, 0.002, 0.0012, 0.0003],
      5,
      6,
    )
    for (let j = 0; j < 7; j++) {
      const a = (2 * PI * j) / 7
      B.bulb(brass, 0.019 * sin(a), 0.019 * cos(a), 0.001, 0.0016, 0.0016, 0.0016, 6)
    }
  })
  const coal = new T.Mesh(new T.OctahedronGeometry(0.0065), new T.MeshBasicMaterial({ color: 0xff691e }))
  coal.position.z = 0.002
  coal.scale.set(0.63, 1, 0.45)
  seal.add(coal)
  const glint = new T.Mesh(
    new T.OctahedronGeometry(0.0044, 0),
    new T.MeshBasicMaterial({ color: 0xff641e }),
  )
  glint.position.set(0, 0.108, 0.25)
  glint.scale.set(0.78, 1.3, 0.77)
  pivot.add(glint)
  const glintShape = glint.scale.clone()
  const fold = arches(pivot, metal)
  const right = returningHand(pivot, leather)
  function animate(t, speed = 0, recoil = 0, loaded = true, pace = 0, gesture = {}, refill = 0) {
    const elapsed = 1 - recoil
    const kick = smooth(elapsed, 0, 0.139) * (1 - smooth(elapsed, 0.139, 0.62))
    const u = 1 - refill
    const reach = smooth(u, 0.08, 0.43) * (1 - smooth(u, 0.66, 1))
    const settle = sin((u - 0.794) * 36) * smooth(u, 0.766, 0.81) * (1 - smooth(u, 0.81, 1))
    poseHand({ ...gesture, reload: reach }, kick, reach)
    arm.position.set(
      0.302 + 0.004 * kick - 0.059 * reach,
      -0.237 + 0.011 * kick - 0.007 * reach - 0.006 * settle,
      -0.644 + 0.061 * kick - 0.032 * reach,
    )
    arm.rotation.set(
      0.094 + 0.112 * kick - 0.05 * reach - 0.018 * settle,
      0.145 - 0.016 * kick + 0.028 * reach,
      -0.061 * reach,
    )
    pivot.rotation.z = -0.199 * reach + 0.018 * kick + 0.026 * settle
    fold(u)
    const departing = elapsed < 0.03
    const entering = loaded && u >= 0.135
    stake.visible = departing || entering
    if (departing) {
      stake.position.set(0, 0, -0.84 * smooth(elapsed, 0, 0.03))
      stake.rotation.set(0, 0, 0)
    } else {
      const side = 1 - smooth(u, 0.16, 0.54)
      const lift = 1 - smooth(u, 0.46, 0.743)
      const glide = 1 - smooth(u, 0.32, 0.794)
      stake.position.set(
        0.77 * side,
        0.171 * lift - 0.128 * side + 0.012 * settle,
        0.11 * glide + 0.016 * side,
      )
      stake.rotation.set(0.17 * side + 0.058 * glide, -0.25 * side, -0.16 * side)
    }
    right(u, stake, loaded)
    const light = smooth(u, 0.762, 0.813)
    glint.visible = loaded && light > 0
    glint.scale.copy(glintShape).multiplyScalar(light * (1 + 0.39 * settle))
  }
  animate(0)
  return { root, animate, stake }
}
