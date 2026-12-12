import * as T from 'three'
import { pillars } from './world.js'
const { sin, cos, min, max, abs, hypot, random, PI } = Math
const clamp = (v) => min(1, max(0, v))
const ease = (x) => ((x = clamp(x)), x * x * (3 - 2 * x))

// Paint a thickness field first. The broken meniscus, translucent wash and
// pinpoint reflections all come from the same silhouette, including the mist.
function ink(kind, seed) {
  const rand = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
  const n = 512,
    c = document.createElement('canvas')
  c.width = c.height = n
  const ctx = c.getContext('2d', { willReadFrequently: true }),
    glass = kind === 'glass',
    wall = kind === 'wall'
  function dab(x, y, r, h, a, d) {
    ctx.globalAlpha = clamp(d)
    ctx.beginPath()
    ctx.ellipse(x, y, r, h, a, 0, PI * 2)
    ctx.fill()
  }
  const cx = glass ? 184 : 256,
    cy = wall ? 180 : 256
  // Laminar streaks, clot islands, then jets and satellite drops.
  for (let i = 0; i < (glass ? 47 : 111); i++) {
    const a = rand() * PI * 2,
      dist = rand() ** 1.7 * (glass ? 106 : 90)
    let x = cx + dist * cos(a),
      y = cy + dist * sin(a) * 0.8
    let size = (0.13 + rand() ** 2) * (glass ? 30 : 45)
    for (let j = 0; j < 19; j++) {
      dab(
        x,
        y,
        size,
        size * (glass ? 0.29 : 0.63),
        glass ? -0.42 + rand() * 0.23 : a,
        0.066 + rand() * 0.14,
      )
      x += (rand() - 0.53) * size * 0.7
      y += (rand() - 0.5) * size * 0.62
      size *= 0.88 + rand() * 0.18
    }
  }
  for (let i = 0; i < 650; i++) {
    const a = rand() * PI * 2,
      r = 34 + 198 * rand() ** 1.21,
      s = 0.67 + rand() ** 4 * 5.8
    let x = cx + r * cos(a),
      y = cy + r * sin(a) * (wall ? 0.7 : 1)
    const stretch = 1 + rand() ** 6 * min(5, (239 - r) / s)
    dab(x, y, s * stretch, s * 0.73, a, 0.28 + 0.7 * rand())
    if (i % 9 === 0) {
      for (let j = 0; j < 24; j++) {
        x -= cos(a) * r * 0.027 + (rand() - 0.5) * 2
        y -= sin(a) * r * 0.025 + (rand() - 0.5) * 2
        dab(x, y, r * 0.02, s * (0.06 + rand() * 0.28), a, rand() * 0.48)
      }
    }
  }
  if (wall)
    for (let i = 0; i < 36; i++) {
      let x = cx + (rand() - 0.5) * 211,
        y = cy + (rand() - 0.35) * 90
      const len = (493 - y) * (0.12 + rand() ** 2 * 0.88),
        width = 0.48 + rand() ** 2 * 2
      for (let j = 0; j < len; j += 1.4) {
        dab(x, y, width * (0.6 + rand() * 0.55), 2.3, 0, 0.44)
        x += (rand() - 0.5) * 0.98
        y += 1.4
      }
      dab(x, y, width * 1.5, width * 2.7, 0, 0.92)
    }
  const image = ctx.getImageData(0, 0, n, n),
    data = image.data
  const field = new Uint8Array(n * n)
  for (let i = 0; i < field.length; i++) field[i] = data[i * 4 + 3]
  for (let y = 3; y < n - 3; y++)
    for (let x = 3; x < n - 3; x++) {
      const i = y * n + x,
        k = i * 4,
        d = field[i] / 255
      if (!d) continue
      const edge = ease(min(x, y, n - x, n - y) / 17)
      const glint = max(0, (field[i + n + 1] - field[i - n - 1]) / 255) ** 2
      const grain = 0.9 + rand() * 0.15 + 0.04 * sin(x * 0.11 + sin(y * 0.09) * 3)
      data[k] = (glass ? 178 - 130 * d : 225 - 114 * d) * grain + glint * 114
      data[k + 1] = glass ? 4 + glint * 77 : grain * (136 - 65 * d) + glint * 116
      data[k + 2] = glass ? 7 + glint * 62 : grain * (116 - 45 * d) + glint * 115
      data[k + 3] = 255 * edge * d ** 0.8 * (glass ? 0.94 : 0.99)
    }
  ctx.clearRect(0, 0, n, n)
  ctx.putImageData(image, 0, 0, 3, 3, n - 6, n - 6)
  return c
}

