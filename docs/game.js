(()=>{var Hf="bell.language",Du=i=>i==="ru"||i==="en";function Lg(){let i=new URL(location.href).searchParams.get("lang")?.toLowerCase();if(Du(i))return i;try{let t=localStorage.getItem(Hf);if(Du(t))return t}catch{}return/^ru(?:-|$)/i.test(navigator.language)?"ru":"en"}var Ar=Lg();function Bc(){return Ar}function Vt(i,t){return Ar==="ru"?i:t}var Uu=new Set;function Vc(i){return Uu.add(i),()=>Uu.delete(i)}var Fu=[];for(let i of document.querySelectorAll("[data-en]")){let t=i.firstChild,e=t.data;Fu.push(()=>{t.data=Vt(e,i.dataset.en)})}for(let i of["aria-label","title"]){let t="data-en-"+i;for(let e of document.querySelectorAll("["+t+"]")){let n=e.getAttribute(i);Fu.push(()=>e.setAttribute(i,Vt(n,e.getAttribute(t))))}}var Gf=document.querySelectorAll("[data-language]");function Wf(){document.documentElement.lang=Ar;for(let i of Fu)i();for(let i of Gf)i.setAttribute("aria-pressed",String(i.dataset.language===Ar));for(let i of Uu)i(Ar)}function Dg(i){if(!Du(i))return;try{localStorage.setItem(Hf,i)}catch{}let t=new URL(location.href);t.searchParams.set("lang",i);try{history.replaceState(history.state,"",t)}catch{}i!==Ar&&(Ar=i,Wf())}for(let i of Gf)i.onclick=()=>Dg(i.dataset.language);Wf();var Ug=6e4;function Fg(i,t){let e={videoBitsPerSecond:Math.round(Math.min(14e6,Math.max(4e6,t*5))),audioBitsPerSecond:192e3};for(let n of["video/mp4;codecs=avc3,mp4a.40.2","video/webm;codecs=vp8,opus","video/mp4","video/webm"])if(!(MediaRecorder.isTypeSupported&&!MediaRecorder.isTypeSupported(n)))try{return new MediaRecorder(i,{...e,mimeType:n})}catch{}return new MediaRecorder(i,e)}function Ng(){let i=document.createElement("div");i.setAttribute("role","timer"),i.style.cssText=`
    position:fixed; left:50%; bottom:max(1.25vh,env(safe-area-inset-bottom,0px));
    transform:translateX(-50%); z-index:10; pointer-events:none;
    display:flex; align-items:center; gap:9px; color:#dec29c;
    font:600 11px/1.2 system-ui,sans-serif; letter-spacing:.12em;
    font-variant-numeric:tabular-nums; text-shadow:0 1px 3px #000,0 0 8px #000;
  `;let t=document.createElement("i");t.style.cssText=`
    width:6px; height:6px; transform:rotate(45deg); background:#f94e30;
    box-shadow:0 0 0 1px #370806,0 0 7px #cb2719;
  `;let e=document.createElement("span");i.append(t,Vt("\u0417\u0410\u041F\u0418\u0421\u042C","REC"),e),document.body.append(i);let n=performance.now();function s(){let o=Math.floor((performance.now()-n)/1e3);e.textContent="00:"+String(Math.min(o,59)).padStart(2,"0")}s();let r=setInterval(s,1e3);return()=>{clearInterval(r),i.remove()}}function kg(i,t){let e=(i[0]?.type||t).split(";")[0].toLowerCase();if(!i.length||!["video/mp4","video/webm"].includes(e))throw Error("No recording");let n=document.createElement("a"),s=new Date().toISOString().slice(0,19).replace(/[T:]/g,"-");n.download="mute-bell-"+s+"."+e.slice(6);let r=URL.createObjectURL(new Blob(i,{type:e}));try{n.hidden=!0,n.href=r,document.body.append(n),n.click()}finally{n.remove(),setTimeout(()=>URL.revokeObjectURL(r),3e4)}}function Xf(i,t,e){let n=null;function s(){let o=n;if(!(!o||o.stopping)){o.stopping=!0;try{o.writer.state!=="inactive"&&o.writer.stop()}catch{o.fail()}}}function r(){if(n)return s();let o=t.output;if(!i.captureStream||!globalThis.MediaRecorder||!o?.context?.createMediaStreamDestination){e(Vt("\u0417\u0430\u043F\u0438\u0441\u044C \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435","Recording unavailable in this browser"));return}let a=n={},l=[],c,h,u,f;function d(m){if(n===a){if(n=null,clearTimeout(u),f?.(),h){try{o.disconnect(h)}catch{}for(let x of h.stream.getTracks())x.stop()}for(let x of c?.getVideoTracks()||[])x.stop();try{if(m)return e(Vt("\u0417\u0430\u043F\u0438\u0441\u044C \u043F\u0440\u0435\u0440\u0432\u0430\u043D\u0430","Recording interrupted"));kg(l,a.writer.mimeType),e(Vt("\u0417\u0430\u043F\u0438\u0441\u044C \u0433\u043E\u0442\u043E\u0432\u0430","Recording ready"))}catch{e(Vt("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C","Could not save recording"))}}}try{c=i.captureStream(30),h=o.context.createMediaStreamDestination(),o.connect(h),c.addTrack(h.stream.getAudioTracks()[0]);let m=a.writer=Fg(c,i.width*i.height);m.ondataavailable=({data:x})=>{x.size&&l.push(x)},m.onerror=a.fail=()=>d(!0),m.onstop=()=>d(!1),m.start(1e3),u=setTimeout(s,Ug),f=Ng(),e(Vt("\u0417\u0430\u043F\u0438\u0441\u044C \u043D\u0430\u0447\u0430\u0442\u0430","Recording started"))}catch{d(!0)}}return{toggle:r,stop:s}}var Cr=.011111111111111112,Kf=["x","y","z"],qf=[...Kf,"speed","vx","vz","bodyX","bodyZ","pace","dash","run","stunTime","frightTime","fear","footAge","groundedSpeed","limp"],Yf=["x","z","dir","spawn","motion","listen","rush","attack","dead","hurt","twitch"],Zf=["age"],Jf=[...Kf,"dist"],$f=["x","z","age"];function uo(i,t,e){let n=i.get(t);n||(n={prev:{},view:{}},i.set(t,n));for(let s of e)n.prev[s]=t[s];return n}function Nu(i,t,e,n){let{prev:s,view:r}=i.get(t)||uo(i,t,e);Object.assign(r,t);for(let o of e){let a=s[o],l=t[o];(o==="attack"||o==="stunTime"||o==="frightTime"||o==="footAge")&&a>l||o==="spawn"&&l-a>.25||o==="dead"&&l&&!a||(r[o]=a+(l-a)*n)}return r}var Hc=class{constructor(){this.tracks=new WeakMap,this.view={enemies:[],shots:[],drops:[]}}remember(t){uo(this.tracks,t.p,qf),t.collapse&&uo(this.tracks,t.collapse,Zf);for(let e of t.enemies)uo(this.tracks,e,Yf);for(let e of t.drops)uo(this.tracks,e,$f);for(let e of t.shots)uo(this.tracks,e,Jf)}sample(t,e){let n=Math.min(1,Math.max(0,e/Cr)),s=this.view;s.t=Math.max(0,t.t-Cr+e),s.phase=t.phase,s.collapse=t.collapse&&Nu(this.tracks,t.collapse,Zf,n),s.tension=t.tension,s.p=Nu(this.tracks,t.p,qf,n);for(let[r,o]of[["enemies",Yf],["shots",Jf],["drops",$f]]){let a=t[r];s[r].length=a.length;for(let l=0;l<a.length;l++)s[r][l]=Nu(this.tracks,a[l],o,n)}return s}};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var kd=0,E0=1,Od=2;var fc=1,zd=2,xs=3,Us=0,Yn=1,on=2,zs=0,Ur=1,ui=2,A0=3,C0=4,Bd=5,ar=100,Vd=101,Hd=102,Gd=103,Wd=104,Xd=200,qd=201,Yd=202,Zd=203,vl=204,yl=205,Jd=206,$d=207,Kd=208,jd=209,Qd=210,tp=211,ep=212,np=213,ip=214,ql=0,Yl=1,Zl=2,Fr=3,Jl=4,$l=5,Kl=6,jl=7,Ql=0,sp=1,rp=2,Bs=0,op=1,ap=2,cp=3,th=4,lp=5,hp=6,up=7,f0="attached",fp="detached",R0=300,qr=301,Yr=302,eh=303,nh=304,dc=306,Oi=1e3,or=1001,Lo=1002,Qn=1003,dp=1004;var pc=1005;var Cn=1006,ih=1007;var fi=1008;var Pi=1009,I0=1010,P0=1011,qo=1012,sh=1013,vs=1014,Gi=1015,ys=1016,rh=1017,oh=1018,Yo=1020,L0=35902,D0=35899,U0=1021,F0=1022,di=1023,Do=1026,Zo=1027,Jo=1028,ah=1029,N0=1030,ch=1031;var lh=1033,mc=33776,gc=33777,xc=33778,vc=33779,hh=35840,uh=35841,fh=35842,dh=35843,ph=36196,mh=37492,gh=37496,xh=37808,vh=37809,yh=37810,_h=37811,bh=37812,Mh=37813,wh=37814,Sh=37815,Th=37816,Eh=37817,Ah=37818,Ch=37819,Rh=37820,Ih=37821,Ph=36492,Lh=36494,Dh=36495,Uh=36283,Fh=36284,Nh=36285,kh=36286;var Na=2300,_l=2301,xl=2302,d0=2400,p0=2401,m0=2402;var pp=3200,mp=3201;var Oh=0,gp=1,hs="",dn="srgb",Nr="srgb-linear",ka="linear",Ye="srgb";var Dr=7680;var g0=519,xp=512,vp=513,yp=514,k0=515,_p=516,bp=517,Mp=518,wp=519,bl=35044,$o=35048;var O0="300 es",is=2e3,Oa=2001;var Fs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jf=1234567,La=Math.PI/180,Uo=180/Math.PI;function ss(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]+"-"+Kn[t&255]+Kn[t>>8&255]+"-"+Kn[t>>16&15|64]+Kn[t>>24&255]+"-"+Kn[e&63|128]+Kn[e>>8&255]+"-"+Kn[e>>16&255]+Kn[e>>24&255]+Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]).toLowerCase()}function Me(i,t,e){return Math.max(t,Math.min(e,i))}function z0(i,t){return(i%t+t)%t}function Og(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function zg(i,t,e){return i!==t?(e-i)/(t-i):0}function Da(i,t,e){return(1-e)*i+e*t}function Bg(i,t,e,n){return Da(i,t,1-Math.exp(-e*n))}function Vg(i,t=1){return t-Math.abs(z0(i,t*2)-t)}function Hg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Gg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Wg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Xg(i,t){return i+Math.random()*(t-i)}function qg(i){return i*(.5-Math.random())}function Yg(i){i!==void 0&&(jf=i);let t=jf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Zg(i){return i*La}function Jg(i){return i*Uo}function $g(i){return(i&i-1)===0&&i!==0}function Kg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function jg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Qg(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function es(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var In={DEG2RAD:La,RAD2DEG:Uo,generateUUID:ss,clamp:Me,euclideanModulo:z0,mapLinear:Og,inverseLerp:zg,lerp:Da,damp:Bg,pingpong:Vg,smoothstep:Hg,smootherstep:Gg,randInt:Wg,randFloat:Xg,randFloatSpread:qg,seededRandom:Yg,degToRad:Zg,radToDeg:Jg,isPowerOfTwo:$g,ceilPowerOfTwo:Kg,floorPowerOfTwo:jg,setQuaternionFromProperEuler:Qg,normalize:qe,denormalize:es},Dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ne=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-a,p=l*f+c*d+h*m+u*x,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let M=Math.sqrt(_),E=Math.atan2(M,p*y);g=Math.sin(g*E)/M,a=Math.sin(a*E)/M}let v=a*y;if(l=l*g+f*v,c=c*g+d*v,h=h*g+m*v,u=u*g+x*v,g===1-a){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ku.copy(this).projectOnVector(t),this.sub(ku)}reflect(t){return this.sub(ku.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ku=new B,Qf=new Ne,ge=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],y=s[1],_=s[4],v=s[7],M=s[2],E=s[5],A=s[8];return r[0]=o*x+a*y+l*M,r[3]=o*g+a*_+l*E,r[6]=o*p+a*v+l*A,r[1]=c*x+h*y+u*M,r[4]=c*g+h*_+u*E,r[7]=c*p+h*v+u*A,r[2]=f*x+d*y+m*M,r[5]=f*g+d*_+m*E,r[8]=f*p+d*v+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ou.makeScale(t,e)),this}rotate(t){return this.premultiply(Ou.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ou.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ou=new ge;function B0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function za(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sp(){let i=za("canvas");return i.style.display="block",i}var td={};function Fo(i){i in td||(td[i]=!0,console.warn(i))}function Tp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ed=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nd=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function t1(){let i={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ye&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ye&&(s.r=Io(s.r),s.g=Io(s.g),s.b=Io(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hs?ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Fo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Fo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Nr]:{primaries:t,whitePoint:n,transfer:ka,toXYZ:ed,fromXYZ:nd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:n,transfer:Ye,toXYZ:ed,fromXYZ:nd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}var Fe=t1();function Ds(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Io(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fo,Ml=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fo===void 0&&(fo=za("canvas")),fo.width=t.width,fo.height=t.height;let s=fo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=fo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=za("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ds(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ds(e[n]/255)*255):e[n]=Ds(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},e1=0,No=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:e1++}),this.uuid=ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zu(s[o].image)):r.push(zu(s[o]))}else r=zu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function zu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ml.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var n1=0,Bu=new B,On=class i extends Fs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=or,s=or,r=Cn,o=fi,a=di,l=Pi,c=i.DEFAULT_ANISOTROPY,h=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=ss(),this.name="",this.source=new No(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Bu).x}get height(){return this.source.getSize(Bu).y}get depth(){return this.source.getSize(Bu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==R0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oi:t.x=t.x-Math.floor(t.x);break;case or:t.x=t.x<0?0:1;break;case Lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oi:t.y=t.y-Math.floor(t.y);break;case or:t.y=t.y<0?0:1;break;case Lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=R0;On.DEFAULT_ANISOTROPY=1;var Ie=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(d+1)/2,M=(p+1)/2,E=(h+f)/4,A=(u+x)/4,C=(m+g)/4;return _>v&&_>M?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=A/n):v>M?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=C/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=A/r,s=C/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this.w=Me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this.w=Me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wl=class extends Fs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new On(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new No(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends wl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ba=class extends On{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sl=class extends On{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rs=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ji.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ji.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ji.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ji):ji.fromBufferAttribute(r,o),ji.applyMatrix4(t.matrixWorld),this.expandByPoint(ji);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gc.copy(n.boundingBox)),Gc.applyMatrix4(t.matrixWorld),this.union(Gc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ji),ji.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ba),Wc.subVectors(this.max,ba),po.subVectors(t.a,ba),mo.subVectors(t.b,ba),go.subVectors(t.c,ba),tr.subVectors(mo,po),er.subVectors(go,mo),Rr.subVectors(po,go);let e=[0,-tr.z,tr.y,0,-er.z,er.y,0,-Rr.z,Rr.y,tr.z,0,-tr.x,er.z,0,-er.x,Rr.z,0,-Rr.x,-tr.y,tr.x,0,-er.y,er.x,0,-Rr.y,Rr.x,0];return!Vu(e,po,mo,go,Wc)||(e=[1,0,0,0,1,0,0,0,1],!Vu(e,po,mo,go,Wc))?!1:(Xc.crossVectors(tr,er),e=[Xc.x,Xc.y,Xc.z],Vu(e,po,mo,go,Wc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ji).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ji).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Cs=[new B,new B,new B,new B,new B,new B,new B,new B],ji=new B,Gc=new rs,po=new B,mo=new B,go=new B,tr=new B,er=new B,Rr=new B,ba=new B,Wc=new B,Xc=new B,Ir=new B;function Vu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ir.fromArray(i,r);let a=s.x*Math.abs(Ir.x)+s.y*Math.abs(Ir.y)+s.z*Math.abs(Ir.z),l=t.dot(Ir),c=e.dot(Ir),h=n.dot(Ir);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var i1=new rs,Ma=new B,Hu=new B,os=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):i1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ma.subVectors(t,this.center);let e=Ma.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ma,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ma.copy(t.center).add(Hu)),this.expandByPoint(Ma.copy(t.center).sub(Hu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Rs=new B,Gu=new B,qc=new B,nr=new B,Wu=new B,Yc=new B,Xu=new B,kr=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Rs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rs.copy(this.origin).addScaledVector(this.direction,e),Rs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Gu.copy(t).add(e).multiplyScalar(.5),qc.copy(e).sub(t).normalize(),nr.copy(this.origin).sub(Gu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(qc),a=nr.dot(this.direction),l=-nr.dot(qc),c=nr.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Gu).addScaledVector(qc,f),d}intersectSphere(t,e){Rs.subVectors(t.center,this.origin);let n=Rs.dot(this.direction),s=Rs.dot(Rs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Rs)!==null}intersectTriangle(t,e,n,s,r){Wu.subVectors(e,t),Yc.subVectors(n,t),Xu.crossVectors(Wu,Yc);let o=this.direction.dot(Xu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;nr.subVectors(this.origin,t);let l=a*this.direction.dot(Yc.crossVectors(nr,Yc));if(l<0)return null;let c=a*this.direction.dot(Wu.cross(nr));if(c<0||l+c>o)return null;let h=-a*nr.dot(Xu);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,m,x,g)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/xo.setFromMatrixColumn(t,0).length(),r=1/xo.setFromMatrixColumn(t,1).length(),o=1/xo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(s1,t,r1)}lookAt(t,e,n){let s=this.elements;return Ci.subVectors(t,e),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),ir.crossVectors(n,Ci),ir.lengthSq()===0&&(Math.abs(n.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),ir.crossVectors(n,Ci)),ir.normalize(),Zc.crossVectors(Ci,ir),s[0]=ir.x,s[4]=Zc.x,s[8]=Ci.x,s[1]=ir.y,s[5]=Zc.y,s[9]=Ci.y,s[2]=ir.z,s[6]=Zc.z,s[10]=Ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],_=n[7],v=n[11],M=n[15],E=s[0],A=s[4],C=s[8],w=s[12],S=s[1],N=s[5],U=s[9],P=s[13],L=s[2],O=s[6],H=s[10],q=s[14],k=s[3],tt=s[7],ht=s[11],ut=s[15];return r[0]=o*E+a*S+l*L+c*k,r[4]=o*A+a*N+l*O+c*tt,r[8]=o*C+a*U+l*H+c*ht,r[12]=o*w+a*P+l*q+c*ut,r[1]=h*E+u*S+f*L+d*k,r[5]=h*A+u*N+f*O+d*tt,r[9]=h*C+u*U+f*H+d*ht,r[13]=h*w+u*P+f*q+d*ut,r[2]=m*E+x*S+g*L+p*k,r[6]=m*A+x*N+g*O+p*tt,r[10]=m*C+x*U+g*H+p*ht,r[14]=m*w+x*P+g*q+p*ut,r[3]=y*E+_*S+v*L+M*k,r[7]=y*A+_*N+v*O+M*tt,r[11]=y*C+_*U+v*H+M*ht,r[15]=y*w+_*P+v*q+M*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],y=u*g*c-x*f*c+x*l*d-a*g*d-u*l*p+a*f*p,_=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,v=h*x*c-m*u*c+m*a*d-o*x*d-h*a*p+o*u*p,M=m*u*l-h*x*l-m*a*f+o*x*f+h*a*g-o*u*g,E=e*y+n*_+s*v+r*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=y*A,t[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*p-n*f*p)*A,t[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*p+n*l*p)*A,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*A,t[4]=_*A,t[5]=(h*g*r-m*f*r+m*s*d-e*g*d-h*s*p+e*f*p)*A,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*A,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*A,t[8]=v*A,t[9]=(m*u*r-h*x*r-m*n*d+e*x*d+h*n*p-e*u*p)*A,t[10]=(o*x*r-m*a*r+m*n*c-e*x*c-o*n*p+e*a*p)*A,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*A,t[12]=M*A,t[13]=(h*x*s-m*u*s+m*n*f-e*x*f-h*n*g+e*u*g)*A,t[14]=(m*a*s-o*x*s-m*n*l+e*x*l+o*n*g-e*a*g)*A,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,y=l*c,_=l*h,v=l*u,M=n.x,E=n.y,A=n.z;return s[0]=(1-(x+p))*M,s[1]=(d+v)*M,s[2]=(m-_)*M,s[3]=0,s[4]=(d-v)*E,s[5]=(1-(f+p))*E,s[6]=(g+y)*E,s[7]=0,s[8]=(m+_)*A,s[9]=(g-y)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=xo.set(s[0],s[1],s[2]).length(),o=xo.set(s[4],s[5],s[6]).length(),a=xo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Qi.copy(this);let c=1/r,h=1/o,u=1/a;return Qi.elements[0]*=c,Qi.elements[1]*=c,Qi.elements[2]*=c,Qi.elements[4]*=h,Qi.elements[5]*=h,Qi.elements[6]*=h,Qi.elements[8]*=u,Qi.elements[9]*=u,Qi.elements[10]*=u,e.setFromRotationMatrix(Qi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=is,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===is)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Oa)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=is,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===is)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Oa)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},xo=new B,Qi=new pe,s1=new B(0,0,0),r1=new B(1,1,1),ir=new B,Zc=new B,Ci=new B,id=new pe,sd=new Ne,mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return id.makeRotationFromQuaternion(t),this.setFromRotationMatrix(id,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sd.setFromEuler(this),this.setFromQuaternion(sd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var ko=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},o1=0,rd=new B,vo=new Ne,Is=new pe,Jc=new B,wa=new B,a1=new B,c1=new Ne,od=new B(1,0,0),ad=new B(0,1,0),cd=new B(0,0,1),ld={type:"added"},l1={type:"removed"},yo={type:"childadded",child:null},qu={type:"childremoved",child:null},Je=class i extends Fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new mn,n=new Ne,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new ge}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vo.setFromAxisAngle(t,e),this.quaternion.multiply(vo),this}rotateOnWorldAxis(t,e){return vo.setFromAxisAngle(t,e),this.quaternion.premultiply(vo),this}rotateX(t){return this.rotateOnAxis(od,t)}rotateY(t){return this.rotateOnAxis(ad,t)}rotateZ(t){return this.rotateOnAxis(cd,t)}translateOnAxis(t,e){return rd.copy(t).applyQuaternion(this.quaternion),this.position.add(rd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(od,t)}translateY(t){return this.translateOnAxis(ad,t)}translateZ(t){return this.translateOnAxis(cd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Is.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Jc.copy(t):Jc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Is.lookAt(wa,Jc,this.up):Is.lookAt(Jc,wa,this.up),this.quaternion.setFromRotationMatrix(Is),s&&(Is.extractRotation(s.matrixWorld),vo.setFromRotationMatrix(Is),this.quaternion.premultiply(vo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ld),yo.child=t,this.dispatchEvent(yo),yo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(l1),qu.child=t,this.dispatchEvent(qu),qu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Is.multiply(t.parent.matrixWorld)),t.applyMatrix4(Is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ld),yo.child=t,this.dispatchEvent(yo),yo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,t,a1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,c1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Je.DEFAULT_UP=new B(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ts=new B,Ps=new B,Yu=new B,Ls=new B,_o=new B,bo=new B,hd=new B,Zu=new B,Ju=new B,$u=new B,Ku=new Ie,ju=new Ie,Qu=new Ie,ns=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ts.subVectors(t,e),s.cross(ts);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ts.subVectors(s,e),Ps.subVectors(n,e),Yu.subVectors(t,e);let o=ts.dot(ts),a=ts.dot(Ps),l=ts.dot(Yu),c=Ps.dot(Ps),h=Ps.dot(Yu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ls)===null?!1:Ls.x>=0&&Ls.y>=0&&Ls.x+Ls.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ls)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ls.x),l.addScaledVector(o,Ls.y),l.addScaledVector(a,Ls.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ku.setScalar(0),ju.setScalar(0),Qu.setScalar(0),Ku.fromBufferAttribute(t,e),ju.fromBufferAttribute(t,n),Qu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ku,r.x),o.addScaledVector(ju,r.y),o.addScaledVector(Qu,r.z),o}static isFrontFacing(t,e,n,s){return ts.subVectors(n,e),Ps.subVectors(t,e),ts.cross(Ps).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ts.subVectors(this.c,this.b),Ps.subVectors(this.a,this.b),ts.cross(Ps).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;_o.subVectors(s,n),bo.subVectors(r,n),Zu.subVectors(t,n);let l=_o.dot(Zu),c=bo.dot(Zu);if(l<=0&&c<=0)return e.copy(n);Ju.subVectors(t,s);let h=_o.dot(Ju),u=bo.dot(Ju);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(_o,o);$u.subVectors(t,r);let d=_o.dot($u),m=bo.dot($u);if(m>=0&&d<=m)return e.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(bo,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return hd.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(hd,a);let p=1/(g+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(_o,o).addScaledVector(bo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sr={h:0,s:0,l:0},$c={h:0,s:0,l:0};function t0(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Fe.workingColorSpace){if(t=z0(t,1),e=Me(e,0,1),n=Me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=t0(o,r,t+1/3),this.g=t0(o,r,t),this.b=t0(o,r,t-1/3)}return Fe.colorSpaceToWorking(this,s),this}setStyle(t,e=dn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){let n=Ep[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}copyLinearToSRGB(t){return this.r=Io(t.r),this.g=Io(t.g),this.b=Io(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return Fe.workingToColorSpace(jn.copy(this),t),Math.round(Me(jn.r*255,0,255))*65536+Math.round(Me(jn.g*255,0,255))*256+Math.round(Me(jn.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Fe.workingColorSpace){Fe.workingToColorSpace(jn.copy(this),e);let n=jn.r,s=jn.g,r=jn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Fe.workingColorSpace){return Fe.workingToColorSpace(jn.copy(this),e),t.r=jn.r,t.g=jn.g,t.b=jn.b,t}getStyle(t=dn){Fe.workingToColorSpace(jn.copy(this),t);let e=jn.r,n=jn.g,s=jn.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(sr),this.setHSL(sr.h+t,sr.s+e,sr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(sr),t.getHSL($c);let n=Da(sr.h,$c.h,e),s=Da(sr.s,$c.s,e),r=Da(sr.l,$c.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jn=new jt;jt.NAMES=Ep;var h1=0,as=class extends Fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h1++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=Ur,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vl,this.blendDst=yl,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=g0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dr,this.stencilZFail=Dr,this.stencilZPass=Dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ur&&(n.blending=this.blending),this.side!==Us&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vl&&(n.blendSrc=this.blendSrc),this.blendDst!==yl&&(n.blendDst=this.blendDst),this.blendEquation!==ar&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==g0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Dr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Dr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Dr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},gn=class extends as{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var En=new B,Kc=new Dt,u1=0,pn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:u1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bl,this.updateRanges=[],this.gpuType=Gi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Kc.fromBufferAttribute(this,e),Kc.applyMatrix3(t),this.setXY(e,Kc.x,Kc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyMatrix3(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyMatrix4(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyNormalMatrix(t),this.setXYZ(e,En.x,En.y,En.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.transformDirection(t),this.setXYZ(e,En.x,En.y,En.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=es(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=es(e,this.array)),e}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=es(e,this.array)),e}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=es(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=es(e,this.array)),e}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array),r=qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bl&&(t.usage=this.usage),t}};var cr=class extends pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Or=class extends pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var de=class extends pn{constructor(t,e,n){super(new Float32Array(t),e,n)}},f1=0,ki=new pe,e0=new Je,Mo=new B,Ri=new rs,Sa=new rs,kn=new B,Oe=class i extends Fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(B0(t)?Or:cr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ge().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ki.makeRotationFromQuaternion(t),this.applyMatrix4(ki),this}rotateX(t){return ki.makeRotationX(t),this.applyMatrix4(ki),this}rotateY(t){return ki.makeRotationY(t),this.applyMatrix4(ki),this}rotateZ(t){return ki.makeRotationZ(t),this.applyMatrix4(ki),this}translate(t,e,n){return ki.makeTranslation(t,e,n),this.applyMatrix4(ki),this}scale(t,e,n){return ki.makeScale(t,e,n),this.applyMatrix4(ki),this}lookAt(t){return e0.lookAt(t),e0.updateMatrix(),this.applyMatrix4(e0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mo).negate(),this.translate(Mo.x,Mo.y,Mo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new de(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ri.setFromBufferAttribute(r),this.morphTargetsRelative?(kn.addVectors(this.boundingBox.min,Ri.min),this.boundingBox.expandByPoint(kn),kn.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(kn)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Ri.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Sa.setFromBufferAttribute(a),this.morphTargetsRelative?(kn.addVectors(Ri.min,Sa.min),Ri.expandByPoint(kn),kn.addVectors(Ri.max,Sa.max),Ri.expandByPoint(kn)):(Ri.expandByPoint(Sa.min),Ri.expandByPoint(Sa.max))}Ri.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)kn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(kn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)kn.fromBufferAttribute(a,c),l&&(Mo.fromBufferAttribute(t,c),kn.add(Mo)),s=Math.max(s,n.distanceToSquared(kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new B,l[C]=new B;let c=new B,h=new B,u=new B,f=new Dt,d=new Dt,m=new Dt,x=new B,g=new B;function p(C,w,S){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,S),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let N=1/(d.x*m.y-m.x*d.y);isFinite(N)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(N),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(N),a[C].add(x),a[w].add(x),a[S].add(x),l[C].add(g),l[w].add(g),l[S].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,w=y.length;C<w;++C){let S=y[C],N=S.start,U=S.count;for(let P=N,L=N+U;P<L;P+=3)p(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let _=new B,v=new B,M=new B,E=new B;function A(C){M.fromBufferAttribute(s,C),E.copy(M);let w=a[C];_.copy(w),_.sub(M.multiplyScalar(M.dot(w))).normalize(),v.crossVectors(E,w);let N=v.dot(l[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,N)}for(let C=0,w=y.length;C<w;++C){let S=y[C],N=S.start,U=S.count;for(let P=N,L=N+U;P<L;P+=3)A(t.getX(P+0)),A(t.getX(P+1)),A(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)kn.fromBufferAttribute(t,e),kn.normalize(),t.setXYZ(e,kn.x,kn.y,kn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new pn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ud=new pe,Pr=new kr,jc=new os,fd=new B,Qc=new B,tl=new B,el=new B,n0=new B,nl=new B,dd=new B,il=new B,be=class extends Je{constructor(t=new Oe,e=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){nl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(n0.fromBufferAttribute(u,t),o?nl.addScaledVector(n0,h):nl.addScaledVector(n0.sub(e),h))}e.add(nl)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jc.copy(n.boundingSphere),jc.applyMatrix4(r),Pr.copy(t.ray).recast(t.near),!(jc.containsPoint(Pr.origin)===!1&&(Pr.intersectSphere(jc,fd)===null||Pr.origin.distanceToSquared(fd)>(t.far-t.near)**2))&&(ud.copy(r).invert(),Pr.copy(t.ray).applyMatrix4(ud),!(n.boundingBox!==null&&Pr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Pr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,M=_;v<M;v+=3){let E=a.getX(v),A=a.getX(v+1),C=a.getX(v+2);s=sl(this,p,t,n,c,h,u,E,A,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);s=sl(this,o,t,n,c,h,u,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,M=_;v<M;v+=3){let E=v,A=v+1,C=v+2;s=sl(this,p,t,n,c,h,u,E,A,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=g,_=g+1,v=g+2;s=sl(this,o,t,n,c,h,u,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function d1(i,t,e,n,s,r,o,a){let l;if(t.side===Yn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Us,a),l===null)return null;il.copy(a),il.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(il);return c<e.near||c>e.far?null:{distance:c,point:il.clone(),object:i}}function sl(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Qc),i.getVertexPosition(l,tl),i.getVertexPosition(c,el);let h=d1(i,t,e,n,Qc,tl,el,dd);if(h){let u=new B;ns.getBarycoord(dd,Qc,tl,el,u),s&&(h.uv=ns.getInterpolatedAttribute(s,a,l,c,u,new Dt)),r&&(h.uv1=ns.getInterpolatedAttribute(r,a,l,c,u,new Dt)),o&&(h.normal=ns.getInterpolatedAttribute(o,a,l,c,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new B,materialIndex:0};ns.getNormal(Qc,tl,el,f.normal),h.face=f,h.barycoord=u}return h}var zi=class i extends Oe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2));function m(x,g,p,y,_,v,M,E,A,C,w){let S=v/A,N=M/C,U=v/2,P=M/2,L=E/2,O=A+1,H=C+1,q=0,k=0,tt=new B;for(let ht=0;ht<H;ht++){let ut=ht*N-P;for(let St=0;St<O;St++){let Tt=St*S-U;tt[x]=Tt*y,tt[g]=ut*_,tt[p]=L,c.push(tt.x,tt.y,tt.z),tt[x]=0,tt[g]=0,tt[p]=E>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(St/A),u.push(1-ht/C),q+=1}}for(let ht=0;ht<C;ht++)for(let ut=0;ut<A;ut++){let St=f+ut+O*ht,Tt=f+ut+O*(ht+1),Xt=f+(ut+1)+O*(ht+1),pt=f+(ut+1)+O*ht;l.push(St,Tt,pt),l.push(Tt,Xt,pt),k+=6}a.addGroup(d,k,w),d+=k,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Zr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ei(i){let t={};for(let e=0;e<i.length;e++){let n=Zr(i[e]);for(let s in n)t[s]=n[s]}return t}function p1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function V0(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Fe.workingColorSpace}var Ap={clone:Zr,merge:ei},m1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,g1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,He=class extends as{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=m1,this.fragmentShader=g1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zr(t.uniforms),this.uniformsGroups=p1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Va=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=is,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rr=new B,pd=new Dt,md=new Dt,An=class extends Va{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Uo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(La*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Uo*2*Math.atan(Math.tan(La*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rr.x,rr.y).multiplyScalar(-t/rr.z),rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rr.x,rr.y).multiplyScalar(-t/rr.z)}getViewSize(t,e){return this.getViewBounds(t,pd,md),e.subVectors(md,pd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(La*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},wo=-90,So=1,Tl=class extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(wo,So,t,e);s.layers=this.layers,this.add(s);let r=new An(wo,So,t,e);r.layers=this.layers,this.add(r);let o=new An(wo,So,t,e);o.layers=this.layers,this.add(o);let a=new An(wo,So,t,e);a.layers=this.layers,this.add(a);let l=new An(wo,So,t,e);l.layers=this.layers,this.add(l);let c=new An(wo,So,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===is)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ha=class extends On{constructor(t=[],e=qr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},El=class extends _i{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ha(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new zi(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:Zr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yn,blending:zs});r.uniforms.tEquirect.value=e;let o=new be(s,r),a=e.minFilter;return e.minFilter===fi&&(e.minFilter=Cn),new Tl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ai=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},x1={type:"move"},Oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(x1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ai;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ga=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new jt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var gs=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Al=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=bl,this.updateRanges=[],this.version=0,this.uuid=ss()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ss()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ss()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},oi=new B,Wa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)oi.fromBufferAttribute(this,e),oi.applyMatrix4(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)oi.fromBufferAttribute(this,e),oi.applyNormalMatrix(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)oi.fromBufferAttribute(this,e),oi.transformDirection(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=es(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=qe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=es(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=es(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=es(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=es(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array),r=qe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new pn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},lr=class extends as{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},To,Ta=new B,Eo=new B,Ao=new B,Co=new Dt,Ea=new Dt,Cp=new pe,rl=new B,Aa=new B,ol=new B,gd=new Dt,i0=new Dt,xd=new Dt,zr=class extends Je{constructor(t=new lr){if(super(),this.isSprite=!0,this.type="Sprite",To===void 0){To=new Oe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Al(e,5);To.setIndex([0,1,2,0,2,3]),To.setAttribute("position",new Wa(n,3,0,!1)),To.setAttribute("uv",new Wa(n,2,3,!1))}this.geometry=To,this.material=t,this.center=new Dt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Eo.setFromMatrixScale(this.matrixWorld),Cp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ao.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Eo.multiplyScalar(-Ao.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;al(rl.set(-.5,-.5,0),Ao,o,Eo,s,r),al(Aa.set(.5,-.5,0),Ao,o,Eo,s,r),al(ol.set(.5,.5,0),Ao,o,Eo,s,r),gd.set(0,0),i0.set(1,0),xd.set(1,1);let a=t.ray.intersectTriangle(rl,Aa,ol,!1,Ta);if(a===null&&(al(Aa.set(-.5,.5,0),Ao,o,Eo,s,r),i0.set(0,1),a=t.ray.intersectTriangle(rl,ol,Aa,!1,Ta),a===null))return;let l=t.ray.origin.distanceTo(Ta);l<t.near||l>t.far||e.push({distance:l,point:Ta.clone(),uv:ns.getInterpolation(Ta,rl,Aa,ol,gd,i0,xd,new Dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function al(i,t,e,n,s,r){Co.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ea.x=r*Co.x-s*Co.y,Ea.y=s*Co.x+r*Co.y):Ea.copy(Co),i.copy(t),i.x+=Ea.x,i.y+=Ea.y,i.applyMatrix4(Cp)}var vd=new B,yd=new Ie,_d=new Ie,v1=new B,bd=new pe,cl=new B,s0=new os,Md=new pe,r0=new kr,Xa=class extends be{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=f0,this.bindMatrix=new pe,this.bindMatrixInverse=new pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new rs),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,cl),this.boundingBox.expandByPoint(cl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new os),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,cl),this.boundingSphere.expandByPoint(cl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),s0.copy(this.boundingSphere),s0.applyMatrix4(s),t.ray.intersectsSphere(s0)!==!1&&(Md.copy(s).invert(),r0.copy(t.ray).applyMatrix4(Md),!(this.boundingBox!==null&&r0.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,r0)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ie,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===f0?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===fp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;yd.fromBufferAttribute(s.attributes.skinIndex,t),_d.fromBufferAttribute(s.attributes.skinWeight,t),vd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=_d.getComponent(r);if(o!==0){let a=yd.getComponent(r);bd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(v1.copy(vd).applyMatrix4(bd),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},zo=class extends Je{constructor(){super(),this.isBone=!0,this.type="Bone"}},Bi=class extends On{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Qn,h=Qn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wd=new pe,y1=new pe,qa=class i{constructor(t=[],e=[]){this.uuid=ss(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new pe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new pe;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:y1;wd.multiplyMatrices(a,e[r]),wd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Bi(e,t,t,di,Gi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new zo),this.bones.push(o),this.boneInverses.push(new pe().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Vi=class extends pn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ro=new pe,Sd=new pe,ll=[],Td=new rs,_1=new pe,Ca=new be,Ra=new os,ci=class extends be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new rs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ro),Td.copy(t.boundingBox).applyMatrix4(Ro),this.boundingBox.union(Td)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new os),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ro),Ra.copy(t.boundingSphere).applyMatrix4(Ro),this.boundingSphere.union(Ra)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ca.geometry=this.geometry,Ca.material=this.material,Ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ra.copy(this.boundingSphere),Ra.applyMatrix4(n),t.ray.intersectsSphere(Ra)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ro),Sd.multiplyMatrices(n,Ro),Ca.matrixWorld=Sd,Ca.raycast(t,ll);for(let o=0,a=ll.length;o<a;o++){let l=ll[o];l.instanceId=r,l.object=this,e.push(l)}ll.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bi(new Float32Array(s*this.count),s,this.count,Jo,Gi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},o0=new B,b1=new B,M1=new ge,ms=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=o0.subVectors(n,e).cross(b1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(o0),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||M1.getNormalMatrix(t),s=this.coplanarPoint(o0).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Lr=new os,w1=new Dt(.5,.5),hl=new B,Bo=class{constructor(t=new ms,e=new ms,n=new ms,s=new ms,r=new ms,o=new ms){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=is,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],y=r[12],_=r[13],v=r[14],M=r[15];if(s[0].setComponents(c-o,d-h,p-m,M-y).normalize(),s[1].setComponents(c+o,d+h,p+m,M+y).normalize(),s[2].setComponents(c+a,d+u,p+x,M+_).normalize(),s[3].setComponents(c-a,d-u,p-x,M-_).normalize(),n)s[4].setComponents(l,f,g,v).normalize(),s[5].setComponents(c-l,d-f,p-g,M-v).normalize();else if(s[4].setComponents(c-l,d-f,p-g,M-v).normalize(),e===is)s[5].setComponents(c+l,d+f,p+g,M+v).normalize();else if(e===Oa)s[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Lr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Lr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Lr)}intersectsSprite(t){Lr.center.set(0,0,0);let e=w1.distanceTo(t.center);return Lr.radius=.7071067811865476+e,Lr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Lr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(hl.x=s.normal.x>0?t.max.x:t.min.x,hl.y=s.normal.y>0?t.max.y:t.min.y,hl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(hl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Cl=class extends as{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ed=new pe,x0=new kr,ul=new os,fl=new B,Br=class extends Je{constructor(t=new Oe,e=new Cl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(s),ul.radius+=r,t.ray.intersectsSphere(ul)===!1)return;Ed.copy(s).invert(),x0.copy(t.ray).applyMatrix4(Ed);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=c.getX(m);fl.fromBufferAttribute(u,g),Ad(fl,g,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)fl.fromBufferAttribute(u,m),Ad(fl,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ad(i,t,e,n,s,r,o){let a=x0.distanceSqToPoint(i);if(a<e){let l=new B;x0.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ya=class extends On{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Qn,this.minFilter=Qn,this.generateMipmaps=!1,this.needsUpdate=!0}};var ti=class extends On{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vr=class extends On{constructor(t,e,n=vs,s,r,o,a=Qn,l=Qn,c,h=Do,u=1){if(h!==Do&&h!==Zo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new No(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Za=class extends On{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ja=class i extends Oe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new B,h=new Dt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(a,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},qn=class i extends Oe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(d,2));function y(){let v=new B,M=new B,E=0,A=(e-t)/n;for(let C=0;C<=r;C++){let w=[],S=C/r,N=S*(e-t)+t;for(let U=0;U<=s;U++){let P=U/s,L=P*l+a,O=Math.sin(L),H=Math.cos(L);M.x=N*O,M.y=-S*n+g,M.z=N*H,u.push(M.x,M.y,M.z),v.set(O,A,H).normalize(),f.push(v.x,v.y,v.z),d.push(P,1-S),w.push(m++)}x.push(w)}for(let C=0;C<s;C++)for(let w=0;w<r;w++){let S=x[w][C],N=x[w+1][C],U=x[w+1][C+1],P=x[w][C+1];(t>0||w!==0)&&(h.push(S,N,P),E+=3),(e>0||w!==r-1)&&(h.push(N,U,P),E+=3)}c.addGroup(p,E,0),p+=E}function _(v){let M=m,E=new Dt,A=new B,C=0,w=v===!0?t:e,S=v===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,g*S,0),f.push(0,S,0),d.push(.5,.5),m++;let N=m;for(let U=0;U<=s;U++){let L=U/s*l+a,O=Math.cos(L),H=Math.sin(L);A.x=w*H,A.y=g*S,A.z=w*O,u.push(A.x,A.y,A.z),f.push(0,S,0),E.x=O*.5+.5,E.y=H*.5*S+.5,d.push(E.x,E.y),m++}for(let U=0;U<s;U++){let P=M+U,L=N+U;v===!0?h.push(L,L+1,P):h.push(L+1,L,P),C+=3}c.addGroup(p,C,v===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$a=class i extends qn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vo=class i extends Oe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new B,v=new B,M=new B;for(let E=0;E<e.length;E+=3)d(e[E+0],_),d(e[E+1],v),d(e[E+2],M),l(_,v,M,y)}function l(y,_,v,M){let E=M+1,A=[];for(let C=0;C<=E;C++){A[C]=[];let w=y.clone().lerp(v,C/E),S=_.clone().lerp(v,C/E),N=E-C;for(let U=0;U<=N;U++)U===0&&C===E?A[C][U]=w:A[C][U]=w.clone().lerp(S,U/N)}for(let C=0;C<E;C++)for(let w=0;w<2*(E-C)-1;w++){let S=Math.floor(w/2);w%2===0?(f(A[C][S+1]),f(A[C+1][S]),f(A[C][S])):(f(A[C][S+1]),f(A[C+1][S+1]),f(A[C+1][S]))}}function c(y){let _=new B;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let y=new B;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=g(y)/2/Math.PI+.5,M=p(y)/Math.PI+.5;o.push(v,1-M)}m(),u()}function u(){for(let y=0;y<o.length;y+=6){let _=o[y+0],v=o[y+2],M=o[y+4],E=Math.max(_,v,M),A=Math.min(_,v,M);E>.9&&A<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),M<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,_){let v=y*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function m(){let y=new B,_=new B,v=new B,M=new B,E=new Dt,A=new Dt,C=new Dt;for(let w=0,S=0;w<r.length;w+=9,S+=6){y.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),E.set(o[S+0],o[S+1]),A.set(o[S+2],o[S+3]),C.set(o[S+4],o[S+5]),M.copy(y).add(_).add(v).divideScalar(3);let N=g(M);x(E,S+0,y,N),x(A,S+2,_,N),x(C,S+4,v,N)}}function x(y,_,v,M){M<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=M/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Hr=class i extends Vo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Dt:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],o=[],a=new B,l=new pe;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Me(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Me(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ho=class extends li{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Rl=class extends Ho{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function H0(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var dl=new B,a0=new H0,c0=new H0,l0=new H0,cs=class extends li{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(dl.subVectors(s[0],s[1]).add(s[0]),c=dl);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(dl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=dl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),a0.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,g),c0.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,g),l0.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(a0.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),c0.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),l0.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(a0.calc(l),c0.calc(l),l0.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Cd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function S1(i,t){let e=1-i;return e*e*t}function T1(i,t){return 2*(1-i)*i*t}function E1(i,t){return i*i*t}function Ua(i,t,e,n){return S1(i,t)+T1(i,e)+E1(i,n)}function A1(i,t){let e=1-i;return e*e*e*t}function C1(i,t){let e=1-i;return 3*e*e*i*t}function R1(i,t){return 3*(1-i)*i*i*t}function I1(i,t){return i*i*i*t}function Fa(i,t,e,n,s){return A1(i,t)+C1(i,e)+R1(i,n)+I1(i,s)}var Ka=class extends li{constructor(t=new Dt,e=new Dt,n=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fa(t,s.x,r.x,o.x,a.x),Fa(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Il=class extends li{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fa(t,s.x,r.x,o.x,a.x),Fa(t,s.y,r.y,o.y,a.y),Fa(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ja=class extends li{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pl=class extends li{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qa=class extends li{constructor(t=new Dt,e=new Dt,n=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ua(t,s.x,r.x,o.x),Ua(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tc=class extends li{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ua(t,s.x,r.x,o.x),Ua(t,s.y,r.y,o.y),Ua(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ec=class extends li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Cd(a,l.x,c.x,h.x,u.x),Cd(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}},v0=Object.freeze({__proto__:null,ArcCurve:Rl,CatmullRomCurve3:cs,CubicBezierCurve:Ka,CubicBezierCurve3:Il,EllipseCurve:Ho,LineCurve:ja,LineCurve3:Pl,QuadraticBezierCurve:Qa,QuadraticBezierCurve3:tc,SplineCurve:ec}),Ll=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new v0[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new v0[s.type]().fromJSON(s))}return this}},nc=class extends Ll{constructor(t){super(),this.type="Path",this.currentPoint=new Dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ja(this.currentPoint.clone(),new Dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Qa(this.currentPoint.clone(),new Dt(t,e),new Dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ka(this.currentPoint.clone(),new Dt(t,e),new Dt(n,s),new Dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ec(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Ho(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Go=class extends nc{constructor(t){super(t),this.uuid=ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new nc().fromJSON(s))}return this}};function P1(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Rp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=N1(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){let d=i[f],m=i[f+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ic(r,o,e,a,l,c,0),o}function Rp(i,t,e,n,s){let r;if(s===Y1(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Rd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Rd(o/n|0,i[o],i[o+1],r);return r&&Wo(r,r.next)&&(rc(r),r=r.next),r}function Gr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Wo(e,e.next)||un(e.prev,e,e.next)===0)){if(rc(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ic(i,t,e,n,s,r,o){if(!i)return;!o&&r&&V1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?D1(i,n,s,r):L1(i)){t.push(l.i,i.i,c.i),rc(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=U1(Gr(i),t),ic(i,t,e,n,s,r,2)):o===2&&F1(i,t,e,n,s,r):ic(Gr(i),t,e,n,s,r,1);break}}}function L1(i){let t=i.prev,e=i,n=i.next;if(un(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Pa(s,a,r,l,o,c,m.x,m.y)&&un(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function D1(i,t,e,n){let s=i.prev,r=i,o=i.next;if(un(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(h,u,f),x=Math.max(a,l,c),g=Math.max(h,u,f),p=y0(d,m,t,e,n),y=y0(x,g,t,e,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=p&&v&&v.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Pa(a,h,l,u,c,f,_.x,_.y)&&un(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Pa(a,h,l,u,c,f,v.x,v.y)&&un(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Pa(a,h,l,u,c,f,_.x,_.y)&&un(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Pa(a,h,l,u,c,f,v.x,v.y)&&un(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function U1(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Wo(n,s)&&Pp(n,e,e.next,s)&&sc(n,s)&&sc(s,n)&&(t.push(n.i,e.i,s.i),rc(e),rc(e.next),e=i=s),e=e.next}while(e!==i);return Gr(e)}function F1(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&W1(o,a)){let l=Lp(o,a);o=Gr(o,o.next),l=Gr(l,l.next),ic(o,t,e,n,s,r,0),ic(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function N1(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Rp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(G1(c))}s.sort(k1);for(let r=0;r<s.length;r++)e=O1(s[r],e);return e}function k1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function O1(i,t){let e=z1(i,t);if(!e)return t;let n=Lp(e,i);return Gr(n,n.next),Gr(e,e.next)}function z1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Wo(i,e))return e;do{if(Wo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ip(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);sc(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&B1(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function B1(i,t){return un(i.prev,i,t.prev)<0&&un(t.next,i,i.next)<0}function V1(i,t,e,n){let s=i;do s.z===0&&(s.z=y0(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,H1(s)}function H1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function y0(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function G1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ip(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Pa(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Ip(i,t,e,n,s,r,o,a)}function W1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!X1(i,t)&&(sc(i,t)&&sc(t,i)&&q1(i,t)&&(un(i.prev,i,t.prev)||un(i,t.prev,t))||Wo(i,t)&&un(i.prev,i,i.next)>0&&un(t.prev,t,t.next)>0)}function un(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Wo(i,t){return i.x===t.x&&i.y===t.y}function Pp(i,t,e,n){let s=ml(un(i,t,e)),r=ml(un(i,t,n)),o=ml(un(e,n,i)),a=ml(un(e,n,t));return!!(s!==r&&o!==a||s===0&&pl(i,e,t)||r===0&&pl(i,n,t)||o===0&&pl(e,i,n)||a===0&&pl(e,t,n))}function pl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ml(i){return i>0?1:i<0?-1:0}function X1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Pp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function sc(i,t){return un(i.prev,i,i.next)<0?un(i,t,i.next)>=0&&un(i,i.prev,t)>=0:un(i,t,i.prev)<0||un(i,i.next,t)<0}function q1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Lp(i,t){let e=_0(i.i,i.x,i.y),n=_0(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Rd(i,t,e,n){let s=_0(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function rc(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _0(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Y1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var b0=class{static triangulate(t,e,n=2){return P1(t,e,n)}},Po=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Id(t),Pd(n,t);let o=t.length;e.forEach(Id);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Pd(n,e[l]);let a=b0.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Id(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Pd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ls=class i extends Vo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},oc=class i extends Oe{constructor(t=[new Dt(0,-.5),new Dt(.5,0),new Dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Me(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new B,f=new Dt,d=new B,m=new B,x=new B,g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let y=0;y<=e;y++){let _=n+y*h*s,v=Math.sin(_),M=Math.cos(_);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*v,u.y=t[E].y,u.z=t[E].x*M,o.push(u.x,u.y,u.z),f.x=y/e,f.y=E/(t.length-1),a.push(f.x,f.y);let A=l[3*E+0]*v,C=l[3*E+1],w=l[3*E+0]*M;c.push(A,C,w)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let v=_+y*t.length,M=v,E=v+t.length,A=v+t.length+1,C=v+1;r.push(M,E,C),r.push(A,C,E)}this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("uv",new de(a,2)),this.setAttribute("normal",new de(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Ns=class i extends Vo{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ke=class i extends Oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*f-o;for(let _=0;_<c;_++){let v=_*u-r;m.push(v,-y,0),x.push(0,0,1),g.push(_/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let _=y+c*p,v=y+c*(p+1),M=y+1+c*(p+1),E=y+1+c*p;d.push(_,v,E),d.push(v,M,E)}this.setIndex(d),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(x,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ac=class i extends Oe{constructor(t=new Go([new Dt(0,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new de(s,3)),this.setAttribute("normal",new de(r,3)),this.setAttribute("uv",new de(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,m=f.holes;Po.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let y=m[g];Po.isClockWise(y)===!0&&(m[g]=y.reverse())}let x=Po.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let y=m[g];d=d.concat(y)}for(let g=0,p=d.length;g<p;g++){let y=d[g];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let g=0,p=x.length;g<p;g++){let y=x[g],_=y[0]+u,v=y[1]+u,M=y[2]+u;n.push(_,v,M),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Z1(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Z1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var hr=class i extends Oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new B,f=new B,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let y=[],_=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){let E=M/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+_*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(E+v,1-_),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let _=h[p][y+1],v=h[p][y],M=h[p+1][y],E=h[p+1][y+1];(p!==0||o>0)&&d.push(_,v,E),(p!==n-1||l<Math.PI)&&d.push(v,M,E)}this.setIndex(d),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(x,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var bi=class i extends Oe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new B,u=new B,f=new B;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let x=m/s*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,y=(s+1)*d+m;o.push(x,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(l,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var cc=class i extends Oe{constructor(t=new tc(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,l=new B,c=new Dt,h=new B,u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(d,2));function x(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),y(),p()}function g(_){h=t.getPointAt(_/e,h);let v=o.normals[_],M=o.binormals[_];for(let E=0;E<=s;E++){let A=E/s*Math.PI*2,C=Math.sin(A),w=-Math.cos(A);l.x=w*v.x+C*M.x,l.y=w*v.y+C*M.y,l.z=w*v.z+C*M.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){let M=(s+1)*(_-1)+(v-1),E=(s+1)*_+(v-1),A=(s+1)*_+v,C=(s+1)*(_-1)+v;m.push(M,E,C),m.push(E,A,C)}}function y(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)c.x=_/e,c.y=v/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new v0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ks=class extends as{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oh,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var hi=class extends as{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new jt(16777215),this.specular=new jt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oh,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Dl=class extends as{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ul=class extends as{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gl(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function J1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Wr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fl=class extends Wr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:d0,endingEnd:d0}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case p0:r=t,a=2*e-n;break;case m0:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case p0:o=t,l=2*n-e;break;case m0:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,_=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let M=0;M!==a;++M)r[M]=p*o[h+M]+y*o[c+M]+_*o[l+M]+v*o[u+M];return r}},Nl=class extends Wr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},kl=class extends Wr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ii=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gl(e,this.TimeBufferType),this.values=gl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:gl(t.times,Array),values:gl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Na:e=this.InterpolantFactoryMethodDiscrete;break;case _l:e=this.InterpolantFactoryMethodLinear;break;case xl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Na;case this.InterpolantFactoryMethodLinear:return _l;case this.InterpolantFactoryMethodSmooth:return xl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&J1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ii.prototype.ValueTypeName="";Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=_l;var ur=class extends Ii{constructor(t,e,n){super(t,e,n)}};ur.prototype.ValueTypeName="bool";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=Na;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}};Ol.prototype.ValueTypeName="color";var zl=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}};zl.prototype.ValueTypeName="number";var Bl=class extends Wr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ne.slerpFlat(r,0,o,c-a,o,c,l);return r}},lc=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}};lc.prototype.ValueTypeName="quaternion";lc.prototype.InterpolantFactoryMethodSmooth=void 0;var fr=class extends Ii{constructor(t,e,n){super(t,e,n)}};fr.prototype.ValueTypeName="string";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=Na;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}};Vl.prototype.ValueTypeName="vector";var Hl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Dp=new Hl,Gl=class{constructor(t){this.manager=t!==void 0?t:Dp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xo=class extends Je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Xr=class extends Xo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},h0=new pe,Ld=new B,Dd=new B,Wl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=Pi,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bo,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Ld.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ld),Dd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Dd),e.updateMatrixWorld(),h0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(h0,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(h0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ud=new pe,Ia=new B,u0=new B,M0=class extends Wl{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Dt(4,2),this._viewportCount=6,this._viewports=[new Ie(2,1,1,1),new Ie(0,1,1,1),new Ie(3,1,1,1),new Ie(1,1,1,1),new Ie(3,0,1,1),new Ie(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ia.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ia),u0.copy(n.position),u0.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(u0),n.updateMatrixWorld(),s.makeTranslation(-Ia.x,-Ia.y,-Ia.z),Ud.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ud,n.coordinateSystem,n.reversedDepth)}},Hi=class extends Xo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new M0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Os=class extends Va{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},w0=class extends Wl{constructor(){super(new Os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dr=class extends Xo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new w0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var hc=class extends Oe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Xl=class extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var G0="\\[\\]\\.:\\/",$1=new RegExp("["+G0+"]","g"),W0="[^"+G0+"]",K1="[^"+G0.replace("\\.","")+"]",j1=/((?:WC+[\/:])*)/.source.replace("WC",W0),Q1=/(WCOD+)?/.source.replace("WCOD",K1),tx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",W0),ex=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",W0),nx=new RegExp("^"+j1+Q1+tx+ex+"$"),ix=["material","materials","bones","map"],S0=class{constructor(t,e,n){let s=n||tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},tn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($1,"")}static parseTrackName(t){let e=nx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ix.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=S0;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oM=new Float32Array(1);var Fd=new pe,uc=class{constructor(t,e,n=0,s=1/0){this.ray=new kr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ko,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Fd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fd),this}intersectObject(t,e=!0,n=[]){return T0(t,this,n,e),n.sort(Nd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)T0(t[s],this,n,e);return n.sort(Nd),n}};function Nd(i,t){return i.distance-t.distance}function T0(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)T0(r[o],t,e,!0)}}function X0(i,t,e,n){let s=sx(n);switch(e){case U0:return i*t;case Jo:return i*t/s.components*s.byteLength;case ah:return i*t/s.components*s.byteLength;case N0:return i*t*2/s.components*s.byteLength;case ch:return i*t*2/s.components*s.byteLength;case F0:return i*t*3/s.components*s.byteLength;case di:return i*t*4/s.components*s.byteLength;case lh:return i*t*4/s.components*s.byteLength;case mc:case gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xc:case vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uh:case dh:return Math.max(i,16)*Math.max(t,8)/4;case hh:case fh:return Math.max(i,8)*Math.max(t,8)/2;case ph:case mh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case gh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _h:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case bh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Mh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Th:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ah:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ch:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Rh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ih:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ph:case Lh:case Dh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Uh:case Fh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Nh:case kh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sx(i){switch(i){case Pi:case I0:return{byteLength:1,components:1};case qo:case P0:case ys:return{byteLength:2,components:1};case rh:case oh:return{byteLength:2,components:4};case vs:case sh:case Gi:return{byteLength:4,components:1};case L0:case D0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function im(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ox(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ax=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,lx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ux=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,px=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,gx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,_x=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ex=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ax=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ix=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Px=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Lx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Dx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ux=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ox=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Bx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Wx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Jx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$x=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Qx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,tv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ev=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,rv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ov=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,av=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,gv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_v=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,wv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Tv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Iv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Uv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Nv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ov=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Gv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Wv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Xv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,qv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Zv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,$v=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ty=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ey=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ry=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,oy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ay=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ly=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,dy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,py=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,my=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_y=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,by=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,My=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ty=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ey=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ay=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Cy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ry=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Iy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Py=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ly=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Fy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ny=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ky=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Oy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ye={alphahash_fragment:ax,alphahash_pars_fragment:cx,alphamap_fragment:lx,alphamap_pars_fragment:hx,alphatest_fragment:ux,alphatest_pars_fragment:fx,aomap_fragment:dx,aomap_pars_fragment:px,batching_pars_vertex:mx,batching_vertex:gx,begin_vertex:xx,beginnormal_vertex:vx,bsdfs:yx,iridescence_fragment:_x,bumpmap_pars_fragment:bx,clipping_planes_fragment:Mx,clipping_planes_pars_fragment:wx,clipping_planes_pars_vertex:Sx,clipping_planes_vertex:Tx,color_fragment:Ex,color_pars_fragment:Ax,color_pars_vertex:Cx,color_vertex:Rx,common:Ix,cube_uv_reflection_fragment:Px,defaultnormal_vertex:Lx,displacementmap_pars_vertex:Dx,displacementmap_vertex:Ux,emissivemap_fragment:Fx,emissivemap_pars_fragment:Nx,colorspace_fragment:kx,colorspace_pars_fragment:Ox,envmap_fragment:zx,envmap_common_pars_fragment:Bx,envmap_pars_fragment:Vx,envmap_pars_vertex:Hx,envmap_physical_pars_fragment:Qx,envmap_vertex:Gx,fog_vertex:Wx,fog_pars_vertex:Xx,fog_fragment:qx,fog_pars_fragment:Yx,gradientmap_pars_fragment:Zx,lightmap_pars_fragment:Jx,lights_lambert_fragment:$x,lights_lambert_pars_fragment:Kx,lights_pars_begin:jx,lights_toon_fragment:tv,lights_toon_pars_fragment:ev,lights_phong_fragment:nv,lights_phong_pars_fragment:iv,lights_physical_fragment:sv,lights_physical_pars_fragment:rv,lights_fragment_begin:ov,lights_fragment_maps:av,lights_fragment_end:cv,logdepthbuf_fragment:lv,logdepthbuf_pars_fragment:hv,logdepthbuf_pars_vertex:uv,logdepthbuf_vertex:fv,map_fragment:dv,map_pars_fragment:pv,map_particle_fragment:mv,map_particle_pars_fragment:gv,metalnessmap_fragment:xv,metalnessmap_pars_fragment:vv,morphinstance_vertex:yv,morphcolor_vertex:_v,morphnormal_vertex:bv,morphtarget_pars_vertex:Mv,morphtarget_vertex:wv,normal_fragment_begin:Sv,normal_fragment_maps:Tv,normal_pars_fragment:Ev,normal_pars_vertex:Av,normal_vertex:Cv,normalmap_pars_fragment:Rv,clearcoat_normal_fragment_begin:Iv,clearcoat_normal_fragment_maps:Pv,clearcoat_pars_fragment:Lv,iridescence_pars_fragment:Dv,opaque_fragment:Uv,packing:Fv,premultiplied_alpha_fragment:Nv,project_vertex:kv,dithering_fragment:Ov,dithering_pars_fragment:zv,roughnessmap_fragment:Bv,roughnessmap_pars_fragment:Vv,shadowmap_pars_fragment:Hv,shadowmap_pars_vertex:Gv,shadowmap_vertex:Wv,shadowmask_pars_fragment:Xv,skinbase_vertex:qv,skinning_pars_vertex:Yv,skinning_vertex:Zv,skinnormal_vertex:Jv,specularmap_fragment:$v,specularmap_pars_fragment:Kv,tonemapping_fragment:jv,tonemapping_pars_fragment:Qv,transmission_fragment:ty,transmission_pars_fragment:ey,uv_pars_fragment:ny,uv_pars_vertex:iy,uv_vertex:sy,worldpos_vertex:ry,background_vert:oy,background_frag:ay,backgroundCube_vert:cy,backgroundCube_frag:ly,cube_vert:hy,cube_frag:uy,depth_vert:fy,depth_frag:dy,distanceRGBA_vert:py,distanceRGBA_frag:my,equirect_vert:gy,equirect_frag:xy,linedashed_vert:vy,linedashed_frag:yy,meshbasic_vert:_y,meshbasic_frag:by,meshlambert_vert:My,meshlambert_frag:wy,meshmatcap_vert:Sy,meshmatcap_frag:Ty,meshnormal_vert:Ey,meshnormal_frag:Ay,meshphong_vert:Cy,meshphong_frag:Ry,meshphysical_vert:Iy,meshphysical_frag:Py,meshtoon_vert:Ly,meshtoon_frag:Dy,points_vert:Uy,points_frag:Fy,shadow_vert:Ny,shadow_frag:ky,sprite_vert:Oy,sprite_frag:zy},zt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},_s={basic:{uniforms:ei([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:ei([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new jt(0)}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:ei([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:ei([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:ei([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new jt(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:ei([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:ei([zt.points,zt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:ei([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:ei([zt.common,zt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:ei([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:ei([zt.sprite,zt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distanceRGBA:{uniforms:ei([zt.common,zt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distanceRGBA_vert,fragmentShader:ye.distanceRGBA_frag},shadow:{uniforms:ei([zt.lights,zt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};_s.physical={uniforms:ei([_s.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var zh={r:0,b:0,g:0},Jr=new mn,By=new pe;function Vy(i,t,e,n,s,r,o){let a=new jt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1,M=m(_);M===null?p(a,l):M&&M.isColor&&(p(M,1),v=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,v){let M=m(v);M&&(M.isCubeTexture||M.mapping===dc)?(h===void 0&&(h=new be(new zi(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:Zr(_s.backgroundCube.uniforms),vertexShader:_s.backgroundCube.vertexShader,fragmentShader:_s.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Jr.copy(v.backgroundRotation),Jr.x*=-1,Jr.y*=-1,Jr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Jr.y*=-1,Jr.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(By.makeRotationFromEuler(Jr)),h.material.toneMapped=Fe.getTransfer(M.colorSpace)!==Ye,(u!==M||f!==M.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new be(new ke(2,2),new He({name:"BackgroundMaterial",uniforms:Zr(_s.background.uniforms),vertexShader:_s.background.vertexShader,fragmentShader:_s.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Fe.getTransfer(M.colorSpace)!==Ye,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,v){_.getRGB(zh,V0(i)),n.buffers.color.setClear(zh.r,zh.g,zh.b,v,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:x,addToRenderList:g,dispose:y}}function Hy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(S,N,U,P,L){let O=!1,H=u(P,U,N);r!==H&&(r=H,c(r.object)),O=d(S,P,U,L),O&&m(S,P,U,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,v(S,N,U,P),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,N,U){let P=U.wireframe===!0,L=n[S.id];L===void 0&&(L={},n[S.id]=L);let O=L[N.id];O===void 0&&(O={},L[N.id]=O);let H=O[P];return H===void 0&&(H=f(l()),O[P]=H),H}function f(S){let N=[],U=[],P=[];for(let L=0;L<e;L++)N[L]=0,U[L]=0,P[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:U,attributeDivisors:P,object:S,attributes:{},index:null}}function d(S,N,U,P){let L=r.attributes,O=N.attributes,H=0,q=U.getAttributes();for(let k in q)if(q[k].location>=0){let ht=L[k],ut=O[k];if(ut===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(ut=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(ut=S.instanceColor)),ht===void 0||ht.attribute!==ut||ut&&ht.data!==ut.data)return!0;H++}return r.attributesNum!==H||r.index!==P}function m(S,N,U,P){let L={},O=N.attributes,H=0,q=U.getAttributes();for(let k in q)if(q[k].location>=0){let ht=O[k];ht===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(ht=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(ht=S.instanceColor));let ut={};ut.attribute=ht,ht&&ht.data&&(ut.data=ht.data),L[k]=ut,H++}r.attributes=L,r.attributesNum=H,r.index=P}function x(){let S=r.newAttributes;for(let N=0,U=S.length;N<U;N++)S[N]=0}function g(S){p(S,0)}function p(S,N){let U=r.newAttributes,P=r.enabledAttributes,L=r.attributeDivisors;U[S]=1,P[S]===0&&(i.enableVertexAttribArray(S),P[S]=1),L[S]!==N&&(i.vertexAttribDivisor(S,N),L[S]=N)}function y(){let S=r.newAttributes,N=r.enabledAttributes;for(let U=0,P=N.length;U<P;U++)N[U]!==S[U]&&(i.disableVertexAttribArray(U),N[U]=0)}function _(S,N,U,P,L,O,H){H===!0?i.vertexAttribIPointer(S,N,U,L,O):i.vertexAttribPointer(S,N,U,P,L,O)}function v(S,N,U,P){x();let L=P.attributes,O=U.getAttributes(),H=N.defaultAttributeValues;for(let q in O){let k=O[q];if(k.location>=0){let tt=L[q];if(tt===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(tt=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(tt=S.instanceColor)),tt!==void 0){let ht=tt.normalized,ut=tt.itemSize,St=t.get(tt);if(St===void 0)continue;let Tt=St.buffer,Xt=St.type,pt=St.bytesPerElement,J=Xt===i.INT||Xt===i.UNSIGNED_INT||tt.gpuType===sh;if(tt.isInterleavedBufferAttribute){let ct=tt.data,Ct=ct.stride,kt=tt.offset;if(ct.isInstancedInterleavedBuffer){for(let Mt=0;Mt<k.locationSize;Mt++)p(k.location+Mt,ct.meshPerAttribute);S.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Mt=0;Mt<k.locationSize;Mt++)g(k.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let Mt=0;Mt<k.locationSize;Mt++)_(k.location+Mt,ut/k.locationSize,Xt,ht,Ct*pt,(kt+ut/k.locationSize*Mt)*pt,J)}else{if(tt.isInstancedBufferAttribute){for(let ct=0;ct<k.locationSize;ct++)p(k.location+ct,tt.meshPerAttribute);S.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ct=0;ct<k.locationSize;ct++)g(k.location+ct);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let ct=0;ct<k.locationSize;ct++)_(k.location+ct,ut/k.locationSize,Xt,ht,ut*pt,ut/k.locationSize*ct*pt,J)}}else if(H!==void 0){let ht=H[q];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(k.location,ht);break;case 3:i.vertexAttrib3fv(k.location,ht);break;case 4:i.vertexAttrib4fv(k.location,ht);break;default:i.vertexAttrib1fv(k.location,ht)}}}}y()}function M(){C();for(let S in n){let N=n[S];for(let U in N){let P=N[U];for(let L in P)h(P[L].object),delete P[L];delete N[U]}delete n[S]}}function E(S){if(n[S.id]===void 0)return;let N=n[S.id];for(let U in N){let P=N[U];for(let L in P)h(P[L].object),delete P[L];delete N[U]}delete n[S.id]}function A(S){for(let N in n){let U=n[N];if(U[S.id]===void 0)continue;let P=U[S.id];for(let L in P)h(P[L].object),delete P[L];delete U[S.id]}}function C(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Gy(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Wy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==di&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let C=A===ys&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Pi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Gi&&!C)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:M,maxSamples:E}}function Xy(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ms,a=new ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,_=y*4,v=p.clippingState||null;l.value=v,v=h(m,f,_,d);for(let M=0;M!==_;++M)v[M]=e[M];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,v=d;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function qy(i){let t=new WeakMap;function e(o,a){return a===eh?o.mapping=qr:a===nh&&(o.mapping=Yr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===eh||a===nh)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new El(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var jo=4,Up=[.125,.215,.35,.446,.526,.582],jr=20,q0=new Os,Fp=new jt,Y0=null,Z0=0,J0=0,$0=!1,Kr=(1+Math.sqrt(5))/2,Ko=1/Kr,Np=[new B(-Kr,Ko,0),new B(Kr,Ko,0),new B(-Ko,0,Kr),new B(Ko,0,Kr),new B(0,Kr,-Ko),new B(0,Kr,Ko),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Yy=new B,Hh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Yy}=r;Y0=this._renderer.getRenderTarget(),Z0=this._renderer.getActiveCubeFace(),J0=this._renderer.getActiveMipmapLevel(),$0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Op(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Y0,Z0,J0),this._renderer.xr.enabled=$0,t.scissorTest=!1,Bh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qr||t.mapping===Yr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Y0=this._renderer.getRenderTarget(),Z0=this._renderer.getActiveCubeFace(),J0=this._renderer.getActiveMipmapLevel(),$0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:ys,format:di,colorSpace:Nr,depthBuffer:!1},s=kp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kp(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zy(r)),this._blurMaterial=Jy(r,t,e)}return s}_compileMaterial(t){let e=new be(this._lodPlanes[0],t);this._renderer.compile(e,q0)}_sceneToCubeUV(t,e,n,s,r){let l=new An(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Fp),u.toneMapping=Bs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new gn({name:"PMREM.Background",side:Yn,depthWrite:!1,depthTest:!1}),g=new be(new zi,x),p=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,p=!0):(x.color.copy(Fp),p=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):v===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let M=this._cubeSize;Bh(s,v*M,_>2?M:0,M,M),u.setRenderTarget(s),p&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===qr||t.mapping===Yr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Op());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new be(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Bh(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,q0)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Np[(s-r-1)%Np.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new be(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*jr-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):jr;g>jr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${jr}`);let p=[],y=0;for(let A=0;A<jr;++A){let C=A/x,w=Math.exp(-C*C/2);p.push(w),A===0?y+=w:A<g&&(y+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;let v=this._sizeLods[s],M=3*v*(s>_-jo?s-_+jo:0),E=4*(this._cubeSize-v);Bh(e,M,E,3*v,2*v),l.setRenderTarget(e),l.render(u,q0)}};function Zy(i){let t=[],e=[],n=[],s=i,r=i-jo+1+Up.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-jo?l=Up[o-i+jo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*d),_=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let E=0;E<d;E++){let A=E%3*2/3-1,C=E>2?0:-1,w=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];y.set(w,x*m*E),_.set(f,g*m*E);let S=[E,E,E,E,E,E];v.set(S,p*m*E)}let M=new Oe;M.setAttribute("position",new pn(y,x)),M.setAttribute("uv",new pn(_,g)),M.setAttribute("faceIndex",new pn(v,p)),t.push(M),s>jo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function kp(i,t,e){let n=new _i(i,t,e);return n.texture.mapping=dc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Bh(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Jy(i,t,e){let n=new Float32Array(jr),s=new B(0,1,0);return new He({name:"SphericalGaussianBlur",defines:{n:jr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:af(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:zs,depthTest:!1,depthWrite:!1})}function Op(){return new He({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:af(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:zs,depthTest:!1,depthWrite:!1})}function zp(){return new He({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:af(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zs,depthTest:!1,depthWrite:!1})}function af(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function $y(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===eh||l===nh,h=l===qr||l===Yr;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Hh(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Hh(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Ky(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Fo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function jy(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let _=0,v=y.length;_<v;_+=3){let M=y[_+0],E=y[_+1],A=y[_+2];f.push(M,E,E,A,A,M)}}else if(m!==void 0){let y=m.array;x=m.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let M=_+0,E=_+1,A=_+2;f.push(M,E,E,A,A,M)}}else return;let g=new(B0(f)?Or:cr)(f,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Qy(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*x[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function t_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function e_(i,t,e){let n=new WeakMap,s=new Ie;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let w=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,M=1;v>t.maxTextureSize&&(M=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*M*4*u),A=new Ba(E,v,M,u);A.type=Gi,A.needsUpdate=!0;let C=_*4;for(let S=0;S<u;S++){let N=g[S],U=p[S],P=y[S],L=v*M*4*S;for(let O=0;O<N.count;O++){let H=O*C;d===!0&&(s.fromBufferAttribute(N,O),E[L+H+0]=s.x,E[L+H+1]=s.y,E[L+H+2]=s.z,E[L+H+3]=0),m===!0&&(s.fromBufferAttribute(U,O),E[L+H+4]=s.x,E[L+H+5]=s.y,E[L+H+6]=s.z,E[L+H+7]=0),x===!0&&(s.fromBufferAttribute(P,O),E[L+H+8]=s.x,E[L+H+9]=s.y,E[L+H+10]=s.z,E[L+H+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new Dt(v,M)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function n_(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var sm=new On,Bp=new Vr(1,1),rm=new Ba,om=new Sl,am=new Ha,Vp=[],Hp=[],Gp=new Float32Array(16),Wp=new Float32Array(9),Xp=new Float32Array(4);function ta(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Vp[s];if(r===void 0&&(r=new Float32Array(s),Vp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Pn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wh(i,t){let e=Hp[t];e===void 0&&(e=new Int32Array(t),Hp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function i_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pn(e,t))return;i.uniform2fv(this.addr,t),Ln(e,t)}}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pn(e,t))return;i.uniform3fv(this.addr,t),Ln(e,t)}}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pn(e,t))return;i.uniform4fv(this.addr,t),Ln(e,t)}}function a_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ln(e,t)}else{if(Pn(e,n))return;Xp.set(n),i.uniformMatrix2fv(this.addr,!1,Xp),Ln(e,n)}}function c_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ln(e,t)}else{if(Pn(e,n))return;Wp.set(n),i.uniformMatrix3fv(this.addr,!1,Wp),Ln(e,n)}}function l_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ln(e,t)}else{if(Pn(e,n))return;Gp.set(n),i.uniformMatrix4fv(this.addr,!1,Gp),Ln(e,n)}}function h_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pn(e,t))return;i.uniform2iv(this.addr,t),Ln(e,t)}}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pn(e,t))return;i.uniform3iv(this.addr,t),Ln(e,t)}}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pn(e,t))return;i.uniform4iv(this.addr,t),Ln(e,t)}}function p_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pn(e,t))return;i.uniform2uiv(this.addr,t),Ln(e,t)}}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pn(e,t))return;i.uniform3uiv(this.addr,t),Ln(e,t)}}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pn(e,t))return;i.uniform4uiv(this.addr,t),Ln(e,t)}}function v_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Bp.compareFunction=k0,r=Bp):r=sm,e.setTexture2D(t||r,s)}function y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||om,s)}function __(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||am,s)}function b_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||rm,s)}function M_(i){switch(i){case 5126:return i_;case 35664:return s_;case 35665:return r_;case 35666:return o_;case 35674:return a_;case 35675:return c_;case 35676:return l_;case 5124:case 35670:return h_;case 35667:case 35671:return u_;case 35668:case 35672:return f_;case 35669:case 35673:return d_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return b_}}function w_(i,t){i.uniform1fv(this.addr,t)}function S_(i,t){let e=ta(t,this.size,2);i.uniform2fv(this.addr,e)}function T_(i,t){let e=ta(t,this.size,3);i.uniform3fv(this.addr,e)}function E_(i,t){let e=ta(t,this.size,4);i.uniform4fv(this.addr,e)}function A_(i,t){let e=ta(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function C_(i,t){let e=ta(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function R_(i,t){let e=ta(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function I_(i,t){i.uniform1iv(this.addr,t)}function P_(i,t){i.uniform2iv(this.addr,t)}function L_(i,t){i.uniform3iv(this.addr,t)}function D_(i,t){i.uniform4iv(this.addr,t)}function U_(i,t){i.uniform1uiv(this.addr,t)}function F_(i,t){i.uniform2uiv(this.addr,t)}function N_(i,t){i.uniform3uiv(this.addr,t)}function k_(i,t){i.uniform4uiv(this.addr,t)}function O_(i,t,e){let n=this.cache,s=t.length,r=Wh(e,s);Pn(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||sm,r[o])}function z_(i,t,e){let n=this.cache,s=t.length,r=Wh(e,s);Pn(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||om,r[o])}function B_(i,t,e){let n=this.cache,s=t.length,r=Wh(e,s);Pn(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||am,r[o])}function V_(i,t,e){let n=this.cache,s=t.length,r=Wh(e,s);Pn(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||rm,r[o])}function H_(i){switch(i){case 5126:return w_;case 35664:return S_;case 35665:return T_;case 35666:return E_;case 35674:return A_;case 35675:return C_;case 35676:return R_;case 5124:case 35670:return I_;case 35667:case 35671:return P_;case 35668:case 35672:return L_;case 35669:case 35673:return D_;case 5125:return U_;case 36294:return F_;case 36295:return N_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return O_;case 35679:case 36299:case 36307:return z_;case 35680:case 36300:case 36308:case 36293:return B_;case 36289:case 36303:case 36311:case 36292:return V_}}var j0=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=M_(e.type)}},Q0=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=H_(e.type)}},tf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},K0=/(\w+)(\])?(\[|\.)?/g;function qp(i,t){i.seq.push(t),i.map[t.id]=t}function G_(i,t,e){let n=i.name,s=n.length;for(K0.lastIndex=0;;){let r=K0.exec(n),o=K0.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){qp(e,c===void 0?new j0(a,i,t):new Q0(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new tf(a),qp(e,u)),e=u}}}var Qo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);G_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Yp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var W_=37297,X_=0;function q_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Zp=new ge;function Y_(i){Fe._getMatrix(Zp,Fe.workingColorSpace,i);let t=`mat3( ${Zp.elements.map(e=>e.toFixed(4))} )`;switch(Fe.getTransfer(i)){case ka:return[t,"LinearTransferOETF"];case Ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Jp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+q_(i.getShaderSource(t),a)}else return r}function Z_(i,t){let e=Y_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function J_(i,t){let e;switch(t){case op:e="Linear";break;case ap:e="Reinhard";break;case cp:e="Cineon";break;case th:e="ACESFilmic";break;case hp:e="AgX";break;case up:e="Neutral";break;case lp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vh=new B;function $_(){Fe.getLuminanceCoefficients(Vh);let i=Vh.x.toFixed(4),t=Vh.y.toFixed(4),e=Vh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yc).join(`
`)}function j_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Q_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function yc(i){return i!==""}function $p(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Kp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var t2=/^[ \t]*#include +<([\w\d./]+)>/gm;function ef(i){return i.replace(t2,n2)}var e2=new Map;function n2(i,t){let e=ye[t];if(e===void 0){let n=e2.get(t);if(n!==void 0)e=ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ef(e)}var i2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jp(i){return i.replace(i2,s2)}function s2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qp(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function r2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===zd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xs&&(t="SHADOWMAP_TYPE_VSM"),t}function o2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qr:case Yr:t="ENVMAP_TYPE_CUBE";break;case dc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function a2(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Yr&&(t="ENVMAP_MODE_REFRACTION"),t}function c2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ql:t="ENVMAP_BLENDING_MULTIPLY";break;case sp:t="ENVMAP_BLENDING_MIX";break;case rp:t="ENVMAP_BLENDING_ADD";break}return t}function l2(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function h2(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=r2(e),c=o2(e),h=a2(e),u=c2(e),f=l2(e),d=K_(e),m=j_(r),x=s.createProgram(),g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(yc).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(yc).join(`
`),p.length>0&&(p+=`
`)):(g=[Qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yc).join(`
`),p=[Qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bs?"#define TONE_MAPPING":"",e.toneMapping!==Bs?ye.tonemapping_pars_fragment:"",e.toneMapping!==Bs?J_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,Z_("linearToOutputTexel",e.outputColorSpace),$_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yc).join(`
`)),o=ef(o),o=$p(o,e),o=Kp(o,e),a=ef(a),a=$p(a,e),a=Kp(a,e),o=jp(o),a=jp(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===O0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===O0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=y+g+o,v=y+p+a,M=Yp(s,s.VERTEX_SHADER,_),E=Yp(s,s.FRAGMENT_SHADER,v);s.attachShader(x,M),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(N){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(x)||"",P=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(E)||"",O=U.trim(),H=P.trim(),q=L.trim(),k=!0,tt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,E);else{let ht=Jp(s,M,"vertex"),ut=Jp(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+O+`
`+ht+`
`+ut)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(H===""||q==="")&&(tt=!1);tt&&(N.diagnostics={runnable:k,programLog:O,vertexShader:{log:H,prefix:g},fragmentShader:{log:q,prefix:p}})}s.deleteShader(M),s.deleteShader(E),C=new Qo(s,x),w=Q_(s,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,W_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=X_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=E,this}var u2=0,nf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new sf(t),e.set(t,n)),n}},sf=class{constructor(t){this.id=u2++,this.code=t,this.usedTimes=0}};function f2(i,t,e,n,s,r,o){let a=new ko,l=new nf,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,S,N,U,P){let L=U.fog,O=P.geometry,H=w.isMeshStandardMaterial?U.environment:null,q=(w.isMeshStandardMaterial?e:t).get(w.envMap||H),k=q&&q.mapping===dc?q.image.height:null,tt=m[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let ht=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ut=ht!==void 0?ht.length:0,St=0;O.morphAttributes.position!==void 0&&(St=1),O.morphAttributes.normal!==void 0&&(St=2),O.morphAttributes.color!==void 0&&(St=3);let Tt,Xt,pt,J;if(tt){let ue=_s[tt];Tt=ue.vertexShader,Xt=ue.fragmentShader}else Tt=w.vertexShader,Xt=w.fragmentShader,l.update(w),pt=l.getVertexShaderID(w),J=l.getFragmentShaderID(w);let ct=i.getRenderTarget(),Ct=i.state.buffers.depth.getReversed(),kt=P.isInstancedMesh===!0,Mt=P.isBatchedMesh===!0,$t=!!w.map,me=!!w.matcap,V=!!q,Ut=!!w.aoMap,se=!!w.lightMap,ee=!!w.bumpMap,Rt=!!w.normalMap,Ot=!!w.displacementMap,Pt=!!w.emissiveMap,Kt=!!w.metalnessMap,ne=!!w.roughnessMap,Te=w.anisotropy>0,D=w.clearcoat>0,b=w.dispersion>0,F=w.iridescence>0,G=w.sheen>0,K=w.transmission>0,X=Te&&!!w.anisotropyMap,Y=D&&!!w.clearcoatMap,et=D&&!!w.clearcoatNormalMap,lt=D&&!!w.clearcoatRoughnessMap,Q=F&&!!w.iridescenceMap,nt=F&&!!w.iridescenceThicknessMap,ft=G&&!!w.sheenColorMap,Et=G&&!!w.sheenRoughnessMap,At=!!w.specularMap,yt=!!w.specularColorMap,qt=!!w.specularIntensityMap,W=K&&!!w.transmissionMap,wt=K&&!!w.thicknessMap,Lt=!!w.gradientMap,Nt=!!w.alphaMap,bt=w.alphaTest>0,dt=!!w.alphaHash,Ht=!!w.extensions,re=Bs;w.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(re=i.toneMapping);let _e={shaderID:tt,shaderType:w.type,shaderName:w.name,vertexShader:Tt,fragmentShader:Xt,defines:w.defines,customVertexShaderID:pt,customFragmentShaderID:J,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Mt,batchingColor:Mt&&P._colorsTexture!==null,instancing:kt,instancingColor:kt&&P.instanceColor!==null,instancingMorph:kt&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Nr,alphaToCoverage:!!w.alphaToCoverage,map:$t,matcap:me,envMap:V,envMapMode:V&&q.mapping,envMapCubeUVHeight:k,aoMap:Ut,lightMap:se,bumpMap:ee,normalMap:Rt,displacementMap:f&&Ot,emissiveMap:Pt,normalMapObjectSpace:Rt&&w.normalMapType===gp,normalMapTangentSpace:Rt&&w.normalMapType===Oh,metalnessMap:Kt,roughnessMap:ne,anisotropy:Te,anisotropyMap:X,clearcoat:D,clearcoatMap:Y,clearcoatNormalMap:et,clearcoatRoughnessMap:lt,dispersion:b,iridescence:F,iridescenceMap:Q,iridescenceThicknessMap:nt,sheen:G,sheenColorMap:ft,sheenRoughnessMap:Et,specularMap:At,specularColorMap:yt,specularIntensityMap:qt,transmission:K,transmissionMap:W,thicknessMap:wt,gradientMap:Lt,opaque:w.transparent===!1&&w.blending===Ur&&w.alphaToCoverage===!1,alphaMap:Nt,alphaTest:bt,alphaHash:dt,combine:w.combine,mapUv:$t&&x(w.map.channel),aoMapUv:Ut&&x(w.aoMap.channel),lightMapUv:se&&x(w.lightMap.channel),bumpMapUv:ee&&x(w.bumpMap.channel),normalMapUv:Rt&&x(w.normalMap.channel),displacementMapUv:Ot&&x(w.displacementMap.channel),emissiveMapUv:Pt&&x(w.emissiveMap.channel),metalnessMapUv:Kt&&x(w.metalnessMap.channel),roughnessMapUv:ne&&x(w.roughnessMap.channel),anisotropyMapUv:X&&x(w.anisotropyMap.channel),clearcoatMapUv:Y&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:et&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Q&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Et&&x(w.sheenRoughnessMap.channel),specularMapUv:At&&x(w.specularMap.channel),specularColorMapUv:yt&&x(w.specularColorMap.channel),specularIntensityMapUv:qt&&x(w.specularIntensityMap.channel),transmissionMapUv:W&&x(w.transmissionMap.channel),thicknessMapUv:wt&&x(w.thicknessMap.channel),alphaMapUv:Nt&&x(w.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Rt||Te),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!O.attributes.uv&&($t||Nt),fog:!!L,useFog:w.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ct,skinning:P.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:St,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:$t&&w.map.isVideoTexture===!0&&Fe.getTransfer(w.map.colorSpace)===Ye,decodeVideoTextureEmissive:Pt&&w.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(w.emissiveMap.colorSpace)===Ye,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===on,flipSided:w.side===Yn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ht&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&w.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return _e.vertexUv1s=c.has(1),_e.vertexUv2s=c.has(2),_e.vertexUv3s=c.has(3),c.clear(),_e}function p(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let N in w.defines)S.push(N),S.push(w.defines[N]);return w.isRawShaderMaterial===!1&&(y(S,w),_(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function y(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function _(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let S=m[w.type],N;if(S){let U=_s[S];N=Ap.clone(U.uniforms)}else N=w.uniforms;return N}function M(w,S){let N;for(let U=0,P=h.length;U<P;U++){let L=h[U];if(L.cacheKey===S){N=L,++N.usedTimes;break}}return N===void 0&&(N=new h2(i,S,w,r),h.push(N)),N}function E(w){if(--w.usedTimes===0){let S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function A(w){l.remove(w)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:M,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:C}}function d2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function p2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function tm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function em(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,m,x,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||p2),n.length>1&&n.sort(f||tm),s.length>1&&s.sort(f||tm)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function m2(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new em,i.set(n,[o])):s>=r.length?(o=new em,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function g2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new jt};break;case"SpotLight":e={position:new B,direction:new B,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function x2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var v2=0;function y2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _2(i){let t=new g2,e=x2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new pe,o=new pe;function a(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,y=0,_=0,v=0,M=0,E=0,A=0;c.sort(y2);for(let w=0,S=c.length;w<S;w++){let N=c[w],U=N.color,P=N.intensity,L=N.distance,O=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)h+=U.r*P,u+=U.g*P,f+=U.b*P;else if(N.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(N.sh.coefficients[H],P);A++}else if(N.isDirectionalLight){let H=t.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,k=e.get(N);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=N.shadow.matrix,y++}n.directional[d]=H,d++}else if(N.isSpotLight){let H=t.get(N);H.position.setFromMatrixPosition(N.matrixWorld),H.color.copy(U).multiplyScalar(P),H.distance=L,H.coneCos=Math.cos(N.angle),H.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),H.decay=N.decay,n.spot[x]=H;let q=N.shadow;if(N.map&&(n.spotLightMap[M]=N.map,M++,q.updateMatrices(N),N.castShadow&&E++),n.spotLightMatrix[x]=q.matrix,N.castShadow){let k=e.get(N);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=O,v++}x++}else if(N.isRectAreaLight){let H=t.get(N);H.color.copy(U).multiplyScalar(P),H.halfWidth.set(N.width*.5,0,0),H.halfHeight.set(0,N.height*.5,0),n.rectArea[g]=H,g++}else if(N.isPointLight){let H=t.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),H.distance=N.distance,H.decay=N.decay,N.castShadow){let q=N.shadow,k=e.get(N);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,k.shadowCameraNear=q.camera.near,k.shadowCameraFar=q.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=N.shadow.matrix,_++}n.point[m]=H,m++}else if(N.isHemisphereLight){let H=t.get(N);H.skyColor.copy(N.color).multiplyScalar(P),H.groundColor.copy(N.groundColor).multiplyScalar(P),n.hemi[p]=H,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==_||C.numSpotShadows!==v||C.numSpotMaps!==M||C.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+M-E,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,C.directionalLength=d,C.pointLength=m,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=_,C.numSpotShadows=v,C.numSpotMaps=M,C.numLightProbes=A,n.version=v2++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let _=c[p];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function nm(i){let t=new _2(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function b2(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new nm(i),t.set(s,[a])):r>=o.length?(a=new nm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var M2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function S2(i,t,e){let n=new Bo,s=new Dt,r=new Dt,o=new Ie,a=new Dl({depthPacking:mp}),l=new Ul,c={},h=e.maxTextureSize,u={[Us]:Yn,[Yn]:Us,[on]:on},f=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:M2,fragmentShader:w2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Oe;m.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new be(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fc;let p=this.type;this.render=function(E,A,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let w=i.getRenderTarget(),S=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),U=i.state;U.setBlending(zs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let P=p!==xs&&this.type===xs,L=p===xs&&this.type!==xs;for(let O=0,H=E.length;O<H;O++){let q=E[O],k=q.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let tt=k.getFrameExtents();if(s.multiply(tt),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,k.mapSize.y=r.y)),k.map===null||P===!0||L===!0){let ut=this.type!==xs?{minFilter:Qn,magFilter:Qn}:{};k.map!==null&&k.map.dispose(),k.map=new _i(s.x,s.y,ut),k.map.texture.name=q.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let ht=k.getViewportCount();for(let ut=0;ut<ht;ut++){let St=k.getViewport(ut);o.set(r.x*St.x,r.y*St.y,r.x*St.z,r.y*St.w),U.viewport(o),k.updateMatrices(q,ut),n=k.getFrustum(),v(A,C,k.camera,q,this.type)}k.isPointLightShadow!==!0&&this.type===xs&&y(k,C),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,S,N)};function y(E,A){let C=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new _i(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,C,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,C,d,x,null)}function _(E,A,C,w){let S=null,N=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)S=N;else if(S=C.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let U=S.uuid,P=A.uuid,L=c[U];L===void 0&&(L={},c[U]=L);let O=L[P];O===void 0&&(O=S.clone(),L[P]=O,A.addEventListener("dispose",M)),S=O}if(S.visible=A.visible,S.wireframe=A.wireframe,w===xs?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let U=i.properties.get(S);U.light=C}return S}function v(E,A,C,w,S){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===xs)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let P=t.update(E),L=E.material;if(Array.isArray(L)){let O=P.groups;for(let H=0,q=O.length;H<q;H++){let k=O[H],tt=L[k.materialIndex];if(tt&&tt.visible){let ht=_(E,tt,w,S);E.onBeforeShadow(i,E,A,C,P,ht,k),i.renderBufferDirect(C,null,P,ht,E,k),E.onAfterShadow(i,E,A,C,P,ht,k)}}}else if(L.visible){let O=_(E,L,w,S);E.onBeforeShadow(i,E,A,C,P,O,null),i.renderBufferDirect(C,null,P,O,E,null),E.onAfterShadow(i,E,A,C,P,O,null)}}let U=E.children;for(let P=0,L=U.length;P<L;P++)v(U[P],A,C,w,S)}function M(E){E.target.removeEventListener("dispose",M);for(let C in c){let w=c[C],S=E.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var T2={[ql]:Yl,[Zl]:Kl,[Jl]:jl,[Fr]:$l,[Yl]:ql,[Kl]:Zl,[jl]:Jl,[$l]:Fr};function E2(i,t){function e(){let W=!1,wt=new Ie,Lt=null,Nt=new Ie(0,0,0,0);return{setMask:function(bt){Lt!==bt&&!W&&(i.colorMask(bt,bt,bt,bt),Lt=bt)},setLocked:function(bt){W=bt},setClear:function(bt,dt,Ht,re,_e){_e===!0&&(bt*=re,dt*=re,Ht*=re),wt.set(bt,dt,Ht,re),Nt.equals(wt)===!1&&(i.clearColor(bt,dt,Ht,re),Nt.copy(wt))},reset:function(){W=!1,Lt=null,Nt.set(-1,0,0,0)}}}function n(){let W=!1,wt=!1,Lt=null,Nt=null,bt=null;return{setReversed:function(dt){if(wt!==dt){let Ht=t.get("EXT_clip_control");dt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),wt=dt;let re=bt;bt=null,this.setClear(re)}},getReversed:function(){return wt},setTest:function(dt){dt?ct(i.DEPTH_TEST):Ct(i.DEPTH_TEST)},setMask:function(dt){Lt!==dt&&!W&&(i.depthMask(dt),Lt=dt)},setFunc:function(dt){if(wt&&(dt=T2[dt]),Nt!==dt){switch(dt){case ql:i.depthFunc(i.NEVER);break;case Yl:i.depthFunc(i.ALWAYS);break;case Zl:i.depthFunc(i.LESS);break;case Fr:i.depthFunc(i.LEQUAL);break;case Jl:i.depthFunc(i.EQUAL);break;case $l:i.depthFunc(i.GEQUAL);break;case Kl:i.depthFunc(i.GREATER);break;case jl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Nt=dt}},setLocked:function(dt){W=dt},setClear:function(dt){bt!==dt&&(wt&&(dt=1-dt),i.clearDepth(dt),bt=dt)},reset:function(){W=!1,Lt=null,Nt=null,bt=null,wt=!1}}}function s(){let W=!1,wt=null,Lt=null,Nt=null,bt=null,dt=null,Ht=null,re=null,_e=null;return{setTest:function(ue){W||(ue?ct(i.STENCIL_TEST):Ct(i.STENCIL_TEST))},setMask:function(ue){wt!==ue&&!W&&(i.stencilMask(ue),wt=ue)},setFunc:function(ue,ze,bn){(Lt!==ue||Nt!==ze||bt!==bn)&&(i.stencilFunc(ue,ze,bn),Lt=ue,Nt=ze,bt=bn)},setOp:function(ue,ze,bn){(dt!==ue||Ht!==ze||re!==bn)&&(i.stencilOp(ue,ze,bn),dt=ue,Ht=ze,re=bn)},setLocked:function(ue){W=ue},setClear:function(ue){_e!==ue&&(i.clearStencil(ue),_e=ue)},reset:function(){W=!1,wt=null,Lt=null,Nt=null,bt=null,dt=null,Ht=null,re=null,_e=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,_=null,v=null,M=null,E=null,A=new jt(0,0,0),C=0,w=!1,S=null,N=null,U=null,P=null,L=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,q=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(k)[1]),H=q>=1):k.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),H=q>=2);let tt=null,ht={},ut=i.getParameter(i.SCISSOR_BOX),St=i.getParameter(i.VIEWPORT),Tt=new Ie().fromArray(ut),Xt=new Ie().fromArray(St);function pt(W,wt,Lt,Nt){let bt=new Uint8Array(4),dt=i.createTexture();i.bindTexture(W,dt),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<Lt;Ht++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(wt,0,i.RGBA,1,1,Nt,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(wt+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return dt}let J={};J[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(i.DEPTH_TEST),o.setFunc(Fr),ee(!1),Rt(E0),ct(i.CULL_FACE),Ut(zs);function ct(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function Ct(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function kt(W,wt){return u[W]!==wt?(i.bindFramebuffer(W,wt),u[W]=wt,W===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=wt),W===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=wt),!0):!1}function Mt(W,wt){let Lt=d,Nt=!1;if(W){Lt=f.get(wt),Lt===void 0&&(Lt=[],f.set(wt,Lt));let bt=W.textures;if(Lt.length!==bt.length||Lt[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Ht=bt.length;dt<Ht;dt++)Lt[dt]=i.COLOR_ATTACHMENT0+dt;Lt.length=bt.length,Nt=!0}}else Lt[0]!==i.BACK&&(Lt[0]=i.BACK,Nt=!0);Nt&&i.drawBuffers(Lt)}function $t(W){return m!==W?(i.useProgram(W),m=W,!0):!1}let me={[ar]:i.FUNC_ADD,[Vd]:i.FUNC_SUBTRACT,[Hd]:i.FUNC_REVERSE_SUBTRACT};me[Gd]=i.MIN,me[Wd]=i.MAX;let V={[Xd]:i.ZERO,[qd]:i.ONE,[Yd]:i.SRC_COLOR,[vl]:i.SRC_ALPHA,[Qd]:i.SRC_ALPHA_SATURATE,[Kd]:i.DST_COLOR,[Jd]:i.DST_ALPHA,[Zd]:i.ONE_MINUS_SRC_COLOR,[yl]:i.ONE_MINUS_SRC_ALPHA,[jd]:i.ONE_MINUS_DST_COLOR,[$d]:i.ONE_MINUS_DST_ALPHA,[tp]:i.CONSTANT_COLOR,[ep]:i.ONE_MINUS_CONSTANT_COLOR,[np]:i.CONSTANT_ALPHA,[ip]:i.ONE_MINUS_CONSTANT_ALPHA};function Ut(W,wt,Lt,Nt,bt,dt,Ht,re,_e,ue){if(W===zs){x===!0&&(Ct(i.BLEND),x=!1);return}if(x===!1&&(ct(i.BLEND),x=!0),W!==Bd){if(W!==g||ue!==w){if((p!==ar||v!==ar)&&(i.blendEquation(i.FUNC_ADD),p=ar,v=ar),ue)switch(W){case Ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ui:i.blendFunc(i.ONE,i.ONE);break;case A0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case C0:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case A0:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case C0:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}y=null,_=null,M=null,E=null,A.set(0,0,0),C=0,g=W,w=ue}return}bt=bt||wt,dt=dt||Lt,Ht=Ht||Nt,(wt!==p||bt!==v)&&(i.blendEquationSeparate(me[wt],me[bt]),p=wt,v=bt),(Lt!==y||Nt!==_||dt!==M||Ht!==E)&&(i.blendFuncSeparate(V[Lt],V[Nt],V[dt],V[Ht]),y=Lt,_=Nt,M=dt,E=Ht),(re.equals(A)===!1||_e!==C)&&(i.blendColor(re.r,re.g,re.b,_e),A.copy(re),C=_e),g=W,w=!1}function se(W,wt){W.side===on?Ct(i.CULL_FACE):ct(i.CULL_FACE);let Lt=W.side===Yn;wt&&(Lt=!Lt),ee(Lt),W.blending===Ur&&W.transparent===!1?Ut(zs):Ut(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let Nt=W.stencilWrite;a.setTest(Nt),Nt&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Pt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):Ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function ee(W){S!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),S=W)}function Rt(W){W!==kd?(ct(i.CULL_FACE),W!==N&&(W===E0?i.cullFace(i.BACK):W===Od?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ct(i.CULL_FACE),N=W}function Ot(W){W!==U&&(H&&i.lineWidth(W),U=W)}function Pt(W,wt,Lt){W?(ct(i.POLYGON_OFFSET_FILL),(P!==wt||L!==Lt)&&(i.polygonOffset(wt,Lt),P=wt,L=Lt)):Ct(i.POLYGON_OFFSET_FILL)}function Kt(W){W?ct(i.SCISSOR_TEST):Ct(i.SCISSOR_TEST)}function ne(W){W===void 0&&(W=i.TEXTURE0+O-1),tt!==W&&(i.activeTexture(W),tt=W)}function Te(W,wt,Lt){Lt===void 0&&(tt===null?Lt=i.TEXTURE0+O-1:Lt=tt);let Nt=ht[Lt];Nt===void 0&&(Nt={type:void 0,texture:void 0},ht[Lt]=Nt),(Nt.type!==W||Nt.texture!==wt)&&(tt!==Lt&&(i.activeTexture(Lt),tt=Lt),i.bindTexture(W,wt||J[W]),Nt.type=W,Nt.texture=wt)}function D(){let W=ht[tt];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function G(){try{i.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function K(){try{i.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Y(){try{i.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function et(){try{i.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function lt(){try{i.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Q(){try{i.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function nt(){try{i.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ft(W){Tt.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),Tt.copy(W))}function Et(W){Xt.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),Xt.copy(W))}function At(W,wt){let Lt=c.get(wt);Lt===void 0&&(Lt=new WeakMap,c.set(wt,Lt));let Nt=Lt.get(W);Nt===void 0&&(Nt=i.getUniformBlockIndex(wt,W.name),Lt.set(W,Nt))}function yt(W,wt){let Nt=c.get(wt).get(W);l.get(wt)!==Nt&&(i.uniformBlockBinding(wt,Nt,W.__bindingPointIndex),l.set(wt,Nt))}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},tt=null,ht={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,_=null,v=null,M=null,E=null,A=new jt(0,0,0),C=0,w=!1,S=null,N=null,U=null,P=null,L=null,Tt.set(0,0,i.canvas.width,i.canvas.height),Xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:Ct,bindFramebuffer:kt,drawBuffers:Mt,useProgram:$t,setBlending:Ut,setMaterial:se,setFlipSided:ee,setCullFace:Rt,setLineWidth:Ot,setPolygonOffset:Pt,setScissorTest:Kt,activeTexture:ne,bindTexture:Te,unbindTexture:D,compressedTexImage2D:b,compressedTexImage3D:F,texImage2D:Q,texImage3D:nt,updateUBOMapping:At,uniformBlockBinding:yt,texStorage2D:et,texStorage3D:lt,texSubImage2D:G,texSubImage3D:K,compressedTexSubImage2D:X,compressedTexSubImage3D:Y,scissor:ft,viewport:Et,reset:qt}}function A2(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,b){return d?new OffscreenCanvas(D,b):za("canvas")}function x(D,b,F){let G=1,K=Te(D);if((K.width>F||K.height>F)&&(G=F/Math.max(K.width,K.height)),G<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let X=Math.floor(G*K.width),Y=Math.floor(G*K.height);u===void 0&&(u=m(X,Y));let et=b?m(X,Y):u;return et.width=X,et.height=Y,et.getContext("2d").drawImage(D,0,0,X,Y),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+X+"x"+Y+")."),et}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),D;return D}function g(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(D,b,F,G,K=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let X=b;if(b===i.RED&&(F===i.FLOAT&&(X=i.R32F),F===i.HALF_FLOAT&&(X=i.R16F),F===i.UNSIGNED_BYTE&&(X=i.R8)),b===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.R8UI),F===i.UNSIGNED_SHORT&&(X=i.R16UI),F===i.UNSIGNED_INT&&(X=i.R32UI),F===i.BYTE&&(X=i.R8I),F===i.SHORT&&(X=i.R16I),F===i.INT&&(X=i.R32I)),b===i.RG&&(F===i.FLOAT&&(X=i.RG32F),F===i.HALF_FLOAT&&(X=i.RG16F),F===i.UNSIGNED_BYTE&&(X=i.RG8)),b===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RG8UI),F===i.UNSIGNED_SHORT&&(X=i.RG16UI),F===i.UNSIGNED_INT&&(X=i.RG32UI),F===i.BYTE&&(X=i.RG8I),F===i.SHORT&&(X=i.RG16I),F===i.INT&&(X=i.RG32I)),b===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RGB8UI),F===i.UNSIGNED_SHORT&&(X=i.RGB16UI),F===i.UNSIGNED_INT&&(X=i.RGB32UI),F===i.BYTE&&(X=i.RGB8I),F===i.SHORT&&(X=i.RGB16I),F===i.INT&&(X=i.RGB32I)),b===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),F===i.UNSIGNED_INT&&(X=i.RGBA32UI),F===i.BYTE&&(X=i.RGBA8I),F===i.SHORT&&(X=i.RGBA16I),F===i.INT&&(X=i.RGBA32I)),b===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),b===i.RGBA){let Y=K?ka:Fe.getTransfer(G);F===i.FLOAT&&(X=i.RGBA32F),F===i.HALF_FLOAT&&(X=i.RGBA16F),F===i.UNSIGNED_BYTE&&(X=Y===Ye?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function v(D,b){let F;return D?b===null||b===vs||b===Yo?F=i.DEPTH24_STENCIL8:b===Gi?F=i.DEPTH32F_STENCIL8:b===qo&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===vs||b===Yo?F=i.DEPTH_COMPONENT24:b===Gi?F=i.DEPTH_COMPONENT32F:b===qo&&(F=i.DEPTH_COMPONENT16),F}function M(D,b){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==Qn&&D.minFilter!==Cn?Math.log2(Math.max(b.width,b.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?b.mipmaps.length:1}function E(D){let b=D.target;b.removeEventListener("dispose",E),C(b),b.isVideoTexture&&h.delete(b)}function A(D){let b=D.target;b.removeEventListener("dispose",A),S(b)}function C(D){let b=n.get(D);if(b.__webglInit===void 0)return;let F=D.source,G=f.get(F);if(G){let K=G[b.__cacheKey];K.usedTimes--,K.usedTimes===0&&w(D),Object.keys(G).length===0&&f.delete(F)}n.remove(D)}function w(D){let b=n.get(D);i.deleteTexture(b.__webglTexture);let F=D.source,G=f.get(F);delete G[b.__cacheKey],o.memory.textures--}function S(D){let b=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(b.__webglFramebuffer[G]))for(let K=0;K<b.__webglFramebuffer[G].length;K++)i.deleteFramebuffer(b.__webglFramebuffer[G][K]);else i.deleteFramebuffer(b.__webglFramebuffer[G]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[G])}else{if(Array.isArray(b.__webglFramebuffer))for(let G=0;G<b.__webglFramebuffer.length;G++)i.deleteFramebuffer(b.__webglFramebuffer[G]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let G=0;G<b.__webglColorRenderbuffer.length;G++)b.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[G]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let F=D.textures;for(let G=0,K=F.length;G<K;G++){let X=n.get(F[G]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(F[G])}n.remove(D)}let N=0;function U(){N=0}function P(){let D=N;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),N+=1,D}function L(D){let b=[];return b.push(D.wrapS),b.push(D.wrapT),b.push(D.wrapR||0),b.push(D.magFilter),b.push(D.minFilter),b.push(D.anisotropy),b.push(D.internalFormat),b.push(D.format),b.push(D.type),b.push(D.generateMipmaps),b.push(D.premultiplyAlpha),b.push(D.flipY),b.push(D.unpackAlignment),b.push(D.colorSpace),b.join()}function O(D,b){let F=n.get(D);if(D.isVideoTexture&&Kt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&F.__version!==D.version){let G=D.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(F,D,b);return}}else D.isExternalTexture&&(F.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+b)}function H(D,b){let F=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&F.__version!==D.version){J(F,D,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+b)}function q(D,b){let F=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&F.__version!==D.version){J(F,D,b);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+b)}function k(D,b){let F=n.get(D);if(D.version>0&&F.__version!==D.version){ct(F,D,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+b)}let tt={[Oi]:i.REPEAT,[or]:i.CLAMP_TO_EDGE,[Lo]:i.MIRRORED_REPEAT},ht={[Qn]:i.NEAREST,[dp]:i.NEAREST_MIPMAP_NEAREST,[pc]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[ih]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},ut={[xp]:i.NEVER,[wp]:i.ALWAYS,[vp]:i.LESS,[k0]:i.LEQUAL,[yp]:i.EQUAL,[Mp]:i.GEQUAL,[_p]:i.GREATER,[bp]:i.NOTEQUAL};function St(D,b){if(b.type===Gi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Cn||b.magFilter===ih||b.magFilter===pc||b.magFilter===fi||b.minFilter===Cn||b.minFilter===ih||b.minFilter===pc||b.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,tt[b.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,tt[b.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,tt[b.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ht[b.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ht[b.minFilter]),b.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ut[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Qn||b.minFilter!==pc&&b.minFilter!==fi||b.type===Gi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Tt(D,b){let F=!1;D.__webglInit===void 0&&(D.__webglInit=!0,b.addEventListener("dispose",E));let G=b.source,K=f.get(G);K===void 0&&(K={},f.set(G,K));let X=L(b);if(X!==D.__cacheKey){K[X]===void 0&&(K[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),K[X].usedTimes++;let Y=K[D.__cacheKey];Y!==void 0&&(K[D.__cacheKey].usedTimes--,Y.usedTimes===0&&w(b)),D.__cacheKey=X,D.__webglTexture=K[X].texture}return F}function Xt(D,b,F){return Math.floor(Math.floor(D/F)/b)}function pt(D,b,F,G){let X=D.updateRanges;if(X.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,F,G,b.data);else{X.sort((nt,ft)=>nt.start-ft.start);let Y=0;for(let nt=1;nt<X.length;nt++){let ft=X[Y],Et=X[nt],At=ft.start+ft.count,yt=Xt(Et.start,b.width,4),qt=Xt(ft.start,b.width,4);Et.start<=At+1&&yt===qt&&Xt(Et.start+Et.count-1,b.width,4)===yt?ft.count=Math.max(ft.count,Et.start+Et.count-ft.start):(++Y,X[Y]=Et)}X.length=Y+1;let et=i.getParameter(i.UNPACK_ROW_LENGTH),lt=i.getParameter(i.UNPACK_SKIP_PIXELS),Q=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let nt=0,ft=X.length;nt<ft;nt++){let Et=X[nt],At=Math.floor(Et.start/4),yt=Math.ceil(Et.count/4),qt=At%b.width,W=Math.floor(At/b.width),wt=yt,Lt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qt),i.pixelStorei(i.UNPACK_SKIP_ROWS,W),e.texSubImage2D(i.TEXTURE_2D,0,qt,W,wt,Lt,F,G,b.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,et),i.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Q)}}function J(D,b,F){let G=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(G=i.TEXTURE_3D);let K=Tt(D,b),X=b.source;e.bindTexture(G,D.__webglTexture,i.TEXTURE0+F);let Y=n.get(X);if(X.version!==Y.__version||K===!0){e.activeTexture(i.TEXTURE0+F);let et=Fe.getPrimaries(Fe.workingColorSpace),lt=b.colorSpace===hs?null:Fe.getPrimaries(b.colorSpace),Q=b.colorSpace===hs||et===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let nt=x(b.image,!1,s.maxTextureSize);nt=ne(b,nt);let ft=r.convert(b.format,b.colorSpace),Et=r.convert(b.type),At=_(b.internalFormat,ft,Et,b.colorSpace,b.isVideoTexture);St(G,b);let yt,qt=b.mipmaps,W=b.isVideoTexture!==!0,wt=Y.__version===void 0||K===!0,Lt=X.dataReady,Nt=M(b,nt);if(b.isDepthTexture)At=v(b.format===Zo,b.type),wt&&(W?e.texStorage2D(i.TEXTURE_2D,1,At,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,At,nt.width,nt.height,0,ft,Et,null));else if(b.isDataTexture)if(qt.length>0){W&&wt&&e.texStorage2D(i.TEXTURE_2D,Nt,At,qt[0].width,qt[0].height);for(let bt=0,dt=qt.length;bt<dt;bt++)yt=qt[bt],W?Lt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,yt.width,yt.height,ft,Et,yt.data):e.texImage2D(i.TEXTURE_2D,bt,At,yt.width,yt.height,0,ft,Et,yt.data);b.generateMipmaps=!1}else W?(wt&&e.texStorage2D(i.TEXTURE_2D,Nt,At,nt.width,nt.height),Lt&&pt(b,nt,ft,Et)):e.texImage2D(i.TEXTURE_2D,0,At,nt.width,nt.height,0,ft,Et,nt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){W&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,At,qt[0].width,qt[0].height,nt.depth);for(let bt=0,dt=qt.length;bt<dt;bt++)if(yt=qt[bt],b.format!==di)if(ft!==null)if(W){if(Lt)if(b.layerUpdates.size>0){let Ht=X0(yt.width,yt.height,b.format,b.type);for(let re of b.layerUpdates){let _e=yt.data.subarray(re*Ht/yt.data.BYTES_PER_ELEMENT,(re+1)*Ht/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,re,yt.width,yt.height,1,ft,_e)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,yt.width,yt.height,nt.depth,ft,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,bt,At,yt.width,yt.height,nt.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,yt.width,yt.height,nt.depth,ft,Et,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,bt,At,yt.width,yt.height,nt.depth,0,ft,Et,yt.data)}else{W&&wt&&e.texStorage2D(i.TEXTURE_2D,Nt,At,qt[0].width,qt[0].height);for(let bt=0,dt=qt.length;bt<dt;bt++)yt=qt[bt],b.format!==di?ft!==null?W?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,bt,0,0,yt.width,yt.height,ft,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,bt,At,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?Lt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,yt.width,yt.height,ft,Et,yt.data):e.texImage2D(i.TEXTURE_2D,bt,At,yt.width,yt.height,0,ft,Et,yt.data)}else if(b.isDataArrayTexture)if(W){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,At,nt.width,nt.height,nt.depth),Lt)if(b.layerUpdates.size>0){let bt=X0(nt.width,nt.height,b.format,b.type);for(let dt of b.layerUpdates){let Ht=nt.data.subarray(dt*bt/nt.data.BYTES_PER_ELEMENT,(dt+1)*bt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,dt,nt.width,nt.height,1,ft,Et,Ht)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ft,Et,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,At,nt.width,nt.height,nt.depth,0,ft,Et,nt.data);else if(b.isData3DTexture)W?(wt&&e.texStorage3D(i.TEXTURE_3D,Nt,At,nt.width,nt.height,nt.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ft,Et,nt.data)):e.texImage3D(i.TEXTURE_3D,0,At,nt.width,nt.height,nt.depth,0,ft,Et,nt.data);else if(b.isFramebufferTexture){if(wt)if(W)e.texStorage2D(i.TEXTURE_2D,Nt,At,nt.width,nt.height);else{let bt=nt.width,dt=nt.height;for(let Ht=0;Ht<Nt;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,At,bt,dt,0,ft,Et,null),bt>>=1,dt>>=1}}else if(qt.length>0){if(W&&wt){let bt=Te(qt[0]);e.texStorage2D(i.TEXTURE_2D,Nt,At,bt.width,bt.height)}for(let bt=0,dt=qt.length;bt<dt;bt++)yt=qt[bt],W?Lt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,ft,Et,yt):e.texImage2D(i.TEXTURE_2D,bt,At,ft,Et,yt);b.generateMipmaps=!1}else if(W){if(wt){let bt=Te(nt);e.texStorage2D(i.TEXTURE_2D,Nt,At,bt.width,bt.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Et,nt)}else e.texImage2D(i.TEXTURE_2D,0,At,ft,Et,nt);g(b)&&p(G),Y.__version=X.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function ct(D,b,F){if(b.image.length!==6)return;let G=Tt(D,b),K=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+F);let X=n.get(K);if(K.version!==X.__version||G===!0){e.activeTexture(i.TEXTURE0+F);let Y=Fe.getPrimaries(Fe.workingColorSpace),et=b.colorSpace===hs?null:Fe.getPrimaries(b.colorSpace),lt=b.colorSpace===hs||Y===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Q=b.isCompressedTexture||b.image[0].isCompressedTexture,nt=b.image[0]&&b.image[0].isDataTexture,ft=[];for(let dt=0;dt<6;dt++)!Q&&!nt?ft[dt]=x(b.image[dt],!0,s.maxCubemapSize):ft[dt]=nt?b.image[dt].image:b.image[dt],ft[dt]=ne(b,ft[dt]);let Et=ft[0],At=r.convert(b.format,b.colorSpace),yt=r.convert(b.type),qt=_(b.internalFormat,At,yt,b.colorSpace),W=b.isVideoTexture!==!0,wt=X.__version===void 0||G===!0,Lt=K.dataReady,Nt=M(b,Et);St(i.TEXTURE_CUBE_MAP,b);let bt;if(Q){W&&wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,qt,Et.width,Et.height);for(let dt=0;dt<6;dt++){bt=ft[dt].mipmaps;for(let Ht=0;Ht<bt.length;Ht++){let re=bt[Ht];b.format!==di?At!==null?W?Lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht,0,0,re.width,re.height,At,re.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht,qt,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht,0,0,re.width,re.height,At,yt,re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht,qt,re.width,re.height,0,At,yt,re.data)}}}else{if(bt=b.mipmaps,W&&wt){bt.length>0&&Nt++;let dt=Te(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,qt,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(nt){W?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,ft[dt].width,ft[dt].height,At,yt,ft[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,qt,ft[dt].width,ft[dt].height,0,At,yt,ft[dt].data);for(let Ht=0;Ht<bt.length;Ht++){let _e=bt[Ht].image[dt].image;W?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht+1,0,0,_e.width,_e.height,At,yt,_e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht+1,qt,_e.width,_e.height,0,At,yt,_e.data)}}else{W?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,At,yt,ft[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,qt,At,yt,ft[dt]);for(let Ht=0;Ht<bt.length;Ht++){let re=bt[Ht];W?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht+1,0,0,At,yt,re.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht+1,qt,At,yt,re.image[dt])}}}g(b)&&p(i.TEXTURE_CUBE_MAP),X.__version=K.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function Ct(D,b,F,G,K,X){let Y=r.convert(F.format,F.colorSpace),et=r.convert(F.type),lt=_(F.internalFormat,Y,et,F.colorSpace),Q=n.get(b),nt=n.get(F);if(nt.__renderTarget=b,!Q.__hasExternalTextures){let ft=Math.max(1,b.width>>X),Et=Math.max(1,b.height>>X);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,X,lt,ft,Et,b.depth,0,Y,et,null):e.texImage2D(K,X,lt,ft,Et,0,Y,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Pt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,K,nt.__webglTexture,0,Ot(b)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,K,nt.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(D,b,F){if(i.bindRenderbuffer(i.RENDERBUFFER,D),b.depthBuffer){let G=b.depthTexture,K=G&&G.isDepthTexture?G.type:null,X=v(b.stencilBuffer,K),Y=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=Ot(b);Pt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et,X,b.width,b.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,et,X,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,X,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,D)}else{let G=b.textures;for(let K=0;K<G.length;K++){let X=G[K],Y=r.convert(X.format,X.colorSpace),et=r.convert(X.type),lt=_(X.internalFormat,Y,et,X.colorSpace),Q=Ot(b);F&&Pt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,lt,b.width,b.height):Pt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q,lt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,lt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(D,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=n.get(b.depthTexture);G.__renderTarget=b,(!G.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),O(b.depthTexture,0);let K=G.__webglTexture,X=Ot(b);if(b.depthTexture.format===Do)Pt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(b.depthTexture.format===Zo)Pt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function $t(D){let b=n.get(D),F=D.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==D.depthTexture){let G=D.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),G){let K=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,G.removeEventListener("dispose",K)};G.addEventListener("dispose",K),b.__depthDisposeCallback=K}b.__boundDepthTexture=G}if(D.depthTexture&&!b.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let G=D.texture.mipmaps;G&&G.length>0?Mt(b.__webglFramebuffer[0],D):Mt(b.__webglFramebuffer,D)}else if(F){b.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[G]),b.__webglDepthbuffer[G]===void 0)b.__webglDepthbuffer[G]=i.createRenderbuffer(),kt(b.__webglDepthbuffer[G],D,!1);else{let K=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,X)}}else{let G=D.texture.mipmaps;if(G&&G.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),kt(b.__webglDepthbuffer,D,!1);else{let K=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,X)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(D,b,F){let G=n.get(D);b!==void 0&&Ct(G.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&$t(D)}function V(D){let b=D.texture,F=n.get(D),G=n.get(b);D.addEventListener("dispose",A);let K=D.textures,X=D.isWebGLCubeRenderTarget===!0,Y=K.length>1;if(Y||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=b.version,o.memory.textures++),X){F.__webglFramebuffer=[];for(let et=0;et<6;et++)if(b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer[et]=[];for(let lt=0;lt<b.mipmaps.length;lt++)F.__webglFramebuffer[et][lt]=i.createFramebuffer()}else F.__webglFramebuffer[et]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer=[];for(let et=0;et<b.mipmaps.length;et++)F.__webglFramebuffer[et]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Y)for(let et=0,lt=K.length;et<lt;et++){let Q=n.get(K[et]);Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Pt(D)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let et=0;et<K.length;et++){let lt=K[et];F.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[et]);let Q=r.convert(lt.format,lt.colorSpace),nt=r.convert(lt.type),ft=_(lt.internalFormat,Q,nt,lt.colorSpace,D.isXRRenderTarget===!0),Et=Ot(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,ft,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,F.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),kt(F.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),St(i.TEXTURE_CUBE_MAP,b);for(let et=0;et<6;et++)if(b.mipmaps&&b.mipmaps.length>0)for(let lt=0;lt<b.mipmaps.length;lt++)Ct(F.__webglFramebuffer[et][lt],D,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,lt);else Ct(F.__webglFramebuffer[et],D,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);g(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Y){for(let et=0,lt=K.length;et<lt;et++){let Q=K[et],nt=n.get(Q),ft=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ft=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,nt.__webglTexture),St(ft,Q),Ct(F.__webglFramebuffer,D,Q,i.COLOR_ATTACHMENT0+et,ft,0),g(Q)&&p(ft)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(et=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,G.__webglTexture),St(et,b),b.mipmaps&&b.mipmaps.length>0)for(let lt=0;lt<b.mipmaps.length;lt++)Ct(F.__webglFramebuffer[lt],D,b,i.COLOR_ATTACHMENT0,et,lt);else Ct(F.__webglFramebuffer,D,b,i.COLOR_ATTACHMENT0,et,0);g(b)&&p(et),e.unbindTexture()}D.depthBuffer&&$t(D)}function Ut(D){let b=D.textures;for(let F=0,G=b.length;F<G;F++){let K=b[F];if(g(K)){let X=y(D),Y=n.get(K).__webglTexture;e.bindTexture(X,Y),p(X),e.unbindTexture()}}}let se=[],ee=[];function Rt(D){if(D.samples>0){if(Pt(D)===!1){let b=D.textures,F=D.width,G=D.height,K=i.COLOR_BUFFER_BIT,X=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=n.get(D),et=b.length>1;if(et)for(let Q=0;Q<b.length;Q++)e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer);let lt=D.texture.mipmaps;lt&&lt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let Q=0;Q<b.length;Q++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Q]);let nt=n.get(b[Q]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,nt,0)}i.blitFramebuffer(0,0,F,G,0,0,F,G,K,i.NEAREST),l===!0&&(se.length=0,ee.length=0,se.push(i.COLOR_ATTACHMENT0+Q),D.depthBuffer&&D.resolveDepthBuffer===!1&&(se.push(X),ee.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ee)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let Q=0;Q<b.length;Q++){e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Q]);let nt=n.get(b[Q]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let b=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ot(D){return Math.min(s.maxSamples,D.samples)}function Pt(D){let b=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Kt(D){let b=o.render.frame;h.get(D)!==b&&(h.set(D,b),D.update())}function ne(D,b){let F=D.colorSpace,G=D.format,K=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||F!==Nr&&F!==hs&&(Fe.getTransfer(F)===Ye?(G!==di||K!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),b}function Te(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=U,this.setTexture2D=O,this.setTexture2DArray=H,this.setTexture3D=q,this.setTextureCube=k,this.rebindTextures=me,this.setupRenderTarget=V,this.updateRenderTargetMipmap=Ut,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=Pt}function C2(i,t){function e(n,s=hs){let r,o=Fe.getTransfer(s);if(n===Pi)return i.UNSIGNED_BYTE;if(n===rh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===L0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===D0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===I0)return i.BYTE;if(n===P0)return i.SHORT;if(n===qo)return i.UNSIGNED_SHORT;if(n===sh)return i.INT;if(n===vs)return i.UNSIGNED_INT;if(n===Gi)return i.FLOAT;if(n===ys)return i.HALF_FLOAT;if(n===U0)return i.ALPHA;if(n===F0)return i.RGB;if(n===di)return i.RGBA;if(n===Do)return i.DEPTH_COMPONENT;if(n===Zo)return i.DEPTH_STENCIL;if(n===Jo)return i.RED;if(n===ah)return i.RED_INTEGER;if(n===N0)return i.RG;if(n===ch)return i.RG_INTEGER;if(n===lh)return i.RGBA_INTEGER;if(n===mc||n===gc||n===xc||n===vc)if(o===Ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===gc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===gc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hh||n===uh||n===fh||n===dh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ph||n===mh||n===gh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ph||n===mh)return o===Ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gh)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xh||n===vh||n===yh||n===_h||n===bh||n===Mh||n===wh||n===Sh||n===Th||n===Eh||n===Ah||n===Ch||n===Rh||n===Ih)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xh)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vh)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yh)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_h)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bh)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mh)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wh)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sh)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Th)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Eh)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ah)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ch)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rh)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ih)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ph||n===Lh||n===Dh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ph)return o===Ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uh||n===Fh||n===Nh||n===kh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var R2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,rf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Za(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new He({vertexShader:R2,fragmentShader:I2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},of=class extends Fs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new rf,p={},y=e.getContextAttributes(),_=null,v=null,M=[],E=[],A=new Dt,C=null,w=new An;w.viewport=new Ie;let S=new An;S.viewport=new Ie;let N=[w,S],U=new Xl,P=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ct=M[J];return ct===void 0&&(ct=new Oo,M[J]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(J){let ct=M[J];return ct===void 0&&(ct=new Oo,M[J]=ct),ct.getGripSpace()},this.getHand=function(J){let ct=M[J];return ct===void 0&&(ct=new Oo,M[J]=ct),ct.getHandSpace()};function O(J){let ct=E.indexOf(J.inputSource);if(ct===-1)return;let Ct=M[ct];Ct!==void 0&&(Ct.update(J.inputSource,J.frame,c||o),Ct.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",q);for(let J=0;J<M.length;J++){let ct=E[J];ct!==null&&(E[J]=null,M[J].disconnect(ct))}P=null,L=null,g.reset();for(let J in p)delete p[J];t.setRenderTarget(_),d=null,f=null,u=null,s=null,v=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",H),s.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,kt=null,Mt=null;y.depth&&(Mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=y.stencil?Zo:Do,kt=y.stencil?Yo:vs);let $t={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer($t),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new _i(f.textureWidth,f.textureHeight,{format:di,type:Pi,depthTexture:new Vr(f.textureWidth,f.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Ct={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new _i(d.framebufferWidth,d.framebufferHeight,{format:di,type:Pi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),pt.setContext(s),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(J){for(let ct=0;ct<J.removed.length;ct++){let Ct=J.removed[ct],kt=E.indexOf(Ct);kt>=0&&(E[kt]=null,M[kt].disconnect(Ct))}for(let ct=0;ct<J.added.length;ct++){let Ct=J.added[ct],kt=E.indexOf(Ct);if(kt===-1){for(let $t=0;$t<M.length;$t++)if($t>=E.length){E.push(Ct),kt=$t;break}else if(E[$t]===null){E[$t]=Ct,kt=$t;break}if(kt===-1)break}let Mt=M[kt];Mt&&Mt.connect(Ct)}}let k=new B,tt=new B;function ht(J,ct,Ct){k.setFromMatrixPosition(ct.matrixWorld),tt.setFromMatrixPosition(Ct.matrixWorld);let kt=k.distanceTo(tt),Mt=ct.projectionMatrix.elements,$t=Ct.projectionMatrix.elements,me=Mt[14]/(Mt[10]-1),V=Mt[14]/(Mt[10]+1),Ut=(Mt[9]+1)/Mt[5],se=(Mt[9]-1)/Mt[5],ee=(Mt[8]-1)/Mt[0],Rt=($t[8]+1)/$t[0],Ot=me*ee,Pt=me*Rt,Kt=kt/(-ee+Rt),ne=Kt*-ee;if(ct.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(ne),J.translateZ(Kt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Mt[10]===-1)J.projectionMatrix.copy(ct.projectionMatrix),J.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{let Te=me+Kt,D=V+Kt,b=Ot-ne,F=Pt+(kt-ne),G=Ut*V/D*Te,K=se*V/D*Te;J.projectionMatrix.makePerspective(b,F,G,K,Te,D),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ut(J,ct){ct===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ct.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ct=J.near,Ct=J.far;g.texture!==null&&(g.depthNear>0&&(ct=g.depthNear),g.depthFar>0&&(Ct=g.depthFar)),U.near=S.near=w.near=ct,U.far=S.far=w.far=Ct,(P!==U.near||L!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),P=U.near,L=U.far),U.layers.mask=J.layers.mask|6,w.layers.mask=U.layers.mask&3,S.layers.mask=U.layers.mask&5;let kt=J.parent,Mt=U.cameras;ut(U,kt);for(let $t=0;$t<Mt.length;$t++)ut(Mt[$t],kt);Mt.length===2?ht(U,w,S):U.projectionMatrix.copy(w.projectionMatrix),St(J,U,kt)};function St(J,ct,Ct){Ct===null?J.matrix.copy(ct.matrixWorld):(J.matrix.copy(Ct.matrixWorld),J.matrix.invert(),J.matrix.multiply(ct.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ct.projectionMatrix),J.projectionMatrixInverse.copy(ct.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Uo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(J){return p[J]};let Tt=null;function Xt(J,ct){if(h=ct.getViewerPose(c||o),m=ct,h!==null){let Ct=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let kt=!1;Ct.length!==U.cameras.length&&(U.cameras.length=0,kt=!0);for(let V=0;V<Ct.length;V++){let Ut=Ct[V],se=null;if(d!==null)se=d.getViewport(Ut);else{let Rt=u.getViewSubImage(f,Ut);se=Rt.viewport,V===0&&(t.setRenderTargetTextures(v,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(v))}let ee=N[V];ee===void 0&&(ee=new An,ee.layers.enable(V),ee.viewport=new Ie,N[V]=ee),ee.matrix.fromArray(Ut.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Ut.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(se.x,se.y,se.width,se.height),V===0&&(U.matrix.copy(ee.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),kt===!0&&U.cameras.push(ee)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let V=u.getDepthInformation(Ct[0]);V&&V.isValid&&V.texture&&g.init(V,s.renderState)}if(Mt&&Mt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let V=0;V<Ct.length;V++){let Ut=Ct[V].camera;if(Ut){let se=p[Ut];se||(se=new Za,p[Ut]=se);let ee=u.getCameraImage(Ut);se.sourceTexture=ee}}}}for(let Ct=0;Ct<M.length;Ct++){let kt=E[Ct],Mt=M[Ct];kt!==null&&Mt!==void 0&&Mt.update(kt,ct,c||o)}Tt&&Tt(J,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),m=null}let pt=new im;pt.setAnimationLoop(Xt),this.setAnimationLoop=function(J){Tt=J},this.dispose=function(){}}},$r=new mn,P2=new pe;function L2(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,V0(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Yn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Yn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),_=y.envMap,v=y.envMapRotation;_&&(g.envMap.value=_,$r.copy(v),$r.x*=-1,$r.y*=-1,$r.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&($r.y*=-1,$r.z*=-1),g.envMapRotation.value.setFromMatrix4(P2.makeRotationFromEuler($r)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=_*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function D2(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function c(y,_){let v=s[y.id];v===void 0&&(m(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",g));let M=_.program;n.updateUBOMapping(y,M);let E=t.render.frame;r[y.id]!==E&&(f(y),r[y.id]=E)}function h(y){let _=u();y.__bindingPointIndex=_;let v=i.createBuffer(),M=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=s[y.id],v=y.uniforms,M=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,A=v.length;E<A;E++){let C=Array.isArray(v[E])?v[E]:[v[E]];for(let w=0,S=C.length;w<S;w++){let N=C[w];if(d(N,E,w,M)===!0){let U=N.__offset,P=Array.isArray(N.value)?N.value:[N.value],L=0;for(let O=0;O<P.length;O++){let H=P[O],q=x(H);typeof H=="number"||typeof H=="boolean"?(N.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,U+L,N.__data)):H.isMatrix3?(N.__data[0]=H.elements[0],N.__data[1]=H.elements[1],N.__data[2]=H.elements[2],N.__data[3]=0,N.__data[4]=H.elements[3],N.__data[5]=H.elements[4],N.__data[6]=H.elements[5],N.__data[7]=0,N.__data[8]=H.elements[6],N.__data[9]=H.elements[7],N.__data[10]=H.elements[8],N.__data[11]=0):(H.toArray(N.__data,L),L+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,v,M){let E=y.value,A=_+"_"+v;if(M[A]===void 0)return typeof E=="number"||typeof E=="boolean"?M[A]=E:M[A]=E.clone(),!0;{let C=M[A];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return M[A]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function m(y){let _=y.uniforms,v=0,M=16;for(let A=0,C=_.length;A<C;A++){let w=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,N=w.length;S<N;S++){let U=w[S],P=Array.isArray(U.value)?U.value:[U.value];for(let L=0,O=P.length;L<O;L++){let H=P[L],q=x(H),k=v%M,tt=k%q.boundary,ht=k+tt;v+=tt,ht!==0&&M-ht<q.storage&&(v+=M-ht),U.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=q.storage}}}let E=v%M;return E>0&&(v+=M-E),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Gh=class{constructor(t={}){let{canvas:e=Sp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,M=!1;this._outputColorSpace=dn;let E=0,A=0,C=null,w=-1,S=null,N=new Ie,U=new Ie,P=null,L=new jt(0),O=0,H=e.width,q=e.height,k=1,tt=null,ht=null,ut=new Ie(0,0,H,q),St=new Ie(0,0,H,q),Tt=!1,Xt=new Bo,pt=!1,J=!1,ct=new pe,Ct=new B,kt=new Ie,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function me(){return C===null?k:1}let V=n;function Ut(I,$){return e.getContext(I,$)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Lt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),V===null){let $="webgl2";if(V=Ut($,I),V===null)throw Ut($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let se,ee,Rt,Ot,Pt,Kt,ne,Te,D,b,F,G,K,X,Y,et,lt,Q,nt,ft,Et,At,yt,qt;function W(){se=new Ky(V),se.init(),At=new C2(V,se),ee=new Wy(V,se,t,At),Rt=new E2(V,se),ee.reversedDepthBuffer&&f&&Rt.buffers.depth.setReversed(!0),Ot=new t_(V),Pt=new d2,Kt=new A2(V,se,Rt,Pt,ee,At,Ot),ne=new qy(v),Te=new $y(v),D=new ox(V),yt=new Hy(V,D),b=new jy(V,D,Ot,yt),F=new n_(V,b,D,Ot),nt=new e_(V,ee,Kt),et=new Xy(Pt),G=new f2(v,ne,Te,se,ee,yt,et),K=new L2(v,Pt),X=new m2,Y=new b2(se),Q=new Vy(v,ne,Te,Rt,F,d,l),lt=new S2(v,F,ee),qt=new D2(V,Ot,ee,Rt),ft=new Gy(V,se,Ot),Et=new Qy(V,se,Ot),Ot.programs=G.programs,v.capabilities=ee,v.extensions=se,v.properties=Pt,v.renderLists=X,v.shadowMap=lt,v.state=Rt,v.info=Ot}W();let wt=new of(v,V);this.xr=wt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let I=se.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=se.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(I){I!==void 0&&(k=I,this.setSize(H,q,!1))},this.getSize=function(I){return I.set(H,q)},this.setSize=function(I,$,it=!0){if(wt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=I,q=$,e.width=Math.floor(I*k),e.height=Math.floor($*k),it===!0&&(e.style.width=I+"px",e.style.height=$+"px"),this.setViewport(0,0,I,$)},this.getDrawingBufferSize=function(I){return I.set(H*k,q*k).floor()},this.setDrawingBufferSize=function(I,$,it){H=I,q=$,k=it,e.width=Math.floor(I*it),e.height=Math.floor($*it),this.setViewport(0,0,I,$)},this.getCurrentViewport=function(I){return I.copy(N)},this.getViewport=function(I){return I.copy(ut)},this.setViewport=function(I,$,it,st){I.isVector4?ut.set(I.x,I.y,I.z,I.w):ut.set(I,$,it,st),Rt.viewport(N.copy(ut).multiplyScalar(k).round())},this.getScissor=function(I){return I.copy(St)},this.setScissor=function(I,$,it,st){I.isVector4?St.set(I.x,I.y,I.z,I.w):St.set(I,$,it,st),Rt.scissor(U.copy(St).multiplyScalar(k).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(I){Rt.setScissorTest(Tt=I)},this.setOpaqueSort=function(I){tt=I},this.setTransparentSort=function(I){ht=I},this.getClearColor=function(I){return I.copy(Q.getClearColor())},this.setClearColor=function(){Q.setClearColor(...arguments)},this.getClearAlpha=function(){return Q.getClearAlpha()},this.setClearAlpha=function(){Q.setClearAlpha(...arguments)},this.clear=function(I=!0,$=!0,it=!0){let st=0;if(I){let j=!1;if(C!==null){let _t=C.texture.format;j=_t===lh||_t===ch||_t===ah}if(j){let _t=C.texture.type,Ft=_t===Pi||_t===vs||_t===qo||_t===Yo||_t===rh||_t===oh,Yt=Q.getClearColor(),Bt=Q.getClearAlpha(),oe=Yt.r,ce=Yt.g,Qt=Yt.b;Ft?(m[0]=oe,m[1]=ce,m[2]=Qt,m[3]=Bt,V.clearBufferuiv(V.COLOR,0,m)):(x[0]=oe,x[1]=ce,x[2]=Qt,x[3]=Bt,V.clearBufferiv(V.COLOR,0,x))}else st|=V.COLOR_BUFFER_BIT}$&&(st|=V.DEPTH_BUFFER_BIT),it&&(st|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Q.dispose(),X.dispose(),Y.dispose(),Pt.dispose(),ne.dispose(),Te.dispose(),F.dispose(),yt.dispose(),qt.dispose(),G.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",bn),wt.removeEventListener("sessionend",Be),Xe.stop()};function Lt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Nt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let I=Ot.autoReset,$=lt.enabled,it=lt.autoUpdate,st=lt.needsUpdate,j=lt.type;W(),Ot.autoReset=I,lt.enabled=$,lt.autoUpdate=it,lt.needsUpdate=st,lt.type=j}function bt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function dt(I){let $=I.target;$.removeEventListener("dispose",dt),Ht($)}function Ht(I){re(I),Pt.remove(I)}function re(I){let $=Pt.get(I).programs;$!==void 0&&($.forEach(function(it){G.releaseProgram(it)}),I.isShaderMaterial&&G.releaseShaderCache(I))}this.renderBufferDirect=function(I,$,it,st,j,_t){$===null&&($=Mt);let Ft=j.isMesh&&j.matrixWorld.determinant()<0,Yt=$n(I,$,it,st,j);Rt.setMaterial(st,Ft);let Bt=it.index,oe=1;if(st.wireframe===!0){if(Bt=b.getWireframeAttribute(it),Bt===void 0)return;oe=2}let ce=it.drawRange,Qt=it.attributes.position,ve=ce.start*oe,Ae=(ce.start+ce.count)*oe;_t!==null&&(ve=Math.max(ve,_t.start*oe),Ae=Math.min(Ae,(_t.start+_t.count)*oe)),Bt!==null?(ve=Math.max(ve,0),Ae=Math.min(Ae,Bt.count)):Qt!=null&&(ve=Math.max(ve,0),Ae=Math.min(Ae,Qt.count));let Ze=Ae-ve;if(Ze<0||Ze===1/0)return;yt.setup(j,st,Yt,it,Bt);let Ve,De=ft;if(Bt!==null&&(Ve=D.get(Bt),De=Et,De.setIndex(Ve)),j.isMesh)st.wireframe===!0?(Rt.setLineWidth(st.wireframeLinewidth*me()),De.setMode(V.LINES)):De.setMode(V.TRIANGLES);else if(j.isLine){let te=st.linewidth;te===void 0&&(te=1),Rt.setLineWidth(te*me()),j.isLineSegments?De.setMode(V.LINES):j.isLineLoop?De.setMode(V.LINE_LOOP):De.setMode(V.LINE_STRIP)}else j.isPoints?De.setMode(V.POINTS):j.isSprite&&De.setMode(V.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Fo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),De.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))De.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let te=j._multiDrawStarts,Gt=j._multiDrawCounts,Ee=j._multiDrawCount,Wn=Bt?D.get(Bt).bytesPerElement:1,Ji=Pt.get(st).currentProgram.getUniforms();for(let rn=0;rn<Ee;rn++)Ji.setValue(V,"_gl_DrawID",rn),De.render(te[rn]/Wn,Gt[rn])}else if(j.isInstancedMesh)De.renderInstances(ve,Ze,j.count);else if(it.isInstancedBufferGeometry){let te=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Gt=Math.min(it.instanceCount,te);De.renderInstances(ve,Ze,Gt)}else De.render(ve,Ze)};function _e(I,$,it){I.transparent===!0&&I.side===on&&I.forceSinglePass===!1?(I.side=Yn,I.needsUpdate=!0,sn(I,$,it),I.side=Us,I.needsUpdate=!0,sn(I,$,it),I.side=on):sn(I,$,it)}this.compile=function(I,$,it=null){it===null&&(it=I),p=Y.get(it),p.init($),_.push(p),it.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),I!==it&&I.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let st=new Set;return I.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let _t=j.material;if(_t)if(Array.isArray(_t))for(let Ft=0;Ft<_t.length;Ft++){let Yt=_t[Ft];_e(Yt,it,j),st.add(Yt)}else _e(_t,it,j),st.add(_t)}),p=_.pop(),st},this.compileAsync=function(I,$,it=null){let st=this.compile(I,$,it);return new Promise(j=>{function _t(){if(st.forEach(function(Ft){Pt.get(Ft).currentProgram.isReady()&&st.delete(Ft)}),st.size===0){j(I);return}setTimeout(_t,10)}se.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let ue=null;function ze(I){ue&&ue(I)}function bn(){Xe.stop()}function Be(){Xe.start()}let Xe=new im;Xe.setAnimationLoop(ze),typeof self<"u"&&Xe.setContext(self),this.setAnimationLoop=function(I){ue=I,wt.setAnimationLoop(I),I===null?Xe.stop():Xe.start()},wt.addEventListener("sessionstart",bn),wt.addEventListener("sessionend",Be),this.render=function(I,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(wt.cameraAutoUpdate===!0&&wt.updateCamera($),$=wt.getCamera()),I.isScene===!0&&I.onBeforeRender(v,I,$,C),p=Y.get(I,_.length),p.init($),_.push(p),ct.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),Xt.setFromProjectionMatrix(ct,is,$.reversedDepth),J=this.localClippingEnabled,pt=et.init(this.clippingPlanes,J),g=X.get(I,y.length),g.init(),y.push(g),wt.enabled===!0&&wt.isPresenting===!0){let _t=v.xr.getDepthSensingMesh();_t!==null&&Vn(_t,$,-1/0,v.sortObjects)}Vn(I,$,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(tt,ht),$t=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,$t&&Q.addToRenderList(g,I),this.info.render.frame++,pt===!0&&et.beginShadows();let it=p.state.shadowsArray;lt.render(it,I,$),pt===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();let st=g.opaque,j=g.transmissive;if(p.setupLights(),$.isArrayCamera){let _t=$.cameras;if(j.length>0)for(let Ft=0,Yt=_t.length;Ft<Yt;Ft++){let Bt=_t[Ft];fs(st,j,I,Bt)}$t&&Q.render(I);for(let Ft=0,Yt=_t.length;Ft<Yt;Ft++){let Bt=_t[Ft];ln(g,I,Bt,Bt.viewport)}}else j.length>0&&fs(st,j,I,$),$t&&Q.render(I),ln(g,I,$);C!==null&&A===0&&(Kt.updateMultisampleRenderTarget(C),Kt.updateRenderTargetMipmap(C)),I.isScene===!0&&I.onAfterRender(v,I,$),yt.resetDefaultState(),w=-1,S=null,_.pop(),_.length>0?(p=_[_.length-1],pt===!0&&et.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Vn(I,$,it,st){if(I.visible===!1)return;if(I.layers.test($.layers)){if(I.isGroup)it=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update($);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Xt.intersectsSprite(I)){st&&kt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ct);let Ft=F.update(I),Yt=I.material;Yt.visible&&g.push(I,Ft,Yt,it,kt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Xt.intersectsObject(I))){let Ft=F.update(I),Yt=I.material;if(st&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),kt.copy(I.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),kt.copy(Ft.boundingSphere.center)),kt.applyMatrix4(I.matrixWorld).applyMatrix4(ct)),Array.isArray(Yt)){let Bt=Ft.groups;for(let oe=0,ce=Bt.length;oe<ce;oe++){let Qt=Bt[oe],ve=Yt[Qt.materialIndex];ve&&ve.visible&&g.push(I,Ft,ve,it,kt.z,Qt)}}else Yt.visible&&g.push(I,Ft,Yt,it,kt.z,null)}}let _t=I.children;for(let Ft=0,Yt=_t.length;Ft<Yt;Ft++)Vn(_t[Ft],$,it,st)}function ln(I,$,it,st){let j=I.opaque,_t=I.transmissive,Ft=I.transparent;p.setupLightsView(it),pt===!0&&et.setGlobalState(v.clippingPlanes,it),st&&Rt.viewport(N.copy(st)),j.length>0&&vi(j,$,it),_t.length>0&&vi(_t,$,it),Ft.length>0&&vi(Ft,$,it),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function fs(I,$,it,st){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[st.id]===void 0&&(p.state.transmissionRenderTarget[st.id]=new _i(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?ys:Pi,minFilter:fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Fe.workingColorSpace}));let _t=p.state.transmissionRenderTarget[st.id],Ft=st.viewport||N;_t.setSize(Ft.z*v.transmissionResolutionScale,Ft.w*v.transmissionResolutionScale);let Yt=v.getRenderTarget(),Bt=v.getActiveCubeFace(),oe=v.getActiveMipmapLevel();v.setRenderTarget(_t),v.getClearColor(L),O=v.getClearAlpha(),O<1&&v.setClearColor(16777215,.5),v.clear(),$t&&Q.render(it);let ce=v.toneMapping;v.toneMapping=Bs;let Qt=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),p.setupLightsView(st),pt===!0&&et.setGlobalState(v.clippingPlanes,st),vi(I,it,st),Kt.updateMultisampleRenderTarget(_t),Kt.updateRenderTargetMipmap(_t),se.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let Ae=0,Ze=$.length;Ae<Ze;Ae++){let Ve=$[Ae],De=Ve.object,te=Ve.geometry,Gt=Ve.material,Ee=Ve.group;if(Gt.side===on&&De.layers.test(st.layers)){let Wn=Gt.side;Gt.side=Yn,Gt.needsUpdate=!0,Tr(De,it,st,te,Gt,Ee),Gt.side=Wn,Gt.needsUpdate=!0,ve=!0}}ve===!0&&(Kt.updateMultisampleRenderTarget(_t),Kt.updateRenderTargetMipmap(_t))}v.setRenderTarget(Yt,Bt,oe),v.setClearColor(L,O),Qt!==void 0&&(st.viewport=Qt),v.toneMapping=ce}function vi(I,$,it){let st=$.isScene===!0?$.overrideMaterial:null;for(let j=0,_t=I.length;j<_t;j++){let Ft=I[j],Yt=Ft.object,Bt=Ft.geometry,oe=Ft.group,ce=Ft.material;ce.allowOverride===!0&&st!==null&&(ce=st),Yt.layers.test(it.layers)&&Tr(Yt,$,it,Bt,ce,oe)}}function Tr(I,$,it,st,j,_t){I.onBeforeRender(v,$,it,st,j,_t),I.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),j.onBeforeRender(v,$,it,st,I,_t),j.transparent===!0&&j.side===on&&j.forceSinglePass===!1?(j.side=Yn,j.needsUpdate=!0,v.renderBufferDirect(it,$,st,j,I,_t),j.side=Us,j.needsUpdate=!0,v.renderBufferDirect(it,$,st,j,I,_t),j.side=on):v.renderBufferDirect(it,$,st,j,I,_t),I.onAfterRender(v,$,it,st,j,_t)}function sn(I,$,it){$.isScene!==!0&&($=Mt);let st=Pt.get(I),j=p.state.lights,_t=p.state.shadowsArray,Ft=j.state.version,Yt=G.getParameters(I,j.state,_t,$,it),Bt=G.getProgramCacheKey(Yt),oe=st.programs;st.environment=I.isMeshStandardMaterial?$.environment:null,st.fog=$.fog,st.envMap=(I.isMeshStandardMaterial?Te:ne).get(I.envMap||st.environment),st.envMapRotation=st.environment!==null&&I.envMap===null?$.environmentRotation:I.envMapRotation,oe===void 0&&(I.addEventListener("dispose",dt),oe=new Map,st.programs=oe);let ce=oe.get(Bt);if(ce!==void 0){if(st.currentProgram===ce&&st.lightsStateVersion===Ft)return Gn(I,Yt),ce}else Yt.uniforms=G.getUniforms(I),I.onBeforeCompile(Yt,v),ce=G.acquireProgram(Yt,Bt),oe.set(Bt,ce),st.uniforms=Yt.uniforms;let Qt=st.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Qt.clippingPlanes=et.uniform),Gn(I,Yt),st.needsLights=Er(I),st.lightsStateVersion=Ft,st.needsLights&&(Qt.ambientLightColor.value=j.state.ambient,Qt.lightProbe.value=j.state.probe,Qt.directionalLights.value=j.state.directional,Qt.directionalLightShadows.value=j.state.directionalShadow,Qt.spotLights.value=j.state.spot,Qt.spotLightShadows.value=j.state.spotShadow,Qt.rectAreaLights.value=j.state.rectArea,Qt.ltc_1.value=j.state.rectAreaLTC1,Qt.ltc_2.value=j.state.rectAreaLTC2,Qt.pointLights.value=j.state.point,Qt.pointLightShadows.value=j.state.pointShadow,Qt.hemisphereLights.value=j.state.hemi,Qt.directionalShadowMap.value=j.state.directionalShadowMap,Qt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Qt.spotShadowMap.value=j.state.spotShadowMap,Qt.spotLightMatrix.value=j.state.spotLightMatrix,Qt.spotLightMap.value=j.state.spotLightMap,Qt.pointShadowMap.value=j.state.pointShadowMap,Qt.pointShadowMatrix.value=j.state.pointShadowMatrix),st.currentProgram=ce,st.uniformsList=null,ce}function Hn(I){if(I.uniformsList===null){let $=I.currentProgram.getUniforms();I.uniformsList=Qo.seqWithValue($.seq,I.uniforms)}return I.uniformsList}function Gn(I,$){let it=Pt.get(I);it.outputColorSpace=$.outputColorSpace,it.batching=$.batching,it.batchingColor=$.batchingColor,it.instancing=$.instancing,it.instancingColor=$.instancingColor,it.instancingMorph=$.instancingMorph,it.skinning=$.skinning,it.morphTargets=$.morphTargets,it.morphNormals=$.morphNormals,it.morphColors=$.morphColors,it.morphTargetsCount=$.morphTargetsCount,it.numClippingPlanes=$.numClippingPlanes,it.numIntersection=$.numClipIntersection,it.vertexAlphas=$.vertexAlphas,it.vertexTangents=$.vertexTangents,it.toneMapping=$.toneMapping}function $n(I,$,it,st,j){$.isScene!==!0&&($=Mt),Kt.resetTextureUnits();let _t=$.fog,Ft=st.isMeshStandardMaterial?$.environment:null,Yt=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Nr,Bt=(st.isMeshStandardMaterial?Te:ne).get(st.envMap||Ft),oe=st.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,ce=!!it.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Qt=!!it.morphAttributes.position,ve=!!it.morphAttributes.normal,Ae=!!it.morphAttributes.color,Ze=Bs;st.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ze=v.toneMapping);let Ve=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,De=Ve!==void 0?Ve.length:0,te=Pt.get(st),Gt=p.state.lights;if(pt===!0&&(J===!0||I!==S)){let T=I===S&&st.id===w;et.setState(st,I,T)}let Ee=!1;st.version===te.__version?(te.needsLights&&te.lightsStateVersion!==Gt.state.version||te.outputColorSpace!==Yt||j.isBatchedMesh&&te.batching===!1||!j.isBatchedMesh&&te.batching===!0||j.isBatchedMesh&&te.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&te.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&te.instancing===!1||!j.isInstancedMesh&&te.instancing===!0||j.isSkinnedMesh&&te.skinning===!1||!j.isSkinnedMesh&&te.skinning===!0||j.isInstancedMesh&&te.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&te.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&te.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&te.instancingMorph===!1&&j.morphTexture!==null||te.envMap!==Bt||st.fog===!0&&te.fog!==_t||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==et.numPlanes||te.numIntersection!==et.numIntersection)||te.vertexAlphas!==oe||te.vertexTangents!==ce||te.morphTargets!==Qt||te.morphNormals!==ve||te.morphColors!==Ae||te.toneMapping!==Ze||te.morphTargetsCount!==De)&&(Ee=!0):(Ee=!0,te.__version=st.version);let Wn=te.currentProgram;Ee===!0&&(Wn=sn(st,$,j));let Ji=!1,rn=!1,Mn=!1,Re=Wn.getUniforms(),Fn=te.uniforms;if(Rt.useProgram(Wn.program)&&(Ji=!0,rn=!0,Mn=!0),st.id!==w&&(w=st.id,rn=!0),Ji||S!==I){Rt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Re.setValue(V,"projectionMatrix",I.projectionMatrix),Re.setValue(V,"viewMatrix",I.matrixWorldInverse);let R=Re.map.cameraPosition;R!==void 0&&R.setValue(V,Ct.setFromMatrixPosition(I.matrixWorld)),ee.logarithmicDepthBuffer&&Re.setValue(V,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Re.setValue(V,"isOrthographic",I.isOrthographicCamera===!0),S!==I&&(S=I,rn=!0,Mn=!0)}if(j.isSkinnedMesh){Re.setOptional(V,j,"bindMatrix"),Re.setOptional(V,j,"bindMatrixInverse");let T=j.skeleton;T&&(T.boneTexture===null&&T.computeBoneTexture(),Re.setValue(V,"boneTexture",T.boneTexture,Kt))}j.isBatchedMesh&&(Re.setOptional(V,j,"batchingTexture"),Re.setValue(V,"batchingTexture",j._matricesTexture,Kt),Re.setOptional(V,j,"batchingIdTexture"),Re.setValue(V,"batchingIdTexture",j._indirectTexture,Kt),Re.setOptional(V,j,"batchingColorTexture"),j._colorsTexture!==null&&Re.setValue(V,"batchingColorTexture",j._colorsTexture,Kt));let je=it.morphAttributes;if((je.position!==void 0||je.normal!==void 0||je.color!==void 0)&&nt.update(j,it,Wn),(rn||te.receiveShadow!==j.receiveShadow)&&(te.receiveShadow=j.receiveShadow,Re.setValue(V,"receiveShadow",j.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(Fn.envMap.value=Bt,Fn.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&$.environment!==null&&(Fn.envMapIntensity.value=$.environmentIntensity),rn&&(Re.setValue(V,"toneMappingExposure",v.toneMappingExposure),te.needsLights&&js(Fn,Mn),_t&&st.fog===!0&&K.refreshFogUniforms(Fn,_t),K.refreshMaterialUniforms(Fn,st,k,q,p.state.transmissionRenderTarget[I.id]),Qo.upload(V,Hn(te),Fn,Kt)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Qo.upload(V,Hn(te),Fn,Kt),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Re.setValue(V,"center",j.center),Re.setValue(V,"modelViewMatrix",j.modelViewMatrix),Re.setValue(V,"normalMatrix",j.normalMatrix),Re.setValue(V,"modelMatrix",j.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let T=st.uniformsGroups;for(let R=0,z=T.length;R<z;R++){let Z=T[R];qt.update(Z,Wn),qt.bind(Z,Wn)}}return Wn}function js(I,$){I.ambientLightColor.needsUpdate=$,I.lightProbe.needsUpdate=$,I.directionalLights.needsUpdate=$,I.directionalLightShadows.needsUpdate=$,I.pointLights.needsUpdate=$,I.pointLightShadows.needsUpdate=$,I.spotLights.needsUpdate=$,I.spotLightShadows.needsUpdate=$,I.rectAreaLights.needsUpdate=$,I.hemisphereLights.needsUpdate=$}function Er(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(I,$,it){let st=Pt.get(I);st.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),Pt.get(I.texture).__webglTexture=$,Pt.get(I.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:it,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,$){let it=Pt.get(I);it.__webglFramebuffer=$,it.__useDefaultFramebuffer=$===void 0};let ao=V.createFramebuffer();this.setRenderTarget=function(I,$=0,it=0){C=I,E=$,A=it;let st=!0,j=null,_t=!1,Ft=!1;if(I){let Bt=Pt.get(I);if(Bt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(V.FRAMEBUFFER,null),st=!1;else if(Bt.__webglFramebuffer===void 0)Kt.setupRenderTarget(I);else if(Bt.__hasExternalTextures)Kt.rebindTextures(I,Pt.get(I.texture).__webglTexture,Pt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Qt=I.depthTexture;if(Bt.__boundDepthTexture!==Qt){if(Qt!==null&&Pt.has(Qt)&&(I.width!==Qt.image.width||I.height!==Qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(I)}}let oe=I.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(Ft=!0);let ce=Pt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ce[$])?j=ce[$][it]:j=ce[$],_t=!0):I.samples>0&&Kt.useMultisampledRTT(I)===!1?j=Pt.get(I).__webglMultisampledFramebuffer:Array.isArray(ce)?j=ce[it]:j=ce,N.copy(I.viewport),U.copy(I.scissor),P=I.scissorTest}else N.copy(ut).multiplyScalar(k).floor(),U.copy(St).multiplyScalar(k).floor(),P=Tt;if(it!==0&&(j=ao),Rt.bindFramebuffer(V.FRAMEBUFFER,j)&&st&&Rt.drawBuffers(I,j),Rt.viewport(N),Rt.scissor(U),Rt.setScissorTest(P),_t){let Bt=Pt.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+$,Bt.__webglTexture,it)}else if(Ft){let Bt=$;for(let oe=0;oe<I.textures.length;oe++){let ce=Pt.get(I.textures[oe]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+oe,ce.__webglTexture,it,Bt)}}else if(I!==null&&it!==0){let Bt=Pt.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Bt.__webglTexture,it)}w=-1},this.readRenderTargetPixels=function(I,$,it,st,j,_t,Ft,Yt=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Pt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ft!==void 0&&(Bt=Bt[Ft]),Bt){Rt.bindFramebuffer(V.FRAMEBUFFER,Bt);try{let oe=I.textures[Yt],ce=oe.format,Qt=oe.type;if(!ee.textureFormatReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=I.width-st&&it>=0&&it<=I.height-j&&(I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Yt),V.readPixels($,it,st,j,At.convert(ce),At.convert(Qt),_t))}finally{let oe=C!==null?Pt.get(C).__webglFramebuffer:null;Rt.bindFramebuffer(V.FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(I,$,it,st,j,_t,Ft,Yt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Pt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ft!==void 0&&(Bt=Bt[Ft]),Bt)if($>=0&&$<=I.width-st&&it>=0&&it<=I.height-j){Rt.bindFramebuffer(V.FRAMEBUFFER,Bt);let oe=I.textures[Yt],ce=oe.format,Qt=oe.type;if(!ee.textureFormatReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,ve),V.bufferData(V.PIXEL_PACK_BUFFER,_t.byteLength,V.STREAM_READ),I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Yt),V.readPixels($,it,st,j,At.convert(ce),At.convert(Qt),0);let Ae=C!==null?Pt.get(C).__webglFramebuffer:null;Rt.bindFramebuffer(V.FRAMEBUFFER,Ae);let Ze=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Tp(V,Ze,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,ve),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,_t),V.deleteBuffer(ve),V.deleteSync(Ze),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,$=null,it=0){let st=Math.pow(2,-it),j=Math.floor(I.image.width*st),_t=Math.floor(I.image.height*st),Ft=$!==null?$.x:0,Yt=$!==null?$.y:0;Kt.setTexture2D(I,0),V.copyTexSubImage2D(V.TEXTURE_2D,it,0,0,Ft,Yt,j,_t),Rt.unbindTexture()};let hn=V.createFramebuffer(),ri=V.createFramebuffer();this.copyTextureToTexture=function(I,$,it=null,st=null,j=0,_t=null){_t===null&&(j!==0?(Fo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_t=j,j=0):_t=0);let Ft,Yt,Bt,oe,ce,Qt,ve,Ae,Ze,Ve=I.isCompressedTexture?I.mipmaps[_t]:I.image;if(it!==null)Ft=it.max.x-it.min.x,Yt=it.max.y-it.min.y,Bt=it.isBox3?it.max.z-it.min.z:1,oe=it.min.x,ce=it.min.y,Qt=it.isBox3?it.min.z:0;else{let je=Math.pow(2,-j);Ft=Math.floor(Ve.width*je),Yt=Math.floor(Ve.height*je),I.isDataArrayTexture?Bt=Ve.depth:I.isData3DTexture?Bt=Math.floor(Ve.depth*je):Bt=1,oe=0,ce=0,Qt=0}st!==null?(ve=st.x,Ae=st.y,Ze=st.z):(ve=0,Ae=0,Ze=0);let De=At.convert($.format),te=At.convert($.type),Gt;$.isData3DTexture?(Kt.setTexture3D($,0),Gt=V.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Kt.setTexture2DArray($,0),Gt=V.TEXTURE_2D_ARRAY):(Kt.setTexture2D($,0),Gt=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,$.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,$.unpackAlignment);let Ee=V.getParameter(V.UNPACK_ROW_LENGTH),Wn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Ji=V.getParameter(V.UNPACK_SKIP_PIXELS),rn=V.getParameter(V.UNPACK_SKIP_ROWS),Mn=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ve.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ve.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,oe),V.pixelStorei(V.UNPACK_SKIP_ROWS,ce),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Qt);let Re=I.isDataArrayTexture||I.isData3DTexture,Fn=$.isDataArrayTexture||$.isData3DTexture;if(I.isDepthTexture){let je=Pt.get(I),T=Pt.get($),R=Pt.get(je.__renderTarget),z=Pt.get(T.__renderTarget);Rt.bindFramebuffer(V.READ_FRAMEBUFFER,R.__webglFramebuffer),Rt.bindFramebuffer(V.DRAW_FRAMEBUFFER,z.__webglFramebuffer);for(let Z=0;Z<Bt;Z++)Re&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Pt.get(I).__webglTexture,j,Qt+Z),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Pt.get($).__webglTexture,_t,Ze+Z)),V.blitFramebuffer(oe,ce,Ft,Yt,ve,Ae,Ft,Yt,V.DEPTH_BUFFER_BIT,V.NEAREST);Rt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(j!==0||I.isRenderTargetTexture||Pt.has(I)){let je=Pt.get(I),T=Pt.get($);Rt.bindFramebuffer(V.READ_FRAMEBUFFER,hn),Rt.bindFramebuffer(V.DRAW_FRAMEBUFFER,ri);for(let R=0;R<Bt;R++)Re?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,je.__webglTexture,j,Qt+R):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,je.__webglTexture,j),Fn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,T.__webglTexture,_t,Ze+R):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,T.__webglTexture,_t),j!==0?V.blitFramebuffer(oe,ce,Ft,Yt,ve,Ae,Ft,Yt,V.COLOR_BUFFER_BIT,V.NEAREST):Fn?V.copyTexSubImage3D(Gt,_t,ve,Ae,Ze+R,oe,ce,Ft,Yt):V.copyTexSubImage2D(Gt,_t,ve,Ae,oe,ce,Ft,Yt);Rt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Fn?I.isDataTexture||I.isData3DTexture?V.texSubImage3D(Gt,_t,ve,Ae,Ze,Ft,Yt,Bt,De,te,Ve.data):$.isCompressedArrayTexture?V.compressedTexSubImage3D(Gt,_t,ve,Ae,Ze,Ft,Yt,Bt,De,Ve.data):V.texSubImage3D(Gt,_t,ve,Ae,Ze,Ft,Yt,Bt,De,te,Ve):I.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,_t,ve,Ae,Ft,Yt,De,te,Ve.data):I.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,_t,ve,Ae,Ve.width,Ve.height,De,Ve.data):V.texSubImage2D(V.TEXTURE_2D,_t,ve,Ae,Ft,Yt,De,te,Ve);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ee),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Wn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Ji),V.pixelStorei(V.UNPACK_SKIP_ROWS,rn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Mn),_t===0&&$.generateMipmaps&&V.generateMipmap(Gt),Rt.unbindTexture()},this.initRenderTarget=function(I){Pt.get(I).__webglFramebuffer===void 0&&Kt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Kt.setTextureCube(I,0):I.isData3DTexture?Kt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Kt.setTexture2DArray(I,0):Kt.setTexture2D(I,0),Rt.unbindTexture()},this.resetState=function(){E=0,A=0,C=null,Rt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return is}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Fe._getUnpackColorSpace()}};var cm=[];function ea(i,t=new On){let e=new Image;return e.decoding="async",e.src=i,cm.push(e.decode().then(()=>(t.image=e,t.needsUpdate=!0,t),()=>null)),t}async function lm(){let i=await Promise.all(cm.splice(0));if(i.includes(null))throw Error("Could not decode a scene texture");return i}var{PI:na,cos:qh,min:Zh,max:cf,exp:Yh}=Math,U2=i=>{let t=Zh(1,cf(0,i));return t*t*(3-2*t)},bc=.19,_c=.18,Xh=.59;function hm(i){let t=e=>e*e*e*(1-.5*e);return i<_c?_c*t(Math.max(i,0)/_c):i<Xh?i-_c*.5:.5*(1+Xh-_c)-(1-Xh)*t(Math.max(0,1-i)/(1-Xh))}function um(i,t){if(i<=0||t<=0)return 0;let e=1-i/bc;return(hm(e+t/bc)-hm(e))*bc/t}function fm(i,t,e,n){let s=1-Yh(-t*21),r=1-Yh(-t*8.5);i.vx+=(e-i.vx)*s,i.vz+=(n-i.vz)*s,i.bodyX+=(i.vx-i.bodyX)*r,i.bodyZ+=(i.vz-i.bodyZ)*r}function dm(){return{speed:0,vx:0,vz:0,bodyX:0,bodyZ:0,pace:0,step:0,run:0,groundedSpeed:0,footAge:1,landing:0,foot:1,limp:0,injury:0,badLeg:0}}function pm(i){i.limp<.08&&(i.badLeg=i.side>=0?1:-1),i.injury=cf(i.injury,Zh(8.5,3.7+2.9*i.force+.012*(100-i.hp)))}function mm(i,t,e){i.run+=((e?1:0)-i.run)*(1-Yh(-t*(e?5.7:8.2))),i.injury=cf(0,i.injury-t),i.limp=i.injury>0?Zh(U2(i.injury/2.45),i.limp+t*6):0;let n=(.5+.5*i.badLeg*qh(i.pace+1.02))**2,s=i.limp*(.105+.055*i.run+(.47+.04*i.run)*n);return(3.65+(6-3.65)*i.run)*(1-s)}function gm(i){i.footAge=0,i.landing=1,i.step=na*Math.ceil((i.pace+1.3)/na)}function xm(i,t,e){i.speed=e/3.65;let n=i.y===0&&i.dash<=0?i.speed:0;i.groundedSpeed+=(n-i.groundedSpeed)*(1-Yh(-t*16));let s=1+.135*i.limp*i.badLeg*Math.sin(i.pace);if(i.pace+=n*t*6.8*(1+.205*i.limp)*s/(1+.16*i.run),!(i.pace<=i.step||n<=.14))return i.footAge=0,i.landing=0,i.foot=qh(Math.floor(i.pace/na)*na)>0?1:-1,i.step=(Math.floor(i.pace/na)+1)*na,i.limp>.13&&i.foot===i.badLeg?"scuff":"step"}function vm(i){let t=i.limp*Zh(1,i.groundedSpeed*1.75),e=.5+.5*i.badLeg*qh(i.pace-.34),n=.5+.5*i.badLeg*qh(i.pace-.75);return{sag:t*e*e,tip:i.badLeg*t*(n*n-.16),weight:t}}var{sin:bs,cos:Mc,exp:Qr,hypot:F2,abs:uf,min:Jh,max:N2}=Math,pr=i=>Jh(1,N2(0,i)),lf=i=>{let t=pr(i);return t*t*(3-2*t)},hf=(i,t)=>Qr(-((i/t)**2));function ym(){return{frightTime:12,fright:0,shoulder:1,fear:0}}function _m(i,t,e){let n=i.p;n.frightTime=Jh(12,n.frightTime+t);let s=i.phase==="fight",r=0,o=0,a=1,l;for(let f of i.enemies){if(f.dead||f.ghost||f.spawn<=0)continue;let d=f.x-n.x,m=f.z-n.z,x=F2(d,m),g=f.lead&&!f.interrupted,p=f.type==="warden",y=f.opened&&!f.revealed&&f.spawn>=(g?.28:.39);if(y&&(f.revealed=!0),x>14||f.ambush&&!s)continue;let _=s&&f.rush>.43&&x<(p?5.8:4.25),v=s&&f.attack>0&&f.attack<.22,M=(_||v)&&!f.startled;if(M&&(f.startled=!0),!e(n,f))continue;let E=-(bs(n.yaw)*d+Mc(n.yaw)*m)/(x||1),A=(Mc(n.yaw)*d-bs(n.yaw)*m)/(x||1),C=pr(1-x/7.5);if(r+=C*Jh(1,f.spawn*2)*(p?.58:.36)*(_?1.4:1),!y&&!M||!(y&&(g||x<(p?13:9.4)))&&!M)continue;let S=y&&g?1:pr(.38+.35*C+(p?.21:0)+(E<.27?.18:0)+(M?.11:0));S>o&&(o=S,a=(uf(A)<.08?-n.shoulder:Math.sign(A))*(.71+.29*uf(A)),l=f)}l&&n.hp>0&&n.frightTime>4.65&&n.stunTime>.82&&!i.collapse&&n.dash<=0&&(n.fright=o,n.frightTime=0,n.shoulder=a,i.emit("flinch",{x:l.x,z:l.z,amount:.52+.48*o}));let c=pr((48-n.hp)/42),h=n.fright*Qr(-n.frightTime*1.26),u=pr(.47*Jh(1,r)+.92*h+.37*c+(i.collapse?.27:0)+.72*Qr(-n.stunTime*2.6));n.fear+=(u-n.fear)*(1-Qr(-t*(u>n.fear?13.5:2.1)))}function $h(i,t){let e=i.frightTime,n=i.fright*(hf(e-.127,.088)+.29*hf(e-.345,.085))*lf(e/.063),s=hf(i.stunTime-.111,.112)*lf(i.stunTime/.057),r=Mc(i.pace),o=bs(2*i.pace-.62),a=i.groundedSpeed,l=i.run,c=Qr(-i.footAge*15)*bs(37*i.footAge),h=i.foot===i.badLeg&&!i.landing,u=vm(i),f=c*(a*(1+i.limp*(h?-.65:.23))+.95*i.landing),d=i.react?lf((i.stunTime-.12)/.24):0,m=d*i.fright*(1-Qr(-e*46))*Qr(-e*6.6),x=m*(Mc(e*15.2)+.16*bs(e*37)),g=i.shoulder,p=d*u.sag,y=d*u.tip,_=d*a*(1-.43*i.limp),v=d*f,M=bs(i.pace+.43),E=Mc(i.yaw),A=bs(i.yaw),C=d*Math.tanh((E*i.bodyX-A*i.bodyZ)/4.9),w=d*Math.tanh(((i.vx-i.bodyX)*A+(i.vz-i.bodyZ)*E)/3.2),S=.032*C+_*(.021+.008*l)*M+.037*g*x+.056*y,N=t.drop+_*(.026+.016*l)*o-.043*v-.145*x-.134*p-.026*d*u.weight,U=t.yaw+.115*g*x+.009*y+_*(.0037*r+.0023*bs(3.07*i.pace)),P=t.pitch+.012*w+.103*x+.014*m*bs(e*42)+_*(.006+.0025*l)*o-.018*v-.031*p,L=t.roll-.026*C+.12*g*m*bs(16*e+.34)+_*(.012+.0055*l)*M+.009*v*r-.065*y,O=pr((.32+l*.38)*a),H=pr(.46*uf(f)+.46*O),q=pr(.97*n+.82*s+.25*H+.054*l*a+.065*i.fear);return{yaw:U,pitch:P,roll:L,drop:N,lean:S,blur:q,jerk:x,blink:n,shock:v,sag:p,tip:y}}var{cos:ni,sin:Un,max:us,min:Dn,hypot:Wi,abs:wc,PI:JS,random:Di}=Math,ie=(i,t,e)=>us(t,Dn(e,i)),gr=[-1,1].flatMap(i=>[-8,0,8].map(t=>({x:i*5.1,z:t,r:.98,h:15})).concat({x:i*2.68,z:7.6,r:.51,h:.72})),bm=[[-2,-9],[2,-9],[-8,-8],[8,-8],[8,2],[-8,2],[8,12],[-8,12],[0,13],[0,-9]],k2={monk:{hp:2,reach:1.55,damage:14,rate:.94,speed:1.56,height:2.15,r:.425,points:100},crawler:{hp:1,reach:1.44,damage:10,rate:.68,speed:3.13,height:1.12,r:.406,points:125},warden:{hp:5,reach:2.04,damage:25,rate:1.25,speed:1.14,height:2.8,r:.445,wide:.62,points:300}};function eo(i){if(i>39)return String(i);let t="";for(let[e,n]of[[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]])for(;i>=e;)t+=n,i-=e;return t}var Qh=.46,Mm=7.5,sa=1.65;function ff(i){let t=i.stunTime;if(!i.react||t>=1)return{pitch:0,yaw:0,roll:0,drop:0};let e=1.6*i.force*(1-Math.exp(-37*t))*Math.exp(-5.55*t),n=Math.cos(11.2*t),s=e*(n+.13*Un(34*t)),r=i.side;return{yaw:r*(.211*s+.036*e*Un(39*t)),pitch:(i.crushed?-.219:.155)*s+.034*e*Un(28*t),roll:r*.159*e*Un(11.4*t+.46),drop:-e*(i.crushed?.3:.17)*Un(11*t+.61)}}var ra=i=>i.height*(1-i.spawn)**2,df=i=>{let t=i.type==="crawler",e=i.type==="warden";return{y:(t?.734:e?2.32:1.68)-ra(i)-(t?.08:.17)*i.rush-.07*i.listen,front:t?.738:e?.72:.63}},mr=(i,t)=>Wi(i.x-t.x,i.z-t.z);function Kh(i,t,e){let n=mr(i,t);if(n<e){let s=(e-n)/(n||1);i.x+=n?(i.x-t.x)*s:e,i.z+=(i.z-t.z)*s}}function to(i,t){i.x=ie(i.x,-10.36+t,10.36-t),i.z=ie(i.z,-10.96+t,14.34-t);for(let e of gr)(i.y||0)<e.h&&Kh(i,e,e.r+t)}function ia(i,t){let e=t.x-i.x,n=t.z-i.z;for(let s of gr){let r=ie(((s.x-i.x)*e+(s.z-i.z)*n)/(e*e+n*n||1),0,1);if(Wi(s.x-i.x-r*e,s.z-i.z-r*n)<s.r-.06)return!1}return!0}function O2(i,t,e){let n=(t.x-i.x)/e,s=(t.z-i.z)/e,r=1e3,o=null,a;for(let l of gr){let c=l.x-i.x,h=l.z-i.z,u=c*n+h*s,f=n*h-s*c;u>0&&u<r&&u<e&&wc(f)<l.r+i.r+.02&&(o=l,r=u,a=f)}if(o){i.detour!==o&&(i.side=a>=0?-1:1);let l=o.x-i.x,c=o.z-i.z,h=Math.atan2(c,l)+i.side*Math.asin(Dn(.999,(o.r+i.r+.14)/Wi(l,c)));n=ni(h),s=Un(h)}return i.detour=o,[n,s]}var jh=class{constructor(t){this.emit=t,this.reset()}cancelFire(){this.fireHeld=!1,this.bufferedFire=!1}reset(){this.cancelFire(),Object.assign(this,{p:{x:0,y:0,z:10,dx:0,dy:0,dz:0,yaw:0,pitch:-.052,hp:100,ammo:12,inv:0,...dm(),shoveX:0,shoveZ:0,force:0,side:0,stunTime:2,crushed:!1,react:!0,...ym(),dash:0,dashCD:0,next:0},wave:1,score:0,kills:0,combo:0,comboTime:0,phase:"quiet",timer:Mm,tension:0,soundGap:0,t:0,collapse:null,fallIn:1/0,spawnIn:0,unborn:0,shots:[],enemies:[],drops:[],ended:!1,rescue:0,comboBest:0});let t=this.spawn("monk",-1.8,4.35,!0),e=this.spawn("crawler",6.6,12.95,!0);t.spawn=e.spawn=0,t.lead=!0,e.ambush=!0}spawn(t,e,n,s=!1){let r={...k2[t],type:t,x:e,z:n,dir:Math.atan2(this.p.x-e,this.p.z-n),phase:Di()*21,initial:s,ghost:!1,listen:0,rush:0,twitch:0,action:"stalk",timeLeft:.8+Di()*2.2,flank:Di()<.5?-1:1,stride:0,spawn:s?1:0,dead:0,hurt:0,attack:0,cd:0,kx:0,kz:0,motion:0};return to(r,r.r),this.enemies.push(r),s||this.emerge(r),r}get remaining(){return this.unborn+this.enemies.filter(t=>!t.dead).length}prelude(t){let e=this.t;this.tension=ie(e/Mm,0,1);let n=this.enemies.find(o=>o.lead),s=this.enemies.find(o=>o.ambush);if(!n||!s)return;let r=o=>e>=o&&e-t<o;r(.75)&&this.emit("chain",s),r(1.82)&&this.emit("water",n),n.ghost=e>=2.14&&e<3.55,(r(2.72)||r(3.32)||r(4.76))&&this.emit("ripple",n),r(3.55)&&this.emerge(n),n.spawn=ie((e-3.55)/1.87,0,1),(r(4.21)||r(5.31)||r(6.68))&&(n.twitch=1),r(5.7)&&this.emit("breath",n),n.listen=ie((e-5.37)*1.25,0,1),r(6.1)&&this.emerge(s),s.spawn=ie((e-6.1)/1.4,0,1)}emerge(t){t.opened||(t.opened=!0,this.emit("spawn",t))}fight(t=!1){this.fallIn=this.wave===1?2.72:2.9+Di()*3.7,this.tension=1;for(let e of this.enemies)(e.ambush||e.lead)&&(e.opened||(e.interrupted=!0),this.emerge(e)),e.lead&&(t&&(e.spawn=1),e.ghost=!1,e.action="listen",e.timeLeft=.42,e.twitch=1,e.flank=-1),e.ambush&&(e.spawn=Math.max(e.spawn,.15),e.action="stalk",e.timeLeft=.76,e.flank=1),e.initial=!1;if(this.phase="fight",this.unborn=3+(this.wave-1)*3,this.spawnIn=.48,this.wave>1){this.unborn+=2;for(let e=0;e<Dn(2+Math.floor(this.wave/2),5);e++)this.summon()}this.emit("fight")}summon(){let t=this.p,e=this.wave,n=bm.filter(([a,l])=>Wi(t.x-a,t.z-l)>7&&!this.enemies.some(c=>Wi(c.x-a,c.z-l)<1.6));if(n.length||(n=bm.filter(([a,l])=>Wi(t.x-a,t.z-l)>7)),e===1){let a=[[-1.2,-8.5],[-7.5,.4],[2.1,-3.6]][this.unborn-1];a&&Wi(t.x-a[0],t.z-a[1])>6.3?n=[a]:n.some(l=>l[1]<1)&&(n=n.filter(l=>l[1]<1))}let[s,r]=n[Math.floor(Di()*n.length)],o=e>=3&&(this.unborn===3*e+2||e>=4&&this.unborn%6===2)?"warden":this.unborn%3===1||e>=3&&Di()<.17?"crawler":"monk";this.spawn(o,s+Di()-.5,r+Di()-.5),this.unborn--}tick(t,e){if(this.ended)return;let n=this.p;this.t+=t,n.stunTime=Dn(2,n.stunTime+t),n.react=e.shaking!==!1,this.timer-=t,this.soundGap-=t,this.phase==="quiet"&&this.prelude(t),this.comboTime-=t,this.comboTime<0&&(this.combo=0),this.rescue-=t,n.inv-=t;let s=e.firePressed??(!!e.fire&&!this.fireHeld);this.fireHeld=!!e.fire,s&&n.ammo&&n.next>0&&n.next<=.12&&(this.bufferedFire=!0),n.next-=t,n.dashCD-=t,n.dash-=t,this.phase==="quiet"&&(this.timer<1e-7||s||this.t>.4&&Wi(n.x,n.z-10)>1.9)&&this.fight(s),this.phase==="rest"&&this.timer<0&&(this.wave++,this.fight()),this.move(t,e),n.next<=0&&(s||this.bufferedFire)&&(this.bufferedFire=!1,this.shoot());let r=n.ammo===0;n.ammo===0&&this.rescue<=0&&(n.ammo=2,this.emit("mercy")),this.projectiles(t);for(let o of this.enemies)this.think(o,t);this.phase==="fight"&&this.remaining>0&&this.roof(t),_m(this,t,ia),this.enemies=this.enemies.filter(o=>o.dead<2.18);for(let o=this.drops.length-1;o>=0;o--){let a=this.drops[o];a.age+=t;let l=mr(n,a);if(n.ammo<18&&l<2.05&&ia(a,n)&&(a.x+=(n.x-a.x)*Dn(1,t*9),a.z+=(n.z-a.z)*Dn(1,t*9),l<1.03)){let c=Dn(18-n.ammo,a.count);n.ammo+=c,this.emit("pickup",{gain:c}),a.count-=c,a.count||this.drops.splice(o,1);continue}a.age>35&&this.drops.splice(o,1)}if(n.hp<=0){this.ended=!0,this.emit("over");return}this.phase==="fight"&&(this.spawnIn-=t,this.unborn>0&&this.spawnIn<=0&&this.remaining-this.unborn<Dn(4+this.wave,14)&&(this.summon(),this.spawnIn=us(.42,1.65-this.wave*.127)),this.remaining===0&&(this.phase="rest",this.collapse=null,this.tension=0,this.timer=6.8,n.hp=Dn(100,n.hp+22),n.ammo=us(7,n.ammo),this.score+=this.wave*200,this.emit("rest"))),r&&n.ammo>0&&(n.next=Math.max(n.next,Qh),this.emit("refill"))}roof(t){let e=this.p;if(!this.collapse){if(this.fallIn-=t,this.fallIn>0)return;let r=e.yaw+(Di()-.5)*.54,o=this.collapse={type:"vault",age:0,height:6,radius:2.24,x:e.x-Un(r)*1.52,z:e.z-ni(r)*1.52,damage:17};to(o,.65),(!ia(e,o)||mr(e,o)>2)&&(o.x=e.x-.41*Un(e.yaw),o.z=e.z-.41*ni(e.yaw),to(o,.32)),this.emit("warning",o);return}let n=this.collapse;if(n.age+=t,n.age<sa)return;n.height=.2,this.emit("crash",n);let s=mr(e,n);s<n.radius&&ia(e,n)&&e.inv<=0&&(n.damage=s<1.22?21:14,this.stagger(n)),this.collapse=null,this.fallIn=us(5.2,10-this.wave*.42)+Di()*4.8}stagger(t){let e=this.p;if(e.inv>0||e.hp<=0)return;let n=mr(e,t),s=n>.01?(e.x-t.x)/n:Un(e.yaw),r=n>.01?(e.z-t.z)/n:ni(e.yaw),o=-s*ni(e.yaw)+r*Un(e.yaw);e.side=(wc(o)<.13?e.side>=0?-1:1:Math.sign(o))*(.68+.32*wc(o)),e.crushed=t.type==="vault",e.force=e.crushed?1.2:t.type==="warden"?1.39:t.type==="crawler"?.81:1.02,e.stunTime=0,e.shoveX=s*10.75*e.force,e.shoveZ=r*10.75*e.force,e.hp=us(0,e.hp-t.damage),pm(e),e.inv=.64,this.combo=0,this.emit("hurt",t)}move(t,e){let n=this.p,s=Un(n.yaw),r=ni(n.yaw),o=e.right*r-e.forward*s,a=-e.forward*r-e.right*s,l=Dn(1,Wi(o,a)),c=us(1,Wi(o,a));o/=c,a/=c,e.dash&&n.dashCD<=0&&(n.dash=bc,n.dashCD=1.7,n.inv=.28,n.ax=l>.15?o/l:-s,n.az=l>.15?a/l:-r,this.emit("dash")),n.footAge=Dn(n.footAge+t,1),e.jump&&n.y===0&&(n.dy=5.25,this.emit("step",n)),n.dy-=15.8*t,n.y+=t*n.dy,n.y<0&&(n.dy<-3&&(gm(n),this.emit("step",n)),n.dy=0,n.y=0);let h=mm(n,t,e.sprint&&l>.14),u=1-Math.exp(-t*(n.y>0?6:l>0?12.8:16.8));n.dx+=(o*h-n.dx)*u,n.dz+=(a*h-n.dz)*u;let f=n.x,d=n.z,m=um(n.dash,t),x=m?n.dx+m*(20.8*n.ax-n.dx):n.dx,g=m?n.dz+m*(20.8*n.az-n.dz):n.dz;n.x+=(x+n.shoveX)*t,n.z+=(g+n.shoveZ)*t,n.shoveX*=Math.exp(-7.6*t),n.shoveZ*=Math.exp(-7.6*t);for(let v of this.enemies)!v.dead&&v.spawn>.6&&Kh(n,v,v.r+.39);to(n,.32),fm(n,t,(n.x-f)/t,(n.z-d)/t);let p=Wi(n.dx,n.dz),y=((n.x-f)*n.dx+(n.z-d)*n.dz)/(us(1e-5,p)*t),_=xm(n,t,ie(y,0,p));_&&this.emit(_,n)}shoot(){let t=this.p;if(!t.ammo){t.next=.28,this.emit("empty");return}let e=$h(t,ff(t)),n=t.yaw+e.yaw,s=ie(t.pitch+e.pitch,-1.54,1.54),r=-Un(n)*ni(s),o=-ni(n)*ni(s),a=Un(s),l={x:t.x+ni(t.yaw)*e.lean,y:t.y+1.67+e.drop,z:t.z-Un(t.yaw)*e.lean,vx:r,vy:a,vz:o,dist:0,ox:ni(t.yaw),oz:-Un(t.yaw)};this.shots.push(l),this.emit("shoot"),t.ammo--,t.next=.465,t.ammo?this.emit("refill"):this.rescue=3.25}stash(t,e,n){let s={x:t,z:e,count:n,age:0};to(s,.14),this.drops.push(s),this.drops.length>42&&this.drops.shift()}projectiles(t){for(let e=this.shots.length-1;e>=0;e--){let n=this.shots[e],s=Math.ceil(t*68/.17),r=t*68/s;for(let o=0;o<s;o++){if(n.x+=n.vx*r,n.y+=n.vy*r,n.z+=n.vz*r,n.dist+=r,wc(n.x)>10.57||n.y<.02||n.y>12||n.z<-11.8||n.z>14.48||gr.some(c=>n.y<c.h&&mr(n,c)<c.r)){this.emit("miss",n),this.stash(n.x,n.z,1),this.shots.splice(e,1);break}let a=null,l=!1;for(let c of this.enemies){if(c.dead||c.spawn<.45)continue;let{y:h,front:u}=df(c),d=Wi(n.x-c.x-Un(c.dir)*u,n.z-c.z-ni(c.dir)*u)<(c.wide||c.r)+.022&&wc(n.y-h)<(c.type==="warden"?.4:.32);if(d||mr(c,n)<(c.wide||c.r)+.105&&n.y>0&&n.y<c.height-ra(c)+.07){a=c,l=d;break}}if(a){this.impact(a,n,l),this.shots.splice(e,1);break}}}}impact(t,e,n){t.hp-=n?2:1,t.hurt=1,t.twitch=1;let s=(t.type==="warden"?2:6)*(t.hp<=0?n?2.26:1.72:1);t.kx=e.vx*s,t.kz=e.vz*s,t.hp<=0?(t.dead=.001,this.kills++,this.combo++,this.comboBest=us(this.comboBest,this.combo),this.comboTime=3.35,this.score+=(t.points+(n?50:0))*Dn(5,this.combo)):(this.score+=25,t.type!=="warden"&&(t.attack=0,t.cd=.24)),this.emit("impact",{target:t,at:e,crit:n})}think(t,e){let n=this.p;if(t.twitch=us(0,t.twitch-e/.26),t.hurt=us(0,t.hurt-4*e),t.x+=t.kx*e,t.z+=t.kz*e,t.kx*=Math.exp(-7*e),t.kz*=Math.exp(-7*e),to(t,t.r),t.dead){let c=t.dead;t.dead+=e,c<.53&&t.dead>=.53&&this.emit("mask",t),t.dead>1.43&&!t.spent&&(this.stash(t.x,t.z,t.type==="warden"?5:t.type==="monk"?3:2),this.emit("shed",t),t.spent=!0);return}if(this.phase!=="fight")return;if(t.spawn<1){let c=t.spawn;t.spawn=Dn(1,t.spawn+e*(t.type==="warden"?.94:t.type==="crawler"?1.6:1.24)),c<.48&&t.spawn>=.48&&this.emit("ripple",t),t.spawn===1&&(t.twitch=1);return}let s=us(.001,mr(t,n)),r=Math.atan2(n.x-t.x,n.z-t.z);t.attack<.32&&(t.dir+=Math.atan2(Un(r-t.dir),ni(r-t.dir))*Dn(1,e*12)),t.cd-=e;let o=t.type==="crawler",a=t.type==="warden";!t.attack&&t.hurt<.3&&(t.timeLeft-=e),t.attack||s<t.reach?t.action!=="stalk"&&(t.action="stalk",t.timeLeft=.66+Di()):t.timeLeft<=0&&(t.action==="stalk"?(t.action="listen",t.twitch=1,t.timeLeft=o?.35:a?.94:.57+Di()*.29,s<12&&this.soundGap<=0&&(this.emit(a?"chain":"breath",t),this.soundGap=.42)):t.action==="listen"?(t.action="rush",t.timeLeft=o?.73:a?1.6:1.08,t.twitch=1,this.emit("ripple",t),s<14&&this.soundGap<=.14&&(this.emit("rush",t),this.soundGap=.32)):(t.action="stalk",t.timeLeft=1.1+Di()*2,t.flank=-t.flank)),t.listen+=((t.action==="listen"?1:0)-t.listen)*Dn(1,e*11),t.rush+=((t.action==="rush"?1:0)-t.rush)*Dn(1,e*(t.action==="rush"?14:6));let l=0;if(t.attack){let c=t.attack;t.attack+=e/t.rate,c<.65&&t.attack>=.65&&s<t.reach+.38&&n.inv<=0&&!(t.type==="crawler"&&n.y>.5)&&ia(t,n)&&ni(r-t.dir)>.28&&this.stagger(t),t.attack>=1&&(t.attack=0,t.cd=.52)}else if(s<t.reach&&t.cd<=0&&ia(t,n))t.attack=.001,this.emit("attack",t);else if(s>t.reach*.75){let[c,h]=O2(t,n,s),u=t.detour||a?0:t.flank*(o?.52:.36)*ie((s-2.7)*.28,0,1)*(1-t.rush),f=(1-t.listen)**2*(1+t.rush*(o?1.22:a?.83:1.56)),d=e*t.speed*Dn(1.48,1+(this.wave-1)*.044)*(t.hurt>.32?.14:1)*f;t.x+=(c*ni(u)-h*Un(u))*d,t.z+=(h*ni(u)+c*Un(u))*d,l=Dn(1,f),t.stride+=d,t.stride>(o?.77:a?1.27:1.04)&&(t.stride=0,this.emit("ripple",t),s<7&&this.soundGap<=0&&(this.emit("water",t),this.soundGap=.26))}t.motion+=(l-t.motion)*Dn(1,e*11);for(let c of this.enemies)c!==t&&!c.dead&&c.spawn>.7&&Kh(t,c,t.r+c.r+.12);Kh(t,n,t.r+.38),to(t,t.r)}};var eu=new B(0,1,0),wm=new B,oa=new B,pi=new B,pf=new B,mf=new uc,tu=new B,gf=new B,Sm=new ns,Tm=new WeakMap;function Em(i,t,e,n){let s=new B(t.x-i.x,t.y+ra(i),t.z-i.z).applyAxisAngle(eu,-i.dir),r=new B(t.vx,t.vy??0,t.vz),o=Math.max(0,1-(t.dist??6)/6)*.158/Math.max(.94,t.dist??6);return r.x-=o*(t.ox??0),r.y+=o,r.z-=o*(t.oz??0),r.normalize().applyAxisAngle(eu,-i.dir),{local:s,heading:r,mask:e,time:n}}function z2(i,t){let e=1/0,n;for(let s of i){let r=s.geometry;if(r.boundingBox||r.computeBoundingBox(),s.worldToLocal(gf.copy(t)),r.boundingBox.distanceToPoint(gf)>e*1.2)continue;let o=r.attributes.position,a=r.index,l=a?a.count:o.count;for(let c=0;c<l;c+=3){Sm.setFromAttributeAndIndices(o,a?a.getX(c):c,a?a.getX(c+1):c+1,a?a.getX(c+2):c+2),Sm.closestPointToPoint(gf,tu),tu.applyMatrix4(s.matrixWorld);let h=t.distanceTo(tu);h<e&&(e=h,n=s,oa.copy(tu))}}return n}function B2(i,t){pi.copy(i.heading).transformDirection(t.root.matrixWorld),pf.copy(i.local).applyMatrix4(t.root.matrixWorld).addScaledVector(pi,-.84),mf.set(pf,pi),mf.far=2.55;let e=i.mask?[t.mask]:t.surfaces,n=mf.intersectObjects(e,!1)[0],s;n?(s=n.object,oa.copy(n.point)):s=z2(e,pf.addScaledVector(pi,1.04));let r=s.worldToLocal(oa.clone()),o=s.worldToLocal(oa.clone().add(pi)).sub(r).normalize(),a={node:s,localPoint:r,localDir:o};return Tm.set(i,a),a}function Am(i,t,e,n){if(!(!t.pins?.length||t.dead>=1.52)){i.root.updateWorldMatrix(!0,!0);for(let s of t.pins){let{node:r,localPoint:o,localDir:a}=Tm.get(s)??B2(s,i);oa.copy(o).applyMatrix4(r.matrixWorld),pi.copy(a).transformDirection(r.matrixWorld);let l=Math.max(0,e-s.time),c=1-Math.exp(-52*l),h=Math.exp(-l*10.9)*Math.sin(l*73);wm.set(-pi.z,0,pi.x).normalize(),pi.applyAxisAngle(wm,.086*h).applyAxisAngle(eu,-.054*h);let u=.018+(s.mask?.163:.205)*c+.019*h,f=n("pin").root,d=In.smoothstep(t.dead,r===i.mask?1.25:.94,1.415),m=In.smoothstep(t.dead,1.405,1.52);if(f.position.copy(oa).addScaledVector(pi,u-.535),d>0){let x=Math.asin(In.clamp(pi.y,-1,1)),g=Math.atan2(pi.x,pi.z),p=x*(1-d),y=Math.cos(p);pi.set(Math.sin(g)*y,Math.sin(p),Math.cos(g)*y),f.position.y=In.lerp(f.position.y,.039,d)-.14*m}f.quaternion.setFromUnitVectors(eu,pi)}}}var{sin:mi,cos:no,abs:ca,exp:iu,min:V2,max:xr,hypot:Cm,tanh:aa,sqrt:H2}=Math,Vs=i=>ie(i,0,1),nu=i=>{let t=Vs(i);return t*t*(3-2*t)},xf=(i,t,e,n)=>i+(t-i)*(1-iu(-e*n)),Xi=class{constructor(t,e){this.x=this.v=0,this.a=t*e,this.b=t*H2(1-e*e),this.k=t*t}follow(t,e){let n=this.x-t,s=iu(-this.a*e),r=no(this.b*e),o=mi(this.b*e)/this.b;return this.x=t+s*(n*r+(this.v+this.a*n)*o),this.v=s*(this.v*r-(this.k*n+this.a*this.v)*o),this.x}};function G2(i,t){let e=mi(i.yaw),n=no(i.yaw),s=no(i.pitch),r=i.x+.215*n,o=i.z-.215*e,a=1.38+i.y,l=-e*s,c=-n*s,h=mi(i.pitch),u=r+1.16*l,f=o+1.16*c,d=xr(ca(u)-9.95,f-13.93,-10.55-f,.26-a-1.16*h);for(let m of[gr,t])for(let x of m){if(x.dead||x.ghost||x.spawn<.25)continue;let g=x.x-r,p=x.z-o,y=ie((l*g+c*p)/xr(.01,s*s),0,1.16),_=Cm(g-y*l,p-y*c)-(x.r??.42),v=x.h??x.height*x.spawn,M=V2(.39-_,v+.28-a-y*h,g*l+p*c+.14);d=xr(d,m===t?.72*M:M)}return nu(d/.68)}var su=class{constructor(){this.pan=new Xi(32,.57),this.tilt=new Xi(35,.6),this.twist=new Xi(20,.66),this.heave=new Xi(22,.62),this.sprint=new Xi(15,.82),this.close=new Xi(21,.81),this.brace=new Xi(21,.71),this.accel=new Xi(23,.68),this.strafe=new Xi(18,.76),this.dash=new Xi(26,.78),this.phase=-.6,this.rest=0,this.regrip=1.05,this.recovery=0,this.adjust=0,this.shot=0,this.grip=.22,this.exertion=0}update(t,e,n,s,r,o){let a=t.p,l=t.t,c=xr(.001,e),h=((this.lastYaw??a.yaw)-a.yaw)*no(.65*a.pitch),u=a.pitch-(this.lastPitch??a.pitch);this.lastYaw=a.yaw,this.lastPitch=a.pitch;let f=ie(h/c,-11,11),d=ie(u/c,-9,9),m=aa(this.pan.follow(f,e)*.255),x=aa(this.tilt.follow(d,e)*.32),g=aa(this.twist.follow(f,e)*.28),p=no(a.yaw),y=mi(a.yaw),_=this.strafe.follow(aa((a.vx*p-a.vz*y)/4.2),e),v=this.accel.follow(aa(((a.vz-a.bodyZ)*p+(a.vx-a.bodyX)*y)/2.7),e),M=aa(((a.vx-a.bodyX)*p-(a.vz-a.bodyZ)*y)/3.6),E=ie((a.y-(this.lastY??a.y))/c,-5.6,5.6);this.lastY=a.y;let A=this.heave.follow(E*.19,e),C=this.dash.follow(Vs((Cm(a.vx,a.vz)-6)/7),e),w=this.close.follow(G2(a,t.enemies),e),S=Vs(a.groundedSpeed*.81),N=S*(1-.4*a.limp);this.shot=xr(s,this.shot-e*1.62);let U=nu(this.shot*4),P=this.sprint.follow(a.run*S*(1-.51*a.limp)*(1-.84*U),e),L=this.brace.follow(Vs(.6*r+.6*a.fear+.55*U+.46*w),e),O=xr(.44*N,P,C,a.fear);this.exertion=xf(this.exertion,O,O>this.exertion?2.6:.65,e);let H=this.exertion;this.phase+=e*(1.7+1.76*H+.15*mi(l*1.1));let q=(mi(this.phase)-.17*no(2*this.phase+.6))*(1+.56*H),k=mi(this.phase-.83+.15*mi(l*.83)),tt=xr(S,r,a.fear,U,ca(m),ca(x));tt>.4?this.rest=0:this.rest+=e,this.rest>this.regrip&&(this.recovery=1,this.rest=0,this.regrip=3.6+1.8*(.5+.5*mi(l*4.73))),this.recovery=xr(0,this.recovery-e*(tt>.4?4.4:1.44));let ht=1-this.recovery,ut=nu(ht/.37)*nu((1-ht)/.58);this.adjust=xf(this.adjust,ut*(1-Vs(tt)),20,e);let St=this.adjust,Tt=a.force*iu(-a.stunTime*6)*mi(a.stunTime*22)*a.side,Xt=n.jerk*a.shoulder;this.grip=xf(this.grip,Vs(.23+.39*L+.3*P+.45*s+.19*ca(m)+.36*St+.47*C),23,e);let pt=a.pace-.46,J=(mi(pt)+.15*mi(2*pt+.1))*N,ct=(mi(2*pt-.54)+.18*no(pt-.12))*N,Ct=mi(2*pt+.37)*N,kt=a.landing*iu(-a.footAge*12)*mi(27*a.footAge),Mt=o?1:.36,$t=o?1:.16,me=1-Vs(L+.68*P),V=-.048*P-.043*w+Mt*(-.025*m-.023*_-.018*M+.011*St)+$t*(.006*k+.019*J-.021*n.tip-.042*Tt-.024*Xt),Ut=-.021*me-.031*P-.028*w+.009*L+Mt*(-.023*x-.033*A+.013*v-.029*C+.013*St)+$t*(.0075*q+.012*ct-.026*n.sag-.024*kt-.012*n.shock+.096*n.drop),se=.021*me+.019*P+.073*w+.038*C+Mt*(.015*ca(m)+.035*v-.015*A+.023*St)+$t*(.006*k+.012*Ct+.026*n.sag+.029*ca(Tt)),ee=.122*P+.132*w-.023*me+Mt*(.137*m+.031*_+.032*M+.043*St)+$t*(-.009*k-.016*J-.42*n.yaw-.042*Tt),Rt=-.032*me-.036*P+.159*w+.012*L+Mt*(-.106*x-.048*A-.046*v-.051*C+.045*St)+$t*(.011*q+.018*Ct-.055*kt-.095*n.sag-.4*n.pitch),Ot=-.254*P-.24*w+.041*me+Mt*(-.104*g+.095*_-.045*M+.144*St-.079*C)+$t*(.014*k+.039*J-.64*n.roll-.079*Tt-.044*n.tip);return{x:ie(V,-.137,.095),y:ie(Ut,-.104,.078),z:ie(se,-.066,.119),yaw:ie(ee,-.2,.32),pitch:ie(Rt,-.17,.236),roll:ie(Ot,-.485,.31),gesture:{grip:this.grip,tension:Vs(L),run:Vs(P),sway:m,lift:x,adjust:St}}}};var{exp:W2,sqrt:Rm}=Math,{smoothstep:ru}=In,Hs=B;function X2(){let i=[];function t(e,n,s,r,o,a,l){i.push({position:new Hs(e,n,s),color:new jt(r),intensity:o,distance:a,decay:l,visible:!0})}for(let e of[-1,1]){t(e*2.212,1.331,7.686,16760696,.36,3.25,1.64);for(let n of[-8,0,8])t(e*3.94,1.32,n+.34,16750918,1,4.5,1.65)}return t(-8,4.711,3.224,7511232,8.05,7.37,1.39),i}function q2(i,t,e,n){let s=1/(e*e+n*n+.001),r=0;for(let o=-1;o<=1;o+=2){let a=5.1*o-i;for(let l=-8;l<=8;l+=8){let c=l-t,h=(a*e+c*n)*s;if(h<=0||h>=1)continue;let u=Math.abs(a*n-c*e)*Rm(s),f=.34+1.76*h;r=Math.max(r,1-ru(u,.96-f,.96+f))}}return 1-.69*r}function Im(i,t=null){let e=i.children.find(pt=>pt.isHemisphereLight),n=i.children.filter(pt=>pt.isDirectionalLight),s=n.find(pt=>pt.color.r>pt.color.b),r=n.find(pt=>pt!==s);if(!s||!r||!e)return()=>{};let o=t?.getObjectByName("\u0421\u043E\u0431\u043E\u0440"),a=o?.children||[],l=a.find(pt=>pt.isDirectionalLight&&pt.position.z<0),c=a.find(pt=>pt.isDirectionalLight&&pt!==l),h=a.find(pt=>pt.isHemisphereLight),u=o?a.filter(pt=>pt.isPointLight):X2(),f,d,m=new Hs(0,9.5,-14.7),x=s.position.clone().normalize(),g=s.color.clone(),p=r.color.clone(),y=e.groundColor.clone(),_=e.color.clone(),v=new Hs,M=new Hs,E=new Hs,A=new Hs,C=new Hs,w=new Hs,S=new jt,N=new jt,U=new jt,P=new jt,L=new jt,O=new jt,H=new jt,q=new Ne,k=new mn(0,0,0,"YXZ"),tt=new Hs,ht=0,ut=0,St=0,Tt=0,Xt=1/0;return function(J,ct,Ct,kt=0,Mt=0,$t=0){q.setFromEuler(k.set(J.pitch,J.yaw,0)),A.set(.27,-.22,-.56).applyQuaternion(q),A.x+=J.x,A.y+=1.67+J.y,A.z+=J.z,q.invert();let V=ct<Xt||tt.distanceToSquared(A)>6.25?1:1-W2(-16*Ct);tt.copy(A),Xt=ct,E.subVectors(m,A);let Ut=q2(A.x,A.z,E.x,E.z),se=1-ru(Math.abs(A.x),3,9),ee=(l?.intensity??1.47)/1.47,Rt=(c?.intensity??.61)/.61;M.copy(E).normalize().multiplyScalar(.71*Ut),l&&M.addScaledVector(l.position,.29/l.position.length()),v.copy(x).multiplyScalar(.235*Rt),S.copy(g).multiplyScalar(.18),N.copy(p).multiplyScalar(.84);let Ot=0,Pt=0;for(let Q of u){let nt=Q.distance;E.subVectors(Q.position,A);let ft=E.lengthSq();if(ft>=nt*nt||!Q.visible||Q.intensity<=0)continue;let Et=ft/(nt*nt),At=Q.intensity*(1-Et*Et)**2/(.46+ft)**(Q.decay*.5);E.multiplyScalar(At/Rm(.22+ft)),Q.color.r>Q.color.b?(v.add(E),S.add(U.copy(Q.color).multiplyScalar(At)),Ot+=At):(M.add(E),N.add(U.copy(Q.color).multiplyScalar(At)),Pt+=At)}let Kt=Ot/(.8+Ot),ne=Pt/(.64+Pt),Te=ee*(.56+Ut*(.75+.48*se)),D=.92*Rt+2.68*Kt,b=Te+1.65*ne;ht+=(D-ht)*V,ut+=(b-ut)*V,C.lerp(v,V),w.lerp(M,V),Tt+=(.235*Rt+Ot-Tt)*V,P.lerp(S.multiplyScalar(1/(.18+Ot)),V),L.lerp(N.multiplyScalar(1/(.84+Pt)),V);let F=ru(C.length()/(Tt+.001),.04,.65),G=ht*(1-F)*.5;Mt>0&&(f??=t?.children.find(Q=>Q.isPointLight&&Q.distance===6)),$t>0&&(d??=t?.children.find(Q=>Q.isPointLight&&Q.distance===3.4));let K=16*Mt,X=$t*7*(d?1-ru(d.position.distanceTo(A),.4,4.5):0);E.copy(C),K>0&&f&&E.addScaledVector(v.subVectors(f.position,A).normalize(),K*.23),X>0&&E.addScaledVector(v.subVectors(d.position,A).normalize(),X*.35),s.position.copy(E).normalize().applyQuaternion(q),s.color.copy(P),f&&s.color.lerp(f.color,K/(K+ht+.01)),X>0&&s.color.lerp(d.color,X/(X+ht+.01)),s.intensity=ht*F+K+X,r.position.copy(w).normalize().applyQuaternion(q),r.color.copy(L),r.intensity=ut,e.position.set(0,1,0).applyQuaternion(q),O.lerp(U.copy(_).lerp(L,.24+.22*ne),V),H.lerp(U.copy(y).lerp(P,.13+.44*Kt),V);let Y=(h?.intensity??.658)/.658,et=(.64+.16*se+.18*ne+.36*Kt)*Y+.05*kt;St+=(et-St)*V;let lt=G/(St+G+.001);e.color.copy(O).lerp(P,lt),e.groundColor.copy(H).lerp(P,lt),e.intensity=St+G+K*.11}}var{min:vf,max:Pm,hypot:Lm,exp:Y2,atan2:Z2,sin:J2,cos:$2}=Math;function Dm(i,t,e,n,s){if(!s){i.vx=i.vy=i.turnX=i.turnY=0;return}if(n<=0)return;let r=Z2(J2(t),$2(t)),o=vf(1/Pm(.002,n),8/(Lm(r,e)||1)),a=r*o,l=e*o,c=a*i.vx+l*i.vy<0,h=1-Y2(-n*(c?85:a||l?44:38));i.vx+=(a-i.vx)*h,i.vy+=(l-i.vy)*h;let u=Lm(i.vx,i.vy),f=Pm(0,vf(1,(u-.105)/(Math.PI-.105))),d=(1-(1-f)**1.55)*vf(1,f*9);i.turnX=i.vx*d/(u||1),i.turnY=i.vy*d/(u||1)}var ou=class{constructor(){this.frame={value:null},this.trail={value:new Dt},this.scene=new gs,this.camera=new Os(-1,1,1,-1,0,1),this.scene.add(new be(new ke(2,2),new He({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{source:this.frame,trail:this.trail},vertexShader:`varying vec2 coord;
        void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 coord;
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
        }`})))}draw(t,e){if(Math.hypot(e.turnX,e.turnY)<.007)return;let{width:n,height:s}=t.domElement,r=this.frame.value;if(!r||r.image.width!==n||r.image.height!==s){r?.dispose();let o=this.frame.value=new Ya(n,s);o.minFilter=o.magFilter=Cn}this.trail.value.set(e.turnX*s/n,e.turnY),t.copyFramebufferToTexture(this.frame.value),t.render(this.scene,this.camera)}};var _f=Math.PI*2,yf=12,au=i=>Math.max(0,Math.min(1,i));function bf(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function K2(){let i=bf(477),t=256,e=new Uint8Array(t*t*4),n=Float32Array.from({length:t*t},i);function s(a,l){return n[(a&255)+(l&255)*256]}function r(a,l){let c=a|0,h=l|0,u=a-c,f=l-h;return(s(c,h)*(1-u)+s(c+1,h)*u)*(1-f)+(s(c,h+1)*(1-u)+s(c+1,h+1)*u)*f}for(let a=0;a<t;a++)for(let l=0;l<t;l++){let c=0;for(let u=4,f=.36;u<=256;u*=2,f*=.689)c+=r(l*u/t,a*u/t)*f;let h=(l+a*t)*4;e[h]=e[h+1]=e[h+2]=Math.max(0,Math.min(255,119+(c-.5)*440+(i()-.5)*77)),e[h+3]=255}let o=new Bi(e,t,t);return o.wrapS=o.wrapT=Oi,o.magFilter=Cn,o.minFilter=fi,o.generateMipmaps=!0,o.needsUpdate=!0,o}function j2(){let i=document.createElement("canvas");i.width=i.height=768;let t=i.getContext("2d"),e=bf(89);t.fillStyle="black",t.fillRect(0,0,768,768),t.translate(384,384);function n(r,o,a,l,c,h){let u=Math.ceil(l/10);for(let f=0;f<u;f++){let d=a+(e()-.5)*1.65,m=12*Math.cos(d),x=12*Math.sin(d);t.beginPath(),t.moveTo(r,o),t.lineTo(r+m,o+x),t.lineCap="round",t.strokeStyle="#fff",t.lineWidth=.6+c*(1-f/u)*(.45+e()),t.stroke(),h&&e()<.14&&n(r,o,d+(e()>.5?1:-1)*.92,25+70*e(),c*.4,!1),r+=m,o+=x}}for(let r=0;r<17;r++)n(0,0,r*_f/17+e()*.17,160+e()*170,3+11*e(),!0);let s=new ti(i);return s.anisotropy=4,s}function Um(i,t){return new He({depthWrite:!1,transparent:!0,uniforms:{grain:{value:i},cuts:{value:t?j2():null}},vertexShader:`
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
 }`,defines:t?{FLOOR:1}:{},fragmentShader:`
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
 }`})}function Q2(){let i=new qn(1,.91,1,7,1,!1),t=i.attributes.position;for(let n=0;n<t.count;n++){let s=t.getX(n),r=t.getZ(n),o=.9+.24*Math.sin(19*s+3*r);t.setXYZ(n,o*s,t.getY(n)+.06*Math.sin(7*s+r),o*r)}let e=i.toNonIndexed();return e.computeVertexNormals(),i.dispose(),e}var cu=class{constructor(t){let e=K2();this.parts=[],this.obj=new Je,this.color=new jt;function n(r,o,a,l=0){let c=new ci(r,o,a*yf);return c.count=0,c.frustumCulled=!1,c.instanceMatrix.setUsage($o),c.instanceColor=new Vi(new Float32Array(a*yf*3),3).setUsage($o),c.renderOrder=l,t.add(c),c}let s=new hi({map:e,emissive:1117706,bumpMap:e,bumpScale:.038,specular:3749428,shininess:14});this.groups=[n(new ke,Um(e,!0),1,3),n(Q2(),s,10),n(new Hr(1),s,40),n(new ls(1),new gn,74),n(new ke,Um(e,!1),18,5)],this.reset()}reset(){this.parts.length=0,this.seed=2407;for(let t of this.groups)t.count=0}open(t){this.start(t.x,t.z,t.lead&&!t.interrupted?1.87:t.ambush&&!t.interrupted?1.4:t.type==="warden"?1/.94:t.type==="crawler"?.625:1/1.24,t.lead&&!t.interrupted?.24:.085,!1,t.type==="crawler"?.78:t.type==="warden"?1.2:1)}smash(t,e){this.start(t,e,.7,0,!0,1.26)}start(t,e,n,s,r,o){let a=bf(this.seed),l=a()*_f;this.seed=this.seed+2654435769>>>0;let c=[];this.parts.length===yf&&this.parts.shift(),this.parts.push({x:t,z:e,duration:n,delay:s,impact:r,s:o,list:c,age:0,rotation:l});for(let h=1;h<=4;h++){let u=[0,10,40,74,18][h];for(let f=0;f<u;f++){let d=f*_f/u+l+.29*a(),m=a(),x=.02,g=1,p=3,y=a()*.085,_=0,v=.22+a()*.59;if(h===1)v=.38+a()*.31,x=(.105+a()*.239)*(r?.66:1),g=.51+a()*1.19,p=2.45+a()*2.17;else if(h===2)x=.026+m**3*.118,g=.6+a()*2.4,p=2.1+a()*3.5;else if(h===3){if(x=.006+a()*.015,g=1.1+a()*2.5,p=1.4+a()*3.82,f>=45){let M=c[f%10];y=M.start+M.vy/7.5,v=M.radius+M.speed*M.vy/7.5,d=M.angle+a()*.22,g*=.48,p*=.58}}else x=.67+a()*.77,g=.21+a()*.76,p=.18+a()*.5,_=1.35+a()*1.64,y=f<11?y:a()*n*.68;c.push({k:h,angle:d,c:Math.cos(d),d:Math.sin(d),size:x,kind:m,vy:p,speed:g,start:y,life:_,radius:v,spin:(a()-.5)*17,tilt:a()-.5})}}}put(t,e,n,s,r,o,a,l,c,h,u,f,d){let m=this.groups[t],x=this.obj;x.position.set(e,n,s),x.rotation.set(l,c,h),x.scale.set(r,o,a),x.updateMatrix(),m.setMatrixAt(m.count,x.matrix),m.setColorAt(m.count++,this.color.setRGB(u,f,d))}draw(t,e){for(let n of this.groups)n.count=0;for(let n=this.parts.length-1;n>=0;n--){let s=this.parts[n],{x:r,z:o,s:a,rotation:l,impact:c,duration:h}=s;s.age+=e;let u=s.age-s.delay,f=au((7-u)/2);if(!f){this.parts.splice(n,1);continue}let d=4.28*a;if(this.put(0,r,.012,o,d,d,1,-Math.PI/2,0,l,Math.max(0,u)+Math.min(s.age,.12)*.68,f,c?0:au((h+2.85-u)/2)),!(u<0))for(let m=0;m<s.list.length;m++){let x=s.list[m],{k:g,c:p,d:y,speed:_,angle:v,spin:M,tilt:E,vy:A}=x,C=u-x.start;if(C<0)continue;let w=x.size*a;if(g===4){if(C>=x.life)continue;let k=C/x.life,tt=a*(x.radius+_*C/(1+C*.61)),ht=w*(.85+k*1.08);this.put(g,r+p*tt,.115+A*C*.59,o+y*tt,ht,ht*.85,1,0,0,v+M*C*.06,k,au(C*8)*(1-k)**1.37*.71,x.kind);continue}let S=A/7.5;if(g===3&&C>=S)continue;let N=Math.min(S,C),U=Math.max(0,C-S),P=Math.max(0,U*(A*.23-7.5*U)),L=a*(x.radius+_*(N+.035*(1-Math.exp(-U*7)))),O=r+p*L,H=o+y*L,q=N*(A-7.5*N)+P;if(g===3){let k=.22+x.kind*.87;this.put(g,O,q+.018,H,w*.53,w*(1.35+.44*Math.abs(A-15*C)),w*.55,0,0,-Math.atan2(p*_,A-15*C),k*.72,k*.88,k)}else{let k=w*(g===1?.61:.77),tt=.076+.216*x.kind,ht=N/S,ut=Math.sin(ht*Math.PI)*(g===1?1.16:2.45),St=g===1?.06:.022,Tt=q+.23*k-St*au(1-C*12)-(1-f)*w*1.52;this.put(g,O,Tt,H,w,k,w*(.72+E*.35),E*.71+ut*p,v+M*N,E*.69+ut*y,tt,tt*(g===1?.85:.57),tt*(g===1?.69:.35))}}}for(let n of this.groups)if(n.count)for(let s of[n.instanceMatrix,n.instanceColor])s.clearUpdateRanges(),s.addUpdateRange(0,n.count*s.itemSize),s.needsUpdate=!0}};var{sin:Gs,cos:Sc,min:lu,max:hu,pow:tb}=Math,uu=class{constructor(t,e){this.proxy=new Je;let n=new jt,s=43867,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=new Hr(1,1),a=o.attributes.position;for(let c=0;c<a.count;c++){let h=a.getX(c),u=a.getY(c),f=a.getZ(c),d=.91+.08*Gs(h*13+u*7+f*16)+.055*Gs(9*h+12*u+3*f);a.setXYZ(c,ie(h*d,-.68,.62),ie(u*d,-.54,.42),ie(f*d,-.64,.62))}o.computeVertexNormals();let l=new hi({map:e.worn,bumpMap:e.rubble,bumpScale:.09,emissiveMap:e.worn,emissive:4605259,shininess:18,specular:4014663});this.blocks=new ci(o,l,102),this.blocks.frustumCulled=!1,this.blocks.instanceMatrix.setUsage($o),this.blocks.layers.enable(2),this.fragments=Array.from({length:102},(c,h)=>{let u=h<9,f=r()*6.283,d=(u?.22:.46)+r()*(u?.71:1.17),m=h===0?.92:u?.25+r()*.5:.009+r()**2*.061,x=.42+r()*.72,g=(u?.42:.7)+r()*.42;return this.blocks.setColorAt(h,n.setRGB(g,g*.92,g*.82)),{x:Sc(f)*d,z:Gs(f)*d,spin:r()*8-4,width:m,length:m*(.65+r()*.63),h:x*m,angle:f,start:u?h===0?.19:.081+r()*.253:r()*1.18,flight:u?1.46:.95,chunk:u,top:u?10.7:4.8+r()*1.6}}),this.shade=new be(new ke(5,5).rotateX(-Math.PI*.5),new He({transparent:!0,depthWrite:!1,uniforms:{noise:{value:e.water},age:{value:0}},vertexShader:`
          varying vec2 q;
          void main(){ q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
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
          }`})),this.shade.renderOrder=4,this.dust=new ci(new ke,new He({transparent:!0,depthWrite:!1,uniforms:{noise:{value:e.water},clock:{value:0}},vertexShader:`varying vec2 q; varying float opacity;
        void main(){
          q=uv;opacity=instanceColor.r;
          vec4 eye=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
          eye.xy+=(instanceMatrix*vec4(position,0.)).xy;
          gl_Position=projectionMatrix*eye;
        }`,fragmentShader:`uniform sampler2D noise; uniform float clock; varying vec2 q; varying float opacity;
        void main(){
          vec2 p=q-.5;float r=length(p);
          vec3 n=texture2D(noise,p*.36+vec2(0.,clock*.043)).rgb;
          float alpha=(1.-smoothstep(.05,.5,r))*opacity*smoothstep(.18,.78,n.x*.52+n.z*.48);
          gl_FragColor=vec4(.28,.243,.20,alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),35),this.dust.frustumCulled=!1,this.dust.renderOrder=5,this.tint=n,t.add(this.blocks,this.shade,this.dust),this.reset()}reset(){this.landed=null,this.blocks.count=this.dust.count=0,this.shade.visible=!1}strike(t){this.landed={...t,age:sa}}draw(t,e,n){if(!t&&this.landed&&(this.landed.age+=n,t=this.landed),!t||t.age>sa+4.2){this.reset();return}let s=t.age,r=this.proxy,o=this.blocks;this.shade.visible=!0,this.shade.position.set(t.x,.022,t.z);let a=hu(0,s-sa);this.shade.material.uniforms.age.value=lu(1,s/sa)*hu(0,1-a/3.55);let l=Gs(t.x*13.3+t.z*5.03)*2.7,c=Sc(l),h=Gs(l);o.count=0;for(let u of this.fragments){let f=s-u.start;if(f<0)continue;let d=lu(1,f/u.flight),m=hu(0,f-u.flight);if(!u.chunk&&m>.1)continue;let x=1-Math.exp(-7*m),g=.68+.32*d+.43*x,p=hu(0,m*(1.51+Math.abs(u.spin)*.26-6.4*m)),y=ie((m-1.05-.18*u.spin)/2.08,0,1),_=u.h*.42+u.top*(1-d*d)+p-y*y*1.5;r.position.set(t.x+(u.x*c-u.z*h)*g,_,t.z+(u.z*c+u.x*h)*g);let v=lu(f,u.flight)+x*.19;r.rotation.set(u.spin*v*.43,l+u.angle+v*u.spin*.73,u.angle+v*1.32),r.scale.set(u.width,u.h,u.length),r.updateMatrix(),o.setMatrixAt(o.count++,r.matrix)}o.instanceMatrix.needsUpdate=!0,this.dust.material.uniforms.clock.value=e,this.dust.count=0;for(let u=0;u<19;u++){let f=(s-u*.052)/1.15;if(f<0||f>1)continue;let d=t.x+Gs(u*2.73)*(.32+f*.68),m=t.z+Sc(u*1.7)*.54;r.position.set(d,4.1-3.95*tb(f,.74),m),r.rotation.set(0,0,u*.82+.18*e),r.scale.set(.62+f,1.87+f*.54,1),r.updateMatrix(),this.dust.setMatrixAt(this.dust.count,r.matrix),this.dust.setColorAt(this.dust.count++,this.tint.setRGB(.165*Gs(f*Math.PI),0,0))}for(let u=0;u<16&&a>0;u++){let f=(a-u*.009)/(1.4+.48*Sc(u*5.4));if(f<0||f>1)continue;let d=.34+1.8*(1-Math.exp(-4*f)),m=u*2.399+l;r.position.set(t.x+d*Sc(m),.14+f*(1.35+.63*Gs(m*4)),t.z+d*Gs(m)),r.rotation.set(0,0,m+f*.59),r.scale.set(1.21+1.33*f,1.52+1.61*f,1),r.updateMatrix(),this.dust.setMatrixAt(this.dust.count,r.matrix),this.dust.setColorAt(this.dust.count++,this.tint.setRGB(.42*lu(f*11,1)*(1-f)**2,0,0))}this.dust.instanceMatrix.needsUpdate=!0,this.dust.instanceColor&&(this.dust.instanceColor.needsUpdate=!0)}};var{sin:Ws,cos:la,min:ha,max:Tc,abs:io,hypot:eb,random:xn,PI:vr}=Math,Fm=i=>ha(1,Tc(0,i)),fu=i=>(i=Fm(i),i*i*(3-2*i));function Mf(i,t){let e=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,s=document.createElement("canvas");s.width=s.height=512;let r=s.getContext("2d",{willReadFrequently:!0}),o=i==="glass",a=i==="wall";function l(m,x,g,p,y,_){r.globalAlpha=Fm(_),r.beginPath(),r.ellipse(m,x,g,p,y,0,vr*2),r.fill()}let c=o?184:256,h=a?180:256;for(let m=0;m<(o?47:111);m++){let x=e()*vr*2,g=e()**1.7*(o?106:90),p=c+g*la(x),y=h+g*Ws(x)*.8,_=(.13+e()**2)*(o?30:45);for(let v=0;v<19;v++)l(p,y,_,_*(o?.29:.63),o?-.42+e()*.23:x,.066+e()*.14),p+=(e()-.53)*_*.7,y+=(e()-.5)*_*.62,_*=.88+e()*.18}for(let m=0;m<650;m++){let x=e()*vr*2,g=34+198*e()**1.21,p=.67+e()**4*5.8,y=c+g*la(x),_=h+g*Ws(x)*(a?.7:1),v=1+e()**6*ha(5,(239-g)/p);if(l(y,_,p*v,p*.73,x,.28+.7*e()),m%9===0)for(let M=0;M<24;M++)y-=la(x)*g*.027+(e()-.5)*2,_-=Ws(x)*g*.025+(e()-.5)*2,l(y,_,g*.02,p*(.06+e()*.28),x,e()*.48)}if(a)for(let m=0;m<36;m++){let x=c+(e()-.5)*211,g=h+(e()-.35)*90,p=(493-g)*(.12+e()**2*.88),y=.48+e()**2*2;for(let _=0;_<p;_+=1.4)l(x,g,y*(.6+e()*.55),2.3,0,.44),x+=(e()-.5)*.98,g+=1.4;l(x,g,y*1.5,y*2.7,0,.92)}let u=r.getImageData(0,0,512,512),f=u.data,d=new Uint8Array(512*512);for(let m=0;m<d.length;m++)d[m]=f[m*4+3];for(let m=3;m<509;m++)for(let x=3;x<509;x++){let g=m*512+x,p=g*4,y=d[g]/255;if(!y)continue;let _=fu(ha(x,m,512-x,512-m)/17),v=Tc(0,(d[g+512+1]-d[g-512-1])/255)**2,M=.9+e()*.15+.04*Ws(x*.11+Ws(m*.09)*3);f[p]=(o?178-130*y:225-114*y)*M+v*114,f[p+1]=o?4+v*77:M*(136-65*y)+v*116,f[p+2]=o?7+v*62:M*(116-45*y)+v*115,f[p+3]=255*_*y**.8*(o?.94:.99)}return r.clearRect(0,0,512,512),r.putImageData(u,0,0,3,3,506,506),s}var du=class{constructor(t,e,n,s){this.capacity=s;let r=new ti(Mf(n?"wall":"pool",n?45627:8711));r.anisotropy=4;let o=new ke(1,1,n?24:1,1);this.props=new Vi(new Float32Array(s*4),4),o.setAttribute("mark",this.props);let a=new He({uniforms:{clock:e,map:{value:r}},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`,fragmentShader:`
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
      }`});this.mesh=new ci(o,a,s),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.hold=new Je,t.add(this.mesh),this.index=0}add(t,e,n,s,r,o,a,l,c,h=0){let u=this.index++%this.capacity,f=this.hold;f.position.set(e,n,s),f.rotation.set(l<0?-vr/2:0,l<0?0:a,l<0?a:0),f.scale.set(r,o,1),f.updateMatrix(),this.mesh.setMatrixAt(u,f.matrix),this.props.setXYZW(u,t,l,c,h),this.props.needsUpdate=this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.count=ha(this.index,this.capacity)}reset(){this.index=this.mesh.count=0}};function nb(){let i=document.createElement("canvas");i.width=48,i.height=88;let t=i.getContext("2d");t.beginPath(),t.moveTo(21,1),t.bezierCurveTo(20,33,3,33,4,55),t.bezierCurveTo(4,93,46,89,43,56),t.bezierCurveTo(43,34,29,39,27,1),t.closePath();let e=t.createRadialGradient(25,70,1,22,56,30);e.addColorStop(0,"#c6210ee1"),e.addColorStop(.49,"#710605f3"),e.addColorStop(.71,"#360104fc"),e.addColorStop(1,"#30000280"),t.fillStyle=e,t.fill(),t.clip();let n=t.createRadialGradient(10,40,0,11,42,14);return n.addColorStop(0,"#ffc098aa"),n.addColorStop(.37,"#ff9a7050"),n.addColorStop(1,"#ffab6c00"),t.fillStyle=n,t.fillRect(0,18,42,54),i}var wf=class{constructor(){let t=document.getElementById("blood");this.bead=nb(),this.brush=[Mf("glass",4187),Mf("glass",944)],this.sides=[-1,1].map(e=>{let n=document.createElement("canvas");return n.width=376,n.height=960,n.style.cssText="position:fixed;inset:0 auto auto 0;width:min(23vw,39vh);height:100%;pointer-events:none;display:none",e===1&&(n.style.left="auto",n.style.right="0",n.style.transform="scaleX(-1)"),n.setAttribute("aria-hidden","true"),t?.after(n),{ctx:n.getContext("2d"),strokes:[]}})}reset(){for(let{ctx:t,strokes:e}of this.sides)e.length=0,t.clearRect(0,0,376,960),t.canvas.style.display="none"}hit(t,e){for(let n=0;n<2;n++){let s=e*(1+t*(n===0?-1:1))*.66;if(s<.14)continue;let{strokes:r}=this.sides[n],o=85+xn()*640,a=Array.from({length:19},(l,c)=>{let h=7+xn()**1.6*249;return{x:h,y:o+(xn()-.5)*277-h*.23,r:1.8+xn()**3*10,len:c%3?8+xn()*38:92+xn()*162,delay:xn()*.45}});r.push({t:0,y:o,strength:s,drops:a,brush:this.brush[+(xn()>.5)],life:2.2+s+xn()*.9,angle:(xn()-.55)*1.6}),r.length>3&&r.shift()}}draw(t){for(let{ctx:e,strokes:n}of this.sides)if(n.length){e.canvas.style.display="block",e.clearRect(0,0,376,960);for(let s=n.length-1;s>=0;s--){let r=n[s],o=r.t+=t;if(o>=r.life){n.splice(s,1);continue}let a=fu(o/.075)*fu((r.life-o)/(r.life*.78))*ha(.99,.42+r.strength*.52),l=(370+ha(1.5,r.strength)*156)*(.76+.24*fu(o/.16));e.save(),e.globalAlpha=a,e.translate(32,r.y+14*o),e.rotate(r.angle),e.drawImage(r.brush,-l*.34,-l*.5,l,l),e.restore(),e.save(),e.lineCap="round";for(let c of r.drops){let h=Tc(0,o-c.delay),u=c.len*(1-Math.exp(-h*h*.68)),f=c.x+Ws(u*.077+c.x)*1.6,d=c.y+u+4*o,m=c.r*(1-.29*u/c.len);e.globalAlpha=a*.6,e.strokeStyle="#520207",e.lineWidth=m*.56,e.beginPath(),e.moveTo(c.x,c.y),e.bezierCurveTo(c.x-4,c.y+u*.41,f+3,d-u*.29,f,d),e.stroke(),e.globalAlpha=a,e.drawImage(this.bead,f-1.23*m,d-2.92*m,m*2.46,m*4.5)}e.restore()}n.length||(e.canvas.style.display="none")}}},pu=class{constructor(t){this.clock={value:0},this.water=new du(t,this.clock,!1,184),this.walls=new du(t,this.clock,!0,72),this.glass=new wf}reset(){this.clock.value=0,this.water.reset(),this.walls.reset(),this.glass.reset()}hurt(t=0,e=1){this.glass.hit(t,e)}soil(t,e){for(let n=0;n<3;n++){let s=xn()*vr*2,r=.43*n;this.water.add(this.clock.value,t+r*la(s),.012,e+r*Ws(s),2.9-n*.57,2.3-n*.78,s,-1,.84,.91+xn()*.09)}}stain(t){let e=t.type==="warden"?1.24:t.type==="crawler"?.78:1;for(let n=0;n<4;n++){let s=xn()*vr*2,r=.36*n*e,o=(n?1.3+xn():3.22)*e;this.water.add(this.clock.value,t.x+r*la(s),.014,t.z+r*Ws(s),o,o*(.46+xn()*.44),s,-1,n?.71:.98,xn()*.17)}}hit(t,e,n){let s=n?1.42:t.dead?1.2:.92,r=Tc(.001,eb(e.vx,e.vz)),o=e.vx/r,a=e.vz/r,l=t.x,c=t.z;for(let g=0;g<2;g++){let p=(.26+xn()*.41+g*.63)*s;this.water.add(this.clock.value,l+p*o,.013,c+p*a,(2.3-g*.5)*s,(1.25-g*.64)*s,Math.atan2(-a,o)+(xn()-.5)*.6,-1,.88)}let h=4.85*s,u=0,f=0,d,m;for(let g of[0,1]){let p=g?a:o;if(io(p)<.01)continue;let y=Math.sign(p),_=((g?15:11)*y-(g?c:l))/p;if(!(_<=0||_>h))if(h=_,d=l+o*_,m=c+a*_,u=g?y>0?vr:0:-y*vr/2,g){let v=y>0&&io(d)<2.72;m-=y*(v?.45:io(io(d)-8)<1.5?.2:.016)}else{let v=io(m+4)<1.56||io(m-11.5)<1.56;d-=y*(v?.42:.016)}}for(let g of gr){if(g.h<2)continue;let p=g.x-l,y=g.z-c,_=p*o+y*a,v=p*a-y*o;if(_<0||io(v)>.74)continue;let M=_-Math.sqrt(.74**2-v*v);M<0||M>h||(h=M,f=.776,u=Math.atan2(o*M-p,a*M-y),d=g.x+Ws(u)*f,m=g.z+la(u)*f)}if(d===void 0)return;let x=Tc(.6,e.y+h*((e.vy||0)/r-.08)+(xn()-.5)*.32);this.walls.add(this.clock.value,d,x-.39,m,f?1:(1.68+.9*xn())*s,(2.15+.61*xn())*s,u,f,.95)}draw(t){this.clock.value+=t,this.glass.draw(t)}};function Nm(i,t){if(!i.extensions.has("EXT_color_buffer_float")||!i.extensions.has("OES_texture_float_linear"))return null;let e=new _i(16,16,{type:ys,format:di,samples:4,generateMipmaps:!0,minFilter:fi});e.depthTexture=new Vr(16,16,vs);let n=new Uint8Array(256*256);for(let c=0;c<n.length;c++)n[c]=Math.random()*256;let s=new Bi(n,256,256,Jo);s.magFilter=s.minFilter=Cn,s.wrapS=s.wrapT=Oi,s.needsUpdate=!0;let r={colorMap:{value:e.texture},depthMap:{value:e.depthTexture},grain:{value:s},inv:{value:t.projectionMatrixInverse},viewToWorld:{value:t.matrixWorld},size:{value:new Dt},clock:{value:0},attack:{value:0},toll:{value:10},tension:{value:0},vision:{value:new Ie},turn:{value:new Dt}},o=new gs,a=new Os(-1,1,1,-1,0,1),l=new be(new ke(2,2),new He({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:`
 varying vec2 vUv;
 void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}
 `,fragmentShader:`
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
 }`}));return o.add(l),{begin(){i.setRenderTarget(e)},draw(c,h,u,f,d={}){r.toll.value=u,r.tension.value=f,r.clock.value=c,r.attack.value=h;let{clamp:m}=In;r.vision.value.set(m(d.x??0,-1,1),m(d.y??0,-1,1),m(d.blur??0,0,1),m(d.fear??0,0,1)),r.turn.value.set(d.turnX??0,d.turnY??0).clampLength(0,1),i.setRenderTarget(null),i.clear(),i.render(o,a)},resize(){let c=i.getDrawingBufferSize(r.size.value);e.setSize(c.x,c.y)}}}function km(i,t){for(let e of i)e.onBeforeCompile=n=>{n.uniforms.dampNoise={value:t},n.vertexShader=`varying vec3 chapelPos;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 chapelPos=position;`),n.fragmentShader=`uniform sampler2D dampNoise; varying vec3 chapelPos;
`+n.fragmentShader.replace("#include <color_fragment>",`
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
        `).replace("#include <specularmap_fragment>",`
        #include <specularmap_fragment>
        specularStrength*=mix(.33,1.84,moisture*.61+runnels*.53)*(.6+crust.g*.73)*falloff;
        `)}}function ib(i){let t=[],e=[],n=[],s=Array.from({length:8},()=>.04+i()*.33),r=[[-1+s[0],-1],[1-s[1],-1],[1,-1+s[2]],[1,1-s[3]],[1-s[4],1],[-1+s[5],1],[-1,1-s[6]],[-1,-1+s[7]]];for(let l=0;l<4;l++)for(let c=0;c<8;c++){let h=l===0||l===3?.74+i()*.19:1;if(t.push(r[c][0]*h,[-1,-.72,.61,1][l]+i()*.21,r[c][1]*h),n.push([.34,.78,.92,1][l]),l>0){let u=l*8+c,f=l*8+(c+1)%8;e.push(u-8,u,f,u-8,f,f-8)}(l===0||l===3)&&c>1&&e.push(l*8,l*8+(l===3?c:c-1),l*8+(l===3?c-1:c))}let o=new Oe;o.setAttribute("position",new de(t,3)),o.setIndex(e);let a=o.toNonIndexed();return a.computeVertexNormals(),a.userData.ao=e.map(l=>n[l]),a}function*Om(i){let{r:t,vec:e,bake:n,rot:s,box:r,rod:o,tube:a,sphere:l,ringGeo:c,pillar:h,skullMat:u,cranium:f,bones:d,stone:m,wood:x,iron:g,metal:p,bone:y,fabric:_,rock:v,trim:M,deep:E,rust:A,black:C,candles:w,stain:S,panel:N}=i,{sin:U,cos:P,PI:L,min:O,max:H,floor:q}=Math,k=2*L,tt=Array.from({length:9},()=>ib(t)),ht=new ls(1,0),ut=Sf(m),St=Sf(g);i.sectional.add(ut),i.sectional.add(St),ut.emissiveMap=ut.map,ut.emissive.setHex(3224891),ut.shininess=14,St.emissive.setHex(854536),St.shininess=29;let Tt=[v,M,10722705,7694688,11184293,7104350,7959657],Xt=[9335870,11836019,6571320,7234903],pt=[13547927,10323299,14142639,9931118,11509118],J=b=>b[Math.floor(t()*b.length)],ct=(b,F,G,K,X,Y,et,lt,Q)=>n(J(tt),ut,J(Tt),b,F,G,K,X,Y,s(et,lt,Q)),Ct=f(16,13),kt=(b,F,G,K,X,Y=1,et=-.04)=>{let lt=new Ne().setFromEuler(new mn(et,K,X,"YXZ")),Q=e(0,.145*Y,0).applyQuaternion(lt);n(Ct,u,J(pt),b-Q.x,F+.135*Y-Q.y,G-Q.z,Y,Y,Y,lt)};function Mt(b,F,G=A){let K=new cs(b),X=H(1,Math.round(K.getLength()/F)),Y=e(0,1,0),et=new Ne,lt=new Ne;for(let Q=0;Q<=X;Q++){let nt=K.getPointAt(Q/X);lt.setFromUnitVectors(Y,K.getTangentAt(Q/X)),et.setFromAxisAngle(Y,.31+Q%2*L*.5+t()*.23),n(c,St,G,nt.x,nt.y,nt.z,F*.49,F*.766,F*.713,lt.multiply(et))}}function $t(b,F,G,K=x){let X=J(Xt);o(K,X,b,F,G,5,G*.78);let Y=F.clone().sub(b).normalize();for(let et=0;et<5;et++){let lt=t()*k,Q=e(U(lt)*G*.64,P(lt)*G*.45,U(lt+1.4)*G*.72).add(F);o(K,X,Q,Q.clone().addScaledVector(Y,G*(.35+2.6*t())),G*.28,3,.002)}}function me(b,F,G,K,X,Y){for(let et=0;et<Y;et++){let lt=t()**.865,Q=t()*k,nt=b+P(Q)*G*lt,ft=F+U(Q)*K*lt,Et=(.1+.19*t())*(1.07-lt*.6),At=Et*(.31+.59*t()),yt=Et*(.5+.63*t()),qt=X*(1-lt)**1.63;ct(nt,qt*(.41+.59*t())+At*.39,ft,Et,At,yt,(t()-.5)*.85,t()*L,(t()-.5)*.77)}for(let et=0;et<Y*1.15;et++){let lt=.61+t()*.91,Q=t()*k,nt=.009+.079*t()**1.6;n(ht,ut,J(Tt),b+P(Q)*G*lt,.013,F+U(Q)*K*lt,nt*1.37,nt*.71,nt,s(t(),t(),t()))}}function V(b,F,G,K,X,Y,et,lt){let Q=(nt=.05)=>{let ft=Math.sqrt(t()),Et=k*t();return e(b+P(Et)*K*ft,G+nt+Y*(1-ft*ft)*(.27+.73*t()),F+U(Et)*X*ft)};for(let nt=0;nt<lt;nt++){let ft=Q(.022),Et=t()*k,At=.093+t()*.246,yt=ft.clone().add(e(P(Et)*At,(t()-.5)*.16,U(Et)*At));yt.y=H(G+.012,yt.y);let qt=.012+.013*t(),W=J(pt);o(y,W,ft,yt,qt,5,qt*.79);for(let wt of[ft,yt])n(ht,y,W,wt.x,wt.y,wt.z,qt*2.13,qt*1.46,qt*1.84,s(t()*k,t(),t()))}for(let nt=0;nt<et;nt++){let ft=Q(-.028);kt(ft.x,ft.y,ft.z,(t()-.5)*3.35,(t()-.5)*2.35,.77+.37*t(),-.48+t()*.81)}}function Ut(b,F,G,K){let X=(Y,et,lt)=>e(b+Y*P(K)+lt*U(K),F+et,G-Y*U(K)+lt*P(K));for(let Y=0;Y<10;Y++){let et=.152+.05*U(Y*.47),lt=.132+.041*P(Y*.32),Q=Y*.043-.18,nt=[];for(let Et=0;Et<9;Et++){let At=Et*.62-.87;nt.push(X(et*P(At),.112+lt*U(At),Q+.031*P(At*.75)))}a(y,J(pt),nt,.01+t()*.005,10,4);let ft=X(.006,.214,Q);n(ht,y,12168328,ft.x,ft.y,ft.z,.052,.051,.031,s(K,0,.1))}}function se(b,F,G,K,X){Mt([e(b+.38,8,G-.16),e(b,F+X,G)],.148);for(let Y of[0,.129,.72,.86]){let et=Y>.75?.72:1,lt=new bi(K*et,.031,5,19);n(lt,g,A,b,F+X*Y,G,1,1,1,s(L/2))}for(let Y=0;Y<10;Y++){let et=Y*L/5,lt=K*U(et),Q=K*P(et);Y===3||Y===4||a(g,E,[e(b+lt,F,G+Q),e(b+lt,F+X*.67,G+Q),e(b+lt*.75,F+X*.86,G+Q*.75),e(b,F+X,G)],.019,7,5)}o(x,10589054,e(b,F-.018,G),e(b,F+.012,G),K,13),kt(b-.04,F+.034,G+.11,.42,.58),d(b,F+.09,G,8),Ut(b,F+.226,G,-.39)}Mt([e(-5.07,7.42,.69),e(-7.16,5.76,-.33),e(-9.18,5.83,-1.39),e(-10.85,6.93,-2.9)],.207),Mt([e(-5.46,6.93,-.41),e(-6.32,5.41,-1.17),e(-7.49,4.77,-2.11),e(-9.87,5.75,-3.11),e(-10.78,6.9,-4.42)],.144,12358774),Mt([e(5.6,7.65,.18),e(7.48,5.75,-2.3),e(9.37,6.01,-4.09),e(10.59,7.6,-6.4)],.236),Mt([e(-5.06,6.32,.77),e(-4.47,5.02,-1.22),e(-4.42,3.45,-3.23),e(-4.49,3.66,-5.2),e(-5.12,6.03,-7.12)],.164),Mt([e(5.75,5.68,-7.76),e(6.43,3.98,-7.2),e(7.28,3.66,-6.76),e(9.63,4.76,-6.8),e(10.8,5.88,-7.59)],.18),yield,se(-6.45,2.58,-2.12,.379,1.49),se(8.17,3.17,6.31,.32,1.16),se(-8.87,3.81,11.16,.474,1.62);for(let[b,F]of[[-10.8,-6.68],[-10.89,1.78],[-8.36,-14.71]]){yield;let G=F<-12,K=(lt,Q,nt)=>G?e(b+lt,Q,F+nt):e(b+nt,Q,F+lt),X=(lt,Q,nt,ft,Et,At,yt=x,qt=9994605)=>{let W=K(lt,Q,nt);r(yt,qt,W.x,W.y,W.z,ft,Et,At,G?0:L*.5)};X(0,2.12,.15,1.48,4.04,.19,g,C);for(let lt of[-1,1])X(lt*.77,2.04,.27,.129,4.29,.39,m,v);for(let lt=0;lt<9;lt++){let Q=.18+.422*lt;X(0,Q,.295,1.46,.067,.36);for(let nt=0;nt<5;nt++){if(t()>.83)continue;let ft=K((nt-2)*.279,Q+.06,.39);kt(ft.x,ft.y,ft.z,(G?0:L*.5)+t()-.5,t()-.5,.77+t()*.38,-.12+t()*.32)}}let Y=K(.42,3.81,.61),et=K(-.67,.27,.61);o(x,A,Y,et,.042,5)}yield;for(let[b,F,G,K,X,Y]of[[-5.05,.23,1.13,1.55,.7,64],[5.05,-.03,1.65,2.11,1.12,113],[5.12,-8,1.36,1.39,.62,59],[-10.84,-2.21,.85,1.88,1.04,47],[-2.65,7.63,.84,.95,.42,35],[2.61,7.6,.86,1.31,.26,28],[10.66,-4.39,1.03,3.44,1.87,116],[8.65,-12.1,2.71,2.48,2.15,127],[-9.1,14.58,2.32,1.34,1.41,55],[-4.55,-12.7,1.99,1.43,1.63,78],[9.94,11.46,.99,2.05,.86,72]])me(b,F,G,K,X,Y),yield;for(let[b,F,G,K,X,Y,et,lt]of[[-4.69,.79,.034,1.04,.94,.48,17,96],[-9.94,-5.73,.031,.56,1.36,.56,12,77],[-5.69,-8.3,.09,.7,1.39,.38,9,53],[8.63,-11.8,.111,1.27,.77,.698,14,39],[-2.44,7.98,.066,.69,.53,.24,8,65],[2.76,7.45,.061,.76,.51,.23,4,33],[3.77,-12.11,.58,.74,1.02,.68,13,77],[-6.45,14.56,.056,2.36,.61,.53,11,67],[10.38,10.82,.02,.62,.86,.32,8,58]])yield,V(b,F,G,K,X,Y,et,lt);yield;for(let b=0;b<7;b++){let F=.45+b*.137;ct(10.92-.31*U(F),.39+b*.349,-4.95+.76*P(F),.419,.263,.51,t()*.298,t()*.49,-.19)}for(let b=0;b<5;b++){let F=e(10.38+t()*.22,.13,-2.14-t()*1.19),G=e(10.73,2.64+t()*1.92,-4.16-t()*1.198);$t(F,G,.102+t()*.124)}for(let[b,F,G,K,X]of[[10.44,-5.97,3.43,0,4.2],[8.3,-14.51,3.92,-1.97,1.8],[5.27,.65,4.35,.31,-.027],[-10.55,-4.29,2.15,.13,1.97],[-7.24,14.54,2.67,2.14,.187]])$t(e(b,.08,F),e(b+K,G,F+X),.157),$t(e(b+.16,.12,F+.17),e(b+K*.84,G*.77,F+X*.86),.091);Ut(-3.98,.056,.54,.42),Ut(-1.91,.018,7.698,-1.19),Ut(5.82,.28,1.42,.46),Ut(-3.57,.08,-9.71,-.68);for(let b=0;b<59;b++){let F=k*t(),G=(t()<.5?-1:1)*(2.5+t()*7.3),K=-9.82+22.54*t(),X=.13+t()*.51;$t(e(G,.038,K),e(G+X*U(F),.012+t()*.066,K+X*P(F)),.023+t()*.046)}yield,Mt([e(-2.89,.831,7.32),e(-2.54,.91,7.54),e(-2.24,.826,7.66),e(-2.035,.61,7.681),e(-2.027,.213,7.731),e(-1.75,.095,7.687),e(-1.26,.033,7.398)],.103,11241318),Mt([e(2.265,.82,7.37),e(2.177,.81,7.212),e(2.13,.31,7.036),e(2.01,.09,6.847)],.093);for(let b=0;b<4;b++){let F=.97+b*.791;ct(-2.297,.202+b*.114,7.34,.234,.106,.267,.062*b,F,.086)}for(let b=0;b<11;b++)ct(5.02+.411*U(b*1.35),.199+b*.092,.74+.243*P(b),.391,.149,.366,t()*.161,t()*1.783,t()*.28);Mt([e(5.11,5.6,.876),e(5.27,4.88,.907),e(5.808,3.67,.49),e(5.598,2.51,-.11)],.12);for(let[b,F,G,K,X,Y]of[[-4.9,1.903,.633,-4.42,2.11,1.31],[4.68,2.44,.361,4.31,2.91,.91],[-5.143,1.8,-7.35,-5.181,1.89,-6.47],[-10.59,2.19,-4.039,-10.14,2.31,-3.84],[-10.59,2.08,-3.796,-10.074,2.09,-3.918],[.63,2.84,14.48,.772,2.48,13.81]])$t(e(b,F,G),e(K,X,Y),.049);function ee(){let b=document.createElement("canvas");b.width=512,b.height=768;let F=b.getContext("2d");for(let K=0;K<87;K++){let X=256+(t()-.5)*442,Y=.7+t()**4*11,et=67+t()**1.81*633;F.lineWidth=Y,F.lineCap="round";let lt="rgba("+(72+q(t()*61))+",10,6,"+(.21+t()*.68)+")";F.strokeStyle=lt,F.fillStyle=lt,F.beginPath(),F.moveTo(X,-5);for(let Q=1;Q<20;Q++)F.lineTo(X+U(Q*.53+K)*2+t()*1.8,et*Q/20);F.stroke(),F.beginPath(),F.ellipse(X,et,Y*.49,Y*.92,0,0,k),F.fill()}for(let K=0;K<3100;K++){let X=256+(t()-.5)*492,Y=t()**4*702,et=.13+t()**2*5;F.fillStyle="rgba(89,7,7,"+(.13+t()*.68)+")",F.beginPath(),F.ellipse(X,Y,et*.76,et*1.36,t()-.5,0,k),F.fill()}let G=new ti(b);return G.colorSpace=dn,new hi({map:G,side:on,depthWrite:!1,transparent:!0,specular:5576468,shininess:26,emissiveMap:G,emissive:7538688})}yield;let Rt=ee(),Ot=(b,F,G,K,X,Y)=>n(N,Rt,16777215,b,F-X*.5,G,K,X,1,s(0,Y));Ot(.082,2.113,-12.439,1.24,1.26,0),Ot(-10.588,2.177,-4.01,.96,2.06,L*.5),Ot(-10.589,2.04,-3.83,.51,1.026,L*.5),Ot(.703,2.816,14.532,.846,2.182,L),Ot(-4.191,.629,.516,.573,.532,0),Ot(2.126,.714,7.59,.75,.577,-L*.5),Ot(-2.128,.714,7.62,.59,.676,L*.5);for(let[b,F,G,K,X]of[[-10.588,-4.179,1.31,1.41,L*.5],[.722,14.542,1.399,1.613,L],[10.584,-5.031,.719,.661,-L*.5]])n(N,S,16777215,b,X===L?2.668:1.926,F,G,K,1,s(0,X));let Pt=new ke(1.266,2.37,21,18),Kt=Pt.attributes.position;for(let b=0;b<Kt.count;b++){let F=Kt.getX(b),G=Kt.getY(b);Kt.setX(b,F+G*.138+.082*U(3.8*G)),Kt.setZ(b,.143*U(16*F+2*G)+.084*P(24*F-1.3*G)),Kt.setY(b,G+.36*F)}Pt.computeVertexNormals(),n(Pt,_,10186601,10.186,2.69,-4.81,1,1,1,s(-.11,-L*.5)),Mt([e(10.415,4.45,-5.12),e(10.083,3.74,-4.67),e(10.063,3.799,-4.133),e(10.406,4.44,-3.62)],.083,10254421);let ne=6.87,Te=-4.46;Mt([e(7.44,10.01,-4.02),e(ne,3.83,Te)],.151);for(let b=0;b<3;b++){let F=b*k/3;Mt([e(ne,3.81,Te),e(ne+.377*U(F),2.994,Te+.377*P(F))],.074,11571302)}h(p,A,ne,Te,[[.031,2.58],[.169,2.639],[.278,2.777],[.362,2.948],[.396,2.994],[.396,3.029],[.313,3.049],[.253,2.901],[.001,2.892]],21),w(ne,2.904,Te,7,.253);for(let b=0;b<6;b++){let F=e(-2.519+t()*.19,.788+t()*.04,7.897),G=e(-2.17+t()*.18,.812+b*.024,7.59+.157*t());o(y,J(pt),F,G,.021,7,.016);for(let K of[F,G])l(y,J(pt),K.x,K.y,K.z,.036,.031,.047,t())}Mt([e(-2.59,.912,7.699),e(-2.26,.993,7.592),e(-2.16,.872,7.526),e(-2.092,.67,7.432),e(-2.123,.31,7.289),e(-1.93,.067,7.15)],.108,11507062);for(let b=0;b<7;b++){let F=.206+b*.12;ct(10.209,F,3.187+t()*.42,.244+t()*.076,.125,.27,.147,t(),t()*.042)}let D=Sf(x);for(let[b,F]of[[-9.984,-6.47],[-9.917,1.543],[10.155,1.92]]){let G=b<0?-10.093:10.082;for(let K=0;K<2;K++){let X=F+K*.27,Y=e(G,.243,X+.064),et=e(G+.078,1.59+K*.319,X);o(D,5652524,Y,et,.046,5)}}}function Sf(i){let t=i.clone();return t.onBeforeCompile=i.onBeforeCompile,t}var zm="./assets/panels.webp?v=912a3f55a281";var Bm="./assets/chapelStone.webp?v=977a16e7b3bc";var Vm="./assets/chapelFloor.webp?v=3b14ba557419";function*Hm(i){function t(M,E=!0){let A=new ti(M);return A.colorSpace=E?dn:hs,A.wrapS=A.wrapT=Oi,A.anisotropy=4,A}function e(M){let E=new Float32Array(M*M);for(let A=0;A<E.length;A++)E[A]=i()-.5;return(A,C)=>{A*=M,C*=M;let w=Math.floor(A),S=Math.floor(C),N=w&M-1,U=(S&M-1)*M,P=w+1&M-1,L=(S+1&M-1)*M;return A-=w,C-=S,A=A*A*(3-2*A),C=C*C*(3-2*C),(E[N+U]*(1-A)+E[P+U]*A)*(1-C)+(E[N+L]*(1-A)+E[P+L]*A)*C}}let n=[4,8,16,32,64,128,256].map(e);function s(M,E=M){let A=document.createElement("canvas");return A.width=M,A.height=E,A}function r(M=512){let E=s(M),A=E.getContext("2d"),C=A.createImageData(M,M),w=new Float64Array(M*M);for(let S=0;S<w.length;S++)w[S]=.2*(i()-.5);return{data:C.data,grain:w,finish(S=!0){return A.putImageData(C,0,0),t(E,S)}}}function o(M,E,A,C,w){M[E]=A,M[E+1]=C,M[E+2]=w,M[E+3]=255}function a(M,E,A,C,w,S,N,U,P,L,O,H){let q=(L+.6*O+.3*H)*.025;S=S*C+q;let k=Math.floor(S);S-=k,w=w*A+.45*(k&1)+.15*Math.sin(k*2*Math.PI/C)+q*.6;let tt=Math.floor(w);w-=tt;let ht=Math.min(Math.min(w,1-w)*C/A,Math.min(S,1-S)),ut=Math.min(1,ht*31),St=ht<.047?(S<.05||w<.04?1:-1)*.2:0,Tt=(160+48*N+125*U+14*Math.sin((tt+1)*2*Math.PI/A+k*2*Math.PI/C))*(.25+.75*ut+St*ut),Xt=Math.max(0,P*2+L*.4);o(M,E,Tt*(.98+.05*Xt),Tt*.98,Tt*(1.01-.12*Xt))}let l=r(),c=r();yield;let h=r(),u=r(256),f=r();yield;let d=s(256,640),m=d.getContext("2d");m.fillStyle="#590d14",m.fillRect(0,0,256,640),m.strokeStyle="#b1874f",m.lineWidth=4,m.strokeRect(12,10,232,609),m.strokeRect(22,20,212,589),m.translate(128,240);for(let M=0;M<24;M++)m.rotate(Math.PI/12),m.beginPath(),m.moveTo(0,40),m.lineTo(0,M%3===0?88:62),m.stroke();m.beginPath(),m.arc(0,0,38,0,Math.PI*2),m.stroke(),m.fillStyle="#b1874f",m.beginPath(),m.moveTo(0,-27),m.lineTo(12,0),m.lineTo(0,27),m.lineTo(-12,0),m.fill(),m.fillRect(-5,39,10,184),m.resetTransform();for(let M=0;M<6e3;M++)m.fillStyle="rgba(15,12,8,"+i()*.42+")",m.fillRect(i()*256,i()*640,i()*6,i()*6);m.globalCompositeOperation="destination-out";for(let M=0;M<256;M+=5){let E=i()*70+Math.abs(M-128)*.75;m.beginPath(),m.moveTo(M-10,640),m.lineTo(M+4,640-E),m.lineTo(M+10,640),m.fillStyle="#fff",m.fill()}for(let M=0;M<120;M++)m.beginPath(),m.ellipse(i()*256,i()*640,i()*2,i()**3*45,.02,0,Math.PI*2),m.fill();yield;let x=r(256),g=r();yield;for(let M=0,E=0;M<512;M++){let A=M/512;for(let C=0;C<512;C++,E++){let w=C/512,S=n[0](w,A),N=n[1](w,A),U=n[2](w,A),P=n[3](w,A),L=n[4](w,A),O=n[5](w,A),H=n[6](w,A),q=.8*S+.6*N+.43*U+.3*P,k=.3*L+.25*O+.2*H,tt=E*4,ht=158+57*q+135*(k+l.grain[E])+17*O+18*H,ut=Math.max(0,U+L+q*.5);o(l.data,tt,ht,ht-6*ut,ht-25*ut);let St=Math.max(0,Math.min(1,(-q+U*.4+O*.27-.16)*3)),Tt=174+62*q+95*(k+c.grain[E])+12*Math.sin((A+U*.002)*510*Math.PI);o(c.data,tt,Tt*(1-.67*St),Tt*(.84-.06*St),Tt*(.63+.15*St)),o(h.data,tt,128+78*(q+.34*U+.5*P+.27*L+.17*O),128+124*(n[3](w+.5,A+.1)+.74*L+.55*O+.4*H),128+163*(k+h.grain[E]));let Xt=152+58*q+85*(k+f.grain[E])+53*n[5](w+.01*q,A*.125)+39*n[6](w+.004*U,A*.0625);if(o(f.data,tt,Xt,Xt*.75,Xt*.56),a(g.data,tt,4,8,w,A,q,k+g.grain[E],U,L,O,H),((C|M)&1)===0){let pt=(M>>1)*256+(C>>1),J=180+85*q+88*(k+u.grain[pt]);o(u.data,4*pt,.815*J,.915*J,J),a(x.data,4*pt,6,6,w,A,q,k+x.grain[pt],U,L,O,H)}}(M%64===63||M===7)&&(yield)}let p=x.finish(),y=l.finish();function _(M,E){E.wrapS=E.wrapT=Lo,ea(M,E)}let v=t(y.image);return _(Bm,v),yield,_(Vm,p),yield,{brick:g.finish(),flags:p,rubble:y,bronze:c.finish(),water:h.finish(!1),stained:u.finish(),oak:f.finish(),banner:t(d),worn:v}}function Gm(i,t,e){let n=new _i(512,288,{type:t.extensions.has("EXT_color_buffer_float")?ys:Pi,depthBuffer:!0}),s=new An;s.layers.set(2);let r=Array.from({length:10},()=>new B(0,0,-10)),o=new pe,a=new B,l={rock:{value:e.flags},water:{value:e.water},reflected:{value:n.texture},viewProj:{value:o},time:{value:0},combat:{value:0},ring:{value:r},hasMirror:{value:0}},c=new be(new ke(22.1,30.1),new He({uniforms:l,vertexShader:`
    varying vec3 world;
    void main() {
      vec4 pos=modelMatrix*vec4(position,1.0);
      world=pos.xyz;
      gl_Position=projectionMatrix*viewMatrix*pos;
    }`,fragmentShader:`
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
    }`}));c.rotation.x=-Math.PI/2,c.renderOrder=2,i.add(c);let h=!0,u=-1,f=0;return c.onBeforeRender=(d,m,x)=>{if(!h||x===s||!x.isPerspectiveCamera||u===l.time.value)return;u=l.time.value,x.getWorldPosition(s.position),s.position.y*=-1,x.getWorldDirection(a),a.y*=-1,s.up.setFromMatrixColumn(x.matrixWorld,1),s.up.y*=-1,s.lookAt(a.add(s.position)),s.projectionMatrix.copy(x.projectionMatrix),s.projectionMatrixInverse.copy(x.projectionMatrixInverse),s.updateMatrixWorld(!0),o.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);let g=t.getRenderTarget(),p=t.shadowMap.autoUpdate,y=t.xr.enabled;t.xr.enabled=!1,t.shadowMap.autoUpdate=!1,t.setRenderTarget(n),t.clear(),t.render(i,s),t.setRenderTarget(g),t.xr.enabled=y,t.shadowMap.autoUpdate=p,l.hasMirror.value=1},{update(d,m,x){l.time.value=d,l.combat.value=m,h=x,x||(l.hasMirror.value=0)},reset(){for(let d of r)d.set(0,0,-10);u=-1,f=0},ripple(d,m){r[f++%r.length].set(d,m,l.time.value)}}}var en=Math.PI,gi=en*2,{sin:fe,cos:Pe}=Math,It=(i,t,e)=>new B(i,t,e),qi=16777215,vn=[-1,1];function*Wm(i,t){let e=395481,n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=yield*Hm(n);yield;let r=new ai;r.name="\u0421\u043E\u0431\u043E\u0440";let o=new ai;o.name="\u041D\u0435\u043C\u043E\u0439 \u043A\u043E\u043B\u043E\u043A\u043E\u043B",o.position.set(0,8.635,-11.84),o.scale.set(1.147,1.129,1.11),r.add(o),i.add(r),i.background=new jt(1647661),i.fog=new Ga(4410968,.0256);let a=new Xr(12967929,9405586,.73),l=new dr(12770815,1.57);l.position.set(-5,12,-12);let c=new dr(13820927,.62);c.position.set(6,6,9);let h=new Hi(16718856,0,12,1.55),u=new Hi(16756057,.73,4.6,1.71);u.position.set(6.87,3.31,-4.46);let f=new Hi(7511232,5.18,7.37,1.39);f.position.set(-8,4.711,3.224),r.add(u,f),h.position.set(0,2.85,-11.1),r.add(a,l,c,h);let d=[],m=[];for(let T of vn)for(let R of[-8,0,8]){let z=new Hi(16750918,1.55,4.5,1.65);z.position.set(T*3.94,1.32,R+.34),d.push(z),r.add(z)}function x(T,R,z,Z,rt,ot={}){let mt=new hi({map:T,vertexColors:!0,shininess:z,specular:Z,bumpMap:rt?T:null,bumpScale:rt,...ot});return mt.userData.scale=R,mt}let g=x(s.brick,.195,17,2237732,.17),p=x(s.worn,.55,22,3948870,.113),y=x(s.bronze,.97,49,8353132,.074),_=x(s.rubble,.88,38,5262405,.024),v=x(s.oak,.34,12,2368286,.07),M=x(s.rubble,1.15,10,2103057,.018),E=x(s.banner,0,5,1182988,0,{side:on,alphaTest:.5}),A={value:0},C={value:15};km([g,p,v,_],s.water),E.onBeforeCompile=T=>{T.uniforms.windTime=A,T.uniforms.hitAge=C,T.vertexShader=`uniform float windTime,hitAge;
`+T.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float loose=pow(1.-uv.y,1.57);
      float blow=exp(-2.3*hitAge)*sin(hitAge*7.6);
      transformed.z+=loose*(.089+.066*sin(windTime*.79+position.x+position.y*1.74)+.8*blow);
      transformed.x+=loose*.073*sin(windTime*1.48+position.z+position.y*.93);
      transformed.y+=loose*(.044*sin(windTime*1.45+position.x*5.)+.14*blow);
    `)};let w=new gn({vertexColors:!0}),S=ea(zm);S.colorSpace=dn,S.anisotropy=4;let N=x(S,0,28,5325106,.071);N.emissiveMap=S,N.emissive.setHex(4804701),_.emissiveMap=s.rubble,_.emissive.setHex(1711392),p.emissiveMap=s.worn,p.emissive.setHex(1843492),v.emissiveMap=s.oak,v.emissive.setHex(2498076);function U(T,R,z,Z,rt){let ot=new ke(Z,rt,8,8),mt=ot.attributes.uv;for(let gt=0;gt<mt.count;gt++)mt.setX(gt,.004+.492*mt.getX(gt));Ut(ot,N,16249837,T,rt*.5,R,1,1,1,Rt(0,z))}let P=new gn({vertexColors:!0,map:S,side:on,fog:!1}),L=new gn({vertexColors:!0,side:on,color:3344128}),O=new Map,H=new Set([p,M,_]);function q(T,R,z){if(k!==r||!H.has(T))return T.id*100;let Z=R<-7?0:R<-3?1:R<3?2:R<7?3:4,rt=z<-10?0:z<-4?1:z<4?2:z<10?3:4;return T.id*100+1+rt*5+Z}let k=r,tt=new Ne,ht=new pe,ut=new ge,St=new jt,Tt=It(),Xt=It(),pt=new Ne,J=new zi,ct=new hr(1,6,4),Ct=new bi(1,.15,4,9),kt=It(0,1,0),Mt=It(),$t=It();function me(T,R,z){let Z=new z(R);return T&&Z.set(T),Z}function V(T,R,z){if(R>T.capacity){let Z=Math.max(256,R,T.capacity*2);T.pos=me(T.pos,Z*3,Float32Array),T.nor=me(T.nor,Z*3,Float32Array),T.uv=me(T.uv,Z*2,Float32Array),T.col=me(T.col,Z*3,Float32Array),T.capacity=Z}(!T.idx||z>T.idx.length)&&(T.idx=me(T.idx,Math.max(768,z,2*(T.idx?.length||0)),Uint32Array))}function Ut(T,R,z,Z=0,rt=0,ot=0,mt=1,gt=1,xt=1,vt=pt){let Jt=q(R,Z,ot),he=O.get(Jt);he||(he={mat:R,count:0,used:0,capacity:0,pos:null,nor:null,uv:null,col:null,idx:null},O.set(Jt,he)),ht.compose(Mt.set(Z,rt,ot),vt,$t.set(mt,gt,xt)),ut.getNormalMatrix(ht);let{position:Ue,normal:Ei,uv:Xn}=T.attributes,wn=he.count,Rn=R.userData.scale,yi=T.userData.uvLength;he.count+=Ue.count;let Qe=T.index?.array;V(he,he.count,he.used+(Qe?.length??Ue.count));let{pos:xe,nor:Sn,col:Nn,uv:$i,idx:Ai}=he,Ki=k===r&&R.isMeshPhongMaterial,co=T.userData.ao;St.set(z);for(let Tn=0;Tn<Ue.count;Tn++){Tt.fromBufferAttribute(Ue,Tn).applyMatrix4(ht),Xt.fromBufferAttribute(Ei,Tn).applyNormalMatrix(ut);let Ni=(wn+Tn)*3,Es=(wn+Tn)*2;if(xe[Ni]=Tt.x,xe[Ni+1]=Tt.y,xe[Ni+2]=Tt.z,Sn[Ni]=Xt.x,Sn[Ni+1]=Xt.y,Sn[Ni+2]=Xt.z,Rn&&yi)$i[Es]=Xn.getX(Tn)*yi*Rn+Z,$i[Es+1]=Tt.y*Rn;else if(Rn){let ps=Math.abs(Xt.y)>.72;$i[Es]=(!ps&&Math.abs(Xt.x)>Math.abs(Xt.z)?Tt.z:Tt.x)*Rn,$i[Es+1]=(ps?Tt.z:Tt.y)*Rn}else $i[Es]=Xn?.getX(Tn)||0,$i[Es+1]=Xn?.getY(Tn)||0;let ds=1,Qs=0;if(Ki){let ps=Math.max(Tt.y,0);if(ds=(.45+.55*Math.min(1,ps/.65))*(1-.47*Math.min(1,Math.max(ps-7,0)/8)),R===g&&(ds*=.88),ps<3){let ho=Math.abs(Tt.z-Math.round(Tt.z/8)*8),As=Math.abs(Tt.x)-4.26;Qs=.29/Math.max(.35,(ps-1.05)**2+As*As+ho*ho),R===M&&(Qs+=.4)}}co&&(ds*=co[Tn],Qs=0),Nn[Ni]=St.r*(ds+Qs),Nn[Ni+1]=St.g*(ds+Qs*.3),Nn[Ni+2]=St.b*(ds+Qs*.08)}let lo=he.used;if(Qe)for(let Tn=0;Tn<Qe.length;Tn++)Ai[lo++]=wn+Qe[Tn];else for(let Tn=0;Tn<Ue.count;Tn++)Ai[lo++]=wn+Tn;he.used=lo}function*se(){let T=0;for(let R of O.values()){let z=R.mat,Z=new Oe;for(let[mt,gt,xt]of[["position",R.pos,3],["normal",R.nor,3],["uv",R.uv,2],["color",R.col,3]]){let vt=R.count*xt,Jt=vt<gt.length*.9?gt.slice(0,vt):gt.subarray(0,vt);Z.setAttribute(mt,new pn(Jt,xt))}let rt=R.idx.subarray(0,R.used);Z.setIndex(new pn(R.count>65535?rt.slice():new Uint16Array(rt),1)),Z.computeBoundingSphere();let ot=new be(Z,z);ot.matrixAutoUpdate=!1,k.add(ot),T+=Z.attributes.position.count,T>95e3&&(T=0,yield)}O.clear()}let ee=new mn,Rt=(T=0,R=0,z=0)=>tt.setFromEuler(ee.set(T,R,z)),Ot=(T,R,z,Z,rt,ot,mt,gt,xt=0,vt=0,Jt=0)=>Ut(J,T,R,z,Z,rt,ot,mt,gt,Rt(Jt,xt,vt)),Pt=(T,R,z,Z,rt,ot,mt,gt,xt=0,vt=0)=>Ut(ct,T,R,z,Z,rt,ot,mt,gt,Rt(0,xt,vt));function Kt(T,R,z,Z,rt=12,ot=6){let mt=new cs(z);Ut(new cc(mt,rt,Z,ot,!1),T,R)}function ne(T,R,z,Z,rt,ot=7,mt=rt){let gt=Z.clone().sub(z),xt=gt.length(),vt=z.clone().lerp(Z,.5);Ut(new qn(mt,rt,xt,ot,1,rt<.028&&T===M),T,R,vt.x,vt.y,vt.z,1,1,1,tt.setFromUnitVectors(kt,gt.normalize()))}let Te=new Map;function D(T,R,z,Z,rt,ot=16,mt=0,gt=gi){let xt=rt.length>=10?[ot,mt,gt,...rt].join(","):null;if(xt&&Te.has(xt)){Ut(Te.get(xt),T,R,z,0,Z);return}let vt=rt.map(([he,Ue])=>new Dt(he,Ue)),Jt=new oc(vt,ot,mt,gt);Jt.userData.uvLength=rt.reduce((he,Ue)=>he+Ue[0],0)*gt/rt.length,xt&&Te.set(xt,Jt),Ut(Jt,T,R,z,0,Z)}let b=12105132,F=14275518,G=4737611,K=7829113,X=12230255,Y=9730151,et=3552050;function lt(T,R,z,Z,rt=1){D(p,b,T,R,[[z*1.2,Z],[z*1.2,Z+.2*rt],[z,Z+.25*rt],[z*.84,Z+.53*rt],[z*.9,Z+.59*rt],[z*.55,Z+.64*rt],[.001,Z+.64*rt]],8)}function Q(T,R,z,Z,rt=p,ot=F){let mt=T.clone().lerp(R,.5);mt.y+=z;for(let gt of[T,R]){let xt=[];for(let vt=0;vt<=8;vt++){let Jt=vt/8,he=(1-Math.cos(Jt*1.32))/(1-Math.cos(1.32)),Ue=gt.clone().lerp(mt,he);Ue.y=gt.y+z*fe(Jt*1.18)/fe(1.18),xt.push(Ue)}Kt(rt,ot,xt,Z,9,7)}}function nt(T,R){D(p,b,T,R,[[1.04,-.05],[1.04,.18],[.97,.22],[.97,.35],[.83,.41],[.88,.46],[.88,.55],[.76,.61],[.68,.84],[.68,.92],[.73,.97],[.73,1.05],[.62,1.09],[.6,6.62],[.66,6.68],[.66,6.91],[.74,7.05],[.78,7.55],[1,7.63],[1,7.82],[.9,7.86],[.95,8.04],[0,8.04]],12,en/12);for(let z=0;z<8;z++){let Z=z*en/4,rt=z%2===0?.166:.125,ot=T+fe(Z)*.614,mt=R+Pe(Z)*.614;D(p,z%2===0?F:b,ot,mt,[[rt*1.32,.49],[rt*1.35,.63],[rt,.82],[rt,1.09],[rt*1.15,1.18],[rt*.95,1.25],[rt*.95,6.55],[rt*1.2,6.6],[rt*1.2,6.72],[rt,6.78],[rt*1.12,7.04],[rt*1.41,7.42],[rt*1.35,7.58]],7),Pt(p,F,T+fe(Z)*.79,7.24,R+Pe(Z)*.79,.12,.22,.14,Z,0)}for(let z of[1.22,6.68,7.65])D(_,Y,T,R,[[.75,z],[.8,z+.026],[.8,z+.072],[.75,z+.095]],24)}for(let T of vn){Ot(g,K,T*11.25,8.35,0,.5,16.9,30),Ot(g,K,0,8.35,T*15.25,22,16.9,.5);for(let R of[.25,1.22,7.8,8.28,13]){let z=R<1?.4:.16;Ot(p,b,10.91*T,R,0,z*1.4,z,30),Ot(p,b,0,R,14.91*T,22,z,z*1.4)}for(let R of[-14.78,-8,0,8,14.78])yield,nt(5.1*T,R),nt(11.12*T,R),Q(It(5.1*T,7.84,R),It(11*T,7.84,R),4.12,.21);for(let[R,z]of[[-15,-8],[-8,0],[0,8],[8,15]]){yield;for(let Z of[5.1,10.85]){Q(It(T*Z,7.84,R),It(T*Z,7.84,z),5.08,.36,p,b);for(let rt of[-.34,.34])Q(It(T*Z+rt,7.7,R),It(T*Z+rt,7.7,z),5.1,.105)}for(let Z of[R,z]){let rt=[It(T*5.1,7.8,Z),It(T*4.55,10.8,Z+(R+z-2*Z)*.045),It(T*2.45,14.1,Z+(R+z-2*Z)*.247),It(0,15.23,(R+z)/2)];Kt(p,b,rt,.2)}}}Ot(g,G,0,16.65,0,22,.4,30);for(let T of[-14.72,-8,0,8,14.72]){Q(It(-5.1,7.85,T),It(5.1,7.85,T),7.45,.35,p,b);for(let R of[-.33,.33])Q(It(-5.1,7.7,T+R),It(5.1,7.7,T+R),7.36,.12)}yield,Te.clear();function ft(T,R,z,Z,rt,ot,mt,gt,xt=!1){let vt=(xe,Sn,Nn=0)=>It(T+Pe(mt)*xe+fe(mt)*Nn,Sn,R-fe(mt)*xe+Pe(mt)*Nn),Jt=new Go;Jt.moveTo(-z,Z),Jt.lineTo(z,Z),Jt.lineTo(z,rt),Jt.bezierCurveTo(z,rt+ot*.44,z*.65,rt+ot*.8,0,rt+ot),Jt.bezierCurveTo(-z*.65,rt+ot*.8,-z,rt+ot*.44,-z,rt),Jt.closePath();let he=new ac(Jt,16),Ue=he.attributes.uv;for(let xe=0;xe<Ue.count;xe++)Ue.setXY(xe,(Ue.getX(xe)/(2*z)+.5)*.492+.506,(Ue.getY(xe)-Z)/(rt+ot-Z));Ut(he,gt?P:w,gt||856599,T,0,R,1,1,1,Rt(0,mt));let Ei=xt?.19:.13;for(let xe=0;xe<2;xe++){let Sn=z+xe*.18;Q(vt(-Sn,rt,.06),vt(Sn,rt,.06),ot+xe*.19,Ei*(1-xe*.3),p,xe?F:b);for(let Nn of vn)ne(p,b,vt(Sn*Nn,Z,.06),vt(Sn*Nn,rt,.06),Ei*(1-xe*.3),8)}let Xn=vt(0,Z,.04);if(Ot(p,F,Xn.x,Z,Xn.z,z*2+.44,.21,.39,mt),!gt)return;let wn=xt?6:3;for(let xe=0;xe<=wn;xe++){let Sn=(xe/wn*2-1)*z;if(ne(_,G,vt(Sn,Z,.03),vt(Sn,rt,.03),xt?.061:.035,6),xe<wn){let Nn=z*2/wn;Q(vt(Sn,rt,.03),vt(Sn+Nn,rt,.03),Nn*1.1,Nn*.055,_,G)}}for(let xe=Z+1;xe<rt;xe+=1.24)ne(_,G,vt(-z,xe,.02),vt(z,xe,.02),.024,5);let Rn=rt+ot*.52,yi=(xe,Sn,Nn,$i)=>{let Ai=vt(xe,Sn,.06);Ut(new bi(Nn,$i,4,14),p,G,Ai.x,Ai.y,Ai.z,1,1,1,Rt(0,mt))},Qe=ot*.32;yi(0,Rn,Qe,z*.041),yi(0,Rn,Qe*.25,z*.025);for(let xe=0;xe<8;xe++)yi(Pe(xe*en/4)*Qe*.68,Rn+fe(xe*en/4)*Qe*.68,Qe*.287,z*.02);if(xt)for(let xe of vn)Q(vt(0,rt,.07),vt(z*xe,rt,.07),ot*.57,.088,p,G)}ft(0,-14.74,3.45,2.47,9.23,5.12,0,11189967,!0);for(let T of vn){yield;for(let R of[-11.5,-4,4,11.5]){let z=R===4||R===-11.5?5857900:0;if(ft(T*10.78,R,1.58,z?2.44:.04,5.08,2.17,-T*en/2,z),!z){for(let Z=-2;Z<=2;Z++)Ot(v,10721160,T*10.68,2.4,R+Z*.594,.113,4.73,.57);if(R===-4)U(T*10.606,R,-T*en*.5,2.96,4.755);else for(let Z of[.42,2.58,4.35])Ot(_,5525581,T*10.57,Z,R,.086,.14,3.05);if(R!==-4)for(let Z=-2;Z<=2;Z++)for(let rt of[.42,2.58,4.35])Pt(_,X,T*10.525,rt,R+Z*.594,.054,.054,.054)}}for(let R of vn)ft(T*8,R*14.81,1.52,.9,5.15,2.17,R===-1?0:en,R===1?4608091:0);for(let R of[-8,0,8]){if(T<0&&R===0||T>0&&R===-8)continue;let z=(T<0?1.046:1.32)*(R===0?.86:1),Z=T<0?R===-8?2.78:4.33:R===0?5.01:3.036,rt=new ke(z,Z,41,23),ot=rt.attributes.position,mt=T<0?-.19:.132,gt=(R===0?.05:-.074)*T;for(let xt=0;xt<ot.count;xt++){let vt=ot.getX(xt),Jt=ot.getY(xt),he=1-rt.attributes.uv.getY(xt),Ue=(.221*fe(vt*9.13+R)+.087*fe(vt*38.81)+.518*T*vt)*he*he;ot.setXYZ(xt,vt+gt*he+he*.088*fe(.88*Jt+R),Jt+mt*vt+Ue,.124*fe(vt*12.5+R+Jt*.29)+.069*fe(21*vt-Jt*.45))}rt.computeVertexNormals(),Ut(rt,E,T<0?11770744:14926257,T*5.1,7.27-Z*.5,R+.849),ne(y,X,It(T*5.1-.83,7.27,R+.841),It(T*5.1+.83,7.27,R+.841),.034)}}ft(0,14.78,2.8,0,4.6,3.1,en,0);for(let T=-7;T<=7;T++){let R=7.57-Math.pow(Math.abs(T)/7,1.6)*2.75;Ot(v,10390655,T*.367,R/2,14.72,.354,R,.23);for(let z of[.44,1.86,3.63])Pt(_,X,T*.367,z,14.53,.045,.045,.04)}U(0,14.57,en,5.42,4.69),Q(It(-2.67,4.48,14.51),It(2.67,4.48,14.51),2.86,.29,p,b),Q(It(-2.88,4.59,14.57),It(2.88,4.59,14.57),3.04,.125,y,X);for(let T=-3;T<=3;T++){let R=T*.62;ne(_,G,It(R,4.45,14.55),It(R,7.08-Math.abs(T)*.28,14.55),.062)}for(let T of vn){for(let R of[.43,3.64])Ot(_,G,T*1.423,R,14.56,2.66,.15,.096);Ot(_,Y,2.59*T,2.32,14.53,.14,4.7,.11),Ut(Ct,y,X,T*.553,2.03,14.427,.174,.174,.174)}yield;for(let T=0;T<5;T++)Ot(g,b,0,.088+T*.176,-13-.16*T,9.65-T*.56,.176,4-T*.32),Ot(p,F,0,.156+T*.176,-11-.32*T,9.69-T*.56,.056,.122),Ot(v,8660523,0,.181+T*.176,-11.16-.32*T,1.72,.017,.36);Ot(p,b,0,1.46,-13.23,4.2,1.15,1.31),Ot(p,F,0,2.04,-13.23,4.56,.17,1.52),Ot(p,F,0,.963,-13.23,4.43,.16,1.47);for(let T=-3;T<=3;T++){let R=T*.56;Ot(_,G,R,1.409,-12.554,.46,.69,.061),Q(It(R-.23,1.57,-12.49),It(R+.23,1.57,-12.49),.335,.041,y,X),ne(y,X,It(R-.23,1,-12.49),It(R-.23,1.57,-12.49),.042),ne(y,X,It(R+.23,1,-12.49),It(R+.23,1.57,-12.49),.042)}let Et=[],At=new ls(1,0);function yt(T,R,z,Z,rt){for(let ot=0;ot<Z;ot++){let mt=ot*2.399963,gt=rt*Math.sqrt(ot/Z),xt=T+Pe(mt)*gt,vt=z+fe(mt)*gt,Jt=.09+n()**1.32*.371,he=.033+n()*.039,Ue=n()>.12?16573117:14989706,Ei=Math.abs(T)<3.4&&z>7;if(Ei){D(M,Ue,xt,vt,[[he*1.08,R],[he+.004,R+.022],[he*.97,R+Jt*.85],[he,R+Jt-.02],[he*.91,R+Jt-.001],[he*.743,R+Jt+.008],[he*.44,R+Jt-.013],[0,R+Jt-.017]],12),ne(v,et,It(xt,R+Jt-.023,vt),It(xt+.003,R+Jt+.022,vt),.003,5);for(let Xn=0;Xn<12;Xn++){let wn=Xn*en/6,Rn=Jt-.037-.13*(.5+.5*Pe(wn*2.17)),yi=It(xt+he*.979*fe(wn),R+Math.max(.018,Rn),vt+he*.979*Pe(wn)),Qe=It(xt+he*.913*fe(wn),R+Jt-.004,vt+he*.913*Pe(wn));ne(M,Ue,yi,Qe,.006,5,.017),Pt(M,Ue,yi.x,yi.y,yi.z,.006,.014,.006)}}else ne(M,Ue,It(xt,R,vt),It(xt,R+Jt,vt),he,8,he*.88);for(let Xn=0;Xn<(Ei?0:3);Xn++){let wn=n()*gi,Rn=It(xt+he*.83*fe(wn),R+Jt-.013,vt+he*.83*Pe(wn));ne(M,Ue,It(Rn.x,R+Jt*(.22+.6*n()),Rn.z),Rn,.01,4,.022)}Et.push([xt,R+Jt+.063,vt,.046+n()*.029,n()*50])}}function qt(T,R){let z=new Oe,Z=[],rt=[],ot=[],mt=[],gt=[[.018,.057,-.026,.124],[.045,.064,-.061,.139],[.082,.076,-.122,.142],[.112,.106,-.135,.124],[.144,.112,-.141,.126],[.187,.112,-.146,.136],[.229,.117,-.135,.123],[.262,.106,-.119,.098],[.287,.081,-.086,.065],[.302,.05,-.051,.035],[.31,.001,-.001,.001]];for(let xt=0;xt<=R;xt++){let vt=.018+.292*xt/R,Jt=gt.findIndex(Qe=>Qe[0]>=vt-1e-7),he=gt[Jt],Ue=gt[Math.max(0,Jt-1)],Ei=(vt-Ue[0])/Math.max(.001,he[0]-Ue[0]),Xn=Qe=>Ue[Qe]+Ei*(he[Qe]-Ue[Qe]),wn=Xn(1),Rn=Xn(2),yi=Xn(3);for(let Qe=0;Qe<=T;Qe++){let xe=en*(Qe*2/T-1),Sn=Pe(xe),Nn=fe(xe),$i=Nn*wn,Ai=Math.abs($i),Ki=vt,co=(yi+Rn)*.5+(yi-Rn)*.5*Sn,lo=Math.hypot((Ai-.053)/.039,(Ki-.151+.065*Ai)/.031),Tn=Math.hypot(Ai/Math.max(.005,.014+.245*(.094-Ki)),(Ki-.098)/.031),Ni=1-In.smoothstep(lo,.67,1.18),Es=1-In.smoothstep(Tn,.6,1.3),ds=Math.exp(-(((Ai-.083)/.026)**2+((Ki-.109)/.017)**2)),Qs=Math.exp(-(((Ai-.052)/.048)**2+((Ki-.186)/.015)**2)),ps=Math.exp(-(((lo-1.19)/.245)**2)),ho=.8+.18*fe(Ki*46+Nn*5)+.04*Pe(xe*12+vt*25);if(Sn>0&&(co+=.035*ds+.014*Qs+.008*ps-.039*Ni-.029*Es,co+=.012*Math.exp(-((Ai/.017)**2+((Ki-.147)/.039)**2)),Ki-=.008*ds,ho=Math.max(.004,ho*Math.pow((1-.998*Ni)*(1-.995*Es),3.5))+.078*ds+.09*ps),Z.push($i,Ki,co),rt.push(ho),ot.push(Qe/T,xt/R),Qe&&xt){let As=xt*(T+1)+Qe;mt.push(As-T-2,As-T-1,As,As-T-2,As,As-1)}}}return z.setAttribute("position",new de(Z,3)),z.setAttribute("uv",new de(ot,2)),z.setIndex(mt),z.userData.ao=rt,z.userData.uvLength=.72,z.computeVertexNormals(),z}let W=qt(21,16),wt=qt(58,40),Lt=x(s.rubble,1.81,9,1775119,.011);H.add(Lt);function Nt(T,R,z,Z,rt){let ot=rt>1.2;Ut(ot?wt:W,Lt,15129282,T,R,z,rt,rt,rt,Rt(-.07,Z,-.03));for(let mt of vn)for(let gt=0;gt<4;gt++){let xt=mt*(gt+.5)*.207,vt=fe(xt)*.071,Jt=Pe(xt)*.064+.049,he=.026+.004*fe(gt*34+T*123+mt);Ot(Lt,15194551,T+(vt*Pe(Z)+Jt*fe(Z))*rt,R+(.015+he*.5)*rt,z+(Jt*Pe(Z)-vt*fe(Z))*rt,.014*rt,he*rt,.023*rt,Z+xt,mt*.062,.027)}}function bt(T,R,z,Z){for(let rt=0;rt<Z;rt++){let ot=gi*n(),mt=gi*n(),gt=T+.14*fe(mt),xt=z+.135*Pe(mt),vt=.11+.13*n(),Jt=R+.04+n()*.077,he=It(gt+Pe(ot)*vt,Jt,xt+fe(ot)*vt),Ue=It(gt-Pe(ot)*vt,R+.049,xt-fe(ot)*vt);ne(M,11575692,he,Ue,.022,5);for(let Ei of[he,Ue])Ut(At,M,13548437,Ei.x,Ei.y,Ei.z,.069,.048,.052,Rt(n(),n()))}}for(let T of vn){yield,yt(T*1.73,2.132,-13.08,8,.342);for(let R of[-8,0,8]){let z=T*4.26;Ot(p,b,z,.28,R,.71,.56,1.03),Ot(p,F,z,.602,R,.76,.097,1.15),yt(z,.65,R+.14,T<0?R===0?9:2:R===0?2:6,.28),Nt(z,.65,R-.291,-T*1.12,1.03),bt(z,.65,R-.246,3),Ot(p,b,T*5.3,.27,R+.89,.51,.55,.38),R*T<0&&yt(T*5.3,.55,R+.885,3,.155);for(let Z=0;Z<18;Z++){let rt=n()*gi,ot=.87+n()*.39;Ut(At,p,n()>.33?b:G,5.1*T+fe(rt)*ot,.02,R+Pe(rt)*ot,.07+n()*.19,.04+n()*.2,.15+n()*.16,Rt(n(),n()))}}for(let R of T===-1?[-11.3,-.845,6.41,11.42]:[-11.7,-9.92,-.39,3.86]){let z=T*10.54;Ot(g,b,z,.437,R,1,.894,1.67),Ot(p,F,z,.936,R,1.09,.13,1.71),yt(z,1,R-.25,3+Math.floor(n()*9),.363),Nt(z-T*.168,1,R+.29,-T*1.244,1.09),bt(z-T*.1,1,R+.287,5)}for(let R of vn){let z=R*3.8,Z=T*14.512,rt=T===1?0:.88;lt(z,Z,.56,rt),yt(z,rt+.64,Z,6,.339)}for(let R=0;R<7;R++){let z=T*(2.22+n()*2.35),Z=-11.05-n()*.066;Ut(At,p,b,z,.2,Z,.43*n(),.21+n()*.68,.25+n()*.37,Rt(n(),n()))}}yield;function dt(T,R,z,Z,rt){let ot=R.clone().sub(T),mt=Math.floor(ot.length()/z),gt=new Ne().setFromUnitVectors(kt,ot.normalize());for(let xt=0;xt<=mt;xt++){let vt=T.clone().lerp(R,xt/mt),Jt=new Ne().setFromAxisAngle(kt,xt%2*en*.5+.27+.19*n());Ut(Ct,Z,rt,vt.x,vt.y,vt.z,z*.422,z*.76,z*.608,gt.clone().multiply(Jt))}}let Ht=x(s.rubble,2,13,5254172,.014),re=x(s.oak,.45,12,2366996,.04);function _e(T,R,z,Z){for(let rt=0;rt<19;rt++){let ot=T+(n()-.5)*.81*Z,mt=It(ot,R+.022,z+.013),gt=(.068+.38*n()**2)*Z,xt=It(ot+.025*n(),R-gt,z+.016),vt=.01+n()*.029;ne(Ht,14138247,mt,xt,vt,5,vt*.44),Pt(Ht,14138247,xt.x,xt.y,xt.z,vt*.56,vt,vt*.56),Pt(Ht,14534556,ot,R+.013,z-.068,vt*1.5,vt*.53,.112)}}for(let T of vn){yield;let R=T*2.68,z=7.6,Z=(ot,mt,gt,xt,vt=p)=>{Ot(vt,xt,R,ot,z,mt,gt,mt)};Z(.092,1.1,.21,b),Z(.348,.97,.33,F),Z(.47,.98,.09,G,_),Z(.544,.876,.099,G),Z(.65,1.066,.13,b),Z(.714,1.03,.031,F);for(let ot of vn){Ot(_,Y,R+ot*.372,.362,z+.51,.065,.33,.043);for(let mt of[.246,.44])Pt(y,X,R+ot*.372,mt,z+.53,.022,.022,.023)}Ut(Ct,_,Y,R,.461,z+.586,.136,.139,.134,Rt(0,T*.19,.1)),yt(R-T*.077,.732,z-.146,T<0?4:8,.31);for(let ot=0;ot<(T<0?2:4);ot++){let mt=R-T*(.386+.042*(ot%2)),gt=z-.298+ot*.172,xt=.732+(T<0?[.536,.226]:[.167,.482,.271,.397])[ot];D(M,16309163,mt,gt,[[.079,.732],[.066,.816],[.061,xt-.023],[.065,xt],[.042,xt-.002],[0,xt-.019]],13);for(let vt=0;vt<13;vt++){let Jt=vt*gi/13+.112*fe(vt*1.62),he=.733+(xt-.735)*(.61+.28*fe(7.61*Jt)+.16*Pe(3.1*Jt));ne(M,15849388,It(mt+.061*fe(Jt),Math.max(he,.733),gt+.061*Pe(Jt)),It(mt+.061*fe(Jt),xt-.004,gt+.061*Pe(Jt)),.007,5,.019)}Et.push([mt,xt+.071,gt,.068,8.7+3.7*(ot+.2)])}T<0?(Nt(R+.24,.719,z+.096,.317,1.33),Nt(R+.023,.74,z+.068,.68,1.15),bt(R+.13,.762,z+.293,10),bt(R+.39,.729,z+.174,6)):(Nt(R-.034,.726,z+.248,-.86,1.04),bt(R-.216,.727,z+.31,5)),bt(R+T*.141,.73,z+.232,7),Nt(R+T*.271,.728,z-.226,-T*1.48,1.15),Nt(R-T*.234,.021,z+.578,-T*.37,1.15),_e(R,.728,z+.535,1);for(let ot=0;ot<7;ot++){let mt=z-.34+.049*ot,gt=.728-(ot%3===0?.29:.113+.052*fe(ot*2.42));ne(Ht,13544572,It(R-T*.531,gt,mt),It(R-T*.534,.729,mt),.011,6,.027),Pt(Ht,14269581,R-T*.5,.731,mt,.083,.012,.044)}let rt=new Hi(16760696,.235,3.25,1.64);rt.position.set(R-T*.468,1.331,z+.086),r.add(rt),m.push(rt);for(let ot=0;ot<8;ot++){let mt=[];for(let gt=0;gt<=6;gt++){let xt=en*(.07+gt/7);mt.push(It(R+T*.56+Pe(xt)*(.07+ot*.012),.06+fe(xt)*(.096+ot*.009),z+.1+ot*.049))}Kt(M,12297351,mt,.014,7,4)}for(let ot=0;ot<29;ot++){let mt=n()*gi,gt=.52+n()*.29;Ut(At,p,n()>.27?F:G,R+fe(mt)*gt,.013,z+Pe(mt)*gt,.026+n()*.129,.01+n()*.119,.021+n()*.144,Rt(n(),n()))}dt(It(R+T*.475,.806,z+.451),It(R-.017,.811,z+.465),.088,_,Y),dt(It(R-.017,.811,z+.465),It(R+T*.095,.583,z+.6),.088,_,Y),dt(It(R+T*.095,.583,z+.6),It(R+T*.13,.091,z+.611),.088,_,Y),dt(It(R+T*.13,.091,z+.611),It(R+T*.749,.044,z+.542),.088,_,Y);for(let ot of[-8,0,8]){yield,_e(T*4.26,.652,ot+.571,.76),bt(T*4.226,.022,ot+.814,5),Nt(T*4.733,.026,ot+.947,-T*.56,.88);let mt=5.1*T;for(let gt of vn){let xt=mt+gt*.729,vt=4.75+n()*1.25;Ut(Ct,y,X,xt,7.27,ot+.824,.077,.082,.077,Rt(0,0,.04)),dt(It(xt,7.25,ot+.895),It(xt,vt,ot+.914),.097,_,Y),D(y,Y,xt,ot+.914,[[.141,vt-.29],[.148,vt-.256],[.106,vt-.2],[.086,vt-.065],[.039,vt-.003],[0,vt+.011]],8),Pt(_,Y,xt,vt-.258,ot+.914,.055,.052,.052)}for(let gt=0;gt<12;gt++){let xt=gt*gi/12;Pt(y,X,mt+.809*Pe(xt),1.267,ot+.809*fe(xt),.025,.025,.025)}}for(let ot=0;ot<24;ot++){let mt=n()*gi,gt=1+n()*.82,xt=T*(5.1+gt*Pe(mt)),vt=-8+fe(mt)*gt;Ut(At,p,F,xt,.022,vt,.228*n(),.094*n(),.126*n(),Rt(n(),n())),ot%5===0&&Nt(xt,0,vt,-n()*gi,.89+n()*.37)}for(let ot of T<0?[-8,8]:[0]){let mt=T*10.198;Ot(re,11572598,mt,.482,ot+1.464,.68,.63,1.76,T*.08),bt(mt,.813,ot+1.392,9);for(let gt=0;gt<5;gt++)Nt(mt+.084*(n()-.5),.794,ot+.911+.256*gt,-T*(1.14+.67*n()),.85);ne(_,et,It(mt-T*.227,.833,ot+.647),It(mt-T*.227,.833,ot+2.247),.025)}}yield;let ue=document.createElement("canvas");ue.width=ue.height=512;let ze=ue.getContext("2d"),bn=[];for(let T=0;T<=16;T++){let R=T/16*en*.5,z=475-150*fe(2*R)+n()*19,Z=[506-Pe(R)*z,4+fe(R)*z];bn.push(Z),ze.beginPath(),ze.moveTo(507,4),ze.quadraticCurveTo((506+Z[0])*.5,(4+Z[1])*.5+n()*73,Z[0],Z[1]),ze.lineWidth=.32+n()*1.86,ze.strokeStyle="rgba(213,221,218,.77)",ze.stroke()}for(let T=0;T<21;T++){let R=.13+T*.043,z,Z;for(let[rt,ot]of bn.entries()){let mt=506+R*(ot[0]-506),gt=4+R*(ot[1]-4)+R*(1-R)*56;rt&&n()>.18&&(ze.beginPath(),ze.moveTo(z,Z),ze.quadraticCurveTo((mt+z)/2,(gt+Z)/2+1+n()*11,mt,gt),ze.strokeStyle="rgba(202,216,224,"+(.24+n()*.43)+")",ze.lineWidth=.4+1.77*n(),ze.stroke()),z=mt,Z=gt}}for(let T=0;T<42;T++){let R=350+n()*151,z=70+n()*240;ze.beginPath(),ze.moveTo(R,z),ze.quadraticCurveTo(R+n()*18,z+30,R+n()*16,z+60+n()*135),ze.strokeStyle="rgba(201,210,223,.47)",ze.lineWidth=.33+n()*.77,ze.stroke()}let Be=new gn({map:new ti(ue),transparent:!0,side:on,vertexColors:!0,depthWrite:!1,opacity:.27}),Xe=new ke(1,1,8,8),Vn=Xe.attributes.position;for(let T=0;T<Vn.count;T++)Vn.setZ(T,.13*Pe(Vn.getX(T)*4)*Pe(Vn.getY(T)*5));for(let T of vn){for(let R of[-8,0,8]){let z=T>0?.29:en-.29;Ut(Xe,Be,qi,T*3.713,6.22,R+.22,1.71,2.19,1,Rt(0,z)),Ut(Xe,Be,qi,T*6.37,6.62,R+.22,1.59,2.11,1,Rt(0,z+en)),Ut(Xe,Be,qi,T*10.398,6.09,R+1.66,2.09,2.63,1,Rt(0,en/2))}Ut(Xe,Be,qi,T*2.87,.498,8.143,.379,.42,.29,Rt(0,T*.17)),Ut(Xe,Be,qi,T*2.58,4.381,14.223,1.29,1.83,1,Rt(0,T>0?.38:en-.38))}for(let T of vn){for(let R=0;R<8;R++){let z=R*.55;Ot(p,R%3===0?b:F,T*2.704,z+.275,14.541,.42,.54,.39)}for(let R=0;R<6;R++){let z=T*(.42+R*.38),Z=6.887-(R/5)**1.6*1.88;Ot(_,Y,z,.5*(4.45+Z),14.385,.065,Z-4.45,.039),Pt(y,Y,z,4.485,14.357,.06,.064,.04)}Ot(_,et,T*1.31,4.411,14.397,2.68,.129,.094);for(let R of[.448,1.865,3.633])for(let z of vn)Kt(_,G,[It(T*1.834,R,14.506),It(T*1.334,R+z*.074,14.505),It(T*1.23,R+z*.328,14.5),It(T*1.44,R+z*.319,14.495),It(T*1.481,R+z*.192,14.479)],.053,8,5),Pt(y,Y,T*1.481,R+z*.192,14.474,.058,.053,.035);dt(It(T*2.336,3.67,14.477),It(T*.37,1.753,14.269),.177,_,Y),dt(It(T*.37,1.753,14.269),It(-T*.283,1.095,14.184),.177,_,Y),dt(It(T*.283,1.095,14.184),It(T*.278,.063,14.227),.177,_,Y)}let ln=new Ja(1.76,48);Ut(ln,P,6781581,0,10.65,14.79);for(let T of[.351,.71,1.697,1.946])Ut(new bi(T,T<1?.089:.135,7,38),p,b,0,10.65,14.68);for(let T=0;T<12;T++){let R=gi*T/12,z=Z=>It(Z*fe(R),10.65+Z*Pe(R),14.589);ne(_,G,z(.32),z(1.684),.045,7),Ut(new bi(.306,.052,4,12),p,b,fe(R+.2618)*1.25,10.65+Pe(R+.2618)*1.25,14.658)}let fs=document.createElement("canvas");fs.width=fs.height=384;let vi=fs.getContext("2d");for(let T=0;T<280;T++){let R=.5+(n()-.5)*(.3+n()*.64),z=.08+n()**2*.93,Z=.43+n()**6*12;vi.fillStyle="rgba(69,7,6,"+(.35+.56*n())+")",vi.beginPath(),vi.ellipse(R*384,z*384,Z,Math.max(Z,n()**4*72),n()*.12-.06,0,gi),vi.fill()}let Tr=new ti(fs);Tr.colorSpace=dn;let sn=new hi({map:Tr,side:on,transparent:!0,depthWrite:!1,shininess:33,specular:3150865}),Hn=new ke;Ut(Hn,sn,qi,.19,1.598,-12.444,.94,1.075,1),Ut(Hn,sn,qi,.086,1.002,-11.84,1.12,1.12,1,Rt(-en/2));for(let T=0;T<5;T++)Ut(Hn,sn,qi,.06-T*.055,.088+T*.176,-10.928-.32*T,.58,.182,1);for(let T of vn){for(let R of[-8,0,8])Ut(Hn,sn,qi,T*4.298,.314,R+.537,.61,.473,1),Ut(Hn,sn,qi,T*4.287,.663,R+.312,.65,.38,1,Rt(-en/2));Ut(Hn,sn,qi,T*2.68,.733,7.594,.945,.945,1,Rt(-en/2))}yield,yield*Om({sectional:H,r:n,vec:It,bake:Ut,rot:Rt,box:Ot,rod:ne,tube:Kt,sphere:Pt,ringGeo:Ct,pillar:D,skull:Nt,skullMat:Lt,cranium:qt,bones:bt,stone:p,wood:v,iron:_,metal:y,bone:M,fabric:E,rock:b,trim:F,brass:X,deep:G,rust:Y,black:et,candles:yt,stain:sn,panel:Hn,web:Be}),yield;let Gn=It(0,8.64,-11.84);for(let T of vn){dt(Gn,It(5.06*T,13.7,-8),.34,_,G),dt(Gn,It(4.9*T,13.98,-14.86),.27,_,et);for(let R of[-8,8]){let z=T*5.1;dt(It(z,8,R+.86),It(z,5.29,R+.86),.115,_,et)}}dt(Gn,It(0,16.4,-11.9),.34,_,G),yield,yield*se(),k=o;let $n=-4.97;D(y,9800833,0,0,[[.001,4.11],[1.36,3.98],[1.56,3.64],[1.66,2.47],[1.87,1.25],[2.19,.49],[2.56,.04],[2.82,0],[2.88,.044],[2.86,.155],[2.62,.55],[2.49,.77],[2.35,.87],[2.22,1.21],[2.107,1.51],[1.988,2.17],[1.876,3.61],[1.86,3.92],[1.895,4.07],[1.84,4.22],[1.58,4.42],[1.21,4.55],[.61,4.61],[.55,4.69],[.02,4.69]].map(([T,R])=>[T,$n+R]),72),Ut(new bi(.424,.148,9,32),y,Y,0,-.01,0),ne(_,G,It(0,$n+.55,0),It(0,$n+4.37,0),.124),Pt(y,X,0,$n+.377,0,.343,.39,.343);function ao(T,R,z,Z){Ut(new bi(T,z,5,56),y,Z,0,$n+R,0,1,1,1,Rt(en/2))}for(let[T,R,z]of[[2.86,.084,.043],[2.73,.375,.024],[2.54,.712,.039],[2.415,.85,.039],[2.177,1.33,.05],[2.105,1.53,.033],[1.89,3.76,.035],[1.86,3.92,.02],[1.89,4.062,.052],[1.77,4.277,.027],[.595,4.65,.052]])ao(T,R,z,X);let hn=(T,R,z)=>It(R*fe(T),$n+z,R*Pe(T));for(let T=0;T<16;T++){let R=gi*T/16,z=R-en/16,Z=R+en/16;ne(y,X,hn(z,2.106,1.53),hn(z,1.94,3.08),.041),Q(hn(z,1.93,3.08),hn(Z,1.93,3.08),.59,.046,y,X);let rt=hn(R,2.11,1.616),ot=hn(R,1.97,2.61);ne(y,9602677,rt,ot,.213,7,.113);let mt=hn(R,1.96,2.747);Pt(y,X,mt.x,mt.y,mt.z,.132,.205,.122,R);let gt=hn(R,1.952,2.775);Ut(Ct,y,X,gt.x,gt.y,gt.z,.21,.212,.21,Rt(.069,R));for(let vt of vn)ne(y,X,hn(R+vt*.05,2.027,2.288),hn(R+vt*.092,2.07,2.537),.055,5,.044);let xt=hn(R,1.923,3.184);Ut(At,y,X,xt.x,xt.y,xt.z,.08,.131,.083,Rt(0,R))}for(let T=0;T<48;T++){let R=T*gi/48,z=hn(R,2.29,1.076);Ut(At,y,Y,z.x,z.y,z.z,.118,.168,.061,Rt(.31,R));let Z=hn(R,1.849,4.194);Pt(y,X,Z.x,Z.y,Z.z,.068,.063,.067)}let ri=[[.012,2.913,.031],[.144,2.913,.045],[.178,2.85,.098],[.287,2.798,.078],[.31,2.773,.165],[.437,2.691,.189],[.451,2.691,.241],[.56,2.656,.18],[.647,2.612,.28],[.858,2.491,.311],[.946,2.373,.37],[1.041,2.359,.36],[1.14,2.307,.49],[1.39,2.216,.6],[1.55,2.166,.597],[1.81,2.084,.72]];for(let T=1;T<ri.length;T++){let R=rt=>hn(ri[rt][2],ri[rt][1],ri[rt][0]),z=.15*(1-T/ri.length)+.015;ne(w,1116939,R(T-1),R(T),z,6);let Z=It(.002,0,z*.997);ne(L,qi,R(T-1).add(Z),R(T).add(Z),z*.24,5)}for(let T=0;T<33;T++){let R=n()*gi;ne(_,5051669,hn(R,2.79,.039),hn(R,2.79,-(n()**2)*.29),n()*.04+.01,5,.004)}yield,yield*se(),yield;let I=new hr(1,6,5),$=new hi({color:4523527,shininess:42,specular:9652551}),it=new ci(I,$,37);it.frustumCulled=!1;let st=Array.from({length:37},()=>({age:20})),j=0,_t=0,Ft=0;function Yt(T,R){if(T>=_t||T<_t-1){let Z=hn(.032,2.859,.013).multiplyScalar(o.scale.x).applyEuler(o.rotation).add(o.position),rt=4.912*3.65*Math.cos(Mn*3.65)*Math.exp(-Mn*.51)*.254,ot=st[j++%st.length];Object.assign(ot,{start:Z,age:0,velocity:rt+.12*(n()-.5),size:.011+.016*n()}),_t=T+.034+n()**3*.12}let z=0;for(let Z of st){let rt=Z.age+=R;if(rt>=1)continue;let ot=Z.start.x+rt*Z.velocity,mt=Z.start.y-(.55+4.9*rt)*rt,gt=Z.start.z;if(mt<0){Z.age=2,z%3===0&&rn.ripple(ot,gt);continue}let xt=Z.size;ht.makeScale(xt,.08+rt*.135,xt),ht.setPosition(ot,mt,gt),it.setMatrixAt(z++,ht)}it.count=z,it.instanceMatrix.needsUpdate=!0,(T>=Ft||T<Ft-1.95)&&(Ft=T+.34+n()*1.1,rn.ripple((n()-.5)*9.2,(n()-.5)*17.2))}r.add(it);let Bt=A,oe={value:0},ce={value:0};function Qt(T,R){let z=new hc,Z=new ke(2,2);z.index=Z.index,z.setAttribute("position",Z.attributes.position),z.setAttribute("source",new Vi(new Float32Array(T.flatMap(mt=>mt.slice(0,3))),3)),z.setAttribute("flicker",new Vi(new Float32Array(T.flatMap(mt=>mt.slice(3))),2)),z.instanceCount=T.length;let rt=new He({uniforms:{t:Bt,alarm:oe,attack:ce,shock:C,noise:{value:s.water}},blending:ui,depthWrite:!1,transparent:!0,vertexShader:`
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
        view.xy+=p*flicker.x*vec2(${R===0?"8.,8.":R===1?"1.,.31":"1.,1."});
        gl_Position=projectionMatrix*view;
      }`,fragmentShader:`
      varying vec2 p;
      varying float seed,amp,blow;
      uniform sampler2D noise;
      uniform float t,alarm,attack;
      void main(){
        float d=length(p);
        if(d>1.)discard;
        vec3 color;
        ${R===0?`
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
        `:R===1?`
          float n=texture2D(noise,p*.37+vec2(t*.018+seed,-t*.006)).r;
          color=vec3(.43,.53,.61)*n*n*pow(1.-d,2.)*.088;
        `:`
          color=vec3(.31,.41,.56)*pow(1.-d,2.)*.117;
        `}
        gl_FragColor=vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),ot=new be(z,rt);ot.frustumCulled=!1,ot.renderOrder=R===0?4:1,r.add(ot)}Qt(Et,0);let ve=[];for(let T=0;T<26;T++)ve.push([(n()-.5)*19,.32+n()*1.29,(n()-.5)*25,2.45+n()*3.44,n()*31]);Qt(ve,1),Qt([[0,8.24,-14.1,7.27,0],[-10.4,4.2,-11.5,4,0],[10.4,4.2,-11.5,4,0],[-10.4,4.2,4,4,0],[10.4,4.2,4,4,0]],2);function Ae(T,R,z,Z,rt=!1){let ot=R.distanceTo(T),mt=new He({uniforms:{t:Bt,alarm:oe,attack:ce,shock:C,noise:{value:s.water}},depthWrite:!1,transparent:!0,side:Yn,blending:ui,vertexShader:`
        varying vec2 vUv;varying float facing;
        void main(){
          vec4 eye=modelViewMatrix*vec4(position,1.);
          facing=abs(dot(normalize(normalMatrix*normal),normalize(eye.xyz)));
          vUv=uv;
          gl_Position=projectionMatrix*eye;
        }`,fragmentShader:`
        varying vec2 vUv;
        varying float facing;
        uniform sampler2D noise;
        uniform float t,alarm;
        void main(){
          float n=texture2D(noise,vec2(vUv.x,vUv.y*.32+t*.011)).r;
          vec3 c=${rt?"vec3(.39,.014,.002)*alarm":"vec3(.021,.026,.032)"};
          float v=sin(3.14159*clamp(vUv.y*.81+.014,.0,1.));
          gl_FragColor=vec4(c*v*(.2+n*n)*facing,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),gt=new be(new qn(z,Z,ot,22,1,!0),mt);return gt.position.copy(T).lerp(R,.5),gt.quaternion.setFromUnitVectors(kt,T.clone().sub(R).normalize()),r.add(gt),gt}let Ze=Ae(It(0,3.46,-11.85),It(0,.07,-11.85),1.84,3.15,!0);for(let T=0;T<4;T++)Ae(It(-2.19+T*1.21,11.74-T*.27,-14.66),It(.17+T*1.66,.06,-2.8),T===2?.75:.21,T===2?1.71:.94);for(let T of vn)for(let R of[-11.5,4])R===4&&T===1||Ae(It(T*10.62,6.44,R),It(T*2,.04,R+3.2),.67,1.68);for(let T=0;T<3;T++)Ae(It(-10.66,5.71,3.42+.418*T),It(-3.58,.04,5.27+.568*T),.253,.738);let Ve=new Oe;Ve.setAttribute("position",new de(Array.from({length:1200},()=>[(n()-.5)*21,n()*9,(n()-.5)*29]).flat(),3));let De=new Br(Ve,new He({transparent:!0,depthWrite:!1,blending:ui,uniforms:{t:Bt},vertexShader:`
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
      }`,fragmentShader:`
      varying float fade;
      void main(){gl_FragColor=vec4(vec3(.65,.77,.9)*max(fade,0.),1.);}
    `}));r.add(De),r.traverse(T=>{(T.isLight||T.parent===o||T.material===P||T.material===g||T.material===w||T===Ze||T.renderOrder===4)&&T.layers.enable(2)});let te=new ci(new qn(.68,.91,8,9),new gn({color:1382433}),10),Gt=0;for(let T of vn)for(let R of[-14.78,-8,0,8,14.78])ht.makeTranslation(T*5.1,4,R),te.setMatrixAt(Gt++,ht);te.layers.set(2),r.add(te);let Wn=ye.lights_fragment_begin.replace(/getPointLightInfo\( pointLight,[\s\S]*?RE_Direct\( directLight,[^;]+;/,T=>`{ vec3 toLamp=pointLight.position-geometryPosition;
      if(pointLight.distance<=0. || dot(toLamp,toLamp)<pointLight.distance*pointLight.distance){
        ${T}
      }
    }`),Ji=new Set;r.traverse(T=>{let R=T.material;if(!R?.isMeshPhongMaterial||Ji.has(R))return;Ji.add(R);let z=R.onBeforeCompile,Z=R.customProgramCacheKey();R.customProgramCacheKey=()=>Z+"-local-lights",R.onBeforeCompile=function(rt,ot){z.call(this,rt,ot),rt.fragmentShader=rt.fragmentShader.replace("#include <lights_fragment_begin>",Wn)}});let rn=Gm(i,t,s),Mn=10,Re=[.651,1.49,.99,1.16,.57,1.355],Fn=[.14,.064,.25,.084,.036,.19],je={maps:s,reset(){Mn=C.value=15,Bt.value=ce.value=oe.value=0,Ft=_t=0;for(let T of st)T.age=20;rn.reset()},reflections:!0,ripple:rn.ripple,toll(){Mn=0,rn.ripple(0,-10.66)},update(T,R,z){Mn+=R;let Z=Math.exp(-Mn*.51),rt=fe(Mn*3.65)*Z*.254;o.rotation.z=rt,o.rotation.x=.025*Z*fe(Mn*4.5);let ot=Math.min(1.52,z*(.95+.055*fe(T*5.2))+.76*Z);oe.value=ot,ce.value=z,C.value=Mn;let mt=Math.max(0,1-Mn/1.1);a.intensity=.658-.136*z-.19*mt,c.intensity=.608-.144*z-.25*mt,l.intensity=1.474+.15*fe(T*.354)+.732*mt,P.color.setScalar(.863+.081*fe(T*.268)+.296*mt),Bt.value=T,h.intensity=ot*25.7,u.intensity=(.751+.079*fe(T*5.146)+.081*fe(T*9.27))*(1-.894*z),f.intensity=8.05+.266*fe(T*.673)+1.041*mt,h.position.x=4.51*rt,h.position.y=2.85+Math.abs(rt)*.69,Ze.position.x=rt*3.5,Ze.rotation.z=rt*.42,L.color.setRGB(.024+ot*1.495,.001+ot*.012,.001+ot*.003);let gt=(xt,vt)=>{let Jt=Mn-(xt+11.84)*.042;return 1-In.smoothstep(Jt,-.016,.091)*(1-vt*In.smoothstep(Jt,.42,1.29)*z-(1-z)*In.smoothstep(Jt,.68,1.52))};for(let xt=0;xt<d.length;xt++){let vt=d[xt];vt.intensity=Re[xt]*(1+.13*fe(T*5.93+xt*8)+.062*Pe(T*17+xt))*gt(vt.position.z,Fn[xt])}m[0].intensity=.37*(1+.167*fe(T*5.57)+.068*fe(T*13))*gt(7.6,.097),m[1].intensity=.346*(1+.087*Pe(T*6.227))*gt(7.6,.164),rn.update(T,z,je.reflections),Yt(T,R)}};return je}function mu(i){let{PI:t,sin:e,pow:n,max:s,min:r,abs:o}=Math,a=t*2,l=512,c=new Uint8Array(l*l*4),h=73,u=()=>(h=Math.imul(1664525,h)+1013904223>>>0)/4294967296,f=(g,p,y)=>(1-y)*g+y*p,d=Float32Array.from({length:65536},u),m=(g,p,y,_)=>d[((p&_-1)<<8)+(g&y-1)];function x(g,p,y,_=y){g*=y,p*=_;let v=Math.floor(g),M=Math.floor(p);return f(f(m(v,M,y,_),m(v+1,M,y,_),g-v),f(m(v,M+1,y,_),m(v+1,M+1,y,_),g-v),p-M)}for(let g=0,p=0;g<l;g++)for(let y=0;y<l;y++){let _=y/l,v=g/l,M;if(i==="shadow"||i==="halo"){let C=Math.hypot(_-.5,v-.5)*2;M=n(s(0,1-C),i==="halo"?3:1.6)*255,c[p++]=c[p++]=c[p++]=255,c[p++]=M;continue}if(M=38+190*(.45*x(_,v,8)+.31*x(_,v,32)+.24*x(_,v,128))+78*u(),i==="wood"){let C=_+.018*x(_,v,8,4)+.01*x(_,v,16,8)+.003*x(_,v,64,16);M-=n(o(e(C*a*47)),30)*68+n(x(C,v,128,4),3)*92,M-=s(0,x(C,v,256,8)-.71)*324}else i==="iron"?(M-=n(x(_,v,128),6)*90+n(x(_,v,16,256),7)*65,M+=103*(x(_,v,16,16)-.5),M-=s(0,x(_,v,64,64)-.807)*527,M+=n(x(_,v,4,256),10)*57):M+=16*e(y*t/2)*e(g*t/2)-54*n(x(_,v,128,8),2)+26;let A=s(6,r(M,255));c[p++]=A,c[p++]=A,c[p++]=A,c[p++]=255}return c}function Xm(){if(typeof Worker>"u")return null;let i=`
    const paint = ${mu}
    const maps = {}
    for (const name of ['wood','wool','iron','halo','shadow']) maps[name] = paint(name)
    postMessage(maps,Object.values(maps).map(a=>a.buffer))
  `;return new Promise(t=>{let e,n,s;function r(o){clearTimeout(s),e?.terminate(),n&&URL.revokeObjectURL(n),t(o)}try{n=URL.createObjectURL(new Blob([i],{type:"text/javascript"})),e=new Worker(n),e.onmessage=o=>r(o.data),e.onerror=o=>{o.preventDefault(),r(null)},s=setTimeout(()=>r(null),4e3)}catch{r(null)}})}var qm="./assets/actors.webp?v=78761434476c";var Ec=new B;function Yi(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ec.copy(t),Ec[n]=0,Ec.normalize();let c=.5*o/(o+a),h=1-Ec.angleTo(i)/l;return Math.sign(Ec[e])===1?h*c:a/(o+a)+c+c*(1-h)}var gu=class i extends zi{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new B,c=new B,h=new B(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,x=new B,g=.5/o;for(let p=0,y=0;p<u.length;p+=3,y+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),d[y+0]=Yi(x,c,"z","y",r,n),d[y+1]=1-Yi(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),d[y+0]=1-Yi(x,c,"z","y",r,n),d[y+1]=1-Yi(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),d[y+0]=1-Yi(x,c,"x","z",r,t),d[y+1]=Yi(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[y+0]=1-Yi(x,c,"x","z",r,t),d[y+1]=1-Yi(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[y+0]=1-Yi(x,c,"x","y",r,t),d[y+1]=1-Yi(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),d[y+0]=Yi(x,c,"x","y",r,t),d[y+1]=1-Yi(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var we=Math.PI,Ke=we*2,{sin:at,cos:Zt,pow:br,max:Bn,min:Ms,abs:yn}=Math,Ce=(i=0,t=0,e=0)=>new B(i,t,e),Pc=i=>()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,Wt=(i,t,e)=>In.smoothstep(i,t,e),fn=In.lerp,Ui=[-1,1],Tf=new Map,xu={},Af=typeof document<"u"?ea(qm):null;Af&&(Af.anisotropy=4);var Cf=typeof document<"u"?Xm():null,Rf,Zm=Cf?.then(i=>{Rf=i,Cf=null;for(let[t,e]of Object.entries(xu))e.image.data=Rf?.[t]||mu(t)});function Xs(i){if(xu[i])return xu[i];let t=Cf?null:Rf?.[i]||mu(i),e=new Bi(t,512,512);return e.generateMipmaps=!0,e.minFilter=fi,e.magFilter=Cn,e.wrapS=e.wrapT=Oi,e.anisotropy=4,e.needsUpdate=!0,xu[i]=e}function Rc(i,t,e,n){let s=Xs(i),r=new ks({map:s,vertexColors:!0,roughness:t,metalness:e,bumpMap:n?s:null,bumpScale:n,side:on}),o=r.userData.wind={value:0},a=r.userData.wet={value:0},l=r.userData.ash={value:0},c=r.userData.gust={value:0};return r.onBeforeCompile=h=>{h.uniforms.clothTime=o,h.uniforms.wet=a,h.uniforms.rot=l,h.uniforms.gust=c,h.uniforms.pigment={value:Af},h.vertexShader=`attribute vec2 scanUV; attribute float drag; varying vec2 albedoUV; uniform float clothTime; uniform float gust;
`+h.vertexShader.replace("#include <uv_vertex>",`
      #include <uv_vertex>
      albedoUV = scanUV;
    `).replace("#include <begin_vertex>",`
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
    `),h.fragmentShader=`uniform sampler2D pigment; varying vec2 albedoUV; uniform float rot; uniform float wet;
`+h.fragmentShader.replace("#include <map_fragment>",`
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
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor = clamp(roughnessFactor + .195 - wear*.375,.302,.94);
    `).replace("#include <normal_fragment_maps>",`
      float ridge = rawWear + texture2D(map,vMapUv).r*.233;
      vec2 relief = vec2(dFdx(ridge),dFdy(ridge));
      normal=perturbNormalArb(-vViewPosition, normal, relief*(litMetal?.61:(gilt?.41:.73)),faceDirection);
    `).replace("#include <opaque_fragment>",`
      outgoingLight += ember*vec3(1.16,.106,.011);
      float grazing = pow(1.0-clamp(dot(normal,normalize(vViewPosition)),0.0,1.0),3.0);
      outgoingLight += vec3(.064,.085,.131)*grazing*(.13+.83*wear)*(.33+.67*max(0.0,normal.y));
      float crest = .45*dot(normal,normalize(vec3(-.57,.71,.16)))+.55;
      outgoingLight *= 1.0+.33*wet;
      outgoingLight += wet*(vec3(.038,.053,.067)*crest*crest +
        vec3(.008,.004,.002)*max(normal.y,.0))*(.31+.63*wear);
      #include <opaque_fragment>
    `)},r}var If=class extends li{constructor(t){super();let e=this.count=t.length-1,n=this.spans=new Float64Array(e*12),s=0;function r(f,d,m,x,g,p,y){let _=((d-f)/g-(m-f)/(g+p)+(m-d)/p)*p,v=((m-d)/p-(x-d)/(p+y)+(x-m)/y)*p;n[s++]=d,n[s++]=_,n[s++]=-3*d+3*m-2*_-v,n[s++]=2*d-2*m+_+v}let o=Ce().subVectors(t[e],t[e-1]).add(t[e]),a=e===1?o:Ce().subVectors(t[0],t[1]).add(t[0]);for(let f=0;f<e;f++){let d=t[f-1]||a,m=t[f],x=t[f+1],g=t[f+2]||o,p=br(d.distanceToSquared(m),.25),y=br(m.distanceToSquared(x),.25),_=br(x.distanceToSquared(g),.25);y<1e-4&&(y=1),p<1e-4&&(p=y),_<1e-4&&(_=y),r(d.x,m.x,x.x,g.x,p,y,_),r(d.y,m.y,x.y,g.y,p,y,_),r(d.z,m.z,x.z,g.z,p,y,_)}let l=this.arcLengthDivisions,c=this.cacheArcLengths=new Float64Array(l+1),h=this.getPoint(0),u=Ce();for(let f=1;f<=l;f++)this.getPoint(f/l,u),c[f]=c[f-1]+u.distanceTo(h),h.copy(u)}getPoint(t,e=Ce()){let n=t*this.count,s=Ms(Math.floor(n),this.count-1),r=n-s,o=r*r,a=o*r,l=this.spans,c=s*12;return e.set(l[c]+l[c+1]*r+l[c+2]*o+l[c+3]*a,l[c+4]+l[c+5]*r+l[c+6]*o+l[c+7]*a,l[c+8]+l[c+9]*r+l[c+10]*o+l[c+11]*a)}},so=new Map;function Ef(i,t,e){let n=so.get(i);if(n||(n=t(),so.set(i,n)),!e)return n;let s=new Oe;return s.type=n.type,s.index=n.index,s.setAttribute("uv",n.attributes.uv),s.setAttribute("position",n.attributes.position.clone()),s.setAttribute("normal",n.attributes.normal.clone()),s}function Ym(i,t,e){let n=(e?"tube":"sheet")+i+":"+t;if(so.has(n))return so.get(n);let s=new Oe,r=(i+1)*(t+1),o=new Float32Array(r*2),a=r<65536?Uint16Array:Uint32Array,l=new a(i*t*6),c=0;for(let h=0;h<=t;h++)for(let u=0;u<=i;u++){let f=h*(i+1)+u;if(o[2*f]=e?h/t:u/i,o[2*f+1]=e?u/i:h/t,!u||!h)continue;let d=f-i-2,m=f-i-1,x=f-1;l[c++]=d,l[c++]=e?x:m,l[c++]=e?m:f,l[c++]=e?x:d,l[c++]=f,l[c++]=e?m:x}return s.setIndex(new pn(l,1)),s.setAttribute("uv",new pn(o,2)),s.setAttribute("position",new pn(new Float32Array(r*3),3)),e&&(s.type="TubeGeometry"),so.set(n,s),s}var vu=class{constructor(t){this.label=t,so.size||queueMicrotask(()=>so.clear()),this.count=this.capacity=this.indices=0}reserve(t){if(t<=this.capacity)return;let e=this.capacity=Bn(128,2**Math.ceil(Math.log2(t))),n=(s,r,o=Float32Array)=>{let a=new o(e*r);return s&&a.set(s),a};this.scan=n(this.scan,2),this.drag=n(this.drag,1),this.pos=n(this.pos,3),this.uv=n(this.uv,2),this.rgb=n(this.rgb,3),this.nrm=n(this.nrm,3),this.idx=n(this.idx,6,Uint32Array)}add(t,e,n=0,s=0,r=0,o=0,a=0,l=0,c=null){(o||a||l)&&t.applyMatrix4(new pe().makeRotationFromEuler(new mn(o,a,l)));let h=this.count,{position:u,normal:f,uv:d}=t.attributes;this.count+=u.count,this.reserve(this.count);let m=new jt(e),x=this.label.endsWith("skirt"),g=this.label.endsWith("torso"),p=this.label.startsWith("caster-"),y=this.label.startsWith("caster-iron"),_=this.label.startsWith("caster-glove"),v=this.label==="caster-glove",M=this.label==="caster-stake",E=this.label.endsWith("bell"),A=this.label.includes("talons"),C=this.label.endsWith("feet")&&(s<-.5||e===ua),w=p?y||_&&e!==4208183&&e!==3681582&&e!==4405562:E||[zn,an,ii,6377025,5390391,12165763,9665624,9536622,Mi,7692118,9864566,7035985,3681318].includes(e),S=w?m.r>m.b*1.97:p&&!_,N=t.type==="BoxGeometry"||t.type==="RoundedBoxGeometry",U=Math.abs(at(h*541.023)),P=p?.208:.78,L=O=>.5+.5*Math.cos(Math.PI*O);this.nrm.set(f.array,h*3);for(let O=0;O<u.count;O++){let H=h+O,q=3*H,k=2*H,tt=n+u.array[3*O],ht=s+u.array[3*O+1],ut=r+u.array[3*O+2];this.pos[q]=tt,this.pos[q+1]=ht,this.pos[q+2]=ut;let St=d.array[2*O],Tt=d.array[2*O+1];if(N){let ct=yn(f.getX(O)),Ct=yn(f.getY(O)),Mt=yn(f.getZ(O))>Bn(ct,Ct),$t=Ct>ct,me=Mt?u.getX(O):u.getZ(O),V=Mt||!$t?u.getY(O):u.getX(O);!w&&S?(St=L(V/P+U),Tt=L(me/P+.3)):(St=L(me/P+.13+U),Tt=L(V/P+.33))}else if(t.type==="TubeGeometry"&&!w&&!p){let ct=St;St=.24*Tt+.68*U,Tt=ct*.61}else(t.type==="TubeGeometry"||t.type==="TorusGeometry")&&(Tt=.35*Tt+.49*U);this.uv[k]=St,this.uv[k+1]=Tt,this.scan[k]=(S?.5:0)+.009+.482*St,this.scan[k+1]=(w?.5:0)+.009+.482*Tt;let Xt=C?-3:A?-Wt(-ht,.126,.359):x?Bn(0,-ht-.138)**1.53:g&&(ut<-.113||yn(tt)>.343)?Bn(0,.594-ht):0;this.drag[H]=Xt;let pt=1;if(p)if(M){for(let ct of[-.309,-.109,.124])pt*=.54+.46*Wt(yn(ut-ct),0,.057);pt*=.42+.58*Wt(ht,-.006,.026)}else y?(pt*=.73+.27*Wt(ht,-.083,.04),S||(pt*=.73+.27*Wt(yn(tt),.02,.061))):v?pt*=.58+.42*Wt(-tt,.016,.103):_&&(pt*=1.19+.26*Wt(ht,-.04,.05));else E?(pt*=.61+.39*Wt(ut,-.011,.128),pt*=1-.42*Wt(ht,.112,.198)):g?pt*=.65+.35*Wt(yn(tt)+yn(ut),.191,.365):x&&(pt*=.53+.47*Wt(ht,-1,-.51));let J=c?c[O]:1;this.rgb[q]=m.r*pt*J,this.rgb[q+1]=m.g*pt*J,this.rgb[q+2]=m.b*pt*J}if(t.index)for(let O=0;O<t.index.count;O++)this.idx[this.indices++]=h+t.index.array[O];else for(let O=0;O<u.count;O++)this.idx[this.indices++]=O+h}sheet(t,e,n,s){let r=Ym(t,e,!1),o=r.attributes.position.array,a=new Float64Array((t+1)*(e+1)),l=0;for(let c=0;c<=e;c++)for(let h=0;h<=t;h++){let u=s(h/t,c/e,h,c);o[3*l]=u[0],o[3*l+1]=u[1],o[3*l+2]=u[2],a[l++]=u[3]??1}r.computeVertexNormals(),this.add(r,n,0,0,0,0,0,0,a)}box(t,e,n,s,r,o,a,l=0,c=0,h=0,u=0){let f=Ef("b"+[r,o,a,l],()=>l?new gu(r,o,a,1,l):new zi(r,o,a),c||h||u);this.add(f,t,e,n,s,c,h,u)}bulb(t,e,n,s,r,o,a,l=8,c=0,h=0,u=0){this.add(Ef("s"+l,()=>new hr(1,l,Bn(4,Math.floor(l*.63))),!0).scale(r,o,a),t,e,n,s,c,h,u)}hoop(t,e,n,s,r,o,a=0,l=0,c=16){this.add(Ef("r"+[r,o,c],()=>new bi(r,o,5,c),a||l),t,e,n,s,a,l)}tube(t,e,n,s=6,r=e.length*2){let o=new If(e.map(m=>Ce(...m))),a=o.computeFrenetFrames(r,!1),l=Ym(s,r,!0),c=l.attributes.position.array,h=Ce(),u=Ce(),f=Math.fround,d=0;for(let m=0;m<=r;m++){let x=m*(n.length-1)/r,g=Math.floor(x),p=fn(n[g],n[Ms(g+1,n.length-1)],x-g)-1;o.getPointAt(m/r,h);let y=a.normals[m],_=a.binormals[m];for(let v=0;v<=s;v++){let M=v/s*Ke,E=-Zt(M),A=at(M);u.set(E*y.x+A*_.x,E*y.y+A*_.y,E*y.z+A*_.z).normalize(),c[d++]=f(h.x+u.x)+p*f(u.x),c[d++]=f(h.y+u.y)+p*f(u.y),c[d++]=f(h.z+u.z)+p*f(u.z)}}l.computeVertexNormals(),this.add(l,t)}done(){let t=new Oe,e=this.count<65536?cr:Or;t.setIndex(new e(this.idx.subarray(0,this.indices),1));for(let[n,s,r]of[["position",this.pos,3],["normal",this.nrm,3],["uv",this.uv,2],["scanUV",this.scan,2],["drag",this.drag,1],["color",this.rgb,3]])t.setAttribute(n,new de(s.subarray(0,this.count*r),r));return t}},Mi=6574936,ua=9536622,zn=11700819,Jm=2170400;function ws(i,t,e,n,s,r,o,a,l,c=0,h=.14,u=15){let f=u*6,d=Array.from({length:f+1},()=>br(t(),3)*h);d[f]=d[0],i.sheet(f,7,e,(m,x,g)=>{let p=1-x,y=m*Ke+c*p*p*(1-m*2)+at(x*4)*.04,_=at(y*u+at(y*4+x*3)*.8+x*.7),v=(1+.112*_+.052*at(y*6+x*3)+.025*at(y*19+x*8))*(r+(o-r)*p),M=fn(n,s,p)-p**4*d[g]+p*(.045*at(5*y)+.018*_+.017*at(9*y));return[at(y)*v,M,Zt(y)*v*a+l*p,(.75+.405*_)*(.68+.32*x)]})}function sb(i,t,e){let n=t?12947796:e?11044731:11244399;i.bulb(Jm,0,.008,0,.152,.18,.13,10);let s=[[.194,-.197],[.195,-.18],[.177,-.16],[.148,-.083],[.138,.038],[.135,.112],[.116,.155],[.082,.179],[.006,.203]],r=[0,.011,-.007,.009,-.005,.011,.004,-.01,0];i.sheet(42,s.length-1,n,(a,l,c,h)=>{let u=.028+a*(Ke-.056)+r[h]*5,[f,d]=s[h];return[f*at(u),d,f*Zt(u),(.83+.08*at(u*12))*(c===0||c===42?.47:1)]});for(let[a,l,c]of[[.191,-.183,.008],[.163,-.119,.005],[.156,-.099,.003],[.137,.049,.004],[.134,.108,.004]])i.hoop(zn,0,l,0,a,c,we/2,0,26);for(let a=1;a<=11;a++){let l=a*Ke/12;if(i.bulb(14006656,at(l)*.171,-.145,Zt(l)*.171,.007,.011,.007,5),a<4||a>8){let c=(h,u,f)=>[at(l+h)*f,u,Zt(l+h)*f];i.tube(an,[c(-.21,-.088,.151),c(-.16,-.025,.146),c(0,.029,.143),c(.16,-.025,.146),c(.21,-.088,.151)],[.0037],4,7),i.tube(zn,[c(0,-.091,.154),c(0,-.061,.149),c(0,-.031,.146),c(0,-.012,.147)],[.0057,.003,.005,5e-4],4,4)}}let o=Pc(407);for(let a=0;a<15;a++){let l=o()*we-.74,c=.008+o()*.012,h=at(l)*.192,u=Zt(l)*.192;i.tube(a%2?5315867:4532513,[[h,-.177,u],[h,-.202,u],[h+.002,-.202-c,u]],[c*.5,c*.29,66e-5],4,3)}if(t)for(let a of Ui)i.tube(zn,[[a*.05,.066,.127],[a*.155,.151,.068],[a*.211,.242,.029],[a*.222,.373,-.068]],[.023,.04,.024,.001],6,7),i.tube(9529922,[[a*.08,.117,.11],[a*.125,.242,.095],[a*.095,.312,.04]],[.021,.015,5e-4],6,6)}function rb(i){i.tube(15948070,[[0,-.188,.196],[.007,-.148,.176],[-.003,-.127,.168],[.004,-.116,.163],[-.006,-.071,.15],[.003,-.052,.152],[-.003,-.027,.149],[.005,.039,.139],[-.009,.114,.134],[.005,.144,.122]],[.001,.002,.004,.002,.005,.004,.006,.003,.002,1e-4],5,22),i.tube(13316879,[[.002,-.026,.15],[-.019,-.047,.148],[-.033,-.052,.147],[-.048,-.078,.143]],[.002,.0015,.001,1e-4],4,5),i.bulb(16769184,0,-.013,.148,.012,.017,.012,8)}function ob(i,t,e,n,s,r){let o=t?5842995:e?5254447:5389116,a=(l,c)=>{let h=Math.max(0,Zt(l)),u=1-c,f=.009*at(17*l+8*c)+.007*at(l*8-c*4)+.005*Zt(22*l+c),d=.84+.16*Wt(c,0,.35),m=.076*at(we*c)+.029*(1-c)+f,x=(.173+m)*d,g=(.245+m*.73)*d,p=.112*u*u+.04*(1-h);return[x*at(l)+.014*at(4*c)*u,g*Zt(l)+.026-p,-.481+c*(.574+.113*h-.065*Bn(0,-Zt(l)))+c*c*(.014*at(6*l)+.013*Zt(11*l)),.79+.16*at(17*l+8*c)+.14*Zt(8*l-4*c)]};i.sheet(72,14,o,(l,c)=>a((l-.5)*Ke,c)),i.bulb(s,0,-.103,-.456,.204,.256,.144,15);for(let[l,c,h]of[[0,.012,r],[.036,.007,o],[.052,.0028,8740938]]){let u=[];for(let f=0;f<=62;f++){let d=(f/62-.5)*Ke,[m,x,g]=a(d,1-l);u.push([m+at(d)*.006,x+Zt(d)*.007,g])}i.tube(h,u,[c],5,67)}for(let l of Ui){i.sheet(13,12,s,(c,h)=>{let u=l*(1.32+c*1.73),[f,d,m]=a(u,.925),x=1-h,g=.048*at(4*we*c+2*h)+.014*at(22*c-6*h);return[f+l*(x*(.042+.104*c)+g*.54),d-x*(.269+.057*at(c*9)),m-x*(.04+c*.127)+g,.59+.26*at(14*c+h*3)]});for(let c=0;c<13;c++){let h=l*(1.18+1.22*n()),[u,f,d]=a(h,.963),m=.078+.408*n(),x=.002+.016*n(),g=n()*Ke;i.sheet(2,6,c%2?r:s,(p,y)=>{let _=(1-y)*m;return[u+l*(_*.17+x*(p-.5)*y+.014*at(y*5+g)),f-_,d+_*(p*.08-.33)+.012*Zt(8*y+g),.57+.37*p]})}}for(let l=0;l<12;l++){let c=(n()-.5)*2.3,[h,u,f]=a(c,1),d=.01+.064*n();i.tube(r,[[h,u,f],[h+at(c)*.009,u-d*.54,f+.003],[h-.003,u-d,f+.011]],[.004,.002,1e-4],3,4)}}function ab(i,t,e,n,s,r){i.bulb(s,0,.754,-.092,.388,.291,.245,16),i.bulb(r,.018,.878,-.081,.328,.263,.235,14);for(let o=0;o<3;o++){let a=Array.from({length:85},()=>n()**3*(o===1?.177:.102)),l=[s,r,t?5712434:4797494][o];i.sheet(84,13,l,(c,h,u)=>{let f=c*Ke,d=.5+.5*Zt(f),m=1-h,x=at(9*f-1.37*h+.55*at(f*3+h*5)),g=.029*x+.013*at(14*f+7*h)+.009*Zt(24*f+h*6),p=fn(.215+.012*o,.474-.013*o,m**.79)+g+.026*at(we*h),y=Math.abs(at(f))**3,_=.362+.125*o+y*.13-(1-d)*.196,v=fn(_,1.028-.133*d,h)+.021*x+.024*at(f*6+h*4)-m**6*a[u]-.304*d**6*m;return[p*at(f),v,Zt(f)*(.274+.031*o+.054*at(we*h)+g)+.043*h-.061*(1-d),.66+.26*x+.094*at(24*f+h*6)]})}for(let o=0;o<4;o++){let a=[5454395,4272952,r,s][o];i.sheet(44,5,a,(l,c)=>{let h=(l-.5)*2,u=Math.abs(h),f=Math.pow(u,1.59),d=.021*at(19*h+3*c+o*2)+.013*Zt(35*h+c*4);return[h*(.398-.026*o),.196+o*.103+f*(.487-.071*o)+c*.201+d,.307+.04*o-.184*f+.047*at(we*c)+d,.42+.49*at(we*(c+.07))+.141*Zt(h*12+2*c)]})}for(let o=0;o<58;o++){let a=o%2?-1:1,l=a*(.243+.184*n()),c=-.23+.36*n(),h=.613+.05*n(),u=(e?.49:1.16)*(.26+n()*.85),f=.006+.056*n(),d=n()*Ke;i.sheet(2,6,o%3?s:r,(m,x)=>{let g=1-x,p=d+g*6,y=.052*at(p)*g+.079*g;return[l+a*(y+m*f*(.113+.89*x)),h-g*u+.035*g*at(m*2+d),c-g*(.096+u*.08)+.026*at(6*m+p)+.035*g*Zt(12*x+d),.35+.5*m+.07*Zt(p)]})}}function cb(i,t,e,n,s,r){i.bulb(s,0,.39,0,.27,.426,.203,12),i.bulb(Jm,0,.672,.041,.396,.18,.231,12),ws(i,n,s,.643,.076,.338,.227,.818,-.028,0,.07),ws(i,n,r,.728,.5,.35,.442,.74,.024,.06,.094);let o=e?7484730:t?6890806:6638669;ab(i,t,e,n,s,r);for(let l of Ui){for(let h=0;h<3;h++){let u=l*(.133+.059*h),f=.63-.042*h;i.sheet(4,7,h%2?o:s,(d,m)=>{let x=1-m;return[u+l*(.105*d+.08*at(5*x+h)*x),f-x*(e?.46:1.21)+.165*x*d,-.135-x*(e?.285:.351)+.066*at(x*7+d*3+h),.64+.3*at(d*5+x)]})}let c=t?10:8;i.tube(6901812,Array.from({length:8},(h,u)=>{let f=u/7;return[l*(.012+.306*f),.265+f*f*.259+(t?.056:0),.371-.091*f-.081*f*f]}),[.0055],4,9);for(let h=0;h<c;h++){let u=h/c,f=l*(.012+.306*u),d=.265+u*u*.259+(t?.056:0),m=.371-.091*u-.081*u*u;h%2?i.hoop(7953471,f,d,m,.016,.004,0,.514,7):i.bulb(8021327,f,d,m,.011,.017,.013,5)}if(t)for(let h=0;h<3;h++){let u=.218+h*.081;i.tube(12165763,[[l*u,.717,.006],[l*(u+.081),.844-.029*h,-.07],[l*(u+.104),1.04-h*.08,-.25],[l*(u+.034),1.128-h*.09,-.318]],[.073,.046,.024,.002],8,7)}if(e)for(let h=0;h<3;h++){let u=.24+.13*h;i.tube(ua,[[l*.093,u,-.127],[l*.157,u,-.32],[l*.17,u-.1,-.471]],[.06,.028,.002],6,5)}}for(let l=0;l<35;l++){let c=l*2.399,h=at(c)*.404,u=Zt(c)*.266,f=.07+.264*n();i.sheet(2,3,l%4?r:s,(d,m)=>[h+.023*d*m+.034*at(c+3*m),.56-f*(1-m),u-.094*(1-m)+.008*d,.51+.27*d])}let a=t?.292:.241;i.hoop(9597009,.003,a,.373,.037,.007,0,0,12),i.tube(zn,[[0,a+.019,.373],[0,a,.381],[0,a-.096,.348]],[.006,.015,1e-4])}function lb(i,t,e,n,s,r){if(e)ws(i,n,s,.16,-.213,.26,.328,.95,-.222,.62,.134);else{ws(i,n,s,.19,-.81,.22,.406,.846,-.06,.62,.201),ws(i,n,r,.114,-.57,.241,.335,.96,-.066,.42,.164),ws(i,n,s,.071,-.271,.25,.312,.86,-.023,.24,.135);for(let o=0;o<36;o++){let a=(.08+o/43)*Ke,l=n()*.34,c=.251+.076*n();i.sheet(2,4,o%3?s:r,(h,u)=>{let f=c+.112*(1-u);return[at(a)*f+.033*h*u+.031*at(a+4*u),-.37-(.33+l)*(1-u),Zt(a)*f*.86-.085*(1-u)+.012*h,.51+.4*h]})}}for(let o=0;o<3;o++)i.hoop(6768176,0,.068+o*.019,0,.264,.009,we/2+o*.062,0,18);i.hoop(9792832,0,.063,.274,.038,.008);for(let o of Ui){let a=e?-.118:o>0?-.324:-.254,l=o>0?.071:-.045;i.tube(8676417,[[o*.02,.106,.281],[o*.027,-.036,.307],[o*.046,-.113,.321],[l,a,.282]],[.011,.009,.008,.013],6,10),i.bulb(7755319,l,a,.283,.022,.028,.023,7);for(let c=0;c<6;c++){let h=(c-2.5)*.007;i.tube(c%2?9992531:7691064,[[l+h*.5,a,.283],[l+h,a-.037,.284],[l+h*1.35,a-.079+.008*at(c*7),.283+h*.3]],[.005,.005,.001],4,3)}t&&(i.tube(zn,[[o*.093,.066,.251],[o*.133,-.081,.311],[o*.169,-.193,.322]],[.014,.013,.009],5,4),i.hoop(an,o*.171,-.196,.336,.032,.009),i.tube(9533785,[[o*.164,-.197,.337],[o*.219,-.283,.334],[o*.231,-.407,.332]],[.012,.029,.001],6,5))}}function hb(i,t,e,n,s,r,o){i.bulb(Mi,0,-.051,0,.111,.15,.126,8),i.tube(Mi,[[0,0,0],[t*.013,-.184,.029],[0,-.374,0],[0,-.49,0]],[.08,.1,.065,.056],7,5),ws(i,s,r,.022,-.286,.143,.121,.92,.011,0,.174,7),ws(i,s,o,.053,-.118,.131,.157,.97,.006,0,.104,7);for(let a=0;a<13;a++){let l=a*2.39,c=.121*at(l),h=.122*Zt(l),u=.058+s()*.371;i.sheet(2,3,a%3?r:o,(f,d)=>[c+t*(.032*f*d+.048*(1-d)),-.112-u*(1-d),h-.149*(1-d)+.042*at(d*3+a),.61+.33*f])}if(e){i.bulb(6377025,t*.054,-.032,.014,.212,.178,.177);for(let a=-2;a<=2;a++){let l=a*.35;i.bulb(9665624,t*(.054+at(l)*.19),-.042,.172*Zt(l),.014,.018,.015,5),i.tube(4668215,[[t*(.054+at(l)*.19),-.028,.176*Zt(l)],[t*(.054+at(l)*.176),.048,.149*Zt(l)],[t*.054,.136,0]],[.008,.012,.006],5,4)}for(let a=0;a<2;a++)i.hoop(zn,t*.062,-.093-.042*a,.014,.175-.028*a,.015,we/2);i.tube(ua,[[t*.113,.012,0],[t*.254,.079,0],[t*.436,.133,.017]],[.068,.052,.002])}}function ub(i,t,e,n){i.bulb(Mi,0,0,0,.068,.071,.072),i.tube(Mi,[[0,0,0],[t*.012,-.128,.02],[0,-.276,.011],[0,-.523,0]],[.069,.084,.056,.028],9,7);for(let s of Ui)i.tube(7692118,[[s*.039,-.052,.039],[s*.047,-.148,.062],[s*.032,-.296,.037],[s*.016,-.503,.018]],[.018,.015,.012,.008],5,6);for(let s=-1;s<=1;s++){let r=s*.025;i.tube(s===0?7035985:3681318,[[r,-.04,.076],[r-.004*t,-.153,.094-yn(r)*.31],[r*.9,-.258,.075-yn(r)*.34],[r*1.09,-.396,.052-yn(r)*.5],[r*.75,-.514,.032]],[.004,.009,.007,.005,.001],5,7)}if(!e&&!n){for(let s=0;s<3;s++){let r=-.152-.031*s-.08*(1-t);i.hoop(s===0?an:3811620,0,r,.013,t===1?.078-s*.004:.056-s*.005,.011,we/2+.31*at(s*5),.06,11)}i.tube(4469040,[[.046*t,-.19,.043],[.096*t,-.296,.038],[.104*t,-.409,.016],[.12*t,-.48,-.012]],[.011,.008,.008,4e-4],4,7)}if(e||n){i.tube(5390391,[[0,-.072,0],[0,-.138,.017],[0,-.336,.017]],[.122,.114,.071],9,4);for(let s=0;s<3;s++)i.hoop(zn,0,-.094-.11*s,.017,.119-.019*s,.008,we/2,0,9)}}function fb(i,t,e,n){let s=n?1.12:e?1.07:1;i.bulb(Mi,0,-.031,.016,.041,.072,.036,9,-.23),i.bulb(Mi,0,-.097,.022,.084,.083,.041,11,.09);for(let r=0;r<4;r++){let o=r-1.42,a=o*.031+.012*at(r*4+t),l=t*o*.049,c=-.161+.012*yn(o),h=[.151,.184,.147,.105][r],u=[l,c,.009+yn(a)*.315],f=[l*1.41,c-h*.46,-.022+a*.45],d=[l*1.69,c-h*.73,.026+a],m=[l*1.531,c-h,.086*s+a],x=[l*1.169,c-h*.935,(.146+.033*at(r*4))*s+a];i.tube(Mi,[[l*.231,-.009,.016],[l*.627,-.094,-.006],u,f,d],[.014,.021,.023,.017,.012],7,10),i.tube(7692118,[[l*.36,-.044,-.027],[l*.729,-.112,-.021],[l,c,-.009+yn(a)*.21]],[.003,.009,.004],4,5);for(let[g,p]of[[u,.026],[f,.021],[d,.016]])i.bulb(Mi,...g,p*.93,p,p,7);i.tube(3681318,[f,d,m,x],[.013,.017,.009,5e-4],6,10),i.tube(ua,[d,[m[0],m[1]-.007,m[2]],x],[.006,.005,1e-4],4,6)}if(i.tube(Mi,[[-t*.03,-.064,.018],[-t*.094,-.082,.073],[-t*.131,-.138,.133]],[.039,.023,.017],7),i.tube(ua,[[-t*.131,-.138,.133],[-t*.112,-.191,.158],[-t*.061,-.192,.166]],[.016,.011,2e-4],6),e){i.bulb(an,0,-.093,-.009,.086,.071,.031,9);for(let r=-1;r<=1;r++)i.bulb(zn,r*.045,-.103,-.039,.011,.014,.009,6)}}function db(i,t,e,n,s,r,o){i.tube(Mi,[[0,.026,0],[0,-.237,.045],[0,-.461,0]],[.105,.099,.055],8),ws(i,s,o,0,-.313,.123,.122,.994,.015,0,.145,7),ws(i,s,r,-.041,-.167,.14,.144,.984,.021,0,.097,7)}function pb(i,t){i.bulb(Mi,0,-.004,.017,.073,.093,.084),i.tube(Mi,[[0,0,0],[0,-.145,-.017],[0,-.361,-.073],[0,-.484,-.017]],[.066,.073,.032,.036],8),i.tube(9864566,[[0,0,.089],[0,-.146,.05],[0,-.382,-.046],[0,-.465,.019]],[.023,.016,.01,.012],5,6),i.bulb(Mi,0,-.509,.061,.065,.051,.149,8,-.071);for(let e=-1;e<=1;e++)i.tube(ua,[[e*.04,-.519,.112],[e*.063,-.53,.193],[e*.073,-.552,.242]],[.024,.017,.002],5,3);t&&i.bulb(9729101,0,0,.045,.109,.137,.076)}function Ic(i,t,e,n,s,r,o,a){let l=i+t;if(!Tf.has(l)){let h=new vu(l);a(h),Tf.set(l,h.done())}let c=new be(Tf.get(l),e);return c.name=l,c.position.set(s,r,o),n.add(c),c}var _r=(i,t=0,e=0,n=0)=>{let s=new ai;return i&&i.add(s),s.position.set(t,e,n),s},mb=new ke(1.92,1.63).rotateX(-we/2),gb=new ke(1.28,3.11).rotateX(-we/2).translate(0,0,1.01);function $m(i="monk"){let t=i==="crawler",e=i==="warden",n=Pc(t?19:e?71:373),s=_r(),r=_r(s),o=_r(r),a=_r(o),l=e?1.24:t?.95:1,c=e?1.54:t?.94:1,h=t?5126205:e?6370361:5129031,u=e?9127476:t?7812914:6770510,f=Rc("wool",.627,.061,.012),d=Rc("iron",.372,.531,.004);f.userData.wet.value=.743,d.userData.wet.value=.94;let m=new gn({vertexColors:!0,side:on});r.scale.set(c,l,l);let x=(Y,et,lt,Q,nt,ft,Et=f)=>Ic(i,Y,Et,et,lt,Q,nt,ft),g=x("torso",a,0,0,0,Y=>cb(Y,e,t,n,h,u)),p=x("skirt",o,0,0,0,Y=>lb(Y,e,t,n,h,u)),y=x("shroud",g,0,.963,.381,Y=>ob(Y,e,t,n,h,u)),_=x("bell",r,0,0,0,Y=>sb(Y,e,t),d);x("ember",_,0,0,0,rb,m);let v=new zr(new lr({color:t?16732706:e?16745765:16731661,map:Xs("halo"),blending:ui,transparent:!0,depthWrite:!1,toneMapped:!1}));_.add(v),v.position.set(0,-.014,.17);let M=new be(mb,new gn({color:328713,map:Xs("shadow"),transparent:!0,opacity:.89,depthWrite:!1}));M.position.y=.033,r.add(M);let E=new be(gb,M.material.clone());E.scale.set(c,1,t?.56:l),E.position.y=.031,s.add(E);let A=Ui.map(Y=>{let et=x("shoulder"+Y,g,Y*(t?.329:.375),t?.579:.744,-.029,Et=>hb(Et,Y,e,t,n,h,u)),lt=x("hand"+Y,et,0,-.49,0,Et=>ub(Et,Y,e,t)),Q=x("talons"+Y,lt,0,-.523,0,Et=>fb(Et,Y,e,t)),nt=x("leg"+Y,o,.145*Y,-.018,0,Et=>db(Et,Y,e,t,n,h,u)),ft=x("feet",nt,0,-.461,0,Et=>pb(Et,e));return{s:Y,shoulder:et,hand:lt,wrist:Q,leg:nt,shin:ft}}),C=new Ne,w=new Ne,S=new Ne,N=new Ne,U=new Ne,P=new Ne,L=new Ne,O=new Ne,H=new mn,q=Ce(),k=Ce(),tt=Ce(),ht=Ce(),ut=Ce(),St=Ce(),Tt=Ce(),Xt=Ce(),pt=Ce(0,0,1),J=new pe,ct=new Ne().setFromEuler(new mn(-1.279,-.346,-.81)),Ct=e?2.8:t?1.12:2.15;function kt(Y,et,lt,Q){return Tt.subVectors(et,lt).normalize(),St.crossVectors(pt,tt),St.lengthSq()<.001&&St.set(Q,0,0).cross(Tt),St.normalize(),Xt.crossVectors(St,Tt).normalize(),Y.setFromRotationMatrix(J.makeBasis(St,Tt,Xt))}function Mt(Y,et,lt,Q,nt,ft){tt.subVectors(k,q);let Et=tt.length(),At=Q+nt,yt=Q===.49?.117:.038,qt=Et-(At-yt),W=qt>0?At-yt*Math.exp(-qt/yt)-2e-4:Math.max(.13,Et)-2e-4;Et<1e-4?tt.set(0,-1,0):tt.multiplyScalar(1/Et),k.copy(q).addScaledVector(tt,W);let wt=(W*W+Q*Q-nt*nt)/(2*W);ut.addScaledVector(tt,-tt.dot(ut)),ut.lengthSq()<.0064&&(pt.set(.36*ft,.54,Q===.49?-.82:.82),pt.addScaledVector(tt,-tt.dot(pt)),ut.addScaledVector(pt,.15*(1-Wt(ut.length(),0,.08)))),ut.normalize(),ht.copy(q).addScaledVector(tt,wt).addScaledVector(ut,Math.sqrt(Math.max(0,Q*Q-wt*wt))),pt.copy(ut).multiplyScalar(Q===.49?-1:1),kt(U,q,ht,ft),kt(P,ht,k,ft),Y.quaternion.multiplyQuaternions(lt,U),et.quaternion.copy(U).invert().multiply(P)}let $t=[],me=(Y,et,lt,Q)=>{let nt={joint:Y,parent:et,frequency:lt,limit:Q,goal:new Ne,stage:new Ne,out:new Ne};return $t.push(nt),nt},V=me(o,null,48,5),Ut=me(a,V,45,6);me(p,V,38,5),me(y,Ut,43,5);for(let{shoulder:Y,hand:et,wrist:lt,leg:Q,shin:nt}of A){let ft=me(Y,Ut,39,10),Et=me(et,ft,39,11);me(lt,Et,41,12.2);let At=me(Q,V,50,9);me(nt,At,49,10)}let se=Ce(),ee=Ce(),Rt={},Ot=-1/0,Pt=null,Kt=0,ne=0,Te=0,D=0,b=0,F=0;function G(Y,et){for(let{joint:lt,parent:Q,frequency:nt,limit:ft,goal:Et,stage:At,out:yt}of $t)if(Q?Et.multiplyQuaternions(Q.goal,lt.quaternion):Et.copy(lt.quaternion),et)At.copy(Et),yt.copy(At);else{let qt=1-Math.exp(-Y*nt);At.slerp(Et,qt);let W=yt.angleTo(At);yt.slerp(At,Math.min(qt,ft*Y/(W+1e-6))),Q?lt.quaternion.copy(Q.out).invert().multiply(yt):lt.quaternion.copy(yt)}se.lerp(o.position,et?1:1-Math.exp(-32*Y)),ee.lerp(y.position,et?1:1-Math.exp(-31*Y)),o.position.copy(se),y.position.copy(ee)}function K(Y,et=0,lt=0,Q=0,nt=0,ft=Rt){let Et=ft.id??ft.phase??Rt,At=Y-Ot,yt=Pt!==Et||At<0||At>.275,qt=yt?0:At;Pt=Et,Ot=Y;let W=yt?1:1-Math.exp(-23*qt);ne=fn(ne,et,W),D=fn(D,ft.listen||0,W),Te=fn(Te,ft.rush||0,W),et=ne;let wt=Math.min(1,Math.max(0,Q)),Lt=Math.min(1,Math.max(0,ft.twitch||0)),Nt=wt*Wt(1-wt,0,.26),bt=Lt*Wt(1-Lt,0,.31);b=fn(b,Nt,yt?1:1-Math.exp(-39*qt)),F=fn(F,bt,W);let dt=Q;Q=b;let Ht=ft.spawn??1,re=1-Wt(Ht,.28,1),_e=Te,ue=D,ze=F,bn=lt+(e?.018:t?.045:.047)*Wt(lt,0,.39)*(1-Wt(lt,.752,1)),Be=Wt(bn,.253,.583)*(1-Wt(bn,.631,.954)),Xe=Wt(bn,0,.268)*(1-Wt(bn,.342,.656)),Vn=Wt(bn,.608,.837)*(1-Wt(bn,.837,1)),ln=Wt(nt,.012,.373),fs=Wt(nt,.59,.85),vi=Wt(nt,.073,.334),Tr=(1-.81*ue)*(1-.92*Be)*(1-ln),sn=Math.min(1.08,et)*Tr,Hn=at(Y*1.981+.24*at(4.04*Y)),Gn=at((e?1.691:2.58)*Y+.34*at(1.73*Y)),$n=ze*(.54*Zt((1-Lt)*3.94)+.11*at(Y*8.2)),js=br(Bn(0,Zt(3.093*Y+.735*at(2.078*Y))),14),Er=(.11*at(Y*11.7)+.14*at(Y*8.63))*(js+.1+.54*ue)+$n,ao=e?4.61:t?8.81:5.84;yt?Kt=Y*ao:Kt+=qt*ao*(.63+.37*sn+.25*_e);let hn=Kt,ri=hn+.052*at(hn*2+.42)+.122*at(hn-.773),I=at(ri),$=Zt(ri),it=at(ri-.316)*sn,st=Zt(ri+.171)*sn,j=(.168*at(ri*2+.424)+br(Bn(0,Zt(ri+.31)),7))*sn,_t=(1-Ms(1,sn))*(1-Be)*(1-ln),Ft=(t?.905:e?.129:.375)+.032*Gn+.024*j+.041*_e+.046*ue,Yt=(e?.042:t?.068:.111)*_t,Bt=t?.514:e?.986:.948,oe=br(yn(I),3.4)*sn,ce=Bt+.009*Gn+(t?.049:.026)*st-.041*oe,Qt=Yt+.105*st+.036*Hn,ve=.068*st+.028*_t+at(Y*4.79)*.031*_e,Ae=.033*j+.039*_e+.043*ue,Ze=1-.62*ln;f.userData.wind.value=Y*(t?5.11:3.389),f.userData.gust.value=(.61*sn+1.34*_e+1.54*Be+re*.85)*Ze,f.userData.ash.value=Wt(nt,.159,.8)*.942,o.position.set(ve+.044*$n+.087*ln,(ce-.036*Xe+(t?.181:-.024)*Be-.07*Vn-(t?.237:.051)*re)*(1-.769*ln),(e?.045:t?-.228:-.104)+Ae+.116*Be-.06*Xe-.101*Q),o.rotation.set(0,-it*.153-.093*_t,.037*st),o.scale.setScalar(Bn(1e-4,1-fs)),o.visible=fs<.994,a.rotation.set(Ft-.164*Xe+(t?-.308:.084)*Be+.119*Vn+(t?.351:.248)*re-.196*Q+.054*$n-1.563*ln,it*(t?.323:e?.236:.347)+.222*_t+.115*ue-.326*Xe+.252*Be+.224*Vn+.114*$n,Qt-.064*ue+.13*Q+.084*$n-.148*Xe+.184*Be-.13*Vn+.389*ln,"YXZ"),p.rotation.set(.039+.036*et*at(ri*2)+.08*_e-.19*Be+.137*re,.091*it+.054*Gn,.048*st-.057*_t),C.multiplyQuaternions(o.quaternion,a.quaternion),w.copy(C).invert(),S.copy(o.quaternion).invert();let Ve=(.058*ue+.026*js+.012*at(Y*2.81))*(1-ln);y.position.set(.018*$n,.963+Ve*.28-.048*js-.033*re,.381+Ve),H.set(.053+.059*Gn+.124*js-.201*ue+.195*Er-.268*Q-.133*Xe-.12*Be+.41*re+.261*ln,-.11*_t+.147*at(Y*1.267)-.365*ue+.22*Er-.206*it+.11*Be,-.113*Hn-.09*_t+.542*ue-.128*js+.204*Er-.303*Q+.168*Be-.21*ln,"YXZ"),y.quaternion.copy(w).multiply(N.setFromEuler(H)),ln&&y.quaternion.slerp(O.identity(),ln*.83);for(let{s:Gt,shoulder:Ee,hand:Wn,wrist:Ji,leg:rn,shin:Mn}of A){let Re=Gt*I*sn,Fn=Wt(Gt*$,-.16,1)*sn,je=Gt<0,T=Fn**1.25,R=je?.73:1.07,z=je?-.318:.286,Z=(.342*I+.044*I**3)*Gt*sn;q.copy(rn.position).applyQuaternion(o.quaternion).add(o.position),t?(k.set(Gt*(.306+.116*Fn),.049+.122*T,-.694+Z*.819+_t*z*.634-.113*Be),ut.set(Gt*1.1,.6,.554)):(k.set(Gt*(.142+.054*T)+.061*ve,.051+.143*T*R+.043*re,-.085+Z*.806+z*_t+.075*Be),ut.set(Gt*(.285+.116*Fn),.028,1)),Mt(rn,Mn,S,.461,.508,Gt);let rt=(t?.58:.312)+T*.26;ln>0&&(rn.quaternion.slerp(N.setFromEuler(H.set(-.83,.1*Gt,.472*Gt)),ln),Mn.quaternion.slerp(N.setFromEuler(H.set(rt,0,0)),ln)),q.copy(Ee.position).applyQuaternion(C).add(o.position);let ot=.062*$n*Gt+.011*at(6.39*Y+Gt),mt=je?1:.41;if(t){let vt=(je?1:.66)*Wt(Ht,.068,.513)*(1-Wt(Ht,.52,.887));k.set(Gt*(.654-.16*vt+.052*Re),.131+.233*Wt(-Gt*$,-.16,1)*sn+.656*vt,.566-.331*Re+.245*vt+.077*Gn),ut.set(Gt*1.052,.52,-.55)}else k.set(Gt*((e?.644:.562)+.051*Hn+.069*st+.078*ue+.025*_e)+ot,(je?.673:.795)+.037*Gn+.101*Re+.058*st+(je?.18:-.059)*ue+.092*_e+ot,(je?.46:.193)-.334*Re+.123*Hn+.1*_e+.132*ue),ut.set(Gt*(.924+.298*ue),.093,-.856+.184*Re);re>0&&!t&&(k.y+=.52*re*mt,k.z+=.27*re);let gt=e||je?1:.492;k.x=fn(k.x,Gt*(e?.867:.829),Xe*gt),k.y=fn(k.y,(t?1.041:e?1.885:2.013)+.12*Gt,Xe*gt),k.z=fn(k.z,t?.714:.356,Xe*gt),k.x=fn(k.x,Gt*(e?.31:.227),Be*gt),k.y=fn(k.y,t?1.286:e?1.235:1.57,Be*gt),k.z=fn(k.z,t?1.222:e?1.136:1.254,Be*gt),k.x=fn(k.x,-Gt*.14,Vn*gt),k.y=fn(k.y,t?.118:.857,Vn*gt),k.z=fn(k.z,.89,Vn*gt),k.y+=Q*(je?.413:.195)+ln*.43,k.z-=ln*.716,ut.y+=.721*Be-.627*Xe,ut.z-=1.173*Xe,Mt(Ee,Wn,w,.49,.523,Gt);let xt=.125*Gn+.096*at(4.58*Y+2*Gt)+.307*Er;t?H.set(-1.191+.412*Re+.075*Hn,-Gt*.22,Gt*.17,"YXZ"):H.set(-.108+.252*Re+.165*Gt+.19*Hn+xt,Gt*(-1.177+.22*Gn-.145*Re),Gt*(.159+.165*Gn)+xt*.31,"YXZ"),L.setFromEuler(H),L.slerp(O.setFromEuler(H.set(-2.35,-Gt*.816,Gt*.082,"YXZ")),Xe*gt),L.slerp(O.setFromEuler(H.set(t?1.25:1.708,-Gt*.184,we+Gt*.411,"YXZ")),Be*gt),L.slerp(O.setFromEuler(H.set(.49,-Gt*1.326,Gt*.439,"YXZ")),Vn*gt),Ji.quaternion.copy(P).invert().multiply(L)}G(qt,yt),_.position.copy(y.position),_.quaternion.copy(y.quaternion);for(let Gt=y.parent;Gt!==r;Gt=Gt.parent)_.position.multiply(Gt.scale).applyQuaternion(Gt.quaternion).add(Gt.position),_.quaternion.premultiply(Gt.quaternion);nt>0&&(_.position.x=fn(_.position.x,.269,vi),_.position.y=fn(_.position.y,.209,vi)+.056*yn(at(Bn(0,nt-.342)*27))*Bn(0,1-nt*1.52),_.position.z=fn(_.position.z,.564,vi),_.quaternion.slerp(ct,vi)),_.scale.setScalar(Bn(.001,1-Wt(nt,.775,.99))),_.visible=nt<.99;let De=(1+.152*Gn+1.07*Xe+.63*Be+.37*ze+.26*ue)*(1-Wt(nt,.253,.844));v.scale.setScalar((e?.473:.317)*De),v.material.opacity=Ms(.84,De*(.31+.43*et+.68*Xe+.66*Be+.36*_e)),m.color.setScalar((1.66+.87*et)*De);let te=dt**4;d.emissive.setRGB(te*.052,te*.005,te*7e-4),M.material.opacity=.95*(1-Wt(nt,.161,.83)),E.rotation.y=.394-s.rotation.y+.054*it,E.material.opacity=M.material.opacity*.42*(1-ln)}K(0);let X=[g,p,y,_];for(let{shoulder:Y,hand:et,wrist:lt,leg:Q,shin:nt}of A)X.push(Y,et,lt,Q,nt);return{root:s,height:Ct,animate:K,mask:_,surfaces:X}}var xi=4802895,yr=8354157,Cc=7039341,ii=9922103,an=6508861,Ac=2368039;function xb(i){i.box(Ac,0,-.038,-.036,.105,.043,.583,.011),i.box(Cc,0,-.012,-.062,.088,.013,.523,.004);for(let t of Ui){i.box(xi,.045*t,.007,-.054,.022,.034,.548,.005),i.box(xi,.044*t,.022,-.046,.013,.003,.525,.0014),i.box(Ac,.041*t,.023,-.047,.004,.003,.514,.001),i.box(Cc,.055*t,-.027,-.065,.019,.022,.532,.003),i.box(an,.067*t,-.031,-.061,.003,.004,.49,.001),i.box(xi,.062*t,-.104,-.062,.011,.015,.489,.003),i.box(ii,.068*t,-.11,-.062,.003,.004,.481,.001);for(let e=0;e<4;e++){let n=-.244+e*.115;for(let s of Ui){let r=[[t*.067,-.106,n+s*.052],[t*.067,-.075,n+s*.052],[t*.067,-.062,n+s*.044],[t*.067,-.041,n]];i.tube(xi,r,[.012,.009,.008,.006],7,8),i.tube(zn,r.map(([o,a,l])=>[o+t*.008,a,l]),[.002],5,7),i.hoop(ii,t*.064,-.083,n+s*.014,.015,.003,0,we/2)}i.tube(ii,[[t*.064,-.089,n],[t*.064,-.051,n]],[.004,.001],6,3),i.hoop(yr,t*.069,-.08,n,.007,.003,0,we/2,9),i.bulb(zn,t*.068,-.074,n,.005,.009,.006)}for(let e=0;e<5;e++){let n=-.302+e*.115;i.box(xi,t*.067,-.062,n,.018,.109,.022,.003),i.box(an,t*.077,-.062,n,.005,.093,.012,.002);for(let s of[-.024,-.092])i.bulb(Ac,t*.079,s,n,.007,.01,.01,8),i.bulb(yr,t*.083,s,n,.006,.006,.006,7)}}for(let[t,e,n]of[[-.309,.044,.009],[-.109,.046,.011],[.124,.05,.013]])for(let s of Ui)i.box(xi,s*e,.004,t,.032,.049,n*2.39,.004),i.bulb(yr,s*(e+.018),.009,t,.005,.008,.008);i.box(Ac,0,-.037,.234,.156,.183,.157,.024),i.box(xi,0,-.019,.229,.166,.125,.197,.019);for(let t of Ui){i.box(an,t*.062,.027,.267,.029,.097,.132,.007,-.224),i.box(Cc,t*.055,.037,.267,.036,.093,.097,.009,-.312),i.bulb(yr,t*.079,.039,.253,.008,.012,.012),i.box(an,t*.082,-.023,.243,.012,.024,.16,.002);for(let e=0;e<9;e++)i.box(zn,t*.09,-.021,.163+e*.018,.003,.013,.003,.001,.464)}for(let t=0;t<3;t++){let e=.171+t*.035;i.add(new qn(.064,.066,.037,22),t===1?an:xi,0,.011,e,we/2),i.hoop(zn,0,.011,e-.017,.065,.003,0,0,24)}for(let t=0;t<11;t++){let e=(t-5)*.258;i.bulb(zn,.066*at(e),.011+.066*Zt(e),.204,.003,.003,.009,7)}i.box(ii,0,.087,.243,.033,.015,.034,.004),i.box(xi,0,.097,.24,.021,.018,.018,.003),i.hoop(yr,0,.108,.242,.021,.004),i.hoop(an,0,.108,.242,.016,.0017),i.bulb(Ac,0,.108,.239,.017,.017,.009,13);for(let t=0;t<8;t++){let e=Ke*t/8;i.tube(zn,[[.015*at(e),.108+.015*Zt(e),.244],[.006*at(e),.108+.006*Zt(e),.248]],[.0018,9e-4],4,2)}i.hoop(12552546,0,.108,.249,.0054,.0014,0,0,11);for(let t of Ui){for(let e=0;e<4;e++){let n=.231+e*.021,s=.077+.00634*e;i.box(xi,t*.055,s,n,.023,.004,.018,.001,-.312),i.bulb(an,t*.058,s+.002,n,.003,.002,.003,5)}i.box(ii,t*.055,.076,.236,.039,.004,.003,.001);for(let e=0;e<2;e++){let n=t*(.042+.026*e);i.tube(e?an:ii,[[n,.071,.223],[n,.081,.249],[n,.099,.312]],[.0017,.0018,.0014],5,7)}for(let e=0;e<8;e++){let n=.054*t,s=.224+e*.012,r=.078+(s-.224)*.288;i.box(e%4===0?zn:an,n,r,s,.014,.002,.002,8e-4,-.302,.5)}for(let e=0;e<6;e++){let n=-.234+.06*e;i.bulb(an,t*.048,.023,n,.0036,.0019,.0036,7),i.bulb(Cc,t*.048,.024,n,.0017,.0017,.0017,6)}}}function vb(i){i.box(9327664,0,-.066,-.055,.121,.078,.515,.009),i.box(7554603,0,-.095,.186,.152,.085,.269,.009);let t=Pc(220);for(let e=0;e<68;e++){let n=-.303+t()*.414,s=-.042-t()*.056;i.tube(e%2?3742992:10050098,[[-.0606,s,n],[-.0606,s+t()*.003,n+.029],[-.0606,s,n+.094]],[1e-4,81e-5,16e-5],3,3)}}function yb(i,t){let e=new vu("caster-glove"),n=[],s=[],r=[],o=4208183,a=4405562,l=3681582;function c(P,L){let O=new zo;return O.position.copy(P),L&&(O.position.sub(L.rest),L.add(O)),O.rest=P,O.slot=n.length,n.push(O),O}function h(P,L=P,O=()=>0){let H=s.length/4,q=e.count;for(let k=H;k<q;k++){let tt=O(k-H);s.push(P.slot,L.slot,0,0),r.push(1-tt,tt,0,0)}}let u=c(Ce(-.033,-.132,-.098)),f=c(Ce(-.106,-.14,-.057),u);e.bulb(o,-.003,-.134,-.108,.091,.036,.078,25,0,.12,.013),e.bulb(l,.032,-.139,-.105,.046,.036,.073,19),e.bulb(o,-.069,-.124,-.089,.053,.043,.067,23,-.12,-.28,.05);let d=(P,L,O=0)=>{let H=Ke*P,q=we*L,k=.00145*at(37*L+3*at(H)+at(12*H+6*L))+72e-5*Zt(78*L+4*at(3*H))+O;return[-.078-(.046+k)*Zt(H)*at(q),-.119+(.042+k)*at(H)*at(q),-.072+.054*Zt(q)]};e.sheet(34,32,o,(P,L)=>[...d(P,L),1.8+.57*Zt(Ke*(P-.1))]);for(let P of[.22,.249,.326]){let L=O=>d(O,P+.027*at(9*O+.2),65e-5);if(e.tube(P===.249?an:a,Array.from({length:19},(O,H)=>L(H/39-.083)),[.001,.0017,.0015,42e-5],6,19),P===.326)for(let O=0;O<12;O++){let H=O/34-.044;e.tube(O%3===0?an:ii,[L(H),L(H+.012)],[77e-5],5,2)}}e.tube(l,[[-.066,-.11,-.135],[-.088,-.124,-.136],[-.115,-.122,-.124],[-.119,-.114,-.092],[-.112,-.119,-.07]],[.004,.008,.012,.01,.004],12,18),h(u);function m(P,L,O){s.push(P.slot,L.slot,0,0),r.push(1-O,O,0,0)}let x=new cs([Ce(-.075,-.14,-.052),Ce(-.1,-.107,-.077),Ce(-.11,-.068,-.115),Ce(-.101,-.042,-.151),Ce(-.085,-.029,-.175),Ce(-.075,-.032,-.19)]),g=c(x.getPoint(.8)),p=c(x.getPoint(.6),g),y=c(x.getPoint(.4),p),_=P=>{P<.4?m(u,y,Wt(P,.1,.39)):P<.6?m(y,p,Wt(P,.4,.57)):m(p,g,Wt(P,.61,.76))};function v(P,L,O=0){let H=x.getPoint(L),q=x.getTangent(L),k=Ce(-1,0,0).addScaledVector(q,q.x).normalize(),tt=Ce().crossVectors(q,k),ht=Ke*P,ut=Math.exp(-(((L-.4)/.084)**2)),St=Math.exp(-(((L-.607)/.052)**2)),Tt=at(L*129+1.9*at(2*ht)+.84*at(3*ht+L*11)),Xt=.038-.016*Wt(L,.03,.47)-.0031*Wt(L,.46,.8)+.0027*ut-.0019*St+89e-5*Tt*(.44+ut+St),pt=Math.sqrt(Bn(5e-4,1-Wt(L,.81,1)**1.65)),J=Xt*pt+O;H.addScaledVector(k,J*Zt(ht)*(.89+.105*Zt(ht))).addScaledVector(tt,J*at(ht)*1.06);let ct=Wt(L,.6,.79)*(1-Wt(L,.87,1))*Wt(-Zt(ht),.24,.91);return H.x=fn(H.x,-.062,ct),H.toArray()}e.sheet(26,64,o,(P,L)=>[...v(P,L),(1.32+.48*Zt((P-.1)*Ke))*(1.47+.21*at(104*L+at(8*P)))]);for(let P=0;P<=64;P++)for(let L=0;L<=26;L++)_(P/64);function M(P,L,O){let H=P.length*2;e.tube(L,P.map(([q,k,tt])=>v(q,k,tt)),O,6,H);for(let q=0;q<=H;q++){let k=q*(P.length-1)/H,tt=Math.floor(k),ht=fn(P[tt][1],P[Ms(tt+1,P.length-1)][1],k-tt);for(let ut=0;ut<7;ut++)_(ht)}}for(let P of[-1,1]){let L=H=>P*(.159+.017*at(9*H)+.021*Zt(12*H)),O=Array.from({length:33},(H,q)=>{let k=.076+q*.026;return[L(k),k,18e-5]});M(O,a,[.001,.00155,.00132,5e-4]);for(let H=0;H<16;H++){let q=.129+.047*H;M([[L(q)-P*.023,q,36e-5],[L(q+.021)-P*.009,q+.021,47e-5]],H%4===3?an:yr,[72e-5])}}for(let[P,L]of[[.217,l],[.263,a],[.525,a],[.565,l],[.626,a],[.718,a]])M(Array.from({length:15},(O,H)=>[(H/14-.5)*.43,P+.017*at(H*.39),18e-5]),L,[17e-5,.00115,91e-5,18e-5]);let E=(P,L)=>[(P-.5)*.216,.312+L*.168+.027*at(we*P),.0015+.0011*at(we*L)];e.sheet(14,9,Cc,(P,L)=>[...v(...E(P,L)),1.6+.97*at(we*P)]);for(let P=0;P<=9;P++)for(let L=0;L<=14;L++)_(E(L/14,P/9)[1]);for(let P of[0,1])M(Array.from({length:15},(L,O)=>E(O/14,P)),an,[.0013]);for(let P of[.22,.78]){let L=E(P,.5);for(e.bulb(zn,...v(...L),.0035,.0035,.0035,9);s.length/4<e.count;)_(L[1])}function A(P,L){return[(P-.5)*.32+.04,.705+L*.207+.025*at(we*P),.0013+9e-4*at(L*we)]}e.sheet(16,11,a,(P,L)=>[...v(...A(P,L)),2.12+.72*at(we*P)]);for(let P=0;P<=11;P++)for(let L=0;L<=16;L++)_(A(L/16,P/11)[1]);M(Array.from({length:17},(P,L)=>A(L/16,0)),an,[55e-5,.00116,7e-4]);for(let P of[0,1])M(Array.from({length:12},(L,O)=>A(P,O/11)),l,[4e-4,.0011,17e-5]);let C=[];for(let P=0;P<4;P++){let L=-.162+P*.034,O=[.005,.013,.004,-.013][P],H=[.016,.017,.016,.014][P],q=Ce(.089,-.083+O*.47,L+.002),k=Ce(.088,-.047+O,L),tt=Ce(.071,-.041+O,L-.004),ht=c(tt),ut=c(k,ht),St=c(q,ut);C.push({tip:ht,middle:ut,proximal:St});let Tt=new cs([Ce(.022,-.143,L+.009),Ce(.07,-.126,L+.005),q,k,tt,Ce(.059,-.049+O,L-.006)]),Xt=(J,ct,Ct)=>{let kt=Tt.getPoint(ct),Mt=Tt.getTangent(ct),$t=Ke*J;return[kt.x+Ct*Mt.y*Zt($t),kt.y-Ct*Mt.x*Zt($t),kt.z-Ct*.94*at($t)]},pt=J=>H*(1+.18*at(we*J)+.039*at(J*98+P)-.13*br(yn(at((J-.08)*5*we)),9))*(1-.97*Wt(J,.826,1));e.sheet(15,32,o,(J,ct)=>[...Xt(J,ct,pt(ct)),.9+.23*Zt(J*Ke)]);for(let J=0;J<=32;J++)for(let ct=0;ct<=15;ct++){let Ct=J/32;Ct<.3?m(u,St,Wt(Ct,.08,.3)):Ct<.56?m(St,ut,Wt(Ct,.34,.55)):m(ut,ht,Wt(Ct,.58,.77))}for(let[J,ct]of[[.26,St],[.414,St],[.542,ut],[.715,ht]]){let Ct=Array.from({length:10},(kt,Mt)=>Xt((Mt/9-.5)*.44,J,pt(J)*1.006));e.tube(J===.542?an:a,Ct,[45e-5,.0015,.0013,35e-5],6,10),h(ct)}}let w=(P,L,O=0)=>{let H=P*Ke,q=(.052+.03*Ms(L,1)+O)*(1-Wt(L,1.56,1.6));return[-.075-.277*L+.666*q*at(H),-.136-.045*L-.59*Bn(0,L-.88)**2+.93*q*Zt(H),-.09+.249*L+.744*q*at(H)]};e.sheet(35,118,o,(P,L)=>{let O=1.6*L,H=at(76*O+1.38*at(3*Ke*P+7*O)),q=.0049*H+.0013*at(163*O+Zt(21*P)*1.9);return[...w(P,O,q),1.3+.6*H]}),h(u,f,P=>Wt(1.6*Math.floor(P/36)/118,.02,.35));let S=[];for(let[P,L]of[.323,.496,.676].entries()){let O=c(Ce(...w(0,L,-.052-.03*L)),f);S.push(O);let H=(q,k)=>w(q,L+(k-.5)*.085+.014*Zt(Ke*q+.7*P),.008+.0015*at(k*we));e.sheet(34,6,a,(q,k)=>[...H(q,k),1.68+.61*at(we*k)]);for(let q of[0,1])e.tube(P===0?ii:xi,Array.from({length:27},(k,tt)=>H(tt/26,q)),[.0026],8,32);for(let q=-9;q<8;q++){let k=q/44;q%4===0?e.bulb(ii,...H(k,.48),.0041,.003,.0041,8):e.tube(an,[H(k,.41),H(k+.012,.55)],[.0012],5,2)}if(P===0){let q=(k,tt)=>w(k,L+(tt-.5)*.104+.012*Zt(Ke*k),.015);for(let k of[0,1])e.tube(ii,Array.from({length:9},(tt,ht)=>q(-.086+ht*.018,k)),[.0026],7,10),e.tube(ii,[q(-.086+k*.144,0),q(-.086+k*.144,1)],[.0028],7,4);e.tube(yr,[q(-.086,.52),q(-.025,.5),q(.065,.41)],[.0025,.0021,.0016],7,8)}h(O)}let N=e.done();N.setAttribute("skinIndex",new cr(s,4)),N.setAttribute("skinWeight",new de(r,4)),t.color.setRGB(1.34,1.17,1.03);let U=new Xa(N,t);U.name="caster-glove";for(let P of n)P.parent||U.add(P);return U.bind(new qa(n)),U.frustumCulled=!1,i.add(U),(P,L,O)=>{let{grip:H=0,tension:q=0,sway:k=0,lift:tt=0,run:ht=0,adjust:ut=0,reload:St=0}=P,Tt=.73*H+.34*q+.19*ht+.28*L,Xt=.58*ut+.42*St;g.position.copy(g.rest),g.position.z+=.013*ut-.009*St,g.position.y+=.006*ut+.004*St,g.position.x-=.002*Xt,g.rotation.set(.073*Tt-.148*ut,.096*Tt-.165*Xt,.034*O),p.rotation.set(-.115*Tt+.221*Xt,-.168*Tt+.106*Xt,-.048*tt),y.rotation.set(.049*Tt-.13*Xt,.108*Tt+.07*ut,.042*k);for(let pt=0;pt<4;pt++){let{tip:J,middle:ct,proximal:Ct}=C[pt],kt=Tt*(.84+.077*pt),Mt=Wt(ut,.025+.12*(3-pt),1-.077*pt)*[.16,.42,.83,1][pt];J.position.x=J.rest.x+.006*Mt,J.position.y=J.rest.y+.004*Mt,J.rotation.z=-.124*kt+.215*Mt,ct.rotation.z=.183*kt-.12*Mt-.04*O,Ct.rotation.z=-.112*kt-.117*Mt+.058*O,Ct.rotation.x=.041*(pt-1.4)*Mt}u.rotation.set(.028*tt+.046*L,-.038*k,.026*Tt-.05*ut),f.rotation.set(.119*tt+.113*L-.095*O,-.136*k+.072*ut,-.074*Tt+.165*ut);for(let pt=0;pt<S.length;pt++){let J=S[pt];J.position.y=J.rest.y-f.rest.y+.0021*(pt+1)*(O-L*.32)+.0013*pt*ut,J.rotation.z=(.039*k-.053*ut+.041*O)*(pt+1)*.55}}}function _b(i){let t=Pc(473),e=21,n=Array.from({length:e},()=>t()*.038);i.add(new qn(.029,.029,.007,21),9990219,0,.023,.195,we/2),i.hoop(7357227,0,.023,.198,.024,.0012,0,0,21),i.hoop(5387040,0,.023,.198,.016,.001,0,0,19),i.hoop(8083504,0,.023,.181,.029,.0027,0,0,22),i.hoop(10318406,0,.023,.171,.029,.0013,0,0,22),i.sheet(e,4,14534830,(s,r,o,a)=>{let l=Ke*s,c=[16e-5,.027,.028,.029,.029][a]+(a===0?0:88e-5*at(l*5));return[c*at(l),.023+c*Zt(l),[-.671,-.485+n[o%e],-.321,-.02,.196][a],a===0?1.32:a===1?.93+.33*Zt(l*7):.92]});for(let s=0;s<83;s++){let r=Ke*t(),o=-.429+t()*.496,a=.0285,l=[0,.039,.086+.019*t()].map(c=>[a*at(r+c*.131),.023+a*Zt(r+c*.131),o+c]);i.tube(s%4===0?15254166:6504746,l,[1e-4,36e-5+t()*78e-5,1e-4],3,3)}}function bb(){let e=new Uint8Array(5505024),n=Pc(91217),s=()=>n()+n()-1;function r(c,h,u,f,d,m,x=1){let g=h*2+465,p=u*2+560,y=Zt(m),_=at(m),v=Bn(.72,f*2),M=Bn(.72,d*2),E=yn(y)*M+yn(_)*v,A=yn(_)*M+yn(y)*v,C=Bn(0,Math.floor(g-E)),w=Ms(767,Math.ceil(g+E));for(let S=Bn(0,Math.floor(p-A));S<=Ms(1791,p+A);S++)for(let N=C;N<=w;N++){let U=((N-g)*y+(S-p)*_)/M,P=((S-p)*y-(N-g)*_)/v,L=1-U*U-P*P;if(L<=0)continue;let O=(S*768+N)*4+c;e[O]=Ms(255,e[O]+(255-e[O])*x*Ms(1,L*3.4)+.5)}}function o(c,h,u,f,d,m){for(let x=0;x<142;x++){let g=s()*d,p=s()*f,y=.21+f*.29*n()**4;r(c,h+g*Zt(m)-p*at(m),u+g*at(m)+p*Zt(m),y,y*(1+n()*2.3),m+s()*.42,.09+.6*n())}for(let x=0;x<360;x++){let g=s()*d*1.48,p=s()*f*1.72,y=.16+n()**4*1.54;r(c,h+g*Zt(m)-p*at(m),u+g*at(m)+p*Zt(m),y,y*(1+n()),n()*we,n())}}for(let[c,h,u,f,d]of[[-41,-177,21,37,.22],[21,-128,11,35,.78],[91,-193,17,27,1.4],[-78,-34,26,44,1.86],[-39,132,14,59,1.39],[-8,242,16,38,.44],[-137,72,19,49,1.12],[-172,-55,26,60,1.6],[7,369,10,45,1.51]])o(2,c,h,u,f,d);for(let[c,h,u,f,d]of[[15,468,16,54,1.38],[27,362,9,32,1.73],[13,82,17,57,1.48],[-29,-82,19,67,-.92],[5,-175,14,36,.81],[59,-176,12,27,.35],[88,-117,27,43,1.36],[-103,102,18,48,-.57],[-151,-61,17,33,.66]])o(0,c,h,u,f,d);function a(c,h,u,f){for(let d=0;d<42;d++){let m=f+(d<26?s()*1.42:n()*Ke),x=u*(.65+n()**3*4.6),g=u*(.075+.21*n());for(let p=0;p<8;p++){let y=p/8,_=x*y,v=g*(1-.83*y);r(1,c+_*Zt(m),h+_*at(m),v,v+x*.08,m,.66)}}for(let d=0;d<168;d++){let m=f+(d<115?s():n()*Ke),x=u*(.9+n()**1.6*15),g=.16+u*n()**5*.28;r(1,c+Zt(m)*x,h+at(m)*x,g,g*(1+n()**3*2.7),m,.61+n()*.4)}}a(24,228,6.3,1.84),a(-8,-96,8.5,-2.19),a(36,-181,5.6,.27),a(-98,37,5.7,-1.26),a(22,416,3.9,-1.5);for(let c=0;c<1350;c++){let h=.22+n()**5*1.85;r(c%3,s()*149,n()*675-242,h,h*(1+n()**4*5),-.72+s(),n())}for(let[c,h,u,f]of[[-8,-95,39,1.7],[-12,-99,29,.94],[32,-181,27,1.22],[-101,37,20,.75]]){let d=c,m=h;for(let x=0;x<u;x++)d-=.71+.08*s(),m-=.42+.27*s(),r(1,d,m,f*(1-x/u*.52),1.3,.52,.78);r(1,d,m,f*1.26,f*1.79,.48)}for(let c=0;c<118;c++){let h=n()*267-159,u=n()*588-242,f=n()*we;for(let d=0;d<2+n()*5;d++)r(3,h+s()*5,u+s()*9,.2+n()*.28,3+n()**2*19,f+s()*.11,n()*.66+.28)}let l=new Bi(e,768,1792);return l.generateMipmaps=!0,l.minFilter=fi,l.magFilter=Cn,l.anisotropy=4,l.needsUpdate=!0,l}function Mb(i,t){let e=i.onBeforeCompile;i.customProgramCacheKey=()=>"reliquary-residue",i.onBeforeCompile=n=>{e(n),n.uniforms.residue={value:t},n.uniforms.grit={value:Xs("iron")},n.vertexShader=`varying vec2 stainUV;
`+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      stainUV=(vec2(dot(position,vec3(.70,.73,0.)),dot(position,vec3(-.27,.43,-.84)))*2000.+vec2(465.,560.))/vec2(768.,1792.);
      `),n.fragmentShader=`varying vec2 stainUV; uniform sampler2D residue, grit;
`+n.fragmentShader.replace("#include <metalnessmap_fragment>",`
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
      `).replace("float ridge = rawWear","float ridge = buildup + rawWear").replace("#include <opaque_fragment>",`
        float sheen=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
        float lip=clamp(dFdy(buildup)-.46*dFdx(buildup),-.4,.4);
        outgoingLight*=1.+.78*lip;
        outgoingLight+=vec3(.102,.073,.044)*max(0.,lip)*clay+vec3(.018,.012,.006)*clay*gritFine +
          vec3(.018,.002,.001)*drops + vec3(.088,.067,.054)*drops*sheen+
          vec3(.19,.14,.117)*max(lip,0.)*drops+.026*cut*(1.-cover);
        #include <opaque_fragment>
      `)}}function wb(i,t){let e=[];for(let[n,[s,r,o]]of[[-.309,.044,.009],[-.109,.046,.011],[.124,.05,.013]].entries())for(let a of Ui){let l=Ic("caster-iron","arch"+n+":"+a,t,i,a*r,.016,s,c=>{let h=[];for(let u=0;u<=11;u++){let f=u*we/22;h.push([a*r*(Zt(f)-1),r*at(f),0])}c.tube(xi,h,[o],8,16);for(let u of Ui)c.tube(an,h.map(([f,d])=>[f,d,u*o*.94]),[.0017],6,13);c.bulb(zn,-a*r,r,0,o*.76,o*1.09,o*1.06,10)});e.push({half:l,side:a,j:n})}return n=>{for(let{half:s,side:r,j:o}of e){let a=Wt(n,.075+.018*o,.276+.01*o),l=Wt(n,.655+.014*o,.789+.012*o),c=.052*at(41*(n-.8))*Wt(n,.79,.825)*(1-Wt(n,.83,1));s.rotation.z=-r*(1.57*(a-l)+c)}}}function Sb(i,t){let e=_r(i);e.name="returning-hand";let n=4208183,s=4405562,r=3681582;function o(h,u,f,d,m,x){return Ic("caster-glove",h,t,u,f,d,m,x)}let a=o("right",e,0,0,0,h=>{h.bulb(n,.073,.073,.002,.069,.035,.078,22,-.12,-.12,-.11),h.bulb(n,.117,.058,.017,.053,.044,.063,19,-.09,.06,-.28);let u=(f,d,m=0)=>{let x=f*Ke,g=.049+.036*d+m;return[.106+.36*d-.36*g*at(x)+.17*g*Zt(x),.062-.075*d+g*Zt(x),.012+.149*d+.93*g*at(x)]};h.sheet(28,63,n,(f,d)=>{let m=at(71*d+at(17*f+d*7));return[...u(f,d,.005*m),1.4+.38*m]});for(let f of[.17,.32,.54]){let d=(m,x)=>u(m,f+.081*(x-.5),.009+.0034*at(we*x));h.sheet(28,6,s,(m,x)=>[...d(m,x),1.54+.5*at(x*we)]);for(let m of[0,1])h.tube(f===.17?ii:xi,Array.from({length:35},(x,g)=>d(g/34,m)),[.0017],6,34);for(let m=0;m<7;m++)h.bulb(yr,...d(m/15,.49),.0034,.0034,.0034,7)}for(let f=0;f<4;f++){let d=-.057+f*.036;h.tube(n,[[.024,.069,d],[.059,.093,d],[.086,.09,d+.003],[.144,.062,d*.5+.013]],[.018,.016,.014,.009],11,13),h.tube(s,[[.028,.089,d],[.059,.11,d],[.094,.104,d+.007],[.136,.095,d*.5+.012]],[.0013,.0018,.0017,4e-4],6,12)}h.bulb(r,.086,.052,.05,.039,.039,.034,15)}),l=[];for(let h=0;h<4;h++){let u=-.055+.035*h,f=o("moving"+h,e,.027,.071,u,m=>{m.tube(n,[[.026,.013,0],[0,.004,0],[-.026,-.001,0],[-.052,-.012,0]],[.019,.021,.0175,.017],12,18),m.bulb(s,.002,.009,0,.022,.017,.018,15),m.bulb(xi,-.002,.021,0,.018,.006,.014,12,0,0,.16),m.bulb(ii,-.005,.027,0,.0036,.002,.0036,9);for(let x of[-1,1])m.tube(s,[[.02,.019,x*.012],[-.008,.02,x*.014],[-.035,.01,x*.012],[-.052,.002,x*.013]],[.0015],7,10)}),d=o("curled"+h,f,-.049,-.011,0,m=>{m.tube(n,[[.011,.003,0],[-.008,-.003,0],[-.02,-.022,0],[-.021,-.041,0]],[.016,.017,.015,.013],12,16),m.bulb(s,-.021,-.041,0,.013,.013,.013,11),m.tube(r,[[-.014,.008,.012],[-.03,-.017,.012],[-.032,-.034,.008],[-.025,-.051,0]],[.0017],6,12);for(let x of[-.014,-.021])m.tube(s,[[-.028,x,.012],[-.036,x,.002],[-.03,x,-.012]],[.0017],6,8)});l.push({root:f,pad:d})}let c=o("opposable",e,.089,.055,.054,h=>{h.tube(n,[[.011,.003,-.009],[-.012,-.006,.009],[-.03,-.021,.014],[-.043,-.034,.013]],[.026,.027,.022,.019],13,15),h.bulb(n,-.043,-.034,.013,.018,.017,.018,13),h.tube(s,[[.007,-.009,.022],[-.011,-.015,.035],[-.034,-.028,.034],[-.051,-.039,.027]],[.0019],6,10)});return(h,u,f)=>{if(e.visible=f&&h>.135&&h<.951,!e.visible)return;let d=Wt(h,.58,.83);e.position.copy(u.position),e.position.x+=.69*d,e.position.y+=.109*d+.076*at(we*d),e.position.z+=.12*d,e.rotation.copy(u.rotation),a.rotation.x=-.12*at(we*d);for(let m=0;m<4;m++){let x=Wt(h,.505+.016*m,.74+.021*m);l[m].root.rotation.z=-.48*x+.038*(m-1),l[m].pad.rotation.z=-.96*x}c.rotation.z=.29*Wt(h,.55,.72)}}function Km(){let i=_r(),t=_r(i),e=_r(t),n=Rc("iron",.615,.613,.0033),s=Rc("wood",.715,.042,.0021),r=Rc("wool",.546,.198,57e-5),o=bb();for(let p of[n,s,r])Mb(p,o);function a(p,y,_){return Ic("caster-",p,y,e,0,0,0,_)}a("oak",s,vb),a("iron",n,xb);let l=yb(e,r),c=a("stake",s,_b),h=Ic("caster-iron","seal",n,c,0,.023,.199,p=>{p.hoop(an,0,0,0,.0245,.0024,0,0,23),p.hoop(ii,0,0,6e-4,.014,.0012,0,0,18),p.tube(xi,[[-.017,-.014,.001],[-.006,-.003,.001],[.003,.002,.001],[.009,.017,.001]],[.0012,.002,.0012,3e-4],5,6);for(let y=0;y<7;y++){let _=2*we*y/7;p.bulb(ii,.019*at(_),.019*Zt(_),.001,.0016,.0016,.0016,6)}}),u=new be(new Ns(.0065),new gn({color:16738590}));u.position.z=.002,u.scale.set(.63,1,.45),h.add(u);let f=new be(new Ns(.0044,0),new gn({color:16737310}));f.position.set(0,.108,.25),f.scale.set(.78,1.3,.77),e.add(f);let d=f.scale.clone(),m=wb(e,n),x=Sb(e,r);function g(p,y=0,_=0,v=!0,M=0,E={},A=0){let C=1-_,w=Wt(C,0,.139)*(1-Wt(C,.139,.62)),S=1-A,N=Wt(S,.08,.43)*(1-Wt(S,.66,1)),U=at((S-.794)*36)*Wt(S,.766,.81)*(1-Wt(S,.81,1));l({...E,reload:N},w,N),t.position.set(.302+.004*w-.059*N,-.237+.011*w-.007*N-.006*U,-.644+.061*w-.032*N),t.rotation.set(.094+.112*w-.05*N-.018*U,.145-.016*w+.028*N,-.061*N),e.rotation.z=-.199*N+.018*w+.026*U,m(S);let P=C<.03,L=v&&S>=.135;if(c.visible=P||L,P)c.position.set(0,0,-.84*Wt(C,0,.03)),c.rotation.set(0,0,0);else{let H=1-Wt(S,.16,.54),q=1-Wt(S,.46,.743),k=1-Wt(S,.32,.794);c.position.set(.77*H,.171*q-.128*H+.012*U,.11*k+.016*H),c.rotation.set(.17*H+.058*k,-.25*H,-.16*H)}x(S,c,v);let O=Wt(S,.762,.813);f.visible=v&&O>0,f.scale.copy(d).multiplyScalar(O*(1+.39*U))}return g(0),{root:i,animate:g,stake:c}}var{sin:Zn,cos:Mr,random:wi,PI:bu,min:yu,max:Fi,floor:jm}=Math;function Qm(i,t,e,n,s){let r=new dr(i,t);return r.position.set(e,n,s),r}var Tb=new ks({color:16433275,roughness:.46,emissive:6565901,map:Xs("wood"),bumpMap:Xs("wood"),bumpScale:.018}),Eb=new $a(.048,.23,9).translate(0,.42,0),Ab=new qn(.046,.035,.66,8),Cb=new qn(.047,.047,.078,8).translate(0,-.216,0),Rb=new ks({color:9003328,metalness:.38,roughness:.34}),Ib=new ks({color:14851932,roughness:.58,emissive:2493441,map:Xs("wood"),bumpMap:Xs("wood"),bumpScale:.021});function Lf(i,t){let e=new ai;if(t){let n=t.clone();n.visible=!0,n.rotation.set(bu/2,0,0),n.scale.set(1.31,1.31,1),n.position.set(0,-.136,-.023*1.31),e.add(n)}else e.add(new be(Ab,Ib),new be(Eb,Tb),new be(Cb,Rb));if(i){let n=new be(new qn(.021,.001,1.41,6),new gn({color:16763523,transparent:!0,blending:ui,depthWrite:!1,opacity:.33}));n.position.y=-.99,e.add(n)}return e}function Pb(i){let t={clock:{value:0},strength:{value:0}},e=new be(new ke(1,1).rotateX(-bu/2),new He({uniforms:t,transparent:!0,blending:ui,depthWrite:!1,vertexShader:`varying vec2 p;void main(){
      p=uv*2.-1.;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`varying vec2 p;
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
      }`}));return e.renderOrder=2,i.add(e),{mesh:e,uniforms:t}}function Lb(){let i=document.createElement("canvas");i.width=i.height=96;let t=i.getContext("2d"),e=t.createRadialGradient(48,48,0,48,48,48);return e.addColorStop(0,"#fff"),e.addColorStop(.11,"#ffffff9a"),e.addColorStop(.35,"#ffffff30"),e.addColorStop(1,"#ffffff00"),t.fillStyle=e,t.fillRect(0,0,96,96),new ti(i)}function Db(i){let t=new ai,e=[];for(let l of[0,-1,1]){let c=Lf(!1),h=l===1?-.58:l===-1?.38:.11;c.rotation.set(.09+l*.27,l,h),c.position.set(l*.138,.211-l*l*.104,.052+l*.073),c.traverse(u=>{u.material&&u.layers.enable(2)}),t.add(c),e.push(c)}let n=new zr(new lr({map:i,blending:ui,transparent:!0,color:16749869,depthWrite:!1}));n.scale.set(1.27,1.31,1),n.position.y=.29,t.add(n);let s=new be(new ke(1.86,1.86),new gn({blending:ui,map:i,color:16743704,transparent:!0,opacity:.52,depthWrite:!1,side:on}));s.position.y=.029,s.rotation.x=-bu/2,t.add(s);let r=new Oe;r.setAttribute("position",new de(Array.from({length:15},(l,c)=>[.13*Zn(13*c),c/15,.12*Mr(9*c)]).flat(),3));let o={value:0},a=new Br(r,new He({transparent:!0,blending:ui,depthWrite:!1,uniforms:{age:o},vertexShader:`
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
    }`,fragmentShader:`
    varying float light;
    void main(){
      float d=length(gl_PointCoord-.5);
      gl_FragColor=vec4(2.23,.9,.27,light*(1.-smoothstep(.14,.5,d)));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));return t.add(a),{root:t,flare:n,circle:s,bundle:e,age:o}}var Df=class{constructor(t){let e=new Oe,n=[],s=[[.035,-.33],[.36,-.64],[.87,-.77],[1.08,-.65],[.92,-.23],[.81,-.09],[.87,.03],[.69,.2],[.72,.34],[.52,.48],[.46,.7],[.3,.53],[.07,.28]];for(let r of[-1,1]){for(let o=0;o<s.length;o++){let[a,l]=s[o],[c,h]=s[(o+1)%s.length];n.push(0,0,0,r*a,a*.23,l,r*c,c*.23,h)}n.push(0,0,-.35,.083*r,.03,-.15,0,0,.55,0,0,-.27,.15*r,0,-.55,.07*r,0,-.19)}e.setAttribute("position",new de(n,3)),this.fx=[new ls(.59,1),e,new Ns(.42,0),new Ns(.56)].map((r,o)=>{let a=o===0||o===2?new hi({shininess:o===2?24:86,specular:o===2?10721656:10057081,flatShading:!0}):new gn({side:on});if(o===1){let c=this.flutter={value:0};a.onBeforeCompile=h=>{h.uniforms.flutter=c,h.vertexShader=`uniform float flutter;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float cycle=flutter*29.+float(gl_InstanceID)*13.;transformed.y+=.89*abs(position.x)*sin(cycle);transformed.x*=.68+.28*cos(cycle);`)}}let l=new ci(r,a,640);return l.frustumCulled=!1,l.count=0,t.add(l),l}),this.cursor=0,this.elements=[],this.holder=new Je}add(t,e,n,s,r=null){for(let o=0;o<n;o++){let a=s===1,l=wi()*2*bu,c=wi()*(a?1.6:s===3?2.2:4.6);this.elements[this.cursor++%640]={x:t.x,y:e+(a?wi()*.67:0),z:t.z,dx:c*Zn(l)+(r?r.vx*wi()*5:0),dy:a?1+wi()*2:s===3?.52+wi()*1.68:wi()*3.94,dz:c*Mr(l)+(r?r.vz*wi()*5:0),rot:l,age:0,ttl:a?1+wi()*1.35:.28+wi()*.61,size:(a?.089:s===3?.024:s===0?.028:.048)*(.32+wi()),type:s,color:new jt(s===3?wi()>.65?12376811:6518396:s===1?591883:s===0?wi()<.78?6423305:10554376:wi()>.47?10650989:15299627)}}}draw(t,e){this.flutter.value=t;for(let s of this.fx)s.count=0;let n=this.holder;for(let s of this.elements){if((s.age+=e)>=s.ttl)continue;let r=s.type===1,o=s.age/s.ttl,a=s.size*(1-o*o);if(r||(s.dy-=10*e),s.x+=e*s.dx,s.y+=e*s.dy,s.z+=e*s.dz,s.y<0){s.age=s.ttl;continue}n.position.set(s.x+(r?.21*Zn(s.rot+t*8):0),s.y,s.z),n.rotation.set(r?.85+.52*Zn(s.rot+t*1.51):t*11+s.rot,s.rot+t*1.5,s.rot+t*(r?1.32:7)),n.scale.set(a,s.type===0?a*.69:a,r?a:s.type===0?a*2.23:a*2.74),n.updateMatrix();let l=this.fx[s.type],c=l.count++;l.setMatrixAt(c,n.matrix),l.setColorAt(c,s.color)}for(let s of this.fx)s.count&&(s.instanceMatrix.needsUpdate=!0,s.instanceColor.needsUpdate=!0)}},Ub=new B(0,1,0),Fb=new B;function Pf(){return globalThis.scheduler?.postTask?.(()=>{})??new Promise(i=>setTimeout(i,0))}var _u=class{constructor(t){let e=this.renderer=new Gh({canvas:t,antialias:!0,powerPreference:"high-performance",alpha:!1});e.outputColorSpace=dn,e.toneMapping=th,e.toneMappingExposure=1.12,e.shadowMap.enabled=!0,e.shadowMap.type=fc,e.autoClear=!1,this.cam=new An(67,1,.036,75),this.handCam=new An(62,1,.01,5),this.scene=new gs,this.hand=new gs}async prepare(t,e){let n=performance.now()+8;for(let h of this.assemble())performance.now()<n||(await Pf(),n=performance.now()+8);let[s]=await Promise.all([lm(),Zm]),{renderer:r}=this;this.resize(e.quality);let o=innerWidth,a=innerHeight,l=devicePixelRatio,c;this.enhance&&r.extensions.has("KHR_parallel_shader_compile")&&(this.film.begin(),c=Promise.all([r.compileAsync(this.scene,this.cam),r.compileAsync(this.hand,this.handCam)]),r.setRenderTarget(null));for(let h of s)await Pf(),r.initTexture(h);await c,await Pf(),(e.quality!==this.lastQuality||innerWidth!==o||innerHeight!==a||devicePixelRatio!==l)&&this.resize(e.quality),this.warmup(t,e),this.render(t,0,e)}*assemble(){let t=this.renderer;this.chapel=yield*Wm(this.scene,t),yield,this.film=Nm(t,this.cam),this.fastTrail=new ou,this.caster=Km(),yield;let e=Qm(16763031,1.36,-3,2,2);this.hand.add(this.caster.root,new Xr(12180479,11306853,.85),e,Qm(9682926,1.8,1,1,-3)),this.flash=new Hi(16759400,0,6,1.5),this.shoulder=new B(.226,-.197,-.246),this.omen=Pb(this.scene),this.crack=new Hi(16732693,0,3.4,1.95),this.scene.add(this.flash,this.crack),this.handLight=Im(this.hand,this.scene),this.remains=new pu(this.scene),yield,this.ruptures=new cu(this.scene),this.vault=new uu(this.scene,this.chapel.maps),this.burst=new Df(this.scene),this.halo=Lb(),this.pools={monk:[],warden:[],crawler:[],drop:[],pin:[],shot:[]},yield;for(let n of["monk","warden","crawler"])this.newActor(n),yield;this.lastQuality="",this.scale=1,this.total=0,this.frames=0,this.reset()}reset(){if(this.chapel.reset?.(),this.omen.mesh.visible=!1,this.crack.intensity=0,this.tollTime=8,this.impactFlash=0,this.arms=new su,this.prevYaw=this.prevPitch=null,this.vision={blur:0,fear:0,x:0,y:0,turnX:0,turnY:0,vx:0,vy:0},this.lastLook=null,this.renderer.domElement.style.filter="",this.remains.reset(),this.ruptures.reset(),this.vault.reset(),this.quake=0,this.quakeAge=10,this.burst.elements=[],this.burst.cursor=0,this.reload=0,this.kick=0,this.shake=0,this.sway=0,this.dashFov=0,this.assigned)for(let t of this.assigned.values())t.root.visible=!1;this.assigned=new Map,this.alarm=0,this.flashTime=0,this.age=0}warmup(t,e){let n=["monk","crawler","warden","monk"].map((r,o)=>({type:r,phase:o,x:(o-1.5)*1.8,z:3,dir:0,spawn:1,motion:0,hurt:0,attack:0,dead:0,height:2,ghost:!1,pins:o===0?[{local:new B(0,1.5,.91),heading:new B(0,0,-1),mask:!0,time:0}]:null})),s={x:0,z:5};for(let r=0;r<4;r++)this.burst.add(s,.8,1,r);this.remains.stain(s),this.ruptures.smash(s.x,s.z),this.ruptures.draw(.34,.34),this.render({p:t.p,collapse:{...s,age:1.39},t:0,phase:"quiet",tension:0,enemies:n,shots:[{...s,y:1.5,vx:0,vy:0,vz:-1,ox:1,oz:0,dist:5}],drops:[{...s,age:.5,count:3}]},.01,e),this.reset()}newActor(t){let e=t==="drop"?Db(this.halo):t==="shot"?{root:Lf(!0,this.caster.stake)}:t==="pin"?{root:Lf(!1,this.caster.stake)}:$m(t);return e.height&&e.root.traverse(n=>{n.material&&!n.material.transparent&&n.layers.enable(2)}),this.scene.add(e.root),e.root.visible=!1,this.pools[t].push(e),e}resize(t=this.lastQuality||"auto"){let e=innerWidth/innerHeight;this.cam.aspect=e,this.handCam.aspect=e,this.handCam.fov=ie(62+(1.33-e)*27,62,85),this.handCam.updateProjectionMatrix(),t!==this.lastQuality&&(this.scale=1,this.total=0,this.frames=0);let s=yu(devicePixelRatio,Math.sqrt((t==="low"?93e4:t==="high"?365e4:2048e3)/(innerWidth*innerHeight)))*this.scale;if(this.renderer.setSize(jm(innerWidth*s),jm(innerHeight*s),!1),this.enhance=t!=="low"&&this.scale>.68&&!!this.film,this.enhance){this.film.resize();let r=this.handCam.projectionMatrix;r.elements[10]=.35*r.elements[10]+.65,r.elements[14]*=.35,this.handCam.projectionMatrixInverse.copy(r).invert()}this.chapel.reflections=t!=="low"&&this.scale>.62,this.lastQuality=t}adaptive(t){if(!(this.lastQuality!=="auto"||this.age<1||t>.8)&&(this.total+=t,this.frames++,this.total>2.2)){let e=this.frames/this.total;this.fastWindows=e>58?(this.fastWindows||0)+1:0;let n=ie(this.scale*(e<44?.86:this.fastWindows>=3?1.1:1),.57,1);n!==this.scale&&(this.fastWindows=0),this.scale!==n&&(this.scale=n,this.resize()),this.total=0,this.frames=0}}event(t,e,n){if(t==="spawn"||t==="crash"){let{x:s,z:r}=e,o=Math.hypot(s-n.x,r-n.z);if(this.remains.soil(s,r),t==="crash")this.vault.strike(e),this.ruptures.smash(s,r),this.chapel.ripple(s,r),this.burst.add(e,.07,48,3),this.quake=ie(3.8/(o||1),.06,1.1),this.quakeAge=0;else{this.ruptures.open(e);let a=ie(3.25/(o||1),.035,.72)*(e.ambush?.16:e.lead?.81:.55);a>this.quake*Math.exp(-7.6*Fi(0,this.quakeAge))&&(this.quake=a,this.quakeAge=e.lead&&!e.interrupted?-.24:-.085)}}if(["ripple","step","spawn","shed","water","mask"].includes(t)&&this.chapel.ripple(e.x,e.z),t==="scuff"){let s=.17*n.badLeg,r=n.x+Mr(n.yaw)*s,o=n.z-Zn(n.yaw)*s;this.chapel.ripple(r,o),this.burst.add({x:r,z:o},.026,5,3)}if(t==="ripple"&&this.burst.add(e,.04,e.attack?13:5,3),(t==="spawn"||t==="shed")&&this.burst.add(e,.1,21,3),t==="mask"&&this.burst.add(e,.05,18,3),t==="fight"&&(this.tollTime=0,this.chapel.toll(),this.shake=.36),t==="refill"&&(this.reload=1),t==="shoot"&&(this.reload=0,this.kick=1,this.shake=.18,this.flashTime=.095),t==="hurt"&&(this.shake=1,this.remains.hurt(n.side,n.force)),t==="impact"){let{target:s,at:r}=e;this.remains.hit(s,r,e.crit),this.burst.add(r,r.y,s.dead?e.crit?78:64:38,0,r),e.crit&&this.burst.add(r,r.y,15,2),this.impactFlash=e.crit?.16:.082,this.shake=Fi(this.shake,e.crit?.24:.14),this.crack.position.set(r.x-r.vx*.38,r.y,r.z-r.vz*.38),s.dead&&(this.burst.add(s,s.height*.34,24,1),this.remains.stain(s)),s.pins??=[],s.pins.push(Em(s,r,e.crit,this.age))}t==="miss"&&(this.burst.add(e,e.y,7,2),e.y<.15&&this.chapel.ripple(e.x,e.z)),t==="shed"&&(this.burst.add(e,.1,16,1),this.burst.add(e,.1,4,2))}focus(t,e,n,s){let r=this.vision,o=this.cam.rotation.y,a=this.cam.rotation.x,l=this.lastLook??{yaw:o,pitch:a},c=1/Fi(1/220,n),h=1-Math.exp(-n*27);r.x+=(ie((l.yaw-o)*c*.52,-1,1)-r.x)*h,r.y+=(ie((a-l.pitch)*c*.55+.13*e.shock,-1,1)-r.y)*h,this.lastLook={yaw:o,pitch:a};let u=ie(Math.hypot(r.x,r.y),0,1),f=ie(e.blur+u*(.135+.066*t.run)+.25*ie(this.dashFov/5.4,0,1)+.135*this.quake*Math.exp(-Fi(0,this.quakeAge)*6)*+(this.quakeAge>=0),0,1);r.blur=s.blur===!1?0:f,r.fear=ie(t.fear+.26*e.blink,0,1);let d=this.renderer.domElement,m=this.enhance?0:Math.round(Math.pow(r.blur,1.5)*yu(3,innerHeight*.0049)*8)/8,x=m>0?"blur("+m+"px)":"";d.style.filter!==x&&(d.style.filter=x)}render(t,e,n){let s=t.p,r=t.t;this.age+=e,this.tollTime+=e,this.impactFlash=Fi(0,this.impactFlash-e),this.crack.intensity=174*this.impactFlash**1.68,Dm(this.vision,((this.prevYaw??s.yaw)-s.yaw)*Mr(.62*s.pitch),s.pitch-(this.prevPitch??s.pitch),e,n.blur!==!1),this.prevYaw=s.yaw,this.prevPitch=s.pitch,this.kick=Fi(0,this.kick-e/Qh),this.reload=Fi(0,this.reload-e/Qh),this.shake=Fi(0,this.shake-e*3.3),this.flashTime=Fi(0,this.flashTime-e),this.alarm+=((t.phase==="fight"?1:0)-this.alarm)*yu(1,e*3.55);let o=n.shaking?this.shake:0;this.quakeAge+=e;let a=Fi(0,this.quakeAge),l=n.shaking?this.quake*Math.exp(-7.6*a)*(Zn(a*45)+.39*Zn(a*71)):0,c=$h(s,ff(s)),h=n.shaking?s.run*(1-.55*s.limp):0;this.cam.position.set(s.x+Mr(s.yaw)*c.lean,1.67+s.y+c.drop+.087*l+(n.shaking?.005*Zn(r*2):0),s.z-Zn(s.yaw)*c.lean);let u=1-this.kick,f=n.shaking?this.kick**4*(1-Math.exp(-u*31)):0,d=n.shaking?Math.exp(-this.tollTime*4)*Zn(20*this.tollTime):0;this.sway+=(o-this.sway)*(1-Math.exp(-e*24));let m=n.shaking?this.sway:0;this.cam.rotation.set(ie(s.pitch+c.pitch,-1.54,1.54)+.041*l+.012*m*Zn(36*r)+.023*f+.008*d,s.yaw+c.yaw-.023*l+.009*m*Zn(29*r+.25),c.roll+.033*l+.011*m*Mr(24*r)-.006*f+.003*d,"YXZ"),this.dashFov+=((s.dash>0?5.4:0)-this.dashFov)*(1-Math.exp(-e*(s.dash>0?21:10))),this.cam.fov=64+this.dashFov+4.25*h+3.5*c.jerk-(n.shaking?1.95*c.blink:0)+ie((1.25-this.cam.aspect)*24,0,16),this.focus(s,c,e,n),this.cam.updateProjectionMatrix(),this.chapel.update(r,e,this.alarm);let x=this.pools,g={drop:0,pin:0,shot:0};for(let[v,M]of this.assigned)t.enemies.includes(v)||(M.root.visible=!1,this.assigned.delete(v));let p=v=>{let M=x[v][g[v]++]||this.newActor(v);return M.root.visible=!0,M};this.omen.mesh.visible=!1;for(let v of t.enemies){if(!v.ghost&&v.spawn<=0)continue;let M=this.assigned.get(v);if(M||(M=x[v.type].find(E=>!E.root.visible)||this.newActor(v.type),this.assigned.set(v,M),M.root.visible=!0),M.ghost!==v.ghost&&(M.ghost=v.ghost,M.root.traverse(E=>{E.material&&(v.ghost?E.layers.disable(0):E.layers.enable(0))})),M.root.position.set(v.x,v.ghost?0:-ra(v),v.z),v.lead&&r>2.14&&!v.dead&&t.phase==="quiet"){let{mesh:E,uniforms:A}=this.omen,C=v.x+Zn(v.dir)*.6,w=v.z+Mr(v.dir)*.6,S=(s.y+1.67)/(s.y+1.67+Fi(.13,v.ghost?1.32:df(v).y)),N=ie((r-2.14)*2.9,0,1);E.position.set(s.x+(C-s.x)*S,.008,s.z+(w-s.z)*S),E.rotation.y=Math.atan2(C-s.x,w-s.z),E.scale.set(.72,1,1.67),E.visible=!0,A.clock.value=r,A.strength.value=N*(v.ghost?ie((3.55-r)*3.7,0,1)*.84:.27*v.spawn)}M.root.rotation.y=v.dir,M.animate(r+v.phase,v.motion,v.attack,v.hurt,yu(1,v.dead/2.18),v),Am(M,v,this.age,p)}for(let v of t.drops){let M=p("drop");M.root.position.set(v.x,0,v.z),M.root.rotation.y=.135*Zn(r*2+v.age),M.age.value=v.age;for(let E=0;E<M.bundle.length;E++)M.bundle[E].visible=E<v.count;M.flare.material.opacity=.45+.1*Zn(4*r),M.circle.scale.setScalar(1+.1*Zn(4*r)),M.root.scale.setScalar(ie(.06+v.age*5,.06,1)*ie((35-v.age)*3,0,1))}for(let v of t.shots){if(this.kick>.97&&v.dist<1.6)continue;let M=p("shot").root,E=.158*Fi(0,1-v.dist/6);M.position.set(v.x+v.ox*E,v.y-E,v.z+v.oz*E),M.quaternion.setFromUnitVectors(Ub,Fb.set(v.vx,v.vy,v.vz))}for(let v in g)for(let M=g[v];M<x[v].length;M++)x[v][M].root.visible=!1;this.vault.draw(t.collapse,r,e),this.ruptures.draw(r,e),this.remains.draw(e),this.burst.draw(r,e),this.flash.position.set(s.x-Zn(s.yaw)*1.1,s.y+1.45,s.z-Mr(s.yaw)*1.1),this.flash.intensity=1220*this.flashTime**2,this.handLight(s,r,e,this.alarm,this.flashTime,this.impactFlash);let y=this.arms.update(t,e,c,this.kick,this.alarm,n.shaking);this.caster.animate(r,s.groundedSpeed,this.kick,s.ammo>0,s.pace,y.gesture,this.reload);let _=this.caster.root;_.rotation.set(y.pitch,y.yaw,y.roll,"YXZ"),_.position.copy(this.shoulder).applyQuaternion(_.quaternion).negate().add(this.shoulder),_.position.x+=y.x-Fi(0,1.37-this.cam.aspect)*.095,_.position.y+=y.y-.017*l,_.position.z+=y.z,this.enhance&&this.film.begin(),this.renderer.clear(),this.renderer.render(this.scene,this.cam),this.enhance||(this.fastTrail.draw(this.renderer,this.vision),this.renderer.clearDepth()),this.renderer.render(this.hand,this.handCam),this.enhance&&this.film.draw(r,this.alarm,this.tollTime,t.phase==="quiet"?t.tension:0,this.vision)}};var ro=Object.freeze(["daily","weekly","all"]),tg="bell.runs.v1",eg="bell.score",fa=(i,t=0)=>Number.isSafeInteger(i)&&i>=t,sg=i=>fa(i?.score)&&fa(i.wave,1)&&fa(i.kills)&&fa(i.seconds,1),Nb=(i,t)=>t.score-i.score||t.wave-i.wave||i.at-t.at;function rg(){try{return globalThis.localStorage??null}catch{return null}}function og(i){if(i?.ended!==!0||!Number.isFinite(i.t)||i.t<=0)return null;let{score:t,wave:e,kills:n}=i,s={score:t,wave:e,kills:n,seconds:Math.ceil(i.t)};return sg(s)?s:null}function kb(i,t){if(i==="all")return 0;let e=new Date(t);return e.setHours(0,0,0,0),i==="weekly"&&e.setDate(e.getDate()-(e.getDay()+6)%7),e.getTime()}function ag(i,t,e){let n=kb(t,e);return i.filter(s=>s.at>=n&&s.at<=e).slice(0,10)}function ng(i,t){i.sort(Nb);let e=new Set(ro.flatMap(n=>ag(i,n,t)));return i.filter(n=>e.has(n))}function ig(i){if(typeof i!="string"||i.length>65536)return null;try{return JSON.parse(i)}catch{return null}}function cg({storage:i=rg(),now:t=Date.now}={}){let e=[],n=0,s=!!i,r=new WeakMap,o=0;function a(l){if(s)try{let c=ig(i.getItem(eg));fa(c)&&(n=Math.max(n,c));let h=ig(i.getItem(tg));if(!Array.isArray(h))return;let u=new Set(e.map(f=>f.id));for(let f of h)!sg(f)||!fa(f.at,1)||f.at>l||typeof f.id!="string"||!/^[A-Za-z0-9_-]{1,64}$/.test(f.id)||u.has(f.id)||(u.add(f.id),e.push({id:f.id,at:f.at,score:f.score,wave:f.wave,kills:f.kills,seconds:f.seconds}),n=Math.max(n,f.score));e=ng(e,l)}catch{s=!1}}return a(t()),{get record(){return n},get persistent(){return s},finish(l){let c=og(l);if(!c)return null;let h=l.p&&typeof l.p=="object"?l.p:null;if(h&&r.has(h))return r.get(h);let u=t();a(u);let f=[u.toString(36),(++o).toString(36),Math.random().toString(36).slice(2,12)].join("-"),d=Object.freeze({id:f,at:u,...c});if(h&&r.set(h,d),n=Math.max(n,d.score),e=ng([...e,d],u),s)try{i.setItem(tg,JSON.stringify(e)),i.setItem(eg,JSON.stringify(n))}catch{s=!1}return d},list(l="all"){if(!ro.includes(l))return[];let c=t();return a(c),ag(e,l,c).map((h,u)=>({...h,rank:u+1}))}}}function Lc(i){if(typeof i!="string")return"";let t=i.normalize("NFC").trim().replace(/ +/g," ");return/^[\p{L}\p{N} _.'-]{1,20}$/u.test(t)?t:""}function lg({enabled:i=!1,project:t="",key:e="",storage:n=rg(),request:s}={}){let r=i===!0&&typeof t=="string"&&/^unbase_[a-zA-Z0-9_-]+$/.test(t)&&typeof e=="string"&&e.startsWith(t+".pk.")&&/^[a-zA-Z0-9_-]+$/.test(e.slice(t.length+4)),o="bell.unbase."+(r?t:"")+".";function a(x){try{return r&&n?.getItem(o+x)||""}catch{return""}}function l(x,g){try{n?.setItem(o+x,g)}catch{}}let c=a("device"),h=Lc(a("name"));function u(){if(!r)return!1;if(/^[a-zA-Z0-9_-]{8,64}$/.test(c))return!0;try{let x=globalThis.crypto.getRandomValues(new Uint8Array(16));return c=Array.from(x,g=>g.toString(16).padStart(2,"0")).join(""),l("device",c),!0}catch{return!1}}async function f(x,g){if(!r)return{error:"disabled"};let p=new AbortController,y=setTimeout(()=>p.abort(),6500);try{let _="https://api.unbase.dev/v1/projects/"+t+"/leaderboards/"+x,v={apikey:e};g&&(v["Content-Type"]="application/json");let E=await(s??globalThis.fetch)(_,{method:g?"POST":"GET",body:JSON.stringify(g),headers:v,signal:p.signal,redirect:"error",credentials:"omit",cache:"no-store",referrerPolicy:"no-referrer"}),A=await E.json();return E.ok&&A?A:{error:A?.error?.code||"network"}}catch{return{error:"network"}}finally{clearTimeout(y)}}function d(){let x=u()?f("runs/start",{device:c}):Promise.resolve({error:r?"identity":"disabled"}),g,p=!1;return{ticket:x,finish(y){if(!r||g)return!1;let _=og(y);return _?.score?(g=_,!0):!1},async submit(y){if(!r)return{error:"disabled"};let _=Lc(y);if(!_)return{error:"bad_name"};if(!g||p)return{error:"no_run"};p=!0;let{token:v,error:M}=await x;if(!v)return{error:M||"network"};let E=await f("runs/submit",{token:v,name:_,values:g});return E.accepted?(h=_,l("name",h)):["network","bad_name","rate_limited"].includes(E.error)&&(p=!1),E}}}async function m(x="all"){if(!ro.includes(x))return{error:"invalid_period"};if(!u())return{error:r?"identity":"disabled"};let g="boards/"+x+"/",p=await f(g+"top?limit=10&device="+c);if(!Array.isArray(p.rows))return{error:p.error||"network"};let y=p.rows.slice(0,10),_=y.find(M=>M?.me);if(_||y.length<10)return{rows:y,mine:_};if(!p.periodKey)return{rows:y,partial:!0};let v=await f(g+"around?span=1&device="+c+"&period="+encodeURIComponent(p.periodKey));return Array.isArray(v.rows)?{rows:y,mine:v.rows.find(M=>M?.me)}:{rows:y,partial:!0}}return{enabled:r,start:d,list:m,get name(){return h}}}var Ge=i=>document.getElementById(i),Dc=i=>i.toLocaleString(Bc()),Uc=i=>Number.isSafeInteger(i)&&i>0;function hg({project:i,key:t,enabled:e=location.origin==="https://asv3nd3r.github.io"&&/^\/mute-bell(?:\/|$)/.test(location.pathname)}={}){let n=lg({project:i,key:t,enabled:e});if(!n.enabled)return{start(){},finish(){},show(){},close(){}};Ge("leaderTitle").insertAdjacentHTML("afterend",`
    <div id="scoreScope" role="group">
      <button id="worldView" type="button"></button>
      <button id="deviceView" type="button"></button>
    </div>`),Ge("period").insertAdjacentHTML("afterend",`
    <div id="worldBoard">
      <div id="rankLine">
        <span id="rankStatus" role="status"></span>
        <button type="button" id="refreshBoard">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 11a9 9 0 1 0-2 7M21 4v7h-7"/>
          </svg>
        </button>
      </div>
      <div id="rankScroll">
        <table id="worldScores" hidden>
          <thead><tr><th scope="col">\u2116</th><th scope="col"></th><th scope="col"></th><th scope="col"></th><th scope="col"></th></tr></thead>
          <tbody></tbody>
        </table>
      </div>
    </div>`),Ge("best").insertAdjacentHTML("afterend",`
    <div id="postRun" hidden>
      <form id="scoreForm" novalidate autocomplete="off">
        <input type="text" id="nick" maxlength="20" autocomplete="off" spellcheck="false"
               autocapitalize="off" autocorrect="off" enterkeyhint="send" aria-describedby="postHint">
        <button id="sendScore" type="submit"></button>
      </form>
      <button id="receipt" type="button" hidden></button>
      <p id="postHint" role="status"></p>
    </div>`);let s=Ge("nick"),r=Ge("sendScore"),o=Ge("scoreForm"),a=Ge("receipt"),l=Ge("worldScores"),c=Ge("rankStatus"),h=Ge("refreshBoard"),u,f,d="",m="all",x=!1,g=!0,p=0;function y(){let U={public:Vt("\u041D\u0438\u043A \u0438 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0443\u0432\u0438\u0434\u044F\u0442 \u0434\u0440\u0443\u0433\u0438\u0435 \u0438\u0433\u0440\u043E\u043A\u0438.","Your name and score will be public."),empty:Vt("\u0414\u043B\u044F \u043C\u0438\u0440\u043E\u0432\u043E\u0433\u043E \u0440\u0435\u0439\u0442\u0438\u043D\u0433\u0430 \u043D\u0443\u0436\u043D\u043E \u043D\u0430\u0431\u0440\u0430\u0442\u044C 25 \u043E\u0447\u043A\u043E\u0432.","Score 25 points to join the global leaderboard."),offline:Vt("\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438 \u0441 \u0440\u0435\u0439\u0442\u0438\u043D\u0433\u043E\u043C. \u0417\u0430\u0431\u0435\u0433 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E.","Leaderboard unavailable. Your score was saved locally."),invalid:Vt("\u041E\u0442 1 \u0434\u043E 20 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432. \u0411\u0443\u043A\u0432\u044B, \u0446\u0438\u0444\u0440\u044B, \u043F\u0440\u043E\u0431\u0435\u043B \u0438 _ . - '","Use 1\u201320 letters, digits, spaces or _ . - '"),sending:Vt("\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u043C \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u2026","Posting score\u2026"),network:Vt("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0443. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443.","Could not confirm your score. Please try again."),rate_limited:Vt("\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u043D\u043E\u0433\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0447\u0443\u0442\u044C \u043F\u043E\u0437\u0436\u0435.","Too many requests. Try again shortly."),run_used:Vt("\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0443\u0436\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0440\u0435\u0439\u0442\u0438\u043D\u0433.","Score already posted. Check the leaderboard."),run_expired:Vt("\u0412\u0440\u0435\u043C\u044F \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438 \u0438\u0441\u0442\u0435\u043A\u043B\u043E. \u0417\u0430\u0431\u0435\u0433 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E.","Submission window closed. Your score was saved locally."),rejected:Vt("\u0420\u0435\u0439\u0442\u0438\u043D\u0433 \u043D\u0435 \u043F\u0440\u0438\u043D\u044F\u043B \u044D\u0442\u043E\u0442 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442. \u0417\u0430\u0431\u0435\u0433 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E.","Score not accepted. Your run was saved locally."),accepted:Vt("\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D","Score posted")};Ge("postHint").textContent=U[d]||"",a.textContent=Uc(f)?Vt("\u041C\u0435\u0441\u0442\u043E \u0437\u0430 \u0432\u0441\u0451 \u0432\u0440\u0435\u043C\u044F","All-time rank")+"  \xB7  #"+Dc(f):Vt("\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0440\u0435\u0439\u0442\u0438\u043D\u0433","View leaderboard")}function _(U){d=U,o.hidden=!["public","invalid","sending","network","rate_limited"].includes(U),a.hidden=U!=="accepted",r.disabled=s.disabled=U==="sending",s.setAttribute("aria-invalid",String(U==="invalid")),y()}function v(){u=n.start(),Ge("postRun").hidden=!0,f=void 0}function M(U){let P=u;if(!(!P||!U.ended)){if(U.score<25){Ge("postRun").hidden=!1,_("empty");return}P.finish(U)&&(Ge("postRun").hidden=!1,s.value=n.name,_("public"),P.ticket.then(({token:L})=>{u===P&&!L&&_("offline")}))}}o.onkeydown=U=>{U.stopPropagation(),U.key==="Escape"&&!U.isComposing&&U.target.blur()},s.oninput=()=>_("public"),o.onsubmit=async U=>{U.preventDefault();let P=u;if(!P||Ge("over").hidden||o.hidden||r.disabled)return;let L=Lc(s.value);if(!L){_("invalid"),s.focus();return}_("sending");let O=await P.submit(L);if(!(P!==u||d==="offline")){if(O.accepted){f=O.rank?.all,_("accepted"),g=!0,x&&C();return}O.error==="bad_name"?(_("invalid"),Ge("over").hidden||s.focus()):_(["network","rate_limited","run_used","run_expired"].includes(O.error)?O.error:"rejected")}},a.onclick=()=>{g=!0,m!=="all"&&Ge("period").querySelector('[data-range="all"]').click(),Ge("over").querySelector('[data-panel="leaders"]').click()};function E(U,P=!1){let L=U?.values;if(!Uc(U?.rank)||!Uc(L?.score))return;let O=l.tBodies[0].insertRow();U.me&&O.classList.add("mine"),P&&O.classList.add("outside");let H=tt=>{O.insertCell().textContent=tt};H(Dc(U.rank));let q=O.insertCell(),k=document.createElement("bdi");if(k.textContent=Lc(U.name)||Vt("\u0418\u0433\u0440\u043E\u043A","Player"),k.title=k.textContent,q.append(k),U.me){let tt=document.createElement("small");tt.textContent=Vt("\u0412\u044B","You"),q.append(tt)}H(Uc(L.wave)?eo(L.wave):"\u2014"),H(Number.isSafeInteger(L.kills)?Dc(L.kills):"\u2014"),H(Dc(L.score))}async function A(){let U=++p;c.textContent=Vt("\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B\u2026","Loading scores\u2026"),l.hidden=!0,h.disabled=!0,l.setAttribute("aria-busy","true");let{rows:P,mine:L,partial:O,error:H}=await n.list(m);if(!(!x||!g||U!==p)){if(l.removeAttribute("aria-busy"),h.disabled=!1,H){c.textContent=Vt("\u0420\u0435\u0439\u0442\u0438\u043D\u0433 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u044C.","Leaderboard unavailable. Try refreshing.");return}l.tBodies[0].replaceChildren();for(let q of P)E(q);L&&!P.includes(L)&&E(L,!0),l.hidden=l.tBodies[0].rows.length===0,Ge("rankScroll").scrollTop=0,c.textContent=O?Vt("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0432\u0430\u0448\u0435 \u043C\u0435\u0441\u0442\u043E.","Could not load your rank."):Uc(L?.rank)?Vt("\u0412\u0430\u0448\u0435 \u043C\u0435\u0441\u0442\u043E","Your rank")+"  \xB7  #"+Dc(L.rank):l.hidden?Vt("\u041F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u0432","No scores yet"):Vt("\u041B\u0443\u0447\u0448\u0438\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0438\u0433\u0440\u043E\u043A\u0430","Best score per player"),m!=="all"&&(c.textContent+="  \xB7  UTC")}}function C(){Ge("worldView").setAttribute("aria-pressed",String(g)),Ge("deviceView").setAttribute("aria-pressed",String(!g)),Ge("place").hidden=Ge("results").hidden=g,Ge("worldBoard").hidden=!g,g&&x?A():p++}function w(U){Ge("leaders").hidden||(x||(Ge("leaders").scrollTop=0),x=!0,m=ro.includes(U)?U:"all",C())}function S(){x=!1,p++}Ge("worldView").onclick=()=>{g||(g=!0,C())},Ge("deviceView").onclick=()=>{g&&(g=!1,C())},h.onclick=A;function N(){let U=["\u2116",Vt("\u0418\u0433\u0440\u043E\u043A","Player"),Vt("\u0412\u043E\u043B\u043D\u0430","Wave"),Vt("\u0423\u0431\u0438\u0442\u043E","Kills"),Vt("\u041E\u0447\u043A\u0438","Score")];Array.from(l.tHead.rows[0].cells).forEach((P,L)=>{P.textContent=U[L]}),Ge("scoreScope").setAttribute("aria-label",Vt("\u0422\u0430\u0431\u043B\u0438\u0446\u0430 \u0440\u0435\u043A\u043E\u0440\u0434\u043E\u0432","Leaderboard")),Ge("worldView").textContent=Vt("\u041C\u0438\u0440\u043E\u0432\u044B\u0435","Global"),Ge("deviceView").textContent=Vt("\u041B\u0438\u0447\u043D\u044B\u0435","Personal"),h.title=Vt("\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0440\u0435\u0439\u0442\u0438\u043D\u0433","Refresh leaderboard"),h.setAttribute("aria-label",h.title),s.placeholder=Vt("\u0412\u0430\u0448 \u043D\u0438\u043A","Nickname"),s.setAttribute("aria-label",s.placeholder),r.textContent=Vt("\u0412 \u0440\u0435\u0439\u0442\u0438\u043D\u0433","Post score"),y(),x&&C()}return Vc(N),N(),{start:v,finish:M,show:w,close:S}}var Uf="unbase_ce6f3gj45dip",ug=Uf+".pk.HKqwtc4D1McyrWnt-RJlMJvFG_64-ePa5ybFdhB_ujU";var Mu=(i,t,e)=>Math.max(t,Math.min(i,e)),qs=i=>Mu(i,0,1),Ss=()=>Math.random()*2-1;async function fg(i){let t=globalThis.BELL_AUDIO?.[i]||i;if(t.startsWith("data:")){let n=t.indexOf(",");if(t.slice(0,n).endsWith(";base64")){let s=t.slice(n+1);if(Uint8Array.fromBase64)return Uint8Array.fromBase64(s).buffer;let r=atob(s),o=new Uint8Array(r.length);for(let a=0;a<r.length;a++)o[a]=r.charCodeAt(a);return o.buffer}}let e=await fetch(t,i.endsWith(".json")?{cache:"no-store"}:void 0);if(!e.ok)throw Error("Audio unavailable");return e.arrayBuffer()}var Ob=()=>new Promise(i=>setTimeout(i,0)),zb=["drip","blastA","step","ambience","voices","abyss","bell","chain","vault","whisper"],dg={shoot:[["blastA",.017,.96],["blastB",.001,.82],["blastC",.021,1.04]],refill:[["dash",.066,.176,.763]],grain:[["latchB",.194,.69,.752],["latchB",.217,.64,.68]],wood:[["stone",.032,.54,.758]],tick:[["latchA",.157,.29,.93],["latchA",.295,.34,.957]],rebound:[["gather",.457,.96,1.104]],hit:[["impactA",.198,.59],["impactB",.085,.72],["hit",.002,.51]],fracture:[["fracture",.001,.32]],miss:[["stone",.021,.63]],attack:[["attack",0,.61]],crawler:[["crawler",.003,.39]],warden:[["warden",.093,.39]],die:[["deathA",.001,.26],["deathB",.053,.43],["die",.014,.22]],hurt:[["hurt",.085,1.11]],break:[["fissure",.215,1.02]],rubble:[["rubble",.121,1.48]],warning:[["warning",0,.74]],crash:[["crash",.016,.76]],whisper:[["whisper",.49,8.9]],shriek:[["shriek",.162,.49]],bones:[["bones",.08,.54]],stagger:[["stagger",.081,.47]],pulse:[["pulse",.004,.29]],drag:[["drag",.29,1.24]],growl:[["growl",.035,2.54]],firstRoar:[["inferno",.105,.69]],titan:[["bellow",.132,.68]],screech:[["screech",.019,.41]],howl:[["howling",.094,.34]],rumble:[["tollSub",.219,1.08]],flinch:[["gasp",.118,1.17]],chain:[["chain",.209,1.76]],breath:[["breath",.057,1.26]],rush:[["rush",.001,.27]],mask:[["mask",.016,.33]],spawn:[["rise",.362,.83]],water:[["waterA",.03,.48],["waterB",0,1.35]],step:[["bootA",.012,.38],["bootB",0,.78],["step",.084,.43]],scuff:[["drag",1.085,1.8,.735],["drag",1.748,1.02,.615],["drag",1.132,1.74,.665]],sole:[["bootB",.066,3.55,.815],["step",.226,2.13,.765]],skim:[["waterA",.391,.26,.885],["waterB",.146,.81,.862]],dash:[["dash",.094,.59]],empty:[["empty",.019,.45]],pickup:[["gather",.45,1.69]],exhale:[["exhale",.053,.59]],drip:[["drip",.085,.97]],bell:[["bell",.036,1.03]]},Ff={refill:.37,bell:.35,die:.17,step:.125,scuff:.3,attack:.14,spawn:.34,breath:1.4,rush:.55,chain:.37,mask:.21,water:.18,drip:.38,hurt:.27,break:.19,warning:.11,crash:.115,whisper:11,drag:8,shriek:14,growl:8,flinch:2.35},Bb={refill:.14,shoot:.46,hit:.23,miss:.57,bell:.53,mask:.42,chain:.56,step:.16,scuff:.093,water:.28,breath:.17,exhale:.08,hurt:.09,drip:.26,spawn:.52,break:.42,warning:.29,crash:.56,whisper:.16,shriek:.92,pulse:0,growl:.37,drag:.53,flinch:.045};function cn(i,t,e=1){let n=i.createGain();return n.gain.value=e,n.connect(t),n}function Le(i,t,e,n){i.cancelScheduledValues(n),i.setTargetAtTime(t,n,e)}function Vb(i){let t=i.sampleRate,e=i.createBuffer(2,Math.ceil(t*2.16),t),n=Math.floor(.027*t),s=Math.exp(-3.18/t);for(let r=0;r<2;r++){let o=e.getChannelData(r),a=0,l=Math.exp(-3.18*n/t);for(let c=n;c<o.length;c++,l*=s){let h=c/t;a+=.48/(1+h*1.8)*(Ss()-a),o[c]=a*l*qs((h-.027)*22)}[.029,.043,.065,.084,.113,.172].forEach((c,h)=>{o[Math.round((c+Ss()*.004)*t)]=(h%2?-1:1)*4.6/(h+1)})}return e}function Hb(i){let t=Math.floor(Math.min(i.length/8,i.sampleRate*.8)),e=i.length-t;for(let n=0;n<i.numberOfChannels;n++){let s=i.getChannelData(n);for(let r=0;r<t;r++){let o=r/t*Math.PI*.5;s[e+r]=s[e+r]*Math.cos(o)+s[r]*Math.sin(o)}}return t/i.sampleRate}function Gb(i,t){let e=i.createWaveShaper();return e.curve=Float32Array.from({length:4097},(n,s)=>{let r=(s-2048)/2048;return Math.abs(r)<.65?r:Math.sign(r)*(.65+.25*Math.tanh((Math.abs(r)-.65)/.25))}),e.connect(cn(i,t,.87)),e}function Wb(i,t,e,n){let s=new Set,r=cn(i,e,0),o=cn(i,r,n),a=i.createBiquadFilter();a.type="lowpass",a.frequency.value=1750,a.Q.value=-5,a.connect(o);let l=i.currentTime+.025;Le(r.gain,1,.34,l);let c=(m,x,g)=>{let p=i.createBufferSource();p.buffer=t[m],p.playbackRate.value=x;let y=i.createStereoPanner();y.pan.value=g;let _=cn(i,y,0);return y.connect(m==="ambience"?o:a),p.connect(_),s.add(p),p.onended=()=>s.delete(p),[p,_.gain]};for(let[m,x,g]of[["ambience",.92,1.07],["vault",.79,.047]]){if(!t[m])continue;let[p,y]=c(m,x,0);p.loopStart=Math.floor(Math.min(p.buffer.length/8,i.sampleRate*.8))/i.sampleRate,p.loopEnd=p.buffer.duration,p.loop=!0,y.value=g,p.start(l,p.loopStart)}let h=l,u=!1;function f(){if(i.currentTime+2<h)return;h=Math.max(h,i.currentTime+.01);let m=(x,g,p,y,_,v="voices")=>{let M=t[v];if(!M)return;let E=2**(g/12),[A,C]=c(v,E,_),w=v==="voices",S=w?.34:.075,N=h+x*1.2,U=Math.min(p*1.2,(M.duration-S)/E);C.setValueAtTime(0,N),C.linearRampToValueAtTime(y,N+(w?.72:.061)),C.setValueAtTime(y,N+U*.62),C.linearRampToValueAtTime(0,N+U),A.start(N,S,U*E)};m(.12,0,5,.17,-.32,"bell"),m(.3,-4,4,.115,.16,"tollSub"),m(.1,-12,8,.135,.17),m(.6,0,4.2,.27,-.16),m(4,1,2.5,.205,.14),m(6,-2,2.9,.225,-.12),m(8,0,5.4,.27,.09),m(8.3,-5,5,.105,-.26),m(14,-5,6,.122,.36,"bell"),m(16,-5,5,.23,.15),m(19.5,-2,3.5,.21,-.19),m(22,u?3:1,3,.205,.14),m(24,-12,6,.15,-.12),m(24.2,0,5,.255,.06),u&&m(26,0,4.7,.104,-.29,"bell"),u=!u,h+=32*1.2}f();let d=setInterval(f,1e3);return{level:o,stop(){clearInterval(d),Le(r.gain,0,.022,i.currentTime);for(let m of s)m.stop(i.currentTime+.132)}}}var wu=class{constructor(){this.volume=.78,this.music=0,this.musicVolume=.88,this.paused=!1,this.samples={},this.context=null,this.active=new Set,this.gesture=new Set,this.spatial=new Map,this.roars=new Set,this.manifest=fg("./audio/eleven.json").then(t=>JSON.parse(new TextDecoder().decode(t))).catch(()=>({})),this.reset()}reset(){this.menuSession&&this.menu(!1),this.wave=1,this.phase="",this.music=0,this.last={},this.variant={},this.nextPulse=0,this.nextScare=0,this.lastScare=null,this.criticalHealth=!1,this.blockUntil=0,this.roarAfter=0,this.subAfter=0,this.nextMonk="howl",this.sceneTime=0,this.cues=new Set,this.controlTick=0,this.queuedWave=1;let t=this.context;if(t){this._stopScore(),this._stopIntro();for(let e of this.active)e.stop();this.active.clear(),this.gesture.clear(),this.spatial.clear(),this.roars.clear(),Le(this.score.gain,0,.01,t.currentTime),Le(this.air.gain,.48,.035,t.currentTime),Le(this.vault.gain,.08,.024,t.currentTime),Le(this.duck.gain,1,.017,t.currentTime),Le(this.spaceForDanger.gain,1,.01,t.currentTime),Le(this.flinchBed.gain,1,.01,t.currentTime),Le(this.hearing.frequency,19e3,.008,t.currentTime),Le(this.impact.gain,1,.008,t.currentTime)}}async start(){let t=window.AudioContext||window.webkitAudioContext;if(t){if(this.paused=!1,clearTimeout(this.suspendTimer),this.context)await this.context.resume(),Le(this.output.gain,this.volume,.018,this.context.currentTime);else{let e=this.context=new t({latencyHint:"interactive"}),n=e.resume();this._setup(e),this.ready=this._load(e),await n}return this.ready}}_setup(t){this.output=cn(t,t.destination,this.volume);let e=t.createDynamicsCompressor();e.threshold.value=-8,e.knee.value=6,e.ratio.value=8,e.attack.value=.002,e.release.value=.135,e.connect(Gb(t,this.output)),this.mix=e,this.hearing=t.createBiquadFilter(),this.hearing.type="lowpass",this.hearing.Q.value=-4.5,this.hearing.frequency.value=19e3,this.hearing.connect(e),this.impact=cn(t,this.hearing),this.flinchBed=cn(t,this.impact),this.spaceForDanger=cn(t,this.flinchBed),this.score=cn(t,this.spaceForDanger,this.music),this.intro=cn(t,this.flinchBed,this.musicVolume),this.air=cn(t,this.flinchBed,.42),this.duck=cn(t,this.score),this.fx=t.createGain(),this.world=cn(t,this.fx),this.verb=t.createConvolver(),this.verb.connect(cn(t,this.impact,.64)),this.send=cn(t,this.verb),this.vault=cn(t,this.flinchBed,0);let n=t.createBiquadFilter();n.type="highpass",n.frequency.value=31,n.Q.value=.64;let s=t.createBiquadFilter();s.type="highshelf",s.frequency.value=5250,s.gain.value=-1.65,this.fx.connect(n).connect(s).connect(this.impact)}async _load(t){let e=await this.manifest,n=c=>{this.song=c,this._prepareLoop(c),this.music>0&&this._startScore(this.queuedWave||this.wave)},s=async c=>{try{let h=await t.decodeAudioData(await fg(e[c]));if(this.samples[c]=h,c==="abyss"&&n(h),c==="ambience"||c==="vault"){let u=t.createBufferSource();u.loopStart=Hb(h),u.buffer=h,u.loopEnd=h.duration,u.loop=!0,u.connect(c==="ambience"?this.air:this.vault),u.start(0,u.loopStart)}}catch{}},r=new Set([...zb,...Object.keys(e)]),o=r.delete("music"),a=[],l=performance.now()+2;for(let c of r)e[c]&&(a.push(s(c)),(performance.now()>=l||c==="abyss")&&(await Ob(),l=performance.now()+2));this.verb.buffer=Vb(t),await Promise.all(a),!this.song&&o&&await s("music"),!this.song&&this.samples.music&&n(this.samples.music)}_prepareLoop(t){if(this.grid=Math.abs(t.duration-57.624)<.004,!this.grid)return;let e=Math.floor(.003*t.sampleRate);for(let n=0;n<t.numberOfChannels;n++){let s=t.getChannelData(n),r=Math.floor(.02*t.sampleRate),o=Math.floor(57.62*t.sampleRate)-1;for(let a=0;a<e;a++)s[r+a]*=a/e,s[o-a]*=a/e}}_startScore(t){if(this.queuedWave=t,this.player||!this.song)return;let e=this.context,n=e.currentTime+.004;this._stopIntro(),this.tracks=[];let s=this.song===this.samples.abyss,r=e.createBiquadFilter();r.type="lowshelf",r.frequency.value=107,r.gain.value=s?1.65:0,r.connect(this.duck),this.battle=cn(e,r,s?1.31:1);let o=(u,f,d,m=0,x=u.duration)=>{let g=e.createBufferSource();g.buffer=u,g.loop=!0,g.loopStart=m,g.loopEnd=x;let p=cn(e,this.battle,f);return g.connect(p),g.start(n,m+d),this.tracks.push(g),{source:g,volume:p}},a=s?[0,8,16,4,12,20,2,10,18]:[0,8,18,4,22,28,12,2,30],l=a[(t-1)%a.length]||0,c=s?2.4:1.6,h=this.grid?o(this.song,.415,l*c,.02,57.62):o(this.song,.39,0);this.player=h.source,this.riff=h.volume,this.battleStart=n}_stopScore(){if(!this.player)return;let t=this.context.currentTime,e=this.battle;Le(e.gain,0,.007,t);for(let n of this.tracks)n.stop(t+.043);this.player=this.battle=this.riff=null,this.tracks=[]}_stopIntro(){if(!this.introSource)return;let t=this.context.currentTime;Le(this.introGain.gain,0,.011,t),this.introSource.stop(t+.064),this.introSource=this.introGain=null}async menu(t){let e=this.menuSession;if(!t){if(!e)return;this.menuSession=null,document.removeEventListener("visibilitychange",e.visibility),e.score?.stop(),this.context&&Le(this.impact.gain,1,.022,this.context.currentTime);return}if(e||typeof document>"u"||document.hidden||this.context?.startRendering||!this.context&&navigator.userActivation?.isActive===!1)return;this.paused&&this.context&&this.reset(),this.setMusic(0),this._stopIntro();let n=this.menuSession={visibility:()=>this.pause(document.hidden)};document.addEventListener("visibilitychange",n.visibility);try{let s=this.start(),r=this.context;if(!r||r.startRendering)return this.menu(!1);Le(this.impact.gain,0,.018,r.currentTime),await s,this.menuSession===n&&(n.score=Wb(r,this.samples,this.mix,this.musicVolume))}catch{this.menuSession===n&&this.menu(!1)}}setVolume(t){this.volume=qs(t),this.context&&!this.paused&&Le(this.output.gain,this.volume,.018,this.context.currentTime)}setMusicVolume(t){this.musicVolume=qs(t),this.context&&Le(this.intro.gain,this.musicVolume,.024,this.context.currentTime);let e=this.menuSession?.score;e&&Le(e.level.gain,this.musicVolume,.024,this.context.currentTime)}setMusic(t){t>0&&this.menuSession&&this.menu(!1);let e=this.music;this.music=qs(t);let n=this.context;if(!n||e===this.music)return;this.music>0?this._startScore(this.phase==="rest"?this.wave+1:this.wave):this._stopScore();let s=n.currentTime;Le(this.score.gain,this.music,e===0||this.music===0?.003:.026,s)}_fear(t,e,n,s,r){let o=t.currentTime;if(this.criticalHealth=e>0&&n!=="dead"&&e<=(this.criticalHealth?42:35),this.criticalHealth&&o>=this.nextPulse){let u=qs((36-e)/32);this.play("pulse",0,(.52+.64*u)*(n==="rest"?.68:1)),this.nextPulse=o+1.09-.37*u}if(n!=="fight"||r<2||o<this.nextScare||o<this.blockUntil)return;let l=(this.criticalHealth?["growl","drag"]:["drag","shriek","growl","whisper"]).filter(u=>this.samples[u]&&this.lastScare!==u&&o-(this.last[u]??-30)>Ff[u]);if(!l.length)return;let c=l[Math.floor(Math.random()*l.length)];this.lastScare=c;let h=(Ss()>0?1:-1)*(.68+Ss()*.2);this.play(c,h,c==="shriek"?.81:.91,c!=="shriek"),this.nextScare=o+10.5+2.1*Ss()-Math.min(s,6)*.4}direct(t,e,n,s,r,o,a=100){let l=this.context;if(!l||this.paused)return;if((t!==this.phase||e!==this.wave)&&(this.phase=t,this.wave=e,this.sceneTime=0,this.cues.clear(),this.controlTick=0,this.waveSize=Math.max(1,n||1),t==="fight"&&(this.nextScare=l.currentTime+4.3+Ss()),t!=="quiet"&&this._stopIntro(),t!=="fight"&&this.music>0&&this.setMusic(0),t==="rest"||t==="dead")){delete this.last.breath;let m=l.currentTime;this.world.gain.setTargetAtTime(.05,m+.23,.113),this.world=cn(l,this.fx)}let h=l.currentTime,u=this.sceneTime=t==="quiet"&&Number.isFinite(s)?s:this.sceneTime+Math.min(o||0,.1),f=(m,x,g)=>{u>=x&&!this.cues.has(m)&&(this.cues.add(m),g())},d=u>=this.controlTick;if(d&&(this.controlTick=u+.05),this._fear(l,a,t,e,n),t==="quiet"){let m=qs(r),x=m>=.9;if(f("first",.17,()=>this.play("drip",-.28,.8)),f("whisper",1.18,()=>this.play("whisper",-.88,.56,!0)),f("creep",2.93,()=>this.play("step",-.67,.52,!0)),f("answer",5.17,()=>this.play("chain",.76,.27,!0)),this.samples.voices&&u>=.49&&!x&&!this.introSource){let g=this.introSource=l.createBufferSource();g.buffer=this.samples.voices,this.introGain=cn(l,this.intro,0),g.connect(this.introGain),g.start(0,Math.min(u-.49,5.8))}if(d){let g=qs((m-.043)/.85),p=u<3.11?1:u<3.58?.31:u<4.95?.65:1;this.introGain&&Le(this.introGain.gain,x?0:(.062+.31*g*g)*p,x?.017:.1,h),Le(this.air.gain,x?.16:(.68+1.42*g)*p,x?.019:.17,h),Le(this.vault.gain,x?0:(.079+.087*g)*p,x?.022:.16,h)}}else if(t==="fight"){if(d&&(Le(this.air.gain,.54,.18,h),Le(this.vault.gain,.042,.15,h),this.riff)){let m=qs(1-n/this.waveSize),x=qs((e-1)/6);Le(this.riff.gain,.385+.047*m+.045*x,.17,h)}}else{let m=t==="dead";d&&(Le(this.air.gain,u<.4?.1:m?.55:1.5,.055,h),Le(this.vault.gain,u<.98?0:m?.11:.064,.135,h)),f("breath",.52,()=>this.play("exhale",-.07,.82)),f("drop",.98,()=>this.play("drip",.39,.97)),f("far",1.96,()=>this.play("water",-.71,.52)),m||(f("scrape",2.43,()=>{let x=["drag","whisper","shriek","growl"],g=x.map((p,y)=>x[(y+e-1)%x.length]).find(p=>p!==this.lastScare&&h-(this.last[p]??-30)>Ff[p]);g&&(this.lastScare=g,this.play(g,e%2?-.83:.83,g==="shriek"?.41:.67,!0))}),f("feet",4.24,()=>this.play("step",.73,.52,!0)),f("breathe",5.26,()=>this.play("breath",.26,.49,!0)))}}orient(t){if(!this.spatial.size)return;let e=this.context.currentTime,n=Math.cos(t.yaw),s=Math.sin(t.yaw);for(let[r,o]of this.spatial){let a=o.x-t.x,l=o.z-t.z,c=(o.height??1.7)*(o.type?.74:1)-1.67-t.y,h=1.55/Math.max(.4,Math.hypot(a,l,c));r.positionX.setTargetAtTime((n*a-s*l)*h,e,.012),r.positionZ.setTargetAtTime((s*a+n*l)*h,e,.012),r.positionY.setTargetAtTime(c*h,e,.012)}}refill(){this.play("refill",.48,.68+this.music*.36)}play(t,e=0,n=1,s=!1,r=null){let o=this.context;if(!o||this.paused||this.volume<=0||n<=0||t==="win")return;let a=o.currentTime,l=t==="crit";if(t==="flinch"){if(this.phase==="quiet"&&this.sceneTime>5.62||a-(this.last.hurt??-2)<.44)return;s=!1,e*=.14}if(l&&(t="hit"),!dg[t]||a-(this.last[t]??-10)<(Ff[t]??.056))return;let c=a-(this.last[t]??-10);this.last[t]=a;let h=r?.ambush&&this.phase==="quiet",u=r?.lead&&!r?.interrupted&&this.phase==="quiet";t==="break"&&r&&(r={x:r.x,z:r.z,height:.09},c<.88&&(n*=.68)),(t==="warning"||t==="crash")&&(this.blockUntil=a+(t==="warning"?2.4:.94),r&&(r={x:r.x,z:r.z,height:t==="warning"?6:.2}));let f=r?.type,d=t==="attack"&&f==="warden"?"warden":t==="attack"&&f==="crawler"?"crawler":t,m=Mu(e,-1,1),x;r&&o.createPanner?(x=o.createPanner(),x.panningModel="HRTF",x.refDistance=1.7,x.positionX.value=m*1.55,x.positionZ.value=(s?1:-1)*1.55*Math.sqrt(1-m**2),t==="warning"&&(x.positionY.value=1.4),(t==="crash"||t==="break")&&(x.positionY.value=-.59),this.spatial.set(x,r)):s&&o.createPanner?(x=o.createPanner(),x.panningModel="HRTF",x.refDistance=1.7,x.positionX.setValueAtTime(m*1.4,a),x.positionY.value=-.12,x.positionZ.value=1.2,t==="whisper"?(x.positionX.linearRampToValueAtTime(m*.25,a+1.51),x.positionX.linearRampToValueAtTime(-m*1.08,a+2.91)):x.positionX.linearRampToValueAtTime(m*.42,a+1.3)):(x=o.createStereoPanner(),x.pan.value=m);let g=t==="hurt"||t==="pulse"||t==="exhale"||t==="flinch",p=t==="refill",y=cn(o,g?this.mix:p?this.fx:this.world,Mu(n,0,2));x.connect(y);let _=Bb[t]??.35;_>0&&y.connect(cn(o,this.send,h?.07:_));let v=0,M=()=>{this.spatial.delete(x),x.disconnect(),y.disconnect()},E=(C,w=0,S=1,N=1/0,U=!1)=>{let P=dg[C],L=Math.floor(Math.random()*P.length);P.length>1&&this.variant[C]===L&&(L=(L+1)%P.length),this.variant[C]=L;let[O,H,q,k=1]=P[L];if(!this.samples[O]){let kt=P.find(([Mt])=>this.samples[Mt]);if(!kt)return;[O,H,q,k=1]=kt}let tt=o.createBufferSource();tt.buffer=this.samples[O];let ht=C==="warden"?.93:C==="shoot"?.963:C==="break"&&!u?.96+Ss()*.1:C==="rubble"?1+Ss()*.12:k,ut=tt.playbackRate.value=ht+(C==="bell"?0:Ss()*.027),St=Math.min(tt.buffer.duration-H,N*ut);if(St<=.001)return;let Tt=a+w,Xt=Tt+St/ut,pt=U?cn(o,x,a<this.blockUntil?.39:1):null;pt&&(this.roars.add(pt),a<this.blockUntil&&pt.gain.setTargetAtTime(1,this.blockUntil,.17));let J=cn(o,pt||x,0),ct=q*S;tt.connect(J),J.gain.setValueAtTime(0,Tt),J.gain.linearRampToValueAtTime(ct,Tt+.0016);let Ct=p?Math.min(.069,(Xt-Tt)*.39):Number.isFinite(N)?.135:.035;J.gain.setValueAtTime(ct,Math.max(Tt+.002,Xt-Ct)),J.gain.linearRampToValueAtTime(0,Xt),v++,this.active.add(tt),p&&this.gesture.add(tt),tt.onended=()=>{this.active.delete(tt),p&&this.gesture.delete(tt),pt&&(this.roars.delete(pt),pt.disconnect()),--v===0&&M()},tt.start(Tt,H,St)},A=h&&(t==="spawn"||t==="break")?.69:t==="breath"&&this.phase==="quiet"?.96:1/0;if(p){x.pan.setValueAtTime(m,a),x.pan.linearRampToValueAtTime(.25,a+.272),x.pan.linearRampToValueAtTime(.11,a+.357),E("refill",.079,1,.248),E("grain",.127,1,.208);let C=c<.61?.85:1;E("wood",.343,C,.096),E("tick",.348,C,.081),E("rebound",.382,1,.078)}else if(t==="scuff"){let C=Mu(n,0,2)*(.7+.6*this.music),w=.401+.021*Ss();y.gain.setValueAtTime(0,a),y.gain.linearRampToValueAtTime(C,a+.044),y.gain.linearRampToValueAtTime(C*.83,a+.168),y.gain.linearRampToValueAtTime(0,a+w),x.pan&&(x.pan.setValueAtTime(m,a),x.pan.linearRampToValueAtTime(m*.62,a+w)),E("scuff",0,1,w),E("sole",.01,1,w-.01),E("skim",.061,1,w-.061)}else E(d,0,1,A);if(t==="flinch"&&this.samples.gasp){let C=this.flinchBed.gain;if(Le(C,.85,.019,a),C.setTargetAtTime(1,a+.31,.124),a>=this.blockUntil)for(let w of this.roars)Le(w.gain,.73,.022,a),w.gain.setTargetAtTime(1,a+.29,.12)}if(t==="spawn"&&!h&&(u||a>=this.roarAfter)){if(u)E("firstRoar",.295,1,1.88,!0),E("rumble",.37,.52,1.69,!0);else{let C=f==="warden",w=f==="crawler",S=C?"titan":w?"screech":this.nextMonk;!C&&!w&&(this.nextMonk=S==="howl"?"firstRoar":"howl");let N=Math.min(1.6,1/Math.sqrt(Math.max(.15,n)));E(S,C?.265:w?.125:.19,N*(S==="firstRoar"?.54:1),C?2.37:1.58,!0),C&&this.phase==="fight"&&a>=this.subAfter&&a>=this.blockUntil&&(E("rumble",.35,.75*N,2.9,!0),this.subAfter=a+6.4)}this.roarAfter=a+(f==="crawler"?1.04:1.31)}if(t==="bell"&&(E("rumble",.105,.99,3.99,!0),this.subAfter=a+5.2),t==="break"){let C=u?.24:.085;E("rubble",C,u?1.07:.92,A-C)}if(t==="hurt"){E("bones",.018,.97,.46),E("stagger",.058,c<.79?.54:.92,.86),this.blockUntil=Math.max(this.blockUntil,a+.93);let C=this.hearing.frequency,w=this.impact.gain;Le(C,c<.8?2400:1020,.009,a),C.setTargetAtTime(19e3,a+.12,.143),Le(w,.73,.013,a),w.setTargetAtTime(1,a+.16,.1)}if(t==="warning"||t==="crash"){let C=this.spaceForDanger.gain;Le(C,t==="warning"?.68:.78,.013,a),C.setTargetAtTime(1,a+(t==="warning"?.39:.15),.11);for(let w of this.roars)Le(w.gain,.31,.012,a),w.gain.setTargetAtTime(1,a+(t==="warning"?.88:.37),.17)}if(t==="step"&&E("water",.02,.32,.49),l&&E("fracture",.014,.86),v||M(),t==="shoot"||t==="hurt"){let C=this.duck.gain;C.cancelScheduledValues(a),C.setTargetAtTime(t==="hurt"?.61:.74,a,.006),C.setTargetAtTime(1,a+.074,.083)}}pause(t){this.paused=!!t,clearTimeout(this.suspendTimer);let e=this.context;if(e){if(Le(this.output.gain,t?0:this.volume,.014,e.currentTime),!t){e.state!=="running"&&e.resume().catch(()=>{});return}for(let n of this.gesture)n.stop(e.currentTime+.068);this.suspendTimer=setTimeout(()=>{this.paused&&e.state==="running"&&e.suspend().catch(()=>{})},95)}}};var ae=i=>document.getElementById(i),Zi=ae("view"),Zs=document.body,Pu=matchMedia("(pointer:coarse)").matches,$e={volume:75,music:88,quality:Pu?"low":"auto",shaking:!0,blur:!0,sense:85,muted:!1},Xb=(i,t)=>{try{return JSON.parse(localStorage.getItem("bell."+i))??t}catch{return t}},vg=(i,t)=>{try{localStorage.setItem("bell."+i,JSON.stringify(t))}catch{}};Object.assign($e,Xb("settings",{}));var ma=cg(),Lu=hg({project:Uf,key:ug}),wr=ma.record,yg,oo="all",Se=new wu,_g=Xf(Zi,Se,Sg),qb={ru:new Intl.NumberFormat("ru-RU").format,en:new Intl.NumberFormat("en-US").format},Js=i=>qb[Bc()](i),Yb=new Intl.PluralRules("ru"),Zb={one:"\u043A\u043E\u043B",few:"\u043A\u043E\u043B\u0430",many:"\u043A\u043E\u043B\u044C\u0435\u0432"},bg=()=>Vt("\u0421\u0446\u0435\u043D\u0430 \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0430\u0441\u044C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0444\u0430\u0439\u043B \u0438\u0433\u0440\u044B \u0438 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0443 WebGL 2 \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.","Could not load the scene. Check the game file and make sure your browser supports WebGL 2."),le=new jh($b),Nf=new Hc,Ti,$s=!1,We="menu",xa=null,kf=0,kc=0,ga=0,pa=0,Mg=0,Cu=0,Of=["",""],Fc=0,Si=new Set,nn={sprint:!1,shaking:$e.shaking,fire:!1,firePressed:!1,forward:0,right:0,dash:!1,jump:!1},Su=0,Tu=0,Oc=0,va=!1,wg=0,_a=!1,Eu=!1,si=null,Ts=null,Nc=null;function _n(i,t){let e=ae(i);e.textContent!==String(t)&&(e.textContent=t)}function Sg(i,t=1.65){_n("notice",i),kc=le.t+t}function Ru(i,t,e=2){Of=[i,t],Fc=le.t+e}var Tg=[...document.querySelectorAll("[data-range]")];function Bf(){let i=ma.list(oo);wr=ma.record;let t=ma.persistent?Vt("\u041D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435","On this device"):Vt("\u0414\u043E \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B","This session only");_n("place",wr?t+Vt("  \xB7  \u041B\u0443\u0447\u0448\u0438\u0439 \u0441\u0447\u0451\u0442 ","  \xB7  Best score ")+Js(wr):t);for(let s of Tg)s.setAttribute("aria-pressed",String(s.dataset.range===oo));Lu.show(oo),ae("noRuns").hidden=!!i.length,ae("runs").hidden=!i.length;let e=ae("runs").tBodies[0];if(e.replaceChildren(),!i.length){_n("noRuns",oo==="all"?Vt("\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u0435 \u043F\u0435\u0440\u0432\u0443\u044E \u0438\u0433\u0440\u0443, \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442.","Finish a run to see your score."):Vt("\u0417\u0430 \u044D\u0442\u043E\u0442 \u043F\u0435\u0440\u0438\u043E\u0434 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u0432.","No scores for this period yet."));return}let n=s=>String(s).padStart(2,"0");for(let s of i){let r=e.insertRow(),o=new Date(s.at);s.id===yg?.id&&(r.className="latest");let a=Math.floor(s.seconds/60)+":"+n(s.seconds%60);for(let l of[s.rank,Vt(n(o.getDate())+"."+n(o.getMonth()+1)+"."+n(o.getFullYear()%100),n(o.getMonth()+1)+"/"+n(o.getDate())+"/"+n(o.getFullYear()%100)),eo(s.wave),s.kills,a,Js(s.score)])r.insertCell().textContent=l}}for(let i of Tg)i.onclick=()=>{oo=i.dataset.range,Bf()};function Sr(){Se.setMusicVolume($e.music/100),Se.setVolume($e.muted?0:$e.volume/100),Se.setMusic(le.phase==="fight"&&!le.ended&&We!=="menu"?$e.music/100:0);let i=$e.muted||!$e.volume||!Se.context;ae("listen").hidden=We!=="menu"||!!Se.context||$s,ae("mute").querySelector("use").setAttribute("href",i?"#soundOff":"#soundOn"),ae("mute").ariaLabel=ae("mute").title=i?Vt("\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A","Enable sound"):Vt("\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A","Mute")}function Jb(){Si.clear(),le.cancelFire(),nn.firePressed=!1,nn.sprint=nn.fire=nn.jump=nn.dash=!1,nn.forward=nn.right=0,Su=Tu=Oc=0,_a=!1,si=Ts=Nc=null,ae("move").firstChild.style.transform=""}function Ks(i,t=null){We=i,xa=t,Zs.dataset.mode=We,ae("menu").hidden=We!=="menu"||!!t,ae("veil").hidden=We==="playing"||We==="menu"&&!t,ae("hud").hidden=We!=="playing",ae("tools").hidden=We==="playing"||!!t;for(let e of["pause","settings","guide","over","leaders"])ae(e).hidden=t?e!==t:e!==We;t==="leaders"?Bf():Lu.close(),ae("record").hidden=!wr||!!t,_n("record",Vt("\u0420\u0435\u043A\u043E\u0440\u0434  \xB7  ","Best  \xB7  ")+Js(wr)),i!=="playing"&&(_g.stop(),Jb(),Eu=!1,document.pointerLockElement===Zi&&document.exitPointerLock?.(),document.activeElement?.blur()),i==="menu"&&($s&&Iu(),Se.setMusic(0),Se.context&&!document.hidden&&Se.menu(!0)),i==="pause"&&(Se.pause(!0),_n("session",Vt("\u0412\u043E\u043B\u043D\u0430 ","Wave ")+eo(le.wave)+Vt("  \xB7  \u0421\u0447\u0451\u0442 ","  \xB7  Score ")+Js(le.score))),Sr()}function Au(){We==="playing"&&!document.pointerLockElement&&(va=!0,Zs.classList.add("fallback"))}function Eg(){if(!(Pu||document.pointerLockElement===Zi)){if(!Zi.requestPointerLock){Au();return}try{Zi.requestPointerLock()?.catch(Au)}catch{Au()}}}function ya(i){We==="playing"||!Ti||(Se.menu(!1),Se.start().catch(()=>{}),i&&(le.reset(),Lu.start(),Ti.reset(),Se.reset(),da=0,Nf.remember(le),pa=Cu=ga=kc=Fc=0,_n("pickup",""),Pu?Ru("\u041E\u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435\u0441\u044C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435\u043C \u043F\u0430\u043B\u044C\u0446\u0430 \u0441\u043F\u0440\u0430\u0432\u0430","Drag on the right to look around",3.8):Ru("W A S D  \xB7  \u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435\u3000\u3000\u3000 \u041B\u041A\u041C  \xB7  \u0412\u044B\u0441\u0442\u0440\u0435\u043B\u3000\u3000\u3000 Shift  \xB7  \u0411\u0435\u0433\u3000\u3000\u3000 \u041F\u041A\u041C  \xB7  \u0420\u044B\u0432\u043E\u043A","W A S D  \xB7  Move\u3000\u3000\u3000 Left click  \xB7  Fire\u3000\u3000\u3000 Shift  \xB7  Sprint\u3000\u3000\u3000 Right click  \xB7  Dash",2.67)),Ks("playing"),Zi.focus(),va=!1,Zs.classList.remove("fallback"),Eg(),kf=performance.now(),Se.pause(!1))}function zc(){We==="playing"&&Ks("pause")}function $b(i,t){Ti?.event(i,t,le.p);let e=le.p,n=t?.target||t,s=n?.x!==void 0?Math.cos(e.yaw)*(n.x-e.x)-Math.sin(e.yaw)*(n.z-e.z):0,r=n?.x!==void 0?Math.hypot(n.x-e.x,n.z-e.z):0,o=ie(s/(r||1),-.92,.92),a=r>0&&Math.sin(e.yaw)*(n.x-e.x)+Math.cos(e.yaw)*(n.z-e.z)>0;switch(i){case"fight":le.wave===1&&(Fc=Math.min(Fc,le.t+1.65)),Sr(),Se.play("bell"),kc=0;break;case"rest":Sr(),Sg(Vt("\u0412\u043E\u043B\u043D\u0430 \u043E\u0442\u0440\u0430\u0436\u0435\u043D\u0430","Wave cleared"),2.2),Ru("\u041F\u043E\u0434\u0431\u0435\u0440\u0438\u0442\u0435 \u043E\u0441\u0442\u0430\u0432\u0448\u0438\u0435\u0441\u044F \u043A\u043E\u043B\u044C\u044F","Recover your stakes",3.1);break;case"flinch":Se.play("flinch",o,t.amount,a);break;case"scuff":Se.play("scuff",e.badLeg*.25,.65+.35*e.limp);break;case"step":Se.play("step",e.foot*(.11+.11*e.limp),.78+.16*e.run+.12*e.landing+.15*e.limp);break;case"water":case"chain":case"breath":case"mask":case"rush":Se.play(i,o,ie(7/(r||1),.16,1)*(le.phase==="quiet"?1.14:i==="water"?.61:1),a,i==="mask"||i==="water"?null:n);break;case"warning":case"crash":Se.play(i,o,i==="warning"?1:ie(6/(r||1),.15,1.1),a,n);break;case"spawn":case"attack":i==="spawn"&&Se.play("break",o,ie(8/(r||1),.2,1)*(n.ambush?.34:1),a,n),Se.play(i,o,ie(5/(r||1),.19,1),a,n);break;case"impact":Cu=.19,ae("mark").style.color=n.dead?"#ff3c20":t.crit?"#ffb65b":"#ffe5cb",Se.play(t.crit?"crit":"hit",o,ie(8/(r||1),.48,1)),n.dead&&(Se.play("die",o,ie(6/(r||1),.34,1),a,n),_n("pickup",(t.crit?Vt("\u041C\u0430\u0441\u043A\u0430   \xB7   ","Mask hit   \xB7   "):"")+"+"+Js((n.points+(t.crit?50:0))*Math.min(le.combo,5))),ga=le.t+.8,le.kills===1&&Ru("\u041F\u0440\u043E\u0439\u0434\u0438\u0442\u0435 \u043F\u043E \u0441\u0432\u0435\u0442\u044F\u0449\u0438\u043C\u0441\u044F \u043A\u043E\u043B\u044C\u044F\u043C, \u0447\u0442\u043E\u0431\u044B \u0437\u0430\u0431\u0440\u0430\u0442\u044C \u0438\u0445","Walk over glowing stakes to collect them",4.25));break;case"miss":Se.play(t.y<.14?"water":"miss",o,ie(5/(r||1),.16,.73),a);break;case"pickup":Se.play("pickup"),_n("pickup","+"+t.gain+"  "+Vt(Zb[Yb.select(t.gain)],t.gain===1?"stake":"stakes")),ga=le.t+.9;break;case"hurt":Se.play("hurt"),pa=1,Mg=Math.atan2(t.x-e.x,e.z-t.z);break;case"mercy":Se.play("pickup"),_n("pickup",Vt("\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0437\u0430\u043F\u0430\u0441  +2","Emergency stakes  +2")),ga=le.t+1.3;break;case"refill":Se.refill();break;case"dash":case"empty":case"shoot":Se.play(i);break;case"over":yg=ma.finish(le),Lu.finish(le),wr=ma.record,oo="all",_n("stats",Vt("\u0412\u043E\u043B\u043D\u0430 ","Wave ")+eo(le.wave)+Vt("   \xB7   \u0423\u0431\u0438\u0442\u043E ","   \xB7   Kills ")+le.kills+Vt("   \xB7   \u0421\u0447\u0451\u0442 ","   \xB7   Score ")+Js(le.score)),_n("best",Vt("\u0420\u0435\u043A\u043E\u0440\u0434   ","Personal best   ")+Js(wr)),Se.play("bell",0,.5),Ks("over");break}}for(let i of["volume","sense","music","quality","shaking","blur"]){let t=ae(i);t.type==="checkbox"?t.checked=$e[i]:t.value=$e[i],t.addEventListener("input",()=>{$e[i]=i==="quality"?t.value:t.type==="checkbox"?t.checked:+t.value,i==="quality"&&Ti?.resize($e.quality),i==="volume"&&($e.muted=!1),Sr(),vg("settings",$e)})}function Ag(){We!=="menu"||$s||$e.muted||!$e.volume||(Se.menu(!0),Sr())}document.addEventListener("click",i=>{i.target.closest("#mute, #play, [data-home]")||Ag()},!0);ae("mute").onclick=()=>{$e.volume===0?(ae("volume").value=$e.volume=75,$e.muted=!1):$e.muted=Se.context?!$e.muted:!1,Ag(),Sr(),vg("settings",$e)};ae("fullscreen").hidden=!(Zs.requestFullscreen||Zs.webkitRequestFullscreen);ae("fullscreen").onclick=async()=>{try{document.fullscreenElement||document.webkitFullscreenElement?await(document.exitFullscreen||document.webkitExitFullscreen).call(document):await(Zs.requestFullscreen||Zs.webkitRequestFullscreen).call(Zs)}catch{}};ae("again").onclick=()=>ya(!0);ae("resume").onclick=()=>ya(!1);ae("pauseGame").onclick=zc;document.querySelectorAll("[data-panel]").forEach(i=>i.onclick=()=>Ks(We,i.dataset.panel));document.querySelectorAll("[data-home]").forEach(i=>i.onclick=()=>Ks("menu"));document.querySelectorAll("[data-back]").forEach(i=>i.onclick=()=>Ks(We));document.addEventListener("pointerlockerror",Au);document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===Zi){if(We!=="playing"){document.exitPointerLock();return}Eu=!0,va=!1,Oc=0,Zs.classList.remove("fallback")}else Eu&&(wg=performance.now(),Eu=!1,zc())});document.addEventListener("visibilitychange",()=>{document.hidden&&($s&&(Iu(),Se.pause(!0)),zc())});window.addEventListener("blur",zc);window.addEventListener("resize",()=>Ti?.resize($e.quality));window.addEventListener("keydown",i=>{if(!(i.repeat||i.isComposing)&&!i.target?.closest?.('input:not([type="range"]):not([type="checkbox"]), textarea, [contenteditable="true"]')){if(i.code==="Escape"||i.code==="KeyP"){xa?Ks(We):We==="playing"?zc():We==="pause"&&performance.now()-wg>280&&ya(!1);return}if(We!=="playing"){i.code==="Enter"&&!xa&&!i.target.closest("button")&&(We==="menu"?Pg():ya(We!=="pause"));return}if(i.code==="KeyV"&&!i.ctrlKey&&!i.altKey&&!i.metaKey){i.preventDefault(),_g.toggle();return}i.code==="Space"&&(i.preventDefault(),nn.jump=!0),i.code==="KeyF"&&!Si.has(i.code)&&(nn.firePressed=!0),Si.add(i.code)}});window.addEventListener("keyup",i=>Si.delete(i.code));var Vf=(i,t,e=1)=>{let n=le.p,s=$e.sense*24e-6*e;n.yaw-=i*s,n.pitch=ie(n.pitch-t*s,-1.38,1.31)};window.addEventListener("mousemove",i=>{if(We!=="playing")return;let t=document.pointerLockElement===Zi;if(!t&&va){let e=ie((i.clientX/innerWidth-.5)*2,-1,1);Oc=Math.sign(e)*ie((Math.abs(e)-.935)/.065,0,1)}(t||_a||va)&&Math.abs(i.movementX)<900&&Math.abs(i.movementY)<600&&Vf(i.movementX,i.movementY)});document.documentElement.addEventListener("mouseleave",()=>{Oc=0});Zi.addEventListener("contextmenu",i=>i.preventDefault());Zi.addEventListener("pointerdown",i=>{We==="playing"&&i.pointerType==="touch"&&(i.preventDefault(),Ts||(Ts={id:i.pointerId,x:i.clientX,y:i.clientY}))});Zi.addEventListener("mousedown",i=>{We!=="playing"||i.sourceCapabilities?.firesTouchEvents||(document.pointerLockElement||Eg(),_a=!0,i.button===0&&!nn.fire&&(nn.fire=nn.firePressed=!0),i.button===2&&(nn.dash=!0))});ae("move").onpointerdown=i=>{let t=i.currentTarget.getBoundingClientRect();si={id:i.pointerId,x:t.left+t.width*.5,y:t.top+t.height*.5,a:0,b:0},Cg(i)};function Cg(i){if(We==="playing"&&(Ts?.id===i.pointerId&&(Vf(i.clientX-Ts.x,i.clientY-Ts.y,2.65),Ts.x=i.clientX,Ts.y=i.clientY),si?.id===i.pointerId)){let t=i.clientX-si.x,e=i.clientY-si.y,n=Math.max(33,Math.hypot(t,e));si.a=t/n,si.b=-e/n,ae("move").firstChild.style.transform="translate("+33*si.a+"px,"+-33*si.b+"px)"}}ae("shoot").onpointerdown=i=>{We!=="playing"||Nc!==null||(Nc=i.pointerId,nn.firePressed=!0)};ae("dodge").onpointerdown=()=>nn.dash=!0;window.addEventListener("pointermove",Cg);window.addEventListener("mouseup",i=>{i.sourceCapabilities?.firesTouchEvents||(_a=!!i.buttons,i.button===0&&(nn.fire=!1))});function Rg(i){i.pointerType==="mouse"&&(_a=!1,nn.fire=!1),Nc===i.pointerId&&(Nc=null),si?.id===i.pointerId&&(si=null,ae("move").firstChild.style.transform=""),Ts?.id===i.pointerId&&(Ts=null)}window.addEventListener("pointerup",Rg);window.addEventListener("pointercancel",Rg);var pg=Array.from({length:18},()=>ae("pips").appendChild(document.createElement("i"))),mg=-1,zf=-1;function Kb(i){let t=le.p,e=le.t,n=le.phase==="quiet";if(ae("hud").classList.contains("quiet")!==n&&ae("hud").classList.toggle("quiet",n),_n("waveTag",Vt("\u0412\u043E\u043B\u043D\u0430 ","Wave ")+eo(le.wave)),_n("remaining",le.phase==="rest"?Vt("\u0414\u043E \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0439  ","Next wave in  ")+Math.ceil(le.timer):le.phase==="fight"?Vt("\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C  ","Enemies left  ")+le.remaining:""),_n("hp",t.hp),mg!==t.ammo){mg=t.ammo,_n("bolts",t.ammo);for(let o=0;o<pg.length;o++)pg[o].classList.toggle("lit",o<t.ammo);ae("bolts").style.color=t.ammo<=3?"#ff7958":""}zf!==le.score&&(zf=le.score,_n("points",Js(le.score))),_n("combo",le.combo>1?Vt("\u0421\u0435\u0440\u0438\u044F \xD7","Combo \xD7")+Math.min(le.combo,5):""),ae("bar").firstChild.style.width=t.hp+"%",ae("dash").style.opacity=t.dashCD>0?.22+.36*(1-t.dashCD/1.7):1;let s=le.collapse;ae("cavein").style.opacity=s&&Math.hypot(t.x-s.x,t.z-s.z)<s.radius+.25?1:0,ae("notice").style.opacity=e<kc?1:0,ae("pickup").style.opacity=e<ga?1:0,ae("blood").style.opacity=ie((28-t.hp)*.014+pa*.9,0,1),ae("shade").style.opacity=Ti.enhance?0:.15+.69*Ti.vision.fear,ae("pulse").style.opacity=Ti.flashTime*.52,ae("direction").style.opacity=pa,ae("direction").style.transform="translate(-50%,-50%) rotate("+(Mg+t.yaw)+"rad)",ae("mark").style.opacity=Cu>0?1:0,ae("cross").style.transform="translate(-50%,-50%) scale("+(1+Ti.kick*.64)+")",pa=Math.max(0,pa-i*1.9),Cu-=i;let r=va&&!Pu&&!document.pointerLockElement&&e>2.9&&e<5.2&&!le.kills&&!_a;_n("hint",t.ammo===0?Vt("\u041D\u0430\u0439\u0434\u0438\u0442\u0435 \u043A\u043E\u043B\u044C\u044F   \xB7   \u0417\u0430\u043F\u0430\u0441 \u0447\u0435\u0440\u0435\u0437 ","Find stakes   \xB7   Resupply in ")+Math.ceil(le.rescue):r?Vt("\u0414\u043B\u044F \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u0430 \u043F\u043E\u0434\u0432\u0435\u0434\u0438\u0442\u0435 \u043C\u044B\u0448\u044C \u043A \u043A\u0440\u0430\u044E \u044D\u043A\u0440\u0430\u043D\u0430 \u0438\u043B\u0438 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u0441\u0442\u0440\u0435\u043B\u043A\u0438","Move the cursor to the edge or use the arrow keys to turn"):e<Fc?Vt(Of[0],Of[1]):"")}var Ys=ae("motes"),Jn=Ys.getContext("2d"),jb=Array.from({length:120},()=>[Math.random(),Math.random(),Math.random(),Math.random()]),Qb=matchMedia("(prefers-reduced-motion: reduce)"),gg=-100;function tM(i){if(Qb.matches){Ys.width&&(Ys.width=0);return}if(document.hidden||i-gg<40)return;gg=i,(Ys.width!==innerWidth||Ys.height!==innerHeight)&&(Ys.width=innerWidth,Ys.height=innerHeight);let t=Ys.width,e=Ys.height,n=i*.001;Jn.clearRect(0,0,t,e);let s=Math.max(t/1672,e/941),r=t<=e*1.2,o=(t-1672*s)*(r?.63:.52),a=(e-941*s)*(r?.5:.47);Jn.save(),Jn.translate(o,a),Jn.scale(s,s),Jn.globalCompositeOperation="lighter";function l(u,f,d,m,x,g){Jn.save(),Jn.globalAlpha=g,Jn.translate(u,f),Jn.scale(d,m);let p=Jn.createRadialGradient(0,0,0,0,0,1);p.addColorStop(0,x),p.addColorStop(1,"rgba(115,12,0,0)"),Jn.fillStyle=p,Jn.fillRect(-1,-1,2,2),Jn.restore()}let c=.5-.5*Math.cos(n*1.52),h=c**4;l(1021,304,108,90,"#f02d0d",.025+.32*h),l(1021,304,196,3,"#ff3b0d",.05+.52*h),l(1021,304,8,23,"#ffd58a",.15+.46*h);for(let[u,f,d]of[[1644,588,96],[1582,642,76],[1377,740,96],[1314,813,84],[81,726,35]]){let m=.16+.06*Math.sin(6.71*n+u)+.043*Math.cos(13.2*n+f)+.033*Math.sin(21.7*n+u+f);l(u,f,d,d*1.35,"#ffab43",m)}Jn.restore();for(let[u,f,d,m]of jb){let x=(u+.017*Math.sin(n*.35+m*23))*t,g=(1-(f+.009*n*(1+d))%1)*e;Jn.globalAlpha=(.32+.28*Math.sin(2*d*n+m*85))*(x<t*.49?.5:1),Jn.fillStyle=m<.48?"#ee8a4d":"#c8c9bd",Jn.fillRect(x,g,d*1.9+.36,d*2.9+.4)}}var da=0;function Ig(i){let t=ie((i-kf)*.001,0,.4);if(kf=i,We==="playing"&&Ti){let e=Math.min(.09,t);nn.sprint=Si.has("ShiftLeft")||Si.has("ShiftRight")||!!(si&&Math.hypot(si.a,si.b)>.91),nn.shaking=$e.shaking,nn.forward=+Si.has("KeyW")-Si.has("KeyS")+(si?.b||0),nn.right=+Si.has("KeyD")-Si.has("KeyA")+(si?.a||0);let n=(+Si.has("ArrowRight")-Si.has("ArrowLeft")+Oc*1.75)*840,s=(+Si.has("ArrowDown")-Si.has("ArrowUp"))*600,r=!n||n*Su<0?36:18,o=!s||s*Tu<0?36:18,a=(n-Su)*(1-Math.exp(-e*r)),l=(s-Tu)*(1-Math.exp(-e*o));for(Su+=a,Tu+=l,Vf(n*e-a/r,s*e-l/o),da+=e;da>=Cr;)da<2*Cr&&Nf.remember(le),le.tick(Cr,nn),nn.firePressed=nn.dash=nn.jump=!1,da-=Cr;Se.orient(le.p),Se.direct(le.ended?"dead":le.phase,le.wave,le.remaining,le.t,le.tension,e,le.p.hp),Ti.render(Nf.sample(le,da),e,$e),Ti.adaptive(t),Kb(e)}else We==="menu"&&!xa&&tM(i);requestAnimationFrame(Ig)}Vc(()=>{zf=-1,_n("record",Vt("\u0420\u0435\u043A\u043E\u0440\u0434  \xB7  ","Best  \xB7  ")+Js(wr)),kc=ga=0,ae("issue").hidden||_n("issue",bg()),xa==="leaders"&&Bf(),$s&&(ae("play").firstChild.firstChild.data=Vt("\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u2026","Loading\u2026")),Sr()});var xg=new URL(location.href).searchParams.get("board");ro.includes(xg)?(oo=xg,Ks("menu","leaders")):Ks("menu");requestAnimationFrame(Ig);async function eM(){try{let i=new _u(Zi);await i.prepare(le,$e),Ti=i,$s&&(Iu(),!xa&&!document.hidden&&ya(!0))}catch(i){console.error(i),Se.pause(!0),Iu(),ae("play").disabled=!0,ae("issue").hidden=!1,_n("issue",bg())}}function Iu(){$s=!1,ae("play").firstChild.firstChild.data=Vt("\u041D\u0430\u0447\u0430\u0442\u044C \u0438\u0433\u0440\u0443","Start game")}function Pg(){if(!($s||ae("play").disabled)){if(!Ti){$s=!0,Se.menu(!1),ae("play").firstChild.firstChild.data=Vt("\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u2026","Loading\u2026"),Se.start().catch(()=>{}),Sr();return}ya(!0)}}ae("play").onclick=Pg;setTimeout(eM,0);})();
