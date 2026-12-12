import * as T from 'three'
import { clamp, warningTime } from './world.js'

// Stone dust precedes the blocks. The growing shadow stays where the roof
// fractured even when the player turns or runs away.
const { sin, cos, min, max, pow } = Math
export class Vault {
  constructor(scene, maps) {
    this.proxy = new T.Object3D()
    const color = new T.Color()
    let seed = 43867
    const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
    const shape = new T.DodecahedronGeometry(1, 1)
    const a = shape.attributes.position
    for (let j = 0; j < a.count; j++) {
      const x = a.getX(j),
        y = a.getY(j),
        z = a.getZ(j)
      const k = 0.91 + 0.08 * sin(x * 13 + y * 7 + z * 16) + 0.055 * sin(9 * x + 12 * y + 3 * z)
      a.setXYZ(j, clamp(x * k, -0.68, 0.62), clamp(y * k, -0.54, 0.42), clamp(z * k, -0.64, 0.62))
    }
    shape.computeVertexNormals()
    const stone = new T.MeshPhongMaterial({
      map: maps.worn,
      bumpMap: maps.rubble,
      bumpScale: 0.09,
      emissiveMap: maps.worn,
      emissive: 0x46454b,
      shininess: 18,
      specular: 0x3d4247,
    })
    this.blocks = new T.InstancedMesh(shape, stone, 102)
    this.blocks.frustumCulled = false
    this.blocks.instanceMatrix.setUsage(T.DynamicDrawUsage)
    this.blocks.layers.enable(2)
    this.fragments = Array.from({ length: 102 }, (_, j) => {
      const chunk = j < 9,
        theta = random() * 6.283,
        r = (chunk ? 0.22 : 0.46) + random() * (chunk ? 0.71 : 1.17)
      const size = j === 0 ? 0.92 : chunk ? 0.25 + random() * 0.5 : 0.009 + random() ** 2 * 0.061
      const h = 0.42 + random() * 0.72
      const shade = (chunk ? 0.42 : 0.7) + random() * 0.42
      this.blocks.setColorAt(j, color.setRGB(shade, shade * 0.92, shade * 0.82))
      return {
        x: cos(theta) * r,
        z: sin(theta) * r,
        spin: random() * 8 - 4,
        width: size,
        length: size * (0.65 + random() * 0.63),
        h: h * size,
        angle: theta,
        start: chunk ? (j === 0 ? 0.19 : 0.081 + random() * 0.253) : random() * 1.18,
        flight: chunk ? 1.46 : 0.95,
        chunk,
        top: chunk ? 10.7 : 4.8 + random() * 1.6,
      }
    })
    this.shade = new T.Mesh(
      new T.PlaneGeometry(5, 5).rotateX(-Math.PI * 0.5),
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { noise: { value: maps.water }, age: { value: 0 } },
        vertexShader: `
          varying vec2 q;
          void main(){ q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
        fragmentShader: `
          varying vec2 q; uniform sampler2D noise; uniform float age;
          void main(){
            vec2 n=texture2D(noise,q*.36).rg-.5;
            float d=length(q+n*.108);
            float depth=1.-smoothstep(.14,.93,d);
            float opacity=smoothstep(0.,.2,age)*(.38+.57*age);
            vec3 c=vec3(.0015,.0006,.0004);
            gl_FragColor=vec4(c,opacity*depth);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`,
      }),
    )
    this.shade.renderOrder = 4
    this.dust = new T.InstancedMesh(
      new T.PlaneGeometry(),
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { noise: { value: maps.water }, clock: { value: 0 } },
        vertexShader: `varying vec2 q; varying float opacity;
        void main(){
          q=uv;opacity=instanceColor.r;
          vec4 eye=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
          eye.xy+=(instanceMatrix*vec4(position,0.)).xy;
          gl_Position=projectionMatrix*eye;
        }`,
        fragmentShader: `uniform sampler2D noise; uniform float clock; varying vec2 q; varying float opacity;
        void main(){
          vec2 p=q-.5;float r=length(p);
          vec3 n=texture2D(noise,p*.36+vec2(0.,clock*.043)).rgb;
          float alpha=(1.-smoothstep(.05,.5,r))*opacity*smoothstep(.18,.78,n.x*.52+n.z*.48);
          gl_FragColor=vec4(.28,.243,.20,alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
      }),
      35,
    )
    this.dust.frustumCulled = false
    this.dust.renderOrder = 5
    this.tint = color
    scene.add(this.blocks, this.shade, this.dust)
    this.reset()
  }
  reset() {
    this.landed = null
    this.blocks.count = this.dust.count = 0
    this.shade.visible = false
  }
  strike(f) {
    this.landed = { ...f, age: warningTime }
  }
  draw(f, t, delta) {
    if (!f && this.landed) {
      this.landed.age += delta
      f = this.landed
    }
    if (!f || f.age > warningTime + 4.2) {
      this.reset()
      return
    }
    const age = f.age,
      o = this.proxy,
      b = this.blocks
    this.shade.visible = true
    this.shade.position.set(f.x, 0.022, f.z)
    const elapsed = max(0, age - warningTime)
    this.shade.material.uniforms.age.value = min(1, age / warningTime) * max(0, 1 - elapsed / 3.55)
    const theta = sin(f.x * 13.3 + f.z * 5.03) * 2.7
    const c = cos(theta),
      s = sin(theta)
    b.count = 0
    for (const r of this.fragments) {
      const dt = age - r.start
      if (dt < 0) continue
      const u = min(1, dt / r.flight)
      const after = max(0, dt - r.flight)
      if (!r.chunk && after > 0.1) continue
      // Lose angular velocity on contact, skip once, then settle into the breach.
      const slide = 1 - Math.exp(-7 * after)
      const dist = 0.68 + 0.32 * u + 0.43 * slide
      const bounce = max(0, after * (1.51 + Math.abs(r.spin) * 0.26 - 6.4 * after))
      const sink = clamp((after - 1.05 - 0.18 * r.spin) / 2.08, 0, 1)
      const y = r.h * 0.42 + r.top * (1 - u * u) + bounce - sink * sink * 1.5
      o.position.set(f.x + (r.x * c - r.z * s) * dist, y, f.z + (r.z * c + r.x * s) * dist)
      const rot = min(dt, r.flight) + slide * 0.19
      o.rotation.set(r.spin * rot * 0.43, theta + r.angle + rot * r.spin * 0.73, r.angle + rot * 1.32)
      o.scale.set(r.width, r.h, r.length)
      o.updateMatrix()
      b.setMatrixAt(b.count++, o.matrix)
    }
    b.instanceMatrix.needsUpdate = true
    this.dust.material.uniforms.clock.value = t
    this.dust.count = 0
    for (let i = 0; i < 19; i++) {
      const u = (age - i * 0.052) / 1.15
      if (u < 0 || u > 1) continue
      const x = f.x + sin(i * 2.73) * (0.32 + u * 0.68),
        z = f.z + cos(i * 1.7) * 0.54
      o.position.set(x, 4.1 - 3.95 * pow(u, 0.74), z)
      o.rotation.set(0, 0, i * 0.82 + 0.18 * t)
      o.scale.set(0.62 + u, 1.87 + u * 0.54, 1)
      o.updateMatrix()
      this.dust.setMatrixAt(this.dust.count, o.matrix)
      this.dust.setColorAt(this.dust.count++, this.tint.setRGB(0.165 * sin(u * Math.PI), 0, 0))
    }
    for (let i = 0; i < 16 && elapsed > 0; i++) {
      const u = (elapsed - i * 0.009) / (1.4 + 0.48 * cos(i * 5.4))
      if (u < 0 || u > 1) continue
      const dist = 0.34 + 1.8 * (1 - Math.exp(-4 * u))
      const a = i * 2.399 + theta
      o.position.set(f.x + dist * cos(a), 0.14 + u * (1.35 + 0.63 * sin(a * 4)), f.z + dist * sin(a))
      o.rotation.set(0, 0, a + u * 0.59)
      o.scale.set(1.21 + 1.33 * u, 1.52 + 1.61 * u, 1)
      o.updateMatrix()
      this.dust.setMatrixAt(this.dust.count, o.matrix)
      this.dust.setColorAt(this.dust.count++, this.tint.setRGB(0.42 * min(u * 11, 1) * (1 - u) ** 2, 0, 0))
    }
    this.dust.instanceMatrix.needsUpdate = true
    if (this.dust.instanceColor) this.dust.instanceColor.needsUpdate = true
  }
}