// Only new marks upload transforms. The shader handles diffusion and drying
// without traversing or reallocating the accumulated traces every frame.
class Layer {
  constructor(scene, clock, wall, capacity) {
    this.capacity = capacity
    const map = new T.CanvasTexture(ink(wall ? 'wall' : 'pool', wall ? 45627 : 8711))
    map.anisotropy = 4
    const g = new T.PlaneGeometry(1, 1, wall ? 24 : 1, 1)
    this.props = new T.InstancedBufferAttribute(new Float32Array(capacity * 4), 4)
    g.setAttribute('mark', this.props)
    const m = new T.ShaderMaterial({
      uniforms: { clock, map: { value: map } },
      transparent: true,
      depthWrite: false,
      vertexShader: `
      attribute vec4 mark;
      uniform float clock;
      varying vec2 st;
      varying vec3 paint;
      varying vec2 shape;
      varying float density;
      void main(){
        st=uv;
        float age=max(0.,clock-mark.x);
        vec3 p=position;
        float curve=mark.y;
        shape=vec2(fract(instanceMatrix[3].x*12.753 + instanceMatrix[3].z*18.5+mark.x*3.238),exp(-age*1.73));
        if(curve<0.){
          float spread=1.-exp(-age*3.);
          p.xy*=vec2(.48+.52*spread,.38+.62*spread)+.18*(1.-exp(-age*.19));
        } else if(curve>0.){
          float a=p.x*2.6;
          p.x=sin(a)*curve;
          p.z=(cos(a)-1.)*curve;
        }
        vec4 w=instanceMatrix*vec4(p,1.);
        float wet=exp(-age*.049);
        float fog=exp(-.0007*dot(w.xyz-cameraPosition,w.xyz-cameraPosition));
        density=mark.z*fog*(1.-smoothstep(148.,238.,age))*(.65+.35*wet);
        paint=vec3(mark.w,curve,wet);
        gl_Position=projectionMatrix*viewMatrix*w;
        if(age>238.)gl_Position=vec4(2.,2.,2.,1.);
      }`,
      fragmentShader: `
      uniform sampler2D map;
      uniform float clock;
      varying vec2 st;
      varying vec3 paint;
      varying vec2 shape;
      varying float density;
      void main(){
        vec2 q=st;
        if(paint.y>=0.){
          if(shape.x<.5)q.x=1.-q.x;
          // The upper splash sticks at once. Only the runs stretch with gravity.
          q.y-=max(0.,.54-q.y)*shape.y*1.67;
          if(q.y<=0.) discard;
          q.x+=sin(q.y*14.+shape.x*22.)*.009 + (q.y-.5)*(shape.x-.5)*.19;
        }
        if(paint.y<0.) q+=.008*sin(q.yx*32.+clock*vec2(1.9,1.3))+.004*sin(q*78.-clock);
        vec4 tex=texture2D(map,q);
        if(tex.a<.018) discard;
        vec3 tint=mix(vec3(.194,.013,.011),vec3(.069,.043,.028),paint.x);
        vec3 color=tex.rgb*tex.rgb*tint*(.55+.56*paint.z);
        color+=paint.z*max(0.,tex.g-.54)*vec3(.16,.13,.11);
        gl_FragColor=vec4(color,density*tex.a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    })
    this.mesh = new T.InstancedMesh(g, m, capacity)
    this.mesh.count = 0
    this.mesh.frustumCulled = false
    this.mesh.renderOrder = 1
    this.hold = new T.Object3D()
    scene.add(this.mesh)
    this.index = 0
  }
  add(t, x, y, z, w, h, a, curve, opacity, mud = 0) {
    const i = this.index++ % this.capacity,
      o = this.hold
    o.position.set(x, y, z)
    o.rotation.set(curve < 0 ? -PI / 2 : 0, curve < 0 ? 0 : a, curve < 0 ? a : 0)
    o.scale.set(w, h, 1)
    o.updateMatrix()
    this.mesh.setMatrixAt(i, o.matrix)
    this.props.setXYZW(i, t, curve, opacity, mud)
    this.props.needsUpdate = this.mesh.instanceMatrix.needsUpdate = true
    this.mesh.count = min(this.index, this.capacity)
  }
  reset() {
    this.index = this.mesh.count = 0
  }
}

// Prepaint a thick bead with a translucent lower rim and a reflected light.
function bead() {
  const c = document.createElement('canvas')
  c.width = 48
  c.height = 88
  const g = c.getContext('2d')
  g.beginPath()
  g.moveTo(21, 1)
  g.bezierCurveTo(20, 33, 3, 33, 4, 55)
  g.bezierCurveTo(4, 93, 46, 89, 43, 56)
  g.bezierCurveTo(43, 34, 29, 39, 27, 1)
  g.closePath()
  const wash = g.createRadialGradient(25, 70, 1, 22, 56, 30)
  wash.addColorStop(0, '#c6210ee1')
  wash.addColorStop(0.49, '#710605f3')
  wash.addColorStop(0.71, '#360104fc')
  wash.addColorStop(1, '#30000280')
  g.fillStyle = wash
  g.fill()
  g.clip()
  const glint = g.createRadialGradient(10, 40, 0, 11, 42, 14)
  glint.addColorStop(0, '#ffc098aa')
  glint.addColorStop(0.37, '#ff9a7050')
  glint.addColorStop(1, '#ffab6c00')
  g.fillStyle = glint
  g.fillRect(0, 18, 42, 54)
  return c
}

// Two narrow transparent strips leave the sight picture and crosshair untouched.
class Glass {
  constructor() {
    const blood = document.getElementById('blood')
    this.bead = bead()
    this.brush = [ink('glass', 4187), ink('glass', 944)]
    this.sides = [-1, 1].map((sign) => {
      const c = document.createElement('canvas')
      c.width = 376
      c.height = 960
      c.style.cssText =
        'position:fixed;inset:0 auto auto 0;width:min(23vw,39vh);height:100%;pointer-events:none;display:none'
      if (sign === 1) {
        c.style.left = 'auto'
        c.style.right = '0'
        c.style.transform = 'scaleX(-1)'
      }
      c.setAttribute('aria-hidden', 'true')
      blood?.after(c)
      return { ctx: c.getContext('2d'), strokes: [] }
    })
  }
  reset() {
    for (const { ctx, strokes } of this.sides) {
      strokes.length = 0
      ctx.clearRect(0, 0, 376, 960)
      ctx.canvas.style.display = 'none'
    }
  }
  hit(side, force) {
    for (let i = 0; i < 2; i++) {
      const strength = force * (1 + side * (i === 0 ? -1 : 1)) * 0.66
      if (strength < 0.14) continue
      const { strokes } = this.sides[i],
        y = 85 + random() * 640
      const drops = Array.from({ length: 19 }, (_, j) => {
        const x = 7 + random() ** 1.6 * 249
        return {
          x,
          y: y + (random() - 0.5) * 277 - x * 0.23,
          r: 1.8 + random() ** 3 * 10,
          len: j % 3 ? 8 + random() * 38 : 92 + random() * 162,
          delay: random() * 0.45,
        }
      })
      strokes.push({
        t: 0,
        y,
        strength,
        drops,
        brush: this.brush[+(random() > 0.5)],
        life: 2.2 + strength + random() * 0.9,
        angle: (random() - 0.55) * 1.6,
      })
      if (strokes.length > 3) strokes.shift()
    }
  }
  draw(dt) {
    for (const { ctx, strokes } of this.sides) {
      if (!strokes.length) continue
      ctx.canvas.style.display = 'block'
      ctx.clearRect(0, 0, 376, 960)
      for (let j = strokes.length - 1; j >= 0; j--) {
        const s = strokes[j],
          t = (s.t += dt)
        if (t >= s.life) {
          strokes.splice(j, 1)
          continue
        }
        const alpha =
          ease(t / 0.075) * ease((s.life - t) / (s.life * 0.78)) * min(0.99, 0.42 + s.strength * 0.52)
        const size = (370 + min(1.5, s.strength) * 156) * (0.76 + 0.24 * ease(t / 0.16))
        ctx.save()
        ctx.globalAlpha = alpha
        ctx.translate(32, s.y + 14 * t)
        ctx.rotate(s.angle)
        ctx.drawImage(s.brush, -size * 0.34, -size * 0.5, size, size)
        ctx.restore()
        ctx.save()
        ctx.lineCap = 'round'
        for (const d of s.drops) {
          const f = max(0, t - d.delay)
          const dist = d.len * (1 - Math.exp(-f * f * 0.68))
          const x = d.x + sin(dist * 0.077 + d.x) * 1.6,
            y = d.y + dist + 4 * t,
            r = d.r * (1 - (0.29 * dist) / d.len)
          ctx.globalAlpha = alpha * 0.6
          ctx.strokeStyle = '#520207'
          ctx.lineWidth = r * 0.56
          ctx.beginPath()
          ctx.moveTo(d.x, d.y)
          ctx.bezierCurveTo(d.x - 4, d.y + dist * 0.41, x + 3, y - dist * 0.29, x, y)
          ctx.stroke()
          ctx.globalAlpha = alpha
          ctx.drawImage(this.bead, x - 1.23 * r, y - 2.92 * r, r * 2.46, r * 4.5)
        }
        ctx.restore()
      }
      if (!strokes.length) ctx.canvas.style.display = 'none'
    }
  }
}

export class Remains {
  constructor(scene) {
    this.clock = { value: 0 }
    this.water = new Layer(scene, this.clock, false, 184)
    this.walls = new Layer(scene, this.clock, true, 72)
    this.glass = new Glass()
  }
  reset() {
    this.clock.value = 0
    this.water.reset()
    this.walls.reset()
    this.glass.reset()
  }
  hurt(side = 0, force = 1) {
    this.glass.hit(side, force)
  }
  soil(x, z) {
    for (let i = 0; i < 3; i++) {
      const a = random() * PI * 2,
        r = 0.43 * i
      this.water.add(
        this.clock.value,
        x + r * cos(a),
        0.012,
        z + r * sin(a),
        2.9 - i * 0.57,
        2.3 - i * 0.78,
        a,
        -1,
        0.84,
        0.91 + random() * 0.09,
      )
    }
  }
  stain(e) {
    const size = e.type === 'warden' ? 1.24 : e.type === 'crawler' ? 0.78 : 1
    for (let i = 0; i < 4; i++) {
      const a = random() * PI * 2,
        r = 0.36 * i * size,
        w = (i ? 1.3 + random() : 3.22) * size
      this.water.add(
        this.clock.value,
        e.x + r * cos(a),
        0.014,
        e.z + r * sin(a),
        w,
        w * (0.46 + random() * 0.44),
        a,
        -1,
        i ? 0.71 : 0.98,
        random() * 0.17,
      )
    }
  }
  hit(e, at, crit) {
    const power = crit ? 1.42 : e.dead ? 1.2 : 0.92
    const speed = max(0.001, hypot(at.vx, at.vz)),
      vx = at.vx / speed,
      vz = at.vz / speed
    const x = e.x,
      z = e.z
    for (let i = 0; i < 2; i++) {
      const d = (0.26 + random() * 0.41 + i * 0.63) * power
      this.water.add(
        this.clock.value,
        x + d * vx,
        0.013,
        z + d * vz,
        (2.3 - i * 0.5) * power,
        (1.25 - i * 0.64) * power,
        Math.atan2(-vz, vx) + (random() - 0.5) * 0.6,
        -1,
        0.88,
      )
    }
    // Intersect the outgoing spray with masonry or a fluted column.
    let range = 4.85 * power,
      angle = 0,
      radius = 0,
      X,
      Z
    for (const axis of [0, 1]) {
      const v = axis ? vz : vx
      if (abs(v) < 0.01) continue
      const s = Math.sign(v)
      const t = ((axis ? 15 : 11) * s - (axis ? z : x)) / v
      if (t <= 0 || t > range) continue
      range = t
      X = x + vx * t
      Z = z + vz * t
      angle = axis ? (s > 0 ? PI : 0) : (-s * PI) / 2
      if (axis) {
        const door = s > 0 && abs(X) < 2.72
        Z -= s * (door ? 0.45 : abs(abs(X) - 8) < 1.5 ? 0.2 : 0.016)
      } else {
        const door = abs(Z + 4) < 1.56 || abs(Z - 11.5) < 1.56
        X -= s * (door ? 0.42 : 0.016)
      }
    }
    for (const p of pillars) {
      if (p.h < 2) continue
      const dx = p.x - x,
        dz = p.z - z,
        d = dx * vx + dz * vz,
        b = dx * vz - dz * vx
      if (d < 0 || abs(b) > 0.74) continue
      const t = d - Math.sqrt(0.74 ** 2 - b * b)
      if (t < 0 || t > range) continue
      range = t
      radius = 0.776
      angle = Math.atan2(vx * t - dx, vz * t - dz)
      X = p.x + sin(angle) * radius
      Z = p.z + cos(angle) * radius
    }
    if (X === undefined) return
    const h = max(0.6, at.y + range * ((at.vy || 0) / speed - 0.08) + (random() - 0.5) * 0.32)
    this.walls.add(
      this.clock.value,
      X,
      h - 0.39,
      Z,
      radius ? 1 : (1.68 + 0.9 * random()) * power,
      (2.15 + 0.61 * random()) * power,
      angle,
      radius,
      0.95,
    )
  }
  draw(dt) {
    this.clock.value += dt
    this.glass.draw(dt)
  }
}
