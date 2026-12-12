import * as T from 'three'

const TAU = Math.PI * 2,
  limit = 12
const sat = (x) => Math.max(0, Math.min(1, x))
function random(seed) {
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
}
// Shared seamless multiscale noise. Fine grain for freshly exposed stone, low frequencies for dust.
function grit() {
  const rnd = random(477),
    n = 256,
    data = new Uint8Array(n * n * 4)
  const table = Float32Array.from({ length: n * n }, rnd)
  function at(x, y) {
    return table[(x & 255) + (y & 255) * 256]
  }
  function sample(x, y) {
    let i = x | 0,
      j = y | 0,
      a = x - i,
      b = y - j
    return (
      (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) +
      (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b
    )
  }
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      let v = 0
      for (let i = 4, w = 0.36; i <= 256; i *= 2, w *= 0.689) v += sample((x * i) / n, (y * i) / n) * w
      let p = (x + y * n) * 4
      data[p] =
        data[p + 1] =
        data[p + 2] =
          Math.max(0, Math.min(255, 119 + (v - 0.5) * 440 + (rnd() - 0.5) * 77))
      data[p + 3] = 255
    }
  const tex = new T.DataTexture(data, n, n)
  tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.magFilter = T.LinearFilter
  tex.minFilter = T.LinearMipmapLinearFilter
  tex.generateMipmaps = true
  tex.needsUpdate = true
  return tex
}
function cracks() {
  const el = document.createElement('canvas')
  el.width = el.height = 768
  const c = el.getContext('2d'),
    rnd = random(89)
  c.fillStyle = 'black'
  c.fillRect(0, 0, 768, 768)
  c.translate(384, 384)
  function fissure(x, y, a, r, w, branch) {
    let n = Math.ceil(r / 10)
    for (let i = 0; i < n; i++) {
      let b = a + (rnd() - 0.5) * 1.65,
        dx = 12 * Math.cos(b),
        dy = 12 * Math.sin(b)
      c.beginPath()
      c.moveTo(x, y)
      c.lineTo(x + dx, y + dy)
      c.lineCap = 'round'
      c.strokeStyle = '#fff'
      c.lineWidth = 0.6 + w * (1 - i / n) * (0.45 + rnd())
      c.stroke()
      if (branch && rnd() < 0.14)
        fissure(x, y, b + (rnd() > 0.5 ? 1 : -1) * 0.92, 25 + 70 * rnd(), w * 0.4, false)
      x += dx
      y += dy
    }
  }
  for (let i = 0; i < 17; i++)
    fissure(0, 0, (i * TAU) / 17 + rnd() * 0.17, 160 + rnd() * 170, 3 + 11 * rnd(), true)
  const tex = new T.CanvasTexture(el)
  tex.anisotropy = 4
  return tex
}
function veil(noise, ground) {
  return new T.ShaderMaterial({
    depthWrite: false,
    transparent: true,
    uniforms: { grain: { value: noise }, cuts: { value: ground ? cracks() : null } },
    vertexShader: `
 varying vec2 st;
 varying vec3 data;
 void main(){
 st=uv;data=instanceColor;
 #ifdef FLOOR
 vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);
 #else
 vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
 p.xy+=(instanceMatrix*vec4(position,0.)).xy;
 #endif
 gl_Position=projectionMatrix*p;
 }`,
    defines: ground ? { FLOOR: 1 } : {},
    fragmentShader: `
 varying vec2 st;
 varying vec3 data;
 uniform sampler2D grain,cuts;
 void main(){
 vec2 q=st*2.-1.;
 float r=length(q);
 #ifdef FLOOR
 float t=data.x,fade=data.y;
 float n=texture2D(grain,st*1.8).r;
 float g=texture2D(grain,st*6.).r;
 float d=r+.19*(n-.5)+.07*(g-.5);
 float edge=.14+data.z*.27;
 float hole=1.-smoothstep(edge-.025,edge+.008,d);
 float split=texture2D(cuts,st).r;
 float mask=1.-smoothstep(.85,1.,r);
 float ring=r+.057*(g-.5)-.12-t*.91;
 float wave=exp(-abs(ring)*85.)+.55*exp(-abs(ring+.086)*120.);
 float foam=wave*(.1+.98*g)*max(0.,1.-t);
 float alpha=max(hole,split)+.55*(1.-smoothstep(edge,edge+.23,d));
 float rim=smoothstep(edge-.02,edge,d)*(1.-smoothstep(edge,edge+.027,d));
 vec3 color=vec3(.002,.001,.001)+rim*g*g*vec3(.17,.112,.081)+vec3(.32,.44,.46)*foam;
 gl_FragColor=vec4(color,clamp(alpha+foam,0.,1.)*fade*mask*(1.-smoothstep(t*6.,t*6.+.12,r)));
 #else
 float f=data.x;
 vec2 u=st*.71+data.z;
 float a=texture2D(grain,u+vec2(0.,f*.23)).r;
 float b=texture2D(grain,u*2.45+vec2(f*.22,a*.31)).r;
 float n=.62*a+.38*b;
 float body=smoothstep(.18,.82,n+.36-.82*r*r)*(1.-smoothstep(.68,1.,r));
 vec3 color=mix(vec3(.022,.012,.007),vec3(.245,.201,.165),(.22+.78*st.y)*n);
 gl_FragColor=vec4(color,body*data.y);
 #endif
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`,
  })
}
function slabs() {
  const g = new T.CylinderGeometry(1, 0.91, 1, 7, 1, false),
    p = g.attributes.position
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i),
      z = p.getZ(i),
      f = 0.9 + 0.24 * Math.sin(19 * x + 3 * z)
    p.setXYZ(i, f * x, p.getY(i) + 0.06 * Math.sin(7 * x + z), f * z)
  }
  const out = g.toNonIndexed()
  out.computeVertexNormals()
  g.dispose()
  return out
}
export class Ruptures {
  constructor(scene) {
    const noise = grit()
    this.parts = []
    this.obj = new T.Object3D()
    this.color = new T.Color()
    function group(geometry, material, n, order = 0) {
      const mesh = new T.InstancedMesh(geometry, material, n * limit)
      mesh.count = 0
      mesh.frustumCulled = false
      mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
      mesh.instanceColor = new T.InstancedBufferAttribute(new Float32Array(n * limit * 3), 3).setUsage(
        T.DynamicDrawUsage,
      )
      mesh.renderOrder = order
      scene.add(mesh)
      return mesh
    }
    const rock = new T.MeshPhongMaterial({
      map: noise,
      emissive: 0x110e0a,
      bumpMap: noise,
      bumpScale: 0.038,
      specular: 0x393634,
      shininess: 14,
    })
    this.groups = [
      group(new T.PlaneGeometry(), veil(noise, true), 1, 3),
      group(slabs(), rock, 10),
      group(new T.DodecahedronGeometry(1), rock, 40),
      group(new T.IcosahedronGeometry(1), new T.MeshBasicMaterial(), 74),
      group(new T.PlaneGeometry(), veil(noise, false), 18, 5),
    ]
    this.reset()
  }
  reset() {
    this.parts.length = 0
    this.seed = 2407
    for (const m of this.groups) m.count = 0
  }
  open(e) {
    this.start(
      e.x,
      e.z,
      e.lead && !e.interrupted
        ? 1.87
        : e.ambush && !e.interrupted
          ? 1.4
          : e.type === 'warden'
            ? 1 / 0.94
            : e.type === 'crawler'
              ? 0.625
              : 1 / 1.24,
      e.lead && !e.interrupted ? 0.24 : 0.085,
      false,
      e.type === 'crawler' ? 0.78 : e.type === 'warden' ? 1.2 : 1,
    )
  }
  smash(x, z) {
    this.start(x, z, 0.7, 0, true, 1.26)
  }
  start(x, z, duration, delay, impact, s) {
    const rnd = random(this.seed),
      rotation = rnd() * TAU
    this.seed = (this.seed + 0x9e3779b9) >>> 0
    const list = []
    if (this.parts.length === limit) this.parts.shift()
    this.parts.push({ x, z, duration, delay, impact, s, list, age: 0, rotation })
    for (let k = 1; k <= 4; k++) {
      const count = [0, 10, 40, 74, 18][k]
      for (let i = 0; i < count; i++) {
        let angle = (i * TAU) / count + rotation + 0.29 * rnd(),
          kind = rnd(),
          size = 0.02,
          speed = 1,
          vy = 3,
          start = rnd() * 0.085,
          life = 0
        let radius = 0.22 + rnd() * 0.59
        if (k === 1) {
          radius = 0.38 + rnd() * 0.31
          size = (0.105 + rnd() * 0.239) * (impact ? 0.66 : 1)
          speed = 0.51 + rnd() * 1.19
          vy = 2.45 + rnd() * 2.17
        } else if (k === 2) {
          size = 0.026 + kind ** 3 * 0.118
          speed = 0.6 + rnd() * 2.4
          vy = 2.1 + rnd() * 3.5
        } else if (k === 3) {
          size = 0.006 + rnd() * 0.015
          speed = 1.1 + rnd() * 2.5
          vy = 1.4 + rnd() * 3.82
          if (i >= 45) {
            let parent = list[i % 10]
            start = parent.start + parent.vy / 7.5
            radius = parent.radius + (parent.speed * parent.vy) / 7.5
            angle = parent.angle + rnd() * 0.22
            speed *= 0.48
            vy *= 0.58
          }
        } else {
          size = 0.67 + rnd() * 0.77
          speed = 0.21 + rnd() * 0.76
          vy = 0.18 + rnd() * 0.5
          life = 1.35 + rnd() * 1.64
          start = i < 11 ? start : rnd() * duration * 0.68
        }
        list.push({
          k,
          angle,
          c: Math.cos(angle),
          d: Math.sin(angle),
          size,
          kind,
          vy,
          speed,
          start,
          life,
          radius,
          spin: (rnd() - 0.5) * 17,
          tilt: rnd() - 0.5,
        })
      }
    }
  }
  put(k, x, y, z, w, h, l, a, b, c, r, g, blue) {
    const m = this.groups[k],
      o = this.obj
    o.position.set(x, y, z)
    o.rotation.set(a, b, c)
    o.scale.set(w, h, l)
    o.updateMatrix()
    m.setMatrixAt(m.count, o.matrix)
    m.setColorAt(m.count++, this.color.setRGB(r, g, blue))
  }
  draw(t, dt) {
    for (const m of this.groups) m.count = 0
    for (let j = this.parts.length - 1; j >= 0; j--) {
      const f = this.parts[j],
        { x, z, s, rotation, impact, duration } = f
      f.age += dt
      const age = f.age - f.delay,
        fade = sat((7 - age) / 2)
      if (!fade) {
        this.parts.splice(j, 1)
        continue
      }
      const width = 4.28 * s
      this.put(
        0,
        x,
        0.012,
        z,
        width,
        width,
        1,
        -Math.PI / 2,
        0,
        rotation,
        Math.max(0, age) + Math.min(f.age, 0.12) * 0.68,
        fade,
        impact ? 0 : sat((duration + 2.85 - age) / 2),
      )
      if (age < 0) continue
      for (let i = 0; i < f.list.length; i++) {
        const p = f.list[i],
          { k, c, d, speed, angle, spin, tilt, vy } = p
        const u = age - p.start
        if (u < 0) continue
        let w = p.size * s
        if (k === 4) {
          if (u >= p.life) continue
          const progress = u / p.life,
            r = s * (p.radius + (speed * u) / (1 + u * 0.61)),
            size = w * (0.85 + progress * 1.08)
          this.put(
            k,
            x + c * r,
            0.115 + vy * u * 0.59,
            z + d * r,
            size,
            size * 0.85,
            1,
            0,
            0,
            angle + spin * u * 0.06,
            progress,
            sat(u * 8) * (1 - progress) ** 1.37 * 0.71,
            p.kind,
          )
          continue
        }
        const flight = vy / 7.5
        if (k === 3 && u >= flight) continue
        const air = Math.min(flight, u),
          after = Math.max(0, u - flight)
        const bounce = Math.max(0, after * (vy * 0.23 - 7.5 * after))
        const r = s * (p.radius + speed * (air + 0.035 * (1 - Math.exp(-after * 7))))
        const px = x + c * r,
          pz = z + d * r
        const y = air * (vy - 7.5 * air) + bounce
        if (k === 3) {
          const b = 0.22 + p.kind * 0.87
          this.put(
            k,
            px,
            y + 0.018,
            pz,
            w * 0.53,
            w * (1.35 + 0.44 * Math.abs(vy - 15 * u)),
            w * 0.55,
            0,
            0,
            -Math.atan2(c * speed, vy - 15 * u),
            b * 0.72,
            b * 0.88,
            b,
          )
        } else {
          const h = w * (k === 1 ? 0.61 : 0.77)
          const b = 0.076 + 0.216 * p.kind
          const phase = air / flight
          const turn = Math.sin(phase * Math.PI) * (k === 1 ? 1.16 : 2.45)
          const lift = k === 1 ? 0.06 : 0.022
          const level = y + 0.23 * h - lift * sat(1 - u * 12) - (1 - fade) * w * 1.52
          this.put(
            k,
            px,
            level,
            pz,
            w,
            h,
            w * (0.72 + tilt * 0.35),
            tilt * 0.71 + turn * c,
            angle + spin * air,
            tilt * 0.69 + turn * d,
            b,
            b * (k === 1 ? 0.85 : 0.57),
            b * (k === 1 ? 0.69 : 0.35),
          )
        }
      }
    }
    for (const m of this.groups)
      if (m.count)
        for (const a of [m.instanceMatrix, m.instanceColor]) {
          a.clearUpdateRanges()
          a.addUpdateRange(0, m.count * a.itemSize)
          a.needsUpdate = true
        }
  }
}
