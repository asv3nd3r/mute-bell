/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var F0=0,Wh=1,N0=2;var ha=1,O0=2,Ji=3,ls=0,Un=1,$e=2,ps=0,Ks=1,Jn=2,Xh=3,qh=4,z0=5,Is=100,B0=101,k0=102,V0=103,H0=104,G0=200,W0=201,X0=202,q0=203,sc=204,rc=205,Y0=206,Z0=207,J0=208,$0=209,K0=210,j0=211,Q0=212,tf=213,ef=214,Lc=0,Dc=1,Uc=2,js=3,Fc=4,Nc=5,Oc=6,zc=7,Bc=0,nf=1,sf=2,ms=0,rf=1,of=2,af=3,kc=4,cf=5,lf=6,hf=7,Ih="attached",uf="detached",Yh=300,lr=301,hr=302,Vc=303,Hc=304,ua=306,vi=1e3,Rs=1001,Hr=1002,Bn=1003,ff=1004;var fa=1005;var xn=1006,Gc=1007;var $n=1008;var di=1009,Zh=1010,Jh=1011,no=1012,Wc=1013,$i=1014,wi=1015,Ki=1016,Xc=1017,qc=1018,io=1020,$h=35902,Kh=35899,jh=1021,Qh=1022,Kn=1023,Gr=1026,so=1027,ro=1028,Yc=1029,tu=1030,Zc=1031;var Jc=1033,da=33776,pa=33777,ma=33778,ga=33779,$c=35840,Kc=35841,jc=35842,Qc=35843,tl=36196,el=37492,nl=37496,il=37808,sl=37809,rl=37810,ol=37811,al=37812,cl=37813,ll=37814,hl=37815,ul=37816,fl=37817,dl=37818,pl=37819,ml=37820,gl=37821,xl=36492,_l=36494,vl=36495,yl=36283,Ml=36284,bl=36285,Sl=36286;var Uo=2300,oc=2301,ic=2302,Ph=2400,Lh=2401,Dh=2402;var df=3200,pf=3201;var wl=0,mf=1,Gi="",nn="srgb",Qs="srgb-linear",Fo="linear",ke="srgb";var $s=7680;var Uh=519,gf=512,xf=513,_f=514,eu=515,vf=516,yf=517,Mf=518,bf=519,ac=35044,oo=35048;var nu="300 es",Ni=2e3,No=2001;var hs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$u=1234567,Io=Math.PI/180,Wr=180/Math.PI;function Oi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]+"-"+On[t&255]+On[t>>8&255]+"-"+On[t>>16&15|64]+On[t>>24&255]+"-"+On[e&63|128]+On[e>>8&255]+"-"+On[e>>16&255]+On[e>>24&255]+On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]).toLowerCase()}function _e(i,t,e){return Math.max(t,Math.min(e,i))}function iu(i,t){return(i%t+t)%t}function Xd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function qd(i,t,e){return i!==t?(e-i)/(t-i):0}function Po(i,t,e){return(1-e)*i+e*t}function Yd(i,t,e,n){return Po(i,t,1-Math.exp(-e*n))}function Zd(i,t=1){return t-Math.abs(iu(i,t*2)-t)}function Jd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function $d(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Kd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function jd(i,t){return i+Math.random()*(t-i)}function Qd(i){return i*(.5-Math.random())}function tp(i){i!==void 0&&($u=i);let t=$u+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ep(i){return i*Io}function np(i){return i*Wr}function ip(i){return(i&i-1)===0&&i!==0}function sp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function rp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function op(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ui(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var vn={DEG2RAD:Io,RAD2DEG:Wr,generateUUID:Oi,clamp:_e,euclideanModulo:iu,mapLinear:Xd,inverseLerp:qd,lerp:Po,damp:Yd,pingpong:Zd,smoothstep:Jd,smootherstep:$d,randInt:Kd,randFloat:jd,randFloatSpread:Qd,seededRandom:tp,degToRad:ep,radToDeg:np,isPowerOfTwo:ip,ceilPowerOfTwo:sp,floorPowerOfTwo:rp,setQuaternionFromProperEuler:op,normalize:Be,denormalize:Ui},Dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-a,p=l*f+c*d+h*m+u*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let b=Math.sqrt(v),E=Math.atan2(b,p*y);g=Math.sin(g*E)/b,a=Math.sin(a*E)/b}let _=a*y;if(l=l*g+f*_,c=c*g+d*_,h=h*g+m*_,u=u*g+x*_,g===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ku.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ku.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return eh.copy(this).projectOnVector(t),this.sub(eh)}reflect(t){return this.sub(eh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eh=new z,Ku=new Pe,fe=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],y=s[1],v=s[4],_=s[7],b=s[2],E=s[5],R=s[8];return r[0]=o*x+a*y+l*b,r[3]=o*g+a*v+l*E,r[6]=o*p+a*_+l*R,r[1]=c*x+h*y+u*b,r[4]=c*g+h*v+u*E,r[7]=c*p+h*_+u*R,r[2]=f*x+d*y+m*b,r[5]=f*g+d*v+m*E,r[8]=f*p+d*_+m*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(nh.makeScale(t,e)),this}rotate(t){return this.premultiply(nh.makeRotation(-t)),this}translate(t,e){return this.premultiply(nh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nh=new fe;function su(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Oo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sf(){let i=Oo("canvas");return i.style.display="block",i}var ju={};function Xr(i){i in ju||(ju[i]=!0,console.warn(i))}function wf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Qu=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),t0=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ap(){let i={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ke&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ke&&(s.r=kr(s.r),s.g=kr(s.g),s.b=kr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gi?Fo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Xr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Xr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qs]:{primaries:t,whitePoint:n,transfer:Fo,toXYZ:Qu,fromXYZ:t0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:ke,toXYZ:Qu,fromXYZ:t0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var Ie=ap();function cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Sr,cc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Sr===void 0&&(Sr=Oo("canvas")),Sr.width=t.width,Sr.height=t.height;let s=Sr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Sr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Oo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=cs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(cs(e[n]/255)*255):e[n]=cs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cp=0,qr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ih(s[o].image)):r.push(ih(s[o]))}else r=ih(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ih(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lp=0,sh=new z,Tn=class i extends hs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Rs,s=Rs,r=xn,o=$n,a=Kn,l=di,c=i.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Oi(),this.name="",this.source=new qr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(sh).x}get height(){return this.source.getSize(sh).y}get depth(){return this.source.getSize(sh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vi:t.x=t.x-Math.floor(t.x);break;case Rs:t.x=t.x<0?0:1;break;case Hr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vi:t.y=t.y-Math.floor(t.y);break;case Rs:t.y=t.y<0?0:1;break;case Hr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Yh;Tn.DEFAULT_ANISOTROPY=1;var Te=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(d+1)/2,b=(p+1)/2,E=(h+f)/4,R=(u+x)/4,P=(m+g)/4;return v>_&&v>b?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=R/n):_>b?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=P/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=R/r,s=P/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lc=class extends hs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Tn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new qr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends lc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},zo=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var hc=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zi=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pi):Pi.fromBufferAttribute(r,o),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ra.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ra.copy(n.boundingBox)),Ra.applyMatrix4(t.matrixWorld),this.union(Ra)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vo),Ia.subVectors(this.max,vo),wr.subVectors(t.a,vo),Tr.subVectors(t.b,vo),Er.subVectors(t.c,vo),Ss.subVectors(Tr,wr),ws.subVectors(Er,Tr),qs.subVectors(wr,Er);let e=[0,-Ss.z,Ss.y,0,-ws.z,ws.y,0,-qs.z,qs.y,Ss.z,0,-Ss.x,ws.z,0,-ws.x,qs.z,0,-qs.x,-Ss.y,Ss.x,0,-ws.y,ws.x,0,-qs.y,qs.x,0];return!rh(e,wr,Tr,Er,Ia)||(e=[1,0,0,0,1,0,0,0,1],!rh(e,wr,Tr,Er,Ia))?!1:(Pa.crossVectors(Ss,ws),e=[Pa.x,Pa.y,Pa.z],rh(e,wr,Tr,Er,Ia))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(is),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},is=[new z,new z,new z,new z,new z,new z,new z,new z],Pi=new z,Ra=new zi,wr=new z,Tr=new z,Er=new z,Ss=new z,ws=new z,qs=new z,vo=new z,Ia=new z,Pa=new z,Ys=new z;function rh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ys.fromArray(i,r);let a=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),l=t.dot(Ys),c=e.dot(Ys),h=n.dot(Ys);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var hp=new zi,yo=new z,oh=new z,Bi=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yo.subVectors(t,this.center);let e=yo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(yo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yo.copy(t.center).add(oh)),this.expandByPoint(yo.copy(t.center).sub(oh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ss=new z,ah=new z,La=new z,Ts=new z,ch=new z,Da=new z,lh=new z,tr=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ss.copy(this.origin).addScaledVector(this.direction,e),ss.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ah.copy(t).add(e).multiplyScalar(.5),La.copy(e).sub(t).normalize(),Ts.copy(this.origin).sub(ah);let r=t.distanceTo(e)*.5,o=-this.direction.dot(La),a=Ts.dot(this.direction),l=-Ts.dot(La),c=Ts.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ah).addScaledVector(La,f),d}intersectSphere(t,e){ss.subVectors(t.center,this.origin);let n=ss.dot(this.direction),s=ss.dot(ss)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ss)!==null}intersectTriangle(t,e,n,s,r){ch.subVectors(e,t),Da.subVectors(n,t),lh.crossVectors(ch,Da);let o=this.direction.dot(lh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ts.subVectors(this.origin,t);let l=a*this.direction.dot(Da.crossVectors(Ts,Da));if(l<0)return null;let c=a*this.direction.dot(ch.cross(Ts));if(c<0||l+c>o)return null;let h=-a*Ts.dot(lh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,m,x,g)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ar.setFromMatrixColumn(t,0).length(),r=1/Ar.setFromMatrixColumn(t,1).length(),o=1/Ar.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(up,t,fp)}lookAt(t,e,n){let s=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Es.crossVectors(n,hi),Es.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Es.crossVectors(n,hi)),Es.normalize(),Ua.crossVectors(hi,Es),s[0]=Es.x,s[4]=Ua.x,s[8]=hi.x,s[1]=Es.y,s[5]=Ua.y,s[9]=hi.y,s[2]=Es.z,s[6]=Ua.z,s[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],v=n[7],_=n[11],b=n[15],E=s[0],R=s[4],P=s[8],w=s[12],T=s[1],F=s[5],V=s[9],I=s[13],L=s[2],k=s[6],H=s[10],Y=s[14],N=s[3],rt=s[7],ht=s[11],ut=s[15];return r[0]=o*E+a*T+l*L+c*N,r[4]=o*R+a*F+l*k+c*rt,r[8]=o*P+a*V+l*H+c*ht,r[12]=o*w+a*I+l*Y+c*ut,r[1]=h*E+u*T+f*L+d*N,r[5]=h*R+u*F+f*k+d*rt,r[9]=h*P+u*V+f*H+d*ht,r[13]=h*w+u*I+f*Y+d*ut,r[2]=m*E+x*T+g*L+p*N,r[6]=m*R+x*F+g*k+p*rt,r[10]=m*P+x*V+g*H+p*ht,r[14]=m*w+x*I+g*Y+p*ut,r[3]=y*E+v*T+_*L+b*N,r[7]=y*R+v*F+_*k+b*rt,r[11]=y*P+v*V+_*H+b*ht,r[15]=y*w+v*I+_*Y+b*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],y=u*g*c-x*f*c+x*l*d-a*g*d-u*l*p+a*f*p,v=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,_=h*x*c-m*u*c+m*a*d-o*x*d-h*a*p+o*u*p,b=m*u*l-h*x*l-m*a*f+o*x*f+h*a*g-o*u*g,E=e*y+n*v+s*_+r*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return t[0]=y*R,t[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*p-n*f*p)*R,t[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*p+n*l*p)*R,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*R,t[4]=v*R,t[5]=(h*g*r-m*f*r+m*s*d-e*g*d-h*s*p+e*f*p)*R,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*R,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*R,t[8]=_*R,t[9]=(m*u*r-h*x*r-m*n*d+e*x*d+h*n*p-e*u*p)*R,t[10]=(o*x*r-m*a*r+m*n*c-e*x*c-o*n*p+e*a*p)*R,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*R,t[12]=b*R,t[13]=(h*x*s-m*u*s+m*n*f-e*x*f-h*n*g+e*u*g)*R,t[14]=(m*a*s-o*x*s-m*n*l+e*x*l+o*n*g-e*a*g)*R,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,y=l*c,v=l*h,_=l*u,b=n.x,E=n.y,R=n.z;return s[0]=(1-(x+p))*b,s[1]=(d+_)*b,s[2]=(m-v)*b,s[3]=0,s[4]=(d-_)*E,s[5]=(1-(f+p))*E,s[6]=(g+y)*E,s[7]=0,s[8]=(m+v)*R,s[9]=(g-y)*R,s[10]=(1-(f+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ar.set(s[0],s[1],s[2]).length(),o=Ar.set(s[4],s[5],s[6]).length(),a=Ar.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Li.copy(this);let c=1/r,h=1/o,u=1/a;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=h,Li.elements[5]*=h,Li.elements[6]*=h,Li.elements[8]*=u,Li.elements[9]*=u,Li.elements[10]*=u,e.setFromRotationMatrix(Li),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ni,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Ni)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===No)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ni,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Ni)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===No)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ar=new z,Li=new he,up=new z(0,0,0),fp=new z(1,1,1),Es=new z,Ua=new z,hi=new z,e0=new he,n0=new Pe,rn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return e0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(e0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return n0.setFromEuler(this),this.setFromQuaternion(n0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var Yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dp=0,i0=new z,Cr=new Pe,rs=new he,Fa=new z,Mo=new z,pp=new z,mp=new Pe,s0=new z(1,0,0),r0=new z(0,1,0),o0=new z(0,0,1),a0={type:"added"},gp={type:"removed"},Rr={type:"childadded",child:null},hh={type:"childremoved",child:null},He=class i extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new rn,n=new Pe,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new fe}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cr.setFromAxisAngle(t,e),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(t,e){return Cr.setFromAxisAngle(t,e),this.quaternion.premultiply(Cr),this}rotateX(t){return this.rotateOnAxis(s0,t)}rotateY(t){return this.rotateOnAxis(r0,t)}rotateZ(t){return this.rotateOnAxis(o0,t)}translateOnAxis(t,e){return i0.copy(t).applyQuaternion(this.quaternion),this.position.add(i0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(s0,t)}translateY(t){return this.translateOnAxis(r0,t)}translateZ(t){return this.translateOnAxis(o0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fa.copy(t):Fa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(Mo,Fa,this.up):rs.lookAt(Fa,Mo,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),Cr.setFromRotationMatrix(rs),this.quaternion.premultiply(Cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(a0),Rr.child=t,this.dispatchEvent(Rr),Rr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gp),hh.child=t,this.dispatchEvent(hh),hh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rs.multiply(t.parent.matrixWorld)),t.applyMatrix4(rs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(a0),Rr.child=t,this.dispatchEvent(Rr),Rr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,t,pp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,mp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};He.DEFAULT_UP=new z(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Di=new z,os=new z,uh=new z,as=new z,Ir=new z,Pr=new z,c0=new z,fh=new z,dh=new z,ph=new z,mh=new Te,gh=new Te,xh=new Te,Fi=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Di.subVectors(t,e),s.cross(Di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Di.subVectors(s,e),os.subVectors(n,e),uh.subVectors(t,e);let o=Di.dot(Di),a=Di.dot(os),l=Di.dot(uh),c=os.dot(os),h=os.dot(uh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,as)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,as.x),l.addScaledVector(o,as.y),l.addScaledVector(a,as.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return mh.setScalar(0),gh.setScalar(0),xh.setScalar(0),mh.fromBufferAttribute(t,e),gh.fromBufferAttribute(t,n),xh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(mh,r.x),o.addScaledVector(gh,r.y),o.addScaledVector(xh,r.z),o}static isFrontFacing(t,e,n,s){return Di.subVectors(n,e),os.subVectors(t,e),Di.cross(os).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Di.subVectors(this.c,this.b),os.subVectors(this.a,this.b),Di.cross(os).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ir.subVectors(s,n),Pr.subVectors(r,n),fh.subVectors(t,n);let l=Ir.dot(fh),c=Pr.dot(fh);if(l<=0&&c<=0)return e.copy(n);dh.subVectors(t,s);let h=Ir.dot(dh),u=Pr.dot(dh);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ir,o);ph.subVectors(t,r);let d=Ir.dot(ph),m=Pr.dot(ph);if(m>=0&&d<=m)return e.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Pr,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return c0.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(c0,a);let p=1/(g+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(Ir,o).addScaledVector(Pr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},Na={h:0,s:0,l:0};function _h(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ie.workingColorSpace){if(t=iu(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=_h(o,r,t+1/3),this.g=_h(o,r,t),this.b=_h(o,r,t-1/3)}return Ie.colorSpaceToWorking(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=Tf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}copyLinearToSRGB(t){return this.r=kr(t.r),this.g=kr(t.g),this.b=kr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return Ie.workingToColorSpace(zn.copy(this),t),Math.round(_e(zn.r*255,0,255))*65536+Math.round(_e(zn.g*255,0,255))*256+Math.round(_e(zn.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.workingToColorSpace(zn.copy(this),e);let n=zn.r,s=zn.g,r=zn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ie.workingColorSpace){return Ie.workingToColorSpace(zn.copy(this),e),t.r=zn.r,t.g=zn.g,t.b=zn.b,t}getStyle(t=nn){Ie.workingToColorSpace(zn.copy(this),t);let e=zn.r,n=zn.g,s=zn.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(As),this.setHSL(As.h+t,As.s+e,As.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(As),t.getHSL(Na);let n=Po(As.h,Na.h,e),s=Po(As.s,Na.s,e),r=Po(As.l,Na.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new Kt;Kt.NAMES=Tf;var xp=0,ki=class extends hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=Ks,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sc,this.blendDst=rc,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$s,this.stencilZFail=$s,this.stencilZPass=$s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ks&&(n.blending=this.blending),this.side!==ls&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sc&&(n.blendSrc=this.blendSrc),this.blendDst!==rc&&(n.blendDst=this.blendDst),this.blendEquation!==Is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==js&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},on=class extends ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var mn=new z,Oa=new Dt,_p=0,sn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_p++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ac,this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Oa.fromBufferAttribute(this,e),Oa.applyMatrix3(t),this.setXY(e,Oa.x,Oa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix3(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ui(e,this.array)),e}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ui(e,this.array)),e}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ui(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ui(e,this.array)),e}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array),r=Be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ac&&(t.usage=this.usage),t}};var Ps=class extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var er=class extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var le=class extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}},vp=0,_i=new he,vh=new He,Lr=new z,ui=new zi,bo=new zi,wn=new z,De=class i extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(su(t)?er:Ps)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new fe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _i.makeRotationFromQuaternion(t),this.applyMatrix4(_i),this}rotateX(t){return _i.makeRotationX(t),this.applyMatrix4(_i),this}rotateY(t){return _i.makeRotationY(t),this.applyMatrix4(_i),this}rotateZ(t){return _i.makeRotationZ(t),this.applyMatrix4(_i),this}translate(t,e,n){return _i.makeTranslation(t,e,n),this.applyMatrix4(_i),this}scale(t,e,n){return _i.makeScale(t,e,n),this.applyMatrix4(_i),this}lookAt(t){return vh.lookAt(t),vh.updateMatrix(),this.applyMatrix4(vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];bo.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(ui.min,bo.min),ui.expandByPoint(wn),wn.addVectors(ui.max,bo.max),ui.expandByPoint(wn)):(ui.expandByPoint(bo.min),ui.expandByPoint(bo.max))}ui.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)wn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(wn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)wn.fromBufferAttribute(a,c),l&&(Lr.fromBufferAttribute(t,c),wn.add(Lr)),s=Math.max(s,n.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new z,l[P]=new z;let c=new z,h=new z,u=new z,f=new Dt,d=new Dt,m=new Dt,x=new z,g=new z;function p(P,w,T){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,T),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,T),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let F=1/(d.x*m.y-m.x*d.y);isFinite(F)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(F),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(F),a[P].add(x),a[w].add(x),a[T].add(x),l[P].add(g),l[w].add(g),l[T].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,w=y.length;P<w;++P){let T=y[P],F=T.start,V=T.count;for(let I=F,L=F+V;I<L;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new z,_=new z,b=new z,E=new z;function R(P){b.fromBufferAttribute(s,P),E.copy(b);let w=a[P];v.copy(w),v.sub(b.multiplyScalar(b.dot(w))).normalize(),_.crossVectors(E,w);let F=_.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,F)}for(let P=0,w=y.length;P<w;++P){let T=y[P],F=T.start,V=T.count;for(let I=F,L=F+V;I<L;I+=3)R(t.getX(I+0)),R(t.getX(I+1)),R(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,u=new z;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)wn.fromBufferAttribute(t,e),wn.normalize(),t.setXYZ(e,wn.x,wn.y,wn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new sn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},l0=new he,Zs=new tr,za=new Bi,h0=new z,Ba=new z,ka=new z,Va=new z,yh=new z,Ha=new z,u0=new z,Ga=new z,xe=class extends He{constructor(t=new De,e=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ha.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(yh.fromBufferAttribute(u,t),o?Ha.addScaledVector(yh,h):Ha.addScaledVector(yh.sub(e),h))}e.add(Ha)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(r),Zs.copy(t.ray).recast(t.near),!(za.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(za,h0)===null||Zs.origin.distanceToSquared(h0)>(t.far-t.near)**2))&&(l0.copy(r).invert(),Zs.copy(t.ray).applyMatrix4(l0),!(n.boundingBox!==null&&Zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,b=v;_<b;_+=3){let E=a.getX(_),R=a.getX(_+1),P=a.getX(_+2);s=Wa(this,p,t,n,c,h,u,E,R,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),v=a.getX(g+1),_=a.getX(g+2);s=Wa(this,o,t,n,c,h,u,y,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,b=v;_<b;_+=3){let E=_,R=_+1,P=_+2;s=Wa(this,p,t,n,c,h,u,E,R,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=g,v=g+1,_=g+2;s=Wa(this,o,t,n,c,h,u,y,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function yp(i,t,e,n,s,r,o,a){let l;if(t.side===Un?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ls,a),l===null)return null;Ga.copy(a),Ga.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ga);return c<e.near||c>e.far?null:{distance:c,point:Ga.clone(),object:i}}function Wa(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ba),i.getVertexPosition(l,ka),i.getVertexPosition(c,Va);let h=yp(i,t,e,n,Ba,ka,Va,u0);if(h){let u=new z;Fi.getBarycoord(u0,Ba,ka,Va,u),s&&(h.uv=Fi.getInterpolatedAttribute(s,a,l,c,u,new Dt)),r&&(h.uv1=Fi.getInterpolatedAttribute(r,a,l,c,u,new Dt)),o&&(h.normal=Fi.getInterpolatedAttribute(o,a,l,c,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new z,materialIndex:0};Fi.getNormal(Ba,ka,Va,f.normal),h.face=f,h.barycoord=u}return h}var yi=class i extends De{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2));function m(x,g,p,y,v,_,b,E,R,P,w){let T=_/R,F=b/P,V=_/2,I=b/2,L=E/2,k=R+1,H=P+1,Y=0,N=0,rt=new z;for(let ht=0;ht<H;ht++){let ut=ht*F-I;for(let At=0;At<k;At++){let It=At*T-V;rt[x]=It*y,rt[g]=ut*v,rt[p]=L,c.push(rt.x,rt.y,rt.z),rt[x]=0,rt[g]=0,rt[p]=E>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(At/R),u.push(1-ht/P),Y+=1}}for(let ht=0;ht<P;ht++)for(let ut=0;ut<R;ut++){let At=f+ut+k*ht,It=f+ut+k*(ht+1),Yt=f+(ut+1)+k*(ht+1),pt=f+(ut+1)+k*ht;l.push(At,It,pt),l.push(It,Yt,pt),N+=6}a.addGroup(d,N,w),d+=N,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ur(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Vn(i){let t={};for(let e=0;e<i.length;e++){let n=ur(i[e]);for(let s in n)t[s]=n[s]}return t}function Mp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ru(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}var Ef={clone:ur,merge:Vn},bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oe=class extends ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bp,this.fragmentShader=Sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ur(t.uniforms),this.uniformsGroups=Mp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Bo=class extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Cs=new z,f0=new Dt,d0=new Dt,gn=class extends Bo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wr*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z)}getViewSize(t,e){return this.getViewBounds(t,f0,d0),e.subVectors(d0,f0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Io*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Dr=-90,Ur=1,uc=class extends He{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Dr,Ur,t,e);s.layers=this.layers,this.add(s);let r=new gn(Dr,Ur,t,e);r.layers=this.layers,this.add(r);let o=new gn(Dr,Ur,t,e);o.layers=this.layers,this.add(o);let a=new gn(Dr,Ur,t,e);a.layers=this.layers,this.add(a);let l=new gn(Dr,Ur,t,e);l.layers=this.layers,this.add(l);let c=new gn(Dr,Ur,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===No)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ko=class extends Tn{constructor(t=[],e=lr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fc=class extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ko(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yi(5,5,5),r=new Oe({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:ps});r.uniforms.tEquirect.value=e;let o=new xe(s,r),a=e.minFilter;return e.minFilter===$n&&(e.minFilter=xn),new uc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Xn=class extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}},wp={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Vo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Zi=class extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},dc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ac,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Wn=new z,Ho=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.applyMatrix4(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.applyNormalMatrix(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.transformDirection(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Be(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ui(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ui(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ui(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ui(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array),r=Be(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new sn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ls=class extends ki{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fr,So=new z,Nr=new z,Or=new z,zr=new Dt,wo=new Dt,Af=new he,Xa=new z,To=new z,qa=new z,p0=new Dt,Mh=new Dt,m0=new Dt,nr=class extends He{constructor(t=new Ls){if(super(),this.isSprite=!0,this.type="Sprite",Fr===void 0){Fr=new De;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new dc(e,5);Fr.setIndex([0,1,2,0,2,3]),Fr.setAttribute("position",new Ho(n,3,0,!1)),Fr.setAttribute("uv",new Ho(n,2,3,!1))}this.geometry=Fr,this.material=t,this.center=new Dt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Nr.setFromMatrixScale(this.matrixWorld),Af.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Or.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Nr.multiplyScalar(-Or.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ya(Xa.set(-.5,-.5,0),Or,o,Nr,s,r),Ya(To.set(.5,-.5,0),Or,o,Nr,s,r),Ya(qa.set(.5,.5,0),Or,o,Nr,s,r),p0.set(0,0),Mh.set(1,0),m0.set(1,1);let a=t.ray.intersectTriangle(Xa,To,qa,!1,So);if(a===null&&(Ya(To.set(-.5,.5,0),Or,o,Nr,s,r),Mh.set(0,1),a=t.ray.intersectTriangle(Xa,qa,To,!1,So),a===null))return;let l=t.ray.origin.distanceTo(So);l<t.near||l>t.far||e.push({distance:l,point:So.clone(),uv:Fi.getInterpolation(So,Xa,To,qa,p0,Mh,m0,new Dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ya(i,t,e,n,s,r){zr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(wo.x=r*zr.x-s*zr.y,wo.y=s*zr.x+r*zr.y):wo.copy(zr),i.copy(t),i.x+=wo.x,i.y+=wo.y,i.applyMatrix4(Af)}var g0=new z,x0=new Te,_0=new Te,Tp=new z,v0=new he,Za=new z,bh=new Bi,y0=new he,Sh=new tr,Go=class extends xe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ih,this.bindMatrix=new he,this.bindMatrixInverse=new he,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new zi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Za),this.boundingBox.expandByPoint(Za)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Za),this.boundingSphere.expandByPoint(Za)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bh.copy(this.boundingSphere),bh.applyMatrix4(s),t.ray.intersectsSphere(bh)!==!1&&(y0.copy(s).invert(),Sh.copy(t.ray).applyMatrix4(y0),!(this.boundingBox!==null&&Sh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Sh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Te,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ih?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===uf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;x0.fromBufferAttribute(s.attributes.skinIndex,t),_0.fromBufferAttribute(s.attributes.skinWeight,t),g0.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=_0.getComponent(r);if(o!==0){let a=x0.getComponent(r);v0.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Tp.copy(g0).applyMatrix4(v0),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Jr=class extends He{constructor(){super(),this.isBone=!0,this.type="Bone"}},Mi=class extends Tn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Bn,h=Bn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},M0=new he,Ep=new he,Wo=class i{constructor(t=[],e=[]){this.uuid=Oi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new he)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new he;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Ep;M0.multiplyMatrices(a,e[r]),M0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Mi(e,t,t,Kn,wi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Jr),this.bones.push(o),this.boneInverses.push(new he().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},bi=class extends sn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Br=new he,b0=new he,Ja=[],S0=new zi,Ap=new he,Eo=new xe,Ao=new Bi,qn=class extends xe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ap)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Br),S0.copy(t.boundingBox).applyMatrix4(Br),this.boundingBox.union(S0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Br),Ao.copy(t.boundingSphere).applyMatrix4(Br),this.boundingSphere.union(Ao)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Eo.geometry=this.geometry,Eo.material=this.material,Eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ao.copy(this.boundingSphere),Ao.applyMatrix4(n),t.ray.intersectsSphere(Ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Br),b0.multiplyMatrices(n,Br),Eo.matrixWorld=b0,Eo.raycast(t,Ja);for(let o=0,a=Ja.length;o<a;o++){let l=Ja[o];l.instanceId=r,l.object=this,e.push(l)}Ja.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mi(new Float32Array(s*this.count),s,this.count,ro,wi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wh=new z,Cp=new z,Rp=new fe,Yi=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=wh.subVectors(n,e).cross(Cp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(wh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Rp.getNormalMatrix(t),s=this.coplanarPoint(wh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Js=new Bi,Ip=new Dt(.5,.5),$a=new z,$r=class{constructor(t=new Yi,e=new Yi,n=new Yi,s=new Yi,r=new Yi,o=new Yi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ni,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],y=r[12],v=r[13],_=r[14],b=r[15];if(s[0].setComponents(c-o,d-h,p-m,b-y).normalize(),s[1].setComponents(c+o,d+h,p+m,b+y).normalize(),s[2].setComponents(c+a,d+u,p+x,b+v).normalize(),s[3].setComponents(c-a,d-u,p-x,b-v).normalize(),n)s[4].setComponents(l,f,g,_).normalize(),s[5].setComponents(c-l,d-f,p-g,b-_).normalize();else if(s[4].setComponents(c-l,d-f,p-g,b-_).normalize(),e===Ni)s[5].setComponents(c+l,d+f,p+g,b+_).normalize();else if(e===No)s[5].setComponents(l,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(t){Js.center.set(0,0,0);let e=Ip.distanceTo(t.center);return Js.radius=.7071067811865476+e,Js.applyMatrix4(t.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if($a.x=s.normal.x>0?t.max.x:t.min.x,$a.y=s.normal.y>0?t.max.y:t.min.y,$a.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($a)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var pc=class extends ki{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},w0=new he,Fh=new tr,Ka=new Bi,ja=new z,ir=class extends He{constructor(t=new De,e=new pc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(s),Ka.radius+=r,t.ray.intersectsSphere(Ka)===!1)return;w0.copy(s).invert(),Fh.copy(t.ray).applyMatrix4(w0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=c.getX(m);ja.fromBufferAttribute(u,g),T0(ja,g,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)ja.fromBufferAttribute(u,m),T0(ja,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function T0(i,t,e,n,s,r,o){let a=Fh.distanceSqToPoint(i);if(a<e){let l=new z;Fh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Xo=class extends Tn{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Bn,this.minFilter=Bn,this.generateMipmaps=!1,this.needsUpdate=!0}};var kn=class extends Tn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},sr=class extends Tn{constructor(t,e,n=$i,s,r,o,a=Bn,l=Bn,c,h=Gr,u=1){if(h!==Gr&&h!==so)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},qo=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Yo=class i extends De{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new z,h=new Dt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(a,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Dn=class i extends De{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(f,3)),this.setAttribute("uv",new le(d,2));function y(){let _=new z,b=new z,E=0,R=(e-t)/n;for(let P=0;P<=r;P++){let w=[],T=P/r,F=T*(e-t)+t;for(let V=0;V<=s;V++){let I=V/s,L=I*l+a,k=Math.sin(L),H=Math.cos(L);b.x=F*k,b.y=-T*n+g,b.z=F*H,u.push(b.x,b.y,b.z),_.set(k,R,H).normalize(),f.push(_.x,_.y,_.z),d.push(I,1-T),w.push(m++)}x.push(w)}for(let P=0;P<s;P++)for(let w=0;w<r;w++){let T=x[w][P],F=x[w+1][P],V=x[w+1][P+1],I=x[w][P+1];(t>0||w!==0)&&(h.push(T,F,I),E+=3),(e>0||w!==r-1)&&(h.push(F,V,I),E+=3)}c.addGroup(p,E,0),p+=E}function v(_){let b=m,E=new Dt,R=new z,P=0,w=_===!0?t:e,T=_===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,g*T,0),f.push(0,T,0),d.push(.5,.5),m++;let F=m;for(let V=0;V<=s;V++){let L=V/s*l+a,k=Math.cos(L),H=Math.sin(L);R.x=w*H,R.y=g*T,R.z=w*k,u.push(R.x,R.y,R.z),f.push(0,T,0),E.x=k*.5+.5,E.y=H*.5*T+.5,d.push(E.x,E.y),m++}for(let V=0;V<s;V++){let I=b+V,L=F+V;_===!0?h.push(L,L+1,I):h.push(L+1,L,I),P+=3}c.addGroup(p,P,_===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zo=class i extends Dn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Kr=class i extends De{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new z,_=new z,b=new z;for(let E=0;E<e.length;E+=3)d(e[E+0],v),d(e[E+1],_),d(e[E+2],b),l(v,_,b,y)}function l(y,v,_,b){let E=b+1,R=[];for(let P=0;P<=E;P++){R[P]=[];let w=y.clone().lerp(_,P/E),T=v.clone().lerp(_,P/E),F=E-P;for(let V=0;V<=F;V++)V===0&&P===E?R[P][V]=w:R[P][V]=w.clone().lerp(T,V/F)}for(let P=0;P<E;P++)for(let w=0;w<2*(E-P)-1;w++){let T=Math.floor(w/2);w%2===0?(f(R[P][T+1]),f(R[P+1][T]),f(R[P][T])):(f(R[P][T+1]),f(R[P+1][T+1]),f(R[P+1][T]))}}function c(y){let v=new z;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){let y=new z;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=g(y)/2/Math.PI+.5,b=p(y)/Math.PI+.5;o.push(_,1-b)}m(),u()}function u(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],b=o[y+4],E=Math.max(v,_,b),R=Math.min(v,_,b);E>.9&&R<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,v){let _=y*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function m(){let y=new z,v=new z,_=new z,b=new z,E=new Dt,R=new Dt,P=new Dt;for(let w=0,T=0;w<r.length;w+=9,T+=6){y.set(r[w+0],r[w+1],r[w+2]),v.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),E.set(o[T+0],o[T+1]),R.set(o[T+2],o[T+3]),P.set(o[T+4],o[T+5]),b.copy(y).add(v).add(_).divideScalar(3);let F=g(b);x(E,T+0,y,F),x(R,T+2,v,F),x(P,T+4,_,F)}}function x(y,v,_,b){b<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=b/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},rr=class i extends Kr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Dt:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,s=[],r=[],o=[],a=new z,l=new he;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(_e(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(_e(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},jr=class extends Yn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},mc=class extends jr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ou(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Qa=new z,Th=new ou,Eh=new ou,Ah=new ou,Vi=class extends Yn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Qa.subVectors(s[0],s[1]).add(s[0]),c=Qa);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Qa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Th.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,g),Eh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,g),Ah.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Th.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Eh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ah.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Th.calc(l),Eh.calc(l),Ah.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function E0(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Pp(i,t){let e=1-i;return e*e*t}function Lp(i,t){return 2*(1-i)*i*t}function Dp(i,t){return i*i*t}function Lo(i,t,e,n){return Pp(i,t)+Lp(i,e)+Dp(i,n)}function Up(i,t){let e=1-i;return e*e*e*t}function Fp(i,t){let e=1-i;return 3*e*e*i*t}function Np(i,t){return 3*(1-i)*i*i*t}function Op(i,t){return i*i*i*t}function Do(i,t,e,n,s){return Up(i,t)+Fp(i,e)+Np(i,n)+Op(i,s)}var Jo=class extends Yn{constructor(t=new Dt,e=new Dt,n=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Do(t,s.x,r.x,o.x,a.x),Do(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},gc=class extends Yn{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Do(t,s.x,r.x,o.x,a.x),Do(t,s.y,r.y,o.y,a.y),Do(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$o=class extends Yn{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xc=class extends Yn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ko=class extends Yn{constructor(t=new Dt,e=new Dt,n=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Lo(t,s.x,r.x,o.x),Lo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends Yn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Lo(t,s.x,r.x,o.x),Lo(t,s.y,r.y,o.y),Lo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qo=class extends Yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(E0(a,l.x,c.x,h.x,u.x),E0(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}},Nh=Object.freeze({__proto__:null,ArcCurve:mc,CatmullRomCurve3:Vi,CubicBezierCurve:Jo,CubicBezierCurve3:gc,EllipseCurve:jr,LineCurve:$o,LineCurve3:xc,QuadraticBezierCurve:Ko,QuadraticBezierCurve3:jo,SplineCurve:Qo}),_c=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Nh[s.type]().fromJSON(s))}return this}},ta=class extends _c{constructor(t){super(),this.type="Path",this.currentPoint=new Dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new $o(this.currentPoint.clone(),new Dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ko(this.currentPoint.clone(),new Dt(t,e),new Dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Jo(this.currentPoint.clone(),new Dt(t,e),new Dt(n,s),new Dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Qo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new jr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Qr=class extends ta{constructor(t){super(t),this.uuid=Oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ta().fromJSON(s))}return this}};function zp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Cf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Gp(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){let d=i[f],m=i[f+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ea(r,o,e,a,l,c,0),o}function Cf(i,t,e,n,s){let r;if(s===tm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=A0(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=A0(o/n|0,i[o],i[o+1],r);return r&&to(r,r.next)&&(ia(r),r=r.next),r}function or(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(to(e,e.next)||tn(e.prev,e,e.next)===0)){if(ia(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ea(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Zp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?kp(i,n,s,r):Bp(i)){t.push(l.i,i.i,c.i),ia(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Vp(or(i),t),ea(i,t,e,n,s,r,2)):o===2&&Hp(i,t,e,n,s,r):ea(or(i),t,e,n,s,r,1);break}}}function Bp(i){let t=i.prev,e=i,n=i.next;if(tn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Ro(s,a,r,l,o,c,m.x,m.y)&&tn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function kp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(tn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(h,u,f),x=Math.max(a,l,c),g=Math.max(h,u,f),p=Oh(d,m,t,e,n),y=Oh(x,g,t,e,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=p&&_&&_.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Ro(a,h,l,u,c,f,v.x,v.y)&&tn(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Ro(a,h,l,u,c,f,_.x,_.y)&&tn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Ro(a,h,l,u,c,f,v.x,v.y)&&tn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Ro(a,h,l,u,c,f,_.x,_.y)&&tn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Vp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!to(n,s)&&If(n,e,e.next,s)&&na(n,s)&&na(s,n)&&(t.push(n.i,e.i,s.i),ia(e),ia(e.next),e=i=s),e=e.next}while(e!==i);return or(e)}function Hp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Kp(o,a)){let l=Pf(o,a);o=or(o,o.next),l=or(l,l.next),ea(o,t,e,n,s,r,0),ea(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Gp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Cf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push($p(c))}s.sort(Wp);for(let r=0;r<s.length;r++)e=Xp(s[r],e);return e}function Wp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Xp(i,t){let e=qp(i,t);if(!e)return t;let n=Pf(e,i);return or(n,n.next),or(e,e.next)}function qp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(to(i,e))return e;do{if(to(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Rf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);na(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Yp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Yp(i,t){return tn(i.prev,i,t.prev)<0&&tn(t.next,i,i.next)<0}function Zp(i,t,e,n){let s=i;do s.z===0&&(s.z=Oh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jp(s)}function Jp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Oh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function $p(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Rf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ro(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Rf(i,t,e,n,s,r,o,a)}function Kp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!jp(i,t)&&(na(i,t)&&na(t,i)&&Qp(i,t)&&(tn(i.prev,i,t.prev)||tn(i,t.prev,t))||to(i,t)&&tn(i.prev,i,i.next)>0&&tn(t.prev,t,t.next)>0)}function tn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function to(i,t){return i.x===t.x&&i.y===t.y}function If(i,t,e,n){let s=ec(tn(i,t,e)),r=ec(tn(i,t,n)),o=ec(tn(e,n,i)),a=ec(tn(e,n,t));return!!(s!==r&&o!==a||s===0&&tc(i,e,t)||r===0&&tc(i,n,t)||o===0&&tc(e,i,n)||a===0&&tc(e,t,n))}function tc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ec(i){return i>0?1:i<0?-1:0}function jp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&If(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function na(i,t){return tn(i.prev,i,i.next)<0?tn(i,t,i.next)>=0&&tn(i,i.prev,t)>=0:tn(i,t,i.prev)<0||tn(i,i.next,t)<0}function Qp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Pf(i,t){let e=zh(i.i,i.x,i.y),n=zh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function A0(i,t,e,n){let s=zh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ia(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Bh=class{static triangulate(t,e,n=2){return zp(t,e,n)}},Vr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];C0(t),R0(n,t);let o=t.length;e.forEach(C0);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,R0(n,e[l]);let a=Bh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function C0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function R0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Hi=class i extends Kr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},sa=class i extends De{constructor(t=[new Dt(0,-.5),new Dt(.5,0),new Dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=_e(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new z,f=new Dt,d=new z,m=new z,x=new z,g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let y=0;y<=e;y++){let v=n+y*h*s,_=Math.sin(v),b=Math.cos(v);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*_,u.y=t[E].y,u.z=t[E].x*b,o.push(u.x,u.y,u.z),f.x=y/e,f.y=E/(t.length-1),a.push(f.x,f.y);let R=l[3*E+0]*_,P=l[3*E+1],w=l[3*E+0]*b;c.push(R,P,w)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let _=v+y*t.length,b=_,E=_+t.length,R=_+t.length+1,P=_+1;r.push(b,E,P),r.push(R,P,E)}this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("uv",new le(a,2)),this.setAttribute("normal",new le(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},us=class i extends Kr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Le=class i extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*f-o;for(let v=0;v<c;v++){let _=v*u-r;m.push(_,-y,0),x.push(0,0,1),g.push(v/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let v=y+c*p,_=y+c*(p+1),b=y+1+c*(p+1),E=y+1+c*p;d.push(v,_,E),d.push(_,b,E)}this.setIndex(d),this.setAttribute("position",new le(m,3)),this.setAttribute("normal",new le(x,3)),this.setAttribute("uv",new le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ra=class i extends De{constructor(t=new Qr([new Dt(0,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new le(s,3)),this.setAttribute("normal",new le(r,3)),this.setAttribute("uv",new le(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,m=f.holes;Vr.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let y=m[g];Vr.isClockWise(y)===!0&&(m[g]=y.reverse())}let x=Vr.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let y=m[g];d=d.concat(y)}for(let g=0,p=d.length;g<p;g++){let y=d[g];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let g=0,p=x.length;g<p;g++){let y=x[g],v=y[0]+u,_=y[1]+u,b=y[2]+u;n.push(v,_,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return em(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function em(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ds=class i extends De{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new z,f=new z,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let y=[],v=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let E=b/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+v*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(E+_,1-v),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let v=h[p][y+1],_=h[p][y],b=h[p+1][y],E=h[p+1][y+1];(p!==0||o>0)&&d.push(v,_,E),(p!==n-1||l<Math.PI)&&d.push(_,b,E)}this.setIndex(d),this.setAttribute("position",new le(m,3)),this.setAttribute("normal",new le(x,3)),this.setAttribute("uv",new le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ri=class i extends De{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new z,u=new z,f=new z;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let x=m/s*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,y=(s+1)*d+m;o.push(x,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var oa=class i extends De{constructor(t=new jo(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,l=new z,c=new Dt,h=new z,u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(f,3)),this.setAttribute("uv",new le(d,2));function x(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),y(),p()}function g(v){h=t.getPointAt(v/e,h);let _=o.normals[v],b=o.binormals[v];for(let E=0;E<=s;E++){let R=E/s*Math.PI*2,P=Math.sin(R),w=-Math.cos(R);l.x=w*_.x+P*b.x,l.y=w*_.y+P*b.y,l.z=w*_.z+P*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let _=1;_<=s;_++){let b=(s+1)*(v-1)+(_-1),E=(s+1)*v+(_-1),R=(s+1)*v+_,P=(s+1)*(v-1)+_;m.push(b,E,P),m.push(E,R,P)}}function y(){for(let v=0;v<=e;v++)for(let _=0;_<=s;_++)c.x=v/e,c.y=_/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Nh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var fs=class extends ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Zn=class extends ki{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Kt(16777215),this.specular=new Kt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var vc=class extends ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},yc=class extends ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function nc(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function nm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ar=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mc=class extends ar{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ph,endingEnd:Ph}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Lh:r=t,a=2*e-n;break;case Dh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lh:o=t,l=2*n-e;break;case Dh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,v=(-1-d)*g+(1.5+d)*x+.5*m,_=d*g-d*x;for(let b=0;b!==a;++b)r[b]=p*o[h+b]+y*o[c+b]+v*o[l+b]+_*o[u+b];return r}},bc=class extends ar{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Sc=class extends ar{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=nc(e,this.TimeBufferType),this.values=nc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:nc(t.times,Array),values:nc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Mc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Uo:e=this.InterpolantFactoryMethodDiscrete;break;case oc:e=this.InterpolantFactoryMethodLinear;break;case ic:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Uo;case this.InterpolantFactoryMethodLinear:return oc;case this.InterpolantFactoryMethodSmooth:return ic}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&nm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ic,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=oc;var Us=class extends fi{constructor(t,e,n){super(t,e,n)}};Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=Uo;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var wc=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}};wc.prototype.ValueTypeName="color";var Tc=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}};Tc.prototype.ValueTypeName="number";var Ec=class extends ar{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Pe.slerpFlat(r,0,o,c-a,o,c,l);return r}},aa=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ec(this.times,this.values,this.getValueSize(),t)}};aa.prototype.ValueTypeName="quaternion";aa.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends fi{constructor(t,e,n){super(t,e,n)}};Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=Uo;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ac=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}};Ac.prototype.ValueTypeName="vector";var Cc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Lf=new Cc,Rc=class{constructor(t){this.manager=t!==void 0?t:Lf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Rc.DEFAULT_MATERIAL_NAME="__DEFAULT";var eo=class extends He{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},cr=class extends eo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ch=new he,I0=new z,P0=new z,Ic=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $r,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;I0.setFromMatrixPosition(t.matrixWorld),e.position.copy(I0),P0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(P0),e.updateMatrixWorld(),Ch.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ch,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ch)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var L0=new he,Co=new z,Rh=new z,kh=class extends Ic{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Dt(4,2),this._viewportCount=6,this._viewports=[new Te(2,1,1,1),new Te(0,1,1,1),new Te(3,1,1,1),new Te(1,1,1,1),new Te(3,0,1,1),new Te(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Co.setFromMatrixPosition(t.matrixWorld),n.position.copy(Co),Rh.copy(n.position),Rh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Rh),n.updateMatrixWorld(),s.makeTranslation(-Co.x,-Co.y,-Co.z),L0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(L0,n.coordinateSystem,n.reversedDepth)}},Si=class extends eo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new kh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ds=class extends Bo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vh=class extends Ic{constructor(){super(new ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ns=class extends eo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new Vh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ca=class extends De{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Pc=class extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var au="\\[\\]\\.:\\/",im=new RegExp("["+au+"]","g"),cu="[^"+au+"]",sm="[^"+au.replace("\\.","")+"]",rm=/((?:WC+[\/:])*)/.source.replace("WC",cu),om=/(WCOD+)?/.source.replace("WCOD",sm),am=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),lm=new RegExp("^"+rm+om+am+cm+"$"),hm=["material","materials","bones","map"],Hh=class{constructor(t,e,n){let s=n||qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},qe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(im,"")}static parseTrackName(t){let e=lm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=Hh;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wv=new Float32Array(1);var D0=new he,la=class{constructor(t,e,n=0,s=1/0){this.ray=new tr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return D0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(D0),this}intersectObject(t,e=!0,n=[]){return Gh(t,this,n,e),n.sort(U0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Gh(t[s],this,n,e);return n.sort(U0),n}};function U0(i,t){return i.distance-t.distance}function Gh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Gh(r[o],t,e,!0)}}function lu(i,t,e,n){let s=um(n);switch(e){case jh:return i*t;case ro:return i*t/s.components*s.byteLength;case Yc:return i*t/s.components*s.byteLength;case tu:return i*t*2/s.components*s.byteLength;case Zc:return i*t*2/s.components*s.byteLength;case Qh:return i*t*3/s.components*s.byteLength;case Kn:return i*t*4/s.components*s.byteLength;case Jc:return i*t*4/s.components*s.byteLength;case da:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kc:case Qc:return Math.max(i,16)*Math.max(t,8)/4;case $c:case jc:return Math.max(i,8)*Math.max(t,8)/2;case tl:case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case cl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xl:case _l:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case yl:case Ml:return Math.ceil(i/4)*Math.ceil(t/4)*8;case bl:case Sl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function um(i){switch(i){case di:case Zh:return{byteLength:1,components:1};case no:case Jh:case Ki:return{byteLength:2,components:1};case Xc:case qc:return{byteLength:2,components:4};case $i:case Wc:case wi:return{byteLength:4,components:1};case $h:case Kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function nd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function dm(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mm=`#ifdef USE_ALPHAHASH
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
#endif`,gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_m=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ym=`#ifdef USE_AOMAP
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
#endif`,Mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bm=`#ifdef USE_BATCHING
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
#endif`,Sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Am=`#ifdef USE_IRIDESCENCE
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
#endif`,Cm=`#ifdef USE_BUMPMAP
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Om=`#define PI 3.141592653589793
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
} // validated`,zm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bm=`vec3 transformedNormal = objectNormal;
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
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eg=`#ifdef USE_GRADIENTMAP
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
}`,ng=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ig=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rg=`uniform bool receiveShadow;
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
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ug=`PhysicalMaterial material;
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
#endif`,fg=`struct PhysicalMaterial {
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
}`,dg=`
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
#endif`,pg=`#if defined( RE_IndirectDiffuse )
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
#endif`,mg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sg=`#if defined( USE_POINTS_UV )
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
#endif`,wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Eg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ag=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ng=`#ifdef USE_NORMALMAP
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
#endif`,Og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jg=`float getShadowMask() {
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
}`,Qg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t1=`#ifdef USE_SKINNING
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
#endif`,e1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n1=`#ifdef USE_SKINNING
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
#endif`,i1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a1=`#ifdef USE_TRANSMISSION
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
#endif`,c1=`#ifdef USE_TRANSMISSION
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
#endif`,l1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p1=`uniform sampler2D t2D;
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
}`,m1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v1=`#include <common>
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
}`,y1=`#if DEPTH_PACKING == 3200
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
}`,M1=`#define DISTANCE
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
}`,b1=`#define DISTANCE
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
}`,S1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T1=`uniform float scale;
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
}`,E1=`uniform vec3 diffuse;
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
}`,A1=`#include <common>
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
}`,C1=`uniform vec3 diffuse;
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
}`,R1=`#define LAMBERT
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
}`,I1=`#define LAMBERT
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
}`,P1=`#define MATCAP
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
}`,L1=`#define MATCAP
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
}`,D1=`#define NORMAL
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
}`,U1=`#define NORMAL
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
}`,F1=`#define PHONG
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
}`,N1=`#define PHONG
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
}`,O1=`#define STANDARD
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
}`,z1=`#define STANDARD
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
}`,B1=`#define TOON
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
}`,k1=`#define TOON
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
}`,V1=`uniform float size;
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
}`,H1=`uniform vec3 diffuse;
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
}`,G1=`#include <common>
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
}`,W1=`uniform vec3 color;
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
}`,X1=`uniform float rotation;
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
}`,q1=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:pm,alphahash_pars_fragment:mm,alphamap_fragment:gm,alphamap_pars_fragment:xm,alphatest_fragment:_m,alphatest_pars_fragment:vm,aomap_fragment:ym,aomap_pars_fragment:Mm,batching_pars_vertex:bm,batching_vertex:Sm,begin_vertex:wm,beginnormal_vertex:Tm,bsdfs:Em,iridescence_fragment:Am,bumpmap_pars_fragment:Cm,clipping_planes_fragment:Rm,clipping_planes_pars_fragment:Im,clipping_planes_pars_vertex:Pm,clipping_planes_vertex:Lm,color_fragment:Dm,color_pars_fragment:Um,color_pars_vertex:Fm,color_vertex:Nm,common:Om,cube_uv_reflection_fragment:zm,defaultnormal_vertex:Bm,displacementmap_pars_vertex:km,displacementmap_vertex:Vm,emissivemap_fragment:Hm,emissivemap_pars_fragment:Gm,colorspace_fragment:Wm,colorspace_pars_fragment:Xm,envmap_fragment:qm,envmap_common_pars_fragment:Ym,envmap_pars_fragment:Zm,envmap_pars_vertex:Jm,envmap_physical_pars_fragment:og,envmap_vertex:$m,fog_vertex:Km,fog_pars_vertex:jm,fog_fragment:Qm,fog_pars_fragment:tg,gradientmap_pars_fragment:eg,lightmap_pars_fragment:ng,lights_lambert_fragment:ig,lights_lambert_pars_fragment:sg,lights_pars_begin:rg,lights_toon_fragment:ag,lights_toon_pars_fragment:cg,lights_phong_fragment:lg,lights_phong_pars_fragment:hg,lights_physical_fragment:ug,lights_physical_pars_fragment:fg,lights_fragment_begin:dg,lights_fragment_maps:pg,lights_fragment_end:mg,logdepthbuf_fragment:gg,logdepthbuf_pars_fragment:xg,logdepthbuf_pars_vertex:_g,logdepthbuf_vertex:vg,map_fragment:yg,map_pars_fragment:Mg,map_particle_fragment:bg,map_particle_pars_fragment:Sg,metalnessmap_fragment:wg,metalnessmap_pars_fragment:Tg,morphinstance_vertex:Eg,morphcolor_vertex:Ag,morphnormal_vertex:Cg,morphtarget_pars_vertex:Rg,morphtarget_vertex:Ig,normal_fragment_begin:Pg,normal_fragment_maps:Lg,normal_pars_fragment:Dg,normal_pars_vertex:Ug,normal_vertex:Fg,normalmap_pars_fragment:Ng,clearcoat_normal_fragment_begin:Og,clearcoat_normal_fragment_maps:zg,clearcoat_pars_fragment:Bg,iridescence_pars_fragment:kg,opaque_fragment:Vg,packing:Hg,premultiplied_alpha_fragment:Gg,project_vertex:Wg,dithering_fragment:Xg,dithering_pars_fragment:qg,roughnessmap_fragment:Yg,roughnessmap_pars_fragment:Zg,shadowmap_pars_fragment:Jg,shadowmap_pars_vertex:$g,shadowmap_vertex:Kg,shadowmask_pars_fragment:jg,skinbase_vertex:Qg,skinning_pars_vertex:t1,skinning_vertex:e1,skinnormal_vertex:n1,specularmap_fragment:i1,specularmap_pars_fragment:s1,tonemapping_fragment:r1,tonemapping_pars_fragment:o1,transmission_fragment:a1,transmission_pars_fragment:c1,uv_pars_fragment:l1,uv_pars_vertex:h1,uv_vertex:u1,worldpos_vertex:f1,background_vert:d1,background_frag:p1,backgroundCube_vert:m1,backgroundCube_frag:g1,cube_vert:x1,cube_frag:_1,depth_vert:v1,depth_frag:y1,distanceRGBA_vert:M1,distanceRGBA_frag:b1,equirect_vert:S1,equirect_frag:w1,linedashed_vert:T1,linedashed_frag:E1,meshbasic_vert:A1,meshbasic_frag:C1,meshlambert_vert:R1,meshlambert_frag:I1,meshmatcap_vert:P1,meshmatcap_frag:L1,meshnormal_vert:D1,meshnormal_frag:U1,meshphong_vert:F1,meshphong_frag:N1,meshphysical_vert:O1,meshphysical_frag:z1,meshtoon_vert:B1,meshtoon_frag:k1,points_vert:V1,points_frag:H1,shadow_vert:G1,shadow_frag:W1,sprite_vert:X1,sprite_frag:q1},zt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},ji={basic:{uniforms:Vn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Vn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Vn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Vn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Vn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Vn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Vn([zt.points,zt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Vn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Vn([zt.common,zt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Vn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Vn([zt.sprite,zt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distanceRGBA:{uniforms:Vn([zt.common,zt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distanceRGBA_vert,fragmentShader:me.distanceRGBA_frag},shadow:{uniforms:Vn([zt.lights,zt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};ji.physical={uniforms:Vn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var Tl={r:0,b:0,g:0},fr=new rn,Y1=new he;function Z1(i,t,e,n,s,r,o){let a=new Kt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1,b=m(v);b===null?p(a,l):b&&b.isColor&&(p(b,1),_=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,_){let b=m(_);b&&(b.isCubeTexture||b.mapping===ua)?(h===void 0&&(h=new xe(new yi(1,1,1),new Oe({name:"BackgroundCubeMaterial",uniforms:ur(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),fr.copy(_.backgroundRotation),fr.x*=-1,fr.y*=-1,fr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Y1.makeRotationFromEuler(fr)),h.material.toneMapped=Ie.getTransfer(b.colorSpace)!==ke,(u!==b||f!==b.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new xe(new Le(2,2),new Oe({name:"BackgroundMaterial",uniforms:ur(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Ie.getTransfer(b.colorSpace)!==ke,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,_){v.getRGB(Tl,ru(i)),n.buffers.color.setClear(Tl.r,Tl.g,Tl.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:x,addToRenderList:g,dispose:y}}function J1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(T,F,V,I,L){let k=!1,H=u(I,V,F);r!==H&&(r=H,c(r.object)),k=d(T,I,V,L),k&&m(T,I,V,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,_(T,F,V,I),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function u(T,F,V){let I=V.wireframe===!0,L=n[T.id];L===void 0&&(L={},n[T.id]=L);let k=L[F.id];k===void 0&&(k={},L[F.id]=k);let H=k[I];return H===void 0&&(H=f(l()),k[I]=H),H}function f(T){let F=[],V=[],I=[];for(let L=0;L<e;L++)F[L]=0,V[L]=0,I[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:V,attributeDivisors:I,object:T,attributes:{},index:null}}function d(T,F,V,I){let L=r.attributes,k=F.attributes,H=0,Y=V.getAttributes();for(let N in Y)if(Y[N].location>=0){let ht=L[N],ut=k[N];if(ut===void 0&&(N==="instanceMatrix"&&T.instanceMatrix&&(ut=T.instanceMatrix),N==="instanceColor"&&T.instanceColor&&(ut=T.instanceColor)),ht===void 0||ht.attribute!==ut||ut&&ht.data!==ut.data)return!0;H++}return r.attributesNum!==H||r.index!==I}function m(T,F,V,I){let L={},k=F.attributes,H=0,Y=V.getAttributes();for(let N in Y)if(Y[N].location>=0){let ht=k[N];ht===void 0&&(N==="instanceMatrix"&&T.instanceMatrix&&(ht=T.instanceMatrix),N==="instanceColor"&&T.instanceColor&&(ht=T.instanceColor));let ut={};ut.attribute=ht,ht&&ht.data&&(ut.data=ht.data),L[N]=ut,H++}r.attributes=L,r.attributesNum=H,r.index=I}function x(){let T=r.newAttributes;for(let F=0,V=T.length;F<V;F++)T[F]=0}function g(T){p(T,0)}function p(T,F){let V=r.newAttributes,I=r.enabledAttributes,L=r.attributeDivisors;V[T]=1,I[T]===0&&(i.enableVertexAttribArray(T),I[T]=1),L[T]!==F&&(i.vertexAttribDivisor(T,F),L[T]=F)}function y(){let T=r.newAttributes,F=r.enabledAttributes;for(let V=0,I=F.length;V<I;V++)F[V]!==T[V]&&(i.disableVertexAttribArray(V),F[V]=0)}function v(T,F,V,I,L,k,H){H===!0?i.vertexAttribIPointer(T,F,V,L,k):i.vertexAttribPointer(T,F,V,I,L,k)}function _(T,F,V,I){x();let L=I.attributes,k=V.getAttributes(),H=F.defaultAttributeValues;for(let Y in k){let N=k[Y];if(N.location>=0){let rt=L[Y];if(rt===void 0&&(Y==="instanceMatrix"&&T.instanceMatrix&&(rt=T.instanceMatrix),Y==="instanceColor"&&T.instanceColor&&(rt=T.instanceColor)),rt!==void 0){let ht=rt.normalized,ut=rt.itemSize,At=t.get(rt);if(At===void 0)continue;let It=At.buffer,Yt=At.type,pt=At.bytesPerElement,K=Yt===i.INT||Yt===i.UNSIGNED_INT||rt.gpuType===Wc;if(rt.isInterleavedBufferAttribute){let lt=rt.data,Ct=lt.stride,kt=rt.offset;if(lt.isInstancedInterleavedBuffer){for(let St=0;St<N.locationSize;St++)p(N.location+St,lt.meshPerAttribute);T.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let St=0;St<N.locationSize;St++)g(N.location+St);i.bindBuffer(i.ARRAY_BUFFER,It);for(let St=0;St<N.locationSize;St++)v(N.location+St,ut/N.locationSize,Yt,ht,Ct*pt,(kt+ut/N.locationSize*St)*pt,K)}else{if(rt.isInstancedBufferAttribute){for(let lt=0;lt<N.locationSize;lt++)p(N.location+lt,rt.meshPerAttribute);T.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let lt=0;lt<N.locationSize;lt++)g(N.location+lt);i.bindBuffer(i.ARRAY_BUFFER,It);for(let lt=0;lt<N.locationSize;lt++)v(N.location+lt,ut/N.locationSize,Yt,ht,ut*pt,ut/N.locationSize*lt*pt,K)}}else if(H!==void 0){let ht=H[Y];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(N.location,ht);break;case 3:i.vertexAttrib3fv(N.location,ht);break;case 4:i.vertexAttrib4fv(N.location,ht);break;default:i.vertexAttrib1fv(N.location,ht)}}}}y()}function b(){P();for(let T in n){let F=n[T];for(let V in F){let I=F[V];for(let L in I)h(I[L].object),delete I[L];delete F[V]}delete n[T]}}function E(T){if(n[T.id]===void 0)return;let F=n[T.id];for(let V in F){let I=F[V];for(let L in I)h(I[L].object),delete I[L];delete F[V]}delete n[T.id]}function R(T){for(let F in n){let V=n[F];if(V[T.id]===void 0)continue;let I=V[T.id];for(let L in I)h(I[L].object),delete I[L];delete V[T.id]}}function P(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function $1(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function K1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Kn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===Ki&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==di&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==wi&&!P)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:b,maxSamples:E}}function j1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Yi,a=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,v=y*4,_=p.clippingState||null;l.value=_,_=h(m,f,v,d);for(let b=0;b!==v;++b)_[b]=e[b];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Q1(i){let t=new WeakMap;function e(o,a){return a===Vc?o.mapping=lr:a===Hc&&(o.mapping=hr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Vc||a===Hc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new fc(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var co=4,Df=[.125,.215,.35,.446,.526,.582],mr=20,hu=new ds,Uf=new Kt,uu=null,fu=0,du=0,pu=!1,pr=(1+Math.sqrt(5))/2,ao=1/pr,Ff=[new z(-pr,ao,0),new z(pr,ao,0),new z(-ao,0,pr),new z(ao,0,pr),new z(0,pr,-ao),new z(0,pr,ao),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],tx=new z,Cl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=tx}=r;uu=this._renderer.getRenderTarget(),fu=this._renderer.getActiveCubeFace(),du=this._renderer.getActiveMipmapLevel(),pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(uu,fu,du),this._renderer.xr.enabled=pu,t.scissorTest=!1,El(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===lr||t.mapping===hr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),uu=this._renderer.getRenderTarget(),fu=this._renderer.getActiveCubeFace(),du=this._renderer.getActiveMipmapLevel(),pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:Ki,format:Kn,colorSpace:Qs,depthBuffer:!1},s=Nf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ex(r)),this._blurMaterial=nx(r,t,e)}return s}_compileMaterial(t){let e=new xe(this._lodPlanes[0],t);this._renderer.compile(e,hu)}_sceneToCubeUV(t,e,n,s,r){let l=new gn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Uf),u.toneMapping=ms,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new on({name:"PMREM.Background",side:Un,depthWrite:!1,depthTest:!1}),g=new xe(new yi,x),p=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,p=!0):(x.color.copy(Uf),p=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):_===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let b=this._cubeSize;El(s,_*b,v>2?b:0,b,b),u.setRenderTarget(s),p&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===lr||t.mapping===hr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Of());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;El(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,hu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ff[(s-r-1)%Ff.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new xe(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*mr-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):mr;g>mr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${mr}`);let p=[],y=0;for(let R=0;R<mr;++R){let P=R/x,w=Math.exp(-P*P/2);p.push(w),R===0?y+=w:R<g&&(y+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=m,f.mipInt.value=v-n;let _=this._sizeLods[s],b=3*_*(s>v-co?s-v+co:0),E=4*(this._cubeSize-_);El(e,b,E,3*_,2*_),l.setRenderTarget(e),l.render(u,hu)}};function ex(i){let t=[],e=[],n=[],s=i,r=i-co+1+Df.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-co?l=Df[o-i+co-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*d),v=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let E=0;E<d;E++){let R=E%3*2/3-1,P=E>2?0:-1,w=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];y.set(w,x*m*E),v.set(f,g*m*E);let T=[E,E,E,E,E,E];_.set(T,p*m*E)}let b=new De;b.setAttribute("position",new sn(y,x)),b.setAttribute("uv",new sn(v,g)),b.setAttribute("faceIndex",new sn(_,p)),t.push(b),s>co&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Nf(i,t,e){let n=new si(i,t,e);return n.texture.mapping=ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function El(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function nx(i,t,e){let n=new Float32Array(mr),s=new z(0,1,0);return new Oe({name:"SphericalGaussianBlur",defines:{n:mr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wu(),fragmentShader:`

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
		`,blending:ps,depthTest:!1,depthWrite:!1})}function Of(){return new Oe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wu(),fragmentShader:`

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
		`,blending:ps,depthTest:!1,depthWrite:!1})}function zf(){return new Oe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ps,depthTest:!1,depthWrite:!1})}function wu(){return`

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
	`}function ix(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Vc||l===Hc,h=l===lr||l===hr;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Cl(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Cl(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function sx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Xr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function rx(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let v=0,_=y.length;v<_;v+=3){let b=y[v+0],E=y[v+1],R=y[v+2];f.push(b,E,E,R,R,b)}}else if(m!==void 0){let y=m.array;x=m.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let b=v+0,E=v+1,R=v+2;f.push(b,E,E,R,R,b)}}else return;let g=new(su(f)?er:Ps)(f,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ox(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*x[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ax(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function cx(i,t,e){let n=new WeakMap,s=new Te;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let w=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let E=new Float32Array(_*b*4*u),R=new zo(E,_,b,u);R.type=wi,R.needsUpdate=!0;let P=v*4;for(let T=0;T<u;T++){let F=g[T],V=p[T],I=y[T],L=_*b*4*T;for(let k=0;k<F.count;k++){let H=k*P;d===!0&&(s.fromBufferAttribute(F,k),E[L+H+0]=s.x,E[L+H+1]=s.y,E[L+H+2]=s.z,E[L+H+3]=0),m===!0&&(s.fromBufferAttribute(V,k),E[L+H+4]=s.x,E[L+H+5]=s.y,E[L+H+6]=s.z,E[L+H+7]=0),x===!0&&(s.fromBufferAttribute(I,k),E[L+H+8]=s.x,E[L+H+9]=s.y,E[L+H+10]=s.z,E[L+H+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new Dt(_,b)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function lx(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var id=new Tn,Bf=new sr(1,1),sd=new zo,rd=new hc,od=new ko,kf=[],Vf=[],Hf=new Float32Array(16),Gf=new Float32Array(9),Wf=new Float32Array(4);function ho(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=kf[s];if(r===void 0&&(r=new Float32Array(s),kf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function yn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Il(i,t){let e=Vf[t];e===void 0&&(e=new Int32Array(t),Vf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function hx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2fv(this.addr,t),Mn(e,t)}}function fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(yn(e,t))return;i.uniform3fv(this.addr,t),Mn(e,t)}}function dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4fv(this.addr,t),Mn(e,t)}}function px(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Mn(e,t)}else{if(yn(e,n))return;Wf.set(n),i.uniformMatrix2fv(this.addr,!1,Wf),Mn(e,n)}}function mx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Mn(e,t)}else{if(yn(e,n))return;Gf.set(n),i.uniformMatrix3fv(this.addr,!1,Gf),Mn(e,n)}}function gx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Mn(e,t)}else{if(yn(e,n))return;Hf.set(n),i.uniformMatrix4fv(this.addr,!1,Hf),Mn(e,n)}}function xx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2iv(this.addr,t),Mn(e,t)}}function vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;i.uniform3iv(this.addr,t),Mn(e,t)}}function yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4iv(this.addr,t),Mn(e,t)}}function Mx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2uiv(this.addr,t),Mn(e,t)}}function Sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;i.uniform3uiv(this.addr,t),Mn(e,t)}}function wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4uiv(this.addr,t),Mn(e,t)}}function Tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Bf.compareFunction=eu,r=Bf):r=id,e.setTexture2D(t||r,s)}function Ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||rd,s)}function Ax(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||od,s)}function Cx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||sd,s)}function Rx(i){switch(i){case 5126:return hx;case 35664:return ux;case 35665:return fx;case 35666:return dx;case 35674:return px;case 35675:return mx;case 35676:return gx;case 5124:case 35670:return xx;case 35667:case 35671:return _x;case 35668:case 35672:return vx;case 35669:case 35673:return yx;case 5125:return Mx;case 36294:return bx;case 36295:return Sx;case 36296:return wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return Ex;case 35680:case 36300:case 36308:case 36293:return Ax;case 36289:case 36303:case 36311:case 36292:return Cx}}function Ix(i,t){i.uniform1fv(this.addr,t)}function Px(i,t){let e=ho(t,this.size,2);i.uniform2fv(this.addr,e)}function Lx(i,t){let e=ho(t,this.size,3);i.uniform3fv(this.addr,e)}function Dx(i,t){let e=ho(t,this.size,4);i.uniform4fv(this.addr,e)}function Ux(i,t){let e=ho(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fx(i,t){let e=ho(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Nx(i,t){let e=ho(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ox(i,t){i.uniform1iv(this.addr,t)}function zx(i,t){i.uniform2iv(this.addr,t)}function Bx(i,t){i.uniform3iv(this.addr,t)}function kx(i,t){i.uniform4iv(this.addr,t)}function Vx(i,t){i.uniform1uiv(this.addr,t)}function Hx(i,t){i.uniform2uiv(this.addr,t)}function Gx(i,t){i.uniform3uiv(this.addr,t)}function Wx(i,t){i.uniform4uiv(this.addr,t)}function Xx(i,t,e){let n=this.cache,s=t.length,r=Il(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||id,r[o])}function qx(i,t,e){let n=this.cache,s=t.length,r=Il(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||rd,r[o])}function Yx(i,t,e){let n=this.cache,s=t.length,r=Il(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||od,r[o])}function Zx(i,t,e){let n=this.cache,s=t.length,r=Il(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||sd,r[o])}function Jx(i){switch(i){case 5126:return Ix;case 35664:return Px;case 35665:return Lx;case 35666:return Dx;case 35674:return Ux;case 35675:return Fx;case 35676:return Nx;case 5124:case 35670:return Ox;case 35667:case 35671:return zx;case 35668:case 35672:return Bx;case 35669:case 35673:return kx;case 5125:return Vx;case 36294:return Hx;case 36295:return Gx;case 36296:return Wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Xx;case 35679:case 36299:case 36307:return qx;case 35680:case 36300:case 36308:case 36293:return Yx;case 36289:case 36303:case 36311:case 36292:return Zx}}var gu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Rx(e.type)}},xu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jx(e.type)}},_u=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},mu=/(\w+)(\])?(\[|\.)?/g;function Xf(i,t){i.seq.push(t),i.map[t.id]=t}function $x(i,t,e){let n=i.name,s=n.length;for(mu.lastIndex=0;;){let r=mu.exec(n),o=mu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Xf(e,c===void 0?new gu(a,i,t):new xu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new _u(a),Xf(e,u)),e=u}}}var lo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);$x(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function qf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Kx=37297,jx=0;function Qx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Yf=new fe;function t_(i){Ie._getMatrix(Yf,Ie.workingColorSpace,i);let t=`mat3( ${Yf.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(i)){case Fo:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Qx(i.getShaderSource(t),a)}else return r}function e_(i,t){let e=t_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function n_(i,t){let e;switch(t){case rf:e="Linear";break;case of:e="Reinhard";break;case af:e="Cineon";break;case kc:e="ACESFilmic";break;case lf:e="AgX";break;case hf:e="Neutral";break;case cf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Al=new z;function i_(){Ie.getLuminanceCoefficients(Al);let i=Al.x.toFixed(4),t=Al.y.toFixed(4),e=Al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function r_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function o_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function xa(i){return i!==""}function Jf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $f(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var a_=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(i){return i.replace(a_,l_)}var c_=new Map;function l_(i,t){let e=me[t];if(e===void 0){let n=c_.get(t);if(n!==void 0)e=me[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return vu(e)}var h_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kf(i){return i.replace(h_,u_)}function u_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function f_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ha?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===O0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ji&&(t="SHADOWMAP_TYPE_VSM"),t}function d_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case lr:case hr:t="ENVMAP_TYPE_CUBE";break;case ua:t="ENVMAP_TYPE_CUBE_UV";break}return t}function p_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===hr&&(t="ENVMAP_MODE_REFRACTION"),t}function m_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bc:t="ENVMAP_BLENDING_MULTIPLY";break;case nf:t="ENVMAP_BLENDING_MIX";break;case sf:t="ENVMAP_BLENDING_ADD";break}return t}function g_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function x_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=f_(e),c=d_(e),h=p_(e),u=m_(e),f=g_(e),d=s_(e),m=r_(r),x=s.createProgram(),g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(xa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(xa).join(`
`),p.length>0&&(p+=`
`)):(g=[jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),p=[jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ms?"#define TONE_MAPPING":"",e.toneMapping!==ms?me.tonemapping_pars_fragment:"",e.toneMapping!==ms?n_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,e_("linearToOutputTexel",e.outputColorSpace),i_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xa).join(`
`)),o=vu(o),o=Jf(o,e),o=$f(o,e),a=vu(a),a=Jf(a,e),a=$f(a,e),o=Kf(o),a=Kf(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+g+o,_=y+p+a,b=qf(s,s.VERTEX_SHADER,v),E=qf(s,s.FRAGMENT_SHADER,_);s.attachShader(x,b),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(F){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(x)||"",I=s.getShaderInfoLog(b)||"",L=s.getShaderInfoLog(E)||"",k=V.trim(),H=I.trim(),Y=L.trim(),N=!0,rt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,E);else{let ht=Zf(s,b,"vertex"),ut=Zf(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+k+`
`+ht+`
`+ut)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(H===""||Y==="")&&(rt=!1);rt&&(F.diagnostics={runnable:N,programLog:k,vertexShader:{log:H,prefix:g},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(b),s.deleteShader(E),P=new lo(s,x),w=o_(s,x)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(x,Kx)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=E,this}var __=0,yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Mu(t),e.set(t,n)),n}},Mu=class{constructor(t){this.id=__++,this.code=t,this.usedTimes=0}};function v_(i,t,e,n,s,r,o){let a=new Yr,l=new yu,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,T,F,V,I){let L=V.fog,k=I.geometry,H=w.isMeshStandardMaterial?V.environment:null,Y=(w.isMeshStandardMaterial?e:t).get(w.envMap||H),N=Y&&Y.mapping===ua?Y.image.height:null,rt=m[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let ht=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ut=ht!==void 0?ht.length:0,At=0;k.morphAttributes.position!==void 0&&(At=1),k.morphAttributes.normal!==void 0&&(At=2),k.morphAttributes.color!==void 0&&(At=3);let It,Yt,pt,K;if(rt){let ae=ji[rt];It=ae.vertexShader,Yt=ae.fragmentShader}else It=w.vertexShader,Yt=w.fragmentShader,l.update(w),pt=l.getVertexShaderID(w),K=l.getFragmentShaderID(w);let lt=i.getRenderTarget(),Ct=i.state.buffers.depth.getReversed(),kt=I.isInstancedMesh===!0,St=I.isBatchedMesh===!0,Jt=!!w.map,ue=!!w.matcap,B=!!Y,Ut=!!w.aoMap,ne=!!w.lightMap,te=!!w.bumpMap,Et=!!w.normalMap,Ot=!!w.displacementMap,Pt=!!w.emissiveMap,$t=!!w.metalnessMap,ee=!!w.roughnessMap,ye=w.anisotropy>0,D=w.clearcoat>0,M=w.dispersion>0,U=w.iridescence>0,G=w.sheen>0,$=w.transmission>0,X=ye&&!!w.anisotropyMap,q=D&&!!w.clearcoatMap,tt=D&&!!w.clearcoatNormalMap,ct=D&&!!w.clearcoatRoughnessMap,Q=U&&!!w.iridescenceMap,et=U&&!!w.iridescenceThicknessMap,ft=G&&!!w.sheenColorMap,wt=G&&!!w.sheenRoughnessMap,Tt=!!w.specularMap,vt=!!w.specularColorMap,Wt=!!w.specularIntensityMap,W=$&&!!w.transmissionMap,bt=$&&!!w.thicknessMap,Lt=!!w.gradientMap,Nt=!!w.alphaMap,Mt=w.alphaTest>0,dt=!!w.alphaHash,Vt=!!w.extensions,ie=ms;w.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(ie=i.toneMapping);let ge={shaderID:rt,shaderType:w.type,shaderName:w.name,vertexShader:It,fragmentShader:Yt,defines:w.defines,customVertexShaderID:pt,customFragmentShaderID:K,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:St,batchingColor:St&&I._colorsTexture!==null,instancing:kt,instancingColor:kt&&I.instanceColor!==null,instancingMorph:kt&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Qs,alphaToCoverage:!!w.alphaToCoverage,map:Jt,matcap:ue,envMap:B,envMapMode:B&&Y.mapping,envMapCubeUVHeight:N,aoMap:Ut,lightMap:ne,bumpMap:te,normalMap:Et,displacementMap:f&&Ot,emissiveMap:Pt,normalMapObjectSpace:Et&&w.normalMapType===mf,normalMapTangentSpace:Et&&w.normalMapType===wl,metalnessMap:$t,roughnessMap:ee,anisotropy:ye,anisotropyMap:X,clearcoat:D,clearcoatMap:q,clearcoatNormalMap:tt,clearcoatRoughnessMap:ct,dispersion:M,iridescence:U,iridescenceMap:Q,iridescenceThicknessMap:et,sheen:G,sheenColorMap:ft,sheenRoughnessMap:wt,specularMap:Tt,specularColorMap:vt,specularIntensityMap:Wt,transmission:$,transmissionMap:W,thicknessMap:bt,gradientMap:Lt,opaque:w.transparent===!1&&w.blending===Ks&&w.alphaToCoverage===!1,alphaMap:Nt,alphaTest:Mt,alphaHash:dt,combine:w.combine,mapUv:Jt&&x(w.map.channel),aoMapUv:Ut&&x(w.aoMap.channel),lightMapUv:ne&&x(w.lightMap.channel),bumpMapUv:te&&x(w.bumpMap.channel),normalMapUv:Et&&x(w.normalMap.channel),displacementMapUv:Ot&&x(w.displacementMap.channel),emissiveMapUv:Pt&&x(w.emissiveMap.channel),metalnessMapUv:$t&&x(w.metalnessMap.channel),roughnessMapUv:ee&&x(w.roughnessMap.channel),anisotropyMapUv:X&&x(w.anisotropyMap.channel),clearcoatMapUv:q&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:tt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Q&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:et&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:wt&&x(w.sheenRoughnessMap.channel),specularMapUv:Tt&&x(w.specularMap.channel),specularColorMapUv:vt&&x(w.specularColorMap.channel),specularIntensityMapUv:Wt&&x(w.specularIntensityMap.channel),transmissionMapUv:W&&x(w.transmissionMap.channel),thicknessMapUv:bt&&x(w.thicknessMap.channel),alphaMapUv:Nt&&x(w.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Et||ye),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!k.attributes.uv&&(Jt||Nt),fog:!!L,useFog:w.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ct,skinning:I.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:At,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Jt&&w.map.isVideoTexture===!0&&Ie.getTransfer(w.map.colorSpace)===ke,decodeVideoTextureEmissive:Pt&&w.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(w.emissiveMap.colorSpace)===ke,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===$e,flipSided:w.side===Un,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Vt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&w.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ge.vertexUv1s=c.has(1),ge.vertexUv2s=c.has(2),ge.vertexUv3s=c.has(3),c.clear(),ge}function p(w){let T=[];if(w.shaderID?T.push(w.shaderID):(T.push(w.customVertexShaderID),T.push(w.customFragmentShaderID)),w.defines!==void 0)for(let F in w.defines)T.push(F),T.push(w.defines[F]);return w.isRawShaderMaterial===!1&&(y(T,w),v(T,w),T.push(i.outputColorSpace)),T.push(w.customProgramCacheKey),T.join()}function y(w,T){w.push(T.precision),w.push(T.outputColorSpace),w.push(T.envMapMode),w.push(T.envMapCubeUVHeight),w.push(T.mapUv),w.push(T.alphaMapUv),w.push(T.lightMapUv),w.push(T.aoMapUv),w.push(T.bumpMapUv),w.push(T.normalMapUv),w.push(T.displacementMapUv),w.push(T.emissiveMapUv),w.push(T.metalnessMapUv),w.push(T.roughnessMapUv),w.push(T.anisotropyMapUv),w.push(T.clearcoatMapUv),w.push(T.clearcoatNormalMapUv),w.push(T.clearcoatRoughnessMapUv),w.push(T.iridescenceMapUv),w.push(T.iridescenceThicknessMapUv),w.push(T.sheenColorMapUv),w.push(T.sheenRoughnessMapUv),w.push(T.specularMapUv),w.push(T.specularColorMapUv),w.push(T.specularIntensityMapUv),w.push(T.transmissionMapUv),w.push(T.thicknessMapUv),w.push(T.combine),w.push(T.fogExp2),w.push(T.sizeAttenuation),w.push(T.morphTargetsCount),w.push(T.morphAttributeCount),w.push(T.numDirLights),w.push(T.numPointLights),w.push(T.numSpotLights),w.push(T.numSpotLightMaps),w.push(T.numHemiLights),w.push(T.numRectAreaLights),w.push(T.numDirLightShadows),w.push(T.numPointLightShadows),w.push(T.numSpotLightShadows),w.push(T.numSpotLightShadowsWithMaps),w.push(T.numLightProbes),w.push(T.shadowMapType),w.push(T.toneMapping),w.push(T.numClippingPlanes),w.push(T.numClipIntersection),w.push(T.depthPacking)}function v(w,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){let T=m[w.type],F;if(T){let V=ji[T];F=Ef.clone(V.uniforms)}else F=w.uniforms;return F}function b(w,T){let F;for(let V=0,I=h.length;V<I;V++){let L=h[V];if(L.cacheKey===T){F=L,++F.usedTimes;break}}return F===void 0&&(F=new x_(i,T,w,r),h.push(F)),F}function E(w){if(--w.usedTimes===0){let T=h.indexOf(w);h[T]=h[h.length-1],h.pop(),w.destroy()}}function R(w){l.remove(w)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:b,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:P}}function y_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function M_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Qf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function td(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,m,x,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||M_),n.length>1&&n.sort(f||Qf),s.length>1&&s.sort(f||Qf)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function b_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new td,i.set(n,[o])):s>=r.length?(o=new td,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function S_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Kt};break;case"SpotLight":e={position:new z,direction:new z,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function w_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var T_=0;function E_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function A_(i){let t=new S_,e=w_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new he,o=new he;function a(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,y=0,v=0,_=0,b=0,E=0,R=0;c.sort(E_);for(let w=0,T=c.length;w<T;w++){let F=c[w],V=F.color,I=F.intensity,L=F.distance,k=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)h+=V.r*I,u+=V.g*I,f+=V.b*I;else if(F.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(F.sh.coefficients[H],I);R++}else if(F.isDirectionalLight){let H=t.get(F);if(H.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Y=F.shadow,N=e.get(F);N.shadowIntensity=Y.intensity,N.shadowBias=Y.bias,N.shadowNormalBias=Y.normalBias,N.shadowRadius=Y.radius,N.shadowMapSize=Y.mapSize,n.directionalShadow[d]=N,n.directionalShadowMap[d]=k,n.directionalShadowMatrix[d]=F.shadow.matrix,y++}n.directional[d]=H,d++}else if(F.isSpotLight){let H=t.get(F);H.position.setFromMatrixPosition(F.matrixWorld),H.color.copy(V).multiplyScalar(I),H.distance=L,H.coneCos=Math.cos(F.angle),H.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),H.decay=F.decay,n.spot[x]=H;let Y=F.shadow;if(F.map&&(n.spotLightMap[b]=F.map,b++,Y.updateMatrices(F),F.castShadow&&E++),n.spotLightMatrix[x]=Y.matrix,F.castShadow){let N=e.get(F);N.shadowIntensity=Y.intensity,N.shadowBias=Y.bias,N.shadowNormalBias=Y.normalBias,N.shadowRadius=Y.radius,N.shadowMapSize=Y.mapSize,n.spotShadow[x]=N,n.spotShadowMap[x]=k,_++}x++}else if(F.isRectAreaLight){let H=t.get(F);H.color.copy(V).multiplyScalar(I),H.halfWidth.set(F.width*.5,0,0),H.halfHeight.set(0,F.height*.5,0),n.rectArea[g]=H,g++}else if(F.isPointLight){let H=t.get(F);if(H.color.copy(F.color).multiplyScalar(F.intensity),H.distance=F.distance,H.decay=F.decay,F.castShadow){let Y=F.shadow,N=e.get(F);N.shadowIntensity=Y.intensity,N.shadowBias=Y.bias,N.shadowNormalBias=Y.normalBias,N.shadowRadius=Y.radius,N.shadowMapSize=Y.mapSize,N.shadowCameraNear=Y.camera.near,N.shadowCameraFar=Y.camera.far,n.pointShadow[m]=N,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=F.shadow.matrix,v++}n.point[m]=H,m++}else if(F.isHemisphereLight){let H=t.get(F);H.skyColor.copy(F.color).multiplyScalar(I),H.groundColor.copy(F.groundColor).multiplyScalar(I),n.hemi[p]=H,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==d||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==y||P.numPointShadows!==v||P.numSpotShadows!==_||P.numSpotMaps!==b||P.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+b-E,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,P.directionalLength=d,P.pointLength=m,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=y,P.numPointShadows=v,P.numSpotShadows=_,P.numSpotMaps=b,P.numLightProbes=R,n.version=T_++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let v=c[p];if(v.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(v.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function ed(i){let t=new A_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function C_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ed(i),t.set(s,[a])):r>=o.length?(a=new ed(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var R_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I_=`uniform sampler2D shadow_pass;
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
}`;function P_(i,t,e){let n=new $r,s=new Dt,r=new Dt,o=new Te,a=new vc({depthPacking:pf}),l=new yc,c={},h=e.maxTextureSize,u={[ls]:Un,[Un]:ls,[$e]:$e},f=new Oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:R_,fragmentShader:I_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new De;m.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new xe(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ha;let p=this.type;this.render=function(E,R,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let w=i.getRenderTarget(),T=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),V=i.state;V.setBlending(ps),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let I=p!==Ji&&this.type===Ji,L=p===Ji&&this.type!==Ji;for(let k=0,H=E.length;k<H;k++){let Y=E[k],N=Y.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let rt=N.getFrameExtents();if(s.multiply(rt),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,N.mapSize.y=r.y)),N.map===null||I===!0||L===!0){let ut=this.type!==Ji?{minFilter:Bn,magFilter:Bn}:{};N.map!==null&&N.map.dispose(),N.map=new si(s.x,s.y,ut),N.map.texture.name=Y.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let ht=N.getViewportCount();for(let ut=0;ut<ht;ut++){let At=N.getViewport(ut);o.set(r.x*At.x,r.y*At.y,r.x*At.z,r.y*At.w),V.viewport(o),N.updateMatrices(Y,ut),n=N.getFrustum(),_(R,P,N.camera,Y,this.type)}N.isPointLightShadow!==!0&&this.type===Ji&&y(N,P),N.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,T,F)};function y(E,R){let P=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new si(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(R,null,P,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(R,null,P,d,x,null)}function v(E,R,P,w){let T=null,F=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)T=F;else if(T=P.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let V=T.uuid,I=R.uuid,L=c[V];L===void 0&&(L={},c[V]=L);let k=L[I];k===void 0&&(k=T.clone(),L[I]=k,R.addEventListener("dispose",b)),T=k}if(T.visible=R.visible,T.wireframe=R.wireframe,w===Ji?T.side=R.shadowSide!==null?R.shadowSide:R.side:T.side=R.shadowSide!==null?R.shadowSide:u[R.side],T.alphaMap=R.alphaMap,T.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,T.map=R.map,T.clipShadows=R.clipShadows,T.clippingPlanes=R.clippingPlanes,T.clipIntersection=R.clipIntersection,T.displacementMap=R.displacementMap,T.displacementScale=R.displacementScale,T.displacementBias=R.displacementBias,T.wireframeLinewidth=R.wireframeLinewidth,T.linewidth=R.linewidth,P.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let V=i.properties.get(T);V.light=P}return T}function _(E,R,P,w,T){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&T===Ji)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let I=t.update(E),L=E.material;if(Array.isArray(L)){let k=I.groups;for(let H=0,Y=k.length;H<Y;H++){let N=k[H],rt=L[N.materialIndex];if(rt&&rt.visible){let ht=v(E,rt,w,T);E.onBeforeShadow(i,E,R,P,I,ht,N),i.renderBufferDirect(P,null,I,ht,E,N),E.onAfterShadow(i,E,R,P,I,ht,N)}}}else if(L.visible){let k=v(E,L,w,T);E.onBeforeShadow(i,E,R,P,I,k,null),i.renderBufferDirect(P,null,I,k,E,null),E.onAfterShadow(i,E,R,P,I,k,null)}}let V=E.children;for(let I=0,L=V.length;I<L;I++)_(V[I],R,P,w,T)}function b(E){E.target.removeEventListener("dispose",b);for(let P in c){let w=c[P],T=E.target.uuid;T in w&&(w[T].dispose(),delete w[T])}}}var L_={[Lc]:Dc,[Uc]:Oc,[Fc]:zc,[js]:Nc,[Dc]:Lc,[Oc]:Uc,[zc]:Fc,[Nc]:js};function D_(i,t){function e(){let W=!1,bt=new Te,Lt=null,Nt=new Te(0,0,0,0);return{setMask:function(Mt){Lt!==Mt&&!W&&(i.colorMask(Mt,Mt,Mt,Mt),Lt=Mt)},setLocked:function(Mt){W=Mt},setClear:function(Mt,dt,Vt,ie,ge){ge===!0&&(Mt*=ie,dt*=ie,Vt*=ie),bt.set(Mt,dt,Vt,ie),Nt.equals(bt)===!1&&(i.clearColor(Mt,dt,Vt,ie),Nt.copy(bt))},reset:function(){W=!1,Lt=null,Nt.set(-1,0,0,0)}}}function n(){let W=!1,bt=!1,Lt=null,Nt=null,Mt=null;return{setReversed:function(dt){if(bt!==dt){let Vt=t.get("EXT_clip_control");dt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),bt=dt;let ie=Mt;Mt=null,this.setClear(ie)}},getReversed:function(){return bt},setTest:function(dt){dt?lt(i.DEPTH_TEST):Ct(i.DEPTH_TEST)},setMask:function(dt){Lt!==dt&&!W&&(i.depthMask(dt),Lt=dt)},setFunc:function(dt){if(bt&&(dt=L_[dt]),Nt!==dt){switch(dt){case Lc:i.depthFunc(i.NEVER);break;case Dc:i.depthFunc(i.ALWAYS);break;case Uc:i.depthFunc(i.LESS);break;case js:i.depthFunc(i.LEQUAL);break;case Fc:i.depthFunc(i.EQUAL);break;case Nc:i.depthFunc(i.GEQUAL);break;case Oc:i.depthFunc(i.GREATER);break;case zc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Nt=dt}},setLocked:function(dt){W=dt},setClear:function(dt){Mt!==dt&&(bt&&(dt=1-dt),i.clearDepth(dt),Mt=dt)},reset:function(){W=!1,Lt=null,Nt=null,Mt=null,bt=!1}}}function s(){let W=!1,bt=null,Lt=null,Nt=null,Mt=null,dt=null,Vt=null,ie=null,ge=null;return{setTest:function(ae){W||(ae?lt(i.STENCIL_TEST):Ct(i.STENCIL_TEST))},setMask:function(ae){bt!==ae&&!W&&(i.stencilMask(ae),bt=ae)},setFunc:function(ae,Ue,hn){(Lt!==ae||Nt!==Ue||Mt!==hn)&&(i.stencilFunc(ae,Ue,hn),Lt=ae,Nt=Ue,Mt=hn)},setOp:function(ae,Ue,hn){(dt!==ae||Vt!==Ue||ie!==hn)&&(i.stencilOp(ae,Ue,hn),dt=ae,Vt=Ue,ie=hn)},setLocked:function(ae){W=ae},setClear:function(ae){ge!==ae&&(i.clearStencil(ae),ge=ae)},reset:function(){W=!1,bt=null,Lt=null,Nt=null,Mt=null,dt=null,Vt=null,ie=null,ge=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,v=null,_=null,b=null,E=null,R=new Kt(0,0,0),P=0,w=!1,T=null,F=null,V=null,I=null,L=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Y=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(N)[1]),H=Y>=1):N.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),H=Y>=2);let rt=null,ht={},ut=i.getParameter(i.SCISSOR_BOX),At=i.getParameter(i.VIEWPORT),It=new Te().fromArray(ut),Yt=new Te().fromArray(At);function pt(W,bt,Lt,Nt){let Mt=new Uint8Array(4),dt=i.createTexture();i.bindTexture(W,dt),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<Lt;Vt++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,Nt,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(bt+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return dt}let K={};K[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(i.DEPTH_TEST),o.setFunc(js),te(!1),Et(Wh),lt(i.CULL_FACE),Ut(ps);function lt(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function Ct(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function kt(W,bt){return u[W]!==bt?(i.bindFramebuffer(W,bt),u[W]=bt,W===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=bt),W===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function St(W,bt){let Lt=d,Nt=!1;if(W){Lt=f.get(bt),Lt===void 0&&(Lt=[],f.set(bt,Lt));let Mt=W.textures;if(Lt.length!==Mt.length||Lt[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Vt=Mt.length;dt<Vt;dt++)Lt[dt]=i.COLOR_ATTACHMENT0+dt;Lt.length=Mt.length,Nt=!0}}else Lt[0]!==i.BACK&&(Lt[0]=i.BACK,Nt=!0);Nt&&i.drawBuffers(Lt)}function Jt(W){return m!==W?(i.useProgram(W),m=W,!0):!1}let ue={[Is]:i.FUNC_ADD,[B0]:i.FUNC_SUBTRACT,[k0]:i.FUNC_REVERSE_SUBTRACT};ue[V0]=i.MIN,ue[H0]=i.MAX;let B={[G0]:i.ZERO,[W0]:i.ONE,[X0]:i.SRC_COLOR,[sc]:i.SRC_ALPHA,[K0]:i.SRC_ALPHA_SATURATE,[J0]:i.DST_COLOR,[Y0]:i.DST_ALPHA,[q0]:i.ONE_MINUS_SRC_COLOR,[rc]:i.ONE_MINUS_SRC_ALPHA,[$0]:i.ONE_MINUS_DST_COLOR,[Z0]:i.ONE_MINUS_DST_ALPHA,[j0]:i.CONSTANT_COLOR,[Q0]:i.ONE_MINUS_CONSTANT_COLOR,[tf]:i.CONSTANT_ALPHA,[ef]:i.ONE_MINUS_CONSTANT_ALPHA};function Ut(W,bt,Lt,Nt,Mt,dt,Vt,ie,ge,ae){if(W===ps){x===!0&&(Ct(i.BLEND),x=!1);return}if(x===!1&&(lt(i.BLEND),x=!0),W!==z0){if(W!==g||ae!==w){if((p!==Is||_!==Is)&&(i.blendEquation(i.FUNC_ADD),p=Is,_=Is),ae)switch(W){case Ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jn:i.blendFunc(i.ONE,i.ONE);break;case Xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}y=null,v=null,b=null,E=null,R.set(0,0,0),P=0,g=W,w=ae}return}Mt=Mt||bt,dt=dt||Lt,Vt=Vt||Nt,(bt!==p||Mt!==_)&&(i.blendEquationSeparate(ue[bt],ue[Mt]),p=bt,_=Mt),(Lt!==y||Nt!==v||dt!==b||Vt!==E)&&(i.blendFuncSeparate(B[Lt],B[Nt],B[dt],B[Vt]),y=Lt,v=Nt,b=dt,E=Vt),(ie.equals(R)===!1||ge!==P)&&(i.blendColor(ie.r,ie.g,ie.b,ge),R.copy(ie),P=ge),g=W,w=!1}function ne(W,bt){W.side===$e?Ct(i.CULL_FACE):lt(i.CULL_FACE);let Lt=W.side===Un;bt&&(Lt=!Lt),te(Lt),W.blending===Ks&&W.transparent===!1?Ut(ps):Ut(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let Nt=W.stencilWrite;a.setTest(Nt),Nt&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Pt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(W){T!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),T=W)}function Et(W){W!==F0?(lt(i.CULL_FACE),W!==F&&(W===Wh?i.cullFace(i.BACK):W===N0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ct(i.CULL_FACE),F=W}function Ot(W){W!==V&&(H&&i.lineWidth(W),V=W)}function Pt(W,bt,Lt){W?(lt(i.POLYGON_OFFSET_FILL),(I!==bt||L!==Lt)&&(i.polygonOffset(bt,Lt),I=bt,L=Lt)):Ct(i.POLYGON_OFFSET_FILL)}function $t(W){W?lt(i.SCISSOR_TEST):Ct(i.SCISSOR_TEST)}function ee(W){W===void 0&&(W=i.TEXTURE0+k-1),rt!==W&&(i.activeTexture(W),rt=W)}function ye(W,bt,Lt){Lt===void 0&&(rt===null?Lt=i.TEXTURE0+k-1:Lt=rt);let Nt=ht[Lt];Nt===void 0&&(Nt={type:void 0,texture:void 0},ht[Lt]=Nt),(Nt.type!==W||Nt.texture!==bt)&&(rt!==Lt&&(i.activeTexture(Lt),rt=Lt),i.bindTexture(W,bt||K[W]),Nt.type=W,Nt.texture=bt)}function D(){let W=ht[rt];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function U(){try{i.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function G(){try{i.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function $(){try{i.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function q(){try{i.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function tt(){try{i.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ct(){try{i.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Q(){try{i.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function et(){try{i.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ft(W){It.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),It.copy(W))}function wt(W){Yt.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),Yt.copy(W))}function Tt(W,bt){let Lt=c.get(bt);Lt===void 0&&(Lt=new WeakMap,c.set(bt,Lt));let Nt=Lt.get(W);Nt===void 0&&(Nt=i.getUniformBlockIndex(bt,W.name),Lt.set(W,Nt))}function vt(W,bt){let Nt=c.get(bt).get(W);l.get(bt)!==Nt&&(i.uniformBlockBinding(bt,Nt,W.__bindingPointIndex),l.set(bt,Nt))}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},rt=null,ht={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,v=null,_=null,b=null,E=null,R=new Kt(0,0,0),P=0,w=!1,T=null,F=null,V=null,I=null,L=null,It.set(0,0,i.canvas.width,i.canvas.height),Yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:Ct,bindFramebuffer:kt,drawBuffers:St,useProgram:Jt,setBlending:Ut,setMaterial:ne,setFlipSided:te,setCullFace:Et,setLineWidth:Ot,setPolygonOffset:Pt,setScissorTest:$t,activeTexture:ee,bindTexture:ye,unbindTexture:D,compressedTexImage2D:M,compressedTexImage3D:U,texImage2D:Q,texImage3D:et,updateUBOMapping:Tt,uniformBlockBinding:vt,texStorage2D:tt,texStorage3D:ct,texSubImage2D:G,texSubImage3D:$,compressedTexSubImage2D:X,compressedTexSubImage3D:q,scissor:ft,viewport:wt,reset:Wt}}function U_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,M){return d?new OffscreenCanvas(D,M):Oo("canvas")}function x(D,M,U){let G=1,$=ye(D);if(($.width>U||$.height>U)&&(G=U/Math.max($.width,$.height)),G<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let X=Math.floor(G*$.width),q=Math.floor(G*$.height);u===void 0&&(u=m(X,q));let tt=M?m(X,q):u;return tt.width=X,tt.height=q,tt.getContext("2d").drawImage(D,0,0,X,q),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+X+"x"+q+")."),tt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),D;return D}function g(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(D,M,U,G,$=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let X=M;if(M===i.RED&&(U===i.FLOAT&&(X=i.R32F),U===i.HALF_FLOAT&&(X=i.R16F),U===i.UNSIGNED_BYTE&&(X=i.R8)),M===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.R8UI),U===i.UNSIGNED_SHORT&&(X=i.R16UI),U===i.UNSIGNED_INT&&(X=i.R32UI),U===i.BYTE&&(X=i.R8I),U===i.SHORT&&(X=i.R16I),U===i.INT&&(X=i.R32I)),M===i.RG&&(U===i.FLOAT&&(X=i.RG32F),U===i.HALF_FLOAT&&(X=i.RG16F),U===i.UNSIGNED_BYTE&&(X=i.RG8)),M===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.RG8UI),U===i.UNSIGNED_SHORT&&(X=i.RG16UI),U===i.UNSIGNED_INT&&(X=i.RG32UI),U===i.BYTE&&(X=i.RG8I),U===i.SHORT&&(X=i.RG16I),U===i.INT&&(X=i.RG32I)),M===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.RGB8UI),U===i.UNSIGNED_SHORT&&(X=i.RGB16UI),U===i.UNSIGNED_INT&&(X=i.RGB32UI),U===i.BYTE&&(X=i.RGB8I),U===i.SHORT&&(X=i.RGB16I),U===i.INT&&(X=i.RGB32I)),M===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),U===i.UNSIGNED_INT&&(X=i.RGBA32UI),U===i.BYTE&&(X=i.RGBA8I),U===i.SHORT&&(X=i.RGBA16I),U===i.INT&&(X=i.RGBA32I)),M===i.RGB&&(U===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),M===i.RGBA){let q=$?Fo:Ie.getTransfer(G);U===i.FLOAT&&(X=i.RGBA32F),U===i.HALF_FLOAT&&(X=i.RGBA16F),U===i.UNSIGNED_BYTE&&(X=q===ke?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function _(D,M){let U;return D?M===null||M===$i||M===io?U=i.DEPTH24_STENCIL8:M===wi?U=i.DEPTH32F_STENCIL8:M===no&&(U=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===$i||M===io?U=i.DEPTH_COMPONENT24:M===wi?U=i.DEPTH_COMPONENT32F:M===no&&(U=i.DEPTH_COMPONENT16),U}function b(D,M){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==Bn&&D.minFilter!==xn?Math.log2(Math.max(M.width,M.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?M.mipmaps.length:1}function E(D){let M=D.target;M.removeEventListener("dispose",E),P(M),M.isVideoTexture&&h.delete(M)}function R(D){let M=D.target;M.removeEventListener("dispose",R),T(M)}function P(D){let M=n.get(D);if(M.__webglInit===void 0)return;let U=D.source,G=f.get(U);if(G){let $=G[M.__cacheKey];$.usedTimes--,$.usedTimes===0&&w(D),Object.keys(G).length===0&&f.delete(U)}n.remove(D)}function w(D){let M=n.get(D);i.deleteTexture(M.__webglTexture);let U=D.source,G=f.get(U);delete G[M.__cacheKey],o.memory.textures--}function T(D){let M=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(M.__webglFramebuffer[G]))for(let $=0;$<M.__webglFramebuffer[G].length;$++)i.deleteFramebuffer(M.__webglFramebuffer[G][$]);else i.deleteFramebuffer(M.__webglFramebuffer[G]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[G])}else{if(Array.isArray(M.__webglFramebuffer))for(let G=0;G<M.__webglFramebuffer.length;G++)i.deleteFramebuffer(M.__webglFramebuffer[G]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let G=0;G<M.__webglColorRenderbuffer.length;G++)M.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[G]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let U=D.textures;for(let G=0,$=U.length;G<$;G++){let X=n.get(U[G]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(U[G])}n.remove(D)}let F=0;function V(){F=0}function I(){let D=F;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),F+=1,D}function L(D){let M=[];return M.push(D.wrapS),M.push(D.wrapT),M.push(D.wrapR||0),M.push(D.magFilter),M.push(D.minFilter),M.push(D.anisotropy),M.push(D.internalFormat),M.push(D.format),M.push(D.type),M.push(D.generateMipmaps),M.push(D.premultiplyAlpha),M.push(D.flipY),M.push(D.unpackAlignment),M.push(D.colorSpace),M.join()}function k(D,M){let U=n.get(D);if(D.isVideoTexture&&$t(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&U.__version!==D.version){let G=D.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(U,D,M);return}}else D.isExternalTexture&&(U.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+M)}function H(D,M){let U=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&U.__version!==D.version){K(U,D,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+M)}function Y(D,M){let U=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&U.__version!==D.version){K(U,D,M);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+M)}function N(D,M){let U=n.get(D);if(D.version>0&&U.__version!==D.version){lt(U,D,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+M)}let rt={[vi]:i.REPEAT,[Rs]:i.CLAMP_TO_EDGE,[Hr]:i.MIRRORED_REPEAT},ht={[Bn]:i.NEAREST,[ff]:i.NEAREST_MIPMAP_NEAREST,[fa]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[Gc]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},ut={[gf]:i.NEVER,[bf]:i.ALWAYS,[xf]:i.LESS,[eu]:i.LEQUAL,[_f]:i.EQUAL,[Mf]:i.GEQUAL,[vf]:i.GREATER,[yf]:i.NOTEQUAL};function At(D,M){if(M.type===wi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===xn||M.magFilter===Gc||M.magFilter===fa||M.magFilter===$n||M.minFilter===xn||M.minFilter===Gc||M.minFilter===fa||M.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,rt[M.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,rt[M.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,rt[M.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ht[M.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ht[M.minFilter]),M.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ut[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Bn||M.minFilter!==fa&&M.minFilter!==$n||M.type===wi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function It(D,M){let U=!1;D.__webglInit===void 0&&(D.__webglInit=!0,M.addEventListener("dispose",E));let G=M.source,$=f.get(G);$===void 0&&($={},f.set(G,$));let X=L(M);if(X!==D.__cacheKey){$[X]===void 0&&($[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,U=!0),$[X].usedTimes++;let q=$[D.__cacheKey];q!==void 0&&($[D.__cacheKey].usedTimes--,q.usedTimes===0&&w(M)),D.__cacheKey=X,D.__webglTexture=$[X].texture}return U}function Yt(D,M,U){return Math.floor(Math.floor(D/U)/M)}function pt(D,M,U,G){let X=D.updateRanges;if(X.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,U,G,M.data);else{X.sort((et,ft)=>et.start-ft.start);let q=0;for(let et=1;et<X.length;et++){let ft=X[q],wt=X[et],Tt=ft.start+ft.count,vt=Yt(wt.start,M.width,4),Wt=Yt(ft.start,M.width,4);wt.start<=Tt+1&&vt===Wt&&Yt(wt.start+wt.count-1,M.width,4)===vt?ft.count=Math.max(ft.count,wt.start+wt.count-ft.start):(++q,X[q]=wt)}X.length=q+1;let tt=i.getParameter(i.UNPACK_ROW_LENGTH),ct=i.getParameter(i.UNPACK_SKIP_PIXELS),Q=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let et=0,ft=X.length;et<ft;et++){let wt=X[et],Tt=Math.floor(wt.start/4),vt=Math.ceil(wt.count/4),Wt=Tt%M.width,W=Math.floor(Tt/M.width),bt=vt,Lt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),i.pixelStorei(i.UNPACK_SKIP_ROWS,W),e.texSubImage2D(i.TEXTURE_2D,0,Wt,W,bt,Lt,U,G,M.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,tt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),i.pixelStorei(i.UNPACK_SKIP_ROWS,Q)}}function K(D,M,U){let G=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(G=i.TEXTURE_3D);let $=It(D,M),X=M.source;e.bindTexture(G,D.__webglTexture,i.TEXTURE0+U);let q=n.get(X);if(X.version!==q.__version||$===!0){e.activeTexture(i.TEXTURE0+U);let tt=Ie.getPrimaries(Ie.workingColorSpace),ct=M.colorSpace===Gi?null:Ie.getPrimaries(M.colorSpace),Q=M.colorSpace===Gi||tt===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let et=x(M.image,!1,s.maxTextureSize);et=ee(M,et);let ft=r.convert(M.format,M.colorSpace),wt=r.convert(M.type),Tt=v(M.internalFormat,ft,wt,M.colorSpace,M.isVideoTexture);At(G,M);let vt,Wt=M.mipmaps,W=M.isVideoTexture!==!0,bt=q.__version===void 0||$===!0,Lt=X.dataReady,Nt=b(M,et);if(M.isDepthTexture)Tt=_(M.format===so,M.type),bt&&(W?e.texStorage2D(i.TEXTURE_2D,1,Tt,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,Tt,et.width,et.height,0,ft,wt,null));else if(M.isDataTexture)if(Wt.length>0){W&&bt&&e.texStorage2D(i.TEXTURE_2D,Nt,Tt,Wt[0].width,Wt[0].height);for(let Mt=0,dt=Wt.length;Mt<dt;Mt++)vt=Wt[Mt],W?Lt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,vt.width,vt.height,ft,wt,vt.data):e.texImage2D(i.TEXTURE_2D,Mt,Tt,vt.width,vt.height,0,ft,wt,vt.data);M.generateMipmaps=!1}else W?(bt&&e.texStorage2D(i.TEXTURE_2D,Nt,Tt,et.width,et.height),Lt&&pt(M,et,ft,wt)):e.texImage2D(i.TEXTURE_2D,0,Tt,et.width,et.height,0,ft,wt,et.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){W&&bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,Tt,Wt[0].width,Wt[0].height,et.depth);for(let Mt=0,dt=Wt.length;Mt<dt;Mt++)if(vt=Wt[Mt],M.format!==Kn)if(ft!==null)if(W){if(Lt)if(M.layerUpdates.size>0){let Vt=lu(vt.width,vt.height,M.format,M.type);for(let ie of M.layerUpdates){let ge=vt.data.subarray(ie*Vt/vt.data.BYTES_PER_ELEMENT,(ie+1)*Vt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,ie,vt.width,vt.height,1,ft,ge)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,vt.width,vt.height,et.depth,ft,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,Tt,vt.width,vt.height,et.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,vt.width,vt.height,et.depth,ft,wt,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,Tt,vt.width,vt.height,et.depth,0,ft,wt,vt.data)}else{W&&bt&&e.texStorage2D(i.TEXTURE_2D,Nt,Tt,Wt[0].width,Wt[0].height);for(let Mt=0,dt=Wt.length;Mt<dt;Mt++)vt=Wt[Mt],M.format!==Kn?ft!==null?W?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,vt.width,vt.height,ft,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,Tt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?Lt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,vt.width,vt.height,ft,wt,vt.data):e.texImage2D(i.TEXTURE_2D,Mt,Tt,vt.width,vt.height,0,ft,wt,vt.data)}else if(M.isDataArrayTexture)if(W){if(bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,Tt,et.width,et.height,et.depth),Lt)if(M.layerUpdates.size>0){let Mt=lu(et.width,et.height,M.format,M.type);for(let dt of M.layerUpdates){let Vt=et.data.subarray(dt*Mt/et.data.BYTES_PER_ELEMENT,(dt+1)*Mt/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,dt,et.width,et.height,1,ft,wt,Vt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,ft,wt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Tt,et.width,et.height,et.depth,0,ft,wt,et.data);else if(M.isData3DTexture)W?(bt&&e.texStorage3D(i.TEXTURE_3D,Nt,Tt,et.width,et.height,et.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,ft,wt,et.data)):e.texImage3D(i.TEXTURE_3D,0,Tt,et.width,et.height,et.depth,0,ft,wt,et.data);else if(M.isFramebufferTexture){if(bt)if(W)e.texStorage2D(i.TEXTURE_2D,Nt,Tt,et.width,et.height);else{let Mt=et.width,dt=et.height;for(let Vt=0;Vt<Nt;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,Tt,Mt,dt,0,ft,wt,null),Mt>>=1,dt>>=1}}else if(Wt.length>0){if(W&&bt){let Mt=ye(Wt[0]);e.texStorage2D(i.TEXTURE_2D,Nt,Tt,Mt.width,Mt.height)}for(let Mt=0,dt=Wt.length;Mt<dt;Mt++)vt=Wt[Mt],W?Lt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,ft,wt,vt):e.texImage2D(i.TEXTURE_2D,Mt,Tt,ft,wt,vt);M.generateMipmaps=!1}else if(W){if(bt){let Mt=ye(et);e.texStorage2D(i.TEXTURE_2D,Nt,Tt,Mt.width,Mt.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,wt,et)}else e.texImage2D(i.TEXTURE_2D,0,Tt,ft,wt,et);g(M)&&p(G),q.__version=X.version,M.onUpdate&&M.onUpdate(M)}D.__version=M.version}function lt(D,M,U){if(M.image.length!==6)return;let G=It(D,M),$=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+U);let X=n.get($);if($.version!==X.__version||G===!0){e.activeTexture(i.TEXTURE0+U);let q=Ie.getPrimaries(Ie.workingColorSpace),tt=M.colorSpace===Gi?null:Ie.getPrimaries(M.colorSpace),ct=M.colorSpace===Gi||q===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Q=M.isCompressedTexture||M.image[0].isCompressedTexture,et=M.image[0]&&M.image[0].isDataTexture,ft=[];for(let dt=0;dt<6;dt++)!Q&&!et?ft[dt]=x(M.image[dt],!0,s.maxCubemapSize):ft[dt]=et?M.image[dt].image:M.image[dt],ft[dt]=ee(M,ft[dt]);let wt=ft[0],Tt=r.convert(M.format,M.colorSpace),vt=r.convert(M.type),Wt=v(M.internalFormat,Tt,vt,M.colorSpace),W=M.isVideoTexture!==!0,bt=X.__version===void 0||G===!0,Lt=$.dataReady,Nt=b(M,wt);At(i.TEXTURE_CUBE_MAP,M);let Mt;if(Q){W&&bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,Wt,wt.width,wt.height);for(let dt=0;dt<6;dt++){Mt=ft[dt].mipmaps;for(let Vt=0;Vt<Mt.length;Vt++){let ie=Mt[Vt];M.format!==Kn?Tt!==null?W?Lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt,0,0,ie.width,ie.height,Tt,ie.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt,Wt,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt,0,0,ie.width,ie.height,Tt,vt,ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt,Wt,ie.width,ie.height,0,Tt,vt,ie.data)}}}else{if(Mt=M.mipmaps,W&&bt){Mt.length>0&&Nt++;let dt=ye(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,Wt,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(et){W?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,ft[dt].width,ft[dt].height,Tt,vt,ft[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Wt,ft[dt].width,ft[dt].height,0,Tt,vt,ft[dt].data);for(let Vt=0;Vt<Mt.length;Vt++){let ge=Mt[Vt].image[dt].image;W?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt+1,0,0,ge.width,ge.height,Tt,vt,ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt+1,Wt,ge.width,ge.height,0,Tt,vt,ge.data)}}else{W?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Tt,vt,ft[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Wt,Tt,vt,ft[dt]);for(let Vt=0;Vt<Mt.length;Vt++){let ie=Mt[Vt];W?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt+1,0,0,Tt,vt,ie.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt+1,Wt,Tt,vt,ie.image[dt])}}}g(M)&&p(i.TEXTURE_CUBE_MAP),X.__version=$.version,M.onUpdate&&M.onUpdate(M)}D.__version=M.version}function Ct(D,M,U,G,$,X){let q=r.convert(U.format,U.colorSpace),tt=r.convert(U.type),ct=v(U.internalFormat,q,tt,U.colorSpace),Q=n.get(M),et=n.get(U);if(et.__renderTarget=M,!Q.__hasExternalTextures){let ft=Math.max(1,M.width>>X),wt=Math.max(1,M.height>>X);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,X,ct,ft,wt,M.depth,0,q,tt,null):e.texImage2D($,X,ct,ft,wt,0,q,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Pt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,$,et.__webglTexture,0,Ot(M)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,$,et.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(D,M,U){if(i.bindRenderbuffer(i.RENDERBUFFER,D),M.depthBuffer){let G=M.depthTexture,$=G&&G.isDepthTexture?G.type:null,X=_(M.stencilBuffer,$),q=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=Ot(M);Pt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt,X,M.width,M.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,X,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,X,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,D)}else{let G=M.textures;for(let $=0;$<G.length;$++){let X=G[$],q=r.convert(X.format,X.colorSpace),tt=r.convert(X.type),ct=v(X.internalFormat,q,tt,X.colorSpace),Q=Ot(M);U&&Pt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,ct,M.width,M.height):Pt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q,ct,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ct,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(D,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=n.get(M.depthTexture);G.__renderTarget=M,(!G.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),k(M.depthTexture,0);let $=G.__webglTexture,X=Ot(M);if(M.depthTexture.format===Gr)Pt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(M.depthTexture.format===so)Pt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Jt(D){let M=n.get(D),U=D.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==D.depthTexture){let G=D.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),G){let $=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,G.removeEventListener("dispose",$)};G.addEventListener("dispose",$),M.__depthDisposeCallback=$}M.__boundDepthTexture=G}if(D.depthTexture&&!M.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");let G=D.texture.mipmaps;G&&G.length>0?St(M.__webglFramebuffer[0],D):St(M.__webglFramebuffer,D)}else if(U){M.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[G]),M.__webglDepthbuffer[G]===void 0)M.__webglDepthbuffer[G]=i.createRenderbuffer(),kt(M.__webglDepthbuffer[G],D,!1);else{let $=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=M.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,X)}}else{let G=D.texture.mipmaps;if(G&&G.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),kt(M.__webglDepthbuffer,D,!1);else{let $=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,X)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(D,M,U){let G=n.get(D);M!==void 0&&Ct(G.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Jt(D)}function B(D){let M=D.texture,U=n.get(D),G=n.get(M);D.addEventListener("dispose",R);let $=D.textures,X=D.isWebGLCubeRenderTarget===!0,q=$.length>1;if(q||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=M.version,o.memory.textures++),X){U.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(M.mipmaps&&M.mipmaps.length>0){U.__webglFramebuffer[tt]=[];for(let ct=0;ct<M.mipmaps.length;ct++)U.__webglFramebuffer[tt][ct]=i.createFramebuffer()}else U.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){U.__webglFramebuffer=[];for(let tt=0;tt<M.mipmaps.length;tt++)U.__webglFramebuffer[tt]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(q)for(let tt=0,ct=$.length;tt<ct;tt++){let Q=n.get($[tt]);Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Pt(D)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let tt=0;tt<$.length;tt++){let ct=$[tt];U.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[tt]);let Q=r.convert(ct.format,ct.colorSpace),et=r.convert(ct.type),ft=v(ct.internalFormat,Q,et,ct.colorSpace,D.isXRRenderTarget===!0),wt=Ot(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,ft,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,U.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),kt(U.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),At(i.TEXTURE_CUBE_MAP,M);for(let tt=0;tt<6;tt++)if(M.mipmaps&&M.mipmaps.length>0)for(let ct=0;ct<M.mipmaps.length;ct++)Ct(U.__webglFramebuffer[tt][ct],D,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ct);else Ct(U.__webglFramebuffer[tt],D,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);g(M)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(q){for(let tt=0,ct=$.length;tt<ct;tt++){let Q=$[tt],et=n.get(Q),ft=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ft=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,et.__webglTexture),At(ft,Q),Ct(U.__webglFramebuffer,D,Q,i.COLOR_ATTACHMENT0+tt,ft,0),g(Q)&&p(ft)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(tt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,G.__webglTexture),At(tt,M),M.mipmaps&&M.mipmaps.length>0)for(let ct=0;ct<M.mipmaps.length;ct++)Ct(U.__webglFramebuffer[ct],D,M,i.COLOR_ATTACHMENT0,tt,ct);else Ct(U.__webglFramebuffer,D,M,i.COLOR_ATTACHMENT0,tt,0);g(M)&&p(tt),e.unbindTexture()}D.depthBuffer&&Jt(D)}function Ut(D){let M=D.textures;for(let U=0,G=M.length;U<G;U++){let $=M[U];if(g($)){let X=y(D),q=n.get($).__webglTexture;e.bindTexture(X,q),p(X),e.unbindTexture()}}}let ne=[],te=[];function Et(D){if(D.samples>0){if(Pt(D)===!1){let M=D.textures,U=D.width,G=D.height,$=i.COLOR_BUFFER_BIT,X=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=n.get(D),tt=M.length>1;if(tt)for(let Q=0;Q<M.length;Q++)e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,q.__webglMultisampledFramebuffer);let ct=D.texture.mipmaps;ct&&ct.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglFramebuffer);for(let Q=0;Q<M.length;Q++){if(D.resolveDepthBuffer&&(D.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,q.__webglColorRenderbuffer[Q]);let et=n.get(M[Q]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,et,0)}i.blitFramebuffer(0,0,U,G,0,0,U,G,$,i.NEAREST),l===!0&&(ne.length=0,te.length=0,ne.push(i.COLOR_ATTACHMENT0+Q),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ne.push(X),te.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,te)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let Q=0;Q<M.length;Q++){e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,q.__webglColorRenderbuffer[Q]);let et=n.get(M[Q]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let M=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ot(D){return Math.min(s.maxSamples,D.samples)}function Pt(D){let M=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function $t(D){let M=o.render.frame;h.get(D)!==M&&(h.set(D,M),D.update())}function ee(D,M){let U=D.colorSpace,G=D.format,$=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||U!==Qs&&U!==Gi&&(Ie.getTransfer(U)===ke?(G!==Kn||$!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),M}function ye(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=V,this.setTexture2D=k,this.setTexture2DArray=H,this.setTexture3D=Y,this.setTextureCube=N,this.rebindTextures=ue,this.setupRenderTarget=B,this.updateRenderTargetMipmap=Ut,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=Pt}function F_(i,t){function e(n,s=Gi){let r,o=Ie.getTransfer(s);if(n===di)return i.UNSIGNED_BYTE;if(n===Xc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zh)return i.BYTE;if(n===Jh)return i.SHORT;if(n===no)return i.UNSIGNED_SHORT;if(n===Wc)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===wi)return i.FLOAT;if(n===Ki)return i.HALF_FLOAT;if(n===jh)return i.ALPHA;if(n===Qh)return i.RGB;if(n===Kn)return i.RGBA;if(n===Gr)return i.DEPTH_COMPONENT;if(n===so)return i.DEPTH_STENCIL;if(n===ro)return i.RED;if(n===Yc)return i.RED_INTEGER;if(n===tu)return i.RG;if(n===Zc)return i.RG_INTEGER;if(n===Jc)return i.RGBA_INTEGER;if(n===da||n===pa||n===ma||n===ga)if(o===ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$c||n===Kc||n===jc||n===Qc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tl||n===el||n===nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tl||n===el)return o===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===il)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ol)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===al)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ll)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ul)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ml)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xl||n===_l||n===vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xl)return o===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yl||n===Ml||n===bl||n===Sl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===io?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var N_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O_=`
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

}`,bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new qo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Oe({vertexShader:N_,fragmentShader:O_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new Le(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Su=class extends hs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new bu,p={},y=e.getContextAttributes(),v=null,_=null,b=[],E=[],R=new Dt,P=null,w=new gn;w.viewport=new Te;let T=new gn;T.viewport=new Te;let F=[w,T],V=new Pc,I=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let lt=b[K];return lt===void 0&&(lt=new Zr,b[K]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(K){let lt=b[K];return lt===void 0&&(lt=new Zr,b[K]=lt),lt.getGripSpace()},this.getHand=function(K){let lt=b[K];return lt===void 0&&(lt=new Zr,b[K]=lt),lt.getHandSpace()};function k(K){let lt=E.indexOf(K.inputSource);if(lt===-1)return;let Ct=b[lt];Ct!==void 0&&(Ct.update(K.inputSource,K.frame,c||o),Ct.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Y);for(let K=0;K<b.length;K++){let lt=E[K];lt!==null&&(E[K]=null,b[K].disconnect(lt))}I=null,L=null,g.reset();for(let K in p)delete p[K];t.setRenderTarget(v),d=null,f=null,u=null,s=null,_=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Y),y.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,kt=null,St=null;y.depth&&(St=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=y.stencil?so:Gr,kt=y.stencil?io:$i);let Jt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Jt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new si(f.textureWidth,f.textureHeight,{format:Kn,type:di,depthTexture:new sr(f.textureWidth,f.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Ct={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new si(d.framebufferWidth,d.framebufferHeight,{format:Kn,type:di,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),pt.setContext(s),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(K){for(let lt=0;lt<K.removed.length;lt++){let Ct=K.removed[lt],kt=E.indexOf(Ct);kt>=0&&(E[kt]=null,b[kt].disconnect(Ct))}for(let lt=0;lt<K.added.length;lt++){let Ct=K.added[lt],kt=E.indexOf(Ct);if(kt===-1){for(let Jt=0;Jt<b.length;Jt++)if(Jt>=E.length){E.push(Ct),kt=Jt;break}else if(E[Jt]===null){E[Jt]=Ct,kt=Jt;break}if(kt===-1)break}let St=b[kt];St&&St.connect(Ct)}}let N=new z,rt=new z;function ht(K,lt,Ct){N.setFromMatrixPosition(lt.matrixWorld),rt.setFromMatrixPosition(Ct.matrixWorld);let kt=N.distanceTo(rt),St=lt.projectionMatrix.elements,Jt=Ct.projectionMatrix.elements,ue=St[14]/(St[10]-1),B=St[14]/(St[10]+1),Ut=(St[9]+1)/St[5],ne=(St[9]-1)/St[5],te=(St[8]-1)/St[0],Et=(Jt[8]+1)/Jt[0],Ot=ue*te,Pt=ue*Et,$t=kt/(-te+Et),ee=$t*-te;if(lt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ee),K.translateZ($t),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),St[10]===-1)K.projectionMatrix.copy(lt.projectionMatrix),K.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let ye=ue+$t,D=B+$t,M=Ot-ee,U=Pt+(kt-ee),G=Ut*B/D*ye,$=ne*B/D*ye;K.projectionMatrix.makePerspective(M,U,G,$,ye,D),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ut(K,lt){lt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(lt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let lt=K.near,Ct=K.far;g.texture!==null&&(g.depthNear>0&&(lt=g.depthNear),g.depthFar>0&&(Ct=g.depthFar)),V.near=T.near=w.near=lt,V.far=T.far=w.far=Ct,(I!==V.near||L!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),I=V.near,L=V.far),V.layers.mask=K.layers.mask|6,w.layers.mask=V.layers.mask&3,T.layers.mask=V.layers.mask&5;let kt=K.parent,St=V.cameras;ut(V,kt);for(let Jt=0;Jt<St.length;Jt++)ut(St[Jt],kt);St.length===2?ht(V,w,T):V.projectionMatrix.copy(w.projectionMatrix),At(K,V,kt)};function At(K,lt,Ct){Ct===null?K.matrix.copy(lt.matrixWorld):(K.matrix.copy(Ct.matrixWorld),K.matrix.invert(),K.matrix.multiply(lt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(lt.projectionMatrix),K.projectionMatrixInverse.copy(lt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Wr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(V)},this.getCameraTexture=function(K){return p[K]};let It=null;function Yt(K,lt){if(h=lt.getViewerPose(c||o),m=lt,h!==null){let Ct=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let kt=!1;Ct.length!==V.cameras.length&&(V.cameras.length=0,kt=!0);for(let B=0;B<Ct.length;B++){let Ut=Ct[B],ne=null;if(d!==null)ne=d.getViewport(Ut);else{let Et=u.getViewSubImage(f,Ut);ne=Et.viewport,B===0&&(t.setRenderTargetTextures(_,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(_))}let te=F[B];te===void 0&&(te=new gn,te.layers.enable(B),te.viewport=new Te,F[B]=te),te.matrix.fromArray(Ut.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Ut.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(ne.x,ne.y,ne.width,ne.height),B===0&&(V.matrix.copy(te.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),kt===!0&&V.cameras.push(te)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let B=u.getDepthInformation(Ct[0]);B&&B.isValid&&B.texture&&g.init(B,s.renderState)}if(St&&St.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let B=0;B<Ct.length;B++){let Ut=Ct[B].camera;if(Ut){let ne=p[Ut];ne||(ne=new qo,p[Ut]=ne);let te=u.getCameraImage(Ut);ne.sourceTexture=te}}}}for(let Ct=0;Ct<b.length;Ct++){let kt=E[Ct],St=b[Ct];kt!==null&&St!==void 0&&St.update(kt,lt,c||o)}It&&It(K,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),m=null}let pt=new nd;pt.setAnimationLoop(Yt),this.setAnimationLoop=function(K){It=K},this.dispose=function(){}}},dr=new rn,z_=new he;function B_(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,ru(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Un&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Un&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),v=y.envMap,_=y.envMapRotation;v&&(g.envMap.value=v,dr.copy(_),dr.x*=-1,dr.y*=-1,dr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),g.envMapRotation.value.setFromMatrix4(z_.makeRotationFromEuler(dr)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Un&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function k_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let _=v.program;n.uniformBlockBinding(y,_)}function c(y,v){let _=s[y.id];_===void 0&&(m(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",g));let b=v.program;n.updateUBOMapping(y,b);let E=t.render.frame;r[y.id]!==E&&(f(y),r[y.id]=E)}function h(y){let v=u();y.__bindingPointIndex=v;let _=i.createBuffer(),b=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,b,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=s[y.id],_=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,R=_.length;E<R;E++){let P=Array.isArray(_[E])?_[E]:[_[E]];for(let w=0,T=P.length;w<T;w++){let F=P[w];if(d(F,E,w,b)===!0){let V=F.__offset,I=Array.isArray(F.value)?F.value:[F.value],L=0;for(let k=0;k<I.length;k++){let H=I[k],Y=x(H);typeof H=="number"||typeof H=="boolean"?(F.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,V+L,F.__data)):H.isMatrix3?(F.__data[0]=H.elements[0],F.__data[1]=H.elements[1],F.__data[2]=H.elements[2],F.__data[3]=0,F.__data[4]=H.elements[3],F.__data[5]=H.elements[4],F.__data[6]=H.elements[5],F.__data[7]=0,F.__data[8]=H.elements[6],F.__data[9]=H.elements[7],F.__data[10]=H.elements[8],F.__data[11]=0):(H.toArray(F.__data,L),L+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,v,_,b){let E=y.value,R=v+"_"+_;if(b[R]===void 0)return typeof E=="number"||typeof E=="boolean"?b[R]=E:b[R]=E.clone(),!0;{let P=b[R];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return b[R]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function m(y){let v=y.uniforms,_=0,b=16;for(let R=0,P=v.length;R<P;R++){let w=Array.isArray(v[R])?v[R]:[v[R]];for(let T=0,F=w.length;T<F;T++){let V=w[T],I=Array.isArray(V.value)?V.value:[V.value];for(let L=0,k=I.length;L<k;L++){let H=I[L],Y=x(H),N=_%b,rt=N%Y.boundary,ht=N+rt;_+=rt,ht!==0&&b-ht<Y.storage&&(_+=b-ht),V.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=_,_+=Y.storage}}}let E=_%b;return E>0&&(_+=b-E),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function g(y){let v=y.target;v.removeEventListener("dispose",g);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Rl=class{constructor(t={}){let{canvas:e=Sf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ms,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,b=!1;this._outputColorSpace=nn;let E=0,R=0,P=null,w=-1,T=null,F=new Te,V=new Te,I=null,L=new Kt(0),k=0,H=e.width,Y=e.height,N=1,rt=null,ht=null,ut=new Te(0,0,H,Y),At=new Te(0,0,H,Y),It=!1,Yt=new $r,pt=!1,K=!1,lt=new he,Ct=new z,kt=new Te,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function ue(){return P===null?N:1}let B=n;function Ut(C,J){return e.getContext(C,J)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Lt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),B===null){let J="webgl2";if(B=Ut(J,C),B===null)throw Ut(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ne,te,Et,Ot,Pt,$t,ee,ye,D,M,U,G,$,X,q,tt,ct,Q,et,ft,wt,Tt,vt,Wt;function W(){ne=new sx(B),ne.init(),Tt=new F_(B,ne),te=new K1(B,ne,t,Tt),Et=new D_(B,ne),te.reversedDepthBuffer&&f&&Et.buffers.depth.setReversed(!0),Ot=new ax(B),Pt=new y_,$t=new U_(B,ne,Et,Pt,te,Tt,Ot),ee=new Q1(_),ye=new ix(_),D=new dm(B),vt=new J1(B,D),M=new rx(B,D,Ot,vt),U=new lx(B,M,D,Ot),et=new cx(B,te,$t),tt=new j1(Pt),G=new v_(_,ee,ye,ne,te,vt,tt),$=new B_(_,Pt),X=new b_,q=new C_(ne),Q=new Z1(_,ee,ye,Et,U,d,l),ct=new P_(_,U,te),Wt=new k_(B,Ot,te,Et),ft=new $1(B,ne,Ot),wt=new ox(B,ne,Ot),Ot.programs=G.programs,_.capabilities=te,_.extensions=ne,_.properties=Pt,_.renderLists=X,_.shadowMap=ct,_.state=Et,_.info=Ot}W();let bt=new Su(_,B);this.xr=bt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let C=ne.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ne.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(C){C!==void 0&&(N=C,this.setSize(H,Y,!1))},this.getSize=function(C){return C.set(H,Y)},this.setSize=function(C,J,nt=!0){if(bt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=C,Y=J,e.width=Math.floor(C*N),e.height=Math.floor(J*N),nt===!0&&(e.style.width=C+"px",e.style.height=J+"px"),this.setViewport(0,0,C,J)},this.getDrawingBufferSize=function(C){return C.set(H*N,Y*N).floor()},this.setDrawingBufferSize=function(C,J,nt){H=C,Y=J,N=nt,e.width=Math.floor(C*nt),e.height=Math.floor(J*nt),this.setViewport(0,0,C,J)},this.getCurrentViewport=function(C){return C.copy(F)},this.getViewport=function(C){return C.copy(ut)},this.setViewport=function(C,J,nt,it){C.isVector4?ut.set(C.x,C.y,C.z,C.w):ut.set(C,J,nt,it),Et.viewport(F.copy(ut).multiplyScalar(N).round())},this.getScissor=function(C){return C.copy(At)},this.setScissor=function(C,J,nt,it){C.isVector4?At.set(C.x,C.y,C.z,C.w):At.set(C,J,nt,it),Et.scissor(V.copy(At).multiplyScalar(N).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(C){Et.setScissorTest(It=C)},this.setOpaqueSort=function(C){rt=C},this.setTransparentSort=function(C){ht=C},this.getClearColor=function(C){return C.copy(Q.getClearColor())},this.setClearColor=function(){Q.setClearColor(...arguments)},this.getClearAlpha=function(){return Q.getClearAlpha()},this.setClearAlpha=function(){Q.setClearAlpha(...arguments)},this.clear=function(C=!0,J=!0,nt=!0){let it=0;if(C){let j=!1;if(P!==null){let yt=P.texture.format;j=yt===Jc||yt===Zc||yt===Yc}if(j){let yt=P.texture.type,Ft=yt===di||yt===$i||yt===no||yt===io||yt===Xc||yt===qc,Xt=Q.getClearColor(),Bt=Q.getClearAlpha(),se=Xt.r,re=Xt.g,jt=Xt.b;Ft?(m[0]=se,m[1]=re,m[2]=jt,m[3]=Bt,B.clearBufferuiv(B.COLOR,0,m)):(x[0]=se,x[1]=re,x[2]=jt,x[3]=Bt,B.clearBufferiv(B.COLOR,0,x))}else it|=B.COLOR_BUFFER_BIT}J&&(it|=B.DEPTH_BUFFER_BIT),nt&&(it|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Q.dispose(),X.dispose(),q.dispose(),Pt.dispose(),ee.dispose(),ye.dispose(),U.dispose(),vt.dispose(),Wt.dispose(),G.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",hn),bt.removeEventListener("sessionend",Fe),ze.stop()};function Lt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Nt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let C=Ot.autoReset,J=ct.enabled,nt=ct.autoUpdate,it=ct.needsUpdate,j=ct.type;W(),Ot.autoReset=C,ct.enabled=J,ct.autoUpdate=nt,ct.needsUpdate=it,ct.type=j}function Mt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function dt(C){let J=C.target;J.removeEventListener("dispose",dt),Vt(J)}function Vt(C){ie(C),Pt.remove(C)}function ie(C){let J=Pt.get(C).programs;J!==void 0&&(J.forEach(function(nt){G.releaseProgram(nt)}),C.isShaderMaterial&&G.releaseShaderCache(C))}this.renderBufferDirect=function(C,J,nt,it,j,yt){J===null&&(J=St);let Ft=j.isMesh&&j.matrixWorld.determinant()<0,Xt=Nn(C,J,nt,it,j);Et.setMaterial(it,Ft);let Bt=nt.index,se=1;if(it.wireframe===!0){if(Bt=M.getWireframeAttribute(nt),Bt===void 0)return;se=2}let re=nt.drawRange,jt=nt.attributes.position,pe=re.start*se,be=(re.start+re.count)*se;yt!==null&&(pe=Math.max(pe,yt.start*se),be=Math.min(be,(yt.start+yt.count)*se)),Bt!==null?(pe=Math.max(pe,0),be=Math.min(be,Bt.count)):jt!=null&&(pe=Math.max(pe,0),be=Math.min(be,jt.count));let Ve=be-pe;if(Ve<0||Ve===1/0)return;vt.setup(j,it,Xt,nt,Bt);let Ne,Ce=ft;if(Bt!==null&&(Ne=D.get(Bt),Ce=wt,Ce.setIndex(Ne)),j.isMesh)it.wireframe===!0?(Et.setLineWidth(it.wireframeLinewidth*ue()),Ce.setMode(B.LINES)):Ce.setMode(B.TRIANGLES);else if(j.isLine){let Qt=it.linewidth;Qt===void 0&&(Qt=1),Et.setLineWidth(Qt*ue()),j.isLineSegments?Ce.setMode(B.LINES):j.isLineLoop?Ce.setMode(B.LINE_LOOP):Ce.setMode(B.LINE_STRIP)}else j.isPoints?Ce.setMode(B.POINTS):j.isSprite&&Ce.setMode(B.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Xr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ce.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))Ce.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Qt=j._multiDrawStarts,Ht=j._multiDrawCounts,Me=j._multiDrawCount,Pn=Bt?D.get(Bt).bytesPerElement:1,Ci=Pt.get(it).currentProgram.getUniforms();for(let Je=0;Je<Me;Je++)Ci.setValue(B,"_gl_DrawID",Je),Ce.render(Qt[Je]/Pn,Ht[Je])}else if(j.isInstancedMesh)Ce.renderInstances(pe,Ve,j.count);else if(nt.isInstancedBufferGeometry){let Qt=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Ht=Math.min(nt.instanceCount,Qt);Ce.renderInstances(pe,Ve,Ht)}else Ce.render(pe,Ve)};function ge(C,J,nt){C.transparent===!0&&C.side===$e&&C.forceSinglePass===!1?(C.side=Un,C.needsUpdate=!0,Ze(C,J,nt),C.side=ls,C.needsUpdate=!0,Ze(C,J,nt),C.side=$e):Ze(C,J,nt)}this.compile=function(C,J,nt=null){nt===null&&(nt=C),p=q.get(nt),p.init(J),v.push(p),nt.traverseVisible(function(j){j.isLight&&j.layers.test(J.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),C!==nt&&C.traverseVisible(function(j){j.isLight&&j.layers.test(J.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let it=new Set;return C.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let yt=j.material;if(yt)if(Array.isArray(yt))for(let Ft=0;Ft<yt.length;Ft++){let Xt=yt[Ft];ge(Xt,nt,j),it.add(Xt)}else ge(yt,nt,j),it.add(yt)}),p=v.pop(),it},this.compileAsync=function(C,J,nt=null){let it=this.compile(C,J,nt);return new Promise(j=>{function yt(){if(it.forEach(function(Ft){Pt.get(Ft).currentProgram.isReady()&&it.delete(Ft)}),it.size===0){j(C);return}setTimeout(yt,10)}ne.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let ae=null;function Ue(C){ae&&ae(C)}function hn(){ze.stop()}function Fe(){ze.start()}let ze=new nd;ze.setAnimationLoop(Ue),typeof self<"u"&&ze.setContext(self),this.setAnimationLoop=function(C){ae=C,bt.setAnimationLoop(C),C===null?ze.stop():ze.start()},bt.addEventListener("sessionstart",hn),bt.addEventListener("sessionend",Fe),this.render=function(C,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(J),J=bt.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,J,P),p=q.get(C,v.length),p.init(J),v.push(p),lt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),Yt.setFromProjectionMatrix(lt,Ni,J.reversedDepth),K=this.localClippingEnabled,pt=tt.init(this.clippingPlanes,K),g=X.get(C,y.length),g.init(),y.push(g),bt.enabled===!0&&bt.isPresenting===!0){let yt=_.xr.getDepthSensingMesh();yt!==null&&Cn(yt,J,-1/0,_.sortObjects)}Cn(C,J,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(rt,ht),Jt=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,Jt&&Q.addToRenderList(g,C),this.info.render.frame++,pt===!0&&tt.beginShadows();let nt=p.state.shadowsArray;ct.render(nt,C,J),pt===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let it=g.opaque,j=g.transmissive;if(p.setupLights(),J.isArrayCamera){let yt=J.cameras;if(j.length>0)for(let Ft=0,Xt=yt.length;Ft<Xt;Ft++){let Bt=yt[Ft];Wi(it,j,C,Bt)}Jt&&Q.render(C);for(let Ft=0,Xt=yt.length;Ft<Xt;Ft++){let Bt=yt[Ft];je(g,C,Bt,Bt.viewport)}}else j.length>0&&Wi(it,j,C,J),Jt&&Q.render(C),je(g,C,J);P!==null&&R===0&&($t.updateMultisampleRenderTarget(P),$t.updateRenderTargetMipmap(P)),C.isScene===!0&&C.onAfterRender(_,C,J),vt.resetDefaultState(),w=-1,T=null,v.pop(),v.length>0?(p=v[v.length-1],pt===!0&&tt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Cn(C,J,nt,it){if(C.visible===!1)return;if(C.layers.test(J.layers)){if(C.isGroup)nt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(J);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Yt.intersectsSprite(C)){it&&kt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(lt);let Ft=U.update(C),Xt=C.material;Xt.visible&&g.push(C,Ft,Xt,nt,kt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Yt.intersectsObject(C))){let Ft=U.update(C),Xt=C.material;if(it&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),kt.copy(C.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),kt.copy(Ft.boundingSphere.center)),kt.applyMatrix4(C.matrixWorld).applyMatrix4(lt)),Array.isArray(Xt)){let Bt=Ft.groups;for(let se=0,re=Bt.length;se<re;se++){let jt=Bt[se],pe=Xt[jt.materialIndex];pe&&pe.visible&&g.push(C,Ft,pe,nt,kt.z,jt)}}else Xt.visible&&g.push(C,Ft,Xt,nt,kt.z,null)}}let yt=C.children;for(let Ft=0,Xt=yt.length;Ft<Xt;Ft++)Cn(yt[Ft],J,nt,it)}function je(C,J,nt,it){let j=C.opaque,yt=C.transmissive,Ft=C.transparent;p.setupLightsView(nt),pt===!0&&tt.setGlobalState(_.clippingPlanes,nt),it&&Et.viewport(F.copy(it)),j.length>0&&ni(j,J,nt),yt.length>0&&ni(yt,J,nt),Ft.length>0&&ni(Ft,J,nt),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Wi(C,J,nt,it){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[it.id]===void 0&&(p.state.transmissionRenderTarget[it.id]=new si(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?Ki:di,minFilter:$n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ie.workingColorSpace}));let yt=p.state.transmissionRenderTarget[it.id],Ft=it.viewport||F;yt.setSize(Ft.z*_.transmissionResolutionScale,Ft.w*_.transmissionResolutionScale);let Xt=_.getRenderTarget(),Bt=_.getActiveCubeFace(),se=_.getActiveMipmapLevel();_.setRenderTarget(yt),_.getClearColor(L),k=_.getClearAlpha(),k<1&&_.setClearColor(16777215,.5),_.clear(),Jt&&Q.render(nt);let re=_.toneMapping;_.toneMapping=ms;let jt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),p.setupLightsView(it),pt===!0&&tt.setGlobalState(_.clippingPlanes,it),ni(C,nt,it),$t.updateMultisampleRenderTarget(yt),$t.updateRenderTargetMipmap(yt),ne.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let be=0,Ve=J.length;be<Ve;be++){let Ne=J[be],Ce=Ne.object,Qt=Ne.geometry,Ht=Ne.material,Me=Ne.group;if(Ht.side===$e&&Ce.layers.test(it.layers)){let Pn=Ht.side;Ht.side=Un,Ht.needsUpdate=!0,Ws(Ce,nt,it,Qt,Ht,Me),Ht.side=Pn,Ht.needsUpdate=!0,pe=!0}}pe===!0&&($t.updateMultisampleRenderTarget(yt),$t.updateRenderTargetMipmap(yt))}_.setRenderTarget(Xt,Bt,se),_.setClearColor(L,k),jt!==void 0&&(it.viewport=jt),_.toneMapping=re}function ni(C,J,nt){let it=J.isScene===!0?J.overrideMaterial:null;for(let j=0,yt=C.length;j<yt;j++){let Ft=C[j],Xt=Ft.object,Bt=Ft.geometry,se=Ft.group,re=Ft.material;re.allowOverride===!0&&it!==null&&(re=it),Xt.layers.test(nt.layers)&&Ws(Xt,J,nt,Bt,re,se)}}function Ws(C,J,nt,it,j,yt){C.onBeforeRender(_,J,nt,it,j,yt),C.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),j.onBeforeRender(_,J,nt,it,C,yt),j.transparent===!0&&j.side===$e&&j.forceSinglePass===!1?(j.side=Un,j.needsUpdate=!0,_.renderBufferDirect(nt,J,it,j,C,yt),j.side=ls,j.needsUpdate=!0,_.renderBufferDirect(nt,J,it,j,C,yt),j.side=$e):_.renderBufferDirect(nt,J,it,j,C,yt),C.onAfterRender(_,J,nt,it,j,yt)}function Ze(C,J,nt){J.isScene!==!0&&(J=St);let it=Pt.get(C),j=p.state.lights,yt=p.state.shadowsArray,Ft=j.state.version,Xt=G.getParameters(C,j.state,yt,J,nt),Bt=G.getProgramCacheKey(Xt),se=it.programs;it.environment=C.isMeshStandardMaterial?J.environment:null,it.fog=J.fog,it.envMap=(C.isMeshStandardMaterial?ye:ee).get(C.envMap||it.environment),it.envMapRotation=it.environment!==null&&C.envMap===null?J.environmentRotation:C.envMapRotation,se===void 0&&(C.addEventListener("dispose",dt),se=new Map,it.programs=se);let re=se.get(Bt);if(re!==void 0){if(it.currentProgram===re&&it.lightsStateVersion===Ft)return In(C,Xt),re}else Xt.uniforms=G.getUniforms(C),C.onBeforeCompile(Xt,_),re=G.acquireProgram(Xt,Bt),se.set(Bt,re),it.uniforms=Xt.uniforms;let jt=it.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(jt.clippingPlanes=tt.uniform),In(C,Xt),it.needsLights=Xs(C),it.lightsStateVersion=Ft,it.needsLights&&(jt.ambientLightColor.value=j.state.ambient,jt.lightProbe.value=j.state.probe,jt.directionalLights.value=j.state.directional,jt.directionalLightShadows.value=j.state.directionalShadow,jt.spotLights.value=j.state.spot,jt.spotLightShadows.value=j.state.spotShadow,jt.rectAreaLights.value=j.state.rectArea,jt.ltc_1.value=j.state.rectAreaLTC1,jt.ltc_2.value=j.state.rectAreaLTC2,jt.pointLights.value=j.state.point,jt.pointLightShadows.value=j.state.pointShadow,jt.hemisphereLights.value=j.state.hemi,jt.directionalShadowMap.value=j.state.directionalShadowMap,jt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,jt.spotShadowMap.value=j.state.spotShadowMap,jt.spotLightMatrix.value=j.state.spotLightMatrix,jt.spotLightMap.value=j.state.spotLightMap,jt.pointShadowMap.value=j.state.pointShadowMap,jt.pointShadowMatrix.value=j.state.pointShadowMatrix),it.currentProgram=re,it.uniformsList=null,re}function Rn(C){if(C.uniformsList===null){let J=C.currentProgram.getUniforms();C.uniformsList=lo.seqWithValue(J.seq,C.uniforms)}return C.uniformsList}function In(C,J){let nt=Pt.get(C);nt.outputColorSpace=J.outputColorSpace,nt.batching=J.batching,nt.batchingColor=J.batchingColor,nt.instancing=J.instancing,nt.instancingColor=J.instancingColor,nt.instancingMorph=J.instancingMorph,nt.skinning=J.skinning,nt.morphTargets=J.morphTargets,nt.morphNormals=J.morphNormals,nt.morphColors=J.morphColors,nt.morphTargetsCount=J.morphTargetsCount,nt.numClippingPlanes=J.numClippingPlanes,nt.numIntersection=J.numClipIntersection,nt.vertexAlphas=J.vertexAlphas,nt.vertexTangents=J.vertexTangents,nt.toneMapping=J.toneMapping}function Nn(C,J,nt,it,j){J.isScene!==!0&&(J=St),$t.resetTextureUnits();let yt=J.fog,Ft=it.isMeshStandardMaterial?J.environment:null,Xt=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Qs,Bt=(it.isMeshStandardMaterial?ye:ee).get(it.envMap||Ft),se=it.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,re=!!nt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),jt=!!nt.morphAttributes.position,pe=!!nt.morphAttributes.normal,be=!!nt.morphAttributes.color,Ve=ms;it.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ve=_.toneMapping);let Ne=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Ce=Ne!==void 0?Ne.length:0,Qt=Pt.get(it),Ht=p.state.lights;if(pt===!0&&(K===!0||C!==T)){let S=C===T&&it.id===w;tt.setState(it,C,S)}let Me=!1;it.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==Ht.state.version||Qt.outputColorSpace!==Xt||j.isBatchedMesh&&Qt.batching===!1||!j.isBatchedMesh&&Qt.batching===!0||j.isBatchedMesh&&Qt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Qt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Qt.instancing===!1||!j.isInstancedMesh&&Qt.instancing===!0||j.isSkinnedMesh&&Qt.skinning===!1||!j.isSkinnedMesh&&Qt.skinning===!0||j.isInstancedMesh&&Qt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Qt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Qt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Qt.instancingMorph===!1&&j.morphTexture!==null||Qt.envMap!==Bt||it.fog===!0&&Qt.fog!==yt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==tt.numPlanes||Qt.numIntersection!==tt.numIntersection)||Qt.vertexAlphas!==se||Qt.vertexTangents!==re||Qt.morphTargets!==jt||Qt.morphNormals!==pe||Qt.morphColors!==be||Qt.toneMapping!==Ve||Qt.morphTargetsCount!==Ce)&&(Me=!0):(Me=!0,Qt.__version=it.version);let Pn=Qt.currentProgram;Me===!0&&(Pn=Ze(it,J,j));let Ci=!1,Je=!1,un=!1,we=Pn.getUniforms(),bn=Qt.uniforms;if(Et.useProgram(Pn.program)&&(Ci=!0,Je=!0,un=!0),it.id!==w&&(w=it.id,Je=!0),Ci||T!==C){Et.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),we.setValue(B,"projectionMatrix",C.projectionMatrix),we.setValue(B,"viewMatrix",C.matrixWorldInverse);let A=we.map.cameraPosition;A!==void 0&&A.setValue(B,Ct.setFromMatrixPosition(C.matrixWorld)),te.logarithmicDepthBuffer&&we.setValue(B,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&we.setValue(B,"isOrthographic",C.isOrthographicCamera===!0),T!==C&&(T=C,Je=!0,un=!0)}if(j.isSkinnedMesh){we.setOptional(B,j,"bindMatrix"),we.setOptional(B,j,"bindMatrixInverse");let S=j.skeleton;S&&(S.boneTexture===null&&S.computeBoneTexture(),we.setValue(B,"boneTexture",S.boneTexture,$t))}j.isBatchedMesh&&(we.setOptional(B,j,"batchingTexture"),we.setValue(B,"batchingTexture",j._matricesTexture,$t),we.setOptional(B,j,"batchingIdTexture"),we.setValue(B,"batchingIdTexture",j._indirectTexture,$t),we.setOptional(B,j,"batchingColorTexture"),j._colorsTexture!==null&&we.setValue(B,"batchingColorTexture",j._colorsTexture,$t));let We=nt.morphAttributes;if((We.position!==void 0||We.normal!==void 0||We.color!==void 0)&&et.update(j,nt,Pn),(Je||Qt.receiveShadow!==j.receiveShadow)&&(Qt.receiveShadow=j.receiveShadow,we.setValue(B,"receiveShadow",j.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(bn.envMap.value=Bt,bn.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&J.environment!==null&&(bn.envMapIntensity.value=J.environmentIntensity),Je&&(we.setValue(B,"toneMappingExposure",_.toneMappingExposure),Qt.needsLights&&Ms(bn,un),yt&&it.fog===!0&&$.refreshFogUniforms(bn,yt),$.refreshMaterialUniforms(bn,it,N,Y,p.state.transmissionRenderTarget[C.id]),lo.upload(B,Rn(Qt),bn,$t)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(lo.upload(B,Rn(Qt),bn,$t),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&we.setValue(B,"center",j.center),we.setValue(B,"modelViewMatrix",j.modelViewMatrix),we.setValue(B,"normalMatrix",j.normalMatrix),we.setValue(B,"modelMatrix",j.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let S=it.uniformsGroups;for(let A=0,O=S.length;A<O;A++){let Z=S[A];Wt.update(Z,Pn),Wt.bind(Z,Pn)}}return Pn}function Ms(C,J){C.ambientLightColor.needsUpdate=J,C.lightProbe.needsUpdate=J,C.directionalLights.needsUpdate=J,C.directionalLightShadows.needsUpdate=J,C.pointLights.needsUpdate=J,C.pointLightShadows.needsUpdate=J,C.spotLights.needsUpdate=J,C.spotLightShadows.needsUpdate=J,C.rectAreaLights.needsUpdate=J,C.hemisphereLights.needsUpdate=J}function Xs(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(C,J,nt){let it=Pt.get(C);it.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),Pt.get(C.texture).__webglTexture=J,Pt.get(C.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:nt,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,J){let nt=Pt.get(C);nt.__webglFramebuffer=J,nt.__useDefaultFramebuffer=J===void 0};let vr=B.createFramebuffer();this.setRenderTarget=function(C,J=0,nt=0){P=C,E=J,R=nt;let it=!0,j=null,yt=!1,Ft=!1;if(C){let Bt=Pt.get(C);if(Bt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(B.FRAMEBUFFER,null),it=!1;else if(Bt.__webglFramebuffer===void 0)$t.setupRenderTarget(C);else if(Bt.__hasExternalTextures)$t.rebindTextures(C,Pt.get(C.texture).__webglTexture,Pt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let jt=C.depthTexture;if(Bt.__boundDepthTexture!==jt){if(jt!==null&&Pt.has(jt)&&(C.width!==jt.image.width||C.height!==jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(C)}}let se=C.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(Ft=!0);let re=Pt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(re[J])?j=re[J][nt]:j=re[J],yt=!0):C.samples>0&&$t.useMultisampledRTT(C)===!1?j=Pt.get(C).__webglMultisampledFramebuffer:Array.isArray(re)?j=re[nt]:j=re,F.copy(C.viewport),V.copy(C.scissor),I=C.scissorTest}else F.copy(ut).multiplyScalar(N).floor(),V.copy(At).multiplyScalar(N).floor(),I=It;if(nt!==0&&(j=vr),Et.bindFramebuffer(B.FRAMEBUFFER,j)&&it&&Et.drawBuffers(C,j),Et.viewport(F),Et.scissor(V),Et.setScissorTest(I),yt){let Bt=Pt.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+J,Bt.__webglTexture,nt)}else if(Ft){let Bt=J;for(let se=0;se<C.textures.length;se++){let re=Pt.get(C.textures[se]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+se,re.__webglTexture,nt,Bt)}}else if(C!==null&&nt!==0){let Bt=Pt.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Bt.__webglTexture,nt)}w=-1},this.readRenderTargetPixels=function(C,J,nt,it,j,yt,Ft,Xt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Pt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ft!==void 0&&(Bt=Bt[Ft]),Bt){Et.bindFramebuffer(B.FRAMEBUFFER,Bt);try{let se=C.textures[Xt],re=se.format,jt=se.type;if(!te.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=C.width-it&&nt>=0&&nt<=C.height-j&&(C.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Xt),B.readPixels(J,nt,it,j,Tt.convert(re),Tt.convert(jt),yt))}finally{let se=P!==null?Pt.get(P).__webglFramebuffer:null;Et.bindFramebuffer(B.FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(C,J,nt,it,j,yt,Ft,Xt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Pt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ft!==void 0&&(Bt=Bt[Ft]),Bt)if(J>=0&&J<=C.width-it&&nt>=0&&nt<=C.height-j){Et.bindFramebuffer(B.FRAMEBUFFER,Bt);let se=C.textures[Xt],re=se.format,jt=se.type;if(!te.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,pe),B.bufferData(B.PIXEL_PACK_BUFFER,yt.byteLength,B.STREAM_READ),C.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Xt),B.readPixels(J,nt,it,j,Tt.convert(re),Tt.convert(jt),0);let be=P!==null?Pt.get(P).__webglFramebuffer:null;Et.bindFramebuffer(B.FRAMEBUFFER,be);let Ve=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await wf(B,Ve,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,pe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,yt),B.deleteBuffer(pe),B.deleteSync(Ve),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,J=null,nt=0){let it=Math.pow(2,-nt),j=Math.floor(C.image.width*it),yt=Math.floor(C.image.height*it),Ft=J!==null?J.x:0,Xt=J!==null?J.y:0;$t.setTexture2D(C,0),B.copyTexSubImage2D(B.TEXTURE_2D,nt,0,0,Ft,Xt,j,yt),Et.unbindTexture()};let Qe=B.createFramebuffer(),Gn=B.createFramebuffer();this.copyTextureToTexture=function(C,J,nt=null,it=null,j=0,yt=null){yt===null&&(j!==0?(Xr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),yt=j,j=0):yt=0);let Ft,Xt,Bt,se,re,jt,pe,be,Ve,Ne=C.isCompressedTexture?C.mipmaps[yt]:C.image;if(nt!==null)Ft=nt.max.x-nt.min.x,Xt=nt.max.y-nt.min.y,Bt=nt.isBox3?nt.max.z-nt.min.z:1,se=nt.min.x,re=nt.min.y,jt=nt.isBox3?nt.min.z:0;else{let We=Math.pow(2,-j);Ft=Math.floor(Ne.width*We),Xt=Math.floor(Ne.height*We),C.isDataArrayTexture?Bt=Ne.depth:C.isData3DTexture?Bt=Math.floor(Ne.depth*We):Bt=1,se=0,re=0,jt=0}it!==null?(pe=it.x,be=it.y,Ve=it.z):(pe=0,be=0,Ve=0);let Ce=Tt.convert(J.format),Qt=Tt.convert(J.type),Ht;J.isData3DTexture?($t.setTexture3D(J,0),Ht=B.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?($t.setTexture2DArray(J,0),Ht=B.TEXTURE_2D_ARRAY):($t.setTexture2D(J,0),Ht=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,J.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,J.unpackAlignment);let Me=B.getParameter(B.UNPACK_ROW_LENGTH),Pn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Ci=B.getParameter(B.UNPACK_SKIP_PIXELS),Je=B.getParameter(B.UNPACK_SKIP_ROWS),un=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ne.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ne.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,se),B.pixelStorei(B.UNPACK_SKIP_ROWS,re),B.pixelStorei(B.UNPACK_SKIP_IMAGES,jt);let we=C.isDataArrayTexture||C.isData3DTexture,bn=J.isDataArrayTexture||J.isData3DTexture;if(C.isDepthTexture){let We=Pt.get(C),S=Pt.get(J),A=Pt.get(We.__renderTarget),O=Pt.get(S.__renderTarget);Et.bindFramebuffer(B.READ_FRAMEBUFFER,A.__webglFramebuffer),Et.bindFramebuffer(B.DRAW_FRAMEBUFFER,O.__webglFramebuffer);for(let Z=0;Z<Bt;Z++)we&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pt.get(C).__webglTexture,j,jt+Z),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pt.get(J).__webglTexture,yt,Ve+Z)),B.blitFramebuffer(se,re,Ft,Xt,pe,be,Ft,Xt,B.DEPTH_BUFFER_BIT,B.NEAREST);Et.bindFramebuffer(B.READ_FRAMEBUFFER,null),Et.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(j!==0||C.isRenderTargetTexture||Pt.has(C)){let We=Pt.get(C),S=Pt.get(J);Et.bindFramebuffer(B.READ_FRAMEBUFFER,Qe),Et.bindFramebuffer(B.DRAW_FRAMEBUFFER,Gn);for(let A=0;A<Bt;A++)we?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,We.__webglTexture,j,jt+A):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,We.__webglTexture,j),bn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,S.__webglTexture,yt,Ve+A):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,S.__webglTexture,yt),j!==0?B.blitFramebuffer(se,re,Ft,Xt,pe,be,Ft,Xt,B.COLOR_BUFFER_BIT,B.NEAREST):bn?B.copyTexSubImage3D(Ht,yt,pe,be,Ve+A,se,re,Ft,Xt):B.copyTexSubImage2D(Ht,yt,pe,be,se,re,Ft,Xt);Et.bindFramebuffer(B.READ_FRAMEBUFFER,null),Et.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else bn?C.isDataTexture||C.isData3DTexture?B.texSubImage3D(Ht,yt,pe,be,Ve,Ft,Xt,Bt,Ce,Qt,Ne.data):J.isCompressedArrayTexture?B.compressedTexSubImage3D(Ht,yt,pe,be,Ve,Ft,Xt,Bt,Ce,Ne.data):B.texSubImage3D(Ht,yt,pe,be,Ve,Ft,Xt,Bt,Ce,Qt,Ne):C.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,yt,pe,be,Ft,Xt,Ce,Qt,Ne.data):C.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,yt,pe,be,Ne.width,Ne.height,Ce,Ne.data):B.texSubImage2D(B.TEXTURE_2D,yt,pe,be,Ft,Xt,Ce,Qt,Ne);B.pixelStorei(B.UNPACK_ROW_LENGTH,Me),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Pn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ci),B.pixelStorei(B.UNPACK_SKIP_ROWS,Je),B.pixelStorei(B.UNPACK_SKIP_IMAGES,un),yt===0&&J.generateMipmaps&&B.generateMipmap(Ht),Et.unbindTexture()},this.initRenderTarget=function(C){Pt.get(C).__webglFramebuffer===void 0&&$t.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?$t.setTextureCube(C,0):C.isData3DTexture?$t.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?$t.setTexture2DArray(C,0):$t.setTexture2D(C,0),Et.unbindTexture()},this.resetState=function(){E=0,R=0,P=null,Et.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}};var ad=[];function uo(i,t=new Tn){let e=new Image;return e.decoding="async",e.src=i,ad.push(e.decode().then(()=>(t.image=e,t.needsUpdate=!0,t),()=>null)),t}async function cd(){let i=await Promise.all(ad.splice(0));if(i.includes(null))throw Error("Could not decode a scene texture");return i}var{PI:CM,cos:ld,min:V_,max:RM,exp:IM}=Math;function hd(i){let t=i.limp*V_(1,i.groundedSpeed*1.75),e=.5+.5*i.badLeg*ld(i.pace-.34),n=.5+.5*i.badLeg*ld(i.pace-.75);return{sag:t*e*e,tip:i.badLeg*t*(n*n-.16),weight:t}}var{sin:Os,cos:Tu,exp:Pl,hypot:DM,abs:H_,min:G_,max:W_}=Math,Ll=i=>G_(1,W_(0,i)),Eu=i=>{let t=Ll(i);return t*t*(3-2*t)},Au=(i,t)=>Pl(-((i/t)**2));function Cu(i,t){let e=i.frightTime,n=i.fright*(Au(e-.127,.088)+.29*Au(e-.345,.085))*Eu(e/.063),s=Au(i.stunTime-.111,.112)*Eu(i.stunTime/.057),r=Tu(i.pace),o=Os(2*i.pace-.62),a=i.groundedSpeed,l=i.run,c=Pl(-i.footAge*15)*Os(37*i.footAge),h=i.foot===i.badLeg&&!i.landing,u=hd(i),f=c*(a*(1+i.limp*(h?-.65:.23))+.95*i.landing),d=i.react?Eu((i.stunTime-.12)/.24):0,m=d*i.fright*(1-Pl(-e*46))*Pl(-e*6.6),x=m*(Tu(e*15.2)+.16*Os(e*37)),g=i.shoulder,p=d*u.sag,y=d*u.tip,v=d*a*(1-.43*i.limp),_=d*f,b=Os(i.pace+.43),E=Tu(i.yaw),R=Os(i.yaw),P=d*Math.tanh((E*i.bodyX-R*i.bodyZ)/4.9),w=d*Math.tanh(((i.vx-i.bodyX)*R+(i.vz-i.bodyZ)*E)/3.2),T=.032*P+v*(.021+.008*l)*b+.037*g*x+.056*y,F=t.drop+v*(.026+.016*l)*o-.043*_-.145*x-.134*p-.026*d*u.weight,V=t.yaw+.115*g*x+.009*y+v*(.0037*r+.0023*Os(3.07*i.pace)),I=t.pitch+.012*w+.103*x+.014*m*Os(e*42)+v*(.006+.0025*l)*o-.018*_-.031*p,L=t.roll-.026*P+.12*g*m*Os(16*e+.34)+v*(.012+.0055*l)*b+.009*_*r-.065*y,k=Ll((.32+l*.38)*a),H=Ll(.46*H_(f)+.46*k),Y=Ll(.97*n+.82*s+.25*H+.054*l*a+.065*i.fear);return{yaw:V,pitch:I,roll:L,drop:F,lean:T,blur:Y,jerk:x,blink:n,shock:_,sag:p,tip:y}}var{cos:YM,sin:_a,max:X_,min:q_,hypot:ZM,abs:JM,PI:$M,random:KM}=Math,Ee=(i,t,e)=>X_(t,q_(e,i)),Dl=[-1,1].flatMap(i=>[-8,0,8].map(t=>({x:i*5.1,z:t,r:.98,h:15})).concat({x:i*2.68,z:7.6,r:.51,h:.72}));var Ru=.46;var va=1.65;function ud(i){let t=i.stunTime;if(!i.react||t>=1)return{pitch:0,yaw:0,roll:0,drop:0};let e=1.6*i.force*(1-Math.exp(-37*t))*Math.exp(-5.55*t),n=Math.cos(11.2*t),s=e*(n+.13*_a(34*t)),r=i.side;return{yaw:r*(.211*s+.036*e*_a(39*t)),pitch:(i.crushed?-.219:.155)*s+.034*e*_a(28*t),roll:r*.159*e*_a(11.4*t+.46),drop:-e*(i.crushed?.3:.17)*_a(11*t+.61)}}var ya=i=>i.height*(1-i.spawn)**2,fd=i=>{let t=i.type==="crawler",e=i.type==="warden";return{y:(t?.734:e?2.32:1.68)-ya(i)-(t?.08:.17)*i.rush-.07*i.listen,front:t?.738:e?.72:.63}};var Fl=new z(0,1,0),dd=new z,fo=new z,jn=new z,Iu=new z,Pu=new la,Ul=new z,Lu=new z,pd=new Fi,md=new WeakMap;function gd(i,t,e,n){let s=new z(t.x-i.x,t.y+ya(i),t.z-i.z).applyAxisAngle(Fl,-i.dir),r=new z(t.vx,t.vy??0,t.vz),o=Math.max(0,1-(t.dist??6)/6)*.158/Math.max(.94,t.dist??6);return r.x-=o*(t.ox??0),r.y+=o,r.z-=o*(t.oz??0),r.normalize().applyAxisAngle(Fl,-i.dir),{local:s,heading:r,mask:e,time:n}}function Y_(i,t){let e=1/0,n;for(let s of i){let r=s.geometry;if(r.boundingBox||r.computeBoundingBox(),s.worldToLocal(Lu.copy(t)),r.boundingBox.distanceToPoint(Lu)>e*1.2)continue;let o=r.attributes.position,a=r.index,l=a?a.count:o.count;for(let c=0;c<l;c+=3){pd.setFromAttributeAndIndices(o,a?a.getX(c):c,a?a.getX(c+1):c+1,a?a.getX(c+2):c+2),pd.closestPointToPoint(Lu,Ul),Ul.applyMatrix4(s.matrixWorld);let h=t.distanceTo(Ul);h<e&&(e=h,n=s,fo.copy(Ul))}}return n}function Z_(i,t){jn.copy(i.heading).transformDirection(t.root.matrixWorld),Iu.copy(i.local).applyMatrix4(t.root.matrixWorld).addScaledVector(jn,-.84),Pu.set(Iu,jn),Pu.far=2.55;let e=i.mask?[t.mask]:t.surfaces,n=Pu.intersectObjects(e,!1)[0],s;n?(s=n.object,fo.copy(n.point)):s=Y_(e,Iu.addScaledVector(jn,1.04));let r=s.worldToLocal(fo.clone()),o=s.worldToLocal(fo.clone().add(jn)).sub(r).normalize(),a={node:s,localPoint:r,localDir:o};return md.set(i,a),a}function xd(i,t,e,n){if(!(!t.pins?.length||t.dead>=1.52)){i.root.updateWorldMatrix(!0,!0);for(let s of t.pins){let{node:r,localPoint:o,localDir:a}=md.get(s)??Z_(s,i);fo.copy(o).applyMatrix4(r.matrixWorld),jn.copy(a).transformDirection(r.matrixWorld);let l=Math.max(0,e-s.time),c=1-Math.exp(-52*l),h=Math.exp(-l*10.9)*Math.sin(l*73);dd.set(-jn.z,0,jn.x).normalize(),jn.applyAxisAngle(dd,.086*h).applyAxisAngle(Fl,-.054*h);let u=.018+(s.mask?.163:.205)*c+.019*h,f=n("pin").root,d=vn.smoothstep(t.dead,r===i.mask?1.25:.94,1.415),m=vn.smoothstep(t.dead,1.405,1.52);if(f.position.copy(fo).addScaledVector(jn,u-.535),d>0){let x=Math.asin(vn.clamp(jn.y,-1,1)),g=Math.atan2(jn.x,jn.z),p=x*(1-d),y=Math.cos(p);jn.set(Math.sin(g)*y,Math.sin(p),Math.cos(g)*y),f.position.y=vn.lerp(f.position.y,.039,d)-.14*m}f.quaternion.setFromUnitVectors(Fl,jn)}}}var{sin:Qn,cos:gr,abs:mo,exp:Ol,min:J_,max:zs,hypot:_d,tanh:po,sqrt:$_}=Math,gs=i=>Ee(i,0,1),Nl=i=>{let t=gs(i);return t*t*(3-2*t)},Du=(i,t,e,n)=>i+(t-i)*(1-Ol(-e*n)),Ti=class{constructor(t,e){this.x=this.v=0,this.a=t*e,this.b=t*$_(1-e*e),this.k=t*t}follow(t,e){let n=this.x-t,s=Ol(-this.a*e),r=gr(this.b*e),o=Qn(this.b*e)/this.b;return this.x=t+s*(n*r+(this.v+this.a*n)*o),this.v=s*(this.v*r-(this.k*n+this.a*this.v)*o),this.x}};function K_(i,t){let e=Qn(i.yaw),n=gr(i.yaw),s=gr(i.pitch),r=i.x+.215*n,o=i.z-.215*e,a=1.38+i.y,l=-e*s,c=-n*s,h=Qn(i.pitch),u=r+1.16*l,f=o+1.16*c,d=zs(mo(u)-9.95,f-13.93,-10.55-f,.26-a-1.16*h);for(let m of[Dl,t])for(let x of m){if(x.dead||x.ghost||x.spawn<.25)continue;let g=x.x-r,p=x.z-o,y=Ee((l*g+c*p)/zs(.01,s*s),0,1.16),v=_d(g-y*l,p-y*c)-(x.r??.42),_=x.h??x.height*x.spawn,b=J_(.39-v,_+.28-a-y*h,g*l+p*c+.14);d=zs(d,m===t?.72*b:b)}return Nl(d/.68)}var zl=class{constructor(){this.pan=new Ti(32,.57),this.tilt=new Ti(35,.6),this.twist=new Ti(20,.66),this.heave=new Ti(22,.62),this.sprint=new Ti(15,.82),this.close=new Ti(21,.81),this.brace=new Ti(21,.71),this.accel=new Ti(23,.68),this.strafe=new Ti(18,.76),this.dash=new Ti(26,.78),this.phase=-.6,this.rest=0,this.regrip=1.05,this.recovery=0,this.adjust=0,this.shot=0,this.grip=.22,this.exertion=0}update(t,e,n,s,r,o){let a=t.p,l=t.t,c=zs(.001,e),h=((this.lastYaw??a.yaw)-a.yaw)*gr(.65*a.pitch),u=a.pitch-(this.lastPitch??a.pitch);this.lastYaw=a.yaw,this.lastPitch=a.pitch;let f=Ee(h/c,-11,11),d=Ee(u/c,-9,9),m=po(this.pan.follow(f,e)*.255),x=po(this.tilt.follow(d,e)*.32),g=po(this.twist.follow(f,e)*.28),p=gr(a.yaw),y=Qn(a.yaw),v=this.strafe.follow(po((a.vx*p-a.vz*y)/4.2),e),_=this.accel.follow(po(((a.vz-a.bodyZ)*p+(a.vx-a.bodyX)*y)/2.7),e),b=po(((a.vx-a.bodyX)*p-(a.vz-a.bodyZ)*y)/3.6),E=Ee((a.y-(this.lastY??a.y))/c,-5.6,5.6);this.lastY=a.y;let R=this.heave.follow(E*.19,e),P=this.dash.follow(gs((_d(a.vx,a.vz)-6)/7),e),w=this.close.follow(K_(a,t.enemies),e),T=gs(a.groundedSpeed*.81),F=T*(1-.4*a.limp);this.shot=zs(s,this.shot-e*1.62);let V=Nl(this.shot*4),I=this.sprint.follow(a.run*T*(1-.51*a.limp)*(1-.84*V),e),L=this.brace.follow(gs(.6*r+.6*a.fear+.55*V+.46*w),e),k=zs(.44*F,I,P,a.fear);this.exertion=Du(this.exertion,k,k>this.exertion?2.6:.65,e);let H=this.exertion;this.phase+=e*(1.7+1.76*H+.15*Qn(l*1.1));let Y=(Qn(this.phase)-.17*gr(2*this.phase+.6))*(1+.56*H),N=Qn(this.phase-.83+.15*Qn(l*.83)),rt=zs(T,r,a.fear,V,mo(m),mo(x));rt>.4?this.rest=0:this.rest+=e,this.rest>this.regrip&&(this.recovery=1,this.rest=0,this.regrip=3.6+1.8*(.5+.5*Qn(l*4.73))),this.recovery=zs(0,this.recovery-e*(rt>.4?4.4:1.44));let ht=1-this.recovery,ut=Nl(ht/.37)*Nl((1-ht)/.58);this.adjust=Du(this.adjust,ut*(1-gs(rt)),20,e);let At=this.adjust,It=a.force*Ol(-a.stunTime*6)*Qn(a.stunTime*22)*a.side,Yt=n.jerk*a.shoulder;this.grip=Du(this.grip,gs(.23+.39*L+.3*I+.45*s+.19*mo(m)+.36*At+.47*P),23,e);let pt=a.pace-.46,K=(Qn(pt)+.15*Qn(2*pt+.1))*F,lt=(Qn(2*pt-.54)+.18*gr(pt-.12))*F,Ct=Qn(2*pt+.37)*F,kt=a.landing*Ol(-a.footAge*12)*Qn(27*a.footAge),St=o?1:.36,Jt=o?1:.16,ue=1-gs(L+.68*I),B=-.048*I-.043*w+St*(-.025*m-.023*v-.018*b+.011*At)+Jt*(.006*N+.019*K-.021*n.tip-.042*It-.024*Yt),Ut=-.021*ue-.031*I-.028*w+.009*L+St*(-.023*x-.033*R+.013*_-.029*P+.013*At)+Jt*(.0075*Y+.012*lt-.026*n.sag-.024*kt-.012*n.shock+.096*n.drop),ne=.021*ue+.019*I+.073*w+.038*P+St*(.015*mo(m)+.035*_-.015*R+.023*At)+Jt*(.006*N+.012*Ct+.026*n.sag+.029*mo(It)),te=.122*I+.132*w-.023*ue+St*(.137*m+.031*v+.032*b+.043*At)+Jt*(-.009*N-.016*K-.42*n.yaw-.042*It),Et=-.032*ue-.036*I+.159*w+.012*L+St*(-.106*x-.048*R-.046*_-.051*P+.045*At)+Jt*(.011*Y+.018*Ct-.055*kt-.095*n.sag-.4*n.pitch),Ot=-.254*I-.24*w+.041*ue+St*(-.104*g+.095*v-.045*b+.144*At-.079*P)+Jt*(.014*N+.039*K-.64*n.roll-.079*It-.044*n.tip);return{x:Ee(B,-.137,.095),y:Ee(Ut,-.104,.078),z:Ee(ne,-.066,.119),yaw:Ee(te,-.2,.32),pitch:Ee(Et,-.17,.236),roll:Ee(Ot,-.485,.31),gesture:{grip:this.grip,tension:gs(L),run:gs(I),sway:m,lift:x,adjust:At}}}};var{exp:j_,sqrt:vd}=Math,{smoothstep:Bl}=vn,xs=z;function Q_(){let i=[];function t(e,n,s,r,o,a,l){i.push({position:new xs(e,n,s),color:new Kt(r),intensity:o,distance:a,decay:l,visible:!0})}for(let e of[-1,1]){t(e*2.212,1.331,7.686,16760696,.36,3.25,1.64);for(let n of[-8,0,8])t(e*3.94,1.32,n+.34,16750918,1,4.5,1.65)}return t(-8,4.711,3.224,7511232,8.05,7.37,1.39),i}function tv(i,t,e,n){let s=1/(e*e+n*n+.001),r=0;for(let o=-1;o<=1;o+=2){let a=5.1*o-i;for(let l=-8;l<=8;l+=8){let c=l-t,h=(a*e+c*n)*s;if(h<=0||h>=1)continue;let u=Math.abs(a*n-c*e)*vd(s),f=.34+1.76*h;r=Math.max(r,1-Bl(u,.96-f,.96+f))}}return 1-.69*r}function yd(i,t=null){let e=i.children.find(pt=>pt.isHemisphereLight),n=i.children.filter(pt=>pt.isDirectionalLight),s=n.find(pt=>pt.color.r>pt.color.b),r=n.find(pt=>pt!==s);if(!s||!r||!e)return()=>{};let o=t?.getObjectByName("\u0421\u043E\u0431\u043E\u0440"),a=o?.children||[],l=a.find(pt=>pt.isDirectionalLight&&pt.position.z<0),c=a.find(pt=>pt.isDirectionalLight&&pt!==l),h=a.find(pt=>pt.isHemisphereLight),u=o?a.filter(pt=>pt.isPointLight):Q_(),f,d,m=new xs(0,9.5,-14.7),x=s.position.clone().normalize(),g=s.color.clone(),p=r.color.clone(),y=e.groundColor.clone(),v=e.color.clone(),_=new xs,b=new xs,E=new xs,R=new xs,P=new xs,w=new xs,T=new Kt,F=new Kt,V=new Kt,I=new Kt,L=new Kt,k=new Kt,H=new Kt,Y=new Pe,N=new rn(0,0,0,"YXZ"),rt=new xs,ht=0,ut=0,At=0,It=0,Yt=1/0;return function(K,lt,Ct,kt=0,St=0,Jt=0){Y.setFromEuler(N.set(K.pitch,K.yaw,0)),R.set(.27,-.22,-.56).applyQuaternion(Y),R.x+=K.x,R.y+=1.67+K.y,R.z+=K.z,Y.invert();let B=lt<Yt||rt.distanceToSquared(R)>6.25?1:1-j_(-16*Ct);rt.copy(R),Yt=lt,E.subVectors(m,R);let Ut=tv(R.x,R.z,E.x,E.z),ne=1-Bl(Math.abs(R.x),3,9),te=(l?.intensity??1.47)/1.47,Et=(c?.intensity??.61)/.61;b.copy(E).normalize().multiplyScalar(.71*Ut),l&&b.addScaledVector(l.position,.29/l.position.length()),_.copy(x).multiplyScalar(.235*Et),T.copy(g).multiplyScalar(.18),F.copy(p).multiplyScalar(.84);let Ot=0,Pt=0;for(let Q of u){let et=Q.distance;E.subVectors(Q.position,R);let ft=E.lengthSq();if(ft>=et*et||!Q.visible||Q.intensity<=0)continue;let wt=ft/(et*et),Tt=Q.intensity*(1-wt*wt)**2/(.46+ft)**(Q.decay*.5);E.multiplyScalar(Tt/vd(.22+ft)),Q.color.r>Q.color.b?(_.add(E),T.add(V.copy(Q.color).multiplyScalar(Tt)),Ot+=Tt):(b.add(E),F.add(V.copy(Q.color).multiplyScalar(Tt)),Pt+=Tt)}let $t=Ot/(.8+Ot),ee=Pt/(.64+Pt),ye=te*(.56+Ut*(.75+.48*ne)),D=.92*Et+2.68*$t,M=ye+1.65*ee;ht+=(D-ht)*B,ut+=(M-ut)*B,P.lerp(_,B),w.lerp(b,B),It+=(.235*Et+Ot-It)*B,I.lerp(T.multiplyScalar(1/(.18+Ot)),B),L.lerp(F.multiplyScalar(1/(.84+Pt)),B);let U=Bl(P.length()/(It+.001),.04,.65),G=ht*(1-U)*.5;St>0&&(f??=t?.children.find(Q=>Q.isPointLight&&Q.distance===6)),Jt>0&&(d??=t?.children.find(Q=>Q.isPointLight&&Q.distance===3.4));let $=16*St,X=Jt*7*(d?1-Bl(d.position.distanceTo(R),.4,4.5):0);E.copy(P),$>0&&f&&E.addScaledVector(_.subVectors(f.position,R).normalize(),$*.23),X>0&&E.addScaledVector(_.subVectors(d.position,R).normalize(),X*.35),s.position.copy(E).normalize().applyQuaternion(Y),s.color.copy(I),f&&s.color.lerp(f.color,$/($+ht+.01)),X>0&&s.color.lerp(d.color,X/(X+ht+.01)),s.intensity=ht*U+$+X,r.position.copy(w).normalize().applyQuaternion(Y),r.color.copy(L),r.intensity=ut,e.position.set(0,1,0).applyQuaternion(Y),k.lerp(V.copy(v).lerp(L,.24+.22*ee),B),H.lerp(V.copy(y).lerp(I,.13+.44*$t),B);let q=(h?.intensity??.658)/.658,tt=(.64+.16*ne+.18*ee+.36*$t)*q+.05*kt;At+=(tt-At)*B;let ct=G/(At+G+.001);e.color.copy(k).lerp(I,ct),e.groundColor.copy(H).lerp(I,ct),e.intensity=At+G+$*.11}}var{min:Uu,max:Md,hypot:bd,exp:ev,atan2:nv,sin:iv,cos:sv}=Math;function Sd(i,t,e,n,s){if(!s){i.vx=i.vy=i.turnX=i.turnY=0;return}if(n<=0)return;let r=nv(iv(t),sv(t)),o=Uu(1/Md(.002,n),8/(bd(r,e)||1)),a=r*o,l=e*o,c=a*i.vx+l*i.vy<0,h=1-ev(-n*(c?85:a||l?44:38));i.vx+=(a-i.vx)*h,i.vy+=(l-i.vy)*h;let u=bd(i.vx,i.vy),f=Md(0,Uu(1,(u-.105)/(Math.PI-.105))),d=(1-(1-f)**1.55)*Uu(1,f*9);i.turnX=i.vx*d/(u||1),i.turnY=i.vy*d/(u||1)}var kl=class{constructor(){this.frame={value:null},this.trail={value:new Dt},this.scene=new Zi,this.camera=new ds(-1,1,1,-1,0,1),this.scene.add(new xe(new Le(2,2),new Oe({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{source:this.frame,trail:this.trail},vertexShader:`varying vec2 coord;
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
        }`})))}draw(t,e){if(Math.hypot(e.turnX,e.turnY)<.007)return;let{width:n,height:s}=t.domElement,r=this.frame.value;if(!r||r.image.width!==n||r.image.height!==s){r?.dispose();let o=this.frame.value=new Xo(n,s);o.minFilter=o.magFilter=xn}this.trail.value.set(e.turnX*s/n,e.turnY),t.copyFramebufferToTexture(this.frame.value),t.render(this.scene,this.camera)}};var Nu=Math.PI*2,Fu=12,Vl=i=>Math.max(0,Math.min(1,i));function Ou(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function rv(){let i=Ou(477),t=256,e=new Uint8Array(t*t*4),n=Float32Array.from({length:t*t},i);function s(a,l){return n[(a&255)+(l&255)*256]}function r(a,l){let c=a|0,h=l|0,u=a-c,f=l-h;return(s(c,h)*(1-u)+s(c+1,h)*u)*(1-f)+(s(c,h+1)*(1-u)+s(c+1,h+1)*u)*f}for(let a=0;a<t;a++)for(let l=0;l<t;l++){let c=0;for(let u=4,f=.36;u<=256;u*=2,f*=.689)c+=r(l*u/t,a*u/t)*f;let h=(l+a*t)*4;e[h]=e[h+1]=e[h+2]=Math.max(0,Math.min(255,119+(c-.5)*440+(i()-.5)*77)),e[h+3]=255}let o=new Mi(e,t,t);return o.wrapS=o.wrapT=vi,o.magFilter=xn,o.minFilter=$n,o.generateMipmaps=!0,o.needsUpdate=!0,o}function ov(){let i=document.createElement("canvas");i.width=i.height=768;let t=i.getContext("2d"),e=Ou(89);t.fillStyle="black",t.fillRect(0,0,768,768),t.translate(384,384);function n(r,o,a,l,c,h){let u=Math.ceil(l/10);for(let f=0;f<u;f++){let d=a+(e()-.5)*1.65,m=12*Math.cos(d),x=12*Math.sin(d);t.beginPath(),t.moveTo(r,o),t.lineTo(r+m,o+x),t.lineCap="round",t.strokeStyle="#fff",t.lineWidth=.6+c*(1-f/u)*(.45+e()),t.stroke(),h&&e()<.14&&n(r,o,d+(e()>.5?1:-1)*.92,25+70*e(),c*.4,!1),r+=m,o+=x}}for(let r=0;r<17;r++)n(0,0,r*Nu/17+e()*.17,160+e()*170,3+11*e(),!0);let s=new kn(i);return s.anisotropy=4,s}function wd(i,t){return new Oe({depthWrite:!1,transparent:!0,uniforms:{grain:{value:i},cuts:{value:t?ov():null}},vertexShader:`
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
 }`})}function av(){let i=new Dn(1,.91,1,7,1,!1),t=i.attributes.position;for(let n=0;n<t.count;n++){let s=t.getX(n),r=t.getZ(n),o=.9+.24*Math.sin(19*s+3*r);t.setXYZ(n,o*s,t.getY(n)+.06*Math.sin(7*s+r),o*r)}let e=i.toNonIndexed();return e.computeVertexNormals(),i.dispose(),e}var Hl=class{constructor(t){let e=rv();this.parts=[],this.obj=new He,this.color=new Kt;function n(r,o,a,l=0){let c=new qn(r,o,a*Fu);return c.count=0,c.frustumCulled=!1,c.instanceMatrix.setUsage(oo),c.instanceColor=new bi(new Float32Array(a*Fu*3),3).setUsage(oo),c.renderOrder=l,t.add(c),c}let s=new Zn({map:e,emissive:1117706,bumpMap:e,bumpScale:.038,specular:3749428,shininess:14});this.groups=[n(new Le,wd(e,!0),1,3),n(av(),s,10),n(new rr(1),s,40),n(new Hi(1),new on,74),n(new Le,wd(e,!1),18,5)],this.reset()}reset(){this.parts.length=0,this.seed=2407;for(let t of this.groups)t.count=0}open(t){this.start(t.x,t.z,t.lead&&!t.interrupted?1.87:t.ambush&&!t.interrupted?1.4:t.type==="warden"?1/.94:t.type==="crawler"?.625:1/1.24,t.lead&&!t.interrupted?.24:.085,!1,t.type==="crawler"?.78:t.type==="warden"?1.2:1)}smash(t,e){this.start(t,e,.7,0,!0,1.26)}start(t,e,n,s,r,o){let a=Ou(this.seed),l=a()*Nu;this.seed=this.seed+2654435769>>>0;let c=[];this.parts.length===Fu&&this.parts.shift(),this.parts.push({x:t,z:e,duration:n,delay:s,impact:r,s:o,list:c,age:0,rotation:l});for(let h=1;h<=4;h++){let u=[0,10,40,74,18][h];for(let f=0;f<u;f++){let d=f*Nu/u+l+.29*a(),m=a(),x=.02,g=1,p=3,y=a()*.085,v=0,_=.22+a()*.59;if(h===1)_=.38+a()*.31,x=(.105+a()*.239)*(r?.66:1),g=.51+a()*1.19,p=2.45+a()*2.17;else if(h===2)x=.026+m**3*.118,g=.6+a()*2.4,p=2.1+a()*3.5;else if(h===3){if(x=.006+a()*.015,g=1.1+a()*2.5,p=1.4+a()*3.82,f>=45){let b=c[f%10];y=b.start+b.vy/7.5,_=b.radius+b.speed*b.vy/7.5,d=b.angle+a()*.22,g*=.48,p*=.58}}else x=.67+a()*.77,g=.21+a()*.76,p=.18+a()*.5,v=1.35+a()*1.64,y=f<11?y:a()*n*.68;c.push({k:h,angle:d,c:Math.cos(d),d:Math.sin(d),size:x,kind:m,vy:p,speed:g,start:y,life:v,radius:_,spin:(a()-.5)*17,tilt:a()-.5})}}}put(t,e,n,s,r,o,a,l,c,h,u,f,d){let m=this.groups[t],x=this.obj;x.position.set(e,n,s),x.rotation.set(l,c,h),x.scale.set(r,o,a),x.updateMatrix(),m.setMatrixAt(m.count,x.matrix),m.setColorAt(m.count++,this.color.setRGB(u,f,d))}draw(t,e){for(let n of this.groups)n.count=0;for(let n=this.parts.length-1;n>=0;n--){let s=this.parts[n],{x:r,z:o,s:a,rotation:l,impact:c,duration:h}=s;s.age+=e;let u=s.age-s.delay,f=Vl((7-u)/2);if(!f){this.parts.splice(n,1);continue}let d=4.28*a;if(this.put(0,r,.012,o,d,d,1,-Math.PI/2,0,l,Math.max(0,u)+Math.min(s.age,.12)*.68,f,c?0:Vl((h+2.85-u)/2)),!(u<0))for(let m=0;m<s.list.length;m++){let x=s.list[m],{k:g,c:p,d:y,speed:v,angle:_,spin:b,tilt:E,vy:R}=x,P=u-x.start;if(P<0)continue;let w=x.size*a;if(g===4){if(P>=x.life)continue;let N=P/x.life,rt=a*(x.radius+v*P/(1+P*.61)),ht=w*(.85+N*1.08);this.put(g,r+p*rt,.115+R*P*.59,o+y*rt,ht,ht*.85,1,0,0,_+b*P*.06,N,Vl(P*8)*(1-N)**1.37*.71,x.kind);continue}let T=R/7.5;if(g===3&&P>=T)continue;let F=Math.min(T,P),V=Math.max(0,P-T),I=Math.max(0,V*(R*.23-7.5*V)),L=a*(x.radius+v*(F+.035*(1-Math.exp(-V*7)))),k=r+p*L,H=o+y*L,Y=F*(R-7.5*F)+I;if(g===3){let N=.22+x.kind*.87;this.put(g,k,Y+.018,H,w*.53,w*(1.35+.44*Math.abs(R-15*P)),w*.55,0,0,-Math.atan2(p*v,R-15*P),N*.72,N*.88,N)}else{let N=w*(g===1?.61:.77),rt=.076+.216*x.kind,ht=F/T,ut=Math.sin(ht*Math.PI)*(g===1?1.16:2.45),At=g===1?.06:.022,It=Y+.23*N-At*Vl(1-P*12)-(1-f)*w*1.52;this.put(g,k,It,H,w,N,w*(.72+E*.35),E*.71+ut*p,_+b*F,E*.69+ut*y,rt,rt*(g===1?.85:.57),rt*(g===1?.69:.35))}}}for(let n of this.groups)if(n.count)for(let s of[n.instanceMatrix,n.instanceColor])s.clearUpdateRanges(),s.addUpdateRange(0,n.count*s.itemSize),s.needsUpdate=!0}};var{sin:_s,cos:Ma,min:Gl,max:Wl,pow:cv}=Math,Xl=class{constructor(t,e){this.proxy=new He;let n=new Kt,s=43867,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=new rr(1,1),a=o.attributes.position;for(let c=0;c<a.count;c++){let h=a.getX(c),u=a.getY(c),f=a.getZ(c),d=.91+.08*_s(h*13+u*7+f*16)+.055*_s(9*h+12*u+3*f);a.setXYZ(c,Ee(h*d,-.68,.62),Ee(u*d,-.54,.42),Ee(f*d,-.64,.62))}o.computeVertexNormals();let l=new Zn({map:e.worn,bumpMap:e.rubble,bumpScale:.09,emissiveMap:e.worn,emissive:4605259,shininess:18,specular:4014663});this.blocks=new qn(o,l,102),this.blocks.frustumCulled=!1,this.blocks.instanceMatrix.setUsage(oo),this.blocks.layers.enable(2),this.fragments=Array.from({length:102},(c,h)=>{let u=h<9,f=r()*6.283,d=(u?.22:.46)+r()*(u?.71:1.17),m=h===0?.92:u?.25+r()*.5:.009+r()**2*.061,x=.42+r()*.72,g=(u?.42:.7)+r()*.42;return this.blocks.setColorAt(h,n.setRGB(g,g*.92,g*.82)),{x:Ma(f)*d,z:_s(f)*d,spin:r()*8-4,width:m,length:m*(.65+r()*.63),h:x*m,angle:f,start:u?h===0?.19:.081+r()*.253:r()*1.18,flight:u?1.46:.95,chunk:u,top:u?10.7:4.8+r()*1.6}}),this.shade=new xe(new Le(5,5).rotateX(-Math.PI*.5),new Oe({transparent:!0,depthWrite:!1,uniforms:{noise:{value:e.water},age:{value:0}},vertexShader:`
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
          }`})),this.shade.renderOrder=4,this.dust=new qn(new Le,new Oe({transparent:!0,depthWrite:!1,uniforms:{noise:{value:e.water},clock:{value:0}},vertexShader:`varying vec2 q; varying float opacity;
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
        }`}),35),this.dust.frustumCulled=!1,this.dust.renderOrder=5,this.tint=n,t.add(this.blocks,this.shade,this.dust),this.reset()}reset(){this.landed=null,this.blocks.count=this.dust.count=0,this.shade.visible=!1}strike(t){this.landed={...t,age:va}}draw(t,e,n){if(!t&&this.landed&&(this.landed.age+=n,t=this.landed),!t||t.age>va+4.2){this.reset();return}let s=t.age,r=this.proxy,o=this.blocks;this.shade.visible=!0,this.shade.position.set(t.x,.022,t.z);let a=Wl(0,s-va);this.shade.material.uniforms.age.value=Gl(1,s/va)*Wl(0,1-a/3.55);let l=_s(t.x*13.3+t.z*5.03)*2.7,c=Ma(l),h=_s(l);o.count=0;for(let u of this.fragments){let f=s-u.start;if(f<0)continue;let d=Gl(1,f/u.flight),m=Wl(0,f-u.flight);if(!u.chunk&&m>.1)continue;let x=1-Math.exp(-7*m),g=.68+.32*d+.43*x,p=Wl(0,m*(1.51+Math.abs(u.spin)*.26-6.4*m)),y=Ee((m-1.05-.18*u.spin)/2.08,0,1),v=u.h*.42+u.top*(1-d*d)+p-y*y*1.5;r.position.set(t.x+(u.x*c-u.z*h)*g,v,t.z+(u.z*c+u.x*h)*g);let _=Gl(f,u.flight)+x*.19;r.rotation.set(u.spin*_*.43,l+u.angle+_*u.spin*.73,u.angle+_*1.32),r.scale.set(u.width,u.h,u.length),r.updateMatrix(),o.setMatrixAt(o.count++,r.matrix)}o.instanceMatrix.needsUpdate=!0,this.dust.material.uniforms.clock.value=e,this.dust.count=0;for(let u=0;u<19;u++){let f=(s-u*.052)/1.15;if(f<0||f>1)continue;let d=t.x+_s(u*2.73)*(.32+f*.68),m=t.z+Ma(u*1.7)*.54;r.position.set(d,4.1-3.95*cv(f,.74),m),r.rotation.set(0,0,u*.82+.18*e),r.scale.set(.62+f,1.87+f*.54,1),r.updateMatrix(),this.dust.setMatrixAt(this.dust.count,r.matrix),this.dust.setColorAt(this.dust.count++,this.tint.setRGB(.165*_s(f*Math.PI),0,0))}for(let u=0;u<16&&a>0;u++){let f=(a-u*.009)/(1.4+.48*Ma(u*5.4));if(f<0||f>1)continue;let d=.34+1.8*(1-Math.exp(-4*f)),m=u*2.399+l;r.position.set(t.x+d*Ma(m),.14+f*(1.35+.63*_s(m*4)),t.z+d*_s(m)),r.rotation.set(0,0,m+f*.59),r.scale.set(1.21+1.33*f,1.52+1.61*f,1),r.updateMatrix(),this.dust.setMatrixAt(this.dust.count,r.matrix),this.dust.setColorAt(this.dust.count++,this.tint.setRGB(.42*Gl(f*11,1)*(1-f)**2,0,0))}this.dust.instanceMatrix.needsUpdate=!0,this.dust.instanceColor&&(this.dust.instanceColor.needsUpdate=!0)}};var{sin:vs,cos:go,min:xo,max:ba,abs:xr,hypot:lv,random:an,PI:Bs}=Math,Td=i=>xo(1,ba(0,i)),ql=i=>(i=Td(i),i*i*(3-2*i));function zu(i,t){let e=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,s=document.createElement("canvas");s.width=s.height=512;let r=s.getContext("2d",{willReadFrequently:!0}),o=i==="glass",a=i==="wall";function l(m,x,g,p,y,v){r.globalAlpha=Td(v),r.beginPath(),r.ellipse(m,x,g,p,y,0,Bs*2),r.fill()}let c=o?184:256,h=a?180:256;for(let m=0;m<(o?47:111);m++){let x=e()*Bs*2,g=e()**1.7*(o?106:90),p=c+g*go(x),y=h+g*vs(x)*.8,v=(.13+e()**2)*(o?30:45);for(let _=0;_<19;_++)l(p,y,v,v*(o?.29:.63),o?-.42+e()*.23:x,.066+e()*.14),p+=(e()-.53)*v*.7,y+=(e()-.5)*v*.62,v*=.88+e()*.18}for(let m=0;m<650;m++){let x=e()*Bs*2,g=34+198*e()**1.21,p=.67+e()**4*5.8,y=c+g*go(x),v=h+g*vs(x)*(a?.7:1),_=1+e()**6*xo(5,(239-g)/p);if(l(y,v,p*_,p*.73,x,.28+.7*e()),m%9===0)for(let b=0;b<24;b++)y-=go(x)*g*.027+(e()-.5)*2,v-=vs(x)*g*.025+(e()-.5)*2,l(y,v,g*.02,p*(.06+e()*.28),x,e()*.48)}if(a)for(let m=0;m<36;m++){let x=c+(e()-.5)*211,g=h+(e()-.35)*90,p=(493-g)*(.12+e()**2*.88),y=.48+e()**2*2;for(let v=0;v<p;v+=1.4)l(x,g,y*(.6+e()*.55),2.3,0,.44),x+=(e()-.5)*.98,g+=1.4;l(x,g,y*1.5,y*2.7,0,.92)}let u=r.getImageData(0,0,512,512),f=u.data,d=new Uint8Array(512*512);for(let m=0;m<d.length;m++)d[m]=f[m*4+3];for(let m=3;m<509;m++)for(let x=3;x<509;x++){let g=m*512+x,p=g*4,y=d[g]/255;if(!y)continue;let v=ql(xo(x,m,512-x,512-m)/17),_=ba(0,(d[g+512+1]-d[g-512-1])/255)**2,b=.9+e()*.15+.04*vs(x*.11+vs(m*.09)*3);f[p]=(o?178-130*y:225-114*y)*b+_*114,f[p+1]=o?4+_*77:b*(136-65*y)+_*116,f[p+2]=o?7+_*62:b*(116-45*y)+_*115,f[p+3]=255*v*y**.8*(o?.94:.99)}return r.clearRect(0,0,512,512),r.putImageData(u,0,0,3,3,506,506),s}var Yl=class{constructor(t,e,n,s){this.capacity=s;let r=new kn(zu(n?"wall":"pool",n?45627:8711));r.anisotropy=4;let o=new Le(1,1,n?24:1,1);this.props=new bi(new Float32Array(s*4),4),o.setAttribute("mark",this.props);let a=new Oe({uniforms:{clock:e,map:{value:r}},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`});this.mesh=new qn(o,a,s),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.hold=new He,t.add(this.mesh),this.index=0}add(t,e,n,s,r,o,a,l,c,h=0){let u=this.index++%this.capacity,f=this.hold;f.position.set(e,n,s),f.rotation.set(l<0?-Bs/2:0,l<0?0:a,l<0?a:0),f.scale.set(r,o,1),f.updateMatrix(),this.mesh.setMatrixAt(u,f.matrix),this.props.setXYZW(u,t,l,c,h),this.props.needsUpdate=this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.count=xo(this.index,this.capacity)}reset(){this.index=this.mesh.count=0}};function hv(){let i=document.createElement("canvas");i.width=48,i.height=88;let t=i.getContext("2d");t.beginPath(),t.moveTo(21,1),t.bezierCurveTo(20,33,3,33,4,55),t.bezierCurveTo(4,93,46,89,43,56),t.bezierCurveTo(43,34,29,39,27,1),t.closePath();let e=t.createRadialGradient(25,70,1,22,56,30);e.addColorStop(0,"#c6210ee1"),e.addColorStop(.49,"#710605f3"),e.addColorStop(.71,"#360104fc"),e.addColorStop(1,"#30000280"),t.fillStyle=e,t.fill(),t.clip();let n=t.createRadialGradient(10,40,0,11,42,14);return n.addColorStop(0,"#ffc098aa"),n.addColorStop(.37,"#ff9a7050"),n.addColorStop(1,"#ffab6c00"),t.fillStyle=n,t.fillRect(0,18,42,54),i}var Bu=class{constructor(){let t=document.getElementById("blood");this.bead=hv(),this.brush=[zu("glass",4187),zu("glass",944)],this.sides=[-1,1].map(e=>{let n=document.createElement("canvas");return n.width=376,n.height=960,n.style.cssText="position:fixed;inset:0 auto auto 0;width:min(23vw,39vh);height:100%;pointer-events:none;display:none",e===1&&(n.style.left="auto",n.style.right="0",n.style.transform="scaleX(-1)"),n.setAttribute("aria-hidden","true"),t?.after(n),{ctx:n.getContext("2d"),strokes:[]}})}reset(){for(let{ctx:t,strokes:e}of this.sides)e.length=0,t.clearRect(0,0,376,960),t.canvas.style.display="none"}hit(t,e){for(let n=0;n<2;n++){let s=e*(1+t*(n===0?-1:1))*.66;if(s<.14)continue;let{strokes:r}=this.sides[n],o=85+an()*640,a=Array.from({length:19},(l,c)=>{let h=7+an()**1.6*249;return{x:h,y:o+(an()-.5)*277-h*.23,r:1.8+an()**3*10,len:c%3?8+an()*38:92+an()*162,delay:an()*.45}});r.push({t:0,y:o,strength:s,drops:a,brush:this.brush[+(an()>.5)],life:2.2+s+an()*.9,angle:(an()-.55)*1.6}),r.length>3&&r.shift()}}draw(t){for(let{ctx:e,strokes:n}of this.sides)if(n.length){e.canvas.style.display="block",e.clearRect(0,0,376,960);for(let s=n.length-1;s>=0;s--){let r=n[s],o=r.t+=t;if(o>=r.life){n.splice(s,1);continue}let a=ql(o/.075)*ql((r.life-o)/(r.life*.78))*xo(.99,.42+r.strength*.52),l=(370+xo(1.5,r.strength)*156)*(.76+.24*ql(o/.16));e.save(),e.globalAlpha=a,e.translate(32,r.y+14*o),e.rotate(r.angle),e.drawImage(r.brush,-l*.34,-l*.5,l,l),e.restore(),e.save(),e.lineCap="round";for(let c of r.drops){let h=ba(0,o-c.delay),u=c.len*(1-Math.exp(-h*h*.68)),f=c.x+vs(u*.077+c.x)*1.6,d=c.y+u+4*o,m=c.r*(1-.29*u/c.len);e.globalAlpha=a*.6,e.strokeStyle="#520207",e.lineWidth=m*.56,e.beginPath(),e.moveTo(c.x,c.y),e.bezierCurveTo(c.x-4,c.y+u*.41,f+3,d-u*.29,f,d),e.stroke(),e.globalAlpha=a,e.drawImage(this.bead,f-1.23*m,d-2.92*m,m*2.46,m*4.5)}e.restore()}n.length||(e.canvas.style.display="none")}}},Zl=class{constructor(t){this.clock={value:0},this.water=new Yl(t,this.clock,!1,184),this.walls=new Yl(t,this.clock,!0,72),this.glass=new Bu}reset(){this.clock.value=0,this.water.reset(),this.walls.reset(),this.glass.reset()}hurt(t=0,e=1){this.glass.hit(t,e)}soil(t,e){for(let n=0;n<3;n++){let s=an()*Bs*2,r=.43*n;this.water.add(this.clock.value,t+r*go(s),.012,e+r*vs(s),2.9-n*.57,2.3-n*.78,s,-1,.84,.91+an()*.09)}}stain(t){let e=t.type==="warden"?1.24:t.type==="crawler"?.78:1;for(let n=0;n<4;n++){let s=an()*Bs*2,r=.36*n*e,o=(n?1.3+an():3.22)*e;this.water.add(this.clock.value,t.x+r*go(s),.014,t.z+r*vs(s),o,o*(.46+an()*.44),s,-1,n?.71:.98,an()*.17)}}hit(t,e,n){let s=n?1.42:t.dead?1.2:.92,r=ba(.001,lv(e.vx,e.vz)),o=e.vx/r,a=e.vz/r,l=t.x,c=t.z;for(let g=0;g<2;g++){let p=(.26+an()*.41+g*.63)*s;this.water.add(this.clock.value,l+p*o,.013,c+p*a,(2.3-g*.5)*s,(1.25-g*.64)*s,Math.atan2(-a,o)+(an()-.5)*.6,-1,.88)}let h=4.85*s,u=0,f=0,d,m;for(let g of[0,1]){let p=g?a:o;if(xr(p)<.01)continue;let y=Math.sign(p),v=((g?15:11)*y-(g?c:l))/p;if(!(v<=0||v>h))if(h=v,d=l+o*v,m=c+a*v,u=g?y>0?Bs:0:-y*Bs/2,g){let _=y>0&&xr(d)<2.72;m-=y*(_?.45:xr(xr(d)-8)<1.5?.2:.016)}else{let _=xr(m+4)<1.56||xr(m-11.5)<1.56;d-=y*(_?.42:.016)}}for(let g of Dl){if(g.h<2)continue;let p=g.x-l,y=g.z-c,v=p*o+y*a,_=p*a-y*o;if(v<0||xr(_)>.74)continue;let b=v-Math.sqrt(.74**2-_*_);b<0||b>h||(h=b,f=.776,u=Math.atan2(o*b-p,a*b-y),d=g.x+vs(u)*f,m=g.z+go(u)*f)}if(d===void 0)return;let x=ba(.6,e.y+h*((e.vy||0)/r-.08)+(an()-.5)*.32);this.walls.add(this.clock.value,d,x-.39,m,f?1:(1.68+.9*an())*s,(2.15+.61*an())*s,u,f,.95)}draw(t){this.clock.value+=t,this.glass.draw(t)}};function Ed(i,t){if(!i.extensions.has("EXT_color_buffer_float")||!i.extensions.has("OES_texture_float_linear"))return null;let e=new si(16,16,{type:Ki,format:Kn,samples:4,generateMipmaps:!0,minFilter:$n});e.depthTexture=new sr(16,16,$i);let n=new Uint8Array(256*256);for(let c=0;c<n.length;c++)n[c]=Math.random()*256;let s=new Mi(n,256,256,ro);s.magFilter=s.minFilter=xn,s.wrapS=s.wrapT=vi,s.needsUpdate=!0;let r={colorMap:{value:e.texture},depthMap:{value:e.depthTexture},grain:{value:s},inv:{value:t.projectionMatrixInverse},viewToWorld:{value:t.matrixWorld},size:{value:new Dt},clock:{value:0},attack:{value:0},toll:{value:10},tension:{value:0},vision:{value:new Te},turn:{value:new Dt}},o=new Zi,a=new ds(-1,1,1,-1,0,1),l=new xe(new Le(2,2),new Oe({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:`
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
 }`}));return o.add(l),{begin(){i.setRenderTarget(e)},draw(c,h,u,f,d={}){r.toll.value=u,r.tension.value=f,r.clock.value=c,r.attack.value=h;let{clamp:m}=vn;r.vision.value.set(m(d.x??0,-1,1),m(d.y??0,-1,1),m(d.blur??0,0,1),m(d.fear??0,0,1)),r.turn.value.set(d.turnX??0,d.turnY??0).clampLength(0,1),i.setRenderTarget(null),i.clear(),i.render(o,a)},resize(){let c=i.getDrawingBufferSize(r.size.value);e.setSize(c.x,c.y)}}}function Ad(i,t){for(let e of i)e.onBeforeCompile=n=>{n.uniforms.dampNoise={value:t},n.vertexShader=`varying vec3 chapelPos;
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
        `)}}function uv(i){let t=[],e=[],n=[],s=Array.from({length:8},()=>.04+i()*.33),r=[[-1+s[0],-1],[1-s[1],-1],[1,-1+s[2]],[1,1-s[3]],[1-s[4],1],[-1+s[5],1],[-1,1-s[6]],[-1,-1+s[7]]];for(let l=0;l<4;l++)for(let c=0;c<8;c++){let h=l===0||l===3?.74+i()*.19:1;if(t.push(r[c][0]*h,[-1,-.72,.61,1][l]+i()*.21,r[c][1]*h),n.push([.34,.78,.92,1][l]),l>0){let u=l*8+c,f=l*8+(c+1)%8;e.push(u-8,u,f,u-8,f,f-8)}(l===0||l===3)&&c>1&&e.push(l*8,l*8+(l===3?c:c-1),l*8+(l===3?c-1:c))}let o=new De;o.setAttribute("position",new le(t,3)),o.setIndex(e);let a=o.toNonIndexed();return a.computeVertexNormals(),a.userData.ao=e.map(l=>n[l]),a}function*Cd(i){let{r:t,vec:e,bake:n,rot:s,box:r,rod:o,tube:a,sphere:l,ringGeo:c,pillar:h,skullMat:u,cranium:f,bones:d,stone:m,wood:x,iron:g,metal:p,bone:y,fabric:v,rock:_,trim:b,deep:E,rust:R,black:P,candles:w,stain:T,panel:F}=i,{sin:V,cos:I,PI:L,min:k,max:H,floor:Y}=Math,N=2*L,rt=Array.from({length:9},()=>uv(t)),ht=new Hi(1,0),ut=ku(m),At=ku(g);i.sectional.add(ut),i.sectional.add(At),ut.emissiveMap=ut.map,ut.emissive.setHex(3224891),ut.shininess=14,At.emissive.setHex(854536),At.shininess=29;let It=[_,b,10722705,7694688,11184293,7104350,7959657],Yt=[9335870,11836019,6571320,7234903],pt=[13547927,10323299,14142639,9931118,11509118],K=M=>M[Math.floor(t()*M.length)],lt=(M,U,G,$,X,q,tt,ct,Q)=>n(K(rt),ut,K(It),M,U,G,$,X,q,s(tt,ct,Q)),Ct=f(16,13),kt=(M,U,G,$,X,q=1,tt=-.04)=>{let ct=new Pe().setFromEuler(new rn(tt,$,X,"YXZ")),Q=e(0,.145*q,0).applyQuaternion(ct);n(Ct,u,K(pt),M-Q.x,U+.135*q-Q.y,G-Q.z,q,q,q,ct)};function St(M,U,G=R){let $=new Vi(M),X=H(1,Math.round($.getLength()/U)),q=e(0,1,0),tt=new Pe,ct=new Pe;for(let Q=0;Q<=X;Q++){let et=$.getPointAt(Q/X);ct.setFromUnitVectors(q,$.getTangentAt(Q/X)),tt.setFromAxisAngle(q,.31+Q%2*L*.5+t()*.23),n(c,At,G,et.x,et.y,et.z,U*.49,U*.766,U*.713,ct.multiply(tt))}}function Jt(M,U,G,$=x){let X=K(Yt);o($,X,M,U,G,5,G*.78);let q=U.clone().sub(M).normalize();for(let tt=0;tt<5;tt++){let ct=t()*N,Q=e(V(ct)*G*.64,I(ct)*G*.45,V(ct+1.4)*G*.72).add(U);o($,X,Q,Q.clone().addScaledVector(q,G*(.35+2.6*t())),G*.28,3,.002)}}function ue(M,U,G,$,X,q){for(let tt=0;tt<q;tt++){let ct=t()**.865,Q=t()*N,et=M+I(Q)*G*ct,ft=U+V(Q)*$*ct,wt=(.1+.19*t())*(1.07-ct*.6),Tt=wt*(.31+.59*t()),vt=wt*(.5+.63*t()),Wt=X*(1-ct)**1.63;lt(et,Wt*(.41+.59*t())+Tt*.39,ft,wt,Tt,vt,(t()-.5)*.85,t()*L,(t()-.5)*.77)}for(let tt=0;tt<q*1.15;tt++){let ct=.61+t()*.91,Q=t()*N,et=.009+.079*t()**1.6;n(ht,ut,K(It),M+I(Q)*G*ct,.013,U+V(Q)*$*ct,et*1.37,et*.71,et,s(t(),t(),t()))}}function B(M,U,G,$,X,q,tt,ct){let Q=(et=.05)=>{let ft=Math.sqrt(t()),wt=N*t();return e(M+I(wt)*$*ft,G+et+q*(1-ft*ft)*(.27+.73*t()),U+V(wt)*X*ft)};for(let et=0;et<ct;et++){let ft=Q(.022),wt=t()*N,Tt=.093+t()*.246,vt=ft.clone().add(e(I(wt)*Tt,(t()-.5)*.16,V(wt)*Tt));vt.y=H(G+.012,vt.y);let Wt=.012+.013*t(),W=K(pt);o(y,W,ft,vt,Wt,5,Wt*.79);for(let bt of[ft,vt])n(ht,y,W,bt.x,bt.y,bt.z,Wt*2.13,Wt*1.46,Wt*1.84,s(t()*N,t(),t()))}for(let et=0;et<tt;et++){let ft=Q(-.028);kt(ft.x,ft.y,ft.z,(t()-.5)*3.35,(t()-.5)*2.35,.77+.37*t(),-.48+t()*.81)}}function Ut(M,U,G,$){let X=(q,tt,ct)=>e(M+q*I($)+ct*V($),U+tt,G-q*V($)+ct*I($));for(let q=0;q<10;q++){let tt=.152+.05*V(q*.47),ct=.132+.041*I(q*.32),Q=q*.043-.18,et=[];for(let wt=0;wt<9;wt++){let Tt=wt*.62-.87;et.push(X(tt*I(Tt),.112+ct*V(Tt),Q+.031*I(Tt*.75)))}a(y,K(pt),et,.01+t()*.005,10,4);let ft=X(.006,.214,Q);n(ht,y,12168328,ft.x,ft.y,ft.z,.052,.051,.031,s($,0,.1))}}function ne(M,U,G,$,X){St([e(M+.38,8,G-.16),e(M,U+X,G)],.148);for(let q of[0,.129,.72,.86]){let tt=q>.75?.72:1,ct=new ri($*tt,.031,5,19);n(ct,g,R,M,U+X*q,G,1,1,1,s(L/2))}for(let q=0;q<10;q++){let tt=q*L/5,ct=$*V(tt),Q=$*I(tt);q===3||q===4||a(g,E,[e(M+ct,U,G+Q),e(M+ct,U+X*.67,G+Q),e(M+ct*.75,U+X*.86,G+Q*.75),e(M,U+X,G)],.019,7,5)}o(x,10589054,e(M,U-.018,G),e(M,U+.012,G),$,13),kt(M-.04,U+.034,G+.11,.42,.58),d(M,U+.09,G,8),Ut(M,U+.226,G,-.39)}St([e(-5.07,7.42,.69),e(-7.16,5.76,-.33),e(-9.18,5.83,-1.39),e(-10.85,6.93,-2.9)],.207),St([e(-5.46,6.93,-.41),e(-6.32,5.41,-1.17),e(-7.49,4.77,-2.11),e(-9.87,5.75,-3.11),e(-10.78,6.9,-4.42)],.144,12358774),St([e(5.6,7.65,.18),e(7.48,5.75,-2.3),e(9.37,6.01,-4.09),e(10.59,7.6,-6.4)],.236),St([e(-5.06,6.32,.77),e(-4.47,5.02,-1.22),e(-4.42,3.45,-3.23),e(-4.49,3.66,-5.2),e(-5.12,6.03,-7.12)],.164),St([e(5.75,5.68,-7.76),e(6.43,3.98,-7.2),e(7.28,3.66,-6.76),e(9.63,4.76,-6.8),e(10.8,5.88,-7.59)],.18),yield,ne(-6.45,2.58,-2.12,.379,1.49),ne(8.17,3.17,6.31,.32,1.16),ne(-8.87,3.81,11.16,.474,1.62);for(let[M,U]of[[-10.8,-6.68],[-10.89,1.78],[-8.36,-14.71]]){yield;let G=U<-12,$=(ct,Q,et)=>G?e(M+ct,Q,U+et):e(M+et,Q,U+ct),X=(ct,Q,et,ft,wt,Tt,vt=x,Wt=9994605)=>{let W=$(ct,Q,et);r(vt,Wt,W.x,W.y,W.z,ft,wt,Tt,G?0:L*.5)};X(0,2.12,.15,1.48,4.04,.19,g,P);for(let ct of[-1,1])X(ct*.77,2.04,.27,.129,4.29,.39,m,_);for(let ct=0;ct<9;ct++){let Q=.18+.422*ct;X(0,Q,.295,1.46,.067,.36);for(let et=0;et<5;et++){if(t()>.83)continue;let ft=$((et-2)*.279,Q+.06,.39);kt(ft.x,ft.y,ft.z,(G?0:L*.5)+t()-.5,t()-.5,.77+t()*.38,-.12+t()*.32)}}let q=$(.42,3.81,.61),tt=$(-.67,.27,.61);o(x,R,q,tt,.042,5)}yield;for(let[M,U,G,$,X,q]of[[-5.05,.23,1.13,1.55,.7,64],[5.05,-.03,1.65,2.11,1.12,113],[5.12,-8,1.36,1.39,.62,59],[-10.84,-2.21,.85,1.88,1.04,47],[-2.65,7.63,.84,.95,.42,35],[2.61,7.6,.86,1.31,.26,28],[10.66,-4.39,1.03,3.44,1.87,116],[8.65,-12.1,2.71,2.48,2.15,127],[-9.1,14.58,2.32,1.34,1.41,55],[-4.55,-12.7,1.99,1.43,1.63,78],[9.94,11.46,.99,2.05,.86,72]])ue(M,U,G,$,X,q),yield;for(let[M,U,G,$,X,q,tt,ct]of[[-4.69,.79,.034,1.04,.94,.48,17,96],[-9.94,-5.73,.031,.56,1.36,.56,12,77],[-5.69,-8.3,.09,.7,1.39,.38,9,53],[8.63,-11.8,.111,1.27,.77,.698,14,39],[-2.44,7.98,.066,.69,.53,.24,8,65],[2.76,7.45,.061,.76,.51,.23,4,33],[3.77,-12.11,.58,.74,1.02,.68,13,77],[-6.45,14.56,.056,2.36,.61,.53,11,67],[10.38,10.82,.02,.62,.86,.32,8,58]])yield,B(M,U,G,$,X,q,tt,ct);yield;for(let M=0;M<7;M++){let U=.45+M*.137;lt(10.92-.31*V(U),.39+M*.349,-4.95+.76*I(U),.419,.263,.51,t()*.298,t()*.49,-.19)}for(let M=0;M<5;M++){let U=e(10.38+t()*.22,.13,-2.14-t()*1.19),G=e(10.73,2.64+t()*1.92,-4.16-t()*1.198);Jt(U,G,.102+t()*.124)}for(let[M,U,G,$,X]of[[10.44,-5.97,3.43,0,4.2],[8.3,-14.51,3.92,-1.97,1.8],[5.27,.65,4.35,.31,-.027],[-10.55,-4.29,2.15,.13,1.97],[-7.24,14.54,2.67,2.14,.187]])Jt(e(M,.08,U),e(M+$,G,U+X),.157),Jt(e(M+.16,.12,U+.17),e(M+$*.84,G*.77,U+X*.86),.091);Ut(-3.98,.056,.54,.42),Ut(-1.91,.018,7.698,-1.19),Ut(5.82,.28,1.42,.46),Ut(-3.57,.08,-9.71,-.68);for(let M=0;M<59;M++){let U=N*t(),G=(t()<.5?-1:1)*(2.5+t()*7.3),$=-9.82+22.54*t(),X=.13+t()*.51;Jt(e(G,.038,$),e(G+X*V(U),.012+t()*.066,$+X*I(U)),.023+t()*.046)}yield,St([e(-2.89,.831,7.32),e(-2.54,.91,7.54),e(-2.24,.826,7.66),e(-2.035,.61,7.681),e(-2.027,.213,7.731),e(-1.75,.095,7.687),e(-1.26,.033,7.398)],.103,11241318),St([e(2.265,.82,7.37),e(2.177,.81,7.212),e(2.13,.31,7.036),e(2.01,.09,6.847)],.093);for(let M=0;M<4;M++){let U=.97+M*.791;lt(-2.297,.202+M*.114,7.34,.234,.106,.267,.062*M,U,.086)}for(let M=0;M<11;M++)lt(5.02+.411*V(M*1.35),.199+M*.092,.74+.243*I(M),.391,.149,.366,t()*.161,t()*1.783,t()*.28);St([e(5.11,5.6,.876),e(5.27,4.88,.907),e(5.808,3.67,.49),e(5.598,2.51,-.11)],.12);for(let[M,U,G,$,X,q]of[[-4.9,1.903,.633,-4.42,2.11,1.31],[4.68,2.44,.361,4.31,2.91,.91],[-5.143,1.8,-7.35,-5.181,1.89,-6.47],[-10.59,2.19,-4.039,-10.14,2.31,-3.84],[-10.59,2.08,-3.796,-10.074,2.09,-3.918],[.63,2.84,14.48,.772,2.48,13.81]])Jt(e(M,U,G),e($,X,q),.049);function te(){let M=document.createElement("canvas");M.width=512,M.height=768;let U=M.getContext("2d");for(let $=0;$<87;$++){let X=256+(t()-.5)*442,q=.7+t()**4*11,tt=67+t()**1.81*633;U.lineWidth=q,U.lineCap="round";let ct="rgba("+(72+Y(t()*61))+",10,6,"+(.21+t()*.68)+")";U.strokeStyle=ct,U.fillStyle=ct,U.beginPath(),U.moveTo(X,-5);for(let Q=1;Q<20;Q++)U.lineTo(X+V(Q*.53+$)*2+t()*1.8,tt*Q/20);U.stroke(),U.beginPath(),U.ellipse(X,tt,q*.49,q*.92,0,0,N),U.fill()}for(let $=0;$<3100;$++){let X=256+(t()-.5)*492,q=t()**4*702,tt=.13+t()**2*5;U.fillStyle="rgba(89,7,7,"+(.13+t()*.68)+")",U.beginPath(),U.ellipse(X,q,tt*.76,tt*1.36,t()-.5,0,N),U.fill()}let G=new kn(M);return G.colorSpace=nn,new Zn({map:G,side:$e,depthWrite:!1,transparent:!0,specular:5576468,shininess:26,emissiveMap:G,emissive:7538688})}yield;let Et=te(),Ot=(M,U,G,$,X,q)=>n(F,Et,16777215,M,U-X*.5,G,$,X,1,s(0,q));Ot(.082,2.113,-12.439,1.24,1.26,0),Ot(-10.588,2.177,-4.01,.96,2.06,L*.5),Ot(-10.589,2.04,-3.83,.51,1.026,L*.5),Ot(.703,2.816,14.532,.846,2.182,L),Ot(-4.191,.629,.516,.573,.532,0),Ot(2.126,.714,7.59,.75,.577,-L*.5),Ot(-2.128,.714,7.62,.59,.676,L*.5);for(let[M,U,G,$,X]of[[-10.588,-4.179,1.31,1.41,L*.5],[.722,14.542,1.399,1.613,L],[10.584,-5.031,.719,.661,-L*.5]])n(F,T,16777215,M,X===L?2.668:1.926,U,G,$,1,s(0,X));let Pt=new Le(1.266,2.37,21,18),$t=Pt.attributes.position;for(let M=0;M<$t.count;M++){let U=$t.getX(M),G=$t.getY(M);$t.setX(M,U+G*.138+.082*V(3.8*G)),$t.setZ(M,.143*V(16*U+2*G)+.084*I(24*U-1.3*G)),$t.setY(M,G+.36*U)}Pt.computeVertexNormals(),n(Pt,v,10186601,10.186,2.69,-4.81,1,1,1,s(-.11,-L*.5)),St([e(10.415,4.45,-5.12),e(10.083,3.74,-4.67),e(10.063,3.799,-4.133),e(10.406,4.44,-3.62)],.083,10254421);let ee=6.87,ye=-4.46;St([e(7.44,10.01,-4.02),e(ee,3.83,ye)],.151);for(let M=0;M<3;M++){let U=M*N/3;St([e(ee,3.81,ye),e(ee+.377*V(U),2.994,ye+.377*I(U))],.074,11571302)}h(p,R,ee,ye,[[.031,2.58],[.169,2.639],[.278,2.777],[.362,2.948],[.396,2.994],[.396,3.029],[.313,3.049],[.253,2.901],[.001,2.892]],21),w(ee,2.904,ye,7,.253);for(let M=0;M<6;M++){let U=e(-2.519+t()*.19,.788+t()*.04,7.897),G=e(-2.17+t()*.18,.812+M*.024,7.59+.157*t());o(y,K(pt),U,G,.021,7,.016);for(let $ of[U,G])l(y,K(pt),$.x,$.y,$.z,.036,.031,.047,t())}St([e(-2.59,.912,7.699),e(-2.26,.993,7.592),e(-2.16,.872,7.526),e(-2.092,.67,7.432),e(-2.123,.31,7.289),e(-1.93,.067,7.15)],.108,11507062);for(let M=0;M<7;M++){let U=.206+M*.12;lt(10.209,U,3.187+t()*.42,.244+t()*.076,.125,.27,.147,t(),t()*.042)}let D=ku(x);for(let[M,U]of[[-9.984,-6.47],[-9.917,1.543],[10.155,1.92]]){let G=M<0?-10.093:10.082;for(let $=0;$<2;$++){let X=U+$*.27,q=e(G,.243,X+.064),tt=e(G+.078,1.59+$*.319,X);o(D,5652524,q,tt,.046,5)}}}function ku(i){let t=i.clone();return t.onBeforeCompile=i.onBeforeCompile,t}var Rd="./assets/panels.webp?v=95e49455e68c";var Id="./assets/chapelStone.webp?v=0a87a837a1ec";var Pd="./assets/chapelFloor.webp?v=2011b79db512";function*Ld(i){function t(b,E=!0){let R=new kn(b);return R.colorSpace=E?nn:Gi,R.wrapS=R.wrapT=vi,R.anisotropy=4,R}function e(b){let E=new Float32Array(b*b);for(let R=0;R<E.length;R++)E[R]=i()-.5;return(R,P)=>{R*=b,P*=b;let w=Math.floor(R),T=Math.floor(P),F=w&b-1,V=(T&b-1)*b,I=w+1&b-1,L=(T+1&b-1)*b;return R-=w,P-=T,R=R*R*(3-2*R),P=P*P*(3-2*P),(E[F+V]*(1-R)+E[I+V]*R)*(1-P)+(E[F+L]*(1-R)+E[I+L]*R)*P}}let n=[4,8,16,32,64,128,256].map(e);function s(b,E=b){let R=document.createElement("canvas");return R.width=b,R.height=E,R}function r(b=512){let E=s(b),R=E.getContext("2d"),P=R.createImageData(b,b),w=new Float64Array(b*b);for(let T=0;T<w.length;T++)w[T]=.2*(i()-.5);return{data:P.data,grain:w,finish(T=!0){return R.putImageData(P,0,0),t(E,T)}}}function o(b,E,R,P,w){b[E]=R,b[E+1]=P,b[E+2]=w,b[E+3]=255}function a(b,E,R,P,w,T,F,V,I,L,k,H){let Y=(L+.6*k+.3*H)*.025;T=T*P+Y;let N=Math.floor(T);T-=N,w=w*R+.45*(N&1)+.15*Math.sin(N*2*Math.PI/P)+Y*.6;let rt=Math.floor(w);w-=rt;let ht=Math.min(Math.min(w,1-w)*P/R,Math.min(T,1-T)),ut=Math.min(1,ht*31),At=ht<.047?(T<.05||w<.04?1:-1)*.2:0,It=(160+48*F+125*V+14*Math.sin((rt+1)*2*Math.PI/R+N*2*Math.PI/P))*(.25+.75*ut+At*ut),Yt=Math.max(0,I*2+L*.4);o(b,E,It*(.98+.05*Yt),It*.98,It*(1.01-.12*Yt))}let l=r(),c=r();yield;let h=r(),u=r(256),f=r();yield;let d=s(256,640),m=d.getContext("2d");m.fillStyle="#590d14",m.fillRect(0,0,256,640),m.strokeStyle="#b1874f",m.lineWidth=4,m.strokeRect(12,10,232,609),m.strokeRect(22,20,212,589),m.translate(128,240);for(let b=0;b<24;b++)m.rotate(Math.PI/12),m.beginPath(),m.moveTo(0,40),m.lineTo(0,b%3===0?88:62),m.stroke();m.beginPath(),m.arc(0,0,38,0,Math.PI*2),m.stroke(),m.fillStyle="#b1874f",m.beginPath(),m.moveTo(0,-27),m.lineTo(12,0),m.lineTo(0,27),m.lineTo(-12,0),m.fill(),m.fillRect(-5,39,10,184),m.resetTransform();for(let b=0;b<6e3;b++)m.fillStyle="rgba(15,12,8,"+i()*.42+")",m.fillRect(i()*256,i()*640,i()*6,i()*6);m.globalCompositeOperation="destination-out";for(let b=0;b<256;b+=5){let E=i()*70+Math.abs(b-128)*.75;m.beginPath(),m.moveTo(b-10,640),m.lineTo(b+4,640-E),m.lineTo(b+10,640),m.fillStyle="#fff",m.fill()}for(let b=0;b<120;b++)m.beginPath(),m.ellipse(i()*256,i()*640,i()*2,i()**3*45,.02,0,Math.PI*2),m.fill();yield;let x=r(256),g=r();yield;for(let b=0,E=0;b<512;b++){let R=b/512;for(let P=0;P<512;P++,E++){let w=P/512,T=n[0](w,R),F=n[1](w,R),V=n[2](w,R),I=n[3](w,R),L=n[4](w,R),k=n[5](w,R),H=n[6](w,R),Y=.8*T+.6*F+.43*V+.3*I,N=.3*L+.25*k+.2*H,rt=E*4,ht=158+57*Y+135*(N+l.grain[E])+17*k+18*H,ut=Math.max(0,V+L+Y*.5);o(l.data,rt,ht,ht-6*ut,ht-25*ut);let At=Math.max(0,Math.min(1,(-Y+V*.4+k*.27-.16)*3)),It=174+62*Y+95*(N+c.grain[E])+12*Math.sin((R+V*.002)*510*Math.PI);o(c.data,rt,It*(1-.67*At),It*(.84-.06*At),It*(.63+.15*At)),o(h.data,rt,128+78*(Y+.34*V+.5*I+.27*L+.17*k),128+124*(n[3](w+.5,R+.1)+.74*L+.55*k+.4*H),128+163*(N+h.grain[E]));let Yt=152+58*Y+85*(N+f.grain[E])+53*n[5](w+.01*Y,R*.125)+39*n[6](w+.004*V,R*.0625);if(o(f.data,rt,Yt,Yt*.75,Yt*.56),a(g.data,rt,4,8,w,R,Y,N+g.grain[E],V,L,k,H),((P|b)&1)===0){let pt=(b>>1)*256+(P>>1),K=180+85*Y+88*(N+u.grain[pt]);o(u.data,4*pt,.815*K,.915*K,K),a(x.data,4*pt,6,6,w,R,Y,N+x.grain[pt],V,L,k,H)}}(b%64===63||b===7)&&(yield)}let p=x.finish(),y=l.finish();function v(b,E){E.wrapS=E.wrapT=Hr,uo(b,E)}let _=t(y.image);return v(Id,_),yield,v(Pd,p),yield,{brick:g.finish(),flags:p,rubble:y,bronze:c.finish(),water:h.finish(!1),stained:u.finish(),oak:f.finish(),banner:t(d),worn:_}}function Dd(i,t,e){let n=new si(512,288,{type:t.extensions.has("EXT_color_buffer_float")?Ki:di,depthBuffer:!0}),s=new gn;s.layers.set(2);let r=Array.from({length:10},()=>new z(0,0,-10)),o=new he,a=new z,l={rock:{value:e.flags},water:{value:e.water},reflected:{value:n.texture},viewProj:{value:o},time:{value:0},combat:{value:0},ring:{value:r},hasMirror:{value:0}},c=new xe(new Le(22.1,30.1),new Oe({uniforms:l,vertexShader:`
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
    }`}));c.rotation.x=-Math.PI/2,c.renderOrder=2,i.add(c);let h=!0,u=-1,f=0;return c.onBeforeRender=(d,m,x)=>{if(!h||x===s||!x.isPerspectiveCamera||u===l.time.value)return;u=l.time.value,x.getWorldPosition(s.position),s.position.y*=-1,x.getWorldDirection(a),a.y*=-1,s.up.setFromMatrixColumn(x.matrixWorld,1),s.up.y*=-1,s.lookAt(a.add(s.position)),s.projectionMatrix.copy(x.projectionMatrix),s.projectionMatrixInverse.copy(x.projectionMatrixInverse),s.updateMatrixWorld(!0),o.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);let g=t.getRenderTarget(),p=t.shadowMap.autoUpdate,y=t.xr.enabled;t.xr.enabled=!1,t.shadowMap.autoUpdate=!1,t.setRenderTarget(n),t.clear(),t.render(i,s),t.setRenderTarget(g),t.xr.enabled=y,t.shadowMap.autoUpdate=p,l.hasMirror.value=1},{update(d,m,x){l.time.value=d,l.combat.value=m,h=x,x||(l.hasMirror.value=0)},reset(){for(let d of r)d.set(0,0,-10);u=-1,f=0},ripple(d,m){r[f++%r.length].set(d,m,l.time.value)}}}var Ye=Math.PI,ti=Ye*2,{sin:ce,cos:Ae}=Math,Rt=(i,t,e)=>new z(i,t,e),Ei=16777215,cn=[-1,1];function*Ud(i,t){let e=395481,n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=yield*Ld(n);yield;let r=new Xn;r.name="\u0421\u043E\u0431\u043E\u0440";let o=new Xn;o.name="\u041D\u0435\u043C\u043E\u0439 \u043A\u043E\u043B\u043E\u043A\u043E\u043B",o.position.set(0,8.635,-11.84),o.scale.set(1.147,1.129,1.11),r.add(o),i.add(r),i.background=new Kt(1647661),i.fog=new Vo(4410968,.0256);let a=new cr(12967929,9405586,.73),l=new Ns(12770815,1.57);l.position.set(-5,12,-12);let c=new Ns(13820927,.62);c.position.set(6,6,9);let h=new Si(16718856,0,12,1.55),u=new Si(16756057,.73,4.6,1.71);u.position.set(6.87,3.31,-4.46);let f=new Si(7511232,5.18,7.37,1.39);f.position.set(-8,4.711,3.224),r.add(u,f),h.position.set(0,2.85,-11.1),r.add(a,l,c,h);let d=[],m=[];for(let S of cn)for(let A of[-8,0,8]){let O=new Si(16750918,1.55,4.5,1.65);O.position.set(S*3.94,1.32,A+.34),d.push(O),r.add(O)}function x(S,A,O,Z,st,ot={}){let mt=new Zn({map:S,vertexColors:!0,shininess:O,specular:Z,bumpMap:st?S:null,bumpScale:st,...ot});return mt.userData.scale=A,mt}let g=x(s.brick,.195,17,2237732,.17),p=x(s.worn,.55,22,3948870,.113),y=x(s.bronze,.97,49,8353132,.074),v=x(s.rubble,.88,38,5262405,.024),_=x(s.oak,.34,12,2368286,.07),b=x(s.rubble,1.15,10,2103057,.018),E=x(s.banner,0,5,1182988,0,{side:$e,alphaTest:.5}),R={value:0},P={value:15};Ad([g,p,_,v],s.water),E.onBeforeCompile=S=>{S.uniforms.windTime=R,S.uniforms.hitAge=P,S.vertexShader=`uniform float windTime,hitAge;
`+S.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float loose=pow(1.-uv.y,1.57);
      float blow=exp(-2.3*hitAge)*sin(hitAge*7.6);
      transformed.z+=loose*(.089+.066*sin(windTime*.79+position.x+position.y*1.74)+.8*blow);
      transformed.x+=loose*.073*sin(windTime*1.48+position.z+position.y*.93);
      transformed.y+=loose*(.044*sin(windTime*1.45+position.x*5.)+.14*blow);
    `)};let w=new on({vertexColors:!0}),T=uo(Rd);T.colorSpace=nn,T.anisotropy=4;let F=x(T,0,28,5325106,.071);F.emissiveMap=T,F.emissive.setHex(4804701),v.emissiveMap=s.rubble,v.emissive.setHex(1711392),p.emissiveMap=s.worn,p.emissive.setHex(1843492),_.emissiveMap=s.oak,_.emissive.setHex(2498076);function V(S,A,O,Z,st){let ot=new Le(Z,st,8,8),mt=ot.attributes.uv;for(let gt=0;gt<mt.count;gt++)mt.setX(gt,.004+.492*mt.getX(gt));Ut(ot,F,16249837,S,st*.5,A,1,1,1,Et(0,O))}let I=new on({vertexColors:!0,map:T,side:$e,fog:!1}),L=new on({vertexColors:!0,side:$e,color:3344128}),k=new Map,H=new Set([p,b,v]);function Y(S,A,O){if(N!==r||!H.has(S))return S.id*100;let Z=A<-7?0:A<-3?1:A<3?2:A<7?3:4,st=O<-10?0:O<-4?1:O<4?2:O<10?3:4;return S.id*100+1+st*5+Z}let N=r,rt=new Pe,ht=new he,ut=new fe,At=new Kt,It=Rt(),Yt=Rt(),pt=new Pe,K=new yi,lt=new Ds(1,6,4),Ct=new ri(1,.15,4,9),kt=Rt(0,1,0),St=Rt(),Jt=Rt();function ue(S,A,O){let Z=new O(A);return S&&Z.set(S),Z}function B(S,A,O){if(A>S.capacity){let Z=Math.max(256,A,S.capacity*2);S.pos=ue(S.pos,Z*3,Float32Array),S.nor=ue(S.nor,Z*3,Float32Array),S.uv=ue(S.uv,Z*2,Float32Array),S.col=ue(S.col,Z*3,Float32Array),S.capacity=Z}(!S.idx||O>S.idx.length)&&(S.idx=ue(S.idx,Math.max(768,O,2*(S.idx?.length||0)),Uint32Array))}function Ut(S,A,O,Z=0,st=0,ot=0,mt=1,gt=1,xt=1,_t=pt){let Zt=Y(A,Z,ot),oe=k.get(Zt);oe||(oe={mat:A,count:0,used:0,capacity:0,pos:null,nor:null,uv:null,col:null,idx:null},k.set(Zt,oe)),ht.compose(St.set(Z,st,ot),_t,Jt.set(mt,gt,xt)),ut.getNormalMatrix(ht);let{position:Re,normal:ci,uv:Ln}=S.attributes,fn=oe.count,_n=A.userData.scale,ii=S.userData.uvLength;oe.count+=Re.count;let Xe=S.index?.array;B(oe,oe.count,oe.used+(Xe?.length??Re.count));let{pos:de,nor:dn,col:Sn,uv:Ri,idx:li}=oe,Ii=N===r&&A.isMeshPhongMaterial,yr=S.userData.ao;At.set(O);for(let pn=0;pn<Re.count;pn++){It.fromBufferAttribute(Re,pn).applyMatrix4(ht),Yt.fromBufferAttribute(ci,pn).applyNormalMatrix(ut);let xi=(fn+pn)*3,es=(fn+pn)*2;if(de[xi]=It.x,de[xi+1]=It.y,de[xi+2]=It.z,dn[xi]=Yt.x,dn[xi+1]=Yt.y,dn[xi+2]=Yt.z,_n&&ii)Ri[es]=Ln.getX(pn)*ii*_n+Z,Ri[es+1]=It.y*_n;else if(_n){let qi=Math.abs(Yt.y)>.72;Ri[es]=(!qi&&Math.abs(Yt.x)>Math.abs(Yt.z)?It.z:It.x)*_n,Ri[es+1]=(qi?It.z:It.y)*_n}else Ri[es]=Ln?.getX(pn)||0,Ri[es+1]=Ln?.getY(pn)||0;let Xi=1,bs=0;if(Ii){let qi=Math.max(It.y,0);if(Xi=(.45+.55*Math.min(1,qi/.65))*(1-.47*Math.min(1,Math.max(qi-7,0)/8)),A===g&&(Xi*=.88),qi<3){let br=Math.abs(It.z-Math.round(It.z/8)*8),ns=Math.abs(It.x)-4.26;bs=.29/Math.max(.35,(qi-1.05)**2+ns*ns+br*br),A===b&&(bs+=.4)}}yr&&(Xi*=yr[pn],bs=0),Sn[xi]=At.r*(Xi+bs),Sn[xi+1]=At.g*(Xi+bs*.3),Sn[xi+2]=At.b*(Xi+bs*.08)}let Mr=oe.used;if(Xe)for(let pn=0;pn<Xe.length;pn++)li[Mr++]=fn+Xe[pn];else for(let pn=0;pn<Re.count;pn++)li[Mr++]=fn+pn;oe.used=Mr}function*ne(){let S=0;for(let A of k.values()){let O=A.mat,Z=new De;for(let[mt,gt,xt]of[["position",A.pos,3],["normal",A.nor,3],["uv",A.uv,2],["color",A.col,3]]){let _t=A.count*xt,Zt=_t<gt.length*.9?gt.slice(0,_t):gt.subarray(0,_t);Z.setAttribute(mt,new sn(Zt,xt))}let st=A.idx.subarray(0,A.used);Z.setIndex(new sn(A.count>65535?st.slice():new Uint16Array(st),1)),Z.computeBoundingSphere();let ot=new xe(Z,O);ot.matrixAutoUpdate=!1,N.add(ot),S+=Z.attributes.position.count,S>95e3&&(S=0,yield)}k.clear()}let te=new rn,Et=(S=0,A=0,O=0)=>rt.setFromEuler(te.set(S,A,O)),Ot=(S,A,O,Z,st,ot,mt,gt,xt=0,_t=0,Zt=0)=>Ut(K,S,A,O,Z,st,ot,mt,gt,Et(Zt,xt,_t)),Pt=(S,A,O,Z,st,ot,mt,gt,xt=0,_t=0)=>Ut(lt,S,A,O,Z,st,ot,mt,gt,Et(0,xt,_t));function $t(S,A,O,Z,st=12,ot=6){let mt=new Vi(O);Ut(new oa(mt,st,Z,ot,!1),S,A)}function ee(S,A,O,Z,st,ot=7,mt=st){let gt=Z.clone().sub(O),xt=gt.length(),_t=O.clone().lerp(Z,.5);Ut(new Dn(mt,st,xt,ot,1,st<.028&&S===b),S,A,_t.x,_t.y,_t.z,1,1,1,rt.setFromUnitVectors(kt,gt.normalize()))}let ye=new Map;function D(S,A,O,Z,st,ot=16,mt=0,gt=ti){let xt=st.length>=10?[ot,mt,gt,...st].join(","):null;if(xt&&ye.has(xt)){Ut(ye.get(xt),S,A,O,0,Z);return}let _t=st.map(([oe,Re])=>new Dt(oe,Re)),Zt=new sa(_t,ot,mt,gt);Zt.userData.uvLength=st.reduce((oe,Re)=>oe+Re[0],0)*gt/st.length,xt&&ye.set(xt,Zt),Ut(Zt,S,A,O,0,Z)}let M=12105132,U=14275518,G=4737611,$=7829113,X=12230255,q=9730151,tt=3552050;function ct(S,A,O,Z,st=1){D(p,M,S,A,[[O*1.2,Z],[O*1.2,Z+.2*st],[O,Z+.25*st],[O*.84,Z+.53*st],[O*.9,Z+.59*st],[O*.55,Z+.64*st],[.001,Z+.64*st]],8)}function Q(S,A,O,Z,st=p,ot=U){let mt=S.clone().lerp(A,.5);mt.y+=O;for(let gt of[S,A]){let xt=[];for(let _t=0;_t<=8;_t++){let Zt=_t/8,oe=(1-Math.cos(Zt*1.32))/(1-Math.cos(1.32)),Re=gt.clone().lerp(mt,oe);Re.y=gt.y+O*ce(Zt*1.18)/ce(1.18),xt.push(Re)}$t(st,ot,xt,Z,9,7)}}function et(S,A){D(p,M,S,A,[[1.04,-.05],[1.04,.18],[.97,.22],[.97,.35],[.83,.41],[.88,.46],[.88,.55],[.76,.61],[.68,.84],[.68,.92],[.73,.97],[.73,1.05],[.62,1.09],[.6,6.62],[.66,6.68],[.66,6.91],[.74,7.05],[.78,7.55],[1,7.63],[1,7.82],[.9,7.86],[.95,8.04],[0,8.04]],12,Ye/12);for(let O=0;O<8;O++){let Z=O*Ye/4,st=O%2===0?.166:.125,ot=S+ce(Z)*.614,mt=A+Ae(Z)*.614;D(p,O%2===0?U:M,ot,mt,[[st*1.32,.49],[st*1.35,.63],[st,.82],[st,1.09],[st*1.15,1.18],[st*.95,1.25],[st*.95,6.55],[st*1.2,6.6],[st*1.2,6.72],[st,6.78],[st*1.12,7.04],[st*1.41,7.42],[st*1.35,7.58]],7),Pt(p,U,S+ce(Z)*.79,7.24,A+Ae(Z)*.79,.12,.22,.14,Z,0)}for(let O of[1.22,6.68,7.65])D(v,q,S,A,[[.75,O],[.8,O+.026],[.8,O+.072],[.75,O+.095]],24)}for(let S of cn){Ot(g,$,S*11.25,8.35,0,.5,16.9,30),Ot(g,$,0,8.35,S*15.25,22,16.9,.5);for(let A of[.25,1.22,7.8,8.28,13]){let O=A<1?.4:.16;Ot(p,M,10.91*S,A,0,O*1.4,O,30),Ot(p,M,0,A,14.91*S,22,O,O*1.4)}for(let A of[-14.78,-8,0,8,14.78])yield,et(5.1*S,A),et(11.12*S,A),Q(Rt(5.1*S,7.84,A),Rt(11*S,7.84,A),4.12,.21);for(let[A,O]of[[-15,-8],[-8,0],[0,8],[8,15]]){yield;for(let Z of[5.1,10.85]){Q(Rt(S*Z,7.84,A),Rt(S*Z,7.84,O),5.08,.36,p,M);for(let st of[-.34,.34])Q(Rt(S*Z+st,7.7,A),Rt(S*Z+st,7.7,O),5.1,.105)}for(let Z of[A,O]){let st=[Rt(S*5.1,7.8,Z),Rt(S*4.55,10.8,Z+(A+O-2*Z)*.045),Rt(S*2.45,14.1,Z+(A+O-2*Z)*.247),Rt(0,15.23,(A+O)/2)];$t(p,M,st,.2)}}}Ot(g,G,0,16.65,0,22,.4,30);for(let S of[-14.72,-8,0,8,14.72]){Q(Rt(-5.1,7.85,S),Rt(5.1,7.85,S),7.45,.35,p,M);for(let A of[-.33,.33])Q(Rt(-5.1,7.7,S+A),Rt(5.1,7.7,S+A),7.36,.12)}yield,ye.clear();function ft(S,A,O,Z,st,ot,mt,gt,xt=!1){let _t=(de,dn,Sn=0)=>Rt(S+Ae(mt)*de+ce(mt)*Sn,dn,A-ce(mt)*de+Ae(mt)*Sn),Zt=new Qr;Zt.moveTo(-O,Z),Zt.lineTo(O,Z),Zt.lineTo(O,st),Zt.bezierCurveTo(O,st+ot*.44,O*.65,st+ot*.8,0,st+ot),Zt.bezierCurveTo(-O*.65,st+ot*.8,-O,st+ot*.44,-O,st),Zt.closePath();let oe=new ra(Zt,16),Re=oe.attributes.uv;for(let de=0;de<Re.count;de++)Re.setXY(de,(Re.getX(de)/(2*O)+.5)*.492+.506,(Re.getY(de)-Z)/(st+ot-Z));Ut(oe,gt?I:w,gt||856599,S,0,A,1,1,1,Et(0,mt));let ci=xt?.19:.13;for(let de=0;de<2;de++){let dn=O+de*.18;Q(_t(-dn,st,.06),_t(dn,st,.06),ot+de*.19,ci*(1-de*.3),p,de?U:M);for(let Sn of cn)ee(p,M,_t(dn*Sn,Z,.06),_t(dn*Sn,st,.06),ci*(1-de*.3),8)}let Ln=_t(0,Z,.04);if(Ot(p,U,Ln.x,Z,Ln.z,O*2+.44,.21,.39,mt),!gt)return;let fn=xt?6:3;for(let de=0;de<=fn;de++){let dn=(de/fn*2-1)*O;if(ee(v,G,_t(dn,Z,.03),_t(dn,st,.03),xt?.061:.035,6),de<fn){let Sn=O*2/fn;Q(_t(dn,st,.03),_t(dn+Sn,st,.03),Sn*1.1,Sn*.055,v,G)}}for(let de=Z+1;de<st;de+=1.24)ee(v,G,_t(-O,de,.02),_t(O,de,.02),.024,5);let _n=st+ot*.52,ii=(de,dn,Sn,Ri)=>{let li=_t(de,dn,.06);Ut(new ri(Sn,Ri,4,14),p,G,li.x,li.y,li.z,1,1,1,Et(0,mt))},Xe=ot*.32;ii(0,_n,Xe,O*.041),ii(0,_n,Xe*.25,O*.025);for(let de=0;de<8;de++)ii(Ae(de*Ye/4)*Xe*.68,_n+ce(de*Ye/4)*Xe*.68,Xe*.287,O*.02);if(xt)for(let de of cn)Q(_t(0,st,.07),_t(O*de,st,.07),ot*.57,.088,p,G)}ft(0,-14.74,3.45,2.47,9.23,5.12,0,11189967,!0);for(let S of cn){yield;for(let A of[-11.5,-4,4,11.5]){let O=A===4||A===-11.5?5857900:0;if(ft(S*10.78,A,1.58,O?2.44:.04,5.08,2.17,-S*Ye/2,O),!O){for(let Z=-2;Z<=2;Z++)Ot(_,10721160,S*10.68,2.4,A+Z*.594,.113,4.73,.57);if(A===-4)V(S*10.606,A,-S*Ye*.5,2.96,4.755);else for(let Z of[.42,2.58,4.35])Ot(v,5525581,S*10.57,Z,A,.086,.14,3.05);if(A!==-4)for(let Z=-2;Z<=2;Z++)for(let st of[.42,2.58,4.35])Pt(v,X,S*10.525,st,A+Z*.594,.054,.054,.054)}}for(let A of cn)ft(S*8,A*14.81,1.52,.9,5.15,2.17,A===-1?0:Ye,A===1?4608091:0);for(let A of[-8,0,8]){if(S<0&&A===0||S>0&&A===-8)continue;let O=(S<0?1.046:1.32)*(A===0?.86:1),Z=S<0?A===-8?2.78:4.33:A===0?5.01:3.036,st=new Le(O,Z,41,23),ot=st.attributes.position,mt=S<0?-.19:.132,gt=(A===0?.05:-.074)*S;for(let xt=0;xt<ot.count;xt++){let _t=ot.getX(xt),Zt=ot.getY(xt),oe=1-st.attributes.uv.getY(xt),Re=(.221*ce(_t*9.13+A)+.087*ce(_t*38.81)+.518*S*_t)*oe*oe;ot.setXYZ(xt,_t+gt*oe+oe*.088*ce(.88*Zt+A),Zt+mt*_t+Re,.124*ce(_t*12.5+A+Zt*.29)+.069*ce(21*_t-Zt*.45))}st.computeVertexNormals(),Ut(st,E,S<0?11770744:14926257,S*5.1,7.27-Z*.5,A+.849),ee(y,X,Rt(S*5.1-.83,7.27,A+.841),Rt(S*5.1+.83,7.27,A+.841),.034)}}ft(0,14.78,2.8,0,4.6,3.1,Ye,0);for(let S=-7;S<=7;S++){let A=7.57-Math.pow(Math.abs(S)/7,1.6)*2.75;Ot(_,10390655,S*.367,A/2,14.72,.354,A,.23);for(let O of[.44,1.86,3.63])Pt(v,X,S*.367,O,14.53,.045,.045,.04)}V(0,14.57,Ye,5.42,4.69),Q(Rt(-2.67,4.48,14.51),Rt(2.67,4.48,14.51),2.86,.29,p,M),Q(Rt(-2.88,4.59,14.57),Rt(2.88,4.59,14.57),3.04,.125,y,X);for(let S=-3;S<=3;S++){let A=S*.62;ee(v,G,Rt(A,4.45,14.55),Rt(A,7.08-Math.abs(S)*.28,14.55),.062)}for(let S of cn){for(let A of[.43,3.64])Ot(v,G,S*1.423,A,14.56,2.66,.15,.096);Ot(v,q,2.59*S,2.32,14.53,.14,4.7,.11),Ut(Ct,y,X,S*.553,2.03,14.427,.174,.174,.174)}yield;for(let S=0;S<5;S++)Ot(g,M,0,.088+S*.176,-13-.16*S,9.65-S*.56,.176,4-S*.32),Ot(p,U,0,.156+S*.176,-11-.32*S,9.69-S*.56,.056,.122),Ot(_,8660523,0,.181+S*.176,-11.16-.32*S,1.72,.017,.36);Ot(p,M,0,1.46,-13.23,4.2,1.15,1.31),Ot(p,U,0,2.04,-13.23,4.56,.17,1.52),Ot(p,U,0,.963,-13.23,4.43,.16,1.47);for(let S=-3;S<=3;S++){let A=S*.56;Ot(v,G,A,1.409,-12.554,.46,.69,.061),Q(Rt(A-.23,1.57,-12.49),Rt(A+.23,1.57,-12.49),.335,.041,y,X),ee(y,X,Rt(A-.23,1,-12.49),Rt(A-.23,1.57,-12.49),.042),ee(y,X,Rt(A+.23,1,-12.49),Rt(A+.23,1.57,-12.49),.042)}let wt=[],Tt=new Hi(1,0);function vt(S,A,O,Z,st){for(let ot=0;ot<Z;ot++){let mt=ot*2.399963,gt=st*Math.sqrt(ot/Z),xt=S+Ae(mt)*gt,_t=O+ce(mt)*gt,Zt=.09+n()**1.32*.371,oe=.033+n()*.039,Re=n()>.12?16573117:14989706,ci=Math.abs(S)<3.4&&O>7;if(ci){D(b,Re,xt,_t,[[oe*1.08,A],[oe+.004,A+.022],[oe*.97,A+Zt*.85],[oe,A+Zt-.02],[oe*.91,A+Zt-.001],[oe*.743,A+Zt+.008],[oe*.44,A+Zt-.013],[0,A+Zt-.017]],12),ee(_,tt,Rt(xt,A+Zt-.023,_t),Rt(xt+.003,A+Zt+.022,_t),.003,5);for(let Ln=0;Ln<12;Ln++){let fn=Ln*Ye/6,_n=Zt-.037-.13*(.5+.5*Ae(fn*2.17)),ii=Rt(xt+oe*.979*ce(fn),A+Math.max(.018,_n),_t+oe*.979*Ae(fn)),Xe=Rt(xt+oe*.913*ce(fn),A+Zt-.004,_t+oe*.913*Ae(fn));ee(b,Re,ii,Xe,.006,5,.017),Pt(b,Re,ii.x,ii.y,ii.z,.006,.014,.006)}}else ee(b,Re,Rt(xt,A,_t),Rt(xt,A+Zt,_t),oe,8,oe*.88);for(let Ln=0;Ln<(ci?0:3);Ln++){let fn=n()*ti,_n=Rt(xt+oe*.83*ce(fn),A+Zt-.013,_t+oe*.83*Ae(fn));ee(b,Re,Rt(_n.x,A+Zt*(.22+.6*n()),_n.z),_n,.01,4,.022)}wt.push([xt,A+Zt+.063,_t,.046+n()*.029,n()*50])}}function Wt(S,A){let O=new De,Z=[],st=[],ot=[],mt=[],gt=[[.018,.057,-.026,.124],[.045,.064,-.061,.139],[.082,.076,-.122,.142],[.112,.106,-.135,.124],[.144,.112,-.141,.126],[.187,.112,-.146,.136],[.229,.117,-.135,.123],[.262,.106,-.119,.098],[.287,.081,-.086,.065],[.302,.05,-.051,.035],[.31,.001,-.001,.001]];for(let xt=0;xt<=A;xt++){let _t=.018+.292*xt/A,Zt=gt.findIndex(Xe=>Xe[0]>=_t-1e-7),oe=gt[Zt],Re=gt[Math.max(0,Zt-1)],ci=(_t-Re[0])/Math.max(.001,oe[0]-Re[0]),Ln=Xe=>Re[Xe]+ci*(oe[Xe]-Re[Xe]),fn=Ln(1),_n=Ln(2),ii=Ln(3);for(let Xe=0;Xe<=S;Xe++){let de=Ye*(Xe*2/S-1),dn=Ae(de),Sn=ce(de),Ri=Sn*fn,li=Math.abs(Ri),Ii=_t,yr=(ii+_n)*.5+(ii-_n)*.5*dn,Mr=Math.hypot((li-.053)/.039,(Ii-.151+.065*li)/.031),pn=Math.hypot(li/Math.max(.005,.014+.245*(.094-Ii)),(Ii-.098)/.031),xi=1-vn.smoothstep(Mr,.67,1.18),es=1-vn.smoothstep(pn,.6,1.3),Xi=Math.exp(-(((li-.083)/.026)**2+((Ii-.109)/.017)**2)),bs=Math.exp(-(((li-.052)/.048)**2+((Ii-.186)/.015)**2)),qi=Math.exp(-(((Mr-1.19)/.245)**2)),br=.8+.18*ce(Ii*46+Sn*5)+.04*Ae(de*12+_t*25);if(dn>0&&(yr+=.035*Xi+.014*bs+.008*qi-.039*xi-.029*es,yr+=.012*Math.exp(-((li/.017)**2+((Ii-.147)/.039)**2)),Ii-=.008*Xi,br=Math.max(.004,br*Math.pow((1-.998*xi)*(1-.995*es),3.5))+.078*Xi+.09*qi),Z.push(Ri,Ii,yr),st.push(br),ot.push(Xe/S,xt/A),Xe&&xt){let ns=xt*(S+1)+Xe;mt.push(ns-S-2,ns-S-1,ns,ns-S-2,ns,ns-1)}}}return O.setAttribute("position",new le(Z,3)),O.setAttribute("uv",new le(ot,2)),O.setIndex(mt),O.userData.ao=st,O.userData.uvLength=.72,O.computeVertexNormals(),O}let W=Wt(21,16),bt=Wt(58,40),Lt=x(s.rubble,1.81,9,1775119,.011);H.add(Lt);function Nt(S,A,O,Z,st){let ot=st>1.2;Ut(ot?bt:W,Lt,15129282,S,A,O,st,st,st,Et(-.07,Z,-.03));for(let mt of cn)for(let gt=0;gt<4;gt++){let xt=mt*(gt+.5)*.207,_t=ce(xt)*.071,Zt=Ae(xt)*.064+.049,oe=.026+.004*ce(gt*34+S*123+mt);Ot(Lt,15194551,S+(_t*Ae(Z)+Zt*ce(Z))*st,A+(.015+oe*.5)*st,O+(Zt*Ae(Z)-_t*ce(Z))*st,.014*st,oe*st,.023*st,Z+xt,mt*.062,.027)}}function Mt(S,A,O,Z){for(let st=0;st<Z;st++){let ot=ti*n(),mt=ti*n(),gt=S+.14*ce(mt),xt=O+.135*Ae(mt),_t=.11+.13*n(),Zt=A+.04+n()*.077,oe=Rt(gt+Ae(ot)*_t,Zt,xt+ce(ot)*_t),Re=Rt(gt-Ae(ot)*_t,A+.049,xt-ce(ot)*_t);ee(b,11575692,oe,Re,.022,5);for(let ci of[oe,Re])Ut(Tt,b,13548437,ci.x,ci.y,ci.z,.069,.048,.052,Et(n(),n()))}}for(let S of cn){yield,vt(S*1.73,2.132,-13.08,8,.342);for(let A of[-8,0,8]){let O=S*4.26;Ot(p,M,O,.28,A,.71,.56,1.03),Ot(p,U,O,.602,A,.76,.097,1.15),vt(O,.65,A+.14,S<0?A===0?9:2:A===0?2:6,.28),Nt(O,.65,A-.291,-S*1.12,1.03),Mt(O,.65,A-.246,3),Ot(p,M,S*5.3,.27,A+.89,.51,.55,.38),A*S<0&&vt(S*5.3,.55,A+.885,3,.155);for(let Z=0;Z<18;Z++){let st=n()*ti,ot=.87+n()*.39;Ut(Tt,p,n()>.33?M:G,5.1*S+ce(st)*ot,.02,A+Ae(st)*ot,.07+n()*.19,.04+n()*.2,.15+n()*.16,Et(n(),n()))}}for(let A of S===-1?[-11.3,-.845,6.41,11.42]:[-11.7,-9.92,-.39,3.86]){let O=S*10.54;Ot(g,M,O,.437,A,1,.894,1.67),Ot(p,U,O,.936,A,1.09,.13,1.71),vt(O,1,A-.25,3+Math.floor(n()*9),.363),Nt(O-S*.168,1,A+.29,-S*1.244,1.09),Mt(O-S*.1,1,A+.287,5)}for(let A of cn){let O=A*3.8,Z=S*14.512,st=S===1?0:.88;ct(O,Z,.56,st),vt(O,st+.64,Z,6,.339)}for(let A=0;A<7;A++){let O=S*(2.22+n()*2.35),Z=-11.05-n()*.066;Ut(Tt,p,M,O,.2,Z,.43*n(),.21+n()*.68,.25+n()*.37,Et(n(),n()))}}yield;function dt(S,A,O,Z,st){let ot=A.clone().sub(S),mt=Math.floor(ot.length()/O),gt=new Pe().setFromUnitVectors(kt,ot.normalize());for(let xt=0;xt<=mt;xt++){let _t=S.clone().lerp(A,xt/mt),Zt=new Pe().setFromAxisAngle(kt,xt%2*Ye*.5+.27+.19*n());Ut(Ct,Z,st,_t.x,_t.y,_t.z,O*.422,O*.76,O*.608,gt.clone().multiply(Zt))}}let Vt=x(s.rubble,2,13,5254172,.014),ie=x(s.oak,.45,12,2366996,.04);function ge(S,A,O,Z){for(let st=0;st<19;st++){let ot=S+(n()-.5)*.81*Z,mt=Rt(ot,A+.022,O+.013),gt=(.068+.38*n()**2)*Z,xt=Rt(ot+.025*n(),A-gt,O+.016),_t=.01+n()*.029;ee(Vt,14138247,mt,xt,_t,5,_t*.44),Pt(Vt,14138247,xt.x,xt.y,xt.z,_t*.56,_t,_t*.56),Pt(Vt,14534556,ot,A+.013,O-.068,_t*1.5,_t*.53,.112)}}for(let S of cn){yield;let A=S*2.68,O=7.6,Z=(ot,mt,gt,xt,_t=p)=>{Ot(_t,xt,A,ot,O,mt,gt,mt)};Z(.092,1.1,.21,M),Z(.348,.97,.33,U),Z(.47,.98,.09,G,v),Z(.544,.876,.099,G),Z(.65,1.066,.13,M),Z(.714,1.03,.031,U);for(let ot of cn){Ot(v,q,A+ot*.372,.362,O+.51,.065,.33,.043);for(let mt of[.246,.44])Pt(y,X,A+ot*.372,mt,O+.53,.022,.022,.023)}Ut(Ct,v,q,A,.461,O+.586,.136,.139,.134,Et(0,S*.19,.1)),vt(A-S*.077,.732,O-.146,S<0?4:8,.31);for(let ot=0;ot<(S<0?2:4);ot++){let mt=A-S*(.386+.042*(ot%2)),gt=O-.298+ot*.172,xt=.732+(S<0?[.536,.226]:[.167,.482,.271,.397])[ot];D(b,16309163,mt,gt,[[.079,.732],[.066,.816],[.061,xt-.023],[.065,xt],[.042,xt-.002],[0,xt-.019]],13);for(let _t=0;_t<13;_t++){let Zt=_t*ti/13+.112*ce(_t*1.62),oe=.733+(xt-.735)*(.61+.28*ce(7.61*Zt)+.16*Ae(3.1*Zt));ee(b,15849388,Rt(mt+.061*ce(Zt),Math.max(oe,.733),gt+.061*Ae(Zt)),Rt(mt+.061*ce(Zt),xt-.004,gt+.061*Ae(Zt)),.007,5,.019)}wt.push([mt,xt+.071,gt,.068,8.7+3.7*(ot+.2)])}S<0?(Nt(A+.24,.719,O+.096,.317,1.33),Nt(A+.023,.74,O+.068,.68,1.15),Mt(A+.13,.762,O+.293,10),Mt(A+.39,.729,O+.174,6)):(Nt(A-.034,.726,O+.248,-.86,1.04),Mt(A-.216,.727,O+.31,5)),Mt(A+S*.141,.73,O+.232,7),Nt(A+S*.271,.728,O-.226,-S*1.48,1.15),Nt(A-S*.234,.021,O+.578,-S*.37,1.15),ge(A,.728,O+.535,1);for(let ot=0;ot<7;ot++){let mt=O-.34+.049*ot,gt=.728-(ot%3===0?.29:.113+.052*ce(ot*2.42));ee(Vt,13544572,Rt(A-S*.531,gt,mt),Rt(A-S*.534,.729,mt),.011,6,.027),Pt(Vt,14269581,A-S*.5,.731,mt,.083,.012,.044)}let st=new Si(16760696,.235,3.25,1.64);st.position.set(A-S*.468,1.331,O+.086),r.add(st),m.push(st);for(let ot=0;ot<8;ot++){let mt=[];for(let gt=0;gt<=6;gt++){let xt=Ye*(.07+gt/7);mt.push(Rt(A+S*.56+Ae(xt)*(.07+ot*.012),.06+ce(xt)*(.096+ot*.009),O+.1+ot*.049))}$t(b,12297351,mt,.014,7,4)}for(let ot=0;ot<29;ot++){let mt=n()*ti,gt=.52+n()*.29;Ut(Tt,p,n()>.27?U:G,A+ce(mt)*gt,.013,O+Ae(mt)*gt,.026+n()*.129,.01+n()*.119,.021+n()*.144,Et(n(),n()))}dt(Rt(A+S*.475,.806,O+.451),Rt(A-.017,.811,O+.465),.088,v,q),dt(Rt(A-.017,.811,O+.465),Rt(A+S*.095,.583,O+.6),.088,v,q),dt(Rt(A+S*.095,.583,O+.6),Rt(A+S*.13,.091,O+.611),.088,v,q),dt(Rt(A+S*.13,.091,O+.611),Rt(A+S*.749,.044,O+.542),.088,v,q);for(let ot of[-8,0,8]){yield,ge(S*4.26,.652,ot+.571,.76),Mt(S*4.226,.022,ot+.814,5),Nt(S*4.733,.026,ot+.947,-S*.56,.88);let mt=5.1*S;for(let gt of cn){let xt=mt+gt*.729,_t=4.75+n()*1.25;Ut(Ct,y,X,xt,7.27,ot+.824,.077,.082,.077,Et(0,0,.04)),dt(Rt(xt,7.25,ot+.895),Rt(xt,_t,ot+.914),.097,v,q),D(y,q,xt,ot+.914,[[.141,_t-.29],[.148,_t-.256],[.106,_t-.2],[.086,_t-.065],[.039,_t-.003],[0,_t+.011]],8),Pt(v,q,xt,_t-.258,ot+.914,.055,.052,.052)}for(let gt=0;gt<12;gt++){let xt=gt*ti/12;Pt(y,X,mt+.809*Ae(xt),1.267,ot+.809*ce(xt),.025,.025,.025)}}for(let ot=0;ot<24;ot++){let mt=n()*ti,gt=1+n()*.82,xt=S*(5.1+gt*Ae(mt)),_t=-8+ce(mt)*gt;Ut(Tt,p,U,xt,.022,_t,.228*n(),.094*n(),.126*n(),Et(n(),n())),ot%5===0&&Nt(xt,0,_t,-n()*ti,.89+n()*.37)}for(let ot of S<0?[-8,8]:[0]){let mt=S*10.198;Ot(ie,11572598,mt,.482,ot+1.464,.68,.63,1.76,S*.08),Mt(mt,.813,ot+1.392,9);for(let gt=0;gt<5;gt++)Nt(mt+.084*(n()-.5),.794,ot+.911+.256*gt,-S*(1.14+.67*n()),.85);ee(v,tt,Rt(mt-S*.227,.833,ot+.647),Rt(mt-S*.227,.833,ot+2.247),.025)}}yield;let ae=document.createElement("canvas");ae.width=ae.height=512;let Ue=ae.getContext("2d"),hn=[];for(let S=0;S<=16;S++){let A=S/16*Ye*.5,O=475-150*ce(2*A)+n()*19,Z=[506-Ae(A)*O,4+ce(A)*O];hn.push(Z),Ue.beginPath(),Ue.moveTo(507,4),Ue.quadraticCurveTo((506+Z[0])*.5,(4+Z[1])*.5+n()*73,Z[0],Z[1]),Ue.lineWidth=.32+n()*1.86,Ue.strokeStyle="rgba(213,221,218,.77)",Ue.stroke()}for(let S=0;S<21;S++){let A=.13+S*.043,O,Z;for(let[st,ot]of hn.entries()){let mt=506+A*(ot[0]-506),gt=4+A*(ot[1]-4)+A*(1-A)*56;st&&n()>.18&&(Ue.beginPath(),Ue.moveTo(O,Z),Ue.quadraticCurveTo((mt+O)/2,(gt+Z)/2+1+n()*11,mt,gt),Ue.strokeStyle="rgba(202,216,224,"+(.24+n()*.43)+")",Ue.lineWidth=.4+1.77*n(),Ue.stroke()),O=mt,Z=gt}}for(let S=0;S<42;S++){let A=350+n()*151,O=70+n()*240;Ue.beginPath(),Ue.moveTo(A,O),Ue.quadraticCurveTo(A+n()*18,O+30,A+n()*16,O+60+n()*135),Ue.strokeStyle="rgba(201,210,223,.47)",Ue.lineWidth=.33+n()*.77,Ue.stroke()}let Fe=new on({map:new kn(ae),transparent:!0,side:$e,vertexColors:!0,depthWrite:!1,opacity:.27}),ze=new Le(1,1,8,8),Cn=ze.attributes.position;for(let S=0;S<Cn.count;S++)Cn.setZ(S,.13*Ae(Cn.getX(S)*4)*Ae(Cn.getY(S)*5));for(let S of cn){for(let A of[-8,0,8]){let O=S>0?.29:Ye-.29;Ut(ze,Fe,Ei,S*3.713,6.22,A+.22,1.71,2.19,1,Et(0,O)),Ut(ze,Fe,Ei,S*6.37,6.62,A+.22,1.59,2.11,1,Et(0,O+Ye)),Ut(ze,Fe,Ei,S*10.398,6.09,A+1.66,2.09,2.63,1,Et(0,Ye/2))}Ut(ze,Fe,Ei,S*2.87,.498,8.143,.379,.42,.29,Et(0,S*.17)),Ut(ze,Fe,Ei,S*2.58,4.381,14.223,1.29,1.83,1,Et(0,S>0?.38:Ye-.38))}for(let S of cn){for(let A=0;A<8;A++){let O=A*.55;Ot(p,A%3===0?M:U,S*2.704,O+.275,14.541,.42,.54,.39)}for(let A=0;A<6;A++){let O=S*(.42+A*.38),Z=6.887-(A/5)**1.6*1.88;Ot(v,q,O,.5*(4.45+Z),14.385,.065,Z-4.45,.039),Pt(y,q,O,4.485,14.357,.06,.064,.04)}Ot(v,tt,S*1.31,4.411,14.397,2.68,.129,.094);for(let A of[.448,1.865,3.633])for(let O of cn)$t(v,G,[Rt(S*1.834,A,14.506),Rt(S*1.334,A+O*.074,14.505),Rt(S*1.23,A+O*.328,14.5),Rt(S*1.44,A+O*.319,14.495),Rt(S*1.481,A+O*.192,14.479)],.053,8,5),Pt(y,q,S*1.481,A+O*.192,14.474,.058,.053,.035);dt(Rt(S*2.336,3.67,14.477),Rt(S*.37,1.753,14.269),.177,v,q),dt(Rt(S*.37,1.753,14.269),Rt(-S*.283,1.095,14.184),.177,v,q),dt(Rt(S*.283,1.095,14.184),Rt(S*.278,.063,14.227),.177,v,q)}let je=new Yo(1.76,48);Ut(je,I,6781581,0,10.65,14.79);for(let S of[.351,.71,1.697,1.946])Ut(new ri(S,S<1?.089:.135,7,38),p,M,0,10.65,14.68);for(let S=0;S<12;S++){let A=ti*S/12,O=Z=>Rt(Z*ce(A),10.65+Z*Ae(A),14.589);ee(v,G,O(.32),O(1.684),.045,7),Ut(new ri(.306,.052,4,12),p,M,ce(A+.2618)*1.25,10.65+Ae(A+.2618)*1.25,14.658)}let Wi=document.createElement("canvas");Wi.width=Wi.height=384;let ni=Wi.getContext("2d");for(let S=0;S<280;S++){let A=.5+(n()-.5)*(.3+n()*.64),O=.08+n()**2*.93,Z=.43+n()**6*12;ni.fillStyle="rgba(69,7,6,"+(.35+.56*n())+")",ni.beginPath(),ni.ellipse(A*384,O*384,Z,Math.max(Z,n()**4*72),n()*.12-.06,0,ti),ni.fill()}let Ws=new kn(Wi);Ws.colorSpace=nn;let Ze=new Zn({map:Ws,side:$e,transparent:!0,depthWrite:!1,shininess:33,specular:3150865}),Rn=new Le;Ut(Rn,Ze,Ei,.19,1.598,-12.444,.94,1.075,1),Ut(Rn,Ze,Ei,.086,1.002,-11.84,1.12,1.12,1,Et(-Ye/2));for(let S=0;S<5;S++)Ut(Rn,Ze,Ei,.06-S*.055,.088+S*.176,-10.928-.32*S,.58,.182,1);for(let S of cn){for(let A of[-8,0,8])Ut(Rn,Ze,Ei,S*4.298,.314,A+.537,.61,.473,1),Ut(Rn,Ze,Ei,S*4.287,.663,A+.312,.65,.38,1,Et(-Ye/2));Ut(Rn,Ze,Ei,S*2.68,.733,7.594,.945,.945,1,Et(-Ye/2))}yield,yield*Cd({sectional:H,r:n,vec:Rt,bake:Ut,rot:Et,box:Ot,rod:ee,tube:$t,sphere:Pt,ringGeo:Ct,pillar:D,skull:Nt,skullMat:Lt,cranium:Wt,bones:Mt,stone:p,wood:_,iron:v,metal:y,bone:b,fabric:E,rock:M,trim:U,brass:X,deep:G,rust:q,black:tt,candles:vt,stain:Ze,panel:Rn,web:Fe}),yield;let In=Rt(0,8.64,-11.84);for(let S of cn){dt(In,Rt(5.06*S,13.7,-8),.34,v,G),dt(In,Rt(4.9*S,13.98,-14.86),.27,v,tt);for(let A of[-8,8]){let O=S*5.1;dt(Rt(O,8,A+.86),Rt(O,5.29,A+.86),.115,v,tt)}}dt(In,Rt(0,16.4,-11.9),.34,v,G),yield,yield*ne(),N=o;let Nn=-4.97;D(y,9800833,0,0,[[.001,4.11],[1.36,3.98],[1.56,3.64],[1.66,2.47],[1.87,1.25],[2.19,.49],[2.56,.04],[2.82,0],[2.88,.044],[2.86,.155],[2.62,.55],[2.49,.77],[2.35,.87],[2.22,1.21],[2.107,1.51],[1.988,2.17],[1.876,3.61],[1.86,3.92],[1.895,4.07],[1.84,4.22],[1.58,4.42],[1.21,4.55],[.61,4.61],[.55,4.69],[.02,4.69]].map(([S,A])=>[S,Nn+A]),72),Ut(new ri(.424,.148,9,32),y,q,0,-.01,0),ee(v,G,Rt(0,Nn+.55,0),Rt(0,Nn+4.37,0),.124),Pt(y,X,0,Nn+.377,0,.343,.39,.343);function vr(S,A,O,Z){Ut(new ri(S,O,5,56),y,Z,0,Nn+A,0,1,1,1,Et(Ye/2))}for(let[S,A,O]of[[2.86,.084,.043],[2.73,.375,.024],[2.54,.712,.039],[2.415,.85,.039],[2.177,1.33,.05],[2.105,1.53,.033],[1.89,3.76,.035],[1.86,3.92,.02],[1.89,4.062,.052],[1.77,4.277,.027],[.595,4.65,.052]])vr(S,A,O,X);let Qe=(S,A,O)=>Rt(A*ce(S),Nn+O,A*Ae(S));for(let S=0;S<16;S++){let A=ti*S/16,O=A-Ye/16,Z=A+Ye/16;ee(y,X,Qe(O,2.106,1.53),Qe(O,1.94,3.08),.041),Q(Qe(O,1.93,3.08),Qe(Z,1.93,3.08),.59,.046,y,X);let st=Qe(A,2.11,1.616),ot=Qe(A,1.97,2.61);ee(y,9602677,st,ot,.213,7,.113);let mt=Qe(A,1.96,2.747);Pt(y,X,mt.x,mt.y,mt.z,.132,.205,.122,A);let gt=Qe(A,1.952,2.775);Ut(Ct,y,X,gt.x,gt.y,gt.z,.21,.212,.21,Et(.069,A));for(let _t of cn)ee(y,X,Qe(A+_t*.05,2.027,2.288),Qe(A+_t*.092,2.07,2.537),.055,5,.044);let xt=Qe(A,1.923,3.184);Ut(Tt,y,X,xt.x,xt.y,xt.z,.08,.131,.083,Et(0,A))}for(let S=0;S<48;S++){let A=S*ti/48,O=Qe(A,2.29,1.076);Ut(Tt,y,q,O.x,O.y,O.z,.118,.168,.061,Et(.31,A));let Z=Qe(A,1.849,4.194);Pt(y,X,Z.x,Z.y,Z.z,.068,.063,.067)}let Gn=[[.012,2.913,.031],[.144,2.913,.045],[.178,2.85,.098],[.287,2.798,.078],[.31,2.773,.165],[.437,2.691,.189],[.451,2.691,.241],[.56,2.656,.18],[.647,2.612,.28],[.858,2.491,.311],[.946,2.373,.37],[1.041,2.359,.36],[1.14,2.307,.49],[1.39,2.216,.6],[1.55,2.166,.597],[1.81,2.084,.72]];for(let S=1;S<Gn.length;S++){let A=st=>Qe(Gn[st][2],Gn[st][1],Gn[st][0]),O=.15*(1-S/Gn.length)+.015;ee(w,1116939,A(S-1),A(S),O,6);let Z=Rt(.002,0,O*.997);ee(L,Ei,A(S-1).add(Z),A(S).add(Z),O*.24,5)}for(let S=0;S<33;S++){let A=n()*ti;ee(v,5051669,Qe(A,2.79,.039),Qe(A,2.79,-(n()**2)*.29),n()*.04+.01,5,.004)}yield,yield*ne(),yield;let C=new Ds(1,6,5),J=new Zn({color:4523527,shininess:42,specular:9652551}),nt=new qn(C,J,37);nt.frustumCulled=!1;let it=Array.from({length:37},()=>({age:20})),j=0,yt=0,Ft=0;function Xt(S,A){if(S>=yt||S<yt-1){let Z=Qe(.032,2.859,.013).multiplyScalar(o.scale.x).applyEuler(o.rotation).add(o.position),st=4.912*3.65*Math.cos(un*3.65)*Math.exp(-un*.51)*.254,ot=it[j++%it.length];Object.assign(ot,{start:Z,age:0,velocity:st+.12*(n()-.5),size:.011+.016*n()}),yt=S+.034+n()**3*.12}let O=0;for(let Z of it){let st=Z.age+=A;if(st>=1)continue;let ot=Z.start.x+st*Z.velocity,mt=Z.start.y-(.55+4.9*st)*st,gt=Z.start.z;if(mt<0){Z.age=2,O%3===0&&Je.ripple(ot,gt);continue}let xt=Z.size;ht.makeScale(xt,.08+st*.135,xt),ht.setPosition(ot,mt,gt),nt.setMatrixAt(O++,ht)}nt.count=O,nt.instanceMatrix.needsUpdate=!0,(S>=Ft||S<Ft-1.95)&&(Ft=S+.34+n()*1.1,Je.ripple((n()-.5)*9.2,(n()-.5)*17.2))}r.add(nt);let Bt=R,se={value:0},re={value:0};function jt(S,A){let O=new ca,Z=new Le(2,2);O.index=Z.index,O.setAttribute("position",Z.attributes.position),O.setAttribute("source",new bi(new Float32Array(S.flatMap(mt=>mt.slice(0,3))),3)),O.setAttribute("flicker",new bi(new Float32Array(S.flatMap(mt=>mt.slice(3))),2)),O.instanceCount=S.length;let st=new Oe({uniforms:{t:Bt,alarm:se,attack:re,shock:P,noise:{value:s.water}},blending:Jn,depthWrite:!1,transparent:!0,vertexShader:`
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
        view.xy+=p*flicker.x*vec2(${A===0?"8.,8.":A===1?"1.,.31":"1.,1."});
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
        ${A===0?`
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
        `:A===1?`
          float n=texture2D(noise,p*.37+vec2(t*.018+seed,-t*.006)).r;
          color=vec3(.43,.53,.61)*n*n*pow(1.-d,2.)*.088;
        `:`
          color=vec3(.31,.41,.56)*pow(1.-d,2.)*.117;
        `}
        gl_FragColor=vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),ot=new xe(O,st);ot.frustumCulled=!1,ot.renderOrder=A===0?4:1,r.add(ot)}jt(wt,0);let pe=[];for(let S=0;S<26;S++)pe.push([(n()-.5)*19,.32+n()*1.29,(n()-.5)*25,2.45+n()*3.44,n()*31]);jt(pe,1),jt([[0,8.24,-14.1,7.27,0],[-10.4,4.2,-11.5,4,0],[10.4,4.2,-11.5,4,0],[-10.4,4.2,4,4,0],[10.4,4.2,4,4,0]],2);function be(S,A,O,Z,st=!1){let ot=A.distanceTo(S),mt=new Oe({uniforms:{t:Bt,alarm:se,attack:re,shock:P,noise:{value:s.water}},depthWrite:!1,transparent:!0,side:Un,blending:Jn,vertexShader:`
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
          vec3 c=${st?"vec3(.39,.014,.002)*alarm":"vec3(.021,.026,.032)"};
          float v=sin(3.14159*clamp(vUv.y*.81+.014,.0,1.));
          gl_FragColor=vec4(c*v*(.2+n*n)*facing,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),gt=new xe(new Dn(O,Z,ot,22,1,!0),mt);return gt.position.copy(S).lerp(A,.5),gt.quaternion.setFromUnitVectors(kt,S.clone().sub(A).normalize()),r.add(gt),gt}let Ve=be(Rt(0,3.46,-11.85),Rt(0,.07,-11.85),1.84,3.15,!0);for(let S=0;S<4;S++)be(Rt(-2.19+S*1.21,11.74-S*.27,-14.66),Rt(.17+S*1.66,.06,-2.8),S===2?.75:.21,S===2?1.71:.94);for(let S of cn)for(let A of[-11.5,4])A===4&&S===1||be(Rt(S*10.62,6.44,A),Rt(S*2,.04,A+3.2),.67,1.68);for(let S=0;S<3;S++)be(Rt(-10.66,5.71,3.42+.418*S),Rt(-3.58,.04,5.27+.568*S),.253,.738);let Ne=new De;Ne.setAttribute("position",new le(Array.from({length:1200},()=>[(n()-.5)*21,n()*9,(n()-.5)*29]).flat(),3));let Ce=new ir(Ne,new Oe({transparent:!0,depthWrite:!1,blending:Jn,uniforms:{t:Bt},vertexShader:`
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
    `}));r.add(Ce),r.traverse(S=>{(S.isLight||S.parent===o||S.material===I||S.material===g||S.material===w||S===Ve||S.renderOrder===4)&&S.layers.enable(2)});let Qt=new qn(new Dn(.68,.91,8,9),new on({color:1382433}),10),Ht=0;for(let S of cn)for(let A of[-14.78,-8,0,8,14.78])ht.makeTranslation(S*5.1,4,A),Qt.setMatrixAt(Ht++,ht);Qt.layers.set(2),r.add(Qt);let Pn=me.lights_fragment_begin.replace(/getPointLightInfo\( pointLight,[\s\S]*?RE_Direct\( directLight,[^;]+;/,S=>`{ vec3 toLamp=pointLight.position-geometryPosition;
      if(pointLight.distance<=0. || dot(toLamp,toLamp)<pointLight.distance*pointLight.distance){
        ${S}
      }
    }`),Ci=new Set;r.traverse(S=>{let A=S.material;if(!A?.isMeshPhongMaterial||Ci.has(A))return;Ci.add(A);let O=A.onBeforeCompile,Z=A.customProgramCacheKey();A.customProgramCacheKey=()=>Z+"-local-lights",A.onBeforeCompile=function(st,ot){O.call(this,st,ot),st.fragmentShader=st.fragmentShader.replace("#include <lights_fragment_begin>",Pn)}});let Je=Dd(i,t,s),un=10,we=[.651,1.49,.99,1.16,.57,1.355],bn=[.14,.064,.25,.084,.036,.19],We={maps:s,reset(){un=P.value=15,Bt.value=re.value=se.value=0,Ft=yt=0;for(let S of it)S.age=20;Je.reset()},reflections:!0,ripple:Je.ripple,toll(){un=0,Je.ripple(0,-10.66)},update(S,A,O){un+=A;let Z=Math.exp(-un*.51),st=ce(un*3.65)*Z*.254;o.rotation.z=st,o.rotation.x=.025*Z*ce(un*4.5);let ot=Math.min(1.52,O*(.95+.055*ce(S*5.2))+.76*Z);se.value=ot,re.value=O,P.value=un;let mt=Math.max(0,1-un/1.1);a.intensity=.658-.136*O-.19*mt,c.intensity=.608-.144*O-.25*mt,l.intensity=1.474+.15*ce(S*.354)+.732*mt,I.color.setScalar(.863+.081*ce(S*.268)+.296*mt),Bt.value=S,h.intensity=ot*25.7,u.intensity=(.751+.079*ce(S*5.146)+.081*ce(S*9.27))*(1-.894*O),f.intensity=8.05+.266*ce(S*.673)+1.041*mt,h.position.x=4.51*st,h.position.y=2.85+Math.abs(st)*.69,Ve.position.x=st*3.5,Ve.rotation.z=st*.42,L.color.setRGB(.024+ot*1.495,.001+ot*.012,.001+ot*.003);let gt=(xt,_t)=>{let Zt=un-(xt+11.84)*.042;return 1-vn.smoothstep(Zt,-.016,.091)*(1-_t*vn.smoothstep(Zt,.42,1.29)*O-(1-O)*vn.smoothstep(Zt,.68,1.52))};for(let xt=0;xt<d.length;xt++){let _t=d[xt];_t.intensity=we[xt]*(1+.13*ce(S*5.93+xt*8)+.062*Ae(S*17+xt))*gt(_t.position.z,bn[xt])}m[0].intensity=.37*(1+.167*ce(S*5.57)+.068*ce(S*13))*gt(7.6,.097),m[1].intensity=.346*(1+.087*Ae(S*6.227))*gt(7.6,.164),Je.update(S,O,We.reflections),Xt(S,A)}};return We}function Jl(i){let{PI:t,sin:e,pow:n,max:s,min:r,abs:o}=Math,a=t*2,l=512,c=new Uint8Array(l*l*4),h=73,u=()=>(h=Math.imul(1664525,h)+1013904223>>>0)/4294967296,f=(g,p,y)=>(1-y)*g+y*p,d=Float32Array.from({length:65536},u),m=(g,p,y,v)=>d[((p&v-1)<<8)+(g&y-1)];function x(g,p,y,v=y){g*=y,p*=v;let _=Math.floor(g),b=Math.floor(p);return f(f(m(_,b,y,v),m(_+1,b,y,v),g-_),f(m(_,b+1,y,v),m(_+1,b+1,y,v),g-_),p-b)}for(let g=0,p=0;g<l;g++)for(let y=0;y<l;y++){let v=y/l,_=g/l,b;if(i==="shadow"||i==="halo"){let P=Math.hypot(v-.5,_-.5)*2;b=n(s(0,1-P),i==="halo"?3:1.6)*255,c[p++]=c[p++]=c[p++]=255,c[p++]=b;continue}if(b=38+190*(.45*x(v,_,8)+.31*x(v,_,32)+.24*x(v,_,128))+78*u(),i==="wood"){let P=v+.018*x(v,_,8,4)+.01*x(v,_,16,8)+.003*x(v,_,64,16);b-=n(o(e(P*a*47)),30)*68+n(x(P,_,128,4),3)*92,b-=s(0,x(P,_,256,8)-.71)*324}else i==="iron"?(b-=n(x(v,_,128),6)*90+n(x(v,_,16,256),7)*65,b+=103*(x(v,_,16,16)-.5),b-=s(0,x(v,_,64,64)-.807)*527,b+=n(x(v,_,4,256),10)*57):b+=16*e(y*t/2)*e(g*t/2)-54*n(x(v,_,128,8),2)+26;let R=s(6,r(b,255));c[p++]=R,c[p++]=R,c[p++]=R,c[p++]=255}return c}function Fd(){if(typeof Worker>"u")return null;let i=`
    const paint = ${Jl}
    const maps = {}
    for (const name of ['wood','wool','iron','halo','shadow']) maps[name] = paint(name)
    postMessage(maps,Object.values(maps).map(a=>a.buffer))
  `;return new Promise(t=>{let e,n,s;function r(o){clearTimeout(s),e?.terminate(),n&&URL.revokeObjectURL(n),t(o)}try{n=URL.createObjectURL(new Blob([i],{type:"text/javascript"})),e=new Worker(n),e.onmessage=o=>r(o.data),e.onerror=o=>{o.preventDefault(),r(null)},s=setTimeout(()=>r(null),4e3)}catch{r(null)}})}var Nd="./assets/actors.webp?v=38753cfbc2b1";var Sa=new z;function Ai(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Sa.copy(t),Sa[n]=0,Sa.normalize();let c=.5*o/(o+a),h=1-Sa.angleTo(i)/l;return Math.sign(Sa[e])===1?h*c:a/(o+a)+c+c*(1-h)}var $l=class i extends yi{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new z,c=new z,h=new z(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,x=new z,g=.5/o;for(let p=0,y=0;p<u.length;p+=3,y+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),d[y+0]=Ai(x,c,"z","y",r,n),d[y+1]=1-Ai(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),d[y+0]=1-Ai(x,c,"z","y",r,n),d[y+1]=1-Ai(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),d[y+0]=1-Ai(x,c,"x","z",r,t),d[y+1]=Ai(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[y+0]=1-Ai(x,c,"x","z",r,t),d[y+1]=1-Ai(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[y+0]=1-Ai(x,c,"x","y",r,t),d[y+1]=1-Ai(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),d[y+0]=Ai(x,c,"x","y",r,t),d[y+1]=1-Ai(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var ve=Math.PI,Ge=ve*2,{sin:at,cos:qt,pow:Hs,max:An,min:Qi,abs:ln}=Math,Se=(i=0,t=0,e=0)=>new z(i,t,e),Ca=i=>()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,Gt=(i,t,e)=>vn.smoothstep(i,t,e),en=vn.lerp,mi=[-1,1],Vu=new Map,Kl={},Gu=typeof document<"u"?uo(Nd):null;Gu&&(Gu.anisotropy=4);var Wu=typeof document<"u"?Fd():null,Xu,zd=Wu?.then(i=>{Xu=i,Wu=null;for(let[t,e]of Object.entries(Kl))e.image.data=Xu?.[t]||Jl(t)});function ys(i){if(Kl[i])return Kl[i];let t=Wu?null:Xu?.[i]||Jl(i),e=new Mi(t,512,512);return e.generateMipmaps=!0,e.minFilter=$n,e.magFilter=xn,e.wrapS=e.wrapT=vi,e.anisotropy=4,e.needsUpdate=!0,Kl[i]=e}function Ea(i,t,e,n){let s=ys(i),r=new fs({map:s,vertexColors:!0,roughness:t,metalness:e,bumpMap:n?s:null,bumpScale:n,side:$e}),o=r.userData.wind={value:0},a=r.userData.wet={value:0},l=r.userData.ash={value:0},c=r.userData.gust={value:0};return r.onBeforeCompile=h=>{h.uniforms.clothTime=o,h.uniforms.wet=a,h.uniforms.rot=l,h.uniforms.gust=c,h.uniforms.pigment={value:Gu},h.vertexShader=`attribute vec2 scanUV; attribute float drag; varying vec2 albedoUV; uniform float clothTime; uniform float gust;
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
    `)},r}var qu=class extends Yn{constructor(t){super();let e=this.count=t.length-1,n=this.spans=new Float64Array(e*12),s=0;function r(f,d,m,x,g,p,y){let v=((d-f)/g-(m-f)/(g+p)+(m-d)/p)*p,_=((m-d)/p-(x-d)/(p+y)+(x-m)/y)*p;n[s++]=d,n[s++]=v,n[s++]=-3*d+3*m-2*v-_,n[s++]=2*d-2*m+v+_}let o=Se().subVectors(t[e],t[e-1]).add(t[e]),a=e===1?o:Se().subVectors(t[0],t[1]).add(t[0]);for(let f=0;f<e;f++){let d=t[f-1]||a,m=t[f],x=t[f+1],g=t[f+2]||o,p=Hs(d.distanceToSquared(m),.25),y=Hs(m.distanceToSquared(x),.25),v=Hs(x.distanceToSquared(g),.25);y<1e-4&&(y=1),p<1e-4&&(p=y),v<1e-4&&(v=y),r(d.x,m.x,x.x,g.x,p,y,v),r(d.y,m.y,x.y,g.y,p,y,v),r(d.z,m.z,x.z,g.z,p,y,v)}let l=this.arcLengthDivisions,c=this.cacheArcLengths=new Float64Array(l+1),h=this.getPoint(0),u=Se();for(let f=1;f<=l;f++)this.getPoint(f/l,u),c[f]=c[f-1]+u.distanceTo(h),h.copy(u)}getPoint(t,e=Se()){let n=t*this.count,s=Qi(Math.floor(n),this.count-1),r=n-s,o=r*r,a=o*r,l=this.spans,c=s*12;return e.set(l[c]+l[c+1]*r+l[c+2]*o+l[c+3]*a,l[c+4]+l[c+5]*r+l[c+6]*o+l[c+7]*a,l[c+8]+l[c+9]*r+l[c+10]*o+l[c+11]*a)}},_r=new Map;function Hu(i,t,e){let n=_r.get(i);if(n||(n=t(),_r.set(i,n)),!e)return n;let s=new De;return s.type=n.type,s.index=n.index,s.setAttribute("uv",n.attributes.uv),s.setAttribute("position",n.attributes.position.clone()),s.setAttribute("normal",n.attributes.normal.clone()),s}function Od(i,t,e){let n=(e?"tube":"sheet")+i+":"+t;if(_r.has(n))return _r.get(n);let s=new De,r=(i+1)*(t+1),o=new Float32Array(r*2),a=r<65536?Uint16Array:Uint32Array,l=new a(i*t*6),c=0;for(let h=0;h<=t;h++)for(let u=0;u<=i;u++){let f=h*(i+1)+u;if(o[2*f]=e?h/t:u/i,o[2*f+1]=e?u/i:h/t,!u||!h)continue;let d=f-i-2,m=f-i-1,x=f-1;l[c++]=d,l[c++]=e?x:m,l[c++]=e?m:f,l[c++]=e?x:d,l[c++]=f,l[c++]=e?m:x}return s.setIndex(new sn(l,1)),s.setAttribute("uv",new sn(o,2)),s.setAttribute("position",new sn(new Float32Array(r*3),3)),e&&(s.type="TubeGeometry"),_r.set(n,s),s}var jl=class{constructor(t){this.label=t,_r.size||queueMicrotask(()=>_r.clear()),this.count=this.capacity=this.indices=0}reserve(t){if(t<=this.capacity)return;let e=this.capacity=An(128,2**Math.ceil(Math.log2(t))),n=(s,r,o=Float32Array)=>{let a=new o(e*r);return s&&a.set(s),a};this.scan=n(this.scan,2),this.drag=n(this.drag,1),this.pos=n(this.pos,3),this.uv=n(this.uv,2),this.rgb=n(this.rgb,3),this.nrm=n(this.nrm,3),this.idx=n(this.idx,6,Uint32Array)}add(t,e,n=0,s=0,r=0,o=0,a=0,l=0,c=null){(o||a||l)&&t.applyMatrix4(new he().makeRotationFromEuler(new rn(o,a,l)));let h=this.count,{position:u,normal:f,uv:d}=t.attributes;this.count+=u.count,this.reserve(this.count);let m=new Kt(e),x=this.label.endsWith("skirt"),g=this.label.endsWith("torso"),p=this.label.startsWith("caster-"),y=this.label.startsWith("caster-iron"),v=this.label.startsWith("caster-glove"),_=this.label==="caster-glove",b=this.label==="caster-stake",E=this.label.endsWith("bell"),R=this.label.includes("talons"),P=this.label.endsWith("feet")&&(s<-.5||e===_o),w=p?y||v&&e!==4208183&&e!==3681582&&e!==4405562:E||[En,Ke,Hn,6377025,5390391,12165763,9665624,9536622,oi,7692118,9864566,7035985,3681318].includes(e),T=w?m.r>m.b*1.97:p&&!v,F=t.type==="BoxGeometry"||t.type==="RoundedBoxGeometry",V=Math.abs(at(h*541.023)),I=p?.208:.78,L=k=>.5+.5*Math.cos(Math.PI*k);this.nrm.set(f.array,h*3);for(let k=0;k<u.count;k++){let H=h+k,Y=3*H,N=2*H,rt=n+u.array[3*k],ht=s+u.array[3*k+1],ut=r+u.array[3*k+2];this.pos[Y]=rt,this.pos[Y+1]=ht,this.pos[Y+2]=ut;let At=d.array[2*k],It=d.array[2*k+1];if(F){let lt=ln(f.getX(k)),Ct=ln(f.getY(k)),St=ln(f.getZ(k))>An(lt,Ct),Jt=Ct>lt,ue=St?u.getX(k):u.getZ(k),B=St||!Jt?u.getY(k):u.getX(k);!w&&T?(At=L(B/I+V),It=L(ue/I+.3)):(At=L(ue/I+.13+V),It=L(B/I+.33))}else if(t.type==="TubeGeometry"&&!w&&!p){let lt=At;At=.24*It+.68*V,It=lt*.61}else(t.type==="TubeGeometry"||t.type==="TorusGeometry")&&(It=.35*It+.49*V);this.uv[N]=At,this.uv[N+1]=It,this.scan[N]=(T?.5:0)+.009+.482*At,this.scan[N+1]=(w?.5:0)+.009+.482*It;let Yt=P?-3:R?-Gt(-ht,.126,.359):x?An(0,-ht-.138)**1.53:g&&(ut<-.113||ln(rt)>.343)?An(0,.594-ht):0;this.drag[H]=Yt;let pt=1;if(p)if(b){for(let lt of[-.309,-.109,.124])pt*=.54+.46*Gt(ln(ut-lt),0,.057);pt*=.42+.58*Gt(ht,-.006,.026)}else y?(pt*=.73+.27*Gt(ht,-.083,.04),T||(pt*=.73+.27*Gt(ln(rt),.02,.061))):_?pt*=.58+.42*Gt(-rt,.016,.103):v&&(pt*=1.19+.26*Gt(ht,-.04,.05));else E?(pt*=.61+.39*Gt(ut,-.011,.128),pt*=1-.42*Gt(ht,.112,.198)):g?pt*=.65+.35*Gt(ln(rt)+ln(ut),.191,.365):x&&(pt*=.53+.47*Gt(ht,-1,-.51));let K=c?c[k]:1;this.rgb[Y]=m.r*pt*K,this.rgb[Y+1]=m.g*pt*K,this.rgb[Y+2]=m.b*pt*K}if(t.index)for(let k=0;k<t.index.count;k++)this.idx[this.indices++]=h+t.index.array[k];else for(let k=0;k<u.count;k++)this.idx[this.indices++]=k+h}sheet(t,e,n,s){let r=Od(t,e,!1),o=r.attributes.position.array,a=new Float64Array((t+1)*(e+1)),l=0;for(let c=0;c<=e;c++)for(let h=0;h<=t;h++){let u=s(h/t,c/e,h,c);o[3*l]=u[0],o[3*l+1]=u[1],o[3*l+2]=u[2],a[l++]=u[3]??1}r.computeVertexNormals(),this.add(r,n,0,0,0,0,0,0,a)}box(t,e,n,s,r,o,a,l=0,c=0,h=0,u=0){let f=Hu("b"+[r,o,a,l],()=>l?new $l(r,o,a,1,l):new yi(r,o,a),c||h||u);this.add(f,t,e,n,s,c,h,u)}bulb(t,e,n,s,r,o,a,l=8,c=0,h=0,u=0){this.add(Hu("s"+l,()=>new Ds(1,l,An(4,Math.floor(l*.63))),!0).scale(r,o,a),t,e,n,s,c,h,u)}hoop(t,e,n,s,r,o,a=0,l=0,c=16){this.add(Hu("r"+[r,o,c],()=>new ri(r,o,5,c),a||l),t,e,n,s,a,l)}tube(t,e,n,s=6,r=e.length*2){let o=new qu(e.map(m=>Se(...m))),a=o.computeFrenetFrames(r,!1),l=Od(s,r,!0),c=l.attributes.position.array,h=Se(),u=Se(),f=Math.fround,d=0;for(let m=0;m<=r;m++){let x=m*(n.length-1)/r,g=Math.floor(x),p=en(n[g],n[Qi(g+1,n.length-1)],x-g)-1;o.getPointAt(m/r,h);let y=a.normals[m],v=a.binormals[m];for(let _=0;_<=s;_++){let b=_/s*Ge,E=-qt(b),R=at(b);u.set(E*y.x+R*v.x,E*y.y+R*v.y,E*y.z+R*v.z).normalize(),c[d++]=f(h.x+u.x)+p*f(u.x),c[d++]=f(h.y+u.y)+p*f(u.y),c[d++]=f(h.z+u.z)+p*f(u.z)}}l.computeVertexNormals(),this.add(l,t)}done(){let t=new De,e=this.count<65536?Ps:er;t.setIndex(new e(this.idx.subarray(0,this.indices),1));for(let[n,s,r]of[["position",this.pos,3],["normal",this.nrm,3],["uv",this.uv,2],["scanUV",this.scan,2],["drag",this.drag,1],["color",this.rgb,3]])t.setAttribute(n,new le(s.subarray(0,this.count*r),r));return t}},oi=6574936,_o=9536622,En=11700819,Bd=2170400;function ts(i,t,e,n,s,r,o,a,l,c=0,h=.14,u=15){let f=u*6,d=Array.from({length:f+1},()=>Hs(t(),3)*h);d[f]=d[0],i.sheet(f,7,e,(m,x,g)=>{let p=1-x,y=m*Ge+c*p*p*(1-m*2)+at(x*4)*.04,v=at(y*u+at(y*4+x*3)*.8+x*.7),_=(1+.112*v+.052*at(y*6+x*3)+.025*at(y*19+x*8))*(r+(o-r)*p),b=en(n,s,p)-p**4*d[g]+p*(.045*at(5*y)+.018*v+.017*at(9*y));return[at(y)*_,b,qt(y)*_*a+l*p,(.75+.405*v)*(.68+.32*x)]})}function fv(i,t,e){let n=t?12947796:e?11044731:11244399;i.bulb(Bd,0,.008,0,.152,.18,.13,10);let s=[[.194,-.197],[.195,-.18],[.177,-.16],[.148,-.083],[.138,.038],[.135,.112],[.116,.155],[.082,.179],[.006,.203]],r=[0,.011,-.007,.009,-.005,.011,.004,-.01,0];i.sheet(42,s.length-1,n,(a,l,c,h)=>{let u=.028+a*(Ge-.056)+r[h]*5,[f,d]=s[h];return[f*at(u),d,f*qt(u),(.83+.08*at(u*12))*(c===0||c===42?.47:1)]});for(let[a,l,c]of[[.191,-.183,.008],[.163,-.119,.005],[.156,-.099,.003],[.137,.049,.004],[.134,.108,.004]])i.hoop(En,0,l,0,a,c,ve/2,0,26);for(let a=1;a<=11;a++){let l=a*Ge/12;if(i.bulb(14006656,at(l)*.171,-.145,qt(l)*.171,.007,.011,.007,5),a<4||a>8){let c=(h,u,f)=>[at(l+h)*f,u,qt(l+h)*f];i.tube(Ke,[c(-.21,-.088,.151),c(-.16,-.025,.146),c(0,.029,.143),c(.16,-.025,.146),c(.21,-.088,.151)],[.0037],4,7),i.tube(En,[c(0,-.091,.154),c(0,-.061,.149),c(0,-.031,.146),c(0,-.012,.147)],[.0057,.003,.005,5e-4],4,4)}}let o=Ca(407);for(let a=0;a<15;a++){let l=o()*ve-.74,c=.008+o()*.012,h=at(l)*.192,u=qt(l)*.192;i.tube(a%2?5315867:4532513,[[h,-.177,u],[h,-.202,u],[h+.002,-.202-c,u]],[c*.5,c*.29,66e-5],4,3)}if(t)for(let a of mi)i.tube(En,[[a*.05,.066,.127],[a*.155,.151,.068],[a*.211,.242,.029],[a*.222,.373,-.068]],[.023,.04,.024,.001],6,7),i.tube(9529922,[[a*.08,.117,.11],[a*.125,.242,.095],[a*.095,.312,.04]],[.021,.015,5e-4],6,6)}function dv(i){i.tube(15948070,[[0,-.188,.196],[.007,-.148,.176],[-.003,-.127,.168],[.004,-.116,.163],[-.006,-.071,.15],[.003,-.052,.152],[-.003,-.027,.149],[.005,.039,.139],[-.009,.114,.134],[.005,.144,.122]],[.001,.002,.004,.002,.005,.004,.006,.003,.002,1e-4],5,22),i.tube(13316879,[[.002,-.026,.15],[-.019,-.047,.148],[-.033,-.052,.147],[-.048,-.078,.143]],[.002,.0015,.001,1e-4],4,5),i.bulb(16769184,0,-.013,.148,.012,.017,.012,8)}function pv(i,t,e,n,s,r){let o=t?5842995:e?5254447:5389116,a=(l,c)=>{let h=Math.max(0,qt(l)),u=1-c,f=.009*at(17*l+8*c)+.007*at(l*8-c*4)+.005*qt(22*l+c),d=.84+.16*Gt(c,0,.35),m=.076*at(ve*c)+.029*(1-c)+f,x=(.173+m)*d,g=(.245+m*.73)*d,p=.112*u*u+.04*(1-h);return[x*at(l)+.014*at(4*c)*u,g*qt(l)+.026-p,-.481+c*(.574+.113*h-.065*An(0,-qt(l)))+c*c*(.014*at(6*l)+.013*qt(11*l)),.79+.16*at(17*l+8*c)+.14*qt(8*l-4*c)]};i.sheet(72,14,o,(l,c)=>a((l-.5)*Ge,c)),i.bulb(s,0,-.103,-.456,.204,.256,.144,15);for(let[l,c,h]of[[0,.012,r],[.036,.007,o],[.052,.0028,8740938]]){let u=[];for(let f=0;f<=62;f++){let d=(f/62-.5)*Ge,[m,x,g]=a(d,1-l);u.push([m+at(d)*.006,x+qt(d)*.007,g])}i.tube(h,u,[c],5,67)}for(let l of mi){i.sheet(13,12,s,(c,h)=>{let u=l*(1.32+c*1.73),[f,d,m]=a(u,.925),x=1-h,g=.048*at(4*ve*c+2*h)+.014*at(22*c-6*h);return[f+l*(x*(.042+.104*c)+g*.54),d-x*(.269+.057*at(c*9)),m-x*(.04+c*.127)+g,.59+.26*at(14*c+h*3)]});for(let c=0;c<13;c++){let h=l*(1.18+1.22*n()),[u,f,d]=a(h,.963),m=.078+.408*n(),x=.002+.016*n(),g=n()*Ge;i.sheet(2,6,c%2?r:s,(p,y)=>{let v=(1-y)*m;return[u+l*(v*.17+x*(p-.5)*y+.014*at(y*5+g)),f-v,d+v*(p*.08-.33)+.012*qt(8*y+g),.57+.37*p]})}}for(let l=0;l<12;l++){let c=(n()-.5)*2.3,[h,u,f]=a(c,1),d=.01+.064*n();i.tube(r,[[h,u,f],[h+at(c)*.009,u-d*.54,f+.003],[h-.003,u-d,f+.011]],[.004,.002,1e-4],3,4)}}function mv(i,t,e,n,s,r){i.bulb(s,0,.754,-.092,.388,.291,.245,16),i.bulb(r,.018,.878,-.081,.328,.263,.235,14);for(let o=0;o<3;o++){let a=Array.from({length:85},()=>n()**3*(o===1?.177:.102)),l=[s,r,t?5712434:4797494][o];i.sheet(84,13,l,(c,h,u)=>{let f=c*Ge,d=.5+.5*qt(f),m=1-h,x=at(9*f-1.37*h+.55*at(f*3+h*5)),g=.029*x+.013*at(14*f+7*h)+.009*qt(24*f+h*6),p=en(.215+.012*o,.474-.013*o,m**.79)+g+.026*at(ve*h),y=Math.abs(at(f))**3,v=.362+.125*o+y*.13-(1-d)*.196,_=en(v,1.028-.133*d,h)+.021*x+.024*at(f*6+h*4)-m**6*a[u]-.304*d**6*m;return[p*at(f),_,qt(f)*(.274+.031*o+.054*at(ve*h)+g)+.043*h-.061*(1-d),.66+.26*x+.094*at(24*f+h*6)]})}for(let o=0;o<4;o++){let a=[5454395,4272952,r,s][o];i.sheet(44,5,a,(l,c)=>{let h=(l-.5)*2,u=Math.abs(h),f=Math.pow(u,1.59),d=.021*at(19*h+3*c+o*2)+.013*qt(35*h+c*4);return[h*(.398-.026*o),.196+o*.103+f*(.487-.071*o)+c*.201+d,.307+.04*o-.184*f+.047*at(ve*c)+d,.42+.49*at(ve*(c+.07))+.141*qt(h*12+2*c)]})}for(let o=0;o<58;o++){let a=o%2?-1:1,l=a*(.243+.184*n()),c=-.23+.36*n(),h=.613+.05*n(),u=(e?.49:1.16)*(.26+n()*.85),f=.006+.056*n(),d=n()*Ge;i.sheet(2,6,o%3?s:r,(m,x)=>{let g=1-x,p=d+g*6,y=.052*at(p)*g+.079*g;return[l+a*(y+m*f*(.113+.89*x)),h-g*u+.035*g*at(m*2+d),c-g*(.096+u*.08)+.026*at(6*m+p)+.035*g*qt(12*x+d),.35+.5*m+.07*qt(p)]})}}function gv(i,t,e,n,s,r){i.bulb(s,0,.39,0,.27,.426,.203,12),i.bulb(Bd,0,.672,.041,.396,.18,.231,12),ts(i,n,s,.643,.076,.338,.227,.818,-.028,0,.07),ts(i,n,r,.728,.5,.35,.442,.74,.024,.06,.094);let o=e?7484730:t?6890806:6638669;mv(i,t,e,n,s,r);for(let l of mi){for(let h=0;h<3;h++){let u=l*(.133+.059*h),f=.63-.042*h;i.sheet(4,7,h%2?o:s,(d,m)=>{let x=1-m;return[u+l*(.105*d+.08*at(5*x+h)*x),f-x*(e?.46:1.21)+.165*x*d,-.135-x*(e?.285:.351)+.066*at(x*7+d*3+h),.64+.3*at(d*5+x)]})}let c=t?10:8;i.tube(6901812,Array.from({length:8},(h,u)=>{let f=u/7;return[l*(.012+.306*f),.265+f*f*.259+(t?.056:0),.371-.091*f-.081*f*f]}),[.0055],4,9);for(let h=0;h<c;h++){let u=h/c,f=l*(.012+.306*u),d=.265+u*u*.259+(t?.056:0),m=.371-.091*u-.081*u*u;h%2?i.hoop(7953471,f,d,m,.016,.004,0,.514,7):i.bulb(8021327,f,d,m,.011,.017,.013,5)}if(t)for(let h=0;h<3;h++){let u=.218+h*.081;i.tube(12165763,[[l*u,.717,.006],[l*(u+.081),.844-.029*h,-.07],[l*(u+.104),1.04-h*.08,-.25],[l*(u+.034),1.128-h*.09,-.318]],[.073,.046,.024,.002],8,7)}if(e)for(let h=0;h<3;h++){let u=.24+.13*h;i.tube(_o,[[l*.093,u,-.127],[l*.157,u,-.32],[l*.17,u-.1,-.471]],[.06,.028,.002],6,5)}}for(let l=0;l<35;l++){let c=l*2.399,h=at(c)*.404,u=qt(c)*.266,f=.07+.264*n();i.sheet(2,3,l%4?r:s,(d,m)=>[h+.023*d*m+.034*at(c+3*m),.56-f*(1-m),u-.094*(1-m)+.008*d,.51+.27*d])}let a=t?.292:.241;i.hoop(9597009,.003,a,.373,.037,.007,0,0,12),i.tube(En,[[0,a+.019,.373],[0,a,.381],[0,a-.096,.348]],[.006,.015,1e-4])}function xv(i,t,e,n,s,r){if(e)ts(i,n,s,.16,-.213,.26,.328,.95,-.222,.62,.134);else{ts(i,n,s,.19,-.81,.22,.406,.846,-.06,.62,.201),ts(i,n,r,.114,-.57,.241,.335,.96,-.066,.42,.164),ts(i,n,s,.071,-.271,.25,.312,.86,-.023,.24,.135);for(let o=0;o<36;o++){let a=(.08+o/43)*Ge,l=n()*.34,c=.251+.076*n();i.sheet(2,4,o%3?s:r,(h,u)=>{let f=c+.112*(1-u);return[at(a)*f+.033*h*u+.031*at(a+4*u),-.37-(.33+l)*(1-u),qt(a)*f*.86-.085*(1-u)+.012*h,.51+.4*h]})}}for(let o=0;o<3;o++)i.hoop(6768176,0,.068+o*.019,0,.264,.009,ve/2+o*.062,0,18);i.hoop(9792832,0,.063,.274,.038,.008);for(let o of mi){let a=e?-.118:o>0?-.324:-.254,l=o>0?.071:-.045;i.tube(8676417,[[o*.02,.106,.281],[o*.027,-.036,.307],[o*.046,-.113,.321],[l,a,.282]],[.011,.009,.008,.013],6,10),i.bulb(7755319,l,a,.283,.022,.028,.023,7);for(let c=0;c<6;c++){let h=(c-2.5)*.007;i.tube(c%2?9992531:7691064,[[l+h*.5,a,.283],[l+h,a-.037,.284],[l+h*1.35,a-.079+.008*at(c*7),.283+h*.3]],[.005,.005,.001],4,3)}t&&(i.tube(En,[[o*.093,.066,.251],[o*.133,-.081,.311],[o*.169,-.193,.322]],[.014,.013,.009],5,4),i.hoop(Ke,o*.171,-.196,.336,.032,.009),i.tube(9533785,[[o*.164,-.197,.337],[o*.219,-.283,.334],[o*.231,-.407,.332]],[.012,.029,.001],6,5))}}function _v(i,t,e,n,s,r,o){i.bulb(oi,0,-.051,0,.111,.15,.126,8),i.tube(oi,[[0,0,0],[t*.013,-.184,.029],[0,-.374,0],[0,-.49,0]],[.08,.1,.065,.056],7,5),ts(i,s,r,.022,-.286,.143,.121,.92,.011,0,.174,7),ts(i,s,o,.053,-.118,.131,.157,.97,.006,0,.104,7);for(let a=0;a<13;a++){let l=a*2.39,c=.121*at(l),h=.122*qt(l),u=.058+s()*.371;i.sheet(2,3,a%3?r:o,(f,d)=>[c+t*(.032*f*d+.048*(1-d)),-.112-u*(1-d),h-.149*(1-d)+.042*at(d*3+a),.61+.33*f])}if(e){i.bulb(6377025,t*.054,-.032,.014,.212,.178,.177);for(let a=-2;a<=2;a++){let l=a*.35;i.bulb(9665624,t*(.054+at(l)*.19),-.042,.172*qt(l),.014,.018,.015,5),i.tube(4668215,[[t*(.054+at(l)*.19),-.028,.176*qt(l)],[t*(.054+at(l)*.176),.048,.149*qt(l)],[t*.054,.136,0]],[.008,.012,.006],5,4)}for(let a=0;a<2;a++)i.hoop(En,t*.062,-.093-.042*a,.014,.175-.028*a,.015,ve/2);i.tube(_o,[[t*.113,.012,0],[t*.254,.079,0],[t*.436,.133,.017]],[.068,.052,.002])}}function vv(i,t,e,n){i.bulb(oi,0,0,0,.068,.071,.072),i.tube(oi,[[0,0,0],[t*.012,-.128,.02],[0,-.276,.011],[0,-.523,0]],[.069,.084,.056,.028],9,7);for(let s of mi)i.tube(7692118,[[s*.039,-.052,.039],[s*.047,-.148,.062],[s*.032,-.296,.037],[s*.016,-.503,.018]],[.018,.015,.012,.008],5,6);for(let s=-1;s<=1;s++){let r=s*.025;i.tube(s===0?7035985:3681318,[[r,-.04,.076],[r-.004*t,-.153,.094-ln(r)*.31],[r*.9,-.258,.075-ln(r)*.34],[r*1.09,-.396,.052-ln(r)*.5],[r*.75,-.514,.032]],[.004,.009,.007,.005,.001],5,7)}if(!e&&!n){for(let s=0;s<3;s++){let r=-.152-.031*s-.08*(1-t);i.hoop(s===0?Ke:3811620,0,r,.013,t===1?.078-s*.004:.056-s*.005,.011,ve/2+.31*at(s*5),.06,11)}i.tube(4469040,[[.046*t,-.19,.043],[.096*t,-.296,.038],[.104*t,-.409,.016],[.12*t,-.48,-.012]],[.011,.008,.008,4e-4],4,7)}if(e||n){i.tube(5390391,[[0,-.072,0],[0,-.138,.017],[0,-.336,.017]],[.122,.114,.071],9,4);for(let s=0;s<3;s++)i.hoop(En,0,-.094-.11*s,.017,.119-.019*s,.008,ve/2,0,9)}}function yv(i,t,e,n){let s=n?1.12:e?1.07:1;i.bulb(oi,0,-.031,.016,.041,.072,.036,9,-.23),i.bulb(oi,0,-.097,.022,.084,.083,.041,11,.09);for(let r=0;r<4;r++){let o=r-1.42,a=o*.031+.012*at(r*4+t),l=t*o*.049,c=-.161+.012*ln(o),h=[.151,.184,.147,.105][r],u=[l,c,.009+ln(a)*.315],f=[l*1.41,c-h*.46,-.022+a*.45],d=[l*1.69,c-h*.73,.026+a],m=[l*1.531,c-h,.086*s+a],x=[l*1.169,c-h*.935,(.146+.033*at(r*4))*s+a];i.tube(oi,[[l*.231,-.009,.016],[l*.627,-.094,-.006],u,f,d],[.014,.021,.023,.017,.012],7,10),i.tube(7692118,[[l*.36,-.044,-.027],[l*.729,-.112,-.021],[l,c,-.009+ln(a)*.21]],[.003,.009,.004],4,5);for(let[g,p]of[[u,.026],[f,.021],[d,.016]])i.bulb(oi,...g,p*.93,p,p,7);i.tube(3681318,[f,d,m,x],[.013,.017,.009,5e-4],6,10),i.tube(_o,[d,[m[0],m[1]-.007,m[2]],x],[.006,.005,1e-4],4,6)}if(i.tube(oi,[[-t*.03,-.064,.018],[-t*.094,-.082,.073],[-t*.131,-.138,.133]],[.039,.023,.017],7),i.tube(_o,[[-t*.131,-.138,.133],[-t*.112,-.191,.158],[-t*.061,-.192,.166]],[.016,.011,2e-4],6),e){i.bulb(Ke,0,-.093,-.009,.086,.071,.031,9);for(let r=-1;r<=1;r++)i.bulb(En,r*.045,-.103,-.039,.011,.014,.009,6)}}function Mv(i,t,e,n,s,r,o){i.tube(oi,[[0,.026,0],[0,-.237,.045],[0,-.461,0]],[.105,.099,.055],8),ts(i,s,o,0,-.313,.123,.122,.994,.015,0,.145,7),ts(i,s,r,-.041,-.167,.14,.144,.984,.021,0,.097,7)}function bv(i,t){i.bulb(oi,0,-.004,.017,.073,.093,.084),i.tube(oi,[[0,0,0],[0,-.145,-.017],[0,-.361,-.073],[0,-.484,-.017]],[.066,.073,.032,.036],8),i.tube(9864566,[[0,0,.089],[0,-.146,.05],[0,-.382,-.046],[0,-.465,.019]],[.023,.016,.01,.012],5,6),i.bulb(oi,0,-.509,.061,.065,.051,.149,8,-.071);for(let e=-1;e<=1;e++)i.tube(_o,[[e*.04,-.519,.112],[e*.063,-.53,.193],[e*.073,-.552,.242]],[.024,.017,.002],5,3);t&&i.bulb(9729101,0,0,.045,.109,.137,.076)}function Aa(i,t,e,n,s,r,o,a){let l=i+t;if(!Vu.has(l)){let h=new jl(l);a(h),Vu.set(l,h.done())}let c=new xe(Vu.get(l),e);return c.name=l,c.position.set(s,r,o),n.add(c),c}var Vs=(i,t=0,e=0,n=0)=>{let s=new Xn;return i&&i.add(s),s.position.set(t,e,n),s},Sv=new Le(1.92,1.63).rotateX(-ve/2),wv=new Le(1.28,3.11).rotateX(-ve/2).translate(0,0,1.01);function kd(i="monk"){let t=i==="crawler",e=i==="warden",n=Ca(t?19:e?71:373),s=Vs(),r=Vs(s),o=Vs(r),a=Vs(o),l=e?1.24:t?.95:1,c=e?1.54:t?.94:1,h=t?5126205:e?6370361:5129031,u=e?9127476:t?7812914:6770510,f=Ea("wool",.627,.061,.012),d=Ea("iron",.372,.531,.004);f.userData.wet.value=.743,d.userData.wet.value=.94;let m=new on({vertexColors:!0,side:$e});r.scale.set(c,l,l);let x=(q,tt,ct,Q,et,ft,wt=f)=>Aa(i,q,wt,tt,ct,Q,et,ft),g=x("torso",a,0,0,0,q=>gv(q,e,t,n,h,u)),p=x("skirt",o,0,0,0,q=>xv(q,e,t,n,h,u)),y=x("shroud",g,0,.963,.381,q=>pv(q,e,t,n,h,u)),v=x("bell",r,0,0,0,q=>fv(q,e,t),d);x("ember",v,0,0,0,dv,m);let _=new nr(new Ls({color:t?16732706:e?16745765:16731661,map:ys("halo"),blending:Jn,transparent:!0,depthWrite:!1,toneMapped:!1}));v.add(_),_.position.set(0,-.014,.17);let b=new xe(Sv,new on({color:328713,map:ys("shadow"),transparent:!0,opacity:.89,depthWrite:!1}));b.position.y=.033,r.add(b);let E=new xe(wv,b.material.clone());E.scale.set(c,1,t?.56:l),E.position.y=.031,s.add(E);let R=mi.map(q=>{let tt=x("shoulder"+q,g,q*(t?.329:.375),t?.579:.744,-.029,wt=>_v(wt,q,e,t,n,h,u)),ct=x("hand"+q,tt,0,-.49,0,wt=>vv(wt,q,e,t)),Q=x("talons"+q,ct,0,-.523,0,wt=>yv(wt,q,e,t)),et=x("leg"+q,o,.145*q,-.018,0,wt=>Mv(wt,q,e,t,n,h,u)),ft=x("feet",et,0,-.461,0,wt=>bv(wt,e));return{s:q,shoulder:tt,hand:ct,wrist:Q,leg:et,shin:ft}}),P=new Pe,w=new Pe,T=new Pe,F=new Pe,V=new Pe,I=new Pe,L=new Pe,k=new Pe,H=new rn,Y=Se(),N=Se(),rt=Se(),ht=Se(),ut=Se(),At=Se(),It=Se(),Yt=Se(),pt=Se(0,0,1),K=new he,lt=new Pe().setFromEuler(new rn(-1.279,-.346,-.81)),Ct=e?2.8:t?1.12:2.15;function kt(q,tt,ct,Q){return It.subVectors(tt,ct).normalize(),At.crossVectors(pt,rt),At.lengthSq()<.001&&At.set(Q,0,0).cross(It),At.normalize(),Yt.crossVectors(At,It).normalize(),q.setFromRotationMatrix(K.makeBasis(At,It,Yt))}function St(q,tt,ct,Q,et,ft){rt.subVectors(N,Y);let wt=rt.length(),Tt=Q+et,vt=Q===.49?.117:.038,Wt=wt-(Tt-vt),W=Wt>0?Tt-vt*Math.exp(-Wt/vt)-2e-4:Math.max(.13,wt)-2e-4;wt<1e-4?rt.set(0,-1,0):rt.multiplyScalar(1/wt),N.copy(Y).addScaledVector(rt,W);let bt=(W*W+Q*Q-et*et)/(2*W);ut.addScaledVector(rt,-rt.dot(ut)),ut.lengthSq()<.0064&&(pt.set(.36*ft,.54,Q===.49?-.82:.82),pt.addScaledVector(rt,-rt.dot(pt)),ut.addScaledVector(pt,.15*(1-Gt(ut.length(),0,.08)))),ut.normalize(),ht.copy(Y).addScaledVector(rt,bt).addScaledVector(ut,Math.sqrt(Math.max(0,Q*Q-bt*bt))),pt.copy(ut).multiplyScalar(Q===.49?-1:1),kt(V,Y,ht,ft),kt(I,ht,N,ft),q.quaternion.multiplyQuaternions(ct,V),tt.quaternion.copy(V).invert().multiply(I)}let Jt=[],ue=(q,tt,ct,Q)=>{let et={joint:q,parent:tt,frequency:ct,limit:Q,goal:new Pe,stage:new Pe,out:new Pe};return Jt.push(et),et},B=ue(o,null,48,5),Ut=ue(a,B,45,6);ue(p,B,38,5),ue(y,Ut,43,5);for(let{shoulder:q,hand:tt,wrist:ct,leg:Q,shin:et}of R){let ft=ue(q,Ut,39,10),wt=ue(tt,ft,39,11);ue(ct,wt,41,12.2);let Tt=ue(Q,B,50,9);ue(et,Tt,49,10)}let ne=Se(),te=Se(),Et={},Ot=-1/0,Pt=null,$t=0,ee=0,ye=0,D=0,M=0,U=0;function G(q,tt){for(let{joint:ct,parent:Q,frequency:et,limit:ft,goal:wt,stage:Tt,out:vt}of Jt)if(Q?wt.multiplyQuaternions(Q.goal,ct.quaternion):wt.copy(ct.quaternion),tt)Tt.copy(wt),vt.copy(Tt);else{let Wt=1-Math.exp(-q*et);Tt.slerp(wt,Wt);let W=vt.angleTo(Tt);vt.slerp(Tt,Math.min(Wt,ft*q/(W+1e-6))),Q?ct.quaternion.copy(Q.out).invert().multiply(vt):ct.quaternion.copy(vt)}ne.lerp(o.position,tt?1:1-Math.exp(-32*q)),te.lerp(y.position,tt?1:1-Math.exp(-31*q)),o.position.copy(ne),y.position.copy(te)}function $(q,tt=0,ct=0,Q=0,et=0,ft=Et){let wt=ft.id??ft.phase??Et,Tt=q-Ot,vt=Pt!==wt||Tt<0||Tt>.275,Wt=vt?0:Tt;Pt=wt,Ot=q;let W=vt?1:1-Math.exp(-23*Wt);ee=en(ee,tt,W),D=en(D,ft.listen||0,W),ye=en(ye,ft.rush||0,W),tt=ee;let bt=Math.min(1,Math.max(0,Q)),Lt=Math.min(1,Math.max(0,ft.twitch||0)),Nt=bt*Gt(1-bt,0,.26),Mt=Lt*Gt(1-Lt,0,.31);M=en(M,Nt,vt?1:1-Math.exp(-39*Wt)),U=en(U,Mt,W);let dt=Q;Q=M;let Vt=ft.spawn??1,ie=1-Gt(Vt,.28,1),ge=ye,ae=D,Ue=U,hn=ct+(e?.018:t?.045:.047)*Gt(ct,0,.39)*(1-Gt(ct,.752,1)),Fe=Gt(hn,.253,.583)*(1-Gt(hn,.631,.954)),ze=Gt(hn,0,.268)*(1-Gt(hn,.342,.656)),Cn=Gt(hn,.608,.837)*(1-Gt(hn,.837,1)),je=Gt(et,.012,.373),Wi=Gt(et,.59,.85),ni=Gt(et,.073,.334),Ws=(1-.81*ae)*(1-.92*Fe)*(1-je),Ze=Math.min(1.08,tt)*Ws,Rn=at(q*1.981+.24*at(4.04*q)),In=at((e?1.691:2.58)*q+.34*at(1.73*q)),Nn=Ue*(.54*qt((1-Lt)*3.94)+.11*at(q*8.2)),Ms=Hs(An(0,qt(3.093*q+.735*at(2.078*q))),14),Xs=(.11*at(q*11.7)+.14*at(q*8.63))*(Ms+.1+.54*ae)+Nn,vr=e?4.61:t?8.81:5.84;vt?$t=q*vr:$t+=Wt*vr*(.63+.37*Ze+.25*ge);let Qe=$t,Gn=Qe+.052*at(Qe*2+.42)+.122*at(Qe-.773),C=at(Gn),J=qt(Gn),nt=at(Gn-.316)*Ze,it=qt(Gn+.171)*Ze,j=(.168*at(Gn*2+.424)+Hs(An(0,qt(Gn+.31)),7))*Ze,yt=(1-Qi(1,Ze))*(1-Fe)*(1-je),Ft=(t?.905:e?.129:.375)+.032*In+.024*j+.041*ge+.046*ae,Xt=(e?.042:t?.068:.111)*yt,Bt=t?.514:e?.986:.948,se=Hs(ln(C),3.4)*Ze,re=Bt+.009*In+(t?.049:.026)*it-.041*se,jt=Xt+.105*it+.036*Rn,pe=.068*it+.028*yt+at(q*4.79)*.031*ge,be=.033*j+.039*ge+.043*ae,Ve=1-.62*je;f.userData.wind.value=q*(t?5.11:3.389),f.userData.gust.value=(.61*Ze+1.34*ge+1.54*Fe+ie*.85)*Ve,f.userData.ash.value=Gt(et,.159,.8)*.942,o.position.set(pe+.044*Nn+.087*je,(re-.036*ze+(t?.181:-.024)*Fe-.07*Cn-(t?.237:.051)*ie)*(1-.769*je),(e?.045:t?-.228:-.104)+be+.116*Fe-.06*ze-.101*Q),o.rotation.set(0,-nt*.153-.093*yt,.037*it),o.scale.setScalar(An(1e-4,1-Wi)),o.visible=Wi<.994,a.rotation.set(Ft-.164*ze+(t?-.308:.084)*Fe+.119*Cn+(t?.351:.248)*ie-.196*Q+.054*Nn-1.563*je,nt*(t?.323:e?.236:.347)+.222*yt+.115*ae-.326*ze+.252*Fe+.224*Cn+.114*Nn,jt-.064*ae+.13*Q+.084*Nn-.148*ze+.184*Fe-.13*Cn+.389*je,"YXZ"),p.rotation.set(.039+.036*tt*at(Gn*2)+.08*ge-.19*Fe+.137*ie,.091*nt+.054*In,.048*it-.057*yt),P.multiplyQuaternions(o.quaternion,a.quaternion),w.copy(P).invert(),T.copy(o.quaternion).invert();let Ne=(.058*ae+.026*Ms+.012*at(q*2.81))*(1-je);y.position.set(.018*Nn,.963+Ne*.28-.048*Ms-.033*ie,.381+Ne),H.set(.053+.059*In+.124*Ms-.201*ae+.195*Xs-.268*Q-.133*ze-.12*Fe+.41*ie+.261*je,-.11*yt+.147*at(q*1.267)-.365*ae+.22*Xs-.206*nt+.11*Fe,-.113*Rn-.09*yt+.542*ae-.128*Ms+.204*Xs-.303*Q+.168*Fe-.21*je,"YXZ"),y.quaternion.copy(w).multiply(F.setFromEuler(H)),je&&y.quaternion.slerp(k.identity(),je*.83);for(let{s:Ht,shoulder:Me,hand:Pn,wrist:Ci,leg:Je,shin:un}of R){let we=Ht*C*Ze,bn=Gt(Ht*J,-.16,1)*Ze,We=Ht<0,S=bn**1.25,A=We?.73:1.07,O=We?-.318:.286,Z=(.342*C+.044*C**3)*Ht*Ze;Y.copy(Je.position).applyQuaternion(o.quaternion).add(o.position),t?(N.set(Ht*(.306+.116*bn),.049+.122*S,-.694+Z*.819+yt*O*.634-.113*Fe),ut.set(Ht*1.1,.6,.554)):(N.set(Ht*(.142+.054*S)+.061*pe,.051+.143*S*A+.043*ie,-.085+Z*.806+O*yt+.075*Fe),ut.set(Ht*(.285+.116*bn),.028,1)),St(Je,un,T,.461,.508,Ht);let st=(t?.58:.312)+S*.26;je>0&&(Je.quaternion.slerp(F.setFromEuler(H.set(-.83,.1*Ht,.472*Ht)),je),un.quaternion.slerp(F.setFromEuler(H.set(st,0,0)),je)),Y.copy(Me.position).applyQuaternion(P).add(o.position);let ot=.062*Nn*Ht+.011*at(6.39*q+Ht),mt=We?1:.41;if(t){let _t=(We?1:.66)*Gt(Vt,.068,.513)*(1-Gt(Vt,.52,.887));N.set(Ht*(.654-.16*_t+.052*we),.131+.233*Gt(-Ht*J,-.16,1)*Ze+.656*_t,.566-.331*we+.245*_t+.077*In),ut.set(Ht*1.052,.52,-.55)}else N.set(Ht*((e?.644:.562)+.051*Rn+.069*it+.078*ae+.025*ge)+ot,(We?.673:.795)+.037*In+.101*we+.058*it+(We?.18:-.059)*ae+.092*ge+ot,(We?.46:.193)-.334*we+.123*Rn+.1*ge+.132*ae),ut.set(Ht*(.924+.298*ae),.093,-.856+.184*we);ie>0&&!t&&(N.y+=.52*ie*mt,N.z+=.27*ie);let gt=e||We?1:.492;N.x=en(N.x,Ht*(e?.867:.829),ze*gt),N.y=en(N.y,(t?1.041:e?1.885:2.013)+.12*Ht,ze*gt),N.z=en(N.z,t?.714:.356,ze*gt),N.x=en(N.x,Ht*(e?.31:.227),Fe*gt),N.y=en(N.y,t?1.286:e?1.235:1.57,Fe*gt),N.z=en(N.z,t?1.222:e?1.136:1.254,Fe*gt),N.x=en(N.x,-Ht*.14,Cn*gt),N.y=en(N.y,t?.118:.857,Cn*gt),N.z=en(N.z,.89,Cn*gt),N.y+=Q*(We?.413:.195)+je*.43,N.z-=je*.716,ut.y+=.721*Fe-.627*ze,ut.z-=1.173*ze,St(Me,Pn,w,.49,.523,Ht);let xt=.125*In+.096*at(4.58*q+2*Ht)+.307*Xs;t?H.set(-1.191+.412*we+.075*Rn,-Ht*.22,Ht*.17,"YXZ"):H.set(-.108+.252*we+.165*Ht+.19*Rn+xt,Ht*(-1.177+.22*In-.145*we),Ht*(.159+.165*In)+xt*.31,"YXZ"),L.setFromEuler(H),L.slerp(k.setFromEuler(H.set(-2.35,-Ht*.816,Ht*.082,"YXZ")),ze*gt),L.slerp(k.setFromEuler(H.set(t?1.25:1.708,-Ht*.184,ve+Ht*.411,"YXZ")),Fe*gt),L.slerp(k.setFromEuler(H.set(.49,-Ht*1.326,Ht*.439,"YXZ")),Cn*gt),Ci.quaternion.copy(I).invert().multiply(L)}G(Wt,vt),v.position.copy(y.position),v.quaternion.copy(y.quaternion);for(let Ht=y.parent;Ht!==r;Ht=Ht.parent)v.position.multiply(Ht.scale).applyQuaternion(Ht.quaternion).add(Ht.position),v.quaternion.premultiply(Ht.quaternion);et>0&&(v.position.x=en(v.position.x,.269,ni),v.position.y=en(v.position.y,.209,ni)+.056*ln(at(An(0,et-.342)*27))*An(0,1-et*1.52),v.position.z=en(v.position.z,.564,ni),v.quaternion.slerp(lt,ni)),v.scale.setScalar(An(.001,1-Gt(et,.775,.99))),v.visible=et<.99;let Ce=(1+.152*In+1.07*ze+.63*Fe+.37*Ue+.26*ae)*(1-Gt(et,.253,.844));_.scale.setScalar((e?.473:.317)*Ce),_.material.opacity=Qi(.84,Ce*(.31+.43*tt+.68*ze+.66*Fe+.36*ge)),m.color.setScalar((1.66+.87*tt)*Ce);let Qt=dt**4;d.emissive.setRGB(Qt*.052,Qt*.005,Qt*7e-4),b.material.opacity=.95*(1-Gt(et,.161,.83)),E.rotation.y=.394-s.rotation.y+.054*nt,E.material.opacity=b.material.opacity*.42*(1-je)}$(0);let X=[g,p,y,v];for(let{shoulder:q,hand:tt,wrist:ct,leg:Q,shin:et}of R)X.push(q,tt,ct,Q,et);return{root:s,height:Ct,animate:$,mask:v,surfaces:X}}var ei=4802895,ks=8354157,Ta=7039341,Hn=9922103,Ke=6508861,wa=2368039;function Tv(i){i.box(wa,0,-.038,-.036,.105,.043,.583,.011),i.box(Ta,0,-.012,-.062,.088,.013,.523,.004);for(let t of mi){i.box(ei,.045*t,.007,-.054,.022,.034,.548,.005),i.box(ei,.044*t,.022,-.046,.013,.003,.525,.0014),i.box(wa,.041*t,.023,-.047,.004,.003,.514,.001),i.box(Ta,.055*t,-.027,-.065,.019,.022,.532,.003),i.box(Ke,.067*t,-.031,-.061,.003,.004,.49,.001),i.box(ei,.062*t,-.104,-.062,.011,.015,.489,.003),i.box(Hn,.068*t,-.11,-.062,.003,.004,.481,.001);for(let e=0;e<4;e++){let n=-.244+e*.115;for(let s of mi){let r=[[t*.067,-.106,n+s*.052],[t*.067,-.075,n+s*.052],[t*.067,-.062,n+s*.044],[t*.067,-.041,n]];i.tube(ei,r,[.012,.009,.008,.006],7,8),i.tube(En,r.map(([o,a,l])=>[o+t*.008,a,l]),[.002],5,7),i.hoop(Hn,t*.064,-.083,n+s*.014,.015,.003,0,ve/2)}i.tube(Hn,[[t*.064,-.089,n],[t*.064,-.051,n]],[.004,.001],6,3),i.hoop(ks,t*.069,-.08,n,.007,.003,0,ve/2,9),i.bulb(En,t*.068,-.074,n,.005,.009,.006)}for(let e=0;e<5;e++){let n=-.302+e*.115;i.box(ei,t*.067,-.062,n,.018,.109,.022,.003),i.box(Ke,t*.077,-.062,n,.005,.093,.012,.002);for(let s of[-.024,-.092])i.bulb(wa,t*.079,s,n,.007,.01,.01,8),i.bulb(ks,t*.083,s,n,.006,.006,.006,7)}}for(let[t,e,n]of[[-.309,.044,.009],[-.109,.046,.011],[.124,.05,.013]])for(let s of mi)i.box(ei,s*e,.004,t,.032,.049,n*2.39,.004),i.bulb(ks,s*(e+.018),.009,t,.005,.008,.008);i.box(wa,0,-.037,.234,.156,.183,.157,.024),i.box(ei,0,-.019,.229,.166,.125,.197,.019);for(let t of mi){i.box(Ke,t*.062,.027,.267,.029,.097,.132,.007,-.224),i.box(Ta,t*.055,.037,.267,.036,.093,.097,.009,-.312),i.bulb(ks,t*.079,.039,.253,.008,.012,.012),i.box(Ke,t*.082,-.023,.243,.012,.024,.16,.002);for(let e=0;e<9;e++)i.box(En,t*.09,-.021,.163+e*.018,.003,.013,.003,.001,.464)}for(let t=0;t<3;t++){let e=.171+t*.035;i.add(new Dn(.064,.066,.037,22),t===1?Ke:ei,0,.011,e,ve/2),i.hoop(En,0,.011,e-.017,.065,.003,0,0,24)}for(let t=0;t<11;t++){let e=(t-5)*.258;i.bulb(En,.066*at(e),.011+.066*qt(e),.204,.003,.003,.009,7)}i.box(Hn,0,.087,.243,.033,.015,.034,.004),i.box(ei,0,.097,.24,.021,.018,.018,.003),i.hoop(ks,0,.108,.242,.021,.004),i.hoop(Ke,0,.108,.242,.016,.0017),i.bulb(wa,0,.108,.239,.017,.017,.009,13);for(let t=0;t<8;t++){let e=Ge*t/8;i.tube(En,[[.015*at(e),.108+.015*qt(e),.244],[.006*at(e),.108+.006*qt(e),.248]],[.0018,9e-4],4,2)}i.hoop(12552546,0,.108,.249,.0054,.0014,0,0,11);for(let t of mi){for(let e=0;e<4;e++){let n=.231+e*.021,s=.077+.00634*e;i.box(ei,t*.055,s,n,.023,.004,.018,.001,-.312),i.bulb(Ke,t*.058,s+.002,n,.003,.002,.003,5)}i.box(Hn,t*.055,.076,.236,.039,.004,.003,.001);for(let e=0;e<2;e++){let n=t*(.042+.026*e);i.tube(e?Ke:Hn,[[n,.071,.223],[n,.081,.249],[n,.099,.312]],[.0017,.0018,.0014],5,7)}for(let e=0;e<8;e++){let n=.054*t,s=.224+e*.012,r=.078+(s-.224)*.288;i.box(e%4===0?En:Ke,n,r,s,.014,.002,.002,8e-4,-.302,.5)}for(let e=0;e<6;e++){let n=-.234+.06*e;i.bulb(Ke,t*.048,.023,n,.0036,.0019,.0036,7),i.bulb(Ta,t*.048,.024,n,.0017,.0017,.0017,6)}}}function Ev(i){i.box(9327664,0,-.066,-.055,.121,.078,.515,.009),i.box(7554603,0,-.095,.186,.152,.085,.269,.009);let t=Ca(220);for(let e=0;e<68;e++){let n=-.303+t()*.414,s=-.042-t()*.056;i.tube(e%2?3742992:10050098,[[-.0606,s,n],[-.0606,s+t()*.003,n+.029],[-.0606,s,n+.094]],[1e-4,81e-5,16e-5],3,3)}}function Av(i,t){let e=new jl("caster-glove"),n=[],s=[],r=[],o=4208183,a=4405562,l=3681582;function c(I,L){let k=new Jr;return k.position.copy(I),L&&(k.position.sub(L.rest),L.add(k)),k.rest=I,k.slot=n.length,n.push(k),k}function h(I,L=I,k=()=>0){let H=s.length/4,Y=e.count;for(let N=H;N<Y;N++){let rt=k(N-H);s.push(I.slot,L.slot,0,0),r.push(1-rt,rt,0,0)}}let u=c(Se(-.033,-.132,-.098)),f=c(Se(-.106,-.14,-.057),u);e.bulb(o,-.003,-.134,-.108,.091,.036,.078,25,0,.12,.013),e.bulb(l,.032,-.139,-.105,.046,.036,.073,19),e.bulb(o,-.069,-.124,-.089,.053,.043,.067,23,-.12,-.28,.05);let d=(I,L,k=0)=>{let H=Ge*I,Y=ve*L,N=.00145*at(37*L+3*at(H)+at(12*H+6*L))+72e-5*qt(78*L+4*at(3*H))+k;return[-.078-(.046+N)*qt(H)*at(Y),-.119+(.042+N)*at(H)*at(Y),-.072+.054*qt(Y)]};e.sheet(34,32,o,(I,L)=>[...d(I,L),1.8+.57*qt(Ge*(I-.1))]);for(let I of[.22,.249,.326]){let L=k=>d(k,I+.027*at(9*k+.2),65e-5);if(e.tube(I===.249?Ke:a,Array.from({length:19},(k,H)=>L(H/39-.083)),[.001,.0017,.0015,42e-5],6,19),I===.326)for(let k=0;k<12;k++){let H=k/34-.044;e.tube(k%3===0?Ke:Hn,[L(H),L(H+.012)],[77e-5],5,2)}}e.tube(l,[[-.066,-.11,-.135],[-.088,-.124,-.136],[-.115,-.122,-.124],[-.119,-.114,-.092],[-.112,-.119,-.07]],[.004,.008,.012,.01,.004],12,18),h(u);function m(I,L,k){s.push(I.slot,L.slot,0,0),r.push(1-k,k,0,0)}let x=new Vi([Se(-.075,-.14,-.052),Se(-.1,-.107,-.077),Se(-.11,-.068,-.115),Se(-.101,-.042,-.151),Se(-.085,-.029,-.175),Se(-.075,-.032,-.19)]),g=c(x.getPoint(.8)),p=c(x.getPoint(.6),g),y=c(x.getPoint(.4),p),v=I=>{I<.4?m(u,y,Gt(I,.1,.39)):I<.6?m(y,p,Gt(I,.4,.57)):m(p,g,Gt(I,.61,.76))};function _(I,L,k=0){let H=x.getPoint(L),Y=x.getTangent(L),N=Se(-1,0,0).addScaledVector(Y,Y.x).normalize(),rt=Se().crossVectors(Y,N),ht=Ge*I,ut=Math.exp(-(((L-.4)/.084)**2)),At=Math.exp(-(((L-.607)/.052)**2)),It=at(L*129+1.9*at(2*ht)+.84*at(3*ht+L*11)),Yt=.038-.016*Gt(L,.03,.47)-.0031*Gt(L,.46,.8)+.0027*ut-.0019*At+89e-5*It*(.44+ut+At),pt=Math.sqrt(An(5e-4,1-Gt(L,.81,1)**1.65)),K=Yt*pt+k;H.addScaledVector(N,K*qt(ht)*(.89+.105*qt(ht))).addScaledVector(rt,K*at(ht)*1.06);let lt=Gt(L,.6,.79)*(1-Gt(L,.87,1))*Gt(-qt(ht),.24,.91);return H.x=en(H.x,-.062,lt),H.toArray()}e.sheet(26,64,o,(I,L)=>[..._(I,L),(1.32+.48*qt((I-.1)*Ge))*(1.47+.21*at(104*L+at(8*I)))]);for(let I=0;I<=64;I++)for(let L=0;L<=26;L++)v(I/64);function b(I,L,k){let H=I.length*2;e.tube(L,I.map(([Y,N,rt])=>_(Y,N,rt)),k,6,H);for(let Y=0;Y<=H;Y++){let N=Y*(I.length-1)/H,rt=Math.floor(N),ht=en(I[rt][1],I[Qi(rt+1,I.length-1)][1],N-rt);for(let ut=0;ut<7;ut++)v(ht)}}for(let I of[-1,1]){let L=H=>I*(.159+.017*at(9*H)+.021*qt(12*H)),k=Array.from({length:33},(H,Y)=>{let N=.076+Y*.026;return[L(N),N,18e-5]});b(k,a,[.001,.00155,.00132,5e-4]);for(let H=0;H<16;H++){let Y=.129+.047*H;b([[L(Y)-I*.023,Y,36e-5],[L(Y+.021)-I*.009,Y+.021,47e-5]],H%4===3?Ke:ks,[72e-5])}}for(let[I,L]of[[.217,l],[.263,a],[.525,a],[.565,l],[.626,a],[.718,a]])b(Array.from({length:15},(k,H)=>[(H/14-.5)*.43,I+.017*at(H*.39),18e-5]),L,[17e-5,.00115,91e-5,18e-5]);let E=(I,L)=>[(I-.5)*.216,.312+L*.168+.027*at(ve*I),.0015+.0011*at(ve*L)];e.sheet(14,9,Ta,(I,L)=>[..._(...E(I,L)),1.6+.97*at(ve*I)]);for(let I=0;I<=9;I++)for(let L=0;L<=14;L++)v(E(L/14,I/9)[1]);for(let I of[0,1])b(Array.from({length:15},(L,k)=>E(k/14,I)),Ke,[.0013]);for(let I of[.22,.78]){let L=E(I,.5);for(e.bulb(En,..._(...L),.0035,.0035,.0035,9);s.length/4<e.count;)v(L[1])}function R(I,L){return[(I-.5)*.32+.04,.705+L*.207+.025*at(ve*I),.0013+9e-4*at(L*ve)]}e.sheet(16,11,a,(I,L)=>[..._(...R(I,L)),2.12+.72*at(ve*I)]);for(let I=0;I<=11;I++)for(let L=0;L<=16;L++)v(R(L/16,I/11)[1]);b(Array.from({length:17},(I,L)=>R(L/16,0)),Ke,[55e-5,.00116,7e-4]);for(let I of[0,1])b(Array.from({length:12},(L,k)=>R(I,k/11)),l,[4e-4,.0011,17e-5]);let P=[];for(let I=0;I<4;I++){let L=-.162+I*.034,k=[.005,.013,.004,-.013][I],H=[.016,.017,.016,.014][I],Y=Se(.089,-.083+k*.47,L+.002),N=Se(.088,-.047+k,L),rt=Se(.071,-.041+k,L-.004),ht=c(rt),ut=c(N,ht),At=c(Y,ut);P.push({tip:ht,middle:ut,proximal:At});let It=new Vi([Se(.022,-.143,L+.009),Se(.07,-.126,L+.005),Y,N,rt,Se(.059,-.049+k,L-.006)]),Yt=(K,lt,Ct)=>{let kt=It.getPoint(lt),St=It.getTangent(lt),Jt=Ge*K;return[kt.x+Ct*St.y*qt(Jt),kt.y-Ct*St.x*qt(Jt),kt.z-Ct*.94*at(Jt)]},pt=K=>H*(1+.18*at(ve*K)+.039*at(K*98+I)-.13*Hs(ln(at((K-.08)*5*ve)),9))*(1-.97*Gt(K,.826,1));e.sheet(15,32,o,(K,lt)=>[...Yt(K,lt,pt(lt)),.9+.23*qt(K*Ge)]);for(let K=0;K<=32;K++)for(let lt=0;lt<=15;lt++){let Ct=K/32;Ct<.3?m(u,At,Gt(Ct,.08,.3)):Ct<.56?m(At,ut,Gt(Ct,.34,.55)):m(ut,ht,Gt(Ct,.58,.77))}for(let[K,lt]of[[.26,At],[.414,At],[.542,ut],[.715,ht]]){let Ct=Array.from({length:10},(kt,St)=>Yt((St/9-.5)*.44,K,pt(K)*1.006));e.tube(K===.542?Ke:a,Ct,[45e-5,.0015,.0013,35e-5],6,10),h(lt)}}let w=(I,L,k=0)=>{let H=I*Ge,Y=(.052+.03*Qi(L,1)+k)*(1-Gt(L,1.56,1.6));return[-.075-.277*L+.666*Y*at(H),-.136-.045*L-.59*An(0,L-.88)**2+.93*Y*qt(H),-.09+.249*L+.744*Y*at(H)]};e.sheet(35,118,o,(I,L)=>{let k=1.6*L,H=at(76*k+1.38*at(3*Ge*I+7*k)),Y=.0049*H+.0013*at(163*k+qt(21*I)*1.9);return[...w(I,k,Y),1.3+.6*H]}),h(u,f,I=>Gt(1.6*Math.floor(I/36)/118,.02,.35));let T=[];for(let[I,L]of[.323,.496,.676].entries()){let k=c(Se(...w(0,L,-.052-.03*L)),f);T.push(k);let H=(Y,N)=>w(Y,L+(N-.5)*.085+.014*qt(Ge*Y+.7*I),.008+.0015*at(N*ve));e.sheet(34,6,a,(Y,N)=>[...H(Y,N),1.68+.61*at(ve*N)]);for(let Y of[0,1])e.tube(I===0?Hn:ei,Array.from({length:27},(N,rt)=>H(rt/26,Y)),[.0026],8,32);for(let Y=-9;Y<8;Y++){let N=Y/44;Y%4===0?e.bulb(Hn,...H(N,.48),.0041,.003,.0041,8):e.tube(Ke,[H(N,.41),H(N+.012,.55)],[.0012],5,2)}if(I===0){let Y=(N,rt)=>w(N,L+(rt-.5)*.104+.012*qt(Ge*N),.015);for(let N of[0,1])e.tube(Hn,Array.from({length:9},(rt,ht)=>Y(-.086+ht*.018,N)),[.0026],7,10),e.tube(Hn,[Y(-.086+N*.144,0),Y(-.086+N*.144,1)],[.0028],7,4);e.tube(ks,[Y(-.086,.52),Y(-.025,.5),Y(.065,.41)],[.0025,.0021,.0016],7,8)}h(k)}let F=e.done();F.setAttribute("skinIndex",new Ps(s,4)),F.setAttribute("skinWeight",new le(r,4)),t.color.setRGB(1.34,1.17,1.03);let V=new Go(F,t);V.name="caster-glove";for(let I of n)I.parent||V.add(I);return V.bind(new Wo(n)),V.frustumCulled=!1,i.add(V),(I,L,k)=>{let{grip:H=0,tension:Y=0,sway:N=0,lift:rt=0,run:ht=0,adjust:ut=0,reload:At=0}=I,It=.73*H+.34*Y+.19*ht+.28*L,Yt=.58*ut+.42*At;g.position.copy(g.rest),g.position.z+=.013*ut-.009*At,g.position.y+=.006*ut+.004*At,g.position.x-=.002*Yt,g.rotation.set(.073*It-.148*ut,.096*It-.165*Yt,.034*k),p.rotation.set(-.115*It+.221*Yt,-.168*It+.106*Yt,-.048*rt),y.rotation.set(.049*It-.13*Yt,.108*It+.07*ut,.042*N);for(let pt=0;pt<4;pt++){let{tip:K,middle:lt,proximal:Ct}=P[pt],kt=It*(.84+.077*pt),St=Gt(ut,.025+.12*(3-pt),1-.077*pt)*[.16,.42,.83,1][pt];K.position.x=K.rest.x+.006*St,K.position.y=K.rest.y+.004*St,K.rotation.z=-.124*kt+.215*St,lt.rotation.z=.183*kt-.12*St-.04*k,Ct.rotation.z=-.112*kt-.117*St+.058*k,Ct.rotation.x=.041*(pt-1.4)*St}u.rotation.set(.028*rt+.046*L,-.038*N,.026*It-.05*ut),f.rotation.set(.119*rt+.113*L-.095*k,-.136*N+.072*ut,-.074*It+.165*ut);for(let pt=0;pt<T.length;pt++){let K=T[pt];K.position.y=K.rest.y-f.rest.y+.0021*(pt+1)*(k-L*.32)+.0013*pt*ut,K.rotation.z=(.039*N-.053*ut+.041*k)*(pt+1)*.55}}}function Cv(i){let t=Ca(473),e=21,n=Array.from({length:e},()=>t()*.038);i.add(new Dn(.029,.029,.007,21),9990219,0,.023,.195,ve/2),i.hoop(7357227,0,.023,.198,.024,.0012,0,0,21),i.hoop(5387040,0,.023,.198,.016,.001,0,0,19),i.hoop(8083504,0,.023,.181,.029,.0027,0,0,22),i.hoop(10318406,0,.023,.171,.029,.0013,0,0,22),i.sheet(e,4,14534830,(s,r,o,a)=>{let l=Ge*s,c=[16e-5,.027,.028,.029,.029][a]+(a===0?0:88e-5*at(l*5));return[c*at(l),.023+c*qt(l),[-.671,-.485+n[o%e],-.321,-.02,.196][a],a===0?1.32:a===1?.93+.33*qt(l*7):.92]});for(let s=0;s<83;s++){let r=Ge*t(),o=-.429+t()*.496,a=.0285,l=[0,.039,.086+.019*t()].map(c=>[a*at(r+c*.131),.023+a*qt(r+c*.131),o+c]);i.tube(s%4===0?15254166:6504746,l,[1e-4,36e-5+t()*78e-5,1e-4],3,3)}}function Rv(){let e=new Uint8Array(5505024),n=Ca(91217),s=()=>n()+n()-1;function r(c,h,u,f,d,m,x=1){let g=h*2+465,p=u*2+560,y=qt(m),v=at(m),_=An(.72,f*2),b=An(.72,d*2),E=ln(y)*b+ln(v)*_,R=ln(v)*b+ln(y)*_,P=An(0,Math.floor(g-E)),w=Qi(767,Math.ceil(g+E));for(let T=An(0,Math.floor(p-R));T<=Qi(1791,p+R);T++)for(let F=P;F<=w;F++){let V=((F-g)*y+(T-p)*v)/b,I=((T-p)*y-(F-g)*v)/_,L=1-V*V-I*I;if(L<=0)continue;let k=(T*768+F)*4+c;e[k]=Qi(255,e[k]+(255-e[k])*x*Qi(1,L*3.4)+.5)}}function o(c,h,u,f,d,m){for(let x=0;x<142;x++){let g=s()*d,p=s()*f,y=.21+f*.29*n()**4;r(c,h+g*qt(m)-p*at(m),u+g*at(m)+p*qt(m),y,y*(1+n()*2.3),m+s()*.42,.09+.6*n())}for(let x=0;x<360;x++){let g=s()*d*1.48,p=s()*f*1.72,y=.16+n()**4*1.54;r(c,h+g*qt(m)-p*at(m),u+g*at(m)+p*qt(m),y,y*(1+n()),n()*ve,n())}}for(let[c,h,u,f,d]of[[-41,-177,21,37,.22],[21,-128,11,35,.78],[91,-193,17,27,1.4],[-78,-34,26,44,1.86],[-39,132,14,59,1.39],[-8,242,16,38,.44],[-137,72,19,49,1.12],[-172,-55,26,60,1.6],[7,369,10,45,1.51]])o(2,c,h,u,f,d);for(let[c,h,u,f,d]of[[15,468,16,54,1.38],[27,362,9,32,1.73],[13,82,17,57,1.48],[-29,-82,19,67,-.92],[5,-175,14,36,.81],[59,-176,12,27,.35],[88,-117,27,43,1.36],[-103,102,18,48,-.57],[-151,-61,17,33,.66]])o(0,c,h,u,f,d);function a(c,h,u,f){for(let d=0;d<42;d++){let m=f+(d<26?s()*1.42:n()*Ge),x=u*(.65+n()**3*4.6),g=u*(.075+.21*n());for(let p=0;p<8;p++){let y=p/8,v=x*y,_=g*(1-.83*y);r(1,c+v*qt(m),h+v*at(m),_,_+x*.08,m,.66)}}for(let d=0;d<168;d++){let m=f+(d<115?s():n()*Ge),x=u*(.9+n()**1.6*15),g=.16+u*n()**5*.28;r(1,c+qt(m)*x,h+at(m)*x,g,g*(1+n()**3*2.7),m,.61+n()*.4)}}a(24,228,6.3,1.84),a(-8,-96,8.5,-2.19),a(36,-181,5.6,.27),a(-98,37,5.7,-1.26),a(22,416,3.9,-1.5);for(let c=0;c<1350;c++){let h=.22+n()**5*1.85;r(c%3,s()*149,n()*675-242,h,h*(1+n()**4*5),-.72+s(),n())}for(let[c,h,u,f]of[[-8,-95,39,1.7],[-12,-99,29,.94],[32,-181,27,1.22],[-101,37,20,.75]]){let d=c,m=h;for(let x=0;x<u;x++)d-=.71+.08*s(),m-=.42+.27*s(),r(1,d,m,f*(1-x/u*.52),1.3,.52,.78);r(1,d,m,f*1.26,f*1.79,.48)}for(let c=0;c<118;c++){let h=n()*267-159,u=n()*588-242,f=n()*ve;for(let d=0;d<2+n()*5;d++)r(3,h+s()*5,u+s()*9,.2+n()*.28,3+n()**2*19,f+s()*.11,n()*.66+.28)}let l=new Mi(e,768,1792);return l.generateMipmaps=!0,l.minFilter=$n,l.magFilter=xn,l.anisotropy=4,l.needsUpdate=!0,l}function Iv(i,t){let e=i.onBeforeCompile;i.customProgramCacheKey=()=>"reliquary-residue",i.onBeforeCompile=n=>{e(n),n.uniforms.residue={value:t},n.uniforms.grit={value:ys("iron")},n.vertexShader=`varying vec2 stainUV;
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
      `)}}function Pv(i,t){let e=[];for(let[n,[s,r,o]]of[[-.309,.044,.009],[-.109,.046,.011],[.124,.05,.013]].entries())for(let a of mi){let l=Aa("caster-iron","arch"+n+":"+a,t,i,a*r,.016,s,c=>{let h=[];for(let u=0;u<=11;u++){let f=u*ve/22;h.push([a*r*(qt(f)-1),r*at(f),0])}c.tube(ei,h,[o],8,16);for(let u of mi)c.tube(Ke,h.map(([f,d])=>[f,d,u*o*.94]),[.0017],6,13);c.bulb(En,-a*r,r,0,o*.76,o*1.09,o*1.06,10)});e.push({half:l,side:a,j:n})}return n=>{for(let{half:s,side:r,j:o}of e){let a=Gt(n,.075+.018*o,.276+.01*o),l=Gt(n,.655+.014*o,.789+.012*o),c=.052*at(41*(n-.8))*Gt(n,.79,.825)*(1-Gt(n,.83,1));s.rotation.z=-r*(1.57*(a-l)+c)}}}function Lv(i,t){let e=Vs(i);e.name="returning-hand";let n=4208183,s=4405562,r=3681582;function o(h,u,f,d,m,x){return Aa("caster-glove",h,t,u,f,d,m,x)}let a=o("right",e,0,0,0,h=>{h.bulb(n,.073,.073,.002,.069,.035,.078,22,-.12,-.12,-.11),h.bulb(n,.117,.058,.017,.053,.044,.063,19,-.09,.06,-.28);let u=(f,d,m=0)=>{let x=f*Ge,g=.049+.036*d+m;return[.106+.36*d-.36*g*at(x)+.17*g*qt(x),.062-.075*d+g*qt(x),.012+.149*d+.93*g*at(x)]};h.sheet(28,63,n,(f,d)=>{let m=at(71*d+at(17*f+d*7));return[...u(f,d,.005*m),1.4+.38*m]});for(let f of[.17,.32,.54]){let d=(m,x)=>u(m,f+.081*(x-.5),.009+.0034*at(ve*x));h.sheet(28,6,s,(m,x)=>[...d(m,x),1.54+.5*at(x*ve)]);for(let m of[0,1])h.tube(f===.17?Hn:ei,Array.from({length:35},(x,g)=>d(g/34,m)),[.0017],6,34);for(let m=0;m<7;m++)h.bulb(ks,...d(m/15,.49),.0034,.0034,.0034,7)}for(let f=0;f<4;f++){let d=-.057+f*.036;h.tube(n,[[.024,.069,d],[.059,.093,d],[.086,.09,d+.003],[.144,.062,d*.5+.013]],[.018,.016,.014,.009],11,13),h.tube(s,[[.028,.089,d],[.059,.11,d],[.094,.104,d+.007],[.136,.095,d*.5+.012]],[.0013,.0018,.0017,4e-4],6,12)}h.bulb(r,.086,.052,.05,.039,.039,.034,15)}),l=[];for(let h=0;h<4;h++){let u=-.055+.035*h,f=o("moving"+h,e,.027,.071,u,m=>{m.tube(n,[[.026,.013,0],[0,.004,0],[-.026,-.001,0],[-.052,-.012,0]],[.019,.021,.0175,.017],12,18),m.bulb(s,.002,.009,0,.022,.017,.018,15),m.bulb(ei,-.002,.021,0,.018,.006,.014,12,0,0,.16),m.bulb(Hn,-.005,.027,0,.0036,.002,.0036,9);for(let x of[-1,1])m.tube(s,[[.02,.019,x*.012],[-.008,.02,x*.014],[-.035,.01,x*.012],[-.052,.002,x*.013]],[.0015],7,10)}),d=o("curled"+h,f,-.049,-.011,0,m=>{m.tube(n,[[.011,.003,0],[-.008,-.003,0],[-.02,-.022,0],[-.021,-.041,0]],[.016,.017,.015,.013],12,16),m.bulb(s,-.021,-.041,0,.013,.013,.013,11),m.tube(r,[[-.014,.008,.012],[-.03,-.017,.012],[-.032,-.034,.008],[-.025,-.051,0]],[.0017],6,12);for(let x of[-.014,-.021])m.tube(s,[[-.028,x,.012],[-.036,x,.002],[-.03,x,-.012]],[.0017],6,8)});l.push({root:f,pad:d})}let c=o("opposable",e,.089,.055,.054,h=>{h.tube(n,[[.011,.003,-.009],[-.012,-.006,.009],[-.03,-.021,.014],[-.043,-.034,.013]],[.026,.027,.022,.019],13,15),h.bulb(n,-.043,-.034,.013,.018,.017,.018,13),h.tube(s,[[.007,-.009,.022],[-.011,-.015,.035],[-.034,-.028,.034],[-.051,-.039,.027]],[.0019],6,10)});return(h,u,f)=>{if(e.visible=f&&h>.135&&h<.951,!e.visible)return;let d=Gt(h,.58,.83);e.position.copy(u.position),e.position.x+=.69*d,e.position.y+=.109*d+.076*at(ve*d),e.position.z+=.12*d,e.rotation.copy(u.rotation),a.rotation.x=-.12*at(ve*d);for(let m=0;m<4;m++){let x=Gt(h,.505+.016*m,.74+.021*m);l[m].root.rotation.z=-.48*x+.038*(m-1),l[m].pad.rotation.z=-.96*x}c.rotation.z=.29*Gt(h,.55,.72)}}function Vd(){let i=Vs(),t=Vs(i),e=Vs(t),n=Ea("iron",.615,.613,.0033),s=Ea("wood",.715,.042,.0021),r=Ea("wool",.546,.198,57e-5),o=Rv();for(let p of[n,s,r])Iv(p,o);function a(p,y,v){return Aa("caster-",p,y,e,0,0,0,v)}a("oak",s,Ev),a("iron",n,Tv);let l=Av(e,r),c=a("stake",s,Cv),h=Aa("caster-iron","seal",n,c,0,.023,.199,p=>{p.hoop(Ke,0,0,0,.0245,.0024,0,0,23),p.hoop(Hn,0,0,6e-4,.014,.0012,0,0,18),p.tube(ei,[[-.017,-.014,.001],[-.006,-.003,.001],[.003,.002,.001],[.009,.017,.001]],[.0012,.002,.0012,3e-4],5,6);for(let y=0;y<7;y++){let v=2*ve*y/7;p.bulb(Hn,.019*at(v),.019*qt(v),.001,.0016,.0016,.0016,6)}}),u=new xe(new us(.0065),new on({color:16738590}));u.position.z=.002,u.scale.set(.63,1,.45),h.add(u);let f=new xe(new us(.0044,0),new on({color:16737310}));f.position.set(0,.108,.25),f.scale.set(.78,1.3,.77),e.add(f);let d=f.scale.clone(),m=Pv(e,n),x=Lv(e,r);function g(p,y=0,v=0,_=!0,b=0,E={},R=0){let P=1-v,w=Gt(P,0,.139)*(1-Gt(P,.139,.62)),T=1-R,F=Gt(T,.08,.43)*(1-Gt(T,.66,1)),V=at((T-.794)*36)*Gt(T,.766,.81)*(1-Gt(T,.81,1));l({...E,reload:F},w,F),t.position.set(.302+.004*w-.059*F,-.237+.011*w-.007*F-.006*V,-.644+.061*w-.032*F),t.rotation.set(.094+.112*w-.05*F-.018*V,.145-.016*w+.028*F,-.061*F),e.rotation.z=-.199*F+.018*w+.026*V,m(T);let I=P<.03,L=_&&T>=.135;if(c.visible=I||L,I)c.position.set(0,0,-.84*Gt(P,0,.03)),c.rotation.set(0,0,0);else{let H=1-Gt(T,.16,.54),Y=1-Gt(T,.46,.743),N=1-Gt(T,.32,.794);c.position.set(.77*H,.171*Y-.128*H+.012*V,.11*N+.016*H),c.rotation.set(.17*H+.058*N,-.25*H,-.16*H)}x(T,c,_);let k=Gt(T,.762,.813);f.visible=_&&k>0,f.scale.copy(d).multiplyScalar(k*(1+.39*V))}return g(0),{root:i,animate:g,stake:c}}var{sin:Fn,cos:Gs,random:ai,PI:th,min:Ql,max:gi,floor:Hd}=Math;function Gd(i,t,e,n,s){let r=new Ns(i,t);return r.position.set(e,n,s),r}var Dv=new fs({color:16433275,roughness:.46,emissive:6565901,map:ys("wood"),bumpMap:ys("wood"),bumpScale:.018}),Uv=new Zo(.048,.23,9).translate(0,.42,0),Fv=new Dn(.046,.035,.66,8),Nv=new Dn(.047,.047,.078,8).translate(0,-.216,0),Ov=new fs({color:9003328,metalness:.38,roughness:.34}),zv=new fs({color:14851932,roughness:.58,emissive:2493441,map:ys("wood"),bumpMap:ys("wood"),bumpScale:.021});function Zu(i,t){let e=new Xn;if(t){let n=t.clone();n.visible=!0,n.rotation.set(th/2,0,0),n.scale.set(1.31,1.31,1),n.position.set(0,-.136,-.023*1.31),e.add(n)}else e.add(new xe(Fv,zv),new xe(Uv,Dv),new xe(Nv,Ov));if(i){let n=new xe(new Dn(.021,.001,1.41,6),new on({color:16763523,transparent:!0,blending:Jn,depthWrite:!1,opacity:.33}));n.position.y=-.99,e.add(n)}return e}function Bv(i){let t={clock:{value:0},strength:{value:0}},e=new xe(new Le(1,1).rotateX(-th/2),new Oe({uniforms:t,transparent:!0,blending:Jn,depthWrite:!1,vertexShader:`varying vec2 p;void main(){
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
      }`}));return e.renderOrder=2,i.add(e),{mesh:e,uniforms:t}}function kv(){let i=document.createElement("canvas");i.width=i.height=96;let t=i.getContext("2d"),e=t.createRadialGradient(48,48,0,48,48,48);return e.addColorStop(0,"#fff"),e.addColorStop(.11,"#ffffff9a"),e.addColorStop(.35,"#ffffff30"),e.addColorStop(1,"#ffffff00"),t.fillStyle=e,t.fillRect(0,0,96,96),new kn(i)}function Vv(i){let t=new Xn,e=[];for(let l of[0,-1,1]){let c=Zu(!1),h=l===1?-.58:l===-1?.38:.11;c.rotation.set(.09+l*.27,l,h),c.position.set(l*.138,.211-l*l*.104,.052+l*.073),c.traverse(u=>{u.material&&u.layers.enable(2)}),t.add(c),e.push(c)}let n=new nr(new Ls({map:i,blending:Jn,transparent:!0,color:16749869,depthWrite:!1}));n.scale.set(1.27,1.31,1),n.position.y=.29,t.add(n);let s=new xe(new Le(1.86,1.86),new on({blending:Jn,map:i,color:16743704,transparent:!0,opacity:.52,depthWrite:!1,side:$e}));s.position.y=.029,s.rotation.x=-th/2,t.add(s);let r=new De;r.setAttribute("position",new le(Array.from({length:15},(l,c)=>[.13*Fn(13*c),c/15,.12*Gs(9*c)]).flat(),3));let o={value:0},a=new ir(r,new Oe({transparent:!0,blending:Jn,depthWrite:!1,uniforms:{age:o},vertexShader:`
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
    }`}));return t.add(a),{root:t,flare:n,circle:s,bundle:e,age:o}}var Ju=class{constructor(t){let e=new De,n=[],s=[[.035,-.33],[.36,-.64],[.87,-.77],[1.08,-.65],[.92,-.23],[.81,-.09],[.87,.03],[.69,.2],[.72,.34],[.52,.48],[.46,.7],[.3,.53],[.07,.28]];for(let r of[-1,1]){for(let o=0;o<s.length;o++){let[a,l]=s[o],[c,h]=s[(o+1)%s.length];n.push(0,0,0,r*a,a*.23,l,r*c,c*.23,h)}n.push(0,0,-.35,.083*r,.03,-.15,0,0,.55,0,0,-.27,.15*r,0,-.55,.07*r,0,-.19)}e.setAttribute("position",new le(n,3)),this.fx=[new Hi(.59,1),e,new us(.42,0),new us(.56)].map((r,o)=>{let a=o===0||o===2?new Zn({shininess:o===2?24:86,specular:o===2?10721656:10057081,flatShading:!0}):new on({side:$e});if(o===1){let c=this.flutter={value:0};a.onBeforeCompile=h=>{h.uniforms.flutter=c,h.vertexShader=`uniform float flutter;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float cycle=flutter*29.+float(gl_InstanceID)*13.;transformed.y+=.89*abs(position.x)*sin(cycle);transformed.x*=.68+.28*cos(cycle);`)}}let l=new qn(r,a,640);return l.frustumCulled=!1,l.count=0,t.add(l),l}),this.cursor=0,this.elements=[],this.holder=new He}add(t,e,n,s,r=null){for(let o=0;o<n;o++){let a=s===1,l=ai()*2*th,c=ai()*(a?1.6:s===3?2.2:4.6);this.elements[this.cursor++%640]={x:t.x,y:e+(a?ai()*.67:0),z:t.z,dx:c*Fn(l)+(r?r.vx*ai()*5:0),dy:a?1+ai()*2:s===3?.52+ai()*1.68:ai()*3.94,dz:c*Gs(l)+(r?r.vz*ai()*5:0),rot:l,age:0,ttl:a?1+ai()*1.35:.28+ai()*.61,size:(a?.089:s===3?.024:s===0?.028:.048)*(.32+ai()),type:s,color:new Kt(s===3?ai()>.65?12376811:6518396:s===1?591883:s===0?ai()<.78?6423305:10554376:ai()>.47?10650989:15299627)}}}draw(t,e){this.flutter.value=t;for(let s of this.fx)s.count=0;let n=this.holder;for(let s of this.elements){if((s.age+=e)>=s.ttl)continue;let r=s.type===1,o=s.age/s.ttl,a=s.size*(1-o*o);if(r||(s.dy-=10*e),s.x+=e*s.dx,s.y+=e*s.dy,s.z+=e*s.dz,s.y<0){s.age=s.ttl;continue}n.position.set(s.x+(r?.21*Fn(s.rot+t*8):0),s.y,s.z),n.rotation.set(r?.85+.52*Fn(s.rot+t*1.51):t*11+s.rot,s.rot+t*1.5,s.rot+t*(r?1.32:7)),n.scale.set(a,s.type===0?a*.69:a,r?a:s.type===0?a*2.23:a*2.74),n.updateMatrix();let l=this.fx[s.type],c=l.count++;l.setMatrixAt(c,n.matrix),l.setColorAt(c,s.color)}for(let s of this.fx)s.count&&(s.instanceMatrix.needsUpdate=!0,s.instanceColor.needsUpdate=!0)}},Hv=new z(0,1,0),Gv=new z;function Yu(){return globalThis.scheduler?.postTask?.(()=>{})??new Promise(i=>setTimeout(i,0))}var Wd=class{constructor(t){let e=this.renderer=new Rl({canvas:t,antialias:!0,powerPreference:"high-performance",alpha:!1});e.outputColorSpace=nn,e.toneMapping=kc,e.toneMappingExposure=1.12,e.shadowMap.enabled=!0,e.shadowMap.type=ha,e.autoClear=!1,this.cam=new gn(67,1,.036,75),this.handCam=new gn(62,1,.01,5),this.scene=new Zi,this.hand=new Zi}async prepare(t,e){let n=performance.now()+8;for(let h of this.assemble())performance.now()<n||(await Yu(),n=performance.now()+8);let[s]=await Promise.all([cd(),zd]),{renderer:r}=this;this.resize(e.quality);let o=innerWidth,a=innerHeight,l=devicePixelRatio,c;this.enhance&&r.extensions.has("KHR_parallel_shader_compile")&&(this.film.begin(),c=Promise.all([r.compileAsync(this.scene,this.cam),r.compileAsync(this.hand,this.handCam)]),r.setRenderTarget(null));for(let h of s)await Yu(),r.initTexture(h);await c,await Yu(),(e.quality!==this.lastQuality||innerWidth!==o||innerHeight!==a||devicePixelRatio!==l)&&this.resize(e.quality),this.warmup(t,e),this.render(t,0,e)}*assemble(){let t=this.renderer;this.chapel=yield*Ud(this.scene,t),yield,this.film=Ed(t,this.cam),this.fastTrail=new kl,this.caster=Vd(),yield;let e=Gd(16763031,1.36,-3,2,2);this.hand.add(this.caster.root,new cr(12180479,11306853,.85),e,Gd(9682926,1.8,1,1,-3)),this.flash=new Si(16759400,0,6,1.5),this.shoulder=new z(.226,-.197,-.246),this.omen=Bv(this.scene),this.crack=new Si(16732693,0,3.4,1.95),this.scene.add(this.flash,this.crack),this.handLight=yd(this.hand,this.scene),this.remains=new Zl(this.scene),yield,this.ruptures=new Hl(this.scene),this.vault=new Xl(this.scene,this.chapel.maps),this.burst=new Ju(this.scene),this.halo=kv(),this.pools={monk:[],warden:[],crawler:[],drop:[],pin:[],shot:[]},yield;for(let n of["monk","warden","crawler"])this.newActor(n),yield;this.lastQuality="",this.scale=1,this.total=0,this.frames=0,this.reset()}reset(){if(this.chapel.reset?.(),this.omen.mesh.visible=!1,this.crack.intensity=0,this.tollTime=8,this.impactFlash=0,this.arms=new zl,this.prevYaw=this.prevPitch=null,this.vision={blur:0,fear:0,x:0,y:0,turnX:0,turnY:0,vx:0,vy:0},this.lastLook=null,this.renderer.domElement.style.filter="",this.remains.reset(),this.ruptures.reset(),this.vault.reset(),this.quake=0,this.quakeAge=10,this.burst.elements=[],this.burst.cursor=0,this.reload=0,this.kick=0,this.shake=0,this.sway=0,this.dashFov=0,this.assigned)for(let t of this.assigned.values())t.root.visible=!1;this.assigned=new Map,this.alarm=0,this.flashTime=0,this.age=0}warmup(t,e){let n=["monk","crawler","warden","monk"].map((r,o)=>({type:r,phase:o,x:(o-1.5)*1.8,z:3,dir:0,spawn:1,motion:0,hurt:0,attack:0,dead:0,height:2,ghost:!1,pins:o===0?[{local:new z(0,1.5,.91),heading:new z(0,0,-1),mask:!0,time:0}]:null})),s={x:0,z:5};for(let r=0;r<4;r++)this.burst.add(s,.8,1,r);this.remains.stain(s),this.ruptures.smash(s.x,s.z),this.ruptures.draw(.34,.34),this.render({p:t.p,collapse:{...s,age:1.39},t:0,phase:"quiet",tension:0,enemies:n,shots:[{...s,y:1.5,vx:0,vy:0,vz:-1,ox:1,oz:0,dist:5}],drops:[{...s,age:.5,count:3}]},.01,e),this.reset()}newActor(t){let e=t==="drop"?Vv(this.halo):t==="shot"?{root:Zu(!0,this.caster.stake)}:t==="pin"?{root:Zu(!1,this.caster.stake)}:kd(t);return e.height&&e.root.traverse(n=>{n.material&&!n.material.transparent&&n.layers.enable(2)}),this.scene.add(e.root),e.root.visible=!1,this.pools[t].push(e),e}resize(t=this.lastQuality||"auto"){let e=innerWidth/innerHeight;this.cam.aspect=e,this.handCam.aspect=e,this.handCam.fov=Ee(62+(1.33-e)*27,62,85),this.handCam.updateProjectionMatrix(),t!==this.lastQuality&&(this.scale=1,this.total=0,this.frames=0);let s=Ql(devicePixelRatio,Math.sqrt((t==="low"?93e4:t==="high"?365e4:2048e3)/(innerWidth*innerHeight)))*this.scale;if(this.renderer.setSize(Hd(innerWidth*s),Hd(innerHeight*s),!1),this.enhance=t!=="low"&&this.scale>.68&&!!this.film,this.enhance){this.film.resize();let r=this.handCam.projectionMatrix;r.elements[10]=.35*r.elements[10]+.65,r.elements[14]*=.35,this.handCam.projectionMatrixInverse.copy(r).invert()}this.chapel.reflections=t!=="low"&&this.scale>.62,this.lastQuality=t}adaptive(t){if(!(this.lastQuality!=="auto"||this.age<1||t>.8)&&(this.total+=t,this.frames++,this.total>2.2)){let e=this.frames/this.total;this.fastWindows=e>58?(this.fastWindows||0)+1:0;let n=Ee(this.scale*(e<44?.86:this.fastWindows>=3?1.1:1),.57,1);n!==this.scale&&(this.fastWindows=0),this.scale!==n&&(this.scale=n,this.resize()),this.total=0,this.frames=0}}event(t,e,n){if(t==="spawn"||t==="crash"){let{x:s,z:r}=e,o=Math.hypot(s-n.x,r-n.z);if(this.remains.soil(s,r),t==="crash")this.vault.strike(e),this.ruptures.smash(s,r),this.chapel.ripple(s,r),this.burst.add(e,.07,48,3),this.quake=Ee(3.8/(o||1),.06,1.1),this.quakeAge=0;else{this.ruptures.open(e);let a=Ee(3.25/(o||1),.035,.72)*(e.ambush?.16:e.lead?.81:.55);a>this.quake*Math.exp(-7.6*gi(0,this.quakeAge))&&(this.quake=a,this.quakeAge=e.lead&&!e.interrupted?-.24:-.085)}}if(["ripple","step","spawn","shed","water","mask"].includes(t)&&this.chapel.ripple(e.x,e.z),t==="scuff"){let s=.17*n.badLeg,r=n.x+Gs(n.yaw)*s,o=n.z-Fn(n.yaw)*s;this.chapel.ripple(r,o),this.burst.add({x:r,z:o},.026,5,3)}if(t==="ripple"&&this.burst.add(e,.04,e.attack?13:5,3),(t==="spawn"||t==="shed")&&this.burst.add(e,.1,21,3),t==="mask"&&this.burst.add(e,.05,18,3),t==="fight"&&(this.tollTime=0,this.chapel.toll(),this.shake=.36),t==="refill"&&(this.reload=1),t==="shoot"&&(this.reload=0,this.kick=1,this.shake=.18,this.flashTime=.095),t==="hurt"&&(this.shake=1,this.remains.hurt(n.side,n.force)),t==="impact"){let{target:s,at:r}=e;this.remains.hit(s,r,e.crit),this.burst.add(r,r.y,s.dead?e.crit?78:64:38,0,r),e.crit&&this.burst.add(r,r.y,15,2),this.impactFlash=e.crit?.16:.082,this.shake=gi(this.shake,e.crit?.24:.14),this.crack.position.set(r.x-r.vx*.38,r.y,r.z-r.vz*.38),s.dead&&(this.burst.add(s,s.height*.34,24,1),this.remains.stain(s)),s.pins??=[],s.pins.push(gd(s,r,e.crit,this.age))}t==="miss"&&(this.burst.add(e,e.y,7,2),e.y<.15&&this.chapel.ripple(e.x,e.z)),t==="shed"&&(this.burst.add(e,.1,16,1),this.burst.add(e,.1,4,2))}focus(t,e,n,s){let r=this.vision,o=this.cam.rotation.y,a=this.cam.rotation.x,l=this.lastLook??{yaw:o,pitch:a},c=1/gi(1/220,n),h=1-Math.exp(-n*27);r.x+=(Ee((l.yaw-o)*c*.52,-1,1)-r.x)*h,r.y+=(Ee((a-l.pitch)*c*.55+.13*e.shock,-1,1)-r.y)*h,this.lastLook={yaw:o,pitch:a};let u=Ee(Math.hypot(r.x,r.y),0,1),f=Ee(e.blur+u*(.135+.066*t.run)+.25*Ee(this.dashFov/5.4,0,1)+.135*this.quake*Math.exp(-gi(0,this.quakeAge)*6)*+(this.quakeAge>=0),0,1);r.blur=s.blur===!1?0:f,r.fear=Ee(t.fear+.26*e.blink,0,1);let d=this.renderer.domElement,m=this.enhance?0:Math.round(Math.pow(r.blur,1.5)*Ql(3,innerHeight*.0049)*8)/8,x=m>0?"blur("+m+"px)":"";d.style.filter!==x&&(d.style.filter=x)}render(t,e,n){let s=t.p,r=t.t;this.age+=e,this.tollTime+=e,this.impactFlash=gi(0,this.impactFlash-e),this.crack.intensity=174*this.impactFlash**1.68,Sd(this.vision,((this.prevYaw??s.yaw)-s.yaw)*Gs(.62*s.pitch),s.pitch-(this.prevPitch??s.pitch),e,n.blur!==!1),this.prevYaw=s.yaw,this.prevPitch=s.pitch,this.kick=gi(0,this.kick-e/Ru),this.reload=gi(0,this.reload-e/Ru),this.shake=gi(0,this.shake-e*3.3),this.flashTime=gi(0,this.flashTime-e),this.alarm+=((t.phase==="fight"?1:0)-this.alarm)*Ql(1,e*3.55);let o=n.shaking?this.shake:0;this.quakeAge+=e;let a=gi(0,this.quakeAge),l=n.shaking?this.quake*Math.exp(-7.6*a)*(Fn(a*45)+.39*Fn(a*71)):0,c=Cu(s,ud(s)),h=n.shaking?s.run*(1-.55*s.limp):0;this.cam.position.set(s.x+Gs(s.yaw)*c.lean,1.67+s.y+c.drop+.087*l+(n.shaking?.005*Fn(r*2):0),s.z-Fn(s.yaw)*c.lean);let u=1-this.kick,f=n.shaking?this.kick**4*(1-Math.exp(-u*31)):0,d=n.shaking?Math.exp(-this.tollTime*4)*Fn(20*this.tollTime):0;this.sway+=(o-this.sway)*(1-Math.exp(-e*24));let m=n.shaking?this.sway:0;this.cam.rotation.set(Ee(s.pitch+c.pitch,-1.54,1.54)+.041*l+.012*m*Fn(36*r)+.023*f+.008*d,s.yaw+c.yaw-.023*l+.009*m*Fn(29*r+.25),c.roll+.033*l+.011*m*Gs(24*r)-.006*f+.003*d,"YXZ"),this.dashFov+=((s.dash>0?5.4:0)-this.dashFov)*(1-Math.exp(-e*(s.dash>0?21:10))),this.cam.fov=64+this.dashFov+4.25*h+3.5*c.jerk-(n.shaking?1.95*c.blink:0)+Ee((1.25-this.cam.aspect)*24,0,16),this.focus(s,c,e,n),this.cam.updateProjectionMatrix(),this.chapel.update(r,e,this.alarm);let x=this.pools,g={drop:0,pin:0,shot:0};for(let[_,b]of this.assigned)t.enemies.includes(_)||(b.root.visible=!1,this.assigned.delete(_));let p=_=>{let b=x[_][g[_]++]||this.newActor(_);return b.root.visible=!0,b};this.omen.mesh.visible=!1;for(let _ of t.enemies){if(!_.ghost&&_.spawn<=0)continue;let b=this.assigned.get(_);if(b||(b=x[_.type].find(E=>!E.root.visible)||this.newActor(_.type),this.assigned.set(_,b),b.root.visible=!0),b.ghost!==_.ghost&&(b.ghost=_.ghost,b.root.traverse(E=>{E.material&&(_.ghost?E.layers.disable(0):E.layers.enable(0))})),b.root.position.set(_.x,_.ghost?0:-ya(_),_.z),_.lead&&r>2.14&&!_.dead&&t.phase==="quiet"){let{mesh:E,uniforms:R}=this.omen,P=_.x+Fn(_.dir)*.6,w=_.z+Gs(_.dir)*.6,T=(s.y+1.67)/(s.y+1.67+gi(.13,_.ghost?1.32:fd(_).y)),F=Ee((r-2.14)*2.9,0,1);E.position.set(s.x+(P-s.x)*T,.008,s.z+(w-s.z)*T),E.rotation.y=Math.atan2(P-s.x,w-s.z),E.scale.set(.72,1,1.67),E.visible=!0,R.clock.value=r,R.strength.value=F*(_.ghost?Ee((3.55-r)*3.7,0,1)*.84:.27*_.spawn)}b.root.rotation.y=_.dir,b.animate(r+_.phase,_.motion,_.attack,_.hurt,Ql(1,_.dead/2.18),_),xd(b,_,this.age,p)}for(let _ of t.drops){let b=p("drop");b.root.position.set(_.x,0,_.z),b.root.rotation.y=.135*Fn(r*2+_.age),b.age.value=_.age;for(let E=0;E<b.bundle.length;E++)b.bundle[E].visible=E<_.count;b.flare.material.opacity=.45+.1*Fn(4*r),b.circle.scale.setScalar(1+.1*Fn(4*r)),b.root.scale.setScalar(Ee(.06+_.age*5,.06,1)*Ee((35-_.age)*3,0,1))}for(let _ of t.shots){if(this.kick>.97&&_.dist<1.6)continue;let b=p("shot").root,E=.158*gi(0,1-_.dist/6);b.position.set(_.x+_.ox*E,_.y-E,_.z+_.oz*E),b.quaternion.setFromUnitVectors(Hv,Gv.set(_.vx,_.vy,_.vz))}for(let _ in g)for(let b=g[_];b<x[_].length;b++)x[_][b].root.visible=!1;this.vault.draw(t.collapse,r,e),this.ruptures.draw(r,e),this.remains.draw(e),this.burst.draw(r,e),this.flash.position.set(s.x-Fn(s.yaw)*1.1,s.y+1.45,s.z-Gs(s.yaw)*1.1),this.flash.intensity=1220*this.flashTime**2,this.handLight(s,r,e,this.alarm,this.flashTime,this.impactFlash);let y=this.arms.update(t,e,c,this.kick,this.alarm,n.shaking);this.caster.animate(r,s.groundedSpeed,this.kick,s.ammo>0,s.pace,y.gesture,this.reload);let v=this.caster.root;v.rotation.set(y.pitch,y.yaw,y.roll,"YXZ"),v.position.copy(this.shoulder).applyQuaternion(v.quaternion).negate().add(this.shoulder),v.position.x+=y.x-gi(0,1.37-this.cam.aspect)*.095,v.position.y+=y.y-.017*l,v.position.z+=y.z,this.enhance&&this.film.begin(),this.renderer.clear(),this.renderer.render(this.scene,this.cam),this.enhance||(this.fastTrail.draw(this.renderer,this.vision),this.renderer.clearDepth()),this.renderer.render(this.hand,this.handCam),this.enhance&&this.film.draw(r,this.alarm,this.tollTime,t.phase==="quiet"?t.tension:0,this.vision)}};export{Wd as Engine};
