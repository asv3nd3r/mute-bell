import * as T from 'three'

// Depth-aware fog, contact darkening and restrained optical bloom.
// The full-screen pass runs in linear colour before the final filmic curve.
export function film(r, camera) {
  if (!r.extensions.has('EXT_color_buffer_float') || !r.extensions.has('OES_texture_float_linear'))
    return null
  const rt = new T.WebGLRenderTarget(16, 16, {
    type: T.HalfFloatType,
    format: T.RGBAFormat,
    samples: 4,
    generateMipmaps: true,
    minFilter: T.LinearMipmapLinearFilter,
  })
  rt.depthTexture = new T.DepthTexture(16, 16, T.UnsignedIntType)
  const noise = new Uint8Array(256 * 256)
  for (let i = 0; i < noise.length; i++) noise[i] = Math.random() * 256
  const grain = new T.DataTexture(noise, 256, 256, T.RedFormat)
  grain.magFilter = grain.minFilter = T.LinearFilter
  grain.wrapS = grain.wrapT = T.RepeatWrapping
  grain.needsUpdate = true
  const uniforms = {
    colorMap: { value: rt.texture },
    depthMap: { value: rt.depthTexture },
    grain: { value: grain },
    inv: { value: camera.projectionMatrixInverse },
    viewToWorld: { value: camera.matrixWorld },
    size: { value: new T.Vector2() },
    clock: { value: 0 },
    attack: { value: 0 },
    toll: { value: 10 },
    tension: { value: 0 },
    vision: { value: new T.Vector4() },
    turn: { value: new T.Vector2() },
  }
  const screen = new T.Scene(),
    ortho = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const poly = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms,
      depthTest: false,
      depthWrite: false,
      vertexShader: `
 varying vec2 vUv;
 void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}
 `,
      fragmentShader: `
 varying vec2 vUv;
 uniform sampler2D colorMap,depthMap,grain;
 uniform mat4 inv,viewToWorld;
 uniform vec2 size;
 uniform vec2 turn;
 uniform vec4 vision; // exposure trail in screen UV axes, blur, fear
 uniform float clock,attack,toll,tension;
 vec3 point(vec2 uv){
  float d=textureLod(depthMap,uv,0.).r;
  vec4 H=inv*vec4(uv*2.-1.,d*2.-1.,1.);
  return H.xyz/H.w;
 }
 float n(vec2 p){return texture2D(grain,p/256.).r;}
 float peak(vec3 v){return max(v.r,max(v.g,v.b));}
 vec3 finiteLight(vec3 sampleRGB,vec3 fallback){
  return peak(sampleRGB)<24.?sampleRGB:fallback;
 }
 // Isolated MSAA samples can saturate FP16. If one contaminates the
 // coarsest bloom footprint, don't magnify it to a bright 64px square.
 bool clippedFootprint(vec2 uv,int level){
  if(max(size.x,size.y)<32.)return false;
  ivec2 dims=textureSize(colorMap,level);
  ivec2 lo=ivec2(floor(clamp(uv,0.,1.)*vec2(dims)-.5));
  ivec2 hi=min(lo+1,dims-1);
  lo=max(lo,ivec2(0));
  vec3 a=max(texelFetch(colorMap,lo,level).rgb,texelFetch(colorMap,hi,level).rgb);
  vec3 b=max(texelFetch(colorMap,ivec2(lo.x,hi.y),level).rgb,texelFetch(colorMap,ivec2(hi.x,lo.y),level).rgb);
  return peak(max(a,b))>9.;
 }
 float darken(vec3 pos,vec3 norm,vec2 uv,float radius){
  vec3 delta=point(uv)-pos;
  float ds=dot(delta,delta);
  return max(0.,dot(norm,delta)-.0025)*inversesqrt(.0002+ds)*(1.-smoothstep(radius*.03,radius*radius,ds));
 }
 // Integrate the shutter along the pan in linear light. The foreground
 // occupies its own depth interval and moves much less than the nave.
 float panExposure(vec2 uv, float speed, float edge, float jitter, float defocus,
                   inout vec3 source, inout vec3 positionVS){
  bool held=-positionVS.z<.06;
  vec2 trail=turn*vec2(size.y/size.x,1.)*(held?.008:.086+.029*edge);
  // Shorten the exposure at frame boundaries. Repeating the last texel
  // would stretch candles into bright bars at the edge of the screen.
  vec2 room=mix(1.-uv,uv,step(vec2(0.),trail))/max(abs(trail),vec2(.000001));
  trail*=min(1.,min(room.x,room.y));
  float pixels=length(trail*size);
  float amount=held?.55*smoothstep(.2,7.,pixels):smoothstep(.2,12.,pixels);
  if(amount<=.001)return 0.;
  // Overlap successive mip footprints. A fractional final interval lets
  // the sample count change continuously with angular speed.
  float taps=held?5.:5.+11.*smoothstep(.015,.85,speed);
  float lod=log2(max(1.,pixels/taps*1.29+defocus*size.y*.006));
  vec3 light=vec3(0.), path=vec3(0.);
  float total=0.;
  for(int k=0;k<16;k++){
   float span=min(1.,taps-float(k));
   if(span<=0.)break;
   float t=(float(k)+(.5+.54*jitter)*span)/taps;
   vec2 at=uv-trail*t;
   vec3 p=point(at);
   if((-p.z<.06)!=held)continue;
   vec3 sampleRGB=textureLod(colorMap,at,lod).rgb;
   float hit=peak(sampleRGB);
   if(hit>.24&&clippedFootprint(at,int(min(5.,ceil(lod))))){
    sampleRGB=finiteLight(textureLod(colorMap,at,0.).rgb,vec3(.035));
    hit=peak(sampleRGB);
   }
   float weight=span*(1.-.46*t)*(1.-smoothstep(.74,1.,t));
   light+=sampleRGB*weight*min(1.,3./max(.001,hit));
   path+=p*weight;
   total+=weight;
  }
  if(total<.001)return 0.;
  source=mix(source,light/total,amount);
  // Evaluate fog at the same exposure as the colours. A sharp depth
  // silhouette would otherwise remain inside the moving image.
  positionVS=mix(positionVS,path/total,amount);
  return amount;
 }
 void main(){
  vec2 uv=vUv;
  vec3 pos=point(uv);
  float z=-pos.z;
  float speed=length(turn);
  float seed=6.283*n(gl_FragCoord.xy+.5);
  float ao=0.;
  // Reduce fine contact shadows as screen motion hides their detail.
  float contact=z<.06?1.:1.-smoothstep(.025,.32,speed);
  if(contact>.001){
   vec3 dx1=point(uv+vec2(1.,0.)/size)-pos,dx2=pos-point(uv-vec2(1.,0.)/size);
   vec3 dy1=point(uv+vec2(0.,1.)/size)-pos,dy2=pos-point(uv-vec2(0.,1.)/size);
   vec3 norm=normalize(cross(abs(dx1.z)<abs(dx2.z)?dx1:dx2,abs(dy1.z)<abs(dy2.z)?dy1:dy2));
   float radius=clamp(.054*z,.28,1.16);
   vec2 v=vec2(sin(seed),cos(seed));
   for(int j=0;j<8;j++){
    float amp=(float(j)+.5)*.125;
    vec2 offset=v*(radius*size.y*.57*amp*amp/z)/size;
    ao+=darken(pos,norm,uv+offset,radius);
    ao+=darken(pos,norm,uv-offset,radius);
    v=mat2(-.7374,.6755,-.6755,-.7374)*v;
   }
   ao*=contact;
  }
  // Keep a clear line of sight down the centre. The loss of acuity and
  // length of the exposure trail both increase towards the periphery.
  float blur=vision.z, fear=vision.w;
  vec2 field=(uv-.5)*vec2(2.,2.13);
  float eccentricity=length(field);
  float edge=smoothstep(.09,1.04,eccentricity);
  float distress=1.-(1.-.94*fear)*(1.-.78*blur*blur);
  float iris=.215+.785*edge;
  float focus=iris*blur;
  float diffuse=focus*(1.87-.87*focus);
  vec3 sharp=finiteLight(textureLod(colorMap,uv,0.).rgb,vec3(.025));
  float cone=log2(1.+size.y*.0125*focus);
  vec3 nearBlur=finiteLight(textureLod(colorMap,uv,max(1.45,cone)).rgb,sharp);
  vec3 bloomA=textureLod(colorMap,uv,3.4).rgb;
  vec3 bloomB=textureLod(colorMap,uv,5.).rgb;
  bool clipped=peak(max(bloomA,bloomB))>.045 && clippedFootprint(uv,5);
  if(clipped){
   bloomA=bloomB=vec3(0.);
   nearBlur=sharp;
  }
  vec3 c=max(vec3(.0001),sharp+.083*(1.-diffuse)*(sharp-nearBlur));
  vec3 softened=nearBlur;
  if(blur>.002 && !clipped){
   // Sample behind the current pixel, with a growing footprint. Three
   // trilinear samples integrate a continuous trail even on bright flames.
   vec2 trail=(vision.xy*vec2(size.y/size.x,1.)*.032+field*.005*distress)*iris*blur;
   vec3 streak=textureLod(colorMap,uv-.18*trail,.69*cone).rgb*.44;
   streak+=textureLod(colorMap,uv-.49*trail,.92*cone).rgb*.35;
   streak+=textureLod(colorMap,uv-.85*trail,1.12*cone).rgb*.21;
   if(peak(streak)>.14 && clippedFootprint(uv-.85*trail,5)) streak=nearBlur;
   softened=mix(nearBlur,finiteLight(streak,nearBlur),.81*smoothstep(.002,.12,blur));
  }
  c=mix(c,softened,diffuse);
  float sweep=0.;
  if(speed>.001){
   float pan=panExposure(uv,speed,edge,seed/6.283-.5,focus,c,pos);
   sweep=pan*smoothstep(.018,.44,speed);
   bloomA*=1.-.69*pan*speed;
   bloomB*=1.-.33*pan*speed;
   z=-pos.z;
  }
  c*=clamp(1.-ao*.126*(1.-.46*diffuse),.34,1.);
  vec3 world=(viewToWorld*vec4(pos,1.)).xyz;
  vec3 origin=viewToWorld[3].xyz;
  // Deep recesses beyond the nave, with candle cores and nearby faces protected.
  float recess=smoothstep(3.85,8.4,abs(world.x)+.69*sin(world.z*1.22)+world.x*.072);
  float distanceFade=smoothstep(1.4,7.,z);
  float lights=smoothstep(.07,.38,max(c.r,c.b));
  float strike=exp(-toll*3.8);
  float hush=smoothstep(.82,1.,tension);
  float falloff=1.-.38*recess*distanceFade;
  c*=mix(vec3(falloff*(1.-hush*.36-strike*.43)),vec3(1.),lights);
  float spill=exp(-.11*pow(abs(world.z-2.1)+.74*abs(world.y-3.4),2.));
  c+=vec3(.0038,.0053,.0072)*recess*(.44+spill)*distanceFade*(1.-.62*hush);
  c*=mix(vec3(1.),vec3(.78,.85,.97),recess*(1.-lights)*distanceFade);
  // Reconstruct and march the sightline up to the visible surface. Project
  // the tracery on tilted columns of dust. The mist lies just over the flood.
  vec3 segment=world-origin;
  float rayLength=min(length(segment),35.);
  vec3 stepRay=normalize(segment)*(rayLength/12.);
  vec3 cur=origin+stepRay*(.5+.55*(fract(seed*7.01)-.5)*(1.-.86*sweep));
  float shafts=0., ground=0.;
  for(int j=0;j<12;j++){
    float h=cur.z+14.7;
    vec2 lightCoord=cur.xy+vec2(-.31,.684)*h;
    float window=1.-smoothstep(1.42,3.61,length((lightCoord-vec2(.32,9.5))*vec2(1.,.79)));
    float blade=lightCoord.x*.86-lightCoord.y*.31;
    float tracer=.29+.71*smoothstep(.12,.49,abs(fract(blade+.41)-.5));
    float coverage=window*mix(tracer,.66,.87*sweep)*(1.-smoothstep(8.,19.,h))*smoothstep(.05,2.9,h);
    vec2 wind=cur.xz*.51+vec2(.113*clock,cur.y*.8);
    float puff=n(wind)*.58+n(wind*2.94-vec2(0.,clock*.105))*.42;
    shafts+=coverage*(.38+puff*puff);
    float level=cur.y-.16-.62*puff;
    ground+=(.15+1.63*puff*puff)*(1.-smoothstep(.01,.73,abs(level)))*(1.-smoothstep(4.,9.,abs(cur.x)));
    cur+=stepRay;
  }
  float aisle=1.-smoothstep(3.,10.,abs(world.x));
  float smoke=ground*rayLength/12.;
  float fog=exp(-.64*abs(world.y-1.61))*smoothstep(1.9,16.,z);
  float altar=smoothstep(4.,13.,-world.z)*aisle;
  vec3 tint=mix(vec3(.028,.044,.06),vec3(.102,.019,.013),attack*altar);
  c+=tint*(fog*(.04+.44*aisle)+min(2.2,smoke*.121))*(1.-.73*hush)*(1.-.22*distress);
  c+=mix(vec3(.0058,.0095,.0132),vec3(.014,.0024,.0009),attack)*shafts*rayLength/12.*(1.-.54*hush);
  float wake=exp(-abs(19.*toll-length(world-vec3(.0,3.,-11.8)))*.48);
  c+=vec3(.089,.005,.001)*wake*(.24+fog);
  c+=max(bloomA-.064,vec3(0.))*.092+max(bloomB-.045,vec3(0.))*.105;
  c+=max(0.,bloomA.r-bloomA.b*1.55)*vec3(.049,.004,.0003);
  // Narrow the lit area instead of moving the projection or the reticle.
  // In linear light tiny highlights still shine through the closing iris.
  float luma=dot(c,vec3(.2126,.7152,.0722));
  float ember=smoothstep(.14,.92,c.r-c.b);
  float rim=smoothstep(.085,.65,luma);
  float closing=smoothstep(.38-.23*distress,1.36-.45*distress,eccentricity);
  float cover=closing*(.19+.79*distress)*(1.-.26*rim);
  float contrast=mix(.88,1.052,smoothstep(.003,.039,luma));
  c=mix(c,vec3(luma),(.133+.135*distress)*(1.-.55*ember));
  c*=vec3(.995,.98,.991)*contrast*(1.-cover);
  c*=1.+distress*(.095-.19*edge);
  gl_FragColor=vec4(max(vec3(.0),c),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  float frame=clock*23.;
  vec2 pixel=gl_FragCoord.xy+vec2(13.,29.)*floor(frame)+.5;
  float grit=mix(n(pixel),n(pixel+vec2(13.,29.)),smoothstep(0.,1.,fract(frame)))-.5;
  gl_FragColor.rgb=clamp((gl_FragColor.rgb-.025)*1.036+grit*.016,.0,1.);
 }`,
    }),
  )
  screen.add(poly)
  return {
    begin() {
      r.setRenderTarget(rt)
    },
    draw(t, attack, toll, tension, vision = {}) {
      uniforms.toll.value = toll
      uniforms.tension.value = tension
      uniforms.clock.value = t
      uniforms.attack.value = attack
      const { clamp } = T.MathUtils
      uniforms.vision.value.set(
        clamp(vision.x ?? 0, -1, 1),
        clamp(vision.y ?? 0, -1, 1),
        clamp(vision.blur ?? 0, 0, 1),
        clamp(vision.fear ?? 0, 0, 1),
      )
      uniforms.turn.value.set(vision.turnX ?? 0, vision.turnY ?? 0).clampLength(0, 1)
      r.setRenderTarget(null)
      r.clear()
      r.render(screen, ortho)
    },
    resize() {
      const s = r.getDrawingBufferSize(uniforms.size.value)
      rt.setSize(s.x, s.y)
    },
  }
}
