import { scansReady } from './scans.js'
import { contact, drawContacts } from './embedded.js'
import { ViewMotion } from './viewmotion.js'
import { handLighting } from './handlight.js'
import { updateTurn } from './turn.js'
import { FastTrail } from './fast-trail.js'
import { headPose } from './senses.js'
import { Ruptures } from './rupture.js'
import { Vault } from './vault.js'
import { Remains } from './remains.js'
import { film } from './film.js'
import * as T from 'three'
import { createChapelSteps } from './chapel.js'
import { createEnemy, createCaster, surface, surfacesReady } from './actors.js'
import { clamp, immersion, maskPose, impactView, refillTime } from './world.js'
const { sin, cos, random, PI, min, max, floor } = Math
function lamp(color, power, x, y, z) {
  const light = new T.DirectionalLight(color, power)
  light.position.set(x, y, z)
  return light
}
const brass = new T.MeshStandardMaterial({
  color: 0xfac07b,
  roughness: 0.46,
  emissive: 0x64300d,
  map: surface('wood'),
  bumpMap: surface('wood'),
  bumpScale: 0.018,
})
const stakeTip = new T.ConeGeometry(0.048, 0.23, 9).translate(0, 0.42, 0)
const stakeBody = new T.CylinderGeometry(0.046, 0.035, 0.66, 8)
const metalWrap = new T.CylinderGeometry(0.047, 0.047, 0.078, 8).translate(0, -0.216, 0)
const iron = new T.MeshStandardMaterial({ color: 0x896140, metalness: 0.38, roughness: 0.34 })
const stakeWood = new T.MeshStandardMaterial({
  color: 0xe29f5c,
  roughness: 0.58,
  emissive: 0x260c01,
  map: surface('wood'),
  bumpMap: surface('wood'),
  bumpScale: 0.021,
})
// The foreground, flight and embedded prop share a carved wood mesh. The
// environment uses a separate, simpler silhouette for distant bundles.
function stake(flying, original) {
  const o = new T.Group()
  if (original) {
    const relief = original.clone()
    relief.visible = true
    relief.rotation.set(PI / 2, 0, 0)
    relief.scale.set(1.31, 1.31, 1)
    relief.position.set(0, -0.136, -0.023 * 1.31)
    o.add(relief)
  } else {
    o.add(new T.Mesh(stakeBody, stakeWood), new T.Mesh(stakeTip, brass), new T.Mesh(metalWrap, iron))
  }
  if (flying) {
    const thread = new T.Mesh(
      new T.CylinderGeometry(0.021, 0.001, 1.41, 6),
      new T.MeshBasicMaterial({
        color: 0xffca83,
        transparent: true,
        blending: T.AdditiveBlending,
        depthWrite: false,
        opacity: 0.33,
      }),
    )
    thread.position.y = -0.99
    o.add(thread)
  }
  return o
}
// A reflected slit in the floodwater, visible before the owner of the mask.
// Project across the floor even with planar reflections disabled on mobile.
function omen(scene) {
  const uniforms = { clock: { value: 0 }, strength: { value: 0 } }
  const mesh = new T.Mesh(
    new T.PlaneGeometry(1, 1).rotateX(-PI / 2),
    new T.ShaderMaterial({
      uniforms,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      vertexShader: `varying vec2 p;void main(){
      p=uv*2.-1.;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
      fragmentShader: `varying vec2 p;
      uniform float clock,strength;
      void main(){
        float z=p.y;
        float wind=sin(z*15.3+1.6*clock+sin(4.6*p.x));
        float n=.68*sin(58.*z+2.4*clock+3.*wind)+.73*sin(z*161.-3.*clock+5.*p.x);
        float q=abs(p.x+.068*n+.057*sin(z*77.+2.*wind-clock*2.3));
        float slit=exp(-18.*q)*(1.-smoothstep(.08,.67,abs(z)))*(.42+.69*n);
        float f=exp(-4.6*length(vec2(q,z)))*(.5+.36*n)+max(0.,slit);
        gl_FragColor=vec4(1.1,.076,.009,clamp(f*strength,.0,1.));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    }),
  )
  mesh.renderOrder = 2
  scene.add(mesh)
  return { mesh, uniforms }
}
function haloMap() {
  const c = document.createElement('canvas')
  c.width = c.height = 96
  const ctx = c.getContext('2d'),
    g = ctx.createRadialGradient(48, 48, 0, 48, 48, 48)
  g.addColorStop(0, '#fff')
  g.addColorStop(0.11, '#ffffff9a')
  g.addColorStop(0.35, '#ffffff30')
  g.addColorStop(1, '#ffffff00')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 96, 96)
  return new T.CanvasTexture(c)
}
function stash(halo) {
  const g = new T.Group()
  const bundle = []
  for (const d of [0, -1, 1]) {
    const s = stake(false)
    const tilt = d === 1 ? -0.58 : d === -1 ? 0.38 : 0.11
    s.rotation.set(0.09 + d * 0.27, d, tilt)
    s.position.set(d * 0.138, 0.211 - d * d * 0.104, 0.052 + d * 0.073)
    s.traverse((part) => {
      if (part.material) part.layers.enable(2)
    })
    g.add(s)
    bundle.push(s)
  }
  const flare = new T.Sprite(
    new T.SpriteMaterial({
      map: halo,
      blending: T.AdditiveBlending,
      transparent: true,
      color: 0xff952d,
      depthWrite: false,
    }),
  )
  flare.scale.set(1.27, 1.31, 1)
  flare.position.y = 0.29
  g.add(flare)
  const circle = new T.Mesh(
    new T.PlaneGeometry(1.86, 1.86),
    new T.MeshBasicMaterial({
      blending: T.AdditiveBlending,
      map: halo,
      color: 0xff7d18,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
      side: T.DoubleSide,
    }),
  )
  circle.position.y = 0.029
  circle.rotation.x = -PI / 2
  g.add(circle)
  const glints = new T.BufferGeometry()
  glints.setAttribute(
    'position',
    new T.Float32BufferAttribute(
      Array.from({ length: 15 }, (_, i) => [0.13 * sin(13 * i), i / 15, 0.12 * cos(9 * i)]).flat(),
      3,
    ),
  )
  const age = { value: 0 }
  const motes = new T.Points(
    glints,
    new T.ShaderMaterial({
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      uniforms: { age },
      vertexShader: `
    uniform float age;
    varying float light;
    void main(){
      float f=fract(position.y+.47*age);
      vec3 p=position;
      p.xz=p.xz*(1.+.74*f)+vec2(.044*sin(position.y*15.+age*3.),0.);
      p.y=.05+f*.94;
      light=sin(f*3.14159)*(.63+.37*sin(age*9.+position.y*48.));
      vec4 eye=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*eye;
      gl_PointSize=clamp(15.*light/-eye.z,1.,5.);
    }`,
      fragmentShader: `
    varying float light;
    void main(){
      float d=length(gl_PointCoord-.5);
      gl_FragColor=vec4(2.23,.9,.27,light*(1.-smoothstep(.14,.5,d)));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
    }),
  )
  g.add(motes)
  return { root: g, flare, circle, bundle, age }
}
class Bursts {
  constructor(scene) {
    const wing = new T.BufferGeometry(),
      verts = []
    // Scalloped fore- and hindwings. Flap each pair around the thorax.
    const profile = [
      [0.035, -0.33],
      [0.36, -0.64],
      [0.87, -0.77],
      [1.08, -0.65],
      [0.92, -0.23],
      [0.81, -0.09],
      [0.87, 0.03],
      [0.69, 0.2],
      [0.72, 0.34],
      [0.52, 0.48],
      [0.46, 0.7],
      [0.3, 0.53],
      [0.07, 0.28],
    ]
    for (const side of [-1, 1]) {
      for (let k = 0; k < profile.length; k++) {
        const [x, y] = profile[k],
          [a, b] = profile[(k + 1) % profile.length]
        verts.push(0, 0, 0, side * x, x * 0.23, y, side * a, a * 0.23, b)
      }
      verts.push(
        0,
        0,
        -0.35,
        0.083 * side,
        0.03,
        -0.15,
        0,
        0,
        0.55,
        0,
        0,
        -0.27,
        0.15 * side,
        0,
        -0.55,
        0.07 * side,
        0,
        -0.19,
      )
    }
    wing.setAttribute('position', new T.Float32BufferAttribute(verts, 3))
    this.fx = [
      new T.IcosahedronGeometry(0.59, 1),
      wing,
      new T.OctahedronGeometry(0.42, 0),
      new T.OctahedronGeometry(0.56),
    ].map((geo, i) => {
      const mat =
        i === 0 || i === 2
          ? new T.MeshPhongMaterial({
              shininess: i === 2 ? 24 : 86,
              specular: i === 2 ? 0xa39978 : 0x997579,
              flatShading: true,
            })
          : new T.MeshBasicMaterial({ side: T.DoubleSide })
      if (i === 1) {
        const flutter = (this.flutter = { value: 0 })
        mat.onBeforeCompile = (shader) => {
          shader.uniforms.flutter = flutter
          shader.vertexShader =
            'uniform float flutter;\n' +
            shader.vertexShader.replace(
              '#include <begin_vertex>',
              '#include <begin_vertex>\nfloat cycle=flutter*29.+float(gl_InstanceID)*13.;transformed.y+=.89*abs(position.x)*sin(cycle);transformed.x*=.68+.28*cos(cycle);',
            )
        }
      }
      const m = new T.InstancedMesh(geo, mat, 640)
      m.frustumCulled = false
      m.count = 0
      scene.add(m)
      return m
    })
    this.cursor = 0
    this.elements = []
    this.holder = new T.Object3D()
  }
  add(o, y, n, type, impulse = null) {
    for (let j = 0; j < n; j++) {
      const moth = type === 1
      const u = random() * 2 * PI,
        v = random() * (moth ? 1.6 : type === 3 ? 2.2 : 4.6)
      this.elements[this.cursor++ % 640] = {
        x: o.x,
        y: y + (moth ? random() * 0.67 : 0),
        z: o.z,
        dx: v * sin(u) + (impulse ? impulse.vx * random() * 5 : 0),
        dy: moth ? 1 + random() * 2 : type === 3 ? 0.52 + random() * 1.68 : random() * 3.94,
        dz: v * cos(u) + (impulse ? impulse.vz * random() * 5 : 0),
        rot: u,
        age: 0,
        ttl: moth ? 1 + random() * 1.35 : 0.28 + random() * 0.61,
        size: (moth ? 0.089 : type === 3 ? 0.024 : type === 0 ? 0.028 : 0.048) * (0.32 + random()),
        type,
        color: new T.Color(
          type === 3
            ? random() > 0.65
              ? 0xbcdaeb
              : 0x63767c
            : type === 1
              ? 0x09080b
              : type === 0
                ? random() < 0.78
                  ? 0x620309
                  : 0xa10c08
                : random() > 0.47
                  ? 0xa2856d
                  : 0xe9742b,
        ),
      }
    }
  }
  draw(t, dt) {
    this.flutter.value = t
    for (const a of this.fx) a.count = 0
    const h = this.holder
    for (const p of this.elements) {
      if ((p.age += dt) >= p.ttl) continue
      const moth = p.type === 1,
        v = p.age / p.ttl,
        s = p.size * (1 - v * v)
      if (!moth) p.dy -= 10 * dt
      p.x += dt * p.dx
      p.y += dt * p.dy
      p.z += dt * p.dz
      if (p.y < 0) {
        p.age = p.ttl
        continue
      }
      h.position.set(p.x + (moth ? 0.21 * sin(p.rot + t * 8) : 0), p.y, p.z)
      h.rotation.set(
        moth ? 0.85 + 0.52 * sin(p.rot + t * 1.51) : t * 11 + p.rot,
        p.rot + t * 1.5,
        p.rot + t * (moth ? 1.32 : 7),
      )
      h.scale.set(s, p.type === 0 ? s * 0.69 : s, moth ? s : p.type === 0 ? s * 2.23 : s * 2.74)
      h.updateMatrix()
      const mesh = this.fx[p.type],
        i = mesh.count++
      mesh.setMatrixAt(i, h.matrix)
      mesh.setColorAt(i, p.color)
    }
    for (const m of this.fx)
      if (m.count) {
        m.instanceMatrix.needsUpdate = true
        m.instanceColor.needsUpdate = true
      }
  }
}
const Y = new T.Vector3(0, 1, 0),
  dir = new T.Vector3()
function yieldToBrowser() {
  // A normal task also allows image, worker and DOMContentLoaded events to
  // run. Prioritized continuations can starve them until setup has finished.
  return globalThis.scheduler?.postTask?.(() => {}) ?? new Promise((resolve) => setTimeout(resolve, 0))
}
export class Engine {
  constructor(canvas) {
    const renderer = (this.renderer = new T.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    }))
    renderer.outputColorSpace = T.SRGBColorSpace
    renderer.toneMapping = T.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.12
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = T.PCFShadowMap
    renderer.autoClear = false
    this.cam = new T.PerspectiveCamera(67, 1, 0.036, 75)
    this.handCam = new T.PerspectiveCamera(62, 1, 0.01, 5)
    this.scene = new T.Scene()
    this.hand = new T.Scene()
  }
  // The menu keeps receiving input between chunks of CPU work. Nothing
  // can enter the arena until the texture worker and the warmup are done.
  async prepare(world, settings) {
    let end = performance.now() + 8
    for (const _ of this.assemble()) {
      if (performance.now() < end) continue
      await yieldToBrowser()
      end = performance.now() + 8
    }
    const [scans] = await Promise.all([scansReady(), surfacesReady])
    const { renderer } = this
    // Compile for the same HDR target used by the actual game. Overlap
    // shader preparation with four independent full-resolution uploads.
    this.resize(settings.quality)
    const width = innerWidth,
      height = innerHeight,
      ratio = devicePixelRatio
    let programs
    if (this.enhance && renderer.extensions.has('KHR_parallel_shader_compile')) {
      this.film.begin()
      programs = Promise.all([
        renderer.compileAsync(this.scene, this.cam),
        renderer.compileAsync(this.hand, this.handCam),
      ])
      renderer.setRenderTarget(null)
    }
    for (const texture of scans) {
      await yieldToBrowser()
      renderer.initTexture(texture)
    }
    await programs
    await yieldToBrowser()
    if (
      settings.quality !== this.lastQuality ||
      innerWidth !== width ||
      innerHeight !== height ||
      devicePixelRatio !== ratio
    )
      this.resize(settings.quality)
    this.warmup(world, settings)
    // Replace the stress scene with the actual opening pose under the title.
    this.render(world, 0, settings)
  }
  *assemble() {
    const renderer = this.renderer
    this.chapel = yield* createChapelSteps(this.scene, renderer)
    yield
    this.film = film(renderer, this.cam)
    this.fastTrail = new FastTrail()
    this.caster = createCaster()
    yield
    const warm = lamp(0xffc897, 1.36, -3, 2, 2)
    this.hand.add(
      this.caster.root,
      new T.HemisphereLight(0xb9dbff, 0xac8765, 0.85),
      warm,
      lamp(0x93bfee, 1.8, 1, 1, -3),
    )
    this.flash = new T.PointLight(0xffba68, 0, 6, 1.5)
    this.shoulder = new T.Vector3(0.226, -0.197, -0.246)
    this.omen = omen(this.scene)
    this.crack = new T.PointLight(0xff5215, 0, 3.4, 1.95)
    this.scene.add(this.flash, this.crack)
    this.handLight = handLighting(this.hand, this.scene)
    this.remains = new Remains(this.scene)
    yield
    this.ruptures = new Ruptures(this.scene)
    this.vault = new Vault(this.scene, this.chapel.maps)
    this.burst = new Bursts(this.scene)
    this.halo = haloMap()
    this.pools = { monk: [], warden: [], crawler: [], drop: [], pin: [], shot: [] }
    yield
    for (const type of ['monk', 'warden', 'crawler']) {
      this.newActor(type)
      yield
    }
    this.lastQuality = ''
    this.scale = 1
    this.total = 0
    this.frames = 0
    this.reset()
  }
  reset() {
    this.chapel.reset?.()
    this.omen.mesh.visible = false
    this.crack.intensity = 0
    this.tollTime = 8
    this.impactFlash = 0
    this.arms = new ViewMotion()
    this.prevYaw = this.prevPitch = null
    this.vision = { blur: 0, fear: 0, x: 0, y: 0, turnX: 0, turnY: 0, vx: 0, vy: 0 }
    this.lastLook = null
    this.renderer.domElement.style.filter = ''
    this.remains.reset()
    this.ruptures.reset()
    this.vault.reset()
    this.quake = 0
    this.quakeAge = 10
    this.burst.elements = []
    this.burst.cursor = 0
    this.reload = 0
    this.kick = 0
    this.shake = 0
    this.sway = 0
    this.dashFov = 0
    if (this.assigned) for (const model of this.assigned.values()) model.root.visible = false
    this.assigned = new Map()
    this.alarm = 0
    this.flashTime = 0
    this.age = 0
  }
  warmup(world, settings) {
    // Draw every combat material once under the opaque title before play. In
    // particular, instanced vertex colours change the particle shader variant.
    const enemies = ['monk', 'crawler', 'warden', 'monk'].map((type, i) => ({
      type,
      phase: i,
      x: (i - 1.5) * 1.8,
      z: 3,
      dir: 0,
      spawn: 1,
      motion: 0,
      hurt: 0,
      attack: 0,
      dead: 0,
      height: 2,
      ghost: false,
      pins:
        i === 0
          ? [{ local: new T.Vector3(0, 1.5, 0.91), heading: new T.Vector3(0, 0, -1), mask: true, time: 0 }]
          : null,
    }))
    const at = { x: 0, z: 5 }
    for (let type = 0; type < 4; type++) this.burst.add(at, 0.8, 1, type)
    this.remains.stain(at)
    this.ruptures.smash(at.x, at.z)
    this.ruptures.draw(0.34, 0.34)
    this.render(
      {
        p: world.p,
        collapse: { ...at, age: 1.39 },
        t: 0,
        phase: 'quiet',
        tension: 0,
        enemies,
        shots: [{ ...at, y: 1.5, vx: 0, vy: 0, vz: -1, ox: 1, oz: 0, dist: 5 }],
        drops: [{ ...at, age: 0.5, count: 3 }],
      },
      0.01,
      settings,
    )
    this.reset()
  }
  newActor(type) {
    const actor =
      type === 'drop'
        ? stash(this.halo)
        : type === 'shot'
          ? { root: stake(true, this.caster.stake) }
          : type === 'pin'
            ? { root: stake(false, this.caster.stake) }
            : createEnemy(type)
    if (actor.height)
      actor.root.traverse((obj) => {
        if (obj.material && !obj.material.transparent) obj.layers.enable(2)
      })
    this.scene.add(actor.root)
    actor.root.visible = false
    this.pools[type].push(actor)
    return actor
  }
  resize(quality = this.lastQuality || 'auto') {
    const aspect = innerWidth / innerHeight
    this.cam.aspect = aspect
    this.handCam.aspect = aspect
    this.handCam.fov = clamp(62 + (1.33 - aspect) * 27, 62, 85)
    this.handCam.updateProjectionMatrix()
    if (quality !== this.lastQuality) {
      this.scale = 1
      this.total = 0
      this.frames = 0
    }
    const budget = quality === 'low' ? 930000 : quality === 'high' ? 3650000 : 2048000
    const density = min(devicePixelRatio, Math.sqrt(budget / (innerWidth * innerHeight))) * this.scale
    this.renderer.setSize(floor(innerWidth * density), floor(innerHeight * density), false)
    this.enhance = quality !== 'low' && this.scale > 0.68 && !!this.film
    if (this.enhance) {
      this.film.resize()
      // Reserve a slice of the depth range for the foreground. The hand and
      // the nave share the same HDR exposure, focus and light falloff.
      const m = this.handCam.projectionMatrix
      m.elements[10] = 0.35 * m.elements[10] + 0.65
      m.elements[14] *= 0.35
      this.handCam.projectionMatrixInverse.copy(m).invert()
    }
    this.chapel.reflections = quality !== 'low' && this.scale > 0.62
    this.lastQuality = quality
  }
  adaptive(realDt) {
    if (this.lastQuality !== 'auto' || this.age < 1 || realDt > 0.8) return
    this.total += realDt
    this.frames++
    if (this.total > 2.2) {
      const fps = this.frames / this.total
      // A resolution change reallocates the scene and depth buffers. Avoid
      // oscillating across quality thresholds on every measurement window.
      this.fastWindows = fps > 58 ? (this.fastWindows || 0) + 1 : 0
      const s = clamp(this.scale * (fps < 44 ? 0.86 : this.fastWindows >= 3 ? 1.1 : 1), 0.57, 1)
      if (s !== this.scale) this.fastWindows = 0
      if (this.scale !== s) {
        this.scale = s
        this.resize()
      }
      this.total = 0
      this.frames = 0
    }
  }
  event(type, data, player) {
    if (type === 'spawn' || type === 'crash') {
      const { x, z } = data
      const dist = Math.hypot(x - player.x, z - player.z)
      this.remains.soil(x, z)
      if (type === 'crash') {
        this.vault.strike(data)
        this.ruptures.smash(x, z)
        this.chapel.ripple(x, z)
        this.burst.add(data, 0.07, 48, 3)
        this.quake = clamp(3.8 / (dist || 1), 0.06, 1.1)
        this.quakeAge = 0
      } else {
        this.ruptures.open(data)
        const strength =
          clamp(3.25 / (dist || 1), 0.035, 0.72) * (data.ambush ? 0.16 : data.lead ? 0.81 : 0.55)
        if (strength > this.quake * Math.exp(-7.6 * max(0, this.quakeAge))) {
          this.quake = strength
          this.quakeAge = data.lead && !data.interrupted ? -0.24 : -0.085
        }
      }
    }
    if (['ripple', 'step', 'spawn', 'shed', 'water', 'mask'].includes(type))
      this.chapel.ripple(data.x, data.z)
    if (type === 'scuff') {
      const pan = 0.17 * player.badLeg
      const x = player.x + cos(player.yaw) * pan,
        z = player.z - sin(player.yaw) * pan
      this.chapel.ripple(x, z)
      this.burst.add({ x, z }, 0.026, 5, 3)
    }
    if (type === 'ripple') this.burst.add(data, 0.04, data.attack ? 13 : 5, 3)
    if (type === 'spawn' || type === 'shed') this.burst.add(data, 0.1, 21, 3)
    if (type === 'mask') this.burst.add(data, 0.05, 18, 3)
    if (type === 'fight') {
      this.tollTime = 0
      this.chapel.toll()
      this.shake = 0.36
    }
    if (type === 'refill') this.reload = 1
    if (type === 'shoot') {
      this.reload = 0
      this.kick = 1
      this.shake = 0.18
      this.flashTime = 0.095
    }
    if (type === 'hurt') {
      this.shake = 1
      this.remains.hurt(player.side, player.force)
    }
    if (type === 'impact') {
      const { target: e, at } = data
      this.remains.hit(e, at, data.crit)
      this.burst.add(at, at.y, e.dead ? (data.crit ? 78 : 64) : 38, 0, at)
      if (data.crit) this.burst.add(at, at.y, 15, 2)
      this.impactFlash = data.crit ? 0.16 : 0.082
      this.shake = max(this.shake, data.crit ? 0.24 : 0.14)
      this.crack.position.set(at.x - at.vx * 0.38, at.y, at.z - at.vz * 0.38)
      if (e.dead) {
        this.burst.add(e, e.height * 0.34, 24, 1)
        this.remains.stain(e)
      }
      e.pins ??= []
      e.pins.push(contact(e, at, data.crit, this.age))
    }
    if (type === 'miss') {
      this.burst.add(data, data.y, 7, 2)
      if (data.y < 0.15) this.chapel.ripple(data.x, data.z)
    }
    if (type === 'shed') {
      this.burst.add(data, 0.1, 16, 1)
      this.burst.add(data, 0.1, 4, 2)
    }
  }
  focus(p, head, dt, settings) {
    const v = this.vision,
      yaw = this.cam.rotation.y,
      pitch = this.cam.rotation.x
    const prev = this.lastLook ?? { yaw, pitch },
      rate = 1 / max(1 / 220, dt)
    // Derive exposure from angular speed, independent of the display rate.
    const ease = 1 - Math.exp(-dt * 27)
    v.x += (clamp((prev.yaw - yaw) * rate * 0.52, -1, 1) - v.x) * ease
    v.y += (clamp((pitch - prev.pitch) * rate * 0.55 + 0.13 * head.shock, -1, 1) - v.y) * ease
    this.lastLook = { yaw, pitch }
    const turn = clamp(Math.hypot(v.x, v.y), 0, 1)
    const blur = clamp(
      head.blur +
        turn * (0.135 + 0.066 * p.run) +
        0.25 * clamp(this.dashFov / 5.4, 0, 1) +
        0.135 * this.quake * Math.exp(-max(0, this.quakeAge) * 6) * Number(this.quakeAge >= 0),
      0,
      1,
    )
    v.blur = settings.blur === false ? 0 : blur
    v.fear = clamp(p.fear + 0.26 * head.blink, 0, 1)
    // In low quality mode the game renders straight to the canvas. Avoid an
    // extra render target. Only soften the image for visible surges.
    const canvas = this.renderer.domElement
    const soft = this.enhance ? 0 : Math.round(Math.pow(v.blur, 1.5) * min(3, innerHeight * 0.0049) * 8) / 8
    const filter = soft > 0 ? 'blur(' + soft + 'px)' : ''
    if (canvas.style.filter !== filter) canvas.style.filter = filter
  }
  render(world, dt, settings) {
    const p = world.p,
      t = world.t
    this.age += dt
    this.tollTime += dt
    this.impactFlash = max(0, this.impactFlash - dt)
    this.crack.intensity = 174 * this.impactFlash ** 1.68
    updateTurn(
      this.vision,
      ((this.prevYaw ?? p.yaw) - p.yaw) * cos(0.62 * p.pitch),
      p.pitch - (this.prevPitch ?? p.pitch),
      dt,
      settings.blur !== false,
    )
    this.prevYaw = p.yaw
    this.prevPitch = p.pitch
    this.kick = max(0, this.kick - dt / refillTime)
    this.reload = max(0, this.reload - dt / refillTime)
    this.shake = max(0, this.shake - dt * 3.3)
    this.flashTime = max(0, this.flashTime - dt)
    this.alarm += ((world.phase === 'fight' ? 1 : 0) - this.alarm) * min(1, dt * 3.55)
    const shake = settings.shaking ? this.shake : 0
    this.quakeAge += dt
    const q = max(0, this.quakeAge)
    const rumble = settings.shaking
      ? this.quake * Math.exp(-7.6 * q) * (sin(q * 45) + 0.39 * sin(q * 71))
      : 0
    const impact = headPose(p, impactView(p))
    const run = settings.shaking ? p.run * (1 - 0.55 * p.limp) : 0
    this.cam.position.set(
      p.x + cos(p.yaw) * impact.lean,
      1.67 + p.y + impact.drop + 0.087 * rumble + (settings.shaking ? 0.005 * sin(t * 2) : 0),
      p.z - sin(p.yaw) * impact.lean,
    )
    const life = 1 - this.kick
    const recoil = settings.shaking ? this.kick ** 4 * (1 - Math.exp(-life * 31)) : 0
    const tremor = settings.shaking ? Math.exp(-this.tollTime * 4) * sin(20 * this.tollTime) : 0
    this.sway += (shake - this.sway) * (1 - Math.exp(-dt * 24))
    const weight = settings.shaking ? this.sway : 0
    this.cam.rotation.set(
      clamp(p.pitch + impact.pitch, -1.54, 1.54) +
        0.041 * rumble +
        0.012 * weight * sin(36 * t) +
        0.023 * recoil +
        0.008 * tremor,
      p.yaw + impact.yaw - 0.023 * rumble + 0.009 * weight * sin(29 * t + 0.25),
      impact.roll + 0.033 * rumble + 0.011 * weight * cos(24 * t) - 0.006 * recoil + 0.003 * tremor,
      'YXZ',
    )
    this.dashFov += ((p.dash > 0 ? 5.4 : 0) - this.dashFov) * (1 - Math.exp(-dt * (p.dash > 0 ? 21 : 10)))
    this.cam.fov =
      64 +
      this.dashFov +
      4.25 * run +
      3.5 * impact.jerk -
      (settings.shaking ? 1.95 * impact.blink : 0) +
      clamp((1.25 - this.cam.aspect) * 24, 0, 16)
    this.focus(p, impact, dt, settings)
    this.cam.updateProjectionMatrix()
    this.chapel.update(t, dt, this.alarm)
    const pools = this.pools,
      active = { drop: 0, pin: 0, shot: 0 }
    for (const [e, model] of this.assigned) {
      if (world.enemies.includes(e)) continue
      model.root.visible = false
      this.assigned.delete(e)
    }
    const get = (key) => {
      const obj = pools[key][active[key]++] || this.newActor(key)
      obj.root.visible = true
      return obj
    }
    this.omen.mesh.visible = false
    for (const e of world.enemies) {
      if (!e.ghost && e.spawn <= 0) continue
      let model = this.assigned.get(e)
      if (!model) {
        model = pools[e.type].find((m) => !m.root.visible) || this.newActor(e.type)
        this.assigned.set(e, model)
        model.root.visible = true
      }
      if (model.ghost !== e.ghost) {
        model.ghost = e.ghost
        model.root.traverse((obj) => {
          if (!obj.material) return
          if (e.ghost) obj.layers.disable(0)
          else obj.layers.enable(0)
        })
      }
      model.root.position.set(e.x, e.ghost ? 0 : -immersion(e), e.z)
      if (e.lead && t > 2.14 && !e.dead && world.phase === 'quiet') {
        const { mesh, uniforms } = this.omen
        const x = e.x + sin(e.dir) * 0.6,
          z = e.z + cos(e.dir) * 0.6
        const f = (p.y + 1.67) / (p.y + 1.67 + max(0.13, e.ghost ? 1.32 : maskPose(e).y))
        const k = clamp((t - 2.14) * 2.9, 0, 1)
        mesh.position.set(p.x + (x - p.x) * f, 0.008, p.z + (z - p.z) * f)
        mesh.rotation.y = Math.atan2(x - p.x, z - p.z)
        mesh.scale.set(0.72, 1, 1.67)
        mesh.visible = true
        uniforms.clock.value = t
        uniforms.strength.value = k * (e.ghost ? clamp((3.55 - t) * 3.7, 0, 1) * 0.84 : 0.27 * e.spawn)
      }
      model.root.rotation.y = e.dir
      model.animate(t + e.phase, e.motion, e.attack, e.hurt, min(1, e.dead / 2.18), e)
      drawContacts(model, e, this.age, get)
    }
    for (const d of world.drops) {
      const obj = get('drop')
      obj.root.position.set(d.x, 0, d.z)
      obj.root.rotation.y = 0.135 * sin(t * 2 + d.age)
      obj.age.value = d.age
      for (let i = 0; i < obj.bundle.length; i++) obj.bundle[i].visible = i < d.count
      obj.flare.material.opacity = 0.45 + 0.1 * sin(4 * t)
      obj.circle.scale.setScalar(1 + 0.1 * sin(4 * t))
      obj.root.scale.setScalar(clamp(0.06 + d.age * 5, 0.06, 1) * clamp((35 - d.age) * 3, 0, 1))
    }
    for (const a of world.shots) {
      // Only one copy during the hand-off between the two camera layers.
      if (this.kick > 0.97 && a.dist < 1.6) continue
      const shot = get('shot').root,
        u = 0.158 * max(0, 1 - a.dist / 6)
      shot.position.set(a.x + a.ox * u, a.y - u, a.z + a.oz * u)
      shot.quaternion.setFromUnitVectors(Y, dir.set(a.vx, a.vy, a.vz))
    }
    for (const type in active)
      for (let i = active[type]; i < pools[type].length; i++) pools[type][i].root.visible = false
    this.vault.draw(world.collapse, t, dt)
    this.ruptures.draw(t, dt)
    this.remains.draw(dt)
    this.burst.draw(t, dt)
    this.flash.position.set(p.x - sin(p.yaw) * 1.1, p.y + 1.45, p.z - cos(p.yaw) * 1.1)
    this.flash.intensity = 1220 * this.flashTime ** 2
    this.handLight(p, t, dt, this.alarm, this.flashTime, this.impactFlash)
    const pose = this.arms.update(world, dt, impact, this.kick, this.alarm, settings.shaking)
    this.caster.animate(t, p.groundedSpeed, this.kick, p.ammo > 0, p.pace, pose.gesture, this.reload)
    const root = this.caster.root
    // Rotate around the shoulder, leaving the near and far silhouettes free
    // to travel by different amounts on screen.
    root.rotation.set(pose.pitch, pose.yaw, pose.roll, 'YXZ')
    root.position.copy(this.shoulder).applyQuaternion(root.quaternion).negate().add(this.shoulder)
    root.position.x += pose.x - max(0, 1.37 - this.cam.aspect) * 0.095
    root.position.y += pose.y - 0.017 * rumble
    root.position.z += pose.z
    if (this.enhance) this.film.begin()
    this.renderer.clear()
    this.renderer.render(this.scene, this.cam)
    if (!this.enhance) {
      this.fastTrail.draw(this.renderer, this.vision)
      this.renderer.clearDepth()
    }
    this.renderer.render(this.hand, this.handCam)
    if (this.enhance)
      this.film.draw(t, this.alarm, this.tollTime, world.phase === 'quiet' ? world.tension : 0, this.vision)
  }
}
