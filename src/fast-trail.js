import * as T from 'three'

// Low quality can run without a floating-point render target or depth texture.
// Only a turning frame needs a copy, and the foreground is drawn afterwards.
export class FastTrail {
  constructor() {
    this.frame = { value: null }
    this.trail = { value: new T.Vector2() }
    this.scene = new T.Scene()
    this.camera = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    this.scene.add(
      new T.Mesh(
        new T.PlaneGeometry(2, 2),
        new T.ShaderMaterial({
          depthTest: false,
          depthWrite: false,
          toneMapped: false,
          uniforms: { source: this.frame, trail: this.trail },
          vertexShader: `varying vec2 coord;
        void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,
          fragmentShader: `varying vec2 coord;
        uniform sampler2D source;
        uniform vec2 trail;
        void main(){
          vec2 span=trail*(.074+.025*min(1.,length(2.*coord-1.)));
          float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
          vec3 base=texture2D(source,coord).rgb;
          vec3 accum=vec3(0.);
          float total=0.;
          for(int i=0;i<12;i++){
            float f=(float(i)+grain)/12.;
            vec2 uv=coord-f*span;
            if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.))))continue;
            vec3 c=texture2D(source,uv).rgb;
            float w=1.-.68*f;
            accum+=c*c*w;
            total+=w;
          }
          float a=.94*smoothstep(.0004,.0045,length(span));
          vec3 color=total>.01?sqrt(accum/total):base;
          gl_FragColor=vec4(mix(base,color,a),1.);
        }`,
        }),
      ),
    )
  }
  draw(r, v) {
    if (Math.hypot(v.turnX, v.turnY) < 0.007) return
    const { width: w, height: h } = r.domElement
    const old = this.frame.value
    if (!old || old.image.width !== w || old.image.height !== h) {
      old?.dispose()
      const tex = (this.frame.value = new T.FramebufferTexture(w, h))
      tex.minFilter = tex.magFilter = T.LinearFilter
    }
    this.trail.value.set((v.turnX * h) / w, v.turnY)
    r.copyFramebufferToTexture(this.frame.value)
    r.render(this.scene, this.camera)
  }
}
