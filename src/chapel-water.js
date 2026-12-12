import * as THREE from 'three'

export function createWater(scene, renderer, tex) {
  const target = new THREE.WebGLRenderTarget(512, 288, {
    type: renderer.extensions.has('EXT_color_buffer_float') ? THREE.HalfFloatType : THREE.UnsignedByteType,
    depthBuffer: true,
  })
  const mirror = new THREE.PerspectiveCamera()
  mirror.layers.set(2)
  const ripples = Array.from({ length: 10 }, () => new THREE.Vector3(0, 0, -10))
  const viewProj = new THREE.Matrix4(),
    look = new THREE.Vector3()
  const uniforms = {
    rock: { value: tex.flags },
    water: { value: tex.water },
    reflected: { value: target.texture },
    viewProj: { value: viewProj },
    time: { value: 0 },
    combat: { value: 0 },
    ring: { value: ripples },
    hasMirror: { value: 0 },
  }
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(22.1, 30.1),
    new THREE.ShaderMaterial({
      uniforms,
      vertexShader: `
    varying vec3 world;
    void main() {
      vec4 pos=modelMatrix*vec4(position,1.0);
      world=pos.xyz;
      gl_Position=projectionMatrix*viewMatrix*pos;
    }`,
      fragmentShader: `
    varying vec3 world;
    uniform sampler2D rock,water,reflected;
    uniform mat4 viewProj;
    uniform float time,combat,hasMirror;
    uniform vec3 ring[10];
    void main(){
      vec2 p=world.xz;
      vec3 V=normalize(cameraPosition-world);
      float d=distance(cameraPosition,world);
      vec3 field=texture2D(water,p*.061).xyz-.5;
      vec2 a=texture2D(water,p*.161+vec2(.013,.018)*time).xy;
      vec2 b=texture2D(water,p.yx*vec2(.26,.095)-vec2(.02,-.012)*time).yx;
      vec2 slope=(a+b-1.)*.16;
      for(int i=0;i<10;i++){
        float age=time-ring[i].z;
        if(age<1.65&&age>=0.){
          vec2 delta=p-ring[i].xy;
          float len=length(delta);
          float u=len-age*1.82;
          if(abs(u)<1.96)
            slope+=delta/(.02+len)*cos(u*25.)*exp(-abs(u)*3.1)*.12*(1.-age*.605);
        }
      }
      vec3 stone=texture2D(rock,p*.227+slope*.082).rgb;
      vec3 N=normalize(vec3(slope.x,1.,slope.y));
      float F=.09+.85*pow(max(.0,1.-max(dot(V,N),0.)),3.);
      vec4 q=viewProj*vec4(world,1.);
      vec2 uv=q.xy/max(.01,q.w)*.5+.5;
      uv+=slope*vec2(.22,.49)*(.65+.4*F);
      float edge=smoothstep(.0,.03,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
      vec3 R=mix(vec3(.019,.025,.031),texture2D(reflected,uv).xyz,edge*hasMirror);
      // Analytic highlights remain when the reflection pass is disabled.
      if(hasMirror<.5){
        vec3 ray=reflect(-V,N);
        vec2 candle=p+ray.xz*(1.18/max(ray.y,.022));
        vec2 offset=vec2(abs(candle.x)-4.24,candle.y-8.*clamp(floor(candle.y/8.+.5),-1.,1.));
        R+=vec3(1.2,.51,.144)*exp(-5.5*length(offset));
        float redHit=distance(vec2(candle.x,candle.y),vec2(0.,-11.8));
        R+=vec3(.52,.018,.005)*combat*exp(-.38*redHit);
        vec2 back=p+ray.xz*3.72/max(.012,ray.y);
        R+=vec3(.13,.16,.19)*(1.-smoothstep(.86,3.9,abs(back.x)))*(1.-smoothstep(1.2,6.,abs(back.y+14.8)));
      }
      float blood=1.-smoothstep(.025,.46,abs(p.x+1.12*sin(p.y*.4)+.08*(p.y+11.)+field.x*2.4)+field.y*.35);
      blood*=smoothstep(-14.,-10.,p.y)*(1.-smoothstep(8.,13.,p.y));
      float patches=1.-smoothstep(.03,.13,field.x+.18*field.y);
      vec3 base=mix(vec3(.069,.082,.099),vec3(.125,.014,.017),blood)*stone;
      vec2 nearCol=vec2(abs(p.x)-5.1,p.y-clamp(floor((p.y+4.)/8.),-1.,1.)*8.);
      float occlusion=.28+.72*smoothstep(.8,2.1,length(nearCol));
      occlusion*=.21+.79*smoothstep(.5,1.23,distance(vec2(abs(p.x),p.y),vec2(2.68,7.6)));
      float glow=max(0.,1.-distance(p,vec2(0.,-11.8))*.19);
      vec3 color=base*occlusion+R*F*(.385+.345*patches)*(.97-.64*blood);
      vec3 L=normalize(vec3(-p.x,9.,-14.8-p.y));
      vec3 H=normalize(L+V);
      color+=vec3(.073,.089,.101)*pow(max(dot(N,H),0.),358.)*(.34+.4*patches);
      vec3 chop=normalize(N+vec3(field.z*.43,.0,field.y*.56));
      color+=vec3(.49,.68,.82)*pow(max(dot(chop,H),0.),1489.)*(.12+.88*patches);
      color+=combat*glow*glow*vec3(.29,.006,.001);
      color=mix(color,vec3(.034,.045,.054),1.-exp(-d*d*.00034));
      gl_FragColor=vec4(color,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
    }),
  )
  floor.rotation.x = -Math.PI / 2
  // Let opaque architecture fill the depth buffer before water shading.
  floor.renderOrder = 2
  scene.add(floor)
  let active = true,
    last = -1,
    id = 0
  floor.onBeforeRender = (_, s, camera) => {
    if (!active || camera === mirror || !camera.isPerspectiveCamera) return
    if (last === uniforms.time.value) return
    last = uniforms.time.value
    camera.getWorldPosition(mirror.position)
    mirror.position.y *= -1
    camera.getWorldDirection(look)
    look.y *= -1
    mirror.up.setFromMatrixColumn(camera.matrixWorld, 1)
    mirror.up.y *= -1
    mirror.lookAt(look.add(mirror.position))
    mirror.projectionMatrix.copy(camera.projectionMatrix)
    mirror.projectionMatrixInverse.copy(camera.projectionMatrixInverse)
    mirror.updateMatrixWorld(true)
    viewProj.multiplyMatrices(mirror.projectionMatrix, mirror.matrixWorldInverse)
    const prev = renderer.getRenderTarget(),
      auto = renderer.shadowMap.autoUpdate,
      xr = renderer.xr.enabled
    renderer.xr.enabled = false
    renderer.shadowMap.autoUpdate = false
    renderer.setRenderTarget(target)
    renderer.clear()
    renderer.render(scene, mirror)
    renderer.setRenderTarget(prev)
    renderer.xr.enabled = xr
    renderer.shadowMap.autoUpdate = auto
    uniforms.hasMirror.value = 1
  }
  return {
    update(t, combat, enabled) {
      uniforms.time.value = t
      uniforms.combat.value = combat
      active = enabled
      if (!enabled) uniforms.hasMirror.value = 0
    },
    reset() {
      for (const rip of ripples) rip.set(0, 0, -10)
      last = -1
      id = 0
    },
    ripple(x, z) {
      ripples[id++ % ripples.length].set(x, z, uniforms.time.value)
    },
  }
}
