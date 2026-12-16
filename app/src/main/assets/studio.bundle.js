(()=>{var ls={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},cs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Nf=0,Mh=1,Of=2;var Us=1,Bf=2,Mr=3,$n=0,nn=1,Dt=2,xi=0,Rs=1,Sh=2,Ah=3,Th=4,zf=5;var es=100,Vf=101,Gf=102,Hf=103,Wf=104,Xf=200,qf=201,Yf=202,Zf=203,_a=204,wa=205,jf=206,$f=207,Jf=208,Kf=209,Qf=210,ed=211,td=212,nd=213,id=214,Ma=0,Sa=1,Aa=2,Ps=3,Ta=4,Ea=5,Ca=6,Ra=7,ll=0,sd=1,rd=2,ti=0,Eh=1,Ch=2,Rh=3,Mo=4,Ph=5,Ih=6,Lh=7,hh="attached",od="detached",Dh=300,hs=301,ks=302,cl=303,hl=304,So=306,Jn=1e3,Bn=1001,Pa=1002,Kt=1003,ad=1004;var Ao=1005;var Ct=1006,ul=1007;var Dn=1008;var bn=1009,Uh=1010,kh=1011,Sr=1012,fl=1013,ni=1014,Qt=1015,_n=1016,dl=1017,pl=1018,Ar=1020,Fh=35902,Nh=35899,Oh=1021,Bh=1022,pn=1023,di=1026,us=1027,ml=1028,gl=1029,fs=1030,vl=1031;var xl=1033,To=33776,Eo=33777,Co=33778,Ro=33779,yl=35840,bl=35841,_l=35842,wl=35843,Ml=36196,Sl=37492,Al=37496,Tl=37488,El=37489,Po=37490,Cl=37491,Rl=37808,Pl=37809,Il=37810,Ll=37811,Dl=37812,Ul=37813,kl=37814,Fl=37815,Nl=37816,Ol=37817,Bl=37818,zl=37819,Vl=37820,Gl=37821,Hl=36492,Wl=36494,Xl=36495,ql=36283,Yl=36284,Io=36285,Zl=36286;var Qr=2300,Ia=2301,ba=2302,uh=2303,fh=2400,dh=2401,ph=2402;var ld=3200;var Lo=0,cd=1,Fi="",en="srgb",Is="srgb-linear",eo="linear",_t="srgb";var Es=7680;var mh=519,hd=512,ud=513,fd=514,jl=515,dd=516,pd=517,$l=518,md=519,gh=35044,Jl=35048;var zh="300 es",jn=2e3,lr=2001;function Pm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Im(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gd(){let i=cr("canvas");return i.style.display="block",i}var Ku={},hr=null;function Vh(...i){let e="THREE."+i.shift();hr?hr("log",e,...i):console.log(e,...i)}function vd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=vd(i);let e="THREE."+i.shift();if(hr)hr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ye(...i){i=vd(i);let e="THREE."+i.shift();if(hr)hr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Cs(...i){let e=i.join(" ");e in Ku||(Ku[e]=!0,ke(...i))}function xd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var yd={[Ma]:Sa,[Aa]:Ca,[Ta]:Ra,[Ps]:Ea,[Sa]:Ma,[Ca]:Aa,[Ra]:Ta,[Ea]:Ps},Kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qu=1234567,jr=Math.PI/180,ur=180/Math.PI;function Fs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function Gh(i,e){return(i%e+e)%e}function Lm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Dm(i,e,t){return i!==e?(t-i)/(e-i):0}function $r(i,e,t){return(1-t)*i+t*e}function Um(i,e,t,n){return $r(i,e,1-Math.exp(-t*n))}function km(i,e=1){return e-Math.abs(Gh(i,e*2)-e)}function Fm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Nm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Om(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Bm(i,e){return i+Math.random()*(e-i)}function zm(i){return i*(.5-Math.random())}function Vm(i){i!==void 0&&(Qu=i);let e=Qu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gm(i){return i*jr}function Hm(i){return i*ur}function Wm(i){return(i&i-1)===0&&i!==0}function Xm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ym(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*f,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function rr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function hn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var pe={DEG2RAD:jr,RAD2DEG:ur,generateUUID:Fs,clamp:tt,euclideanModulo:Gh,mapLinear:Lm,inverseLerp:Dm,lerp:$r,damp:Um,pingpong:km,smoothstep:Fm,smootherstep:Nm,randInt:Om,randFloat:Bm,randFloatSpread:zm,seededRandom:Vm,degToRad:Gm,radToDeg:Hm,isPowerOfTwo:Wm,ceilPowerOfTwo:Xm,floorPowerOfTwo:qm,setQuaternionFromProperEuler:Ym,normalize:hn,denormalize:rr},ve=class i{static{i.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ct=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(f!==x||c!==u||l!==d||h!==g){let m=c*u+l*d+h*g+f*x;m<0&&(u=-u,d=-d,g=-g,x=-x,m=-m);let p=1-a;if(m<.9995){let _=Math.acos(m),w=Math.sin(_);p=Math.sin(p*_)/w,a=Math.sin(a*_)/w,c=c*p+u*a,l=l*p+d*a,h=h*p+g*a,f=f*p+x*a}else{c=c*p+u*a,l=l*p+d*a,h=h*p+g*a,f=f*p+x*a;let _=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=_,l*=_,h*=_,f*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*f+c*d-l*u,e[t+1]=c*g+h*u+l*f-a*d,e[t+2]=l*g+h*d+a*u-c*f,e[t+3]=h*g-a*f-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"YZX":this._x=u*h*f+l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f-u*d*g;break;case"XZY":this._x=u*h*f-l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f+u*d*g;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{static{i.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ef.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ef.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fc.copy(this).projectOnVector(e),this.sub(Fc)}reflect(e){return this.sub(Fc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fc=new F,ef=new ct,Xe=class i{static{i.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],_=s[1],w=s[4],b=s[7],A=s[2],y=s[5],E=s[8];return r[0]=o*x+a*_+c*A,r[3]=o*m+a*w+c*y,r[6]=o*p+a*b+c*E,r[1]=l*x+h*_+f*A,r[4]=l*m+h*w+f*y,r[7]=l*p+h*b+f*E,r[2]=u*x+d*_+g*A,r[5]=u*m+d*w+g*y,r[8]=u*p+d*b+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,u=a*c-h*r,d=l*r-o*c,g=t*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=u*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Cs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nc.makeScale(e,t)),this}rotate(e){return Cs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nc.makeRotation(-e)),this}translate(e,t){return Cs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nc=new Xe,tf=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nf=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zm(){let i={enabled:!0,workingColorSpace:Is,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_t&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Cs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Cs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Is]:{primaries:e,whitePoint:n,transfer:eo,toXYZ:tf,fromXYZ:nf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:tf,fromXYZ:nf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var ut=Zm();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xs,La=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xs===void 0&&(Xs=cr("canvas")),Xs.width=e.width,Xs.height=e.height;let s=Xs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Xs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Li(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Li(t[n]/255)*255):t[n]=Li(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jm=0,fr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Fs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oc(s[o].image)):r.push(Oc(s[o]))}else r=Oc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?La.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var $m=0,Bc=new F,un=class i extends Kn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Bn,s=Bn,r=Ct,o=Dn,a=pn,c=bn,l=i.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Fs(),this.name="",this.source=new fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Bc).x}get height(){return this.source.getSize(Bc).y}get depth(){return this.source.getSize(Bc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jn:e.x=e.x-Math.floor(e.x);break;case Bn:e.x=e.x<0?0:1;break;case Pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jn:e.y=e.y-Math.floor(e.y);break;case Bn:e.y=e.y<0?0:1;break;case Pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Dh;un.DEFAULT_ANISOTROPY=1;var ot=class i{static{i.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,b=(d+1)/2,A=(p+1)/2,y=(h+u)/4,E=(f+x)/4,v=(g+m)/4;return w>b&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=y/n,r=E/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=y/s,r=v/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=E/r,s=v/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-x)/_,this.z=(u-h)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Da=class extends Kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new un(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends Da{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},to=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ua=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ve=class i{static{i.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,h,f,u,d,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,f,u,d,g,x,m)}set(e,t,n,s,r,o,a,c,l,h,f,u,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/qs.setFromMatrixColumn(e,0).length(),r=1/qs.setFromMatrixColumn(e,1).length(),o=1/qs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,g=a*h,x=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=d+g*l,t[5]=u-x*l,t[9]=-a*c,t[2]=x-u*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,d=c*f,g=l*h,x=l*f;t[0]=u+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,d=c*f,g=l*h,x=l*f;t[0]=u-x*a,t[4]=-o*f,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,d=o*f,g=a*h,x=a*f;t[0]=c*h,t[4]=g*l-d,t[8]=u*l+x,t[1]=c*f,t[5]=x*l+u,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-u*f,t[8]=g*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*f+g,t[10]=u-x*f}else if(e.order==="XZY"){let u=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+x,t[5]=o*h,t[9]=d*f-g,t[2]=g*f-d,t[6]=a*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jm,e,Km)}lookAt(e,t,n){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Zi.crossVectors(n,En),Zi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Zi.crossVectors(n,En)),Zi.normalize(),$o.crossVectors(En,Zi),s[0]=Zi.x,s[4]=$o.x,s[8]=En.x,s[1]=Zi.y,s[5]=$o.y,s[9]=En.y,s[2]=Zi.z,s[6]=$o.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],_=n[3],w=n[7],b=n[11],A=n[15],y=s[0],E=s[4],v=s[8],M=s[12],P=s[1],C=s[5],S=s[9],R=s[13],I=s[2],D=s[6],L=s[10],k=s[14],O=s[3],B=s[7],V=s[11],X=s[15];return r[0]=o*y+a*P+c*I+l*O,r[4]=o*E+a*C+c*D+l*B,r[8]=o*v+a*S+c*L+l*V,r[12]=o*M+a*R+c*k+l*X,r[1]=h*y+f*P+u*I+d*O,r[5]=h*E+f*C+u*D+d*B,r[9]=h*v+f*S+u*L+d*V,r[13]=h*M+f*R+u*k+d*X,r[2]=g*y+x*P+m*I+p*O,r[6]=g*E+x*C+m*D+p*B,r[10]=g*v+x*S+m*L+p*V,r[14]=g*M+x*R+m*k+p*X,r[3]=_*y+w*P+b*I+A*O,r[7]=_*E+w*C+b*D+A*B,r[11]=_*v+w*S+b*L+A*V,r[15]=_*M+w*R+b*k+A*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15],_=c*d-l*u,w=a*d-l*f,b=a*u-c*f,A=o*d-l*h,y=o*u-c*h,E=o*f-a*h;return t*(x*_-m*w+p*b)-n*(g*_-m*A+p*y)+s*(g*w-x*A+p*E)-r*(g*b-x*y+m*E)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],_=t*a-n*o,w=t*c-s*o,b=t*l-r*o,A=n*c-s*a,y=n*l-r*a,E=s*l-r*c,v=h*x-f*g,M=h*m-u*g,P=h*p-d*g,C=f*m-u*x,S=f*p-d*x,R=u*p-d*m,I=_*R-w*S+b*C+A*P-y*M+E*v;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/I;return e[0]=(a*R-c*S+l*C)*D,e[1]=(s*S-n*R-r*C)*D,e[2]=(x*E-m*y+p*A)*D,e[3]=(u*y-f*E-d*A)*D,e[4]=(c*P-o*R-l*M)*D,e[5]=(t*R-s*P+r*M)*D,e[6]=(m*b-g*E-p*w)*D,e[7]=(h*E-u*b+d*w)*D,e[8]=(o*S-a*P+l*v)*D,e[9]=(n*P-t*S-r*v)*D,e[10]=(g*y-x*b+p*_)*D,e[11]=(f*b-h*y-d*_)*D,e[12]=(a*M-o*C-c*v)*D,e[13]=(t*C-n*M+s*v)*D,e[14]=(x*w-g*A-m*_)*D,e[15]=(h*A-f*w+u*_)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,f=a+a,u=r*l,d=r*h,g=r*f,x=o*h,m=o*f,p=a*f,_=c*l,w=c*h,b=c*f,A=n.x,y=n.y,E=n.z;return s[0]=(1-(x+p))*A,s[1]=(d+b)*A,s[2]=(g-w)*A,s[3]=0,s[4]=(d-b)*y,s[5]=(1-(u+p))*y,s[6]=(m+_)*y,s[7]=0,s[8]=(g+w)*E,s[9]=(m-_)*E,s[10]=(1-(u+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=qs.set(s[0],s[1],s[2]).length(),a=qs.set(s[4],s[5],s[6]).length(),c=qs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),qn.copy(this);let l=1/o,h=1/a,f=1/c;return qn.elements[0]*=l,qn.elements[1]*=l,qn.elements[2]*=l,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=f,qn.elements[9]*=f,qn.elements[10]*=f,t.setFromRotationMatrix(qn),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=jn,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===jn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===lr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=jn,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===jn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===lr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},qs=new F,qn=new Ve,Jm=new F(0,0,0),Km=new F(1,1,1),Zi=new F,$o=new F,En=new F,sf=new Ve,rf=new ct,zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-tt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return sf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rf.setFromEuler(this),this.setFromQuaternion(rf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qm=0,of=new F,Ys=new ct,Ai=new Ve,Jo=new F,Vr=new F,e0=new F,t0=new ct,af=new F(1,0,0),lf=new F(0,1,0),cf=new F(0,0,1),hf={type:"added"},n0={type:"removed"},Zs={type:"childadded",child:null},zc={type:"childremoved",child:null},Wt=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new zn,n=new ct,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Xe}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(af,e)}rotateY(e){return this.rotateOnAxis(lf,e)}rotateZ(e){return this.rotateOnAxis(cf,e)}translateOnAxis(e,t){return of.copy(e).applyQuaternion(this.quaternion),this.position.add(of.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(af,e)}translateY(e){return this.translateOnAxis(lf,e)}translateZ(e){return this.translateOnAxis(cf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Jo.copy(e):Jo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(Vr,Jo,this.up):Ai.lookAt(Jo,Vr,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(Ai),this.quaternion.premultiply(Ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hf),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(n0),zc.child=e,this.dispatchEvent(zc),zc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hf),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,e,e0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,t0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Wt.DEFAULT_UP=new F(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},i0={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&u>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(i0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},Ko={h:0,s:0,l:0};function Vc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=Gh(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Vc(o,r,e+1/3),this.g=Vc(o,r,e),this.b=Vc(o,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=en){function n(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let n=bd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return ut.workingToColorSpace(an.copy(this),e),Math.round(tt(an.r*255,0,255))*65536+Math.round(tt(an.g*255,0,255))*256+Math.round(tt(an.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(an.copy(this),t);let n=an.r,s=an.g,r=an.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=en){ut.workingToColorSpace(an.copy(this),e);let t=an.r,n=an.g,s=an.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(Ko);let n=$r(ji.h,Ko.h,t),s=$r(ji.s,Ko.s,t),r=$r(ji.l,Ko.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new He;He.NAMES=bd;var Ls=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yn=new F,Ti=new F,Gc=new F,Ei=new F,js=new F,$s=new F,uf=new F,Hc=new F,Wc=new F,Xc=new F,qc=new ot,Yc=new ot,Zc=new ot,fi=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Yn.subVectors(e,t),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Yn.subVectors(s,t),Ti.subVectors(n,t),Gc.subVectors(e,t);let o=Yn.dot(Yn),a=Yn.dot(Ti),c=Yn.dot(Gc),l=Ti.dot(Ti),h=Ti.dot(Gc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ei.x),c.addScaledVector(o,Ei.y),c.addScaledVector(a,Ei.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return qc.setScalar(0),Yc.setScalar(0),Zc.setScalar(0),qc.fromBufferAttribute(e,t),Yc.fromBufferAttribute(e,n),Zc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(qc,r.x),o.addScaledVector(Yc,r.y),o.addScaledVector(Zc,r.z),o}static isFrontFacing(e,t,n,s){return Yn.subVectors(n,t),Ti.subVectors(e,t),Yn.cross(Ti).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Yn.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;js.subVectors(s,n),$s.subVectors(r,n),Hc.subVectors(e,n);let c=js.dot(Hc),l=$s.dot(Hc);if(c<=0&&l<=0)return t.copy(n);Wc.subVectors(e,s);let h=js.dot(Wc),f=$s.dot(Wc);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(js,o);Xc.subVectors(e,r);let d=js.dot(Xc),g=$s.dot(Xc);if(g>=0&&d<=g)return t.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector($s,a);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return uf.subVectors(r,s),a=(f-h)/(f-h+(d-g)),t.copy(s).addScaledVector(uf,a);let p=1/(m+x+u);return o=x*p,a=u*p,t.copy(n).addScaledVector(js,o).addScaledVector($s,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bt=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qo.copy(n.boundingBox)),Qo.applyMatrix4(e.matrixWorld),this.union(Qo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gr),ea.subVectors(this.max,Gr),Js.subVectors(e.a,Gr),Ks.subVectors(e.b,Gr),Qs.subVectors(e.c,Gr),$i.subVectors(Ks,Js),Ji.subVectors(Qs,Ks),Ms.subVectors(Js,Qs);let t=[0,-$i.z,$i.y,0,-Ji.z,Ji.y,0,-Ms.z,Ms.y,$i.z,0,-$i.x,Ji.z,0,-Ji.x,Ms.z,0,-Ms.x,-$i.y,$i.x,0,-Ji.y,Ji.x,0,-Ms.y,Ms.x,0];return!jc(t,Js,Ks,Qs,ea)||(t=[1,0,0,0,1,0,0,0,1],!jc(t,Js,Ks,Qs,ea))?!1:(ta.crossVectors($i,Ji),t=[ta.x,ta.y,ta.z],jc(t,Js,Ks,Qs,ea))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ci=[new F,new F,new F,new F,new F,new F,new F,new F],Zn=new F,Qo=new Bt,Js=new F,Ks=new F,Qs=new F,$i=new F,Ji=new F,Ms=new F,Gr=new F,ea=new F,ta=new F,Ss=new F;function jc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ss.fromArray(i,r);let a=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),c=e.dot(Ss),l=t.dot(Ss),h=n.dot(Ss);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ii=s0();function s0(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function r0(i){Math.abs(i)>65504&&ke("DataUtils.toHalfFloat(): Value out of range."),i=tt(i,-65504,65504),Ii.floatView[0]=i;let e=Ii.uint32View[0],t=e>>23&511;return Ii.baseTable[t]+((e&8388607)>>Ii.shiftTable[t])}function o0(i){let e=i>>10;return Ii.uint32View[0]=Ii.mantissaTable[Ii.offsetTable[e]+(i&1023)]+Ii.exponentTable[e],Ii.floatView[0]}var ts=class{static toHalfFloat(e){return r0(e)}static fromHalfFloat(e){return o0(e)}},Ht=new F,na=new ve,a0=0,ft=class extends Kn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:a0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gh,this.updateRanges=[],this.gpuType=Qt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)na.fromBufferAttribute(this,t),na.applyMatrix3(e),this.setXY(t,na.x,na.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=rr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=hn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=rr(t,this.array)),t}setX(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=rr(t,this.array)),t}setY(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=rr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=rr(t,this.array)),t}setW(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),n=hn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),n=hn(n,this.array),s=hn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),n=hn(n,this.array),s=hn(s,this.array),r=hn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gh&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var Qn=class extends ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var no=class extends ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},l0=new Bt,Hr=new F,$c=new F,fn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):l0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hr.subVectors(e,this.center);let t=Hr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($c.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hr.copy(e.center).add($c)),this.expandByPoint(Hr.copy(e.center).sub($c))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},c0=0,On=new Ve,Jc=new Wt,er=new F,Cn=new Bt,Wr=new Bt,Jt=new F,yt=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pm(e)?no:Qn)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return Jc.lookAt(e),Jc.updateMatrix(),this.applyMatrix4(Jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Wr.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(Cn.min,Wr.min),Cn.expandByPoint(Jt),Jt.addVectors(Cn.max,Wr.max),Cn.expandByPoint(Jt)):(Cn.expandByPoint(Wr.min),Cn.expandByPoint(Wr.max))}Cn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Jt.fromBufferAttribute(a,l),c&&(er.fromBufferAttribute(e,l),Jt.add(er)),s=Math.max(s,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ft(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[];for(let v=0;v<n.count;v++)a[v]=new F,c[v]=new F;let l=new F,h=new F,f=new F,u=new ve,d=new ve,g=new ve,x=new F,m=new F;function p(v,M,P){l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,M),f.fromBufferAttribute(n,P),u.fromBufferAttribute(r,v),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,P),h.sub(l),f.sub(l),d.sub(u),g.sub(u);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(C),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),a[v].add(x),a[M].add(x),a[P].add(x),c[v].add(m),c[M].add(m),c[P].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let v=0,M=_.length;v<M;++v){let P=_[v],C=P.start,S=P.count;for(let R=C,I=C+S;R<I;R+=3)p(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let w=new F,b=new F,A=new F,y=new F;function E(v){A.fromBufferAttribute(s,v),y.copy(A);let M=a[v];w.copy(M),w.sub(A.multiplyScalar(A.dot(M))).normalize(),b.crossVectors(y,M);let C=b.dot(c[v])<0?-1:1;o.setXYZW(v,w.x,w.y,w.z,C)}for(let v=0,M=_.length;v<M;++v){let P=_[v],C=P.start,S=P.count;for(let R=C,I=C+S;R<I;R+=3)E(e.getX(R+0)),E(e.getX(R+1)),E(e.getX(R+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,h=new F,f=new F;if(e)for(let u=0,d=e.count;u<d;u+=3){let g=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)u[g++]=l[d++]}return new ft(u,h,f)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=e(u,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var h0=0,pi=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=Rs,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_a,this.blendDst=wa,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_a&&(n.blendSrc=this.blendSrc),this.blendDst!==wa&&(n.blendDst=this.blendDst),this.blendEquation!==es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ri=new F,Kc=new F,ia=new F,Ki=new F,Qc=new F,sa=new F,eh=new F,Di=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Kc.copy(e).add(t).multiplyScalar(.5),ia.copy(t).sub(e).normalize(),Ki.copy(this.origin).sub(Kc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ia),a=Ki.dot(this.direction),c=-Ki.dot(ia),l=Ki.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*c-a,u=o*a-c,g=r*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Kc).addScaledVector(ia,u),d}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);let n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,n,s,r){Qc.subVectors(t,e),sa.subVectors(n,e),eh.crossVectors(Qc,sa);let o=this.direction.dot(eh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ki.subVectors(this.origin,e);let c=a*this.direction.dot(sa.crossVectors(Ki,sa));if(c<0)return null;let l=a*this.direction.dot(Qc.cross(Ki));if(l<0||c+l>o)return null;let h=-a*Ki.dot(eh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ui=class extends pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ff=new Ve,As=new Di,ra=new fn,df=new F,oa=new F,aa=new F,la=new F,th=new F,ca=new F,pf=new F,ha=new F,dt=class extends Wt{constructor(e=new yt,t=new Ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ca.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(th.fromBufferAttribute(f,e),o?ca.addScaledVector(th,h):ca.addScaledVector(th.sub(t),h))}t.add(ca)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(r),As.copy(e.ray).recast(e.near),!(ra.containsPoint(As.origin)===!1&&(As.intersectSphere(ra,df)===null||As.origin.distanceToSquared(df)>(e.far-e.near)**2))&&(ff.copy(r).invert(),As.copy(e.ray).applyMatrix4(ff),!(n.boundingBox!==null&&As.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,As)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),w=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let b=_,A=w;b<A;b+=3){let y=a.getX(b),E=a.getX(b+1),v=a.getX(b+2);s=ua(this,p,e,n,l,h,f,y,E,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let _=a.getX(m),w=a.getX(m+1),b=a.getX(m+2);s=ua(this,o,e,n,l,h,f,_,w,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),w=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let b=_,A=w;b<A;b+=3){let y=b,E=b+1,v=b+2;s=ua(this,p,e,n,l,h,f,y,E,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let _=m,w=m+1,b=m+2;s=ua(this,o,e,n,l,h,f,_,w,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function u0(i,e,t,n,s,r,o,a){let c;if(e.side===nn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===$n,a),c===null)return null;ha.copy(a),ha.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ha);return l<t.near||l>t.far?null:{distance:l,point:ha.clone(),object:i}}function ua(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,oa),i.getVertexPosition(c,aa),i.getVertexPosition(l,la);let h=u0(i,e,t,n,oa,aa,la,pf);if(h){let f=new F;fi.getBarycoord(pf,oa,aa,la,f),s&&(h.uv=fi.getInterpolatedAttribute(s,a,c,l,f,new ve)),r&&(h.uv1=fi.getInterpolatedAttribute(r,a,c,l,f,new ve)),o&&(h.normal=fi.getInterpolatedAttribute(o,a,c,l,f,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new F,materialIndex:0};fi.getNormal(oa,aa,la,u.normal),h.face=u,h.barycoord=f}return h}var Xr=new ot,mf=new ot,gf=new ot,f0=new ot,vf=new Ve,fa=new F,nh=new fn,xf=new Ve,ih=new Di,dn=class extends dt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=hh,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fa),this.boundingBox.expandByPoint(fa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fa),this.boundingSphere.expandByPoint(fa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nh.copy(this.boundingSphere),nh.applyMatrix4(s),e.ray.intersectsSphere(nh)!==!1&&(xf.copy(s).invert(),ih.copy(e.ray).applyMatrix4(xf),!(this.boundingBox!==null&&ih.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ih)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===hh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===od?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;mf.fromBufferAttribute(s.attributes.skinIndex,e),gf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Xr.copy(t),t.set(0,0,0,0)):(Xr.set(...t,1),t.set(0,0,0)),Xr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=gf.getComponent(r);if(o!==0){let a=mf.getComponent(r);vf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(f0.copy(Xr).applyMatrix4(vf),o)}}return t.isVector4&&(t.w=Xr.w),t.applyMatrix4(this.bindMatrixInverse)}},mr=class extends Wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},yn=class extends un{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Kt,h=Kt,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yf=new Ve,d0=new Ve,io=class i{constructor(e=[],t=[]){this.uuid=Fs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:d0;yf.multiplyMatrices(a,t[r]),yf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new yn(t,e,e,pn,Qt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(ke("Skeleton: No bone found with UUID:",r),o=new mr),this.bones.push(o),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},gr=class extends ft{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},tr=new Ve,bf=new Ve,da=[],_f=new Bt,p0=new Ve,qr=new dt,Yr=new fn,so=class extends dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,p0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),_f.copy(e.boundingBox).applyMatrix4(tr),this.boundingBox.union(_f)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),Yr.copy(e.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(Yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(n),e.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,tr),bf.multiplyMatrices(n,tr),qr.matrixWorld=bf,qr.raycast(e,da);for(let o=0,a=da.length;o<a;o++){let c=da[o];c.instanceId=r,c.object=this,t.push(c)}da.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yn(new Float32Array(s*this.count),s,this.count,ml,Qt));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sh=new F,m0=new F,g0=new Xe,ln=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=sh.subVectors(n,t).cross(m0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(sh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||g0.getNormalMatrix(e),s=this.coplanarPoint(sh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ts=new fn,v0=new ve(.5,.5),pa=new F,vr=class{constructor(e=new ln,t=new ln,n=new ln,s=new ln,r=new ln,o=new ln){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],_=r[12],w=r[13],b=r[14],A=r[15];if(s[0].setComponents(l-o,d-h,p-g,A-_).normalize(),s[1].setComponents(l+o,d+h,p+g,A+_).normalize(),s[2].setComponents(l+a,d+f,p+x,A+w).normalize(),s[3].setComponents(l-a,d-f,p-x,A-w).normalize(),n)s[4].setComponents(c,u,m,b).normalize(),s[5].setComponents(l-c,d-u,p-m,A-b).normalize();else if(s[4].setComponents(l-c,d-u,p-m,A-b).normalize(),t===jn)s[5].setComponents(l+c,d+u,p+m,A+b).normalize();else if(t===lr)s[5].setComponents(c,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){Ts.center.set(0,0,0);let t=v0.distanceTo(e.center);return Ts.radius=.7071067811865476+t,Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(pa.x=s.normal.x>0?e.max.x:e.min.x,pa.y=s.normal.y>0?e.max.y:e.min.y,pa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var xr=class extends pi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ka=new F,Fa=new F,wf=new Ve,Zr=new Di,ma=new fn,rh=new F,Mf=new F,Na=class extends Wt{constructor(e=new yt,t=new xr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ka.fromBufferAttribute(t,s-1),Fa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ka.distanceTo(Fa);e.setAttribute("lineDistance",new Je(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(s),ma.radius+=r,e.ray.intersectsSphere(ma)===!1)return;wf.copy(s).invert(),Zr.copy(e.ray).applyMatrix4(wf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=h.getX(x),_=h.getX(x+1),w=ga(this,e,Zr,c,p,_,x);w&&t.push(w)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=ga(this,e,Zr,c,x,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=ga(this,e,Zr,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=ga(this,e,Zr,c,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ga(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(ka.fromBufferAttribute(a,s),Fa.fromBufferAttribute(a,r),t.distanceSqToSegment(ka,Fa,rh,Mf)>n)return;rh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(rh);if(!(l<e.near||l>e.far))return{distance:l,point:Mf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Sf=new F,Af=new F,ro=class extends Na{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Sf.fromBufferAttribute(t,s),Af.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Sf.distanceTo(Af);e.setAttribute("lineDistance",new Je(n,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var oo=class extends un{constructor(e=[],t=hs,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ki=class extends un{constructor(e,t,n=ni,s,r,o,a=Kt,c=Kt,l,h=di,f=1){if(h!==di&&h!==us)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Oa=class extends ki{constructor(e,t=ni,n=hs,s,r,o=Kt,a=Kt,c,l=di){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ao=class extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mi=class i extends yt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(f,2));function g(x,m,p,_,w,b,A,y,E,v,M){let P=b/E,C=A/v,S=b/2,R=A/2,I=y/2,D=E+1,L=v+1,k=0,O=0,B=new F;for(let V=0;V<L;V++){let X=V*C-R;for(let te=0;te<D;te++){let H=te*P-S;B[x]=H*_,B[m]=X*w,B[p]=I,l.push(B.x,B.y,B.z),B[x]=0,B[m]=0,B[p]=y>0?1:-1,h.push(B.x,B.y,B.z),f.push(te/E),f.push(1-V/v),k+=1}}for(let V=0;V<v;V++)for(let X=0;X<E;X++){let te=u+X+D*V,H=u+X+D*(V+1),ee=u+(X+1)+D*(V+1),se=u+(X+1)+D*V;c.push(te,H,se),c.push(H,ee,se),O+=6}a.addGroup(d,O,M),d+=O,u+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var lo=class i extends yt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,x=[],m=n/2,p=0;_(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Je(f,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(d,2));function _(){let b=new F,A=new F,y=0,E=(t-e)/n;for(let v=0;v<=r;v++){let M=[],P=v/r,C=P*(t-e)+e;for(let S=0;S<=s;S++){let R=S/s,I=R*c+a,D=Math.sin(I),L=Math.cos(I);A.x=C*D,A.y=-P*n+m,A.z=C*L,f.push(A.x,A.y,A.z),b.set(D,E,L).normalize(),u.push(b.x,b.y,b.z),d.push(R,1-P),M.push(g++)}x.push(M)}for(let v=0;v<s;v++)for(let M=0;M<r;M++){let P=x[M][v],C=x[M+1][v],S=x[M+1][v+1],R=x[M][v+1];(e>0||M!==0)&&(h.push(P,C,R),y+=3),(t>0||M!==r-1)&&(h.push(C,S,R),y+=3)}l.addGroup(p,y,0),p+=y}function w(b){let A=g,y=new ve,E=new F,v=0,M=b===!0?e:t,P=b===!0?1:-1;for(let S=1;S<=s;S++)f.push(0,m*P,0),u.push(0,P,0),d.push(.5,.5),g++;let C=g;for(let S=0;S<=s;S++){let I=S/s*c+a,D=Math.cos(I),L=Math.sin(I);E.x=M*L,E.y=m*P,E.z=M*D,f.push(E.x,E.y,E.z),u.push(0,P,0),y.x=D*.5+.5,y.y=L*.5*P+.5,d.push(y.x,y.y),g++}for(let S=0;S<s;S++){let R=A+S,I=C+S;b===!0?h.push(I,I+1,R):h.push(I+1,I,R),v+=3}l.addGroup(p,v,b===!0?1:2),p+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ve:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],o=[],a=new F,c=new Ve;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(tt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(tt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},co=class extends Vn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ve){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ba=class extends co{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Hh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Tf=new F,Ef=new F,oh=new Hh,ah=new Hh,lh=new Hh,gi=class extends Vn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ef.subVectors(s[0],s[1]).add(s[0]),l=Ef);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Tf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Tf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),oh.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,g,x,m),ah.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,g,x,m),lh.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(oh.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),ah.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),lh.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(oh.calc(c),ah.calc(c),lh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function x0(i,e){let t=1-i;return t*t*e}function y0(i,e){return 2*(1-i)*i*e}function b0(i,e){return i*i*e}function Jr(i,e,t,n){return x0(i,e)+y0(i,t)+b0(i,n)}function _0(i,e){let t=1-i;return t*t*t*e}function w0(i,e){let t=1-i;return 3*t*t*i*e}function M0(i,e){return 3*(1-i)*i*i*e}function S0(i,e){return i*i*i*e}function Kr(i,e,t,n,s){return _0(i,e)+w0(i,t)+M0(i,n)+S0(i,s)}var za=class extends Vn{constructor(e=new ve,t=new ve,n=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Kr(e,s.x,r.x,o.x,a.x),Kr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Va=class extends Vn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Kr(e,s.x,r.x,o.x,a.x),Kr(e,s.y,r.y,o.y,a.y),Kr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ga=class extends Vn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends Vn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends Vn{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Jr(e,s.x,r.x,o.x),Jr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ho=class extends Vn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Jr(e,s.x,r.x,o.x),Jr(e,s.y,r.y,o.y),Jr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yr=class extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Cf(a,c.x,l.x,h.x,f.x),Cf(a,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ve().fromArray(s))}return this}},A0=Object.freeze({__proto__:null,ArcCurve:Ba,CatmullRomCurve3:gi,CubicBezierCurve:za,CubicBezierCurve3:Va,EllipseCurve:co,LineCurve:Ga,LineCurve3:Ha,QuadraticBezierCurve:Wa,QuadraticBezierCurve3:ho,SplineCurve:yr});var uo=class i extends yt{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=tt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,f=new F,u=new ve,d=new F,g=new F,x=new F,m=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(g)}for(let _=0;_<=t;_++){let w=n+_*h*s,b=Math.sin(w),A=Math.cos(w);for(let y=0;y<=e.length-1;y++){f.x=e[y].x*b,f.y=e[y].y,f.z=e[y].x*A,o.push(f.x,f.y,f.z),u.x=_/t,u.y=y/(e.length-1),a.push(u.x,u.y);let E=c[3*y+0]*b,v=c[3*y+1],M=c[3*y+0]*A;l.push(E,v,M)}}for(let _=0;_<t;_++)for(let w=0;w<e.length-1;w++){let b=w+_*e.length,A=b,y=b+e.length,E=b+e.length+1,v=b+1;r.push(A,y,v),r.push(E,v,y)}this.setIndex(r),this.setAttribute("position",new Je(o,3)),this.setAttribute("uv",new Je(a,2)),this.setAttribute("normal",new Je(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var fo=class i extends yt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=e/a,u=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let _=p*u-o;for(let w=0;w<l;w++){let b=w*f-r;g.push(b,-_,0),x.push(0,0,1),m.push(w/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let w=_+l*p,b=_+l*(p+1),A=_+1+l*(p+1),y=_+1+l*p;d.push(w,b,y),d.push(b,A,y)}this.setIndex(d),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ns=class i extends yt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new F,u=new F,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let _=[],w=p/n,b=o+w*a,A=e*Math.cos(b),y=Math.sqrt(e*e-A*A),E=0;p===0&&o===0?E=.5/t:p===n&&c===Math.PI&&(E=-.5/t);for(let v=0;v<=t;v++){let M=v/t,P=s+M*r;f.x=-y*Math.cos(P),f.y=A,f.z=y*Math.sin(P),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(M+E,1-w),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let w=h[p][_+1],b=h[p][_],A=h[p+1][_],y=h[p+1][_+1];(p!==0||o>0)&&d.push(w,b,y),(p!==n-1||c<Math.PI)&&d.push(b,A,y)}this.setIndex(d),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var is=class i extends yt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],f=[],u=new F,d=new F,g=new F;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let p=0;p<=s;p++){let _=p/s*r;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),f.push(p/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let p=(s+1)*x+m-1,_=(s+1)*(x-1)+m-1,w=(s+1)*(x-1)+m,b=(s+1)*x+m;c.push(p,_,b),c.push(_,w,b)}this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var po=class i extends yt{constructor(e=new ho(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,c=new F,l=new ve,h=new F,f=[],u=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Je(f,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(d,2));function x(){for(let w=0;w<t;w++)m(w);m(r===!1?t:0),_(),p()}function m(w){h=e.getPointAt(w/t,h);let b=o.normals[w],A=o.binormals[w];for(let y=0;y<=s;y++){let E=y/s*Math.PI*2,v=Math.sin(E),M=-Math.cos(E);c.x=M*b.x+v*A.x,c.y=M*b.y+v*A.y,c.z=M*b.z+v*A.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function p(){for(let w=1;w<=t;w++)for(let b=1;b<=s;b++){let A=(s+1)*(w-1)+(b-1),y=(s+1)*w+(b-1),E=(s+1)*w+b,v=(s+1)*(w-1)+b;g.push(A,y,v),g.push(y,E,v)}}function _(){for(let w=0;w<=t;w++)for(let b=0;b<=s;b++)l.x=w/t,l.y=b/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new A0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ns(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Rf(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Rf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function cn(i){let e={};for(let t=0;t<i.length;t++){let n=Ns(i[t]);for(let s in n)e[s]=n[s]}return e}function Rf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function T0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Wh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var _d={clone:Ns,merge:cn},E0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=E0,this.fragmentShader=C0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=T0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new He().setHex(s.value);break;case"v2":this.uniforms[n].value=new ve().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Xe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Xa=class extends In{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xt=class extends pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},br=class extends Xt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ds=class extends pi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=ll,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},qa=class extends pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ya=class extends pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function va(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}var ss=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Za=class extends ss{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fh,endingEnd:fh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case dh:r=e,a=2*t-n;break;case ph:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case dh:o=e,c=2*n-t;break;case ph:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,_=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,w=(-1-d)*m+(1.5+d)*x+.5*g,b=d*m-d*x;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+_*o[l+A]+w*o[c+A]+b*o[f+A];return r}},ja=class extends ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},$a=class extends ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ja=class extends ss{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-t)/(s-t),x=1-g;for(let m=0;m!==a;++m)r[m]=o[l+m]*x+o[c+m]*g;return r}let u=a*2,d=e-1;for(let g=0;g!==a;++g){let x=o[l+g],m=o[c+g],p=d*u+g*2,_=f[p],w=f[p+1],b=e*u+g*2,A=h[b],y=h[b+1],E=(n-t)/(s-t),v,M,P,C,S;for(let R=0;R<8;R++){v=E*E,M=v*E,P=1-E,C=P*P,S=C*P;let D=S*t+3*C*E*_+3*P*v*A+M*s-n;if(Math.abs(D)<1e-10)break;let L=3*C*(_-t)+6*P*E*(A-_)+3*v*(s-A);if(Math.abs(L)<1e-10)break;E=E-D/L,E=Math.max(0,Math.min(1,E))}r[g]=S*x+3*C*E*w+3*P*v*y+M*m}return r}},Ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=va(t,this.TimeBufferType),this.values=va(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:va(e.times,Array),values:va(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ja(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Qr:t=this.InterpolantFactoryMethodDiscrete;break;case Ia:t=this.InterpolantFactoryMethodLinear;break;case ba:t=this.InterpolantFactoryMethodSmooth;break;case uh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qr;case this.InterpolantFactoryMethodLinear:return Ia;case this.InterpolantFactoryMethodSmooth:return ba;case this.InterpolantFactoryMethodBezier:return uh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Ye("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Ye("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Im(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Ye("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ba,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let x=t[f+g];if(x!==t[u+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Ia;var rs=class extends Ln{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Qr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};Ka.prototype.ValueTypeName="color";var Qa=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};Qa.prototype.ValueTypeName="number";var el=class extends ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)ct.slerpFlat(r,0,o,l-a,o,l,c);return r}},mo=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}};mo.prototype.ValueTypeName="quaternion";mo.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Ln{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Qr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};tl.prototype.ValueTypeName="vector";var ar={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Pf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Pf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Pf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var nl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],g=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wd=new nl,as=class{constructor(e){this.manager=e!==void 0?e:wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};as.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pi={},vh=class extends Error{constructor(e,t){super(e),this.response=t}},il=class extends as{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ar.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Pi[e]!==void 0){Pi[e].push({onLoad:t,onProgress:n,onError:s});return}Pi[e]=[],Pi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Pi[e],f=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,g=d!==0,x=0,m=new ReadableStream({start(p){_();function _(){f.read().then(({done:w,value:b})=>{if(w)p.close();else{x+=b.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let y=0,E=h.length;y<E;y++){let v=h[y];v.onProgress&&v.onProgress(A)}p.enqueue(b),_()}},w=>{p.error(w)})}}});return new Response(m)}else throw new vh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{ar.add(`file:${e}`,l);let h=Pi[e];delete Pi[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Pi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Pi[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var nr=new WeakMap,sl=class extends as{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ar.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=nr.get(o);f===void 0&&(f=[],nr.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=cr("img");function c(){h(),t&&t(this);let f=nr.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}nr.delete(this),r.manager.itemEnd(e)}function l(f){h(),s&&s(f),ar.remove(`image:${e}`);let u=nr.get(this)||[];for(let d=0;d<u.length;d++){let g=u[d];g.onError&&g.onError(f)}nr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ar.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var go=class extends as{constructor(e){super(e)}load(e,t,n,s){let r=this,o=new yn,a=new il(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(h){s!==void 0?s(h):Ye(h);return}r._applyTexData(o,l),t&&t(o,l)},n,s),o}createDataTexture(e){let t=new yn;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:Bn,e.wrapT=t.wrapT!==void 0?t.wrapT:Bn,e.magFilter=t.magFilter!==void 0?t.magFilter:Ct,e.minFilter=t.minFilter!==void 0?t.minFilter:Ct,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Dn),t.mipmapCount===1&&(e.minFilter=Ct),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},vo=class extends as{constructor(e){super(e)}load(e,t,n,s){let r=new un,o=new sl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},_r=class extends Wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},xo=class extends _r{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ch=new Ve,If=new F,Lf=new F,rl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vr,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;If.setFromMatrixPosition(e.matrixWorld),t.position.copy(If),Lf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lf),t.updateMatrixWorld(),ch.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ch,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===lr||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ch)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xa=new F,ya=new ct,ui=new F,yo=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xa,ya,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xa,ya,ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(xa,ya,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xa,ya,ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Qi=new F,Df=new ve,Uf=new ve,tn=class extends yo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,Df,Uf),t.subVectors(Uf,Df)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(jr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var xh=class extends rl{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0}},bo=class extends _r{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new xh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},wr=class extends yo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yh=class extends rl{constructor(){super(new wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_o=class extends _r{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new yh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ir=-90,sr=1,ol=class extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(ir,sr,e,t);s.layers=this.layers,this.add(s);let r=new tn(ir,sr,e,t);r.layers=this.layers,this.add(r);let o=new tn(ir,sr,e,t);o.layers=this.layers,this.add(o);let a=new tn(ir,sr,e,t);a.layers=this.layers,this.add(a);let c=new tn(ir,sr,e,t);c.layers=this.layers,this.add(c);let l=new tn(ir,sr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},al=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Xh="\\[\\]\\.:\\/",R0=new RegExp("["+Xh+"]","g"),qh="[^"+Xh+"]",P0="[^"+Xh.replace("\\.","")+"]",I0=/((?:WC+[\/:])*)/.source.replace("WC",qh),L0=/(WCOD+)?/.source.replace("WCOD",P0),D0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qh),U0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qh),k0=new RegExp("^"+I0+L0+D0+U0+"$"),F0=["material","materials","bones","map"],bh=class{constructor(e,t,n){let s=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(R0,"")}static parseTrackName(e){let t=k0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);F0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=bh;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e_=new Float32Array(1);var kf=new Ve,ei=class{constructor(e,t,n=0,s=1/0){this.ray=new Di(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ye("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return kf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kf),this}intersectObject(e,t=!0,n=[]){return _h(e,this,n,t),n.sort(Ff),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)_h(e[s],this,n,t);return n.sort(Ff),n}};function Ff(i,e){return i.distance-e.distance}function _h(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)_h(r[o],e,t,!0)}}var vi=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=tt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(tt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var wh=class i{static{i.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var wo=class extends Kn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){ke("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Yh(i,e,t,n){let s=N0(n);switch(t){case Oh:return i*e;case ml:return i*e/s.components*s.byteLength;case gl:return i*e/s.components*s.byteLength;case fs:return i*e*2/s.components*s.byteLength;case vl:return i*e*2/s.components*s.byteLength;case Bh:return i*e*3/s.components*s.byteLength;case pn:return i*e*4/s.components*s.byteLength;case xl:return i*e*4/s.components*s.byteLength;case To:case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Co:case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bl:case wl:return Math.max(i,16)*Math.max(e,8)/4;case yl:case _l:return Math.max(i,8)*Math.max(e,8)/2;case Ml:case Sl:case Tl:case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Al:case Po:case Cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Hl:case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ql:case Yl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Io:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function N0(i){switch(i){case bn:case Uh:return{byteLength:1,components:1};case Sr:case kh:case _n:return{byteLength:2,components:1};case dl:case pl:return{byteLength:2,components:4};case ni:case fl:case Qt:return{byteLength:4,components:1};case Fh:case Nh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function Xd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function W0(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],x=f[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let x=f[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var X0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,q0=`#ifdef USE_ALPHAHASH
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
#endif`,Y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,J0=`#ifdef USE_AOMAP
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
#endif`,K0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Q0=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,eg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ng=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ig=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sg=`#ifdef USE_IRIDESCENCE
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
#endif`,rg=`#ifdef USE_BUMPMAP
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
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,pg=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,mg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gg=`vec3 transformedNormal = objectNormal;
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
#endif`,vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_g="gl_FragColor = linearToOutputTexel( gl_FragColor );",wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Sg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Tg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Cg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lg=`#ifdef USE_GRADIENTMAP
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
}`,Dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fg=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,Ng=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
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
#endif`,Og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Hg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Wg=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,qg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yg=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ev=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tv=`#if defined( USE_POINTS_UV )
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
#endif`,nv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ov=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,av=`#ifdef USE_MORPHTARGETS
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
#endif`,lv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,hv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,uv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pv=`#ifdef USE_NORMALMAP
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
#endif`,mv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,_v=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Av=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ev=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,Pv=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Iv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lv=`#ifdef USE_SKINNING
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
#endif`,Dv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Uv=`#ifdef USE_SKINNING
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
#endif`,kv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ov=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bv=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zv=`#ifdef USE_TRANSMISSION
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
#endif`,Vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qv=`uniform sampler2D t2D;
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
}`,Yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$v=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jv=`#include <common>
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
}`,Kv=`#if DEPTH_PACKING == 3200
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
}`,Qv=`#define DISTANCE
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
}`,ex=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`uniform float scale;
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#define LAMBERT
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
}`,lx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,cx=`#define MATCAP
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
}`,hx=`#define MATCAP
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
}`,ux=`#define NORMAL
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
}`,fx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,dx=`#define PHONG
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
}`,px=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,mx=`#define STANDARD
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
}`,gx=`#define STANDARD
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,vx=`#define TOON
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
}`,xx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,yx=`uniform float size;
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
}`,bx=`uniform vec3 diffuse;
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
}`,_x=`#include <common>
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
}`,wx=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Mx=`uniform float rotation;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:X0,alphahash_pars_fragment:q0,alphamap_fragment:Y0,alphamap_pars_fragment:Z0,alphatest_fragment:j0,alphatest_pars_fragment:$0,aomap_fragment:J0,aomap_pars_fragment:K0,batching_pars_vertex:Q0,batching_vertex:eg,begin_vertex:tg,beginnormal_vertex:ng,bsdfs:ig,iridescence_fragment:sg,bumpmap_pars_fragment:rg,clipping_planes_fragment:og,clipping_planes_pars_fragment:ag,clipping_planes_pars_vertex:lg,clipping_planes_vertex:cg,color_fragment:hg,color_pars_fragment:ug,color_pars_vertex:fg,color_vertex:dg,common:pg,cube_uv_reflection_fragment:mg,defaultnormal_vertex:gg,displacementmap_pars_vertex:vg,displacementmap_vertex:xg,emissivemap_fragment:yg,emissivemap_pars_fragment:bg,colorspace_fragment:_g,colorspace_pars_fragment:wg,envmap_fragment:Mg,envmap_common_pars_fragment:Sg,envmap_pars_fragment:Ag,envmap_pars_vertex:Tg,envmap_physical_pars_fragment:Ng,envmap_vertex:Eg,fog_vertex:Cg,fog_pars_vertex:Rg,fog_fragment:Pg,fog_pars_fragment:Ig,gradientmap_pars_fragment:Lg,lightmap_pars_fragment:Dg,lights_lambert_fragment:Ug,lights_lambert_pars_fragment:kg,lights_pars_begin:Fg,lights_toon_fragment:Og,lights_toon_pars_fragment:Bg,lights_phong_fragment:zg,lights_phong_pars_fragment:Vg,lights_physical_fragment:Gg,lights_physical_pars_fragment:Hg,lights_fragment_begin:Wg,lights_fragment_maps:Xg,lights_fragment_end:qg,lightprobes_pars_fragment:Yg,logdepthbuf_fragment:Zg,logdepthbuf_pars_fragment:jg,logdepthbuf_pars_vertex:$g,logdepthbuf_vertex:Jg,map_fragment:Kg,map_pars_fragment:Qg,map_particle_fragment:ev,map_particle_pars_fragment:tv,metalnessmap_fragment:nv,metalnessmap_pars_fragment:iv,morphinstance_vertex:sv,morphcolor_vertex:rv,morphnormal_vertex:ov,morphtarget_pars_vertex:av,morphtarget_vertex:lv,normal_fragment_begin:cv,normal_fragment_maps:hv,normal_pars_fragment:uv,normal_pars_vertex:fv,normal_vertex:dv,normalmap_pars_fragment:pv,clearcoat_normal_fragment_begin:mv,clearcoat_normal_fragment_maps:gv,clearcoat_pars_fragment:vv,iridescence_pars_fragment:xv,opaque_fragment:yv,packing:bv,premultiplied_alpha_fragment:_v,project_vertex:wv,dithering_fragment:Mv,dithering_pars_fragment:Sv,roughnessmap_fragment:Av,roughnessmap_pars_fragment:Tv,shadowmap_pars_fragment:Ev,shadowmap_pars_vertex:Cv,shadowmap_vertex:Rv,shadowmask_pars_fragment:Pv,skinbase_vertex:Iv,skinning_pars_vertex:Lv,skinning_vertex:Dv,skinnormal_vertex:Uv,specularmap_fragment:kv,specularmap_pars_fragment:Fv,tonemapping_fragment:Nv,tonemapping_pars_fragment:Ov,transmission_fragment:Bv,transmission_pars_fragment:zv,uv_pars_fragment:Vv,uv_pars_vertex:Gv,uv_vertex:Hv,worldpos_vertex:Wv,background_vert:Xv,background_frag:qv,backgroundCube_vert:Yv,backgroundCube_frag:Zv,cube_vert:jv,cube_frag:$v,depth_vert:Jv,depth_frag:Kv,distance_vert:Qv,distance_frag:ex,equirect_vert:tx,equirect_frag:nx,linedashed_vert:ix,linedashed_frag:sx,meshbasic_vert:rx,meshbasic_frag:ox,meshlambert_vert:ax,meshlambert_frag:lx,meshmatcap_vert:cx,meshmatcap_frag:hx,meshnormal_vert:ux,meshnormal_frag:fx,meshphong_vert:dx,meshphong_frag:px,meshphysical_vert:mx,meshphysical_frag:gx,meshtoon_vert:vx,meshtoon_frag:xx,points_vert:yx,points_frag:bx,shadow_vert:_x,shadow_frag:wx,sprite_vert:Mx,sprite_frag:Sx},Se={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},bi={basic:{uniforms:cn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:cn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:cn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:cn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:cn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new He(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:cn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:cn([Se.points,Se.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:cn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:cn([Se.common,Se.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:cn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:cn([Se.sprite,Se.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:cn([Se.common,Se.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:cn([Se.lights,Se.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};bi.physical={uniforms:cn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Kl={r:0,b:0,g:0},Ax=new Ve,qd=new Xe;qd.set(-1,0,0,0,1,0,0,0,1);function Tx(i,e,t,n,s,r){let o=new He(0),a=s===!0?0:1,c,l,h=null,f=0,u=null;function d(_){let w=_.isScene===!0?_.background:null;if(w&&w.isTexture){let b=_.backgroundBlurriness>0;w=e.get(w,b)}return w}function g(_){let w=!1,b=d(_);b===null?m(o,a):b&&b.isColor&&(m(b,1),w=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,w){let b=d(w);b&&(b.isCubeTexture||b.mapping===So)?(l===void 0&&(l=new dt(new mi(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Ns(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,y,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(w.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(qd),l.material.toneMapped=ut.getTransfer(b.colorSpace)!==_t,(h!==b||f!==b.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new dt(new fo(2,2),new In({name:"BackgroundMaterial",uniforms:Ns(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=ut.getTransfer(b.colorSpace)!==_t,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,u=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,w){_.getRGB(Kl,Wh(i)),t.buffers.color.setClear(Kl.r,Kl.g,Kl.b,w,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,w=1){o.set(_),a=w,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:g,addToRenderList:x,dispose:p}}function Ex(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(C,S,R,I,D){let L=!1,k=f(C,I,R,S);r!==k&&(r=k,l(r.object)),L=d(C,I,R,D),L&&g(C,I,R,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,b(C,S,R,I),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return i.createVertexArray()}function l(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function f(C,S,R,I){let D=I.wireframe===!0,L=n[S.id];L===void 0&&(L={},n[S.id]=L);let k=C.isInstancedMesh===!0?C.id:0,O=L[k];O===void 0&&(O={},L[k]=O);let B=O[R.id];B===void 0&&(B={},O[R.id]=B);let V=B[D];return V===void 0&&(V=u(c()),B[D]=V),V}function u(C){let S=[],R=[],I=[];for(let D=0;D<t;D++)S[D]=0,R[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:R,attributeDivisors:I,object:C,attributes:{},index:null}}function d(C,S,R,I){let D=r.attributes,L=S.attributes,k=0,O=R.getAttributes();for(let B in O)if(O[B].location>=0){let X=D[B],te=L[B];if(te===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(te=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(te=C.instanceColor)),X===void 0||X.attribute!==te||te&&X.data!==te.data)return!0;k++}return r.attributesNum!==k||r.index!==I}function g(C,S,R,I){let D={},L=S.attributes,k=0,O=R.getAttributes();for(let B in O)if(O[B].location>=0){let X=L[B];X===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(X=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(X=C.instanceColor));let te={};te.attribute=X,X&&X.data&&(te.data=X.data),D[B]=te,k++}r.attributes=D,r.attributesNum=k,r.index=I}function x(){let C=r.newAttributes;for(let S=0,R=C.length;S<R;S++)C[S]=0}function m(C){p(C,0)}function p(C,S){let R=r.newAttributes,I=r.enabledAttributes,D=r.attributeDivisors;R[C]=1,I[C]===0&&(i.enableVertexAttribArray(C),I[C]=1),D[C]!==S&&(i.vertexAttribDivisor(C,S),D[C]=S)}function _(){let C=r.newAttributes,S=r.enabledAttributes;for(let R=0,I=S.length;R<I;R++)S[R]!==C[R]&&(i.disableVertexAttribArray(R),S[R]=0)}function w(C,S,R,I,D,L,k){k===!0?i.vertexAttribIPointer(C,S,R,D,L):i.vertexAttribPointer(C,S,R,I,D,L)}function b(C,S,R,I){x();let D=I.attributes,L=R.getAttributes(),k=S.defaultAttributeValues;for(let O in L){let B=L[O];if(B.location>=0){let V=D[O];if(V===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(V=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(V=C.instanceColor)),V!==void 0){let X=V.normalized,te=V.itemSize,H=e.get(V);if(H===void 0)continue;let ee=H.buffer,se=H.type,z=H.bytesPerElement,Z=se===i.INT||se===i.UNSIGNED_INT||V.gpuType===fl;if(V.isInterleavedBufferAttribute){let $=V.data,J=$.stride,ae=V.offset;if($.isInstancedInterleavedBuffer){for(let he=0;he<B.locationSize;he++)p(B.location+he,$.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let he=0;he<B.locationSize;he++)m(B.location+he);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let he=0;he<B.locationSize;he++)w(B.location+he,te/B.locationSize,se,X,J*z,(ae+te/B.locationSize*he)*z,Z)}else{if(V.isInstancedBufferAttribute){for(let $=0;$<B.locationSize;$++)p(B.location+$,V.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let $=0;$<B.locationSize;$++)m(B.location+$);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let $=0;$<B.locationSize;$++)w(B.location+$,te/B.locationSize,se,X,te*z,te/B.locationSize*$*z,Z)}}else if(k!==void 0){let X=k[O];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(B.location,X);break;case 3:i.vertexAttrib3fv(B.location,X);break;case 4:i.vertexAttrib4fv(B.location,X);break;default:i.vertexAttrib1fv(B.location,X)}}}}_()}function A(){M();for(let C in n){let S=n[C];for(let R in S){let I=S[R];for(let D in I){let L=I[D];for(let k in L)h(L[k].object),delete L[k];delete I[D]}}delete n[C]}}function y(C){if(n[C.id]===void 0)return;let S=n[C.id];for(let R in S){let I=S[R];for(let D in I){let L=I[D];for(let k in L)h(L[k].object),delete L[k];delete I[D]}}delete n[C.id]}function E(C){for(let S in n){let R=n[S];for(let I in R){let D=R[I];if(D[C.id]===void 0)continue;let L=D[C.id];for(let k in L)h(L[k].object),delete L[k];delete D[C.id]}}}function v(C){for(let S in n){let R=n[S],I=C.isInstancedMesh===!0?C.id:0,D=R[I];if(D!==void 0){for(let L in D){let k=D[L];for(let O in k)h(k[O].object),delete k[O];delete D[L]}delete R[I],Object.keys(R).length===0&&delete n[S]}}}function M(){P(),o=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:M,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:y,releaseStatesOfObject:v,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Cx(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Rx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==pn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let v=E===_n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==bn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Qt&&!v)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(ke("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:b,maxSamples:A,samples:y}}function Px(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ln,a=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let _=r?0:n,w=_*4,b=p.clippingState||null;c.value=b,b=h(g,u,w,d);for(let A=0;A!==w;++A)b[A]=t[A];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,b=d;w!==x;++w,b+=4)o.copy(f[w]).applyMatrix4(_,a),o.normal.toArray(m,b),m[b+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var ds=4,Md=[.125,.215,.35,.446,.526,.582],Os=20,Ix=256,Do=new wr,Sd=new He,Zh=null,jh=0,$h=0,Jh=!1,Lx=new F,Cr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Lx}=r;Zh=this._renderer.getRenderTarget(),jh=this._renderer.getActiveCubeFace(),$h=this._renderer.getActiveMipmapLevel(),Jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Td(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Zh,jh,$h),this._renderer.xr.enabled=Jh,e.scissorTest=!1,Tr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hs||e.mapping===ks?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zh=this._renderer.getRenderTarget(),jh=this._renderer.getActiveCubeFace(),$h=this._renderer.getActiveMipmapLevel(),Jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ct,minFilter:Ct,generateMipmaps:!1,type:_n,format:pn,colorSpace:Is,depthBuffer:!1},s=Ad(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ad(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Dx(r)),this._blurMaterial=kx(r,e,t),this._ggxMaterial=Ux(r,e,t)}return s}_compileMaterial(e){let t=new dt(new yt,e);this._renderer.compile(t,Do)}_sceneToCubeUV(e,t,n,s,r){let c=new tn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(Sd),f.toneMapping=ti,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new dt(new mi,new Ui({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,m=x.material,p=!1,_=e.background;_?_.isColor&&(m.color.copy(_),e.background=null,p=!0):(m.color.copy(Sd),p=!0);for(let w=0;w<6;w++){let b=w%3;b===0?(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[w],r.y,r.z)):b===1?(c.up.set(0,0,l[w]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[w],r.z)):(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[w]));let A=this._cubeSize;Tr(s,b*A,w>2?A:0,A,A),f.setRenderTarget(s),p&&f.render(x,c),f.render(e,c)}f.toneMapping=d,f.autoClear=u,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===hs||e.mapping===ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Td());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Tr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Do)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),f=Math.sqrt(l*l-h*h),u=0+l*1.25,d=f*u,{_lodMax:g}=this,x=this._sizeLods[n],m=3*x*(n>g-ds?n-g+ds:0),p=4*(this._cubeSize-x);c.envMap.value=e.texture,c.roughness.value=d,c.mipInt.value=g-t,Tr(r,m,p,3*x,2*x),s.setRenderTarget(r),s.render(a,Do),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-n,Tr(e,m,p,3*x,2*x),s.setRenderTarget(e),s.render(a,Do)}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&Ye("blur direction must be either latitudinal or longitudinal!");let h=3,f=this._lodMeshes[s];f.material=l;let u=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Os-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Os;m>Os&&ke(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Os}`);let p=[],_=0;for(let E=0;E<Os;++E){let v=E/x,M=Math.exp(-v*v/2);p.push(M),E===0?_+=M:E<m&&(_+=2*M)}for(let E=0;E<p.length;E++)p[E]=p[E]/_;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:w}=this;u.dTheta.value=g,u.mipInt.value=w-n;let b=this._sizeLods[s],A=3*b*(s>w-ds?s-w+ds:0),y=4*(this._cubeSize-b);Tr(t,A,y,3*b,2*b),c.setRenderTarget(t),c.render(f,Do)}};function Dx(i){let e=[],t=[],n=[],s=i,r=i-ds+1+Md.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ds?c=Md[o-i+ds-1]:o===0&&(c=0),t.push(c);let l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*d),w=new Float32Array(m*g*d),b=new Float32Array(p*g*d);for(let y=0;y<d;y++){let E=y%3*2/3-1,v=y>2?0:-1,M=[E,v,0,E+2/3,v,0,E+2/3,v+1,0,E,v,0,E+2/3,v+1,0,E,v+1,0];_.set(M,x*g*y),w.set(u,m*g*y);let P=[y,y,y,y,y,y];b.set(P,p*g*y)}let A=new yt;A.setAttribute("position",new ft(_,x)),A.setAttribute("uv",new ft(w,m)),A.setAttribute("faceIndex",new ft(b,p)),n.push(new dt(A,null)),s>ds&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Ad(i,e,t){let n=new Pn(i,e,t);return n.texture.mapping=So,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Tr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ux(i,e,t){return new In({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ix,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:nc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function kx(i,e,t){let n=new Float32Array(Os),s=new F(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:Os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nc(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Td(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nc(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Ed(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function nc(){return`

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
	`}var ec=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new oo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mi(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:xi});r.uniforms.tEquirect.value=t;let o=new dt(s,r),a=t.minFilter;return t.minFilter===Dn&&(t.minFilter=Ct),new ol(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};function Fx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===cl||d===hl)if(e.has(u)){let g=e.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new ec(g.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",l),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let d=u.mapping,g=d===cl||d===hl,x=d===hs||d===ks;if(g||x){let m=t.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Cr(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let _=u.image;return g&&_&&_.height>0||x&&_&&c(_)?(n===null&&(n=new Cr(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,d){return d===cl?u.mapping=hs:d===hl&&(u.mapping=ks),u}function c(u){let d=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&d++;return d===g}function l(u){let d=u.target;d.removeEventListener("dispose",l);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Nx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Cs("WebGLRenderer: "+n+" extension not supported."),s}}}function Ox(i,e,t,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function c(f){let u=f.attributes;for(let d in u)e.update(u[d],i.ARRAY_BUFFER)}function l(f){let u=[],d=f.index,g=f.attributes.position,x=0;if(g===void 0)return;if(d!==null){let _=d.array;x=d.version;for(let w=0,b=_.length;w<b;w+=3){let A=_[w+0],y=_[w+1],E=_[w+2];u.push(A,y,y,E,E,A)}}else{let _=g.array;x=g.version;for(let w=0,b=_.length/3-1;w<b;w+=3){let A=w+0,y=w+1,E=w+2;u.push(A,y,y,E,E,A)}}let m=new(g.count>=65535?no:Qn)(u,1);m.version=x;let p=r.get(f);p&&e.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function Bx(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*o),t.update(u,n,1)}function l(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let x=0;for(let m=0;m<d;m++)x+=u[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function zx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ye("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Vx(i,e,t){let n=new WeakMap,s=new ot;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let M=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let b=a.attributes.position.count*w,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let y=new Float32Array(b*A*4*f),E=new to(y,b,A,f);E.type=Qt,E.needsUpdate=!0;let v=w*4;for(let P=0;P<f;P++){let C=m[P],S=p[P],R=_[P],I=b*A*4*P;for(let D=0;D<C.count;D++){let L=D*v;d===!0&&(s.fromBufferAttribute(C,D),y[I+L+0]=s.x,y[I+L+1]=s.y,y[I+L+2]=s.z,y[I+L+3]=0),g===!0&&(s.fromBufferAttribute(S,D),y[I+L+4]=s.x,y[I+L+5]=s.y,y[I+L+6]=s.z,y[I+L+7]=0),x===!0&&(s.fromBufferAttribute(R,D),y[I+L+8]=s.x,y[I+L+9]=s.y,y[I+L+10]=s.z,y[I+L+11]=R.itemSize===4?s.w:1)}}u={count:f,texture:E,size:new ve(b,A)},n.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Gx(i,e,t,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,f=l.geometry,u=e.get(l,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Hx={[Eh]:"LINEAR_TONE_MAPPING",[Ch]:"REINHARD_TONE_MAPPING",[Rh]:"CINEON_TONE_MAPPING",[Mo]:"ACES_FILMIC_TONE_MAPPING",[Ih]:"AGX_TONE_MAPPING",[Lh]:"NEUTRAL_TONE_MAPPING",[Ph]:"CUSTOM_TONE_MAPPING"};function Wx(i,e,t,n,s,r){let o=new Pn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,depthTexture:s?new ki(e,t):void 0}),a=new Pn(e,t,{type:_n,depthBuffer:!1,stencilBuffer:!1}),c=new yt;c.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Je([0,2,0,0,2,0],2));let l=new Xa({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new dt(c,l),f=new wr(-1,1,1,-1,0,1),u=null,d=null,g=!1,x,m=null,p=[],_=!1;this.setSize=function(w,b){o.setSize(w,b),a.setSize(w,b);for(let A=0;A<p.length;A++){let y=p[A];y.setSize&&y.setSize(w,b)}},this.setEffects=function(w){p=w,_=p.length>0&&p[0].isRenderPass===!0;let b=o.width,A=o.height;for(let y=0;y<p.length;y++){let E=p[y];E.setSize&&E.setSize(b,A)}},this.begin=function(w,b){if(g||w.toneMapping===ti&&p.length===0)return!1;if(m=b,b!==null){let A=b.width,y=b.height;(o.width!==A||o.height!==y)&&this.setSize(A,y)}return _===!1&&w.setRenderTarget(o),x=w.toneMapping,w.toneMapping=ti,!0},this.hasRenderPass=function(){return _},this.end=function(w,b){w.toneMapping=x,g=!0;let A=o,y=a;for(let E=0;E<p.length;E++){let v=p[E];if(v.enabled!==!1&&(v.render(w,y,A,b),v.needsSwap!==!1)){let M=A;A=y,y=M}}if(u!==w.outputColorSpace||d!==w.toneMapping){u=w.outputColorSpace,d=w.toneMapping,l.defines={},ut.getTransfer(u)===_t&&(l.defines.SRGB_TRANSFER="");let E=Hx[d];E&&(l.defines[E]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=A.texture,w.setRenderTarget(m),w.render(h,f),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),a.dispose(),c.dispose(),l.dispose()}}var Yd=new un,eu=new ki(1,1),Zd=new to,jd=new Ua,$d=new oo,Cd=[],Rd=[],Pd=new Float32Array(16),Id=new Float32Array(9),Ld=new Float32Array(4);function Rr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Cd[s];if(r===void 0&&(r=new Float32Array(s),Cd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ic(i,e){let t=Rd[e];t===void 0&&(t=new Int32Array(e),Rd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Xx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function jx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;Ld.set(n),i.uniformMatrix2fv(this.addr,!1,Ld),Yt(t,n)}}function $x(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;Id.set(n),i.uniformMatrix3fv(this.addr,!1,Id),Yt(t,n)}}function Jx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;Pd.set(n),i.uniformMatrix4fv(this.addr,!1,Pd),Yt(t,n)}}function Kx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function ny(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function oy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(eu.compareFunction=t.isReversedDepthBuffer()?$l:jl,r=eu):r=Yd,t.setTexture2D(e||r,s)}function ay(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||jd,s)}function ly(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||$d,s)}function cy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Zd,s)}function hy(i){switch(i){case 5126:return Xx;case 35664:return qx;case 35665:return Yx;case 35666:return Zx;case 35674:return jx;case 35675:return $x;case 35676:return Jx;case 5124:case 35670:return Kx;case 35667:case 35671:return Qx;case 35668:case 35672:return ey;case 35669:case 35673:return ty;case 5125:return ny;case 36294:return iy;case 36295:return sy;case 36296:return ry;case 35678:case 36198:case 36298:case 36306:case 35682:return oy;case 35679:case 36299:case 36307:return ay;case 35680:case 36300:case 36308:case 36293:return ly;case 36289:case 36303:case 36311:case 36292:return cy}}function uy(i,e){i.uniform1fv(this.addr,e)}function fy(i,e){let t=Rr(e,this.size,2);i.uniform2fv(this.addr,t)}function dy(i,e){let t=Rr(e,this.size,3);i.uniform3fv(this.addr,t)}function py(i,e){let t=Rr(e,this.size,4);i.uniform4fv(this.addr,t)}function my(i,e){let t=Rr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function gy(i,e){let t=Rr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function vy(i,e){let t=Rr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function xy(i,e){i.uniform1iv(this.addr,e)}function yy(i,e){i.uniform2iv(this.addr,e)}function by(i,e){i.uniform3iv(this.addr,e)}function _y(i,e){i.uniform4iv(this.addr,e)}function wy(i,e){i.uniform1uiv(this.addr,e)}function My(i,e){i.uniform2uiv(this.addr,e)}function Sy(i,e){i.uniform3uiv(this.addr,e)}function Ay(i,e){i.uniform4uiv(this.addr,e)}function Ty(i,e,t){let n=this.cache,s=e.length,r=ic(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=eu:o=Yd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Ey(i,e,t){let n=this.cache,s=e.length,r=ic(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||jd,r[o])}function Cy(i,e,t){let n=this.cache,s=e.length,r=ic(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||$d,r[o])}function Ry(i,e,t){let n=this.cache,s=e.length,r=ic(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Zd,r[o])}function Py(i){switch(i){case 5126:return uy;case 35664:return fy;case 35665:return dy;case 35666:return py;case 35674:return my;case 35675:return gy;case 35676:return vy;case 5124:case 35670:return xy;case 35667:case 35671:return yy;case 35668:case 35672:return by;case 35669:case 35673:return _y;case 5125:return wy;case 36294:return My;case 36295:return Sy;case 36296:return Ay;case 35678:case 36198:case 36298:case 36306:case 35682:return Ty;case 35679:case 36299:case 36307:return Ey;case 35680:case 36300:case 36308:case 36293:return Cy;case 36289:case 36303:case 36311:case 36292:return Ry}}var tu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hy(t.type)}},nu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Py(t.type)}},iu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Kh=/(\w+)(\])?(\[|\.)?/g;function Dd(i,e){i.seq.push(e),i.map[e.id]=e}function Iy(i,e,t){let n=i.name,s=n.length;for(Kh.lastIndex=0;;){let r=Kh.exec(n),o=Kh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Dd(t,l===void 0?new tu(a,i,e):new nu(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new iu(a),Dd(t,f)),t=f}}}var Er=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);Iy(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Ud(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ly=37297,Dy=0;function Uy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var kd=new Xe;function ky(i){ut._getMatrix(kd,ut.workingColorSpace,i);let e=`mat3( ${kd.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case eo:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Fd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Uy(i.getShaderSource(e),a)}else return r}function Fy(i,e){let t=ky(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Ny={[Eh]:"Linear",[Ch]:"Reinhard",[Rh]:"Cineon",[Mo]:"ACESFilmic",[Ih]:"AgX",[Lh]:"Neutral",[Ph]:"Custom"};function Oy(i,e){let t=Ny[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ql=new F;function By(){ut.getLuminanceCoefficients(Ql);let i=Ql.x.toFixed(4),e=Ql.y.toFixed(4),t=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function Vy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Gy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ko(i){return i!==""}function Nd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Od(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Hy=/^[ \t]*#include +<([\w\d./]+)>/gm;function su(i){return i.replace(Hy,Xy)}var Wy=new Map;function Xy(i,e){let t=et[e];if(t===void 0){let n=Wy.get(e);if(n!==void 0)t=et[n],ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return su(t)}var qy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bd(i){return i.replace(qy,Yy)}function Yy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zd(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Zy={[Us]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function jy(i){return Zy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $y={[hs]:"ENVMAP_TYPE_CUBE",[ks]:"ENVMAP_TYPE_CUBE",[So]:"ENVMAP_TYPE_CUBE_UV"};function Jy(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":$y[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Ky={[ks]:"ENVMAP_MODE_REFRACTION"};function Qy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ky[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var e1={[ll]:"ENVMAP_BLENDING_MULTIPLY",[sd]:"ENVMAP_BLENDING_MIX",[rd]:"ENVMAP_BLENDING_ADD"};function t1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":e1[i.combine]||"ENVMAP_BLENDING_NONE"}function n1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function i1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=jy(t),l=Jy(t),h=Qy(t),f=t1(t),u=n1(t),d=zy(t),g=Vy(r),x=s.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ko).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ko).join(`
`),p.length>0&&(p+=`
`)):(m=[zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),p=[zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?et.tonemapping_pars_fragment:"",t.toneMapping!==ti?Oy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Fy("linearToOutputTexel",t.outputColorSpace),By(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ko).join(`
`)),o=su(o),o=Nd(o,t),o=Od(o,t),a=su(a),a=Nd(a,t),a=Od(a,t),o=Bd(o),a=Bd(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=_+m+o,b=_+p+a,A=Ud(s,s.VERTEX_SHADER,w),y=Ud(s,s.FRAGMENT_SHADER,b);s.attachShader(x,A),s.attachShader(x,y),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(C){if(i.debug.checkShaderErrors){let S=s.getProgramInfoLog(x)||"",R=s.getShaderInfoLog(A)||"",I=s.getShaderInfoLog(y)||"",D=S.trim(),L=R.trim(),k=I.trim(),O=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,y);else{let V=Fd(s,A,"vertex"),X=Fd(s,y,"fragment");Ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+V+`
`+X)}else D!==""?ke("WebGLProgram: Program Info Log:",D):(L===""||k==="")&&(B=!1);B&&(C.diagnostics={runnable:O,programLog:D,vertexShader:{log:L,prefix:m},fragmentShader:{log:k,prefix:p}})}s.deleteShader(A),s.deleteShader(y),v=new Er(s,x),M=Gy(s,x)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(x,Ly)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Dy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=y,this}var s1=0,ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ou(e),t.set(e,n)),n}},ou=class{constructor(e){this.id=s1++,this.code=e,this.usedTimes=0}};function r1(i){return i===fs||i===Po||i===Io}function o1(i,e,t,n,s,r){let o=new dr,a=new ru,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return c.add(v),v===0?"uv":`uv${v}`}function x(v,M,P,C,S,R){let I=C.fog,D=S.geometry,L=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=e.get(v.envMap||L,k),B=O&&O.mapping===So?O.image.height:null,V=d[v.type];v.precision!==null&&(u=n.getMaxPrecision(v.precision),u!==v.precision&&ke("WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));let X=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,te=X!==void 0?X.length:0,H=0;D.morphAttributes.position!==void 0&&(H=1),D.morphAttributes.normal!==void 0&&(H=2),D.morphAttributes.color!==void 0&&(H=3);let ee,se,z,Z;if(V){let De=bi[V];ee=De.vertexShader,se=De.fragmentShader}else{ee=v.vertexShader,se=v.fragmentShader;let De=a.getVertexShaderStage(v),Nt=a.getFragmentShaderStage(v);a.update(v,De,Nt),z=De.id,Z=Nt.id}let $=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),ae=S.isInstancedMesh===!0,he=S.isBatchedMesh===!0,Pe=!!v.map,me=!!v.matcap,re=!!O,ue=!!v.aoMap,ge=!!v.lightMap,Ee=!!v.bumpMap&&v.wireframe===!1,Re=!!v.normalMap,qe=!!v.displacementMap,Ze=!!v.emissiveMap,Fe=!!v.metalnessMap,Ke=!!v.roughnessMap,W=v.anisotropy>0,xt=v.clearcoat>0,rt=v.dispersion>0,N=v.iridescence>0,T=v.sheen>0,G=v.transmission>0,j=W&&!!v.anisotropyMap,ne=xt&&!!v.clearcoatMap,de=xt&&!!v.clearcoatNormalMap,xe=xt&&!!v.clearcoatRoughnessMap,oe=N&&!!v.iridescenceMap,ce=N&&!!v.iridescenceThicknessMap,be=T&&!!v.sheenColorMap,Oe=T&&!!v.sheenRoughnessMap,Me=!!v.specularMap,_e=!!v.specularColorMap,We=!!v.specularIntensityMap,je=G&&!!v.transmissionMap,it=G&&!!v.thicknessMap,q=!!v.gradientMap,ye=!!v.alphaMap,le=v.alphaTest>0,we=!!v.alphaHash,Ce=!!v.extensions,fe=ti;v.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(fe=i.toneMapping);let Ne={shaderID:V,shaderType:v.type,shaderName:v.name,vertexShader:ee,fragmentShader:se,defines:v.defines,customVertexShaderID:z,customFragmentShaderID:Z,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:he,batchingColor:he&&S._colorsTexture!==null,instancing:ae,instancingColor:ae&&S.instanceColor!==null,instancingMorph:ae&&S.morphTexture!==null,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Pe,matcap:me,envMap:re,envMapMode:re&&O.mapping,envMapCubeUVHeight:B,aoMap:ue,lightMap:ge,bumpMap:Ee,normalMap:Re,displacementMap:qe,emissiveMap:Ze,normalMapObjectSpace:Re&&v.normalMapType===cd,normalMapTangentSpace:Re&&v.normalMapType===Lo,packedNormalMap:Re&&v.normalMapType===Lo&&r1(v.normalMap.format),metalnessMap:Fe,roughnessMap:Ke,anisotropy:W,anisotropyMap:j,clearcoat:xt,clearcoatMap:ne,clearcoatNormalMap:de,clearcoatRoughnessMap:xe,dispersion:rt,iridescence:N,iridescenceMap:oe,iridescenceThicknessMap:ce,sheen:T,sheenColorMap:be,sheenRoughnessMap:Oe,specularMap:Me,specularColorMap:_e,specularIntensityMap:We,transmission:G,transmissionMap:je,thicknessMap:it,gradientMap:q,opaque:v.transparent===!1&&v.blending===Rs&&v.alphaToCoverage===!1,alphaMap:ye,alphaTest:le,alphaHash:we,combine:v.combine,mapUv:Pe&&g(v.map.channel),aoMapUv:ue&&g(v.aoMap.channel),lightMapUv:ge&&g(v.lightMap.channel),bumpMapUv:Ee&&g(v.bumpMap.channel),normalMapUv:Re&&g(v.normalMap.channel),displacementMapUv:qe&&g(v.displacementMap.channel),emissiveMapUv:Ze&&g(v.emissiveMap.channel),metalnessMapUv:Fe&&g(v.metalnessMap.channel),roughnessMapUv:Ke&&g(v.roughnessMap.channel),anisotropyMapUv:j&&g(v.anisotropyMap.channel),clearcoatMapUv:ne&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:de&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:be&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&g(v.sheenRoughnessMap.channel),specularMapUv:Me&&g(v.specularMap.channel),specularColorMapUv:_e&&g(v.specularColorMap.channel),specularIntensityMapUv:We&&g(v.specularIntensityMap.channel),transmissionMapUv:je&&g(v.transmissionMap.channel),thicknessMapUv:it&&g(v.thicknessMap.channel),alphaMapUv:ye&&g(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Re||W),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!D.attributes.uv&&(Pe||ye),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&Re===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:J,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:H,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:R.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:Pe&&v.map.isVideoTexture===!0&&ut.getTransfer(v.map.colorSpace)===_t,decodeVideoTextureEmissive:Ze&&v.emissiveMap.isVideoTexture===!0&&ut.getTransfer(v.emissiveMap.colorSpace)===_t,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Dt,flipSided:v.side===nn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ce&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&v.extensions.multiDraw===!0||he)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function m(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)M.push(P),M.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(p(M,v),_(M,v),M.push(i.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function p(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function _(v,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function w(v){let M=d[v.type],P;if(M){let C=bi[M];P=_d.clone(C.uniforms)}else P=v.uniforms;return P}function b(v,M){let P=h.get(M);return P!==void 0?++P.usedTimes:(P=new i1(i,M,v,s),l.push(P),h.set(M,P)),P}function A(v){if(--v.usedTimes===0){let M=l.indexOf(v);l[M]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function y(v){a.remove(v)}function E(){a.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:w,acquireProgram:b,releaseProgram:A,releaseShaderCache:y,programs:l,dispose:E}}function a1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function l1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Vd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,g,x,m,p){let _=i[e];return _===void 0?(_={id:u.id,object:u,geometry:d,material:g,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:p},i[e]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=g,_.materialVariant=o(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=m,_.group=p),e++,_}function c(u,d,g,x,m,p){let _=a(u,d,g,x,m,p);g.transmission>0?n.push(_):g.transparent===!0?s.push(_):t.push(_)}function l(u,d,g,x,m,p){let _=a(u,d,g,x,m,p);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function h(u,d,g){t.length>1&&t.sort(u||l1),n.length>1&&n.sort(d||Vd),s.length>1&&s.sort(d||Vd),g&&(t.reverse(),n.reverse(),s.reverse())}function f(){for(let u=e,d=i.length;u<d;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function c1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Gd,i.set(n,[o])):s>=r.length?(o=new Gd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function h1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new He};break;case"SpotLight":t={position:new F,direction:new F,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function u1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var f1=0;function d1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function p1(i){let e=new h1,t=u1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let s=new F,r=new Ve,o=new Ve;function a(l){let h=0,f=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,_=0,w=0,b=0,A=0,y=0,E=0;l.sort(d1);for(let M=0,P=l.length;M<P;M++){let C=l[M],S=C.color,R=C.intensity,I=C.distance,D=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===fs?D=C.shadow.map.texture:D=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=S.r*R,f+=S.g*R,u+=S.b*R;else if(C.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(C.sh.coefficients[L],R);E++}else if(C.isDirectionalLight){let L=e.get(C);if(L.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let k=C.shadow,O=t.get(C);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=D,n.directionalShadowMatrix[d]=C.shadow.matrix,_++}n.directional[d]=L,d++}else if(C.isSpotLight){let L=e.get(C);L.position.setFromMatrixPosition(C.matrixWorld),L.color.copy(S).multiplyScalar(R),L.distance=I,L.coneCos=Math.cos(C.angle),L.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),L.decay=C.decay,n.spot[x]=L;let k=C.shadow;if(C.map&&(n.spotLightMap[A]=C.map,A++,k.updateMatrices(C),C.castShadow&&y++),n.spotLightMatrix[x]=k.matrix,C.castShadow){let O=t.get(C);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=D,b++}x++}else if(C.isRectAreaLight){let L=e.get(C);L.color.copy(S).multiplyScalar(R),L.halfWidth.set(C.width*.5,0,0),L.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=L,m++}else if(C.isPointLight){let L=e.get(C);if(L.color.copy(C.color).multiplyScalar(C.intensity),L.distance=C.distance,L.decay=C.decay,C.castShadow){let k=C.shadow,O=t.get(C);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,O.shadowCameraNear=k.camera.near,O.shadowCameraFar=k.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=C.shadow.matrix,w++}n.point[g]=L,g++}else if(C.isHemisphereLight){let L=e.get(C);L.skyColor.copy(C.color).multiplyScalar(R),L.groundColor.copy(C.groundColor).multiplyScalar(R),n.hemi[p]=L,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let v=n.hash;(v.directionalLength!==d||v.pointLength!==g||v.spotLength!==x||v.rectAreaLength!==m||v.hemiLength!==p||v.numDirectionalShadows!==_||v.numPointShadows!==w||v.numSpotShadows!==b||v.numSpotMaps!==A||v.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=b+A-y,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=E,v.directionalLength=d,v.pointLength=g,v.spotLength=x,v.rectAreaLength=m,v.hemiLength=p,v.numDirectionalShadows=_,v.numPointShadows=w,v.numSpotShadows=b,v.numSpotMaps=A,v.numLightProbes=E,n.version=f1++)}function c(l,h){let f=0,u=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let w=l[p];if(w.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(w.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(w.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(w.width*.5,0,0),b.halfHeight.set(0,w.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let b=n.point[u];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),u++}else if(w.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Hd(i){let e=new p1(i),t=[],n=[],s=[];function r(u){f.camera=u,t.length=0,n.length=0,s.length=0}function o(u){t.push(u)}function a(u){n.push(u)}function c(u){s.push(u)}function l(){e.setup(t)}function h(u){e.setupView(t,u)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function m1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Hd(i),e.set(s,[a])):r>=o.length?(a=new Hd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var g1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,x1=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],y1=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Wd=new Ve,Uo=new F,Qh=new F;function b1(i,e,t){let n=new vr,s=new ve,r=new ve,o=new ot,a=new qa,c=new Ya,l={},h=t.maxTextureSize,f={[$n]:nn,[nn]:$n,[Dt]:Dt},u=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:g1,fragmentShader:v1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new yt;g.setAttribute("position",new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new dt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Us;let p=this.type;this.render=function(y,E,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Bf&&(ke("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Us);let M=i.getRenderTarget(),P=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),S=i.state;S.setBlending(xi),S.buffers.depth.getReversed()===!0?S.buffers.color.setClear(0,0,0,0):S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);let R=p!==this.type;R&&E.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(D=>D.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,D=y.length;I<D;I++){let L=y[I],k=L.shadow;if(k===void 0){ke("WebGLShadowMap:",L,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let O=k.getFrameExtents();s.multiply(O),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,k.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=B,k.map===null||R===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Mr){if(L.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Pn(s.x,s.y,{format:fs,type:_n,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),k.map.texture.name=L.name+".shadowMap",k.map.depthTexture=new ki(s.x,s.y,Qt),k.map.depthTexture.name=L.name+".shadowMapDepth",k.map.depthTexture.format=di,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Kt,k.map.depthTexture.magFilter=Kt}else L.isPointLight?(k.map=new ec(s.x),k.map.depthTexture=new Oa(s.x,ni)):(k.map=new Pn(s.x,s.y),k.map.depthTexture=new ki(s.x,s.y,ni)),k.map.depthTexture.name=L.name+".shadowMap",k.map.depthTexture.format=di,this.type===Us?(k.map.depthTexture.compareFunction=B?$l:jl,k.map.depthTexture.minFilter=Ct,k.map.depthTexture.magFilter=Ct):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Kt,k.map.depthTexture.magFilter=Kt);k.camera.updateProjectionMatrix()}let V=k.map.isWebGLCubeRenderTarget?6:1;for(let X=0;X<V;X++){if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,X),i.clear();else{X===0&&(i.setRenderTarget(k.map),i.clear());let te=k.getViewport(X);o.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),S.viewport(o)}if(L.isPointLight){let te=k.camera,H=k.matrix,ee=L.distance||te.far;ee!==te.far&&(te.far=ee,te.updateProjectionMatrix()),Uo.setFromMatrixPosition(L.matrixWorld),te.position.copy(Uo),Qh.copy(te.position),Qh.add(x1[X]),te.up.copy(y1[X]),te.lookAt(Qh),te.updateMatrixWorld(),H.makeTranslation(-Uo.x,-Uo.y,-Uo.z),Wd.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Wd,te.coordinateSystem,te.reversedDepth)}else k.updateMatrices(L);n=k.getFrustum(),b(E,v,k.camera,L,this.type)}k.isPointLightShadow!==!0&&this.type===Mr&&_(k,v),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,P,C)};function _(y,E){let v=e.update(x);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Pn(s.x,s.y,{format:fs,type:_n})),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value=y.mapSize,u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(E,null,v,u,x,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(E,null,v,d,x,null)}function w(y,E,v,M){let P=null,C=v.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(C!==void 0)P=C;else if(P=v.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let S=P.uuid,R=E.uuid,I=l[S];I===void 0&&(I={},l[S]=I);let D=I[R];D===void 0&&(D=P.clone(),I[R]=D,E.addEventListener("dispose",A)),P=D}if(P.visible=E.visible,P.wireframe=E.wireframe,M===Mr?P.side=E.shadowSide!==null?E.shadowSide:E.side:P.side=E.shadowSide!==null?E.shadowSide:f[E.side],P.alphaMap=E.alphaMap,P.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,P.map=E.map,P.clipShadows=E.clipShadows,P.clippingPlanes=E.clippingPlanes,P.clipIntersection=E.clipIntersection,P.displacementMap=E.displacementMap,P.displacementScale=E.displacementScale,P.displacementBias=E.displacementBias,P.wireframeLinewidth=E.wireframeLinewidth,P.linewidth=E.linewidth,v.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let S=i.properties.get(P);S.light=v}return P}function b(y,E,v,M,P){if(y.visible===!1)return;if(y.layers.test(E.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&P===Mr)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,y.matrixWorld);let R=e.update(y),I=y.material;if(Array.isArray(I)){let D=R.groups;for(let L=0,k=D.length;L<k;L++){let O=D[L],B=I[O.materialIndex];if(B&&B.visible){let V=w(y,B,M,P);y.onBeforeShadow(i,y,E,v,R,V,O),i.renderBufferDirect(v,null,R,V,y,O),y.onAfterShadow(i,y,E,v,R,V,O)}}}else if(I.visible){let D=w(y,I,M,P);y.onBeforeShadow(i,y,E,v,R,D,null),i.renderBufferDirect(v,null,R,D,y,null),y.onAfterShadow(i,y,E,v,R,D,null)}}let S=y.children;for(let R=0,I=S.length;R<I;R++)b(S[R],E,v,M,P)}function A(y){y.target.removeEventListener("dispose",A);for(let v in l){let M=l[v],P=y.target.uuid;P in M&&(M[P].dispose(),delete M[P])}}}function _1(i,e){function t(){let q=!1,ye=new ot,le=null,we=new ot(0,0,0,0);return{setMask:function(Ce){le!==Ce&&!q&&(i.colorMask(Ce,Ce,Ce,Ce),le=Ce)},setLocked:function(Ce){q=Ce},setClear:function(Ce,fe,Ne,De,Nt){Nt===!0&&(Ce*=De,fe*=De,Ne*=De),ye.set(Ce,fe,Ne,De),we.equals(ye)===!1&&(i.clearColor(Ce,fe,Ne,De),we.copy(ye))},reset:function(){q=!1,le=null,we.set(-1,0,0,0)}}}function n(){let q=!1,ye=!1,le=null,we=null,Ce=null;return{setReversed:function(fe){if(ye!==fe){let Ne=e.get("EXT_clip_control");fe?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),ye=fe;let De=Ce;Ce=null,this.setClear(De)}},getReversed:function(){return ye},setTest:function(fe){fe?$(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(fe){le!==fe&&!q&&(i.depthMask(fe),le=fe)},setFunc:function(fe){if(ye&&(fe=yd[fe]),we!==fe){switch(fe){case Ma:i.depthFunc(i.NEVER);break;case Sa:i.depthFunc(i.ALWAYS);break;case Aa:i.depthFunc(i.LESS);break;case Ps:i.depthFunc(i.LEQUAL);break;case Ta:i.depthFunc(i.EQUAL);break;case Ea:i.depthFunc(i.GEQUAL);break;case Ca:i.depthFunc(i.GREATER);break;case Ra:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=fe}},setLocked:function(fe){q=fe},setClear:function(fe){Ce!==fe&&(Ce=fe,ye&&(fe=1-fe),i.clearDepth(fe))},reset:function(){q=!1,le=null,we=null,Ce=null,ye=!1}}}function s(){let q=!1,ye=null,le=null,we=null,Ce=null,fe=null,Ne=null,De=null,Nt=null;return{setTest:function(It){q||(It?$(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(It){ye!==It&&!q&&(i.stencilMask(It),ye=It)},setFunc:function(It,li,ci){(le!==It||we!==li||Ce!==ci)&&(i.stencilFunc(It,li,ci),le=It,we=li,Ce=ci)},setOp:function(It,li,ci){(fe!==It||Ne!==li||De!==ci)&&(i.stencilOp(It,li,ci),fe=It,Ne=li,De=ci)},setLocked:function(It){q=It},setClear:function(It){Nt!==It&&(i.clearStencil(It),Nt=It)},reset:function(){q=!1,ye=null,le=null,we=null,Ce=null,fe=null,Ne=null,De=null,Nt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},u={},d=new WeakMap,g=[],x=null,m=!1,p=null,_=null,w=null,b=null,A=null,y=null,E=null,v=new He(0,0,0),M=0,P=!1,C=null,S=null,R=null,I=null,D=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,O=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=O>=1):B.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=O>=2);let V=null,X={},te=i.getParameter(i.SCISSOR_BOX),H=i.getParameter(i.VIEWPORT),ee=new ot().fromArray(te),se=new ot().fromArray(H);function z(q,ye,le,we){let Ce=new Uint8Array(4),fe=i.createTexture();i.bindTexture(q,fe),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<le;Ne++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(ye+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return fe}let Z={};Z[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(Ps),Ee(!1),Re(Mh),$(i.CULL_FACE),ue(xi);function $(q){h[q]!==!0&&(i.enable(q),h[q]=!0)}function J(q){h[q]!==!1&&(i.disable(q),h[q]=!1)}function ae(q,ye){return u[q]!==ye?(i.bindFramebuffer(q,ye),u[q]=ye,q===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ye),q===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function he(q,ye){let le=g,we=!1;if(q){le=d.get(ye),le===void 0&&(le=[],d.set(ye,le));let Ce=q.textures;if(le.length!==Ce.length||le[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Ne=Ce.length;fe<Ne;fe++)le[fe]=i.COLOR_ATTACHMENT0+fe;le.length=Ce.length,we=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,we=!0);we&&i.drawBuffers(le)}function Pe(q){return x!==q?(i.useProgram(q),x=q,!0):!1}let me={[es]:i.FUNC_ADD,[Vf]:i.FUNC_SUBTRACT,[Gf]:i.FUNC_REVERSE_SUBTRACT};me[Hf]=i.MIN,me[Wf]=i.MAX;let re={[Xf]:i.ZERO,[qf]:i.ONE,[Yf]:i.SRC_COLOR,[_a]:i.SRC_ALPHA,[Qf]:i.SRC_ALPHA_SATURATE,[Jf]:i.DST_COLOR,[jf]:i.DST_ALPHA,[Zf]:i.ONE_MINUS_SRC_COLOR,[wa]:i.ONE_MINUS_SRC_ALPHA,[Kf]:i.ONE_MINUS_DST_COLOR,[$f]:i.ONE_MINUS_DST_ALPHA,[ed]:i.CONSTANT_COLOR,[td]:i.ONE_MINUS_CONSTANT_COLOR,[nd]:i.CONSTANT_ALPHA,[id]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(q,ye,le,we,Ce,fe,Ne,De,Nt,It){if(q===xi){m===!0&&(J(i.BLEND),m=!1);return}if(m===!1&&($(i.BLEND),m=!0),q!==zf){if(q!==p||It!==P){if((_!==es||A!==es)&&(i.blendEquation(i.FUNC_ADD),_=es,A=es),It)switch(q){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sh:i.blendFunc(i.ONE,i.ONE);break;case Ah:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Th:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ye("WebGLState: Invalid blending: ",q);break}else switch(q){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ah:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Th:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",q);break}w=null,b=null,y=null,E=null,v.set(0,0,0),M=0,p=q,P=It}return}Ce=Ce||ye,fe=fe||le,Ne=Ne||we,(ye!==_||Ce!==A)&&(i.blendEquationSeparate(me[ye],me[Ce]),_=ye,A=Ce),(le!==w||we!==b||fe!==y||Ne!==E)&&(i.blendFuncSeparate(re[le],re[we],re[fe],re[Ne]),w=le,b=we,y=fe,E=Ne),(De.equals(v)===!1||Nt!==M)&&(i.blendColor(De.r,De.g,De.b,Nt),v.copy(De),M=Nt),p=q,P=!1}function ge(q,ye){q.side===Dt?J(i.CULL_FACE):$(i.CULL_FACE);let le=q.side===nn;ye&&(le=!le),Ee(le),q.blending===Rs&&q.transparent===!1?ue(xi):ue(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let we=q.stencilWrite;a.setTest(we),we&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Ze(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(q){C!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),C=q)}function Re(q){q!==Nf?($(i.CULL_FACE),q!==S&&(q===Mh?i.cullFace(i.BACK):q===Of?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),S=q}function qe(q){q!==R&&(k&&i.lineWidth(q),R=q)}function Ze(q,ye,le){q?($(i.POLYGON_OFFSET_FILL),(I!==ye||D!==le)&&(I=ye,D=le,o.getReversed()&&(ye=-ye),i.polygonOffset(ye,le))):J(i.POLYGON_OFFSET_FILL)}function Fe(q){q?$(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function Ke(q){q===void 0&&(q=i.TEXTURE0+L-1),V!==q&&(i.activeTexture(q),V=q)}function W(q,ye,le){le===void 0&&(V===null?le=i.TEXTURE0+L-1:le=V);let we=X[le];we===void 0&&(we={type:void 0,texture:void 0},X[le]=we),(we.type!==q||we.texture!==ye)&&(V!==le&&(i.activeTexture(le),V=le),i.bindTexture(q,ye||Z[q]),we.type=q,we.texture=ye)}function xt(){let q=X[V];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function rt(){try{i.compressedTexImage2D(...arguments)}catch(q){Ye("WebGLState:",q)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(q){Ye("WebGLState:",q)}}function T(){try{i.texSubImage2D(...arguments)}catch(q){Ye("WebGLState:",q)}}function G(){try{i.texSubImage3D(...arguments)}catch(q){Ye("WebGLState:",q)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(q){Ye("WebGLState:",q)}}function ne(){try{i.compressedTexSubImage3D(...arguments)}catch(q){Ye("WebGLState:",q)}}function de(){try{i.texStorage2D(...arguments)}catch(q){Ye("WebGLState:",q)}}function xe(){try{i.texStorage3D(...arguments)}catch(q){Ye("WebGLState:",q)}}function oe(){try{i.texImage2D(...arguments)}catch(q){Ye("WebGLState:",q)}}function ce(){try{i.texImage3D(...arguments)}catch(q){Ye("WebGLState:",q)}}function be(q){return f[q]!==void 0?f[q]:i.getParameter(q)}function Oe(q,ye){f[q]!==ye&&(i.pixelStorei(q,ye),f[q]=ye)}function Me(q){ee.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),ee.copy(q))}function _e(q){se.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),se.copy(q))}function We(q,ye){let le=l.get(ye);le===void 0&&(le=new WeakMap,l.set(ye,le));let we=le.get(q);we===void 0&&(we=i.getUniformBlockIndex(ye,q.name),le.set(q,we))}function je(q,ye){let we=l.get(ye).get(q);c.get(ye)!==we&&(i.uniformBlockBinding(ye,we,q.__bindingPointIndex),c.set(ye,we))}function it(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},V=null,X={},u={},d=new WeakMap,g=[],x=null,m=!1,p=null,_=null,w=null,b=null,A=null,y=null,E=null,v=new He(0,0,0),M=0,P=!1,C=null,S=null,R=null,I=null,D=null,ee.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:J,bindFramebuffer:ae,drawBuffers:he,useProgram:Pe,setBlending:ue,setMaterial:ge,setFlipSided:Ee,setCullFace:Re,setLineWidth:qe,setPolygonOffset:Ze,setScissorTest:Fe,activeTexture:Ke,bindTexture:W,unbindTexture:xt,compressedTexImage2D:rt,compressedTexImage3D:N,texImage2D:oe,texImage3D:ce,pixelStorei:Oe,getParameter:be,updateUBOMapping:We,uniformBlockBinding:je,texStorage2D:de,texStorage3D:xe,texSubImage2D:T,texSubImage3D:G,compressedTexSubImage2D:j,compressedTexSubImage3D:ne,scissor:Me,viewport:_e,reset:it}}function w1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ve,h=new WeakMap,f=new Set,u,d=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,T){return g?new OffscreenCanvas(N,T):cr("canvas")}function m(N,T,G){let j=1,ne=rt(N);if((ne.width>G||ne.height>G)&&(j=G/Math.max(ne.width,ne.height)),j<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let de=Math.floor(j*ne.width),xe=Math.floor(j*ne.height);u===void 0&&(u=x(de,xe));let oe=T?x(de,xe):u;return oe.width=de,oe.height=xe,oe.getContext("2d").drawImage(N,0,0,de,xe),ke("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+de+"x"+xe+")."),oe}else return"data"in N&&ke("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),N;return N}function p(N){return N.generateMipmaps}function _(N){i.generateMipmap(N)}function w(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(N,T,G,j,ne,de=!1){if(N!==null){if(i[N]!==void 0)return i[N];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let xe;j&&(xe=e.get("EXT_texture_norm16"),xe||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=T;if(T===i.RED&&(G===i.FLOAT&&(oe=i.R32F),G===i.HALF_FLOAT&&(oe=i.R16F),G===i.UNSIGNED_BYTE&&(oe=i.R8),G===i.UNSIGNED_SHORT&&xe&&(oe=xe.R16_EXT),G===i.SHORT&&xe&&(oe=xe.R16_SNORM_EXT)),T===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(oe=i.R8UI),G===i.UNSIGNED_SHORT&&(oe=i.R16UI),G===i.UNSIGNED_INT&&(oe=i.R32UI),G===i.BYTE&&(oe=i.R8I),G===i.SHORT&&(oe=i.R16I),G===i.INT&&(oe=i.R32I)),T===i.RG&&(G===i.FLOAT&&(oe=i.RG32F),G===i.HALF_FLOAT&&(oe=i.RG16F),G===i.UNSIGNED_BYTE&&(oe=i.RG8),G===i.UNSIGNED_SHORT&&xe&&(oe=xe.RG16_EXT),G===i.SHORT&&xe&&(oe=xe.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(oe=i.RG8UI),G===i.UNSIGNED_SHORT&&(oe=i.RG16UI),G===i.UNSIGNED_INT&&(oe=i.RG32UI),G===i.BYTE&&(oe=i.RG8I),G===i.SHORT&&(oe=i.RG16I),G===i.INT&&(oe=i.RG32I)),T===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),G===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),G===i.UNSIGNED_INT&&(oe=i.RGB32UI),G===i.BYTE&&(oe=i.RGB8I),G===i.SHORT&&(oe=i.RGB16I),G===i.INT&&(oe=i.RGB32I)),T===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),G===i.UNSIGNED_INT&&(oe=i.RGBA32UI),G===i.BYTE&&(oe=i.RGBA8I),G===i.SHORT&&(oe=i.RGBA16I),G===i.INT&&(oe=i.RGBA32I)),T===i.RGB&&(G===i.UNSIGNED_SHORT&&xe&&(oe=xe.RGB16_EXT),G===i.SHORT&&xe&&(oe=xe.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),T===i.RGBA){let ce=de?eo:ut.getTransfer(ne);G===i.FLOAT&&(oe=i.RGBA32F),G===i.HALF_FLOAT&&(oe=i.RGBA16F),G===i.UNSIGNED_BYTE&&(oe=ce===_t?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&xe&&(oe=xe.RGBA16_EXT),G===i.SHORT&&xe&&(oe=xe.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function A(N,T){let G;return N?T===null||T===ni||T===Ar?G=i.DEPTH24_STENCIL8:T===Qt?G=i.DEPTH32F_STENCIL8:T===Sr&&(G=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ni||T===Ar?G=i.DEPTH_COMPONENT24:T===Qt?G=i.DEPTH_COMPONENT32F:T===Sr&&(G=i.DEPTH_COMPONENT16),G}function y(N,T){return p(N)===!0||N.isFramebufferTexture&&N.minFilter!==Kt&&N.minFilter!==Ct?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function E(N){let T=N.target;T.removeEventListener("dispose",E),M(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&f.delete(T)}function v(N){let T=N.target;T.removeEventListener("dispose",v),C(T)}function M(N){let T=n.get(N);if(T.__webglInit===void 0)return;let G=N.source,j=d.get(G);if(j){let ne=j[T.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&P(N),Object.keys(j).length===0&&d.delete(G)}n.remove(N)}function P(N){let T=n.get(N);i.deleteTexture(T.__webglTexture);let G=N.source,j=d.get(G);delete j[T.__cacheKey],o.memory.textures--}function C(N){let T=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let ne=0;ne<T.__webglFramebuffer[j].length;ne++)i.deleteFramebuffer(T.__webglFramebuffer[j][ne]);else i.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)i.deleteFramebuffer(T.__webglFramebuffer[j]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let G=N.textures;for(let j=0,ne=G.length;j<ne;j++){let de=n.get(G[j]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),o.memory.textures--),n.remove(G[j])}n.remove(N)}let S=0;function R(){S=0}function I(){return S}function D(N){S=N}function L(){let N=S;return N>=s.maxTextures&&ke("WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),S+=1,N}function k(N){let T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function O(N,T){let G=n.get(N);if(N.isVideoTexture&&W(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&G.__version!==N.version){let j=N.image;if(j===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{J(G,N,T);return}}else N.isExternalTexture&&(G.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+T)}function B(N,T){let G=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&G.__version!==N.version){J(G,N,T);return}else N.isExternalTexture&&(G.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+T)}function V(N,T){let G=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&G.__version!==N.version){J(G,N,T);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+T)}function X(N,T){let G=n.get(N);if(N.isCubeDepthTexture!==!0&&N.version>0&&G.__version!==N.version){ae(G,N,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+T)}let te={[Jn]:i.REPEAT,[Bn]:i.CLAMP_TO_EDGE,[Pa]:i.MIRRORED_REPEAT},H={[Kt]:i.NEAREST,[ad]:i.NEAREST_MIPMAP_NEAREST,[Ao]:i.NEAREST_MIPMAP_LINEAR,[Ct]:i.LINEAR,[ul]:i.LINEAR_MIPMAP_NEAREST,[Dn]:i.LINEAR_MIPMAP_LINEAR},ee={[hd]:i.NEVER,[md]:i.ALWAYS,[ud]:i.LESS,[jl]:i.LEQUAL,[fd]:i.EQUAL,[$l]:i.GEQUAL,[dd]:i.GREATER,[pd]:i.NOTEQUAL};function se(N,T){if(T.type===Qt&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Ct||T.magFilter===ul||T.magFilter===Ao||T.magFilter===Dn||T.minFilter===Ct||T.minFilter===ul||T.minFilter===Ao||T.minFilter===Dn)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,te[T.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,te[T.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,te[T.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,H[T.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,H[T.minFilter]),T.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,ee[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Kt||T.minFilter!==Ao&&T.minFilter!==Dn||T.type===Qt&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function z(N,T){let G=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",E));let j=T.source,ne=d.get(j);ne===void 0&&(ne={},d.set(j,ne));let de=k(T);if(de!==N.__cacheKey){ne[de]===void 0&&(ne[de]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ne[de].usedTimes++;let xe=ne[N.__cacheKey];xe!==void 0&&(ne[N.__cacheKey].usedTimes--,xe.usedTimes===0&&P(T)),N.__cacheKey=de,N.__webglTexture=ne[de].texture}return G}function Z(N,T,G){return Math.floor(Math.floor(N/G)/T)}function $(N,T,G,j){let de=N.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,G,j,T.data);else{de.sort((Oe,Me)=>Oe.start-Me.start);let xe=0;for(let Oe=1;Oe<de.length;Oe++){let Me=de[xe],_e=de[Oe],We=Me.start+Me.count,je=Z(_e.start,T.width,4),it=Z(Me.start,T.width,4);_e.start<=We+1&&je===it&&Z(_e.start+_e.count-1,T.width,4)===je?Me.count=Math.max(Me.count,_e.start+_e.count-Me.start):(++xe,de[xe]=_e)}de.length=xe+1;let oe=t.getParameter(i.UNPACK_ROW_LENGTH),ce=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Oe=0,Me=de.length;Oe<Me;Oe++){let _e=de[Oe],We=Math.floor(_e.start/4),je=Math.ceil(_e.count/4),it=We%T.width,q=Math.floor(We/T.width),ye=je,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,it),t.pixelStorei(i.UNPACK_SKIP_ROWS,q),t.texSubImage2D(i.TEXTURE_2D,0,it,q,ye,le,G,j,T.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,oe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function J(N,T,G){let j=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(j=i.TEXTURE_3D);let ne=z(N,T),de=T.source;t.bindTexture(j,N.__webglTexture,i.TEXTURE0+G);let xe=n.get(de);if(de.version!==xe.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let le=ut.getPrimaries(ut.workingColorSpace),we=T.colorSpace===Fi?null:ut.getPrimaries(T.colorSpace),Ce=T.colorSpace===Fi||le===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ce=m(T.image,!1,s.maxTextureSize);ce=xt(T,ce);let be=r.convert(T.format,T.colorSpace),Oe=r.convert(T.type),Me=b(T.internalFormat,be,Oe,T.normalized,T.colorSpace,T.isVideoTexture);se(j,T);let _e,We=T.mipmaps,je=T.isVideoTexture!==!0,it=xe.__version===void 0||ne===!0,q=de.dataReady,ye=y(T,ce);if(T.isDepthTexture)Me=A(T.format===us,T.type),it&&(je?t.texStorage2D(i.TEXTURE_2D,1,Me,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Me,ce.width,ce.height,0,be,Oe,null));else if(T.isDataTexture)if(We.length>0){je&&it&&t.texStorage2D(i.TEXTURE_2D,ye,Me,We[0].width,We[0].height);for(let le=0,we=We.length;le<we;le++)_e=We[le],je?q&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,_e.width,_e.height,be,Oe,_e.data):t.texImage2D(i.TEXTURE_2D,le,Me,_e.width,_e.height,0,be,Oe,_e.data);T.generateMipmaps=!1}else je?(it&&t.texStorage2D(i.TEXTURE_2D,ye,Me,ce.width,ce.height),q&&$(T,ce,be,Oe)):t.texImage2D(i.TEXTURE_2D,0,Me,ce.width,ce.height,0,be,Oe,ce.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){je&&it&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Me,We[0].width,We[0].height,ce.depth);for(let le=0,we=We.length;le<we;le++)if(_e=We[le],T.format!==pn)if(be!==null)if(je){if(q)if(T.layerUpdates.size>0){let Ce=Yh(_e.width,_e.height,T.format,T.type);for(let fe of T.layerUpdates){let Ne=_e.data.subarray(fe*Ce/_e.data.BYTES_PER_ELEMENT,(fe+1)*Ce/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,fe,_e.width,_e.height,1,be,Ne)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,_e.width,_e.height,ce.depth,be,_e.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,Me,_e.width,_e.height,ce.depth,0,_e.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?q&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,_e.width,_e.height,ce.depth,be,Oe,_e.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,Me,_e.width,_e.height,ce.depth,0,be,Oe,_e.data)}else{je&&it&&t.texStorage2D(i.TEXTURE_2D,ye,Me,We[0].width,We[0].height);for(let le=0,we=We.length;le<we;le++)_e=We[le],T.format!==pn?be!==null?je?q&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,_e.width,_e.height,be,_e.data):t.compressedTexImage2D(i.TEXTURE_2D,le,Me,_e.width,_e.height,0,_e.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?q&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,_e.width,_e.height,be,Oe,_e.data):t.texImage2D(i.TEXTURE_2D,le,Me,_e.width,_e.height,0,be,Oe,_e.data)}else if(T.isDataArrayTexture)if(je){if(it&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Me,ce.width,ce.height,ce.depth),q)if(T.layerUpdates.size>0){let le=Yh(ce.width,ce.height,T.format,T.type);for(let we of T.layerUpdates){let Ce=ce.data.subarray(we*le/ce.data.BYTES_PER_ELEMENT,(we+1)*le/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,we,ce.width,ce.height,1,be,Oe,Ce)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,be,Oe,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Me,ce.width,ce.height,ce.depth,0,be,Oe,ce.data);else if(T.isData3DTexture)je?(it&&t.texStorage3D(i.TEXTURE_3D,ye,Me,ce.width,ce.height,ce.depth),q&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,be,Oe,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Me,ce.width,ce.height,ce.depth,0,be,Oe,ce.data);else if(T.isFramebufferTexture){if(it)if(je)t.texStorage2D(i.TEXTURE_2D,ye,Me,ce.width,ce.height);else{let le=ce.width,we=ce.height;for(let Ce=0;Ce<ye;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,Me,le,we,0,be,Oe,null),le>>=1,we>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let le=i.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),ce.parentNode!==le){le.appendChild(ce),f.add(T),le.onpaint=we=>{let Ce=we.changedElements;for(let fe of f)Ce.includes(fe.image)&&(fe.needsUpdate=!0)},le.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ce);else{let Ce=i.RGBA,fe=i.RGBA,Ne=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ce,fe,Ne,ce)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(We.length>0){if(je&&it){let le=rt(We[0]);t.texStorage2D(i.TEXTURE_2D,ye,Me,le.width,le.height)}for(let le=0,we=We.length;le<we;le++)_e=We[le],je?q&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,be,Oe,_e):t.texImage2D(i.TEXTURE_2D,le,Me,be,Oe,_e);T.generateMipmaps=!1}else if(je){if(it){let le=rt(ce);t.texStorage2D(i.TEXTURE_2D,ye,Me,le.width,le.height)}q&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Oe,ce)}else t.texImage2D(i.TEXTURE_2D,0,Me,be,Oe,ce);p(T)&&_(j),xe.__version=de.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function ae(N,T,G){if(T.image.length!==6)return;let j=z(N,T),ne=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+G);let de=n.get(ne);if(ne.version!==de.__version||j===!0){t.activeTexture(i.TEXTURE0+G);let xe=ut.getPrimaries(ut.workingColorSpace),oe=T.colorSpace===Fi?null:ut.getPrimaries(T.colorSpace),ce=T.colorSpace===Fi||xe===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let be=T.isCompressedTexture||T.image[0].isCompressedTexture,Oe=T.image[0]&&T.image[0].isDataTexture,Me=[];for(let fe=0;fe<6;fe++)!be&&!Oe?Me[fe]=m(T.image[fe],!0,s.maxCubemapSize):Me[fe]=Oe?T.image[fe].image:T.image[fe],Me[fe]=xt(T,Me[fe]);let _e=Me[0],We=r.convert(T.format,T.colorSpace),je=r.convert(T.type),it=b(T.internalFormat,We,je,T.normalized,T.colorSpace),q=T.isVideoTexture!==!0,ye=de.__version===void 0||j===!0,le=ne.dataReady,we=y(T,_e);se(i.TEXTURE_CUBE_MAP,T);let Ce;if(be){q&&ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,it,_e.width,_e.height);for(let fe=0;fe<6;fe++){Ce=Me[fe].mipmaps;for(let Ne=0;Ne<Ce.length;Ne++){let De=Ce[Ne];T.format!==pn?We!==null?q?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne,0,0,De.width,De.height,We,De.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne,it,De.width,De.height,0,De.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne,0,0,De.width,De.height,We,je,De.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne,it,De.width,De.height,0,We,je,De.data)}}}else{if(Ce=T.mipmaps,q&&ye){Ce.length>0&&we++;let fe=rt(Me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,it,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(Oe){q?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Me[fe].width,Me[fe].height,We,je,Me[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,it,Me[fe].width,Me[fe].height,0,We,je,Me[fe].data);for(let Ne=0;Ne<Ce.length;Ne++){let Nt=Ce[Ne].image[fe].image;q?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne+1,0,0,Nt.width,Nt.height,We,je,Nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne+1,it,Nt.width,Nt.height,0,We,je,Nt.data)}}else{q?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,We,je,Me[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,it,We,je,Me[fe]);for(let Ne=0;Ne<Ce.length;Ne++){let De=Ce[Ne];q?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne+1,0,0,We,je,De.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne+1,it,We,je,De.image[fe])}}}p(T)&&_(i.TEXTURE_CUBE_MAP),de.__version=ne.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function he(N,T,G,j,ne,de){let xe=r.convert(G.format,G.colorSpace),oe=r.convert(G.type),ce=b(G.internalFormat,xe,oe,G.normalized,G.colorSpace),be=n.get(T),Oe=n.get(G);if(Oe.__renderTarget=T,!be.__hasExternalTextures){let Me=Math.max(1,T.width>>de),_e=Math.max(1,T.height>>de);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,de,ce,Me,_e,T.depth,0,xe,oe,null):t.texImage2D(ne,de,ce,Me,_e,0,xe,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),Ke(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,ne,Oe.__webglTexture,0,Fe(T)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,ne,Oe.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(N,T,G){if(i.bindRenderbuffer(i.RENDERBUFFER,N),T.depthBuffer){let j=T.depthTexture,ne=j&&j.isDepthTexture?j.type:null,de=A(T.stencilBuffer,ne),xe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ke(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(T),de,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(T),de,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,de,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,N)}else{let j=T.textures;for(let ne=0;ne<j.length;ne++){let de=j[ne],xe=r.convert(de.format,de.colorSpace),oe=r.convert(de.type),ce=b(de.internalFormat,xe,oe,de.normalized,de.colorSpace);Ke(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(T),ce,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(T),ce,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ce,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function me(N,T,G){let j=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(T.depthTexture);if(ne.__renderTarget=T,(!ne.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),j){if(ne.__webglInit===void 0&&(ne.__webglInit=!0,T.depthTexture.addEventListener("dispose",E)),ne.__webglTexture===void 0){ne.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),se(i.TEXTURE_CUBE_MAP,T.depthTexture);let be=r.convert(T.depthTexture.format),Oe=r.convert(T.depthTexture.type),Me;T.depthTexture.format===di?Me=i.DEPTH_COMPONENT24:T.depthTexture.format===us&&(Me=i.DEPTH24_STENCIL8);for(let _e=0;_e<6;_e++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Me,T.width,T.height,0,be,Oe,null)}}else O(T.depthTexture,0);let de=ne.__webglTexture,xe=Fe(T),oe=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ce=T.depthTexture.format===us?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===di)Ke(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,oe,de,0,xe):i.framebufferTexture2D(i.FRAMEBUFFER,ce,oe,de,0);else if(T.depthTexture.format===us)Ke(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,oe,de,0,xe):i.framebufferTexture2D(i.FRAMEBUFFER,ce,oe,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(N){let T=n.get(N),G=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){let j=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),j){let ne=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,j.removeEventListener("dispose",ne)};j.addEventListener("dispose",ne),T.__depthDisposeCallback=ne}T.__boundDepthTexture=j}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let j=0;j<6;j++)me(T.__webglFramebuffer[j],N,j);else{let j=N.texture.mipmaps;j&&j.length>0?me(T.__webglFramebuffer[0],N,0):me(T.__webglFramebuffer,N,0)}else if(G){T.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[j]),T.__webglDepthbuffer[j]===void 0)T.__webglDepthbuffer[j]=i.createRenderbuffer(),Pe(T.__webglDepthbuffer[j],N,!1);else{let ne=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=T.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,de)}}else{let j=N.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Pe(T.__webglDepthbuffer,N,!1);else{let ne=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,de)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(N,T,G){let j=n.get(N);T!==void 0&&he(j.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&re(N)}function ge(N){let T=N.texture,G=n.get(N),j=n.get(T);N.addEventListener("dispose",v);let ne=N.textures,de=N.isWebGLCubeRenderTarget===!0,xe=ne.length>1;if(xe||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=T.version,o.memory.textures++),de){G.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[oe]=[];for(let ce=0;ce<T.mipmaps.length;ce++)G.__webglFramebuffer[oe][ce]=i.createFramebuffer()}else G.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let oe=0;oe<T.mipmaps.length;oe++)G.__webglFramebuffer[oe]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(xe)for(let oe=0,ce=ne.length;oe<ce;oe++){let be=n.get(ne[oe]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&Ke(N)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let oe=0;oe<ne.length;oe++){let ce=ne[oe];G.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[oe]);let be=r.convert(ce.format,ce.colorSpace),Oe=r.convert(ce.type),Me=b(ce.internalFormat,be,Oe,ce.normalized,ce.colorSpace,N.isXRRenderTarget===!0),_e=Fe(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,Me,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,G.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Pe(G.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),se(i.TEXTURE_CUBE_MAP,T);for(let oe=0;oe<6;oe++)if(T.mipmaps&&T.mipmaps.length>0)for(let ce=0;ce<T.mipmaps.length;ce++)he(G.__webglFramebuffer[oe][ce],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ce);else he(G.__webglFramebuffer[oe],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);p(T)&&_(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let oe=0,ce=ne.length;oe<ce;oe++){let be=ne[oe],Oe=n.get(be),Me=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Me=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Me,Oe.__webglTexture),se(Me,be),he(G.__webglFramebuffer,N,be,i.COLOR_ATTACHMENT0+oe,Me,0),p(be)&&_(Me)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(oe=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,j.__webglTexture),se(oe,T),T.mipmaps&&T.mipmaps.length>0)for(let ce=0;ce<T.mipmaps.length;ce++)he(G.__webglFramebuffer[ce],N,T,i.COLOR_ATTACHMENT0,oe,ce);else he(G.__webglFramebuffer,N,T,i.COLOR_ATTACHMENT0,oe,0);p(T)&&_(oe),t.unbindTexture()}N.depthBuffer&&re(N)}function Ee(N){let T=N.textures;for(let G=0,j=T.length;G<j;G++){let ne=T[G];if(p(ne)){let de=w(N),xe=n.get(ne).__webglTexture;t.bindTexture(de,xe),_(de),t.unbindTexture()}}}let Re=[],qe=[];function Ze(N){if(N.samples>0){if(Ke(N)===!1){let T=N.textures,G=N.width,j=N.height,ne=i.COLOR_BUFFER_BIT,de=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(N),oe=T.length>1;if(oe)for(let be=0;be<T.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer);let ce=N.texture.mipmaps;ce&&ce.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let be=0;be<T.length;be++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[be]);let Oe=n.get(T[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Oe,0)}i.blitFramebuffer(0,0,G,j,0,0,G,j,ne,i.NEAREST),c===!0&&(Re.length=0,qe.length=0,Re.push(i.COLOR_ATTACHMENT0+be),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Re.push(de),qe.push(de),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,qe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let be=0;be<T.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,xe.__webglColorRenderbuffer[be]);let Oe=n.get(T[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let T=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Fe(N){return Math.min(s.maxSamples,N.samples)}function Ke(N){let T=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function W(N){let T=o.render.frame;h.get(N)!==T&&(h.set(N,T),N.update())}function xt(N,T){let G=N.colorSpace,j=N.format,ne=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||G!==Is&&G!==Fi&&(ut.getTransfer(G)===_t?(j!==pn||ne!==bn)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",G)),T}function rt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=R,this.getTextureUnits=I,this.setTextureUnits=D,this.setTexture2D=O,this.setTexture2DArray=B,this.setTexture3D=V,this.setTextureCube=X,this.rebindTextures=ue,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Ke,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function M1(i,e){function t(n,s=Fi){let r,o=ut.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uh)return i.BYTE;if(n===kh)return i.SHORT;if(n===Sr)return i.UNSIGNED_SHORT;if(n===fl)return i.INT;if(n===ni)return i.UNSIGNED_INT;if(n===Qt)return i.FLOAT;if(n===_n)return i.HALF_FLOAT;if(n===Oh)return i.ALPHA;if(n===Bh)return i.RGB;if(n===pn)return i.RGBA;if(n===di)return i.DEPTH_COMPONENT;if(n===us)return i.DEPTH_STENCIL;if(n===ml)return i.RED;if(n===gl)return i.RED_INTEGER;if(n===fs)return i.RG;if(n===vl)return i.RG_INTEGER;if(n===xl)return i.RGBA_INTEGER;if(n===To||n===Eo||n===Co||n===Ro)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===To)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===To)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===bl||n===_l||n===wl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ml||n===Sl||n===Al||n===Tl||n===El||n===Po||n===Cl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ml||n===Sl)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Al)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tl)return r.COMPRESSED_R11_EAC;if(n===El)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Po)return r.COMPRESSED_RG11_EAC;if(n===Cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rl||n===Pl||n===Il||n===Ll||n===Dl||n===Ul||n===kl||n===Fl||n===Nl||n===Ol||n===Bl||n===zl||n===Vl||n===Gl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Il)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ll)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ul)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ol)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hl||n===Wl||n===Xl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Hl)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ql||n===Yl||n===Io||n===Zl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var S1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A1=`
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

}`,au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ao(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new In({vertexShader:S1,fragmentShader:A1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new fo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lu=class extends Kn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new au,p={},_=t.getContextAttributes(),w=null,b=null,A=[],y=[],E=new ve,v=null,M=new tn;M.viewport=new ot;let P=new tn;P.viewport=new ot;let C=[M,P],S=new al,R=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let Z=A[z];return Z===void 0&&(Z=new pr,A[z]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(z){let Z=A[z];return Z===void 0&&(Z=new pr,A[z]=Z),Z.getGripSpace()},this.getHand=function(z){let Z=A[z];return Z===void 0&&(Z=new pr,A[z]=Z),Z.getHandSpace()};function D(z){let Z=y.indexOf(z.inputSource);if(Z===-1)return;let $=A[Z];$!==void 0&&($.update(z.inputSource,z.frame,l||o),$.dispatchEvent({type:z.type,data:z.inputSource}))}function L(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",k);for(let z=0;z<A.length;z++){let Z=y[z];Z!==null&&(y[z]=null,A[z].disconnect(Z))}R=null,I=null,m.reset();for(let z in p)delete p[z];e.setRenderTarget(w),d=null,u=null,f=null,s=null,b=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",L),s.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,J=null,ae=null;_.depth&&(ae=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=_.stencil?us:di,J=_.stencil?Ar:ni);let he={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(he),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Pn(u.textureWidth,u.textureHeight,{format:pn,type:bn,depthTexture:new ki(u.textureWidth,u.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let $={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,$),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Pn(d.framebufferWidth,d.framebufferHeight,{format:pn,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(z){for(let Z=0;Z<z.removed.length;Z++){let $=z.removed[Z],J=y.indexOf($);J>=0&&(y[J]=null,A[J].disconnect($))}for(let Z=0;Z<z.added.length;Z++){let $=z.added[Z],J=y.indexOf($);if(J===-1){for(let he=0;he<A.length;he++)if(he>=y.length){y.push($),J=he;break}else if(y[he]===null){y[he]=$,J=he;break}if(J===-1)break}let ae=A[J];ae&&ae.connect($)}}let O=new F,B=new F;function V(z,Z,$){O.setFromMatrixPosition(Z.matrixWorld),B.setFromMatrixPosition($.matrixWorld);let J=O.distanceTo(B),ae=Z.projectionMatrix.elements,he=$.projectionMatrix.elements,Pe=ae[14]/(ae[10]-1),me=ae[14]/(ae[10]+1),re=(ae[9]+1)/ae[5],ue=(ae[9]-1)/ae[5],ge=(ae[8]-1)/ae[0],Ee=(he[8]+1)/he[0],Re=Pe*ge,qe=Pe*Ee,Ze=J/(-ge+Ee),Fe=Ze*-ge;if(Z.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Fe),z.translateZ(Ze),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),ae[10]===-1)z.projectionMatrix.copy(Z.projectionMatrix),z.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let Ke=Pe+Ze,W=me+Ze,xt=Re-Fe,rt=qe+(J-Fe),N=re*me/W*Ke,T=ue*me/W*Ke;z.projectionMatrix.makePerspective(xt,rt,N,T,Ke,W),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function X(z,Z){Z===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(Z.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let Z=z.near,$=z.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&($=m.depthFar)),S.near=P.near=M.near=Z,S.far=P.far=M.far=$,(R!==S.near||I!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),R=S.near,I=S.far),S.layers.mask=z.layers.mask|6,M.layers.mask=S.layers.mask&-5,P.layers.mask=S.layers.mask&-3;let J=z.parent,ae=S.cameras;X(S,J);for(let he=0;he<ae.length;he++)X(ae[he],J);ae.length===2?V(S,M,P):S.projectionMatrix.copy(M.projectionMatrix),te(z,S,J)};function te(z,Z,$){$===null?z.matrix.copy(Z.matrixWorld):(z.matrix.copy($.matrixWorld),z.matrix.invert(),z.matrix.multiply(Z.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(Z.projectionMatrix),z.projectionMatrixInverse.copy(Z.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=ur*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(z){c=z,u!==null&&(u.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(S)},this.getCameraTexture=function(z){return p[z]};let H=null;function ee(z,Z){if(h=Z.getViewerPose(l||o),g=Z,h!==null){let $=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let J=!1;$.length!==S.cameras.length&&(S.cameras.length=0,J=!0);for(let me=0;me<$.length;me++){let re=$[me],ue=null;if(d!==null)ue=d.getViewport(re);else{let Ee=f.getViewSubImage(u,re);ue=Ee.viewport,me===0&&(e.setRenderTargetTextures(b,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(b))}let ge=C[me];ge===void 0&&(ge=new tn,ge.layers.enable(me),ge.viewport=new ot,C[me]=ge),ge.matrix.fromArray(re.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(re.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(ue.x,ue.y,ue.width,ue.height),me===0&&(S.matrix.copy(ge.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),J===!0&&S.cameras.push(ge)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let me=f.getDepthInformation($[0]);me&&me.isValid&&me.texture&&m.init(me,s.renderState)}if(ae&&ae.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let me=0;me<$.length;me++){let re=$[me].camera;if(re){let ue=p[re];ue||(ue=new ao,p[re]=ue);let ge=f.getCameraImage(re);ue.sourceTexture=ge}}}}for(let $=0;$<A.length;$++){let J=y[$],ae=A[$];J!==null&&ae!==void 0&&ae.update(J,Z,l||o)}H&&H(z,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}let se=new Xd;se.setAnimationLoop(ee),this.setAnimationLoop=function(z){H=z},this.dispose=function(){}}},T1=new Ve,Jd=new Xe;Jd.set(-1,0,0,0,1,0,0,0,1);function E1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Wh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,w,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,w):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),w=_.envMap,b=_.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(T1.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Jd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function C1(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,A){let y=A.program;n.uniformBlockBinding(b,y)}function l(b,A){let y=s[b.id];y===void 0&&(m(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",_));let E=A.program;n.updateUBOMapping(b,E);let v=e.render.frame;r[b.id]!==v&&(u(b),r[b.id]=v)}function h(b){let A=f();b.__bindingPointIndex=A;let y=i.createBuffer(),E=b.__size,v=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,E,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,y),y}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return Ye("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let A=s[b.id],y=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let v=0,M=y.length;v<M;v++){let P=y[v];if(Array.isArray(P))for(let C=0,S=P.length;C<S;C++)d(P[C],v,C,E);else d(P,v,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,A,y,E){if(x(b,A,y,E)===!0){let v=b.__offset,M=b.value;if(Array.isArray(M)){let P=0;for(let C=0;C<M.length;C++){let S=M[C],R=p(S);g(S,b.__data,P),typeof S!="number"&&typeof S!="boolean"&&!S.isMatrix3&&!ArrayBuffer.isView(S)&&(P+=R.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(M,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,b.__data)}}function g(b,A,y){typeof b=="number"||typeof b=="boolean"?A[0]=b:b.isMatrix3?(A[0]=b.elements[0],A[1]=b.elements[1],A[2]=b.elements[2],A[3]=0,A[4]=b.elements[3],A[5]=b.elements[4],A[6]=b.elements[5],A[7]=0,A[8]=b.elements[6],A[9]=b.elements[7],A[10]=b.elements[8],A[11]=0):ArrayBuffer.isView(b)?A.set(new b.constructor(b.buffer,b.byteOffset,A.length)):b.toArray(A,y)}function x(b,A,y,E){let v=b.value,M=A+"_"+y;if(E[M]===void 0)return typeof v=="number"||typeof v=="boolean"?E[M]=v:ArrayBuffer.isView(v)?E[M]=v.slice():E[M]=v.clone(),!0;{let P=E[M];if(typeof v=="number"||typeof v=="boolean"){if(P!==v)return E[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(P.equals(v)===!1)return P.copy(v),!0}}return!1}function m(b){let A=b.uniforms,y=0,E=16;for(let M=0,P=A.length;M<P;M++){let C=Array.isArray(A[M])?A[M]:[A[M]];for(let S=0,R=C.length;S<R;S++){let I=C[S],D=Array.isArray(I.value)?I.value:[I.value];for(let L=0,k=D.length;L<k;L++){let O=D[L],B=p(O),V=y%E,X=V%B.boundary,te=V+X;y+=X,te!==0&&E-te<B.storage&&(y+=E-te),I.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=B.storage}}}let v=y%E;return v>0&&(y+=E-v),b.__size=y,b.__cache={},this}function p(b){let A={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(A.boundary=4,A.storage=4):b.isVector2?(A.boundary=8,A.storage=8):b.isVector3||b.isColor?(A.boundary=16,A.storage=12):b.isVector4?(A.boundary=16,A.storage=16):b.isMatrix3?(A.boundary=48,A.storage=48):b.isMatrix4?(A.boundary=64,A.storage=64):b.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(A.boundary=16,A.storage=b.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",b),A}function _(b){let A=b.target;A.removeEventListener("dispose",_);let y=o.indexOf(A.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function w(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:w}}var R1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function P1(){return yi===null&&(yi=new yn(R1,16,16,fs,_n),yi.name="DFG_LUT",yi.minFilter=Ct,yi.magFilter=Ct,yi.wrapS=Bn,yi.wrapT=Bn,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var tc=class{constructor(e={}){let{canvas:t=gd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=bn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=d,m=new Set([xl,vl,gl]),p=new Set([bn,ni,Sr,Ar,dl,pl]),_=new Uint32Array(4),w=new Int32Array(4),b=new F,A=null,y=null,E=[],v=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,C=!1,S=null,R=null,I=null,D=null;this._outputColorSpace=en;let L=0,k=0,O=null,B=-1,V=null,X=new ot,te=new ot,H=null,ee=new He(0),se=0,z=t.width,Z=t.height,$=1,J=null,ae=null,he=new ot(0,0,z,Z),Pe=new ot(0,0,z,Z),me=!1,re=new vr,ue=!1,ge=!1,Ee=new Ve,Re=new F,qe=new ot,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function Ke(){return O===null?$:1}let W=n;function xt(U,Y){return t.getContext(U,Y)}try{let U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"185"}`),t.addEventListener("webglcontextlost",Nt,!1),t.addEventListener("webglcontextrestored",It,!1),t.addEventListener("webglcontextcreationerror",li,!1),W===null){let Y="webgl2";if(W=xt(Y,U),W===null)throw xt(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(U){throw Ye("WebGLRenderer: "+U.message),U}let rt,N,T,G,j,ne,de,xe,oe,ce,be,Oe,Me,_e,We,je,it,q,ye,le,we,Ce,fe;function Ne(){rt=new Nx(W),rt.init(),we=new M1(W,rt),N=new Rx(W,rt,e,we),T=new _1(W,rt),N.reversedDepthBuffer&&u&&T.buffers.depth.setReversed(!0),R=W.createFramebuffer(),I=W.createFramebuffer(),D=W.createFramebuffer(),G=new zx(W),j=new a1,ne=new w1(W,rt,T,j,N,we,G),de=new Fx(P),xe=new W0(W),Ce=new Ex(W,xe),oe=new Ox(W,xe,G,Ce),ce=new Gx(W,oe,xe,Ce,G),q=new Vx(W,N,ne),We=new Px(j),be=new o1(P,de,rt,N,Ce,We),Oe=new E1(P,j),Me=new c1,_e=new m1(rt),it=new Tx(P,de,T,ce,g,c),je=new b1(P,ce,N),fe=new C1(W,G,N,T),ye=new Cx(W,rt,G),le=new Bx(W,rt,G),G.programs=be.programs,P.capabilities=N,P.extensions=rt,P.properties=j,P.renderLists=Me,P.shadowMap=je,P.state=T,P.info=G}Ne(),x!==bn&&(M=new Wx(x,t.width,t.height,a,s,r));let De=new lu(P,W);this.xr=De,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let U=rt.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=rt.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(U){U!==void 0&&($=U,this.setSize(z,Z,!1))},this.getSize=function(U){return U.set(z,Z)},this.setSize=function(U,Y,ie=!0){if(De.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}z=U,Z=Y,t.width=Math.floor(U*$),t.height=Math.floor(Y*$),ie===!0&&(t.style.width=U+"px",t.style.height=Y+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,U,Y)},this.getDrawingBufferSize=function(U){return U.set(z*$,Z*$).floor()},this.setDrawingBufferSize=function(U,Y,ie){z=U,Z=Y,$=ie,t.width=Math.floor(U*ie),t.height=Math.floor(Y*ie),this.setViewport(0,0,U,Y)},this.setEffects=function(U){if(x===bn){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let Y=0;Y<U.length;Y++)if(U[Y].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(X)},this.getViewport=function(U){return U.copy(he)},this.setViewport=function(U,Y,ie,K){U.isVector4?he.set(U.x,U.y,U.z,U.w):he.set(U,Y,ie,K),T.viewport(X.copy(he).multiplyScalar($).round())},this.getScissor=function(U){return U.copy(Pe)},this.setScissor=function(U,Y,ie,K){U.isVector4?Pe.set(U.x,U.y,U.z,U.w):Pe.set(U,Y,ie,K),T.scissor(te.copy(Pe).multiplyScalar($).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(U){T.setScissorTest(me=U)},this.setOpaqueSort=function(U){J=U},this.setTransparentSort=function(U){ae=U},this.getClearColor=function(U){return U.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(U=!0,Y=!0,ie=!0){let K=0;if(U){let Q=!1;if(O!==null){let Te=O.texture.format;Q=m.has(Te)}if(Q){let Te=O.texture.type,Le=p.has(Te),Ae=it.getClearColor(),Ue=it.getClearAlpha(),Be=Ae.r,st=Ae.g,at=Ae.b;Le?(_[0]=Be,_[1]=st,_[2]=at,_[3]=Ue,W.clearBufferuiv(W.COLOR,0,_)):(w[0]=Be,w[1]=st,w[2]=at,w[3]=Ue,W.clearBufferiv(W.COLOR,0,w))}else K|=W.COLOR_BUFFER_BIT}Y&&(K|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(K|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&W.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),S=U},this.dispose=function(){t.removeEventListener("webglcontextlost",Nt,!1),t.removeEventListener("webglcontextrestored",It,!1),t.removeEventListener("webglcontextcreationerror",li,!1),it.dispose(),Me.dispose(),_e.dispose(),j.dispose(),de.dispose(),ce.dispose(),Ce.dispose(),fe.dispose(),be.dispose(),De.dispose(),De.removeEventListener("sessionstart",Wu),De.removeEventListener("sessionend",Xu),ws.stop()};function Nt(U){U.preventDefault(),Vh("WebGLRenderer: Context Lost."),C=!0}function It(){Vh("WebGLRenderer: Context Restored."),C=!1;let U=G.autoReset,Y=je.enabled,ie=je.autoUpdate,K=je.needsUpdate,Q=je.type;Ne(),G.autoReset=U,je.enabled=Y,je.autoUpdate=ie,je.needsUpdate=K,je.type=Q}function li(U){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function ci(U){let Y=U.target;Y.removeEventListener("dispose",ci),Mm(Y)}function Mm(U){Sm(U),j.remove(U)}function Sm(U){let Y=j.get(U).programs;Y!==void 0&&(Y.forEach(function(ie){be.releaseProgram(ie)}),U.isShaderMaterial&&be.releaseShaderCache(U))}this.renderBufferDirect=function(U,Y,ie,K,Q,Te){Y===null&&(Y=Ze);let Le=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ae=Em(U,Y,ie,K,Q);T.setMaterial(K,Le);let Ue=ie.index,Be=1;if(K.wireframe===!0){if(Ue=oe.getWireframeAttribute(ie),Ue===void 0)return;Be=2}let st=ie.drawRange,at=ie.attributes.position,ze=st.start*Be,wt=(st.start+st.count)*Be;Te!==null&&(ze=Math.max(ze,Te.start*Be),wt=Math.min(wt,(Te.start+Te.count)*Be)),Ue!==null?(ze=Math.max(ze,0),wt=Math.min(wt,Ue.count)):at!=null&&(ze=Math.max(ze,0),wt=Math.min(wt,at.count));let zt=wt-ze;if(zt<0||zt===1/0)return;Ce.setup(Q,K,Ae,ie,Ue);let Ot,Tt=ye;if(Ue!==null&&(Ot=xe.get(Ue),Tt=le,Tt.setIndex(Ot)),Q.isMesh)K.wireframe===!0?(T.setLineWidth(K.wireframeLinewidth*Ke()),Tt.setMode(W.LINES)):Tt.setMode(W.TRIANGLES);else if(Q.isLine){let rn=K.linewidth;rn===void 0&&(rn=1),T.setLineWidth(rn*Ke()),Q.isLineSegments?Tt.setMode(W.LINES):Q.isLineLoop?Tt.setMode(W.LINE_LOOP):Tt.setMode(W.LINE_STRIP)}else Q.isPoints?Tt.setMode(W.POINTS):Q.isSprite&&Tt.setMode(W.TRIANGLES);if(Q.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))Tt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let rn=Q._multiDrawStarts,Ie=Q._multiDrawCounts,Tn=Q._multiDrawCount,mt=Ue?xe.get(Ue).bytesPerElement:1,Nn=j.get(K).currentProgram.getUniforms();for(let hi=0;hi<Tn;hi++)Nn.setValue(W,"_gl_DrawID",hi),Tt.render(rn[hi]/mt,Ie[hi])}else if(Q.isInstancedMesh)Tt.renderInstances(ze,zt,Q.count);else if(ie.isInstancedBufferGeometry){let rn=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Ie=Math.min(ie.instanceCount,rn);Tt.renderInstances(ze,zt,Ie)}else Tt.render(ze,zt)};function Hu(U,Y,ie){U.transparent===!0&&U.side===Dt&&U.forceSinglePass===!1?(U.side=nn,U.needsUpdate=!0,jo(U,Y,ie),U.side=$n,U.needsUpdate=!0,jo(U,Y,ie),U.side=Dt):jo(U,Y,ie)}this.compile=function(U,Y,ie=null){ie===null&&(ie=U),y=_e.get(ie),y.init(Y),v.push(y),ie.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Y.layers)&&(y.pushLight(Q),Q.castShadow&&y.pushShadow(Q))}),U!==ie&&U.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Y.layers)&&(y.pushLight(Q),Q.castShadow&&y.pushShadow(Q))}),y.setupLights();let K=new Set;return U.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Te=Q.material;if(Te)if(Array.isArray(Te))for(let Le=0;Le<Te.length;Le++){let Ae=Te[Le];Hu(Ae,ie,Q),K.add(Ae)}else Hu(Te,ie,Q),K.add(Te)}),y=v.pop(),K},this.compileAsync=function(U,Y,ie=null){let K=this.compile(U,Y,ie);return new Promise(Q=>{function Te(){if(K.forEach(function(Le){j.get(Le).currentProgram.isReady()&&K.delete(Le)}),K.size===0){Q(U);return}setTimeout(Te,10)}rt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Uc=null;function Am(U){Uc&&Uc(U)}function Wu(){ws.stop()}function Xu(){ws.start()}let ws=new Xd;ws.setAnimationLoop(Am),typeof self<"u"&&ws.setContext(self),this.setAnimationLoop=function(U){Uc=U,De.setAnimationLoop(U),U===null?ws.stop():ws.start()},De.addEventListener("sessionstart",Wu),De.addEventListener("sessionend",Xu),this.render=function(U,Y){if(Y!==void 0&&Y.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;S!==null&&S.renderStart(U,Y);let ie=De.enabled===!0&&De.isPresenting===!0,K=M!==null&&(O===null||ie)&&M.begin(P,O);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),De.enabled===!0&&De.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(De.cameraAutoUpdate===!0&&De.updateCamera(Y),Y=De.getCamera()),U.isScene===!0&&U.onBeforeRender(P,U,Y,O),y=_e.get(U,v.length),y.init(Y),y.state.textureUnits=ne.getTextureUnits(),v.push(y),Ee.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),re.setFromProjectionMatrix(Ee,jn,Y.reversedDepth),ge=this.localClippingEnabled,ue=We.init(this.clippingPlanes,ge),A=Me.get(U,E.length),A.init(),E.push(A),De.enabled===!0&&De.isPresenting===!0){let Le=P.xr.getDepthSensingMesh();Le!==null&&kc(Le,Y,-1/0,P.sortObjects)}kc(U,Y,0,P.sortObjects),A.finish(),P.sortObjects===!0&&A.sort(J,ae,Y.reversedDepth),Fe=De.enabled===!1||De.isPresenting===!1||De.hasDepthSensing()===!1,Fe&&it.addToRenderList(A,U),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ue===!0&&We.beginShadows();let Q=y.state.shadowsArray;if(je.render(Q,U,Y),ue===!0&&We.endShadows(),(K&&M.hasRenderPass())===!1){let Le=A.opaque,Ae=A.transmissive;if(y.setupLights(),Y.isArrayCamera){let Ue=Y.cameras;if(Ae.length>0)for(let Be=0,st=Ue.length;Be<st;Be++){let at=Ue[Be];Yu(Le,Ae,U,at)}Fe&&it.render(U);for(let Be=0,st=Ue.length;Be<st;Be++){let at=Ue[Be];qu(A,U,at,at.viewport)}}else Ae.length>0&&Yu(Le,Ae,U,Y),Fe&&it.render(U),qu(A,U,Y)}O!==null&&k===0&&(ne.updateMultisampleRenderTarget(O),ne.updateRenderTargetMipmap(O)),K&&M.end(P),U.isScene===!0&&U.onAfterRender(P,U,Y),Ce.resetDefaultState(),B=-1,V=null,v.pop(),v.length>0?(y=v[v.length-1],ne.setTextureUnits(y.state.textureUnits),ue===!0&&We.setGlobalState(P.clippingPlanes,y.state.camera)):y=null,E.pop(),E.length>0?A=E[E.length-1]:A=null,S!==null&&S.renderEnd()};function kc(U,Y,ie,K){if(U.visible===!1)return;if(U.layers.test(Y.layers)){if(U.isGroup)ie=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(Y);else if(U.isLightProbeGrid)y.pushLightProbeGrid(U);else if(U.isLight)y.pushLight(U),U.castShadow&&y.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||re.intersectsSprite(U)){K&&qe.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Ee);let Le=ce.update(U),Ae=U.material;Ae.visible&&A.push(U,Le,Ae,ie,qe.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||re.intersectsObject(U))){let Le=ce.update(U),Ae=U.material;if(K&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),qe.copy(U.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),qe.copy(Le.boundingSphere.center)),qe.applyMatrix4(U.matrixWorld).applyMatrix4(Ee)),Array.isArray(Ae)){let Ue=Le.groups;for(let Be=0,st=Ue.length;Be<st;Be++){let at=Ue[Be],ze=Ae[at.materialIndex];ze&&ze.visible&&A.push(U,Le,ze,ie,qe.z,at)}}else Ae.visible&&A.push(U,Le,Ae,ie,qe.z,null)}}let Te=U.children;for(let Le=0,Ae=Te.length;Le<Ae;Le++)kc(Te[Le],Y,ie,K)}function qu(U,Y,ie,K){let{opaque:Q,transmissive:Te,transparent:Le}=U;y.setupLightsView(ie),ue===!0&&We.setGlobalState(P.clippingPlanes,ie),K&&T.viewport(X.copy(K)),Q.length>0&&Zo(Q,Y,ie),Te.length>0&&Zo(Te,Y,ie),Le.length>0&&Zo(Le,Y,ie),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function Yu(U,Y,ie,K){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[K.id]===void 0){let ze=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[K.id]=new Pn(1,1,{generateMipmaps:!0,type:ze?_n:bn,minFilter:Dn,samples:Math.max(4,N.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let Te=y.state.transmissionRenderTarget[K.id],Le=K.viewport||X;Te.setSize(Le.z*P.transmissionResolutionScale,Le.w*P.transmissionResolutionScale);let Ae=P.getRenderTarget(),Ue=P.getActiveCubeFace(),Be=P.getActiveMipmapLevel();P.setRenderTarget(Te),P.getClearColor(ee),se=P.getClearAlpha(),se<1&&P.setClearColor(16777215,.5),P.clear(),Fe&&it.render(ie);let st=P.toneMapping;P.toneMapping=ti;let at=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),y.setupLightsView(K),ue===!0&&We.setGlobalState(P.clippingPlanes,K),Zo(U,ie,K),ne.updateMultisampleRenderTarget(Te),ne.updateRenderTargetMipmap(Te),rt.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let wt=0,zt=Y.length;wt<zt;wt++){let Ot=Y[wt],{object:Tt,geometry:rn,material:Ie,group:Tn}=Ot;if(Ie.side===Dt&&Tt.layers.test(K.layers)){let mt=Ie.side;Ie.side=nn,Ie.needsUpdate=!0,Zu(Tt,ie,K,rn,Ie,Tn),Ie.side=mt,Ie.needsUpdate=!0,ze=!0}}ze===!0&&(ne.updateMultisampleRenderTarget(Te),ne.updateRenderTargetMipmap(Te))}P.setRenderTarget(Ae,Ue,Be),P.setClearColor(ee,se),at!==void 0&&(K.viewport=at),P.toneMapping=st}function Zo(U,Y,ie){let K=Y.isScene===!0?Y.overrideMaterial:null;for(let Q=0,Te=U.length;Q<Te;Q++){let Le=U[Q],{object:Ae,geometry:Ue,group:Be}=Le,st=Le.material;st.allowOverride===!0&&K!==null&&(st=K),Ae.layers.test(ie.layers)&&Zu(Ae,Y,ie,Ue,st,Be)}}function Zu(U,Y,ie,K,Q,Te){U.onBeforeRender(P,Y,ie,K,Q,Te),U.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),Q.onBeforeRender(P,Y,ie,K,U,Te),Q.transparent===!0&&Q.side===Dt&&Q.forceSinglePass===!1?(Q.side=nn,Q.needsUpdate=!0,P.renderBufferDirect(ie,Y,K,Q,U,Te),Q.side=$n,Q.needsUpdate=!0,P.renderBufferDirect(ie,Y,K,Q,U,Te),Q.side=Dt):P.renderBufferDirect(ie,Y,K,Q,U,Te),U.onAfterRender(P,Y,ie,K,Q,Te)}function jo(U,Y,ie){Y.isScene!==!0&&(Y=Ze);let K=j.get(U),Q=y.state.lights,Te=y.state.shadowsArray,Le=Q.state.version,Ae=be.getParameters(U,Q.state,Te,Y,ie,y.state.lightProbeGridArray),Ue=be.getProgramCacheKey(Ae),Be=K.programs;K.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?Y.environment:null,K.fog=Y.fog;let st=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;K.envMap=de.get(U.envMap||K.environment,st),K.envMapRotation=K.environment!==null&&U.envMap===null?Y.environmentRotation:U.envMapRotation,Be===void 0&&(U.addEventListener("dispose",ci),Be=new Map,K.programs=Be);let at=Be.get(Ue);if(at!==void 0){if(K.currentProgram===at&&K.lightsStateVersion===Le)return $u(U,Ae),at}else Ae.uniforms=be.getUniforms(U),S!==null&&U.isNodeMaterial&&S.build(U,ie,Ae),U.onBeforeCompile(Ae,P),at=be.acquireProgram(Ae,Ue),Be.set(Ue,at),K.uniforms=Ae.uniforms;let ze=K.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(ze.clippingPlanes=We.uniform),$u(U,Ae),K.needsLights=Rm(U),K.lightsStateVersion=Le,K.needsLights&&(ze.ambientLightColor.value=Q.state.ambient,ze.lightProbe.value=Q.state.probe,ze.directionalLights.value=Q.state.directional,ze.directionalLightShadows.value=Q.state.directionalShadow,ze.spotLights.value=Q.state.spot,ze.spotLightShadows.value=Q.state.spotShadow,ze.rectAreaLights.value=Q.state.rectArea,ze.ltc_1.value=Q.state.rectAreaLTC1,ze.ltc_2.value=Q.state.rectAreaLTC2,ze.pointLights.value=Q.state.point,ze.pointLightShadows.value=Q.state.pointShadow,ze.hemisphereLights.value=Q.state.hemi,ze.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,ze.spotLightMatrix.value=Q.state.spotLightMatrix,ze.spotLightMap.value=Q.state.spotLightMap,ze.pointShadowMatrix.value=Q.state.pointShadowMatrix),K.lightProbeGrid=y.state.lightProbeGridArray.length>0,K.currentProgram=at,K.uniformsList=null,at}function ju(U){if(U.uniformsList===null){let Y=U.currentProgram.getUniforms();U.uniformsList=Er.seqWithValue(Y.seq,U.uniforms)}return U.uniformsList}function $u(U,Y){let ie=j.get(U);ie.outputColorSpace=Y.outputColorSpace,ie.batching=Y.batching,ie.batchingColor=Y.batchingColor,ie.instancing=Y.instancing,ie.instancingColor=Y.instancingColor,ie.instancingMorph=Y.instancingMorph,ie.skinning=Y.skinning,ie.morphTargets=Y.morphTargets,ie.morphNormals=Y.morphNormals,ie.morphColors=Y.morphColors,ie.morphTargetsCount=Y.morphTargetsCount,ie.numClippingPlanes=Y.numClippingPlanes,ie.numIntersection=Y.numClipIntersection,ie.vertexAlphas=Y.vertexAlphas,ie.vertexTangents=Y.vertexTangents,ie.toneMapping=Y.toneMapping}function Tm(U,Y){if(U.length===0)return null;if(U.length===1)return U[0].texture!==null?U[0]:null;b.setFromMatrixPosition(Y.matrixWorld);for(let ie=0,K=U.length;ie<K;ie++){let Q=U[ie];if(Q.texture!==null&&Q.boundingBox.containsPoint(b))return Q}return null}function Em(U,Y,ie,K,Q){Y.isScene!==!0&&(Y=Ze),ne.resetTextureUnits();let Te=Y.fog,Le=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?Y.environment:null,Ae=O===null?P.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ut.workingColorSpace,Ue=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Be=de.get(K.envMap||Le,Ue),st=K.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,at=!!ie.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),ze=!!ie.morphAttributes.position,wt=!!ie.morphAttributes.normal,zt=!!ie.morphAttributes.color,Ot=ti;K.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ot=P.toneMapping);let Tt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,rn=Tt!==void 0?Tt.length:0,Ie=j.get(K),Tn=y.state.lights;if(ue===!0&&(ge===!0||U!==V)){let Lt=U===V&&K.id===B;We.setState(K,U,Lt)}let mt=!1;K.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==Tn.state.version||Ie.outputColorSpace!==Ae||Q.isBatchedMesh&&Ie.batching===!1||!Q.isBatchedMesh&&Ie.batching===!0||Q.isBatchedMesh&&Ie.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Ie.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Ie.instancing===!1||!Q.isInstancedMesh&&Ie.instancing===!0||Q.isSkinnedMesh&&Ie.skinning===!1||!Q.isSkinnedMesh&&Ie.skinning===!0||Q.isInstancedMesh&&Ie.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ie.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ie.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ie.instancingMorph===!1&&Q.morphTexture!==null||Ie.envMap!==Be||K.fog===!0&&Ie.fog!==Te||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==We.numPlanes||Ie.numIntersection!==We.numIntersection)||Ie.vertexAlphas!==st||Ie.vertexTangents!==at||Ie.morphTargets!==ze||Ie.morphNormals!==wt||Ie.morphColors!==zt||Ie.toneMapping!==Ot||Ie.morphTargetsCount!==rn||!!Ie.lightProbeGrid!=y.state.lightProbeGridArray.length>0)&&(mt=!0):(mt=!0,Ie.__version=K.version);let Nn=Ie.currentProgram;mt===!0&&(Nn=jo(K,Y,Q),S&&K.isNodeMaterial&&S.onUpdateProgram(K,Nn,Ie));let hi=!1,Xi=!1,Hs=!1,Et=Nn.getUniforms(),Vt=Ie.uniforms;if(T.useProgram(Nn.program)&&(hi=!0,Xi=!0,Hs=!0),K.id!==B&&(B=K.id,Xi=!0),Ie.needsLights){let Lt=Tm(y.state.lightProbeGridArray,Q);Ie.lightProbeGrid!==Lt&&(Ie.lightProbeGrid=Lt,Xi=!0)}if(hi||V!==U){T.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),Et.setValue(W,"projectionMatrix",U.projectionMatrix),Et.setValue(W,"viewMatrix",U.matrixWorldInverse);let Yi=Et.map.cameraPosition;Yi!==void 0&&Yi.setValue(W,Re.setFromMatrixPosition(U.matrixWorld)),N.logarithmicDepthBuffer&&Et.setValue(W,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Et.setValue(W,"isOrthographic",U.isOrthographicCamera===!0),V!==U&&(V=U,Xi=!0,Hs=!0)}if(Ie.needsLights&&(Tn.state.directionalShadowMap.length>0&&Et.setValue(W,"directionalShadowMap",Tn.state.directionalShadowMap,ne),Tn.state.spotShadowMap.length>0&&Et.setValue(W,"spotShadowMap",Tn.state.spotShadowMap,ne),Tn.state.pointShadowMap.length>0&&Et.setValue(W,"pointShadowMap",Tn.state.pointShadowMap,ne)),Q.isSkinnedMesh){Et.setOptional(W,Q,"bindMatrix"),Et.setOptional(W,Q,"bindMatrixInverse");let Lt=Q.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),Et.setValue(W,"boneTexture",Lt.boneTexture,ne))}Q.isBatchedMesh&&(Et.setOptional(W,Q,"batchingTexture"),Et.setValue(W,"batchingTexture",Q._matricesTexture,ne),Et.setOptional(W,Q,"batchingIdTexture"),Et.setValue(W,"batchingIdTexture",Q._indirectTexture,ne),Et.setOptional(W,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Et.setValue(W,"batchingColorTexture",Q._colorsTexture,ne));let qi=ie.morphAttributes;if((qi.position!==void 0||qi.normal!==void 0||qi.color!==void 0)&&q.update(Q,ie,Nn),(Xi||Ie.receiveShadow!==Q.receiveShadow)&&(Ie.receiveShadow=Q.receiveShadow,Et.setValue(W,"receiveShadow",Q.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&Y.environment!==null&&(Vt.envMapIntensity.value=Y.environmentIntensity),Vt.dfgLUT!==void 0&&(Vt.dfgLUT.value=P1()),Xi){if(Et.setValue(W,"toneMappingExposure",P.toneMappingExposure),Ie.needsLights&&Cm(Vt,Hs),Te&&K.fog===!0&&Oe.refreshFogUniforms(Vt,Te),Oe.refreshMaterialUniforms(Vt,K,$,Z,y.state.transmissionRenderTarget[U.id]),Ie.needsLights&&Ie.lightProbeGrid){let Lt=Ie.lightProbeGrid;Vt.probesSH.value=Lt.texture,Vt.probesMin.value.copy(Lt.boundingBox.min),Vt.probesMax.value.copy(Lt.boundingBox.max),Vt.probesResolution.value.copy(Lt.resolution)}Er.upload(W,ju(Ie),Vt,ne)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Er.upload(W,ju(Ie),Vt,ne),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Et.setValue(W,"center",Q.center),Et.setValue(W,"modelViewMatrix",Q.modelViewMatrix),Et.setValue(W,"normalMatrix",Q.normalMatrix),Et.setValue(W,"modelMatrix",Q.matrixWorld),K.uniformsGroups!==void 0){let Lt=K.uniformsGroups;for(let Yi=0,Ws=Lt.length;Yi<Ws;Yi++){let Ju=Lt[Yi];fe.update(Ju,Nn),fe.bind(Ju,Nn)}}return Nn}function Cm(U,Y){U.ambientLightColor.needsUpdate=Y,U.lightProbe.needsUpdate=Y,U.directionalLights.needsUpdate=Y,U.directionalLightShadows.needsUpdate=Y,U.pointLights.needsUpdate=Y,U.pointLightShadows.needsUpdate=Y,U.spotLights.needsUpdate=Y,U.spotLightShadows.needsUpdate=Y,U.rectAreaLights.needsUpdate=Y,U.hemisphereLights.needsUpdate=Y}function Rm(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(U,Y,ie){let K=j.get(U);K.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),j.get(U.texture).__webglTexture=Y,j.get(U.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ie,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,Y){let ie=j.get(U);ie.__webglFramebuffer=Y,ie.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(U,Y=0,ie=0){O=U,L=Y,k=ie;let K=null,Q=!1,Te=!1;if(U){let Ae=j.get(U);if(Ae.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(W.FRAMEBUFFER,Ae.__webglFramebuffer),X.copy(U.viewport),te.copy(U.scissor),H=U.scissorTest,T.viewport(X),T.scissor(te),T.setScissorTest(H),B=-1;return}else if(Ae.__webglFramebuffer===void 0)ne.setupRenderTarget(U);else if(Ae.__hasExternalTextures)ne.rebindTextures(U,j.get(U.texture).__webglTexture,j.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let st=U.depthTexture;if(Ae.__boundDepthTexture!==st){if(st!==null&&j.has(st)&&(U.width!==st.image.width||U.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(U)}}let Ue=U.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Te=!0);let Be=j.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Be[Y])?K=Be[Y][ie]:K=Be[Y],Q=!0):U.samples>0&&ne.useMultisampledRTT(U)===!1?K=j.get(U).__webglMultisampledFramebuffer:Array.isArray(Be)?K=Be[ie]:K=Be,X.copy(U.viewport),te.copy(U.scissor),H=U.scissorTest}else X.copy(he).multiplyScalar($).floor(),te.copy(Pe).multiplyScalar($).floor(),H=me;if(ie!==0&&(K=R),T.bindFramebuffer(W.FRAMEBUFFER,K)&&T.drawBuffers(U,K),T.viewport(X),T.scissor(te),T.setScissorTest(H),Q){let Ae=j.get(U.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ae.__webglTexture,ie)}else if(Te){let Ae=Y;for(let Ue=0;Ue<U.textures.length;Ue++){let Be=j.get(U.textures[Ue]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ue,Be.__webglTexture,ie,Ae)}}else if(U!==null&&ie!==0){let Ae=j.get(U.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ae.__webglTexture,ie)}B=-1},this.readRenderTargetPixels=function(U,Y,ie,K,Q,Te,Le,Ae=0){if(!(U&&U.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=j.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Le!==void 0&&(Ue=Ue[Le]),Ue){T.bindFramebuffer(W.FRAMEBUFFER,Ue);try{let Be=U.textures[Ae],st=Be.format,at=Be.type;if(U.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ae),!N.textureFormatReadable(st)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!N.textureTypeReadable(at)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=U.width-K&&ie>=0&&ie<=U.height-Q&&W.readPixels(Y,ie,K,Q,we.convert(st),we.convert(at),Te)}finally{let Be=O!==null?j.get(O).__webglFramebuffer:null;T.bindFramebuffer(W.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(U,Y,ie,K,Q,Te,Le,Ae=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=j.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Le!==void 0&&(Ue=Ue[Le]),Ue)if(Y>=0&&Y<=U.width-K&&ie>=0&&ie<=U.height-Q){T.bindFramebuffer(W.FRAMEBUFFER,Ue);let Be=U.textures[Ae],st=Be.format,at=Be.type;if(U.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ae),!N.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!N.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,ze),W.bufferData(W.PIXEL_PACK_BUFFER,Te.byteLength,W.STREAM_READ),W.readPixels(Y,ie,K,Q,we.convert(st),we.convert(at),0);let wt=O!==null?j.get(O).__webglFramebuffer:null;T.bindFramebuffer(W.FRAMEBUFFER,wt);let zt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await xd(W,zt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,ze),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Te),W.deleteBuffer(ze),W.deleteSync(zt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,Y=null,ie=0){let K=Math.pow(2,-ie),Q=Math.floor(U.image.width*K),Te=Math.floor(U.image.height*K),Le=Y!==null?Y.x:0,Ae=Y!==null?Y.y:0;ne.setTexture2D(U,0),W.copyTexSubImage2D(W.TEXTURE_2D,ie,0,0,Le,Ae,Q,Te),T.unbindTexture()},this.copyTextureToTexture=function(U,Y,ie=null,K=null,Q=0,Te=0){let Le,Ae,Ue,Be,st,at,ze,wt,zt,Ot=U.isCompressedTexture?U.mipmaps[Te]:U.image;if(ie!==null)Le=ie.max.x-ie.min.x,Ae=ie.max.y-ie.min.y,Ue=ie.isBox3?ie.max.z-ie.min.z:1,Be=ie.min.x,st=ie.min.y,at=ie.isBox3?ie.min.z:0;else{let Vt=Math.pow(2,-Q);Le=Math.floor(Ot.width*Vt),Ae=Math.floor(Ot.height*Vt),U.isDataArrayTexture?Ue=Ot.depth:U.isData3DTexture?Ue=Math.floor(Ot.depth*Vt):Ue=1,Be=0,st=0,at=0}K!==null?(ze=K.x,wt=K.y,zt=K.z):(ze=0,wt=0,zt=0);let Tt=we.convert(Y.format),rn=we.convert(Y.type),Ie;Y.isData3DTexture?(ne.setTexture3D(Y,0),Ie=W.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ne.setTexture2DArray(Y,0),Ie=W.TEXTURE_2D_ARRAY):(ne.setTexture2D(Y,0),Ie=W.TEXTURE_2D),T.activeTexture(W.TEXTURE0),T.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Y.flipY),T.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),T.pixelStorei(W.UNPACK_ALIGNMENT,Y.unpackAlignment);let Tn=T.getParameter(W.UNPACK_ROW_LENGTH),mt=T.getParameter(W.UNPACK_IMAGE_HEIGHT),Nn=T.getParameter(W.UNPACK_SKIP_PIXELS),hi=T.getParameter(W.UNPACK_SKIP_ROWS),Xi=T.getParameter(W.UNPACK_SKIP_IMAGES);T.pixelStorei(W.UNPACK_ROW_LENGTH,Ot.width),T.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ot.height),T.pixelStorei(W.UNPACK_SKIP_PIXELS,Be),T.pixelStorei(W.UNPACK_SKIP_ROWS,st),T.pixelStorei(W.UNPACK_SKIP_IMAGES,at);let Hs=U.isDataArrayTexture||U.isData3DTexture,Et=Y.isDataArrayTexture||Y.isData3DTexture;if(U.isDepthTexture){let Vt=j.get(U),qi=j.get(Y),Lt=j.get(Vt.__renderTarget),Yi=j.get(qi.__renderTarget);T.bindFramebuffer(W.READ_FRAMEBUFFER,Lt.__webglFramebuffer),T.bindFramebuffer(W.DRAW_FRAMEBUFFER,Yi.__webglFramebuffer);for(let Ws=0;Ws<Ue;Ws++)Hs&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,j.get(U).__webglTexture,Q,at+Ws),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,j.get(Y).__webglTexture,Te,zt+Ws)),W.blitFramebuffer(Be,st,Le,Ae,ze,wt,Le,Ae,W.DEPTH_BUFFER_BIT,W.NEAREST);T.bindFramebuffer(W.READ_FRAMEBUFFER,null),T.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(Q!==0||U.isRenderTargetTexture||j.has(U)){let Vt=j.get(U),qi=j.get(Y);T.bindFramebuffer(W.READ_FRAMEBUFFER,I),T.bindFramebuffer(W.DRAW_FRAMEBUFFER,D);for(let Lt=0;Lt<Ue;Lt++)Hs?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Vt.__webglTexture,Q,at+Lt):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Vt.__webglTexture,Q),Et?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,qi.__webglTexture,Te,zt+Lt):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,qi.__webglTexture,Te),Q!==0?W.blitFramebuffer(Be,st,Le,Ae,ze,wt,Le,Ae,W.COLOR_BUFFER_BIT,W.NEAREST):Et?W.copyTexSubImage3D(Ie,Te,ze,wt,zt+Lt,Be,st,Le,Ae):W.copyTexSubImage2D(Ie,Te,ze,wt,Be,st,Le,Ae);T.bindFramebuffer(W.READ_FRAMEBUFFER,null),T.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Et?U.isDataTexture||U.isData3DTexture?W.texSubImage3D(Ie,Te,ze,wt,zt,Le,Ae,Ue,Tt,rn,Ot.data):Y.isCompressedArrayTexture?W.compressedTexSubImage3D(Ie,Te,ze,wt,zt,Le,Ae,Ue,Tt,Ot.data):W.texSubImage3D(Ie,Te,ze,wt,zt,Le,Ae,Ue,Tt,rn,Ot):U.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Te,ze,wt,Le,Ae,Tt,rn,Ot.data):U.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Te,ze,wt,Ot.width,Ot.height,Tt,Ot.data):W.texSubImage2D(W.TEXTURE_2D,Te,ze,wt,Le,Ae,Tt,rn,Ot);T.pixelStorei(W.UNPACK_ROW_LENGTH,Tn),T.pixelStorei(W.UNPACK_IMAGE_HEIGHT,mt),T.pixelStorei(W.UNPACK_SKIP_PIXELS,Nn),T.pixelStorei(W.UNPACK_SKIP_ROWS,hi),T.pixelStorei(W.UNPACK_SKIP_IMAGES,Xi),Te===0&&Y.generateMipmaps&&W.generateMipmap(Ie),T.unbindTexture()},this.initRenderTarget=function(U){j.get(U).__webglFramebuffer===void 0&&ne.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?ne.setTextureCube(U,0):U.isData3DTexture?ne.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?ne.setTexture2DArray(U,0):ne.setTexture2D(U,0),T.unbindTexture()},this.resetState=function(){L=0,k=0,O=null,T.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};function I1(i){let{position:e}=i.attributes,t=Uint32Array.from({length:e.count},(a,c)=>c);function n(a){for(;t[a]!==a;)t[a]=t[t[a]],a=t[a];return a}let s=i.index.array,r=i.userData.normalSeams??[];for(let a=0;a<s.length;a+=3)t[n(s[a])]=n(s[a+1]),t[n(s[a+2])]=n(s[a+1]);for(let a=0;a<r.length;a+=2)t[n(r[a])]=n(r[a+1]);let o=0;for(let a=1;a<e.count;a++)e.getY(a)>e.getY(o)&&(o=a);return Uint8Array.from(t,(a,c)=>+(n(c)===n(o)))}function Kd(i,e,t){if(e.name!=="clothes-female_casualsuit01")return;let{pattern:n}=e.geometry.userData,{position:s}=e.geometry.attributes,r=i.metrics().height,o=e.geometry.userData.topPanel??=I1(e.geometry);if(!n)return;let{position:a,skinIndex:c}=i.bodySurface.mesh.geometry.attributes,l=.005,h=.49*r,f=Math.ceil(.36*r/l),u=Array.from({length:41},(x,m)=>{let p=Math.PI*m/40;return{x:Math.cos(p),z:Math.sin(p),support:new Float32Array(f)}}),d=i.bones.map(x=>!/Arm|Hand|Shoulder/.test(x.name));for(let x=0;x<a.count;x++){let m=Math.round((a.getY(x)-h)/l);if(!(m<0||m>=f||!d[c.getX(x)]))for(let p of u)p.support[m]=Math.max(p.support[m],a.getX(x)*p.x+a.getZ(x)*p.z)}let g=pe.smoothstep(t,0,.065);for(let{z:x,support:m}of u){let p=x*x*g,_=l*pe.lerp(1.03,.77,p),w=l*pe.lerp(1.08,1.3,p);for(let A=f-2;A>=0;A--)m[A]=Math.max(m[A],m[A+1]-_);for(let A=1;A<f;A++)m[A]=Math.max(m[A],m[A-1]-w);let b=m.slice();for(let A=0;A<24;A++){let y=m.slice();for(let E=1;E<f-1;E++)m[E]=Math.max(b[E],(y[E-1]+2*y[E]+y[E+1])/4)}}for(let x=0;x<s.count;x++){if(!o[x])continue;let m=n[3*x],p=n[3*x+1],_=n[3*x+2],w=g*pe.smoothstep(_,0,.07)*(1-pe.smoothstep(Math.abs(m)/r,.092,.119))*pe.smoothstep(p/r,.515,.603)*(1-pe.smoothstep(p/r,.744,.812));if(!w)continue;let b=Math.atan2(m,_),A=b-.64*t*Math.sin(2*b),y=Math.sin(A),E=Math.cos(A),v=p-.07*t*pe.smoothstep(p/r,.56,.675),M=(v-h)/l,P=Math.floor(M),C=1/0;for(let R of u){let I=y*R.x+E*R.z;I>.01&&(C=Math.min(C,(pe.lerp(R.support[P],R.support[P+1],M-P)+.018)/I))}let S=.14*t*Math.exp(-((C*y/.065)**2));s.setXYZ(x,pe.lerp(s.getX(x),C*y,w),pe.lerp(s.getY(x),v,w),pe.lerp(s.getZ(x),C*E-S,w))}}var Fo={Flat:{height:6e-4,radius:.0068,dimple:0,falloff:.66,fabric:0},Protruding:{height:.0078,radius:.0062,dimple:0,falloff:.49,fabric:1},Inverted:{height:.0018,radius:.0069,dimple:.0054,falloff:.58,fabric:-1},Rounded:{height:.0048,radius:.0075,dimple:0,falloff:.76,fabric:.6},Tapered:{height:.0092,radius:.0068,dimple:0,falloff:.95,fabric:1.2},Dimpled:{height:.0035,radius:.0069,dimple:.0027,falloff:.59,fabric:.35}},cu=[1762,8434];function Qd(i,e,t,n,s,r){let{position:o,normal:a}=i.attributes,c=i.getAttribute("papillaCoord")??new ft(new Float32Array(o.count*3),3);c.array.fill(0),i.setAttribute("papillaCoord",c),c.needsUpdate=!0;let l=1-pe.clamp(s,0,1),h=cu.map(p=>new F().fromArray(n,3*p));if(i.userData.papillaCenters=l>.1?h:[],!l)return;let f=new F,u=new F,d=new F,g=new F,x=new F,m=new F;for(let p=0;p<h.length;p++){let _=h[p],w=e[p];d.set(0,0,0);for(let y of w){let E=f.fromArray(t,3*y).distanceTo(_),v=Math.max(0,1-Math.abs(E-.022)/.012);v&&d.addScaledVector(g.fromBufferAttribute(a,y),v)}d.lengthSq()<1e-6&&d.set(.18*Math.sign(_.x),0,1),d.normalize(),x.set(0,1,0).cross(d).normalize(),m.crossVectors(d,x);let b=0,A=0;for(let y of w){u.fromArray(t,3*y).sub(_);let E=Math.hypot(u.dot(x),u.dot(m)),v=Math.max(0,1-Math.abs(E-.023)/.007);!v||Math.abs(u.dot(d))>.021||(b+=v*u.dot(d),A+=v)}b=A?b/A:0;for(let y of w){if(u.fromArray(t,3*y).sub(_),Math.abs(u.dot(d))>.036)continue;let E=u.dot(x),v=u.dot(m),M=Math.hypot(E,v);if(M>=.063)continue;c.setXYZ(y,E,v,l*(1-pe.smoothstep(M,.051,.063)));let P=1-pe.smoothstep(M,.01,.033);if(!P)continue;f.fromBufferAttribute(o,y);let C=u.copy(f).sub(_).dot(d),S=Math.hypot(E,v*1.1),R=Math.max(0,1-(S/r.radius)**(2/r.falloff))**2,I=Math.exp(-((E/.0024)**2+(v/.00165)**2)),D=r.height*R-r.dimple*I,L=b+7*(.023**2-M*M)+D;f.addScaledVector(d,l*P*(L-C)),o.setXYZ(y,f.x,f.y,f.z)}}}var hu={Balanced:{},Round:{width:.11,upper:.12,lift:.047},Teardrop:{upper:-.095,width:.055,lift:-.035},Bell:{upper:-.12,flare:.23,lift:-.06},Athletic:{width:.2,depth:-.08,lift:.055},Slender:{width:-.13,lift:-.055,depth:.04},Relaxed:{lift:-.12,upper:-.06,width:.035},"East-west":{spacing:.092,angle:.135},"Side-set":{spacing:.105,width:-.03},"Close-set":{spacing:-.09,width:.025},Asymmetric:{asymmetry:.065}},ps="AA A B C D DD E F FF G GG H HH J JJ K KK L".split(" "),sc=Fo,Pr={bustShape:"Balanced",cupLabel:"C",nippleType:"Flat"},Bs=ps.indexOf(Pr.cupLabel);function ep(i){if(Number.isFinite(i.breastSize)){let e=Math.max(-1,Math.min(1,i.breastSize));i.cupLabel=ps[Math.round(Bs+e*(e<0?Bs:ps.length-1-Bs))]}delete i.breastSize,ps.includes(i.cupLabel)||(i.cupLabel=Pr.cupLabel),Object.hasOwn(hu,i.bustShape)||(i.bustShape=Pr.bustShape),Object.hasOwn(sc,i.nippleType)||(i.nippleType=Pr.nippleType)}function tp(i){let e=ps.indexOf(i.cupLabel)-Bs,t=hu[i.bustShape];return{breastSize:e/(e<0?Bs:ps.length-1-Bs),bustExpansion:Math.max(0,e)*(.0082-8e-4*Math.max(0,e)/(ps.length-1-Bs)),bustWidth:t.width??0,bustUpper:t.upper??0,bustLift:t.lift??0,bustDepth:t.depth??0,bustFlare:t.flare??0,bustSpacing:t.spacing??0,bustAngle:t.angle??0,bustAsymmetry:t.asymmetry??0,papillaProfile:Object.keys(sc).indexOf(i.nippleType),clothProfile:sc[i.nippleType].fabric}}function np(i,e,t){let n=document.createElement("div");n.className="fit-controls";for(let[r,o,a]of[["bustShape","Breast shape",Object.keys(hu)],["cupLabel","Cup",ps],["nippleType","Nipple type",Object.keys(sc)]]){let c=document.createElement("label"),l=document.createElement("select");l.id=r;for(let h of a)l.add(new Option(h,h));l.value=e[r],l.onchange=()=>t({[r]:l.value}),c.append(o,l),n.append(c)}let s=document.createElement("div");s.className="fit-note",s.textContent="Cup labels are relative to the torso. Fabric can soften or hide the selected profile.",i.append(n,s)}var Ni=class{constructor(e,t,n=.012){this.pitch=n;let s=[1/0,1/0,1/0],r=s.map(()=>-1/0);for(let _=0;_<e.length;_++){let w=_%3;s[w]=Math.min(s[w],e[_]),r[w]=Math.max(r[w],e[_])}this.origin=s.map(_=>_-3*n);let[o,a,c]=this.size=r.map((_,w)=>Math.ceil((_-s[w])/n)+7),l=e.map((_,w)=>(_-this.origin[w%3])/n),h=new Map;for(let _=0;_<t.length;_+=3){let w=3*t[_],b=3*t[_+1],A=3*t[_+2],y=l[w],E=l[w+1],v=l[b]-y,M=l[b+1]-E,P=l[A]-y,C=l[A+1]-E,S=v*C-M*P;if(!(Math.abs(S)<1e-7))for(let R=Math.ceil(Math.min(E,E+M,E+C));R<=Math.max(E,E+M,E+C);R++)for(let I=Math.ceil(Math.min(y,y+v,y+P));I<=Math.max(y,y+v,y+P);I++){let D=((I-y)*C-(R-E)*P)/S,L=(v*(R-E)-M*(I-y))/S;if(D<0||L<0||D+L>1)continue;let k=R*o+I;h.has(k)||h.set(k,[]),h.get(k).push(l[w+2]+D*(l[b+2]-l[w+2])+L*(l[A+2]-l[w+2]))}}let f=this.values=new Float32Array(o*a*c).fill(1e7),u=new Uint8Array(f.length);for(let[_,w]of h){w.sort((y,E)=>y-E);let b=w.filter((y,E)=>!E||y-w[E-1]>1e-4),A=0;for(let y=0;y<c;y++){for(;A<b.length&&b[A]<y;)A++;let E=Math.min(y-(b[A-1]??-1e4),(b[A]??1e4)-y),v=_+y*o*a;f[v]=E*E,u[v]=A%2}}let d=Math.max(o,a),g=new Int32Array(d),x=new Float64Array(d+1),m=new Float32Array(d);function p(_,w,b){let A=0;x[0]=-1/0,x[1]=1/0,g[0]=0;for(let y=0;y<b;y++)m[y]=f[_+y*w];for(let y=1;y<b;y++){let E;do{let v=g[A];if(E=(m[y]+y*y-m[v]-v*v)/(2*(y-v)),E>x[A])break;A--}while(A>=0);g[++A]=y,x[A]=E,x[A+1]=1/0}A=0;for(let y=0;y<b;y++){for(;x[A+1]<y;)A++;f[_+y*w]=(y-g[A])**2+m[g[A]]}}for(let _=0;_<c;_++){for(let w=0;w<a;w++)p((_*a+w)*o,1,o);for(let w=0;w<o;w++)p(_*o*a+w,o,a)}for(let _=0;_<f.length;_++)f[_]=Math.sqrt(f[_])*n*(u[_]?-1:1)}sample(e,t,n,s){let[r,o,a]=this.size,c=this.origin,l=this.pitch,h=(e-c[0])/l,f=(t-c[1])/l,u=(n-c[2])/l;if(h<0||f<0||u<0||h>=r-1||f>=o-1||u>=a-1)return 1;let d=Math.floor(h),g=Math.floor(f),x=Math.floor(u),m=h-d,p=f-g,_=u-x,w=r*o,b=d+r*g+w*x,A=this.values,y=A[b],E=A[b+1],v=A[b+r],M=A[b+r+1],P=A[b+w],C=A[b+w+1],S=A[b+w+r],R=A[b+w+r+1],I=y+(E-y)*m,D=v+(M-v)*m,L=P+(C-P)*m,k=S+(R-S)*m,O=I+(D-I)*p,B=L+(k-L)*p;return s[0]=((1-_)*((1-p)*(E-y)+p*(M-v))+_*((1-p)*(C-P)+p*(R-S)))/l,s[1]=((1-_)*(D-I)+_*(k-L))/l,s[2]=(B-O)/l,O+(B-O)*_}};var ip={aura:{face:{slap:["nox-v1-hit-02.wav","nox-v1-hit-short-06.wav","nox-v2-hit-short-10.wav","nox-v1-hit-short-07.wav","nox-v1-breath-shocked-01.wav","montreal-46-surprise.wav","nox-v2-breath-gasp-04.wav","nox-v2-breath-gasp-01.wav","montreal-58-surprise.wav","nox-v2-pain-02.wav"],pinch:["gruntwork-02.wav","nox-v2-effort-09.wav","nox-v1-effort-09.wav","nox-v1-pain-05.wav","nox-v2-pain-04.wav","nox-v2-pain-01.wav","nox-v2-pain-03.wav","nox-v1-breath-gasp-04.wav","nox-v1-breath-gasp-06.wav","nox-v2-breath-gasp-02.wav"],press:["nox-v1-breath-moderate-sequence-05-take5.wav","nox-v1-breath-moderate-sequence-06-take3.wav","nox-v1-breath-moderate-sequence-08-take5.wav","nox-v1-sigh-13.wav","nox-v2-reflexion-mouth-close-08.wav","nox-v1-reflexion-mouth-close-15.wav","nox-v1-nod-02.wav","nox-v1-nod-07.wav","nox-v2-reflexion-mouth-open-01.wav","nox-v1-nod-06.wav"]},scalp:{slap:["skyrae-05.wav","nox-v2-hit-03.wav","nox-v2-hit-short-09.wav","nox-v1-breath-shocked-06.wav","nox-v1-breath-shocked-07.wav","nox-v1-breath-shocked-03.wav","nox-v1-breath-gasp-03.wav","nox-v1-breath-gasp-09.wav","nox-v1-breath-gasp-08.wav","nox-v1-breath-gasp-05.wav"],pinch:["gruntwork-06.wav","nox-v1-effort-04.wav","nox-v1-effort-26.wav","gruntwork-24.wav","montreal-60-pain.wav","nox-v1-pain-01.wav","nox-v1-breath-gasp-02.wav","montreal-60-surprise.wav","nox-v1-breath-shocked-04.wav","nox-v1-breath-shocked-10.wav"],press:["nox-v1-breath-nose-fast-sequence-02-take2.wav","nox-v1-breath-moderate-sequence-02-take1.wav","nox-v1-breath-moderate-sequence-07-take4.wav","nox-v1-reflexion-mouth-open-01.wav","nox-v1-sigh-02.wav","nox-v1-sigh-07.wav","nox-v2-reflexion-mouth-open-03.wav","nox-v2-reflexion-mouth-open-04.wav","nox-v1-reflexion-mouth-close-05.wav","nox-v2-reflexion-mouth-close-03.wav"]},neck:{slap:["nox-v2-hit-short-06.wav","nox-v1-hit-short-10.wav","skyrae-02.wav","nox-v2-hit-short-07.wav","montreal-45-surprise.wav","montreal-53-surprise.wav","nox-v1-breath-shocked-09.wav","nox-v1-breath-shocked-02.wav","nox-v1-breath-gasp-01.wav","nox-v1-pain-08.wav"],pinch:["nox-v2-effort-10.wav","nox-v1-effort-35.wav","nox-v1-effort-18.wav","nox-v1-effort-03.wav","nox-v1-pain-03.wav","nox-v1-pain-06.wav","nox-v1-pain-04.wav","nox-v1-breath-shocked-05.wav","nox-v1-breath-shocked-08.wav","nox-v2-breath-gasp-03.wav"],press:["nox-v1-breath-frozen-sequence-02-take1.wav","nox-v1-breath-strong-sequence-01-take4.wav","nox-v1-breath-single-11.wav","nox-v1-sigh-12.wav","nox-v1-reflexion-mouth-close-06.wav","nox-v1-sigh-14.wav","nox-v1-reflexion-mouth-close-04.wav","nox-v1-reflexion-mouth-close-07.wav","gruntwork-01.wav","gruntwork-35.wav"]},chest:{slap:["nox-v1-hit-03.wav","nox-v1-hit-short-20.wav","nox-v2-hit-04.wav","nox-v2-hit-short-08.wav","nox-v1-breath-gasp-07.wav","nox-v1-breath-shocked-01.wav","montreal-46-surprise.wav","nox-v2-breath-gasp-04.wav","nox-v2-effort-07.wav","nox-v1-effort-24.wav"],pinch:["gruntwork-07.wav","nox-v2-effort-06.wav","nox-v1-effort-11.wav","nox-v1-effort-31.wav","nox-v1-pain-07.wav","montreal-58-pain.wav","nox-v2-breath-gasp-01.wav","montreal-58-surprise.wav","nox-v1-nod-04.wav","nox-v1-sigh-05.wav"],press:["nox-v1-breath-moderate-sequence-02-take3.wav","nox-v1-breath-moderate-sequence-09-take5.wav","nox-v1-breath-moderate-sequence-01-take5.wav","nox-v1-breath-moderate-sequence-05-take3.wav","nox-v1-reflexion-mouth-close-01.wav","nox-v1-sigh-06.wav","nox-v1-reflexion-mouth-close-11.wav","nox-v1-reflexion-mouth-close-02.wav","cici-2-attack-2.wav","nox-v1-effort-22.wav"]},abdomen:{slap:["nox-v1-hit-short-13.wav","nox-v2-hit-short-05.wav","nox-v1-hit-short-11.wav","nox-v1-breath-gasp-04.wav","nox-v1-breath-gasp-06.wav","nox-v2-breath-gasp-02.wav","gruntwork-16.wav","nox-v1-effort-21.wav","cici-3-jump-3.wav","nox-v1-effort-13.wav"],pinch:["nox-v2-effort-02.wav","gruntwork-09.wav","cici-3-jump-2.wav","nox-v2-effort-12.wav","nox-v1-effort-32.wav","nox-v1-effort-08.wav","nox-v1-pain-02.wav","nox-v1-breath-shocked-06.wav","nox-v2-reflexion-mouth-close-04.wav","nox-v2-reflexion-mouth-close-07.wav"],press:["nox-v1-breath-strong-sequence-02-take2.wav","nox-v1-breath-moderate-sequence-08-take2.wav","nox-v1-breath-single-10.wav","nox-v2-reflexion-mouth-close-06.wav","nox-v1-sigh-03.wav","nox-v1-nod-03.wav","nox-v1-reflexion-mouth-close-10.wav","nox-v1-effort-20.wav","nox-v1-effort-16.wav","nox-v1-effort-30.wav"]},back:{slap:["nox-v1-hit-01.wav","nox-v1-hit-short-21.wav","skyrae-06.wav","nox-v1-hit-short-18.wav","skyrae-03.wav","nox-v1-breath-shocked-07.wav","nox-v1-breath-shocked-03.wav","nox-v1-breath-gasp-03.wav","gruntwork-04.wav","cici-2-attack-3.wav"],pinch:["cici-3-attack-3.wav","nox-v1-effort-27.wav","cici-3-attack-2.wav","gruntwork-17.wav","gruntwork-29.wav","nox-v2-effort-05.wav","nox-v2-pain-05.wav","nox-v1-breath-gasp-09.wav","nox-v1-breath-gasp-08.wav","nox-v1-sigh-15.wav"],press:["nox-v1-breath-moderate-sequence-02-take4.wav","nox-v1-breath-strong-sequence-02-take4.wav","nox-v1-breath-moderate-sequence-01-take2.wav","nox-v2-reflexion-mouth-close-05.wav","nox-v1-reflexion-mouth-open-02.wav","nox-v1-reflexion-mouth-close-09.wav","nox-v1-reflexion-mouth-close-14.wav","nox-v1-reflexion-mouth-close-12.wav","nox-v1-reflexion-mouth-open-03.wav","cici-3-attack-1.wav"]},hip:{slap:["nox-v2-hit-01.wav","nox-v1-hit-short-09.wav","nox-v1-hit-short-22.wav","nox-v2-hit-short-01.wav","nox-v1-breath-gasp-05.wav","nox-v1-breath-gasp-02.wav","montreal-60-surprise.wav","gruntwork-05.wav","gruntwork-25.wav","gruntwork-33.wav"],pinch:["nox-v1-effort-19.wav","nox-v1-effort-05.wav","gruntwork-13.wav","cici-3-jump-1.wav","gruntwork-11.wav","nox-v2-pain-02.wav","nox-v1-breath-shocked-04.wav","nox-v2-reflexion-mouth-open-06.wav","nox-v1-reflexion-mouth-close-13.wav","nox-v2-reflexion-mouth-close-01.wav"],press:["nox-v1-breath-single-04.wav","nox-v1-breath-moderate-sequence-08-take1.wav","nox-v1-breath-single-05.wav","nox-v1-breath-nose-single-01.wav","nox-v1-reflexion-mouth-open-05.wav","nox-v1-reflexion-mouth-close-03.wav","nox-v2-reflexion-mouth-open-05.wav","nox-v1-sigh-08.wav","nox-v1-sigh-01.wav","nox-v1-effort-25.wav"]},glutes:{slap:["aura-0.wav","aura-2.wav","aura-3.wav","aura-5.wav","nox-v1-hit-short-17.wav","nox-v2-hit-short-03.wav","nox-v1-hit-short-02.wav","nox-v2-hit-short-02.wav","nox-v1-breath-shocked-10.wav","montreal-45-surprise.wav"],pinch:["aura-1.wav","aura-4.wav","nox-v2-effort-08.wav","gruntwork-30.wav","gruntwork-27.wav","cici-2-jump-2.wav","nox-v1-effort-07.wav","montreal-53-surprise.wav","nox-v1-breath-shocked-09.wav","nox-v1-nod-01.wav"],press:["nox-v1-breath-moderate-sequence-07-take5.wav","nox-v1-breath-moderate-sequence-01-take4.wav","nox-v1-breath-moderate-sequence-05-take2.wav","nox-v2-reflexion-mouth-open-02.wav","nox-v2-reflexion-mouth-close-02.wav","nox-v2-reflexion-mouth-close-09.wav","nox-v1-reflexion-mouth-close-08.wav","nox-v1-nod-05.wav","nox-v1-sigh-04.wav","nox-v1-reflexion-mouth-open-04.wav"]},shoulder:{slap:["nox-v2-hit-02.wav","nox-v1-hit-short-05.wav","nox-v2-hit-short-04.wav","nox-v1-hit-short-14.wav","nox-v1-hit-short-04.wav","nox-v1-breath-shocked-02.wav","nox-v1-breath-gasp-01.wav","nox-v1-breath-shocked-05.wav","nox-v1-breath-shocked-08.wav","nox-v2-effort-01.wav"],pinch:["nox-v1-effort-34.wav","gruntwork-21.wav","nox-v1-effort-29.wav","nox-v2-effort-03.wav","nox-v1-effort-10.wav","nox-v1-pain-05.wav","nox-v2-pain-04.wav","nox-v2-breath-gasp-03.wav","nox-v1-breath-gasp-07.wav","vocalsound-f1110-0-sigh.wav"],press:["nox-v1-breath-single-08.wav","nox-v1-breath-moderate-sequence-06-take1.wav","nox-v1-breath-moderate-sequence-02-take5.wav","vocalsound-f0962-0-sigh.wav","vocalsound-f1097-0-sigh.wav","vocalsound-f0676-0-sigh.wav","vocalsound-f1047-0-sigh.wav","vocalsound-f0229-0-sigh.wav","vocalsound-f0843-0-sigh.wav","cici-2-attack-1.wav"]},upperArm:{slap:["nox-v1-hit-short-12.wav","nox-v1-hit-short-16.wav","skyrae-01.wav","nox-v1-hit-short-15.wav","skyrae-04.wav","nox-v1-breath-shocked-01.wav","montreal-46-surprise.wav","gruntwork-08.wav","gruntwork-36.wav","nox-v1-effort-12.wav"],pinch:["nox-v1-effort-23.wav","gruntwork-14.wav","nox-v1-effort-14.wav","nox-v1-effort-06.wav","gruntwork-03.wav","gruntwork-26.wav","nox-v2-pain-01.wav","nox-v2-pain-03.wav","nox-v2-breath-gasp-04.wav","vocalsound-f0995-0-sigh.wav"],press:["nox-v1-breath-single-12.wav","nox-v1-breath-frozen-sequence-01-take3.wav","nox-v1-breath-strong-sequence-02-take5.wav","vocalsound-f1261-0-sigh.wav","vocalsound-f0622-0-sigh.wav","vocalsound-f0146-0-sigh.wav","vocalsound-f0703-0-sigh.wav","vocalsound-f0919-0-sigh.wav","vocalsound-f0567-0-sigh.wav","nox-v1-effort-28.wav"]},forearm:{slap:["nox-v1-hit-short-19.wav","nox-v1-hit-short-08.wav","nox-v1-hit-short-01.wav","nox-v1-hit-short-03.wav","nox-v2-breath-gasp-01.wav","montreal-58-surprise.wav","nox-v1-breath-gasp-04.wav","nox-v1-effort-15.wav","nox-v2-effort-04.wav","montreal-60-pain.wav"],pinch:["gruntwork-10.wav","nox-v2-effort-11.wav","nox-v1-effort-02.wav","gruntwork-34.wav","gruntwork-28.wav","gruntwork-31.wav","nox-v1-pain-01.wav","nox-v1-pain-08.wav","nox-v1-breath-gasp-06.wav","nox-v2-breath-gasp-02.wav"],press:["nox-v1-breath-strong-sequence-02-take3.wav","nox-v1-breath-strong-sequence-01-take1.wav","nox-v1-breath-moderate-sequence-05-take4.wav","vocalsound-f0735-0-sigh.wav","vocalsound-f0128-0-sigh.wav","vocalsound-f0835-0-sigh.wav","vocalsound-f0336-0-sigh.wav","vocalsound-f0776-0-sigh.wav","vocalsound-f0280-0-sigh.wav","gruntwork-15.wav"]},hand:{slap:["nox-v1-hit-02.wav","nox-v1-hit-short-06.wav","nox-v2-hit-short-10.wav","nox-v1-breath-shocked-06.wav","nox-v1-breath-shocked-07.wav","nox-v1-breath-shocked-03.wav","nox-v1-breath-gasp-03.wav","nox-v1-breath-gasp-09.wav","nox-v1-breath-gasp-08.wav","nox-v1-pain-03.wav"],pinch:["nox-v1-effort-01.wav","nox-v1-effort-17.wav","gruntwork-12.wav","gruntwork-23.wav","nox-v1-pain-06.wav","nox-v1-pain-04.wav","nox-v1-pain-07.wav","nox-v1-breath-gasp-05.wav","nox-v1-breath-gasp-02.wav","montreal-60-surprise.wav"],press:["nox-v1-breath-frozen-sequence-02-take5.wav","nox-v1-breath-moderate-sequence-09-take1.wav","nox-v1-breath-moderate-sequence-01-take3.wav","vocalsound-f0821-0-sigh.wav","vocalsound-f0631-0-sigh.wav","vocalsound-f0087-0-sigh.wav","vocalsound-f0820-0-sigh.wav","vocalsound-f0496-0-sigh.wav","vocalsound-f0410-0-sigh.wav","vocalsound-f0736-0-sigh.wav"]},thigh:{slap:["aura-6.wav","nox-v1-hit-short-07.wav","skyrae-05.wav","nox-v2-hit-03.wav","nox-v2-hit-short-09.wav","nox-v2-hit-short-06.wav","nox-v1-breath-shocked-04.wav","nox-v1-breath-shocked-10.wav","nox-v1-effort-33.wav","cici-2-jump-1.wav"],pinch:["cici-2-jump-3.wav","gruntwork-32.wav","gruntwork-02.wav","nox-v2-effort-09.wav","nox-v1-effort-09.wav","montreal-58-pain.wav","montreal-45-surprise.wav","vocalsound-f0773-0-sigh.wav","vocalsound-f0157-0-sigh.wav","vocalsound-f0165-0-sigh.wav"],press:["nox-v1-breath-strong-sequence-01-take3.wav","nox-v1-breath-strong-sequence-02-take1.wav","nox-v1-breath-single-09.wav","nox-v1-breath-frozen-sequence-01-take4.wav","vocalsound-f1061-0-sigh.wav","vocalsound-f0415-0-sigh.wav","vocalsound-f0457-0-sigh.wav","vocalsound-f0298-0-sigh.wav","vocalsound-f1086-0-sigh.wav","gruntwork-06.wav"]},lowerLeg:{slap:["nox-v1-hit-short-10.wav","skyrae-02.wav","nox-v2-hit-short-07.wav","nox-v1-hit-03.wav","nox-v1-hit-short-20.wav","montreal-53-surprise.wav","nox-v1-breath-shocked-09.wav","nox-v1-breath-shocked-02.wav","nox-v1-effort-04.wav","nox-v1-effort-26.wav"],pinch:["gruntwork-24.wav","nox-v2-effort-10.wav","nox-v1-effort-35.wav","nox-v1-effort-18.wav","nox-v1-effort-03.wav","gruntwork-01.wav","nox-v1-pain-02.wav","nox-v2-pain-05.wav","nox-v1-breath-gasp-01.wav","vocalsound-f0617-0-sigh.wav"],press:["nox-v1-breath-single-02.wav","nox-v1-breath-single-01.wav","nox-v1-breath-moderate-sequence-04-take2.wav","vocalsound-f0109-0-sigh.wav","vocalsound-f0647-0-sigh.wav","vocalsound-f0405-0-sigh.wav","vocalsound-f0912-0-sigh.wav","vocalsound-f0710-0-sigh.wav","vocalsound-f1149-0-sigh.wav","gruntwork-35.wav"]},foot:{slap:["nox-v2-hit-04.wav","nox-v2-hit-short-08.wav","nox-v1-hit-short-13.wav","nox-v2-hit-short-05.wav","nox-v1-breath-shocked-05.wav","nox-v1-breath-shocked-08.wav","nox-v2-breath-gasp-03.wav","nox-v1-breath-gasp-07.wav","nox-v1-breath-shocked-01.wav","nox-v2-pain-02.wav"],pinch:["nox-v2-effort-07.wav","nox-v1-effort-24.wav","gruntwork-07.wav","nox-v2-effort-06.wav","nox-v1-pain-05.wav","nox-v2-pain-04.wav","nox-v2-pain-01.wav","montreal-46-surprise.wav","nox-v2-breath-gasp-04.wav","nox-v2-breath-gasp-01.wav"],press:["nox-v1-breath-moderate-sequence-08-take4.wav","nox-v1-breath-frozen-sequence-02-take2.wav","nox-v1-breath-moderate-sequence-09-take4.wav","vocalsound-f1249-0-sigh.wav","vocalsound-f0234-0-sigh.wav","vocalsound-f0585-1-sigh.wav","vocalsound-f1042-0-sigh.wav","vocalsound-f0513-0-sigh.wav","vocalsound-f0412-0-sigh.wav","vocalsound-f1014-0-sigh.wav"]}},ciciMedium:{face:{slap:["nox-v1-hit-short-02.wav","nox-v1-hit-short-19.wav","nox-v1-hit-short-22.wav","nox-v1-hit-short-16.wav","nox-v1-breath-shocked-02.wav","nox-v1-breath-shocked-04.wav","nox-v1-breath-shocked-03.wav","nox-v1-breath-gasp-09.wav","nox-v1-breath-shocked-05.wav","nox-v1-pain-07.wav"],pinch:["nox-v1-effort-25.wav","nox-v1-effort-26.wav","nox-v1-effort-34.wav","nox-v1-pain-01.wav","nox-v1-pain-05.wav","nox-v1-pain-04.wav","nox-v1-pain-06.wav","nox-v1-breath-gasp-04.wav","nox-v1-breath-gasp-05.wav","nox-v1-breath-shocked-08.wav"],press:["nox-v1-breath-nose-fast-sequence-02-take2.wav","nox-v1-breath-moderate-sequence-02-take4.wav","nox-v1-breath-frozen-sequence-02-take2.wav","nox-v1-reflexion-mouth-open-05.wav","nox-v1-nod-03.wav","nox-v1-sigh-12.wav","nox-v1-nod-02.wav","nox-v1-reflexion-mouth-close-12.wav","nox-v1-reflexion-mouth-open-03.wav","nox-v1-reflexion-mouth-close-06.wav"]},scalp:{slap:["nox-v1-hit-short-05.wav","nox-v1-hit-03.wav","nox-v1-hit-short-15.wav","nox-v1-breath-gasp-02.wav","nox-v1-breath-gasp-07.wav","nox-v1-breath-shocked-06.wav","nox-v1-breath-gasp-03.wav","nox-v1-breath-shocked-07.wav","nox-v1-breath-gasp-08.wav","nox-v1-breath-shocked-01.wav"],pinch:["nox-v1-effort-33.wav","nox-v1-effort-09.wav","nox-v1-effort-29.wav","nox-v1-effort-15.wav","nox-v1-pain-02.wav","nox-v1-pain-03.wav","nox-v1-breath-shocked-09.wav","nox-v1-breath-gasp-06.wav","nox-v1-breath-shocked-10.wav","nox-v1-breath-gasp-01.wav"],press:["nox-v1-breath-frozen-sequence-01-take3.wav","nox-v1-breath-moderate-sequence-09-take4.wav","nox-v1-breath-moderate-sequence-09-take3.wav","nox-v1-nod-06.wav","nox-v1-sigh-15.wav","nox-v1-reflexion-mouth-close-09.wav","nox-v1-reflexion-mouth-open-01.wav","nox-v1-reflexion-mouth-close-02.wav","nox-v1-sigh-07.wav","nox-v1-sigh-08.wav"]},neck:{slap:["nox-v1-hit-short-18.wav","nox-v1-hit-short-20.wav","nox-v1-hit-short-17.wav","nox-v1-hit-short-10.wav","montreal-53-surprise.wav","montreal-46-surprise.wav","montreal-60-surprise.wav","montreal-58-surprise.wav","montreal-45-surprise.wav","nox-v1-pain-08.wav"],pinch:["cici-2-attack-3.wav","nox-v1-effort-22.wav","nox-v1-effort-28.wav","cici-2-jump-2.wav","montreal-60-pain.wav","montreal-58-pain.wav","nox-v2-pain-03.wav","nox-v2-breath-gasp-01.wav","nox-v2-breath-gasp-04.wav","nox-v2-breath-gasp-03.wav"],press:["nox-v1-breath-moderate-sequence-06-take1.wav","nox-v1-breath-frozen-sequence-02-take5.wav","nox-v1-breath-single-02.wav","nox-v1-reflexion-mouth-close-14.wav","nox-v1-sigh-03.wav","nox-v1-reflexion-mouth-open-04.wav","nox-v1-sigh-13.wav","nox-v1-reflexion-mouth-close-15.wav","nox-v1-effort-35.wav","nox-v1-effort-21.wav"]},chest:{slap:["nox-v1-hit-short-04.wav","nox-v1-hit-short-21.wav","nox-v1-hit-02.wav","nox-v1-hit-short-01.wav","nox-v2-breath-gasp-02.wav","nox-v1-breath-shocked-02.wav","nox-v1-breath-shocked-04.wav","nox-v1-breath-shocked-03.wav","nox-v1-effort-03.wav","cici-2-jump-1.wav"],pinch:["nox-v1-effort-10.wav","nox-v1-effort-08.wav","cici-2-attack-2.wav","nox-v1-effort-18.wav","nox-v2-pain-02.wav","nox-v2-pain-04.wav","nox-v1-breath-gasp-09.wav","nox-v1-breath-shocked-05.wav","nox-v1-nod-05.wav","nox-v1-reflexion-mouth-close-04.wav"],press:["nox-v1-breath-frozen-sequence-02-take1.wav","nox-v1-breath-moderate-sequence-07-take2.wav","nox-v1-breath-moderate-sequence-01-take5.wav","nox-v1-breath-single-01.wav","nox-v1-nod-07.wav","nox-v1-sigh-01.wav","nox-v1-sigh-04.wav","nox-v1-reflexion-mouth-close-11.wav","cici-2-attack-1.wav","nox-v1-effort-16.wav"]},abdomen:{slap:["nox-v1-hit-short-13.wav","nox-v1-hit-short-03.wav","nox-v1-hit-short-14.wav","nox-v1-breath-gasp-04.wav","nox-v1-breath-gasp-05.wav","nox-v1-breath-shocked-08.wav","nox-v1-effort-14.wav","nox-v1-effort-05.wav","nox-v1-effort-27.wav","nox-v1-effort-02.wav"],pinch:["nox-v1-effort-01.wav","nox-v1-effort-30.wav","nox-v1-effort-24.wav","nox-v1-effort-13.wav","nox-v1-effort-07.wav","nox-v1-effort-20.wav","nox-v2-pain-05.wav","nox-v1-breath-gasp-02.wav","nox-v1-reflexion-mouth-close-05.wav","nox-v1-reflexion-mouth-close-08.wav"],press:["nox-v1-breath-frozen-sequence-01-take2.wav","nox-v1-breath-moderate-sequence-04-take3.wav","nox-v1-breath-single-13.wav","nox-v1-sigh-14.wav","nox-v1-sigh-02.wav","nox-v1-reflexion-mouth-close-10.wav","nox-v1-reflexion-mouth-close-01.wav","nox-v1-effort-23.wav","nox-v1-effort-31.wav","nox-v1-effort-11.wav"]},back:{slap:["nox-v1-hit-01.wav","nox-v1-hit-short-09.wav","nox-v1-hit-short-11.wav","nox-v1-hit-short-12.wav","nox-v1-hit-short-08.wav","nox-v1-breath-gasp-07.wav","nox-v1-breath-shocked-06.wav","nox-v1-breath-gasp-03.wav","nox-v1-effort-32.wav","cici-2-jump-3.wav"],pinch:["nox-v1-effort-19.wav","nox-v1-effort-06.wav","nox-v1-effort-17.wav","nox-v1-effort-04.wav","nox-v1-effort-12.wav","gruntwork-33.wav","nox-v2-pain-01.wav","nox-v1-breath-shocked-07.wav","nox-v1-breath-gasp-08.wav","nox-v1-sigh-06.wav"],press:["nox-v1-breath-moderate-sequence-01-take2.wav","nox-v1-breath-frozen-sequence-01-take1.wav","nox-v1-breath-moderate-sequence-08-take3.wav","nox-v1-reflexion-mouth-close-07.wav","nox-v1-sigh-05.wav","nox-v1-reflexion-mouth-close-03.wav","nox-v1-nod-01.wav","nox-v1-reflexion-mouth-close-13.wav","nox-v1-nod-04.wav","gruntwork-31.wav"]},hip:{slap:["nox-v1-hit-short-07.wav","nox-v1-hit-short-06.wav","skyrae-05.wav","skyrae-06.wav","nox-v1-breath-shocked-01.wav","nox-v1-breath-shocked-09.wav","nox-v1-breath-gasp-06.wav","gruntwork-21.wav","gruntwork-04.wav","gruntwork-14.wav"],pinch:["gruntwork-13.wav","gruntwork-23.wav","gruntwork-34.wav","gruntwork-36.wav","gruntwork-24.wav","nox-v1-pain-07.wav","nox-v1-breath-shocked-10.wav","nox-v1-reflexion-mouth-open-02.wav","nox-v2-reflexion-mouth-open-05.wav","nox-v2-reflexion-mouth-close-01.wav"],press:["nox-v1-breath-moderate-sequence-05-take2.wav","nox-v1-breath-strong-sequence-02-take4.wav","nox-v1-breath-moderate-sequence-02-take5.wav","nox-v1-breath-moderate-sequence-07-take4.wav","nox-v2-reflexion-mouth-close-02.wav","nox-v2-reflexion-mouth-close-07.wav","nox-v2-reflexion-mouth-close-04.wav","nox-v2-reflexion-mouth-open-02.wav","nox-v2-reflexion-mouth-close-03.wav","gruntwork-28.wav"]},glutes:{slap:["cici-2-1.wav","cici-2-2.wav","skyrae-03.wav","skyrae-02.wav","skyrae-01.wav","skyrae-04.wav","nox-v1-breath-gasp-01.wav","montreal-53-surprise.wav","montreal-46-surprise.wav","gruntwork-26.wav"],pinch:["gruntwork-32.wav","gruntwork-09.wav","gruntwork-05.wav","gruntwork-11.wav","gruntwork-16.wav","montreal-60-surprise.wav","montreal-58-surprise.wav","nox-v2-reflexion-mouth-open-04.wav","nox-v2-reflexion-mouth-open-06.wav","nox-v2-reflexion-mouth-open-01.wav"],press:["nox-v1-breath-moderate-sequence-07-take3.wav","nox-v1-breath-strong-sequence-02-take3.wav","nox-v1-breath-strong-sequence-01-take1.wav","nox-v2-reflexion-mouth-close-05.wav","nox-v2-reflexion-mouth-close-09.wav","nox-v2-reflexion-mouth-open-03.wav","nox-v2-reflexion-mouth-close-08.wav","nox-v2-reflexion-mouth-close-06.wav","vocalsound-f0872-0-sigh.wav","vocalsound-f0281-0-sigh.wav"]},shoulder:{slap:["cici-2-3.wav","nox-v2-hit-short-10.wav","nox-v2-hit-short-04.wav","nox-v2-hit-02.wav","nox-v2-hit-01.wav","nox-v2-hit-short-06.wav","montreal-45-surprise.wav","nox-v2-breath-gasp-01.wav","nox-v2-breath-gasp-04.wav","nox-v2-breath-gasp-03.wav"],pinch:["gruntwork-07.wav","gruntwork-29.wav","gruntwork-35.wav","gruntwork-30.wav","gruntwork-03.wav","nox-v1-pain-01.wav","nox-v1-pain-05.wav","nox-v2-breath-gasp-02.wav","nox-v1-breath-shocked-02.wav","vocalsound-f0232-0-sigh.wav"],press:["nox-v1-breath-strong-sequence-02-take5.wav","nox-v1-breath-nose-single-01.wav","nox-v1-breath-moderate-sequence-01-take3.wav","vocalsound-f0592-2-sigh.wav","vocalsound-f0117-0-sigh.wav","vocalsound-f0274-0-sigh.wav","vocalsound-f1274-0-sigh.wav","vocalsound-f1219-0-sigh.wav","vocalsound-f1261-0-sigh.wav","gruntwork-02.wav"]},upperArm:{slap:["nox-v2-hit-04.wav","nox-v2-hit-short-01.wav","nox-v2-hit-short-03.wav","nox-v2-hit-03.wav","nox-v2-hit-short-02.wav","nox-v1-breath-shocked-04.wav","nox-v1-breath-shocked-03.wav","gruntwork-10.wav","gruntwork-12.wav","gruntwork-25.wav"],pinch:["gruntwork-27.wav","gruntwork-08.wav","gruntwork-15.wav","gruntwork-01.wav","gruntwork-17.wav","gruntwork-06.wav","nox-v1-pain-04.wav","nox-v1-pain-06.wav","nox-v1-breath-gasp-09.wav","vocalsound-f0085-0-sigh.wav"],press:["nox-v1-breath-strong-sequence-01-take5.wav","nox-v1-breath-moderate-sequence-02-take3.wav","nox-v1-breath-moderate-sequence-09-take1.wav","vocalsound-f0933-0-sigh.wav","vocalsound-f0614-0-sigh.wav","vocalsound-f0810-0-sigh.wav","vocalsound-f0961-0-sigh.wav","vocalsound-f0797-0-sigh.wav","vocalsound-f0165-0-sigh.wav","nox-v2-effort-04.wav"]},forearm:{slap:["nox-v2-hit-short-07.wav","nox-v2-hit-short-08.wav","nox-v2-hit-short-09.wav","nox-v2-hit-short-05.wav","nox-v1-breath-shocked-05.wav","nox-v1-breath-gasp-04.wav","nox-v1-breath-gasp-05.wav","cici-3-jump-2.wav","nox-v2-effort-06.wav","nox-v1-pain-02.wav"],pinch:["nox-v2-effort-10.wav","cici-3-jump-1.wav","cici-3-attack-3.wav","nox-v2-effort-03.wav","nox-v2-effort-01.wav","nox-v2-effort-05.wav","nox-v1-pain-03.wav","nox-v1-pain-08.wav","nox-v1-breath-shocked-08.wav","nox-v1-breath-gasp-02.wav"],press:["nox-v1-breath-strong-sequence-01-take4.wav","nox-v1-breath-moderate-sequence-01-take4.wav","nox-v1-breath-moderate-sequence-02-take1.wav","vocalsound-f0437-0-sigh.wav","vocalsound-f1154-0-sigh.wav","vocalsound-f0830-0-sigh.wav","vocalsound-f0311-0-sigh.wav","vocalsound-f0463-0-sigh.wav","vocalsound-f0405-0-sigh.wav","nox-v2-effort-02.wav"]},hand:{slap:["nox-v1-hit-short-02.wav","nox-v1-hit-short-19.wav","nox-v1-hit-short-22.wav","nox-v1-breath-gasp-07.wav","nox-v1-breath-shocked-06.wav","nox-v1-breath-gasp-03.wav","nox-v1-breath-shocked-07.wav","nox-v1-breath-gasp-08.wav","nox-v1-breath-shocked-01.wav","montreal-60-pain.wav"],pinch:["nox-v2-effort-07.wav","cici-3-jump-3.wav","nox-v2-effort-09.wav","nox-v2-effort-11.wav","montreal-58-pain.wav","nox-v2-pain-03.wav","nox-v2-pain-02.wav","nox-v1-breath-shocked-09.wav","nox-v1-breath-gasp-06.wav","nox-v1-breath-shocked-10.wav"],press:["nox-v1-breath-frozen-sequence-01-take4.wav","nox-v1-breath-moderate-sequence-08-take5.wav","nox-v1-breath-moderate-sequence-05-take4.wav","vocalsound-f0294-0-sigh.wav","vocalsound-f1189-0-sigh.wav","vocalsound-f0622-0-sigh.wav","vocalsound-f0229-0-sigh.wav","vocalsound-f0581-3-sigh.wav","vocalsound-f0569-0-sigh.wav","vocalsound-f1265-0-sigh.wav"]},thigh:{slap:["nox-v1-hit-short-16.wav","nox-v1-hit-short-05.wav","nox-v1-hit-03.wav","nox-v1-hit-short-15.wav","nox-v1-hit-short-18.wav","nox-v1-breath-gasp-01.wav","montreal-53-surprise.wav","cici-3-attack-2.wav","nox-v2-effort-12.wav","nox-v2-effort-08.wav"],pinch:["cici-3-attack-1.wav","nox-v1-effort-25.wav","nox-v1-effort-26.wav","nox-v1-effort-34.wav","nox-v1-effort-33.wav","nox-v2-pain-04.wav","montreal-46-surprise.wav","vocalsound-f0607-3-sigh.wav","vocalsound-f1141-0-sigh.wav","vocalsound-f0631-0-sigh.wav"],press:["nox-v1-breath-frozen-sequence-02-take4.wav","nox-v1-breath-moderate-sequence-08-take2.wav","nox-v1-breath-moderate-sequence-05-take5.wav","nox-v1-breath-single-09.wav","vocalsound-f0978-0-sigh.wav","vocalsound-f0593-0-sigh.wav","vocalsound-f0585-0-sigh.wav","vocalsound-f1288-1-sigh.wav","vocalsound-f0499-0-sigh.wav","nox-v1-effort-09.wav"]},lowerLeg:{slap:["nox-v1-hit-short-20.wav","nox-v1-hit-short-17.wav","nox-v1-hit-short-10.wav","nox-v1-hit-short-04.wav","nox-v1-hit-short-21.wav","montreal-60-surprise.wav","montreal-58-surprise.wav","montreal-45-surprise.wav","nox-v1-effort-29.wav","nox-v1-effort-15.wav"],pinch:["cici-2-attack-3.wav","nox-v1-effort-22.wav","nox-v1-effort-28.wav","cici-2-jump-2.wav","nox-v1-effort-35.wav","nox-v1-effort-21.wav","nox-v2-pain-05.wav","nox-v2-pain-01.wav","nox-v2-breath-gasp-01.wav","vocalsound-f1137-0-sigh.wav"],press:["nox-v1-breath-moderate-sequence-09-take5.wav","nox-v1-breath-single-10.wav","nox-v1-breath-moderate-sequence-09-take2.wav","vocalsound-f1061-0-sigh.wav","vocalsound-f0109-0-sigh.wav","vocalsound-f0511-0-sigh.wav","vocalsound-f0739-0-sigh.wav","vocalsound-f0816-0-sigh.wav","vocalsound-f0149-0-sigh.wav","nox-v1-effort-03.wav"]},foot:{slap:["nox-v1-hit-02.wav","nox-v1-hit-short-01.wav","nox-v1-hit-short-13.wav","nox-v1-hit-short-03.wav","nox-v2-breath-gasp-04.wav","nox-v2-breath-gasp-03.wav","nox-v2-breath-gasp-02.wav","nox-v1-breath-shocked-02.wav","nox-v1-breath-shocked-04.wav","nox-v1-pain-07.wav"],pinch:["cici-2-jump-1.wav","nox-v1-effort-10.wav","nox-v1-effort-08.wav","cici-2-attack-2.wav","nox-v1-pain-01.wav","nox-v1-pain-05.wav","nox-v1-pain-04.wav","nox-v1-breath-shocked-03.wav","nox-v1-breath-gasp-09.wav","nox-v1-breath-shocked-05.wav"],press:["nox-v1-breath-moderate-sequence-04-take2.wav","nox-v1-breath-single-05.wav","nox-v1-breath-single-11.wav","vocalsound-f0122-0-sigh.wav","vocalsound-f0302-0-sigh.wav","vocalsound-f0147-0-sigh.wav","vocalsound-f1204-0-sigh.wav","vocalsound-f1042-0-sigh.wav","vocalsound-f0236-0-sigh.wav","vocalsound-f1244-0-sigh.wav"]}},ciciMature:{face:{slap:["nox-v2-hit-03.wav","nox-v2-hit-short-06.wav","nox-v2-hit-short-09.wav","nox-v2-hit-short-05.wav","nox-v2-breath-gasp-02.wav","nox-v2-breath-gasp-04.wav","nox-v2-breath-gasp-03.wav","nox-v2-breath-gasp-01.wav","montreal-46-surprise.wav","nox-v2-pain-02.wav"],pinch:["cici-3-attack-1.wav","nox-v2-effort-10.wav","nox-v2-effort-07.wav","nox-v2-pain-01.wav","nox-v2-pain-05.wav","nox-v2-pain-03.wav","nox-v2-pain-04.wav","montreal-60-surprise.wav","montreal-45-surprise.wav","montreal-53-surprise.wav"],press:["nox-v1-breath-strong-sequence-01-take3.wav","nox-v1-breath-strong-sequence-01-take1.wav","nox-v1-breath-single-05.wav","nox-v2-reflexion-mouth-open-03.wav","nox-v2-reflexion-mouth-open-02.wav","nox-v2-reflexion-mouth-close-03.wav","nox-v2-reflexion-mouth-close-02.wav","nox-v2-reflexion-mouth-close-07.wav","nox-v2-reflexion-mouth-close-08.wav","nox-v2-reflexion-mouth-open-01.wav"]},scalp:{slap:["nox-v2-hit-short-07.wav","nox-v2-hit-short-01.wav","nox-v2-hit-02.wav","montreal-58-surprise.wav","nox-v1-breath-gasp-07.wav","nox-v1-breath-shocked-04.wav","nox-v1-breath-gasp-05.wav","nox-v1-breath-shocked-01.wav","nox-v1-breath-shocked-07.wav","nox-v1-breath-gasp-01.wav"],pinch:["nox-v2-effort-01.wav","cici-3-attack-3.wav","cici-3-jump-3.wav","cici-3-jump-2.wav","montreal-60-pain.wav","montreal-58-pain.wav","nox-v1-breath-shocked-02.wav","nox-v1-breath-gasp-02.wav","nox-v1-breath-shocked-06.wav","nox-v1-breath-shocked-03.wav"],press:["nox-v1-breath-single-04.wav","nox-v1-breath-moderate-sequence-03-take2.wav","nox-v1-breath-moderate-sequence-09-take4.wav","nox-v2-reflexion-mouth-close-06.wav","nox-v2-reflexion-mouth-open-04.wav","nox-v2-reflexion-mouth-open-05.wav","nox-v2-reflexion-mouth-close-05.wav","nox-v2-reflexion-mouth-close-01.wav","nox-v2-reflexion-mouth-open-06.wav","nox-v2-reflexion-mouth-close-09.wav"]},neck:{slap:["nox-v2-hit-short-08.wav","nox-v2-hit-short-03.wav","nox-v2-hit-short-02.wav","nox-v2-hit-01.wav","nox-v1-breath-shocked-09.wav","nox-v1-breath-gasp-04.wav","nox-v1-breath-gasp-03.wav","nox-v1-breath-gasp-08.wav","nox-v1-breath-shocked-10.wav","nox-v1-pain-06.wav"],pinch:["nox-v2-effort-05.wav","nox-v2-effort-04.wav","nox-v2-effort-12.wav","nox-v2-effort-03.wav","nox-v1-pain-08.wav","nox-v1-pain-01.wav","nox-v1-pain-04.wav","nox-v1-breath-shocked-05.wav","nox-v1-breath-gasp-06.wav","nox-v1-breath-shocked-08.wav"],press:["nox-v1-breath-frozen-sequence-02-take2.wav","nox-v1-breath-moderate-sequence-06-take3.wav","nox-v1-breath-moderate-sequence-08-take3.wav","nox-v2-reflexion-mouth-close-04.wav","nox-v1-nod-05.wav","nox-v1-reflexion-mouth-close-06.wav","nox-v1-sigh-06.wav","nox-v1-nod-06.wav","nox-v2-effort-06.wav","nox-v2-effort-11.wav"]},chest:{slap:["nox-v2-hit-04.wav","nox-v2-hit-short-10.wav","nox-v2-hit-short-04.wav","skyrae-02.wav","nox-v1-breath-gasp-09.wav","nox-v2-breath-gasp-02.wav","nox-v2-breath-gasp-04.wav","nox-v2-breath-gasp-03.wav","nox-v2-effort-02.wav","nox-v2-effort-09.wav"],pinch:["cici-3-jump-1.wav","nox-v2-effort-08.wav","cici-3-attack-2.wav","gruntwork-25.wav","nox-v1-pain-03.wav","nox-v1-pain-07.wav","nox-v2-breath-gasp-01.wav","montreal-46-surprise.wav","nox-v1-reflexion-mouth-close-01.wav","nox-v1-sigh-08.wav"],press:["nox-v1-breath-moderate-sequence-07-take3.wav","nox-v1-breath-moderate-sequence-07-take4.wav","nox-v1-breath-frozen-sequence-02-take5.wav","nox-v1-breath-moderate-sequence-06-take5.wav","nox-v1-sigh-13.wav","nox-v1-nod-02.wav","nox-v1-sigh-05.wav","nox-v1-reflexion-mouth-close-07.wav","gruntwork-08.wav","gruntwork-09.wav"]},abdomen:{slap:["skyrae-06.wav","skyrae-05.wav","skyrae-01.wav","montreal-60-surprise.wav","montreal-45-surprise.wav","montreal-53-surprise.wav","gruntwork-04.wav","gruntwork-15.wav","gruntwork-35.wav","gruntwork-30.wav"],pinch:["gruntwork-12.wav","gruntwork-10.wav","gruntwork-28.wav","gruntwork-13.wav","gruntwork-02.wav","gruntwork-05.wav","nox-v1-pain-02.wav","montreal-58-surprise.wav","nox-v1-reflexion-mouth-close-14.wav","nox-v1-sigh-01.wav"],press:["nox-v1-breath-strong-sequence-02-take4.wav","nox-v1-breath-single-12.wav","nox-v1-breath-moderate-sequence-08-take4.wav","nox-v1-sigh-02.wav","nox-v1-reflexion-mouth-close-03.wav","nox-v1-nod-07.wav","nox-v1-reflexion-mouth-close-09.wav","gruntwork-21.wav","gruntwork-01.wav","gruntwork-26.wav"]},back:{slap:["skyrae-04.wav","skyrae-03.wav","nox-v1-hit-short-04.wav","nox-v1-hit-short-12.wav","nox-v1-hit-short-07.wav","nox-v1-breath-gasp-07.wav","nox-v1-breath-shocked-04.wav","nox-v1-breath-gasp-05.wav","gruntwork-34.wav","gruntwork-24.wav"],pinch:["gruntwork-23.wav","gruntwork-32.wav","gruntwork-17.wav","gruntwork-07.wav","gruntwork-33.wav","gruntwork-31.wav","nox-v1-pain-05.wav","nox-v1-breath-shocked-01.wav","nox-v1-breath-shocked-07.wav","nox-v1-nod-01.wav"],press:["nox-v1-breath-frozen-sequence-01-take1.wav","nox-v1-breath-strong-sequence-02-take1.wav","nox-v1-breath-nose-fast-sequence-02-take2.wav","nox-v1-reflexion-mouth-close-08.wav","nox-v1-reflexion-mouth-close-10.wav","nox-v1-sigh-15.wav","nox-v1-reflexion-mouth-close-15.wav","nox-v1-sigh-03.wav","nox-v1-reflexion-mouth-close-04.wav","gruntwork-27.wav"]},hip:{slap:["nox-v1-hit-short-14.wav","nox-v1-hit-short-17.wav","nox-v1-hit-short-11.wav","nox-v1-hit-short-05.wav","nox-v1-breath-gasp-01.wav","nox-v1-breath-shocked-02.wav","nox-v1-breath-gasp-02.wav","gruntwork-03.wav","gruntwork-29.wav","gruntwork-16.wav"],pinch:["gruntwork-14.wav","gruntwork-36.wav","gruntwork-06.wav","gruntwork-11.wav","cici-2-attack-1.wav","nox-v2-pain-02.wav","nox-v1-breath-shocked-06.wav","nox-v1-reflexion-mouth-close-05.wav","nox-v1-reflexion-mouth-open-01.wav","nox-v1-sigh-07.wav"],press:["nox-v1-breath-strong-sequence-01-take4.wav","nox-v1-breath-moderate-sequence-04-take3.wav","nox-v1-breath-moderate-sequence-07-take2.wav","nox-v1-breath-moderate-sequence-01-take4.wav","nox-v1-nod-03.wav","nox-v1-reflexion-mouth-open-02.wav","nox-v1-nod-04.wav","nox-v1-reflexion-mouth-close-02.wav","nox-v1-reflexion-mouth-close-12.wav","nox-v1-effort-26.wav"]},glutes:{slap:["cici-3-1.wav","cici-3-2.wav","nox-v1-hit-short-10.wav","nox-v1-hit-short-09.wav","nox-v1-hit-01.wav","nox-v1-hit-short-01.wav","nox-v1-breath-shocked-03.wav","nox-v1-breath-shocked-09.wav","nox-v1-breath-gasp-04.wav","nox-v1-effort-27.wav"],pinch:["nox-v1-effort-01.wav","nox-v1-effort-12.wav","nox-v1-effort-23.wav","nox-v1-effort-31.wav","nox-v1-effort-04.wav","nox-v1-breath-gasp-03.wav","nox-v1-breath-gasp-08.wav","nox-v1-reflexion-mouth-close-13.wav","nox-v1-reflexion-mouth-close-11.wav","nox-v1-reflexion-mouth-open-05.wav"],press:["nox-v1-breath-moderate-sequence-05-take5.wav","nox-v1-breath-single-08.wav","nox-v1-breath-moderate-sequence-01-take2.wav","nox-v1-sigh-04.wav","nox-v1-sigh-12.wav","nox-v1-sigh-14.wav","nox-v1-reflexion-mouth-open-04.wav","nox-v1-reflexion-mouth-open-03.wav","vocalsound-f1074-0-sigh.wav","vocalsound-f1288-0-sigh.wav"]},shoulder:{slap:["nox-v1-hit-short-22.wav","nox-v1-hit-short-13.wav","nox-v1-hit-02.wav","nox-v1-hit-03.wav","nox-v1-hit-short-06.wav","nox-v1-breath-shocked-10.wav","nox-v1-breath-shocked-05.wav","nox-v1-breath-gasp-06.wav","nox-v1-breath-shocked-08.wav","nox-v1-effort-10.wav"],pinch:["nox-v1-effort-34.wav","nox-v1-effort-07.wav","nox-v1-effort-20.wav","nox-v1-effort-30.wav","nox-v1-effort-17.wav","nox-v2-pain-01.wav","nox-v2-pain-05.wav","nox-v1-breath-gasp-09.wav","nox-v2-breath-gasp-02.wav","vocalsound-f0974-0-sigh.wav"],press:["nox-v1-breath-frozen-sequence-02-take4.wav","nox-v1-breath-moderate-sequence-01-take1.wav","nox-v1-breath-strong-sequence-02-take5.wav","vocalsound-f0890-0-sigh.wav","vocalsound-f0296-0-sigh.wav","vocalsound-f0254-0-sigh.wav","vocalsound-f0236-0-sigh.wav","vocalsound-f0052-0-sigh.wav","vocalsound-f0916-0-sigh.wav","nox-v1-effort-16.wav"]},upperArm:{slap:["cici-3-3.wav","nox-v1-hit-short-21.wav","nox-v1-hit-short-18.wav","nox-v1-hit-short-16.wav","nox-v1-hit-short-19.wav","nox-v1-hit-short-03.wav","nox-v2-breath-gasp-04.wav","nox-v2-breath-gasp-03.wav","nox-v1-effort-35.wav","nox-v1-effort-25.wav"],pinch:["nox-v1-effort-21.wav","nox-v1-effort-22.wav","nox-v1-effort-19.wav","cici-2-attack-2.wav","nox-v1-effort-08.wav","nox-v1-effort-02.wav","nox-v2-pain-03.wav","nox-v2-pain-04.wav","nox-v2-breath-gasp-01.wav","vocalsound-f0978-0-sigh.wav"],press:["nox-v1-breath-moderate-sequence-02-take4.wav","nox-v1-breath-frozen-sequence-02-take1.wav","nox-v1-breath-frozen-sequence-01-take3.wav","vocalsound-f1264-0-sigh.wav","vocalsound-f0378-0-sigh.wav","vocalsound-f0067-0-sigh.wav","vocalsound-f0517-0-sigh.wav","vocalsound-f0480-0-sigh.wav","vocalsound-f0373-0-sigh.wav","cici-2-attack-3.wav"]},forearm:{slap:["nox-v1-hit-short-02.wav","nox-v1-hit-short-15.wav","nox-v1-hit-short-08.wav","nox-v1-hit-short-20.wav","montreal-46-surprise.wav","montreal-60-surprise.wav","montreal-45-surprise.wav","nox-v1-effort-11.wav","nox-v1-effort-29.wav","montreal-60-pain.wav"],pinch:["nox-v1-effort-18.wav","nox-v1-effort-14.wav","cici-2-jump-3.wav","nox-v1-effort-33.wav","nox-v1-effort-06.wav","nox-v1-effort-13.wav","montreal-58-pain.wav","nox-v1-pain-06.wav","montreal-53-surprise.wav","montreal-58-surprise.wav"],press:["nox-v1-breath-moderate-sequence-08-take5.wav","nox-v1-breath-moderate-sequence-01-take5.wav","nox-v1-breath-moderate-sequence-02-take3.wav","vocalsound-f1217-0-sigh.wav","vocalsound-f0468-0-sigh.wav","vocalsound-f0964-0-sigh.wav","vocalsound-f1068-0-sigh.wav","vocalsound-f0889-0-sigh.wav","vocalsound-f1149-0-sigh.wav","nox-v1-effort-09.wav"]},hand:{slap:["nox-v2-hit-03.wav","nox-v2-hit-short-06.wav","nox-v2-hit-short-09.wav","nox-v1-breath-gasp-07.wav","nox-v1-breath-shocked-04.wav","nox-v1-breath-gasp-05.wav","nox-v1-breath-shocked-01.wav","nox-v1-breath-shocked-07.wav","nox-v1-breath-gasp-01.wav","nox-v1-pain-08.wav"],pinch:["nox-v1-effort-32.wav","cici-2-jump-1.wav","cici-2-jump-2.wav","nox-v1-effort-05.wav","nox-v1-pain-01.wav","nox-v1-pain-04.wav","nox-v1-pain-03.wav","nox-v1-breath-shocked-02.wav","nox-v1-breath-gasp-02.wav","nox-v1-breath-shocked-06.wav"],press:["nox-v1-breath-moderate-sequence-05-take4.wav","nox-v1-breath-moderate-sequence-02-take1.wav","nox-v1-breath-single-09.wav","vocalsound-f0669-0-sigh.wav","vocalsound-f1276-0-sigh.wav","vocalsound-f1073-1-sigh.wav","vocalsound-f0710-0-sigh.wav","vocalsound-f0511-0-sigh.wav","vocalsound-f0310-0-sigh.wav","vocalsound-f0182-0-sigh.wav"]},thigh:{slap:["nox-v2-hit-short-05.wav","nox-v2-hit-short-07.wav","nox-v2-hit-short-01.wav","nox-v2-hit-02.wav","nox-v2-hit-short-08.wav","nox-v1-breath-shocked-03.wav","nox-v1-breath-shocked-09.wav","nox-v1-effort-15.wav","nox-v1-effort-24.wav","nox-v1-effort-28.wav"],pinch:["nox-v1-effort-03.wav","cici-3-attack-1.wav","nox-v2-effort-10.wav","nox-v2-effort-07.wav","nox-v2-effort-01.wav","nox-v1-pain-07.wav","nox-v1-breath-gasp-04.wav","vocalsound-f0858-0-sigh.wav","vocalsound-f0458-0-sigh.wav","vocalsound-f1055-0-sigh.wav"],press:["nox-v1-breath-strong-sequence-02-take3.wav","nox-v1-breath-moderate-sequence-08-take1.wav","nox-v1-breath-frozen-sequence-01-take2.wav","nox-v1-breath-single-11.wav","vocalsound-f1073-0-sigh.wav","vocalsound-f0241-0-sigh.wav","vocalsound-f1009-0-sigh.wav","vocalsound-f0590-0-sigh.wav","vocalsound-f0369-0-sigh.wav","cici-3-attack-3.wav"]},lowerLeg:{slap:["nox-v2-hit-short-03.wav","nox-v2-hit-short-02.wav","nox-v2-hit-01.wav","nox-v2-hit-04.wav","nox-v2-hit-short-10.wav","nox-v1-breath-gasp-03.wav","nox-v1-breath-gasp-08.wav","nox-v1-breath-shocked-10.wav","cici-3-jump-3.wav","cici-3-jump-2.wav"],pinch:["nox-v2-effort-05.wav","nox-v2-effort-04.wav","nox-v2-effort-12.wav","nox-v2-effort-03.wav","nox-v2-effort-06.wav","nox-v2-effort-11.wav","nox-v1-pain-02.wav","nox-v1-pain-05.wav","nox-v1-breath-shocked-05.wav","vocalsound-f0336-0-sigh.wav"],press:["nox-v1-breath-moderate-sequence-02-take5.wav","nox-v1-breath-strong-sequence-01-take5.wav","nox-v1-breath-moderate-sequence-09-take5.wav","vocalsound-f0229-0-sigh.wav","vocalsound-f0368-0-sigh.wav","vocalsound-f1176-0-sigh.wav","vocalsound-f0676-0-sigh.wav","vocalsound-f0465-0-sigh.wav","vocalsound-f0629-0-sigh.wav","nox-v2-effort-02.wav"]},foot:{slap:["nox-v2-hit-short-04.wav","skyrae-02.wav","skyrae-06.wav","skyrae-05.wav","nox-v1-breath-gasp-06.wav","nox-v1-breath-shocked-08.wav","nox-v1-breath-gasp-09.wav","nox-v2-breath-gasp-02.wav","nox-v2-breath-gasp-04.wav","nox-v2-pain-02.wav"],pinch:["nox-v2-effort-09.wav","cici-3-jump-1.wav","nox-v2-effort-08.wav","cici-3-attack-2.wav","nox-v2-pain-01.wav","nox-v2-pain-05.wav","nox-v2-pain-03.wav","nox-v2-breath-gasp-03.wav","nox-v2-breath-gasp-01.wav","montreal-46-surprise.wav"],press:["nox-v1-breath-frozen-sequence-01-take5.wav","nox-v1-breath-moderate-sequence-06-take1.wav","nox-v1-breath-single-13.wav","vocalsound-f0311-0-sigh.wav","vocalsound-f0927-0-sigh.wav","vocalsound-f0512-0-sigh.wav","vocalsound-f0066-0-sigh.wav","vocalsound-f0736-0-sigh.wav","vocalsound-f0930-0-sigh.wav","vocalsound-f0990-0-sigh.wav"]}}};var uu={aura:{name:"AuraVoice",files:Array.from({length:7},(i,e)=>"aura-"+e+".wav")},ciciMedium:{name:"Cicifyre \xB7 medium",files:[1,2,3].map(i=>"cici-2-"+i+".wav")},ciciMature:{name:"Cicifyre \xB7 mature",files:[1,2,3].map(i=>"cici-3-"+i+".wav")}};function D1(i,e,t){return ip[i]?.[e]?.[t]??[]}var rc=class{constructor(){this.bank="aura",this.buffers=new Map,this.playing=[],this.decks=new Map,this.recent=new Map,this.sequence=0,this.request=0}select(e){!uu[e]||e===this.bank||(this.pause(),this.bank=e)}async load(e){let t=this.buffers.get(e);this.buffers.delete(e);let n=t??fetch("voice/recorded/"+e).then(s=>{if(!s.ok)throw new Error("Voice recording unavailable");return s.arrayBuffer()}).then(s=>this.context.decodeAudioData(s));return this.buffers.set(e,n),this.buffers.size>32&&this.buffers.delete(this.buffers.keys().next().value),t||n.catch(()=>{this.buffers.get(e)===n&&this.buffers.delete(e)}),n}async play(e){let{mode:t,region:n,intensity:s}=e,r=D1(this.bank,n,t);if(!globalThis.AudioContext||!r.length)return;let o=[this.bank,n,t].join("/"),a=this.decks.get(o);a?.length||this.decks.set(o,a=r.slice());let c=Math.min(...a.map(g=>this.recent.get(g)??0)),l=a.filter(g=>(this.recent.get(g)??0)===c),h=l[Math.floor(Math.random()*l.length)];a.splice(a.indexOf(h),1),this.recent.set(h,++this.sequence),this.context??=new AudioContext;let f=this.context,u=this.request,d=this.bank;try{let[,g]=await Promise.all([f.resume(),this.load(h)]);if(this.request!==u||this.bank!==d||f.state!=="running")return;let x=f.createBufferSource(),m=f.createGain();x.buffer=g;let p=.32+.32*Math.min(1,s);m.gain.value=p*{press:.48,pinch:.78,slap:1}[t],x.connect(m).connect(f.destination);let _={source:x,gain:m};x.onended=()=>{x.disconnect(),m.disconnect();let b=this.playing.indexOf(_);b>=0&&this.playing.splice(b,1)};let w=this.playing.filter(b=>!b.fading);if(w.length>=2){let b=w[0];b.fading=!0;let A=f.currentTime;b.gain.gain.setTargetAtTime(0,A,.025),b.source.stop(A+.1)}this.playing.push(_),x.start()}catch(g){this.request===u&&console.warn("Could not play touch recording",g)}}pause(){this.request++;for(let{source:e}of this.playing.splice(0))e.stop()}dispose(){this.pause(),this.buffers.clear(),this.context?.close().catch(()=>{})}};var No=new F;function Gn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;No.copy(e),No[n]=0,No.normalize();let l=.5*o/(o+a),h=1-No.angleTo(i)/c;return Math.sign(No[t])===1?h*l:a/(o+a)+l+l*(1-h)}var oc=class i extends mi{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new F,l=new F,h=new F(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,g=f.length/6,x=new F,m=.5/o;for(let p=0,_=0;p<f.length;p+=3,_+=2)switch(c.fromArray(f,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[p+0]=h.x*Math.sign(c.x)+l.x*r,f[p+1]=h.y*Math.sign(c.y)+l.y*r,f[p+2]=h.z*Math.sign(c.z)+l.z*r,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[_+0]=Gn(x,l,"z","y",r,n),d[_+1]=1-Gn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[_+0]=1-Gn(x,l,"z","y",r,n),d[_+1]=1-Gn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[_+0]=1-Gn(x,l,"x","z",r,e),d[_+1]=Gn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[_+0]=1-Gn(x,l,"x","z",r,e),d[_+1]=1-Gn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[_+0]=1-Gn(x,l,"x","y",r,e),d[_+1]=1-Gn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[_+0]=Gn(x,l,"x","y",r,e),d[_+1]=1-Gn(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function sp(i){let e=[{bone:"Head",match:/Head|Neck/},{bone:"Spine2",match:/Spine1|Spine2/},{bone:"Hips",match:/Hips|Spine$/}];for(let o of e)o.box=new Bt;let{position:t,skinIndex:n,skinWeight:s}=i.bodySurface.mesh.geometry.attributes,r=new F;for(let o=0;o<t.count;o++){let a=0;for(let l=1;l<4;l++)s.getComponent(o,l)>s.getComponent(o,a)&&(a=l);let c=i.bones[n.getComponent(o,a)].name.split(":").pop();e.find(l=>l.match.test(c))?.box.expandByPoint(r.fromBufferAttribute(t,o))}return e.filter(o=>!o.box.isEmpty()).map(o=>{let a=i.bones.find(f=>f.name.endsWith(":"+o.bone));a.updateWorldMatrix(!0,!1);let c=o.box.getSize(new F).multiplyScalar(.49);c.set(1/c.x,1/c.y,1/c.z);let l=o.box.getCenter(new F),h=new Ve().makeScale(...c.toArray()).multiply(new Ve().makeTranslation(-l.x,-l.y,-l.z)).multiply(a.matrixWorld);return{bone:a,bindToSphere:h}})}function fu(i,e,t){let n=i.clone().applyMatrix4(t),s=e.clone().applyMatrix4(t).sub(n),r=Math.max(0,Math.min(1,-n.dot(s)/Math.max(1e-10,s.lengthSq())));return Math.max(0,1-n.addScaledVector(s,r).length())}function U1(i,e,t,n,s){let r=e.clone().sub(i),o=n.clone().sub(t),a=i.clone().sub(t),c=r.lengthSq(),l=o.lengthSq(),h=r.dot(o),f=r.dot(a),u=o.dot(a),d=p=>Math.max(0,Math.min(1,p)),g=c*l-h*h,x=g>1e-10?d((h*u-l*f)/g):0,m=d((h*x+u)/Math.max(1e-10,l));return x=d((h*m-f)/Math.max(1e-10,c)),Math.max(0,1-a.addScaledVector(r,x).addScaledVector(o,-m).length()/s)}function rp(i){let e=[i.upper,i.lower,i.end,i.end.children.find(n=>/Middle1|ToeBase/.test(n.name))].filter(Boolean).map(n=>n.getWorldPosition(new F));return(i.arm?[.13,.1,.09]:[.19,.12,.1]).slice(0,e.length-1).map((n,s)=>[e[s],e[s+1],n*i.lengths[0]])}function ms(i,e,t=[]){let n=e.flatMap(rp),s=new F;return i.map(r=>{let o=0;for(let[a,c,l]of n){let h=Math.max(1,Math.ceil(a.distanceTo(c)/l));for(let f=0;f<=h;f++)s.lerpVectors(a,c,f/h),o=Math.max(o,l-r.distanceToPoint(s))}for(let a of t)o=Math.max(o,.008-r.distanceToPoint(a));return o})}function ac(i,e){return i.every((t,n)=>t<=Math.max(.004,e[n]+.001))}function Oo(i,e,t){let n=e();for(let s=1;s<=t;s++)if(i(s/t),!ac(e(),n)){i((s-1)/t);break}}function op(i,e,t,n){let s=i.obstacles.map(({bone:p,bindToSphere:_})=>(p.updateWorldMatrix(!0,!1),_.clone().multiply(p.matrixWorld.clone().invert()))),r=new F,o=new F,a=new F,c=new F,l=(i.peers??[]).flatMap(rp),h=p=>{n(i,p),i.upper.getWorldPosition(r),i.lower.getWorldPosition(o),i.end.getWorldPosition(a);let _=i.end.children.find(y=>/Middle1|ToeBase/.test(y.name));_?_.getWorldPosition(c):c.copy(a);let w=[[r,o],[o,a],[a,c]],b=i.arm?[.13,.1,.09]:[.19,.12,.1],A=Math.max(0,-Math.min(o.y,a.y,c.y)/i.lengths[0]);for(let y=0;y<w.length;y++)for(let[E,v,M]of l)A=Math.max(A,U1(...w[y],E,v,M+b[y]*i.lengths[0]));r.lerp(o,i.arm?.3:.48);for(let y of s)A=Math.max(A,fu(r,o,y),fu(o,a,y),fu(a,c,y));return A},f=.012,u=h(e),d=e,g=i.chairSupports,x=g&&ms(g,[i]),m=Math.max(1,Math.ceil(Math.max(...t.map((p,_)=>Math.abs(p-e[_])))/5));for(let p=1;p<=m;p++){let _=e.map((b,A)=>b+(t[A]-b)*p/m),w=h(_);if(w>Math.max(f,u+1e-5)||g&&!ac(ms(g,[i]),x)){n(i,d);break}d=_,u=w}}var lc=new F(0,-1,0),ap=new F(1,0,0),k1=new F(0,0,1),Bo=Math.PI/180,gs=i=>i.getWorldQuaternion(new ct),_i=i=>i.getWorldPosition(new F),zo=(i,e)=>new ct().setFromAxisAngle(i,e*Bo);function lp(i,e,t,n,s){let r=!!n,o=r?n.parent:i.parent,a=gs(o),c=(l,h)=>new ct().setFromUnitVectors(_i(h).sub(_i(l)).normalize(),lc).multiply(gs(l));return{upper:i,lower:e,end:t,shoulder:n,base:o,reference:a,arm:r,side:s,upperNeutral:c(i,e),lowerNeutral:c(e,t),footRest:r?null:gs(t),shoulderRest:n?.quaternion.clone(),lengths:[_i(i).distanceTo(_i(e)),_i(e).distanceTo(_i(t))],angles:r?[0,16,0,12]:[0,0,0,1]}}function cp(i,[e,t,n]){let s=new F(-e,0,i.side*t),r=s.length();return zo(s.normalize(),r).multiply(zo(lc,i.side*n))}function du(i,e){let[t,n,s,r]=e;r=pe.clamp(r,0,i.arm?150:141.9);let o=90+40*pe.smoothstep(r,0,90),a=i.arm?t<0?42:172:t<0?18:o,c=i.arm?n<0?30:168:n<0?20:45,l=Math.max(1,Math.hypot(t/a,n/c));return[t/l,n/l,pe.clamp(s,-45,45),r]}function Hn(i,e){i.angles=du(i,e);let t=gs(i.base).multiply(i.reference.clone().invert()),n=cp(i,i.angles);if(i.shoulder){let o=Math.min(18,Math.max(0,Math.hypot(...i.angles.slice(0,2))-30)*.14),a=i.reference.clone().invert().multiply(zo(k1,i.side*o)).multiply(i.reference);i.shoulder.quaternion.copy(a.multiply(i.shoulderRest))}let s=t.multiply(n);i.upper.quaternion.copy(gs(i.upper.parent).invert().multiply(s).multiply(i.upperNeutral));let r=zo(ap,(i.arm?-1:1)*i.angles[3]);i.lower.quaternion.copy(i.upperNeutral.clone().invert().multiply(r).multiply(i.lowerNeutral))}function hp(i,e,t=!1){if(i.seated){let f=i.angles.slice(),u=f.slice(),d=gs(i.upper).multiply(i.upperNeutral.clone().invert());if(t){let p=e.clone().sub(_i(i.upper));u[0]=pe.clamp(Math.atan2(p.z,-p.y)/Bo,87,107),u[1]=pe.clamp(i.side*Math.asin(pe.clamp(p.normalize().x,-1,1))/Bo,2,15)}else{let p=e.clone().sub(_i(i.lower)).applyQuaternion(d.invert());u[3]=pe.clamp(Math.atan2(-p.z,-p.y)/Bo,4,85)}let g=p=>{Hn(i,f.map((_,w)=>pe.lerp(_,u[w],p))),i.end.quaternion.copy(gs(i.lower).invert()).multiply(i.footRest)},x=i.seated.ankleY;Oo(g,()=>[...ms(i.chairSupports,[i]),x-_i(i.end).y],Math.max(1,Math.ceil(Math.max(...u.map((p,_)=>Math.abs(p-f[_])))/4)));return}let n=gs(i.base).multiply(i.reference.clone().invert()),s=e.clone().sub(_i(i.upper)).applyQuaternion(n.invert()),[r,o]=i.lengths,a=i.angles.slice();t||(a[3]=Math.acos(pe.clamp((s.lengthSq()-r*r-o*o)/(2*r*o),-1,1))/Bo),a=du(i,a);let c=lc.clone().multiplyScalar(r);t||c.add(lc.clone().applyQuaternion(zo(ap,(i.arm?-1:1)*a[3])).multiplyScalar(o));let l=f=>c.clone().applyQuaternion(cp(i,f)).distanceToSquared(s),h=l(a);for(let f of[36,24,16,10,6,3,1,.4])for(let u=0;u<(t?2:3);u++){let d=a;for(let g of[-1,1]){let x=d.slice();x[u]+=g*f;let m=du(i,x),p=l(m);p<h-1e-10&&(h=p,a=m)}}i.obstacles?op(i,i.angles,a,Hn):Hn(i,a)}var pu=[8,14,25,42],Ir=()=>new F,mu=i=>i.getWorldPosition(Ir());function F1(i,e,t){let{position:n,normal:s,skinIndex:r,skinWeight:o}=i.geometry.attributes,a=i.skeleton.bones.map((u,d)=>new Xe().setFromMatrix4(new Ve().multiplyMatrices(u.matrixWorld,i.skeleton.boneInverses[d]).multiply(i.bindMatrix))),c=[],l=new Xe,h=Ir(),f=Ir();for(let[u,d]of e){let g=t+.014-d;if(g<=0)continue;l.elements.fill(0);for(let w=0;w<4;w++){let b=o.getComponent(u,w),A=a[r.getComponent(u,w)];for(let y=0;y<9;y++)l.elements[y]+=b*A.elements[y]}if(Math.abs(l.determinant())<1e-5)continue;let x=Ir().fromBufferAttribute(n,u);f.fromBufferAttribute(s,u),c.push([u,x.clone(),f.clone()]);let m=.78*(1-Math.exp(-g/.009)),p=.78*(g-.009*(1-Math.exp(-g/.009))),_=l.clone().invert();x.add(h.set(0,p,0).applyMatrix3(_)),f.applyMatrix3(_.transpose()),f.y/=1-m,f.applyMatrix3(l.transpose()).normalize(),n.setXYZ(u,x.x,x.y,x.z),s.setXYZ(u,f.x,f.y,f.z)}return n.needsUpdate=s.needsUpdate=!0,()=>{for(let[u,d,g]of c)n.setXYZ(u,d.x,d.y,d.z),s.setXYZ(u,g.x,g.y,g.z);n.needsUpdate=s.needsUpdate=!0}}var cc=class{constructor(e){this.group=new Rn,e.add(this.group),this.wood=new Xt({color:8413251,roughness:.62}),this.padding=new Xt({color:5269862,roughness:.88})}sit(e){if(this.standing)return;let{avatar:t,named:n,limbs:s}=e,r=[s.LeftLeg,s.RightLeg],o=[s.LeftArm,s.RightArm],a=o.filter(V=>V.angles.every((X,te)=>X===V.restAngles[te]));this.standing={arms:a.map(V=>({arm:V,angles:V.angles.slice()})),hipY:n.Hips.position.y,legs:r.map(V=>({angles:V.angles.slice(),foot:V.end.quaternion.clone()}))};for(let V of a)Hn(V,pu);for(let V of r)Hn(V,[87,4,0,85]),V.end.quaternion.copy(V.end.parent.getWorldQuaternion(new ct).invert()).multiply(V.footRest);t.group.updateMatrixWorld(!0);let c=mu(n.Hips),l=mu(n.LeftLeg),h=r[0].lengths[0],f=new Bt,u=new Bt,d=Ir(),g=t.bones.map(V=>V.name.split(":").pop()),x=[],m=[],p=new Map,_=new Map(o.map(V=>[V,[]])),w=new Map,b=.018,A=(V,X)=>Math.floor(V/b)+","+Math.floor(X/b),y=1/0;for(let V of[t.bodySurface.mesh,...t.group.children.filter(X=>X.name==="clothes-shoes01")])for(let X of new Set(V.geometry.index.array)){if(V.getVertexPosition(X,d).applyMatrix4(V.matrixWorld),y=Math.min(y,d.y),V!==t.bodySurface.mesh)continue;let te=V.geometry.attributes,H=0;for(let se=1;se<4;se++)te.skinWeight.getComponent(X,se)>te.skinWeight.getComponent(X,H)&&(H=se);let ee=g[te.skinIndex.getComponent(X,H)];if(/Spine|Head|Neck/.test(ee)&&d.z<c.z+.024){let se=[d.x,d.y,d.z].map(z=>Math.floor(z/.028)).join(",");w.has(se)||w.set(se,[X,Ir()])}if(/Hand/.test(ee)&&_.get(ee.startsWith("Left")?o[0]:o[1]).push(X),/UpLeg/.test(ee)){let se=A(d.x,d.z);p.set(se,Math.max(p.get(se)??-1/0,d.y))}!/Hips|UpLeg|Spine/.test(ee)||Math.abs(d.x-c.x)>h*.7||(d.z<l.z-.22*h&&d.y>c.y-h*.46&&d.y<c.y+h*.12&&(f.expandByPoint(d),m.push([X,d.y]),d.z<c.z+.35*h&&x.push(d.y)),d.y>c.y+h*.25&&d.y<c.y+h*.56&&u.expandByPoint(d))}for(let V of this.standing.arms){let{arm:X}=V;for(let te=pu[3];te<=82&&(Hn(X,[...pu.slice(0,3),te]),X.upper.updateWorldMatrix(!0,!0),!!_.get(X).some(ee=>(t.bodySurface.mesh.getVertexPosition(ee,d),d.y<(p.get(A(d.x,d.z))??-1/0)+.004)));te+=2);V.seatedAngles=X.angles.slice()}n.Hips.position.y-=y,t.group.updateMatrixWorld(!0),x.sort((V,X)=>V-X);let E=(x[Math.floor(.08*x.length)]??f.min.y)-y,v=f.min.z-.02,M=l.z-h*.16;this.restoreSkin=F1(t.bodySurface.mesh,m,E+y);let P=f.max.x-f.min.x+.045,C=(M+v)/2,S=.045,R=(V,X,te,H,ee,se,z,Z)=>{let $=new dt(new oc(V,X,te,3,Z),z);$.position.set(H,ee,se),$.castShadow=$.receiveShadow=!0,this.group.add($)};R(P,S,M-v,c.x,E-S/2,C,this.padding,.018),this.seat={left:c.x-P/2,right:c.x+P/2,front:M,back:v,y:E};let I=u.min.z-.024,D=h*.68;R(P*.9,D,.044,c.x,E+h*.57,I,this.padding,.02);for(let V of[-1,1]){let X=c.x+V*(P*.5-.035);for(let te of[v+.036,M-.036])R(.032,E-S,.032,X,(E-S)/2,te,this.wood,.005);R(.03,h*.63,.03,X,E+h*.3,I-.021,this.wood,.005)}let L=this.group.children.map(V=>new Bt().setFromObject(V));for(let V of[...o,...r])V.chairSupports=L;for(let V of r)V.seated={ankleY:mu(V.end).y};let k=[...w.values()],O=k.map(([,V])=>V),B=t.bodySurface.mesh;e.seat={pickMeshes:this.group.children,measureUpperBody:()=>{t.group.updateMatrixWorld(!0);for(let[V,X]of k)B.getVertexPosition(V,X).applyMatrix4(B.matrixWorld);return ms(L,o,O)},tissueSupport:(V,X)=>V==="glutes"||V==="thigh"?.34+.66*Math.min(1,Math.max(0,(X.y-E)/.085)):1},e.release(),e.poseRevision=(e.poseRevision||0)+1}stand(e){if(!this.standing)return;let{limbs:t,named:n}=e;this.restoreSkin(),this.restoreSkin=null,e.seat=null;for(let s of Object.values(t))s.chairSupports=null;n.Hips.position.y=this.standing.hipY;for(let{arm:s,angles:r,seatedAngles:o}of this.standing.arms)s.angles.every((a,c)=>Math.abs(a-o[c])<1e-6)&&Hn(s,r);[t.LeftLeg,t.RightLeg].forEach((s,r)=>{s.seated=!1,Hn(s,this.standing.legs[r].angles),s.end.quaternion.copy(this.standing.legs[r].foot)}),e.avatar.group.updateMatrixWorld(!0);for(let s of this.group.children)s.geometry.dispose();this.group.clear(),this.seat=null,this.standing=null,e.release(),e.poseRevision=(e.poseRevision||0)+1}dispose(){for(let e of this.group.children)e.geometry.dispose();this.group.removeFromParent(),this.wood.dispose(),this.padding.dispose()}};function fp(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new yt,l=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(let h in r){let f=up(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][u]);let g=up(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}}return c}function up(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new ft(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/t;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<t;g++){let x=h.getComponent(u,g);a.setComponent(u+f,g,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var vu={Rosewood:"#995760","Dusty rose":"#bd727b","Peach nude":"#ca907e",Terracotta:"#ac604b",Coral:"#de7769",Ruby:"#b92b48","Classic red":"#c33338",Berry:"#8e385c",Plum:"#722f53",Cocoa:"#845347",Mauve:"#ac7089",Burgundy:"#78253a"},hc={earrings:["Earrings","Pearl studs","Gold hoops","Emerald drops","Jhumkas","Double hoops","Pearl chandeliers","Crystal huggies","Ruby flowers"],nose:["Nose piercing","Gold nose stud","Crystal stud","Nostril hoop","Beaded nath","Double nostril hoop","Floral nose pin","Septum horseshoe"],helix:["Helix piercing","Silver helix hoop","Twin cuffs","Pearl helix stud","Crystal cluster","Beaded helix hoop"],eyebrow:["Eyebrow piercing","Silver curved bar","Ruby curved bar","Gold brow hoop","Crystal brow pair"],lipstick:["Lipstick",...Object.keys(vu)],necklace:["Necklace","Gold pendant","Pearl strand","Silver choker","Ruby collar","Layered gold","Emerald collar","Pearl lariat"],bindi:["Bindi","Kumkum dot","Maroon teardrop","Crystal bindi","Gold halo","Triple kumkum","Pearl crescent"],piercing:["Navel piercing","Silver barbell","Ruby barbell","Gold hoop","Captive bead ring","Twin gem drop","Pearl dangle","Crystal flower"],waistChain:["Belly chain","Fine gold","Silver beads","Double chain","Ruby stations","Pearl festoon","Triple gold"],bracelets:["Bracelets","Gold bangles","Pearl bracelet","Silver cuff","Crystal tennis bracelet","Emerald beads","Mixed bangles","Ruby stations"],anklets:["Anklets","Silver chain","Gold bells","Pearl anklet","Double anklet","Ruby bead chain","Crystal stations"]},N1={gold:[14987614,.91,.24],silver:[14541286,.94,.21],pearl:[16772577,.18,.21],emerald:[1472857,.3,.14],ruby:[10627398,.32,.17],crystal:[15136507,.38,.12],kumkum:[10756904,0,.8],maroon:[7020337,0,.62]},nt=(i=0,e=0,t=0)=>new F(i,e,t),Oi=nt(0,1,0),gu=nt(0,0,1),wn={lobes:[13030,5828],forehead:236,navel:4670};function dp(i,e={}){if(!Object.keys(hc).some(S=>S!=="lipstick"&&e[S]))return;let t=i.bodySurface.mesh,n=t.geometry.attributes,s=t.skeleton,r=new Map,o=new Rn,a=S=>nt().fromBufferAttribute(n.position,S),c=S=>{let R=s.bones.findIndex(I=>I.name.endsWith(":"+S));return nt().setFromMatrixPosition(s.boneInverses[R].clone().invert())},l=new Ui({side:Dt}),h=new dt(t.geometry,l),f=i.group.children.filter(S=>S.name.startsWith("clothes-")&&!S.userData.softPass).map(S=>new dt(S.geometry,l)),u=new ei;function d(S,R,I){let D=S.attributes.position,L=new Uint16Array(D.count*4),k=new Float32Array(D.count*4),O=nt();for(let B=0;B<D.count;B++){let V=I;if(Array.isArray(I)){O.fromBufferAttribute(D,B);let X=1/0;for(let te of I){let H=O.distanceToSquared(te.point);H<X&&(X=H,V=te.vertex)}}for(let X=0;X<4;X++)L[B*4+X]=n.skinIndex.getComponent(V,X),k[B*4+X]=n.skinWeight.getComponent(V,X)}typeof I=="number"&&(S.userData.anchor=I),S.setAttribute("skinIndex",new Qn(L,4)),S.setAttribute("skinWeight",new Je(k,4)),r.has(R)||r.set(R,[]),r.get(R).push(S)}function g(S,R,I,D,L=[1,1,1]){d(new ns(R,16,12).scale(...L).translate(...S.toArray()),I,D)}function x(S,R,I,D,L,k=0){d(new is(R,I,8,40).rotateY(k).translate(...S.toArray()),D,L)}function m(S,R,I,D,L=!1){let k=new gi(S,L);return d(new po(k,L?96:16,R,8,L),I,D),k}function p(S,R,I,D,L,{beads:k,spacing:O=.009,radius:B=.003,pendant:V,overClothes:X=!1}={}){let te=nt().crossVectors(R,gu).normalize(),H=nt().crossVectors(te,R).normalize(),ee=[];for(let z=0;z<48;z++){let Z=2*Math.PI*z/48,$=Math.cos(Z),J=H.clone().multiplyScalar($).addScaledVector(te,Math.sin(Z)),ae=S.clone().addScaledVector(R,-I*Math.max(0,$)**2);u.set(ae,J);let he=u.intersectObject(h,!1)[0];if(!he)continue;let Pe=he.distance;if(X){let re=u.intersectObjects(f,!1).find(ue=>ue.distance>=Pe&&ue.distance<Pe+.035);re&&(Pe=re.distance)}let me=[he.face.a,he.face.b,he.face.c].sort((re,ue)=>a(re).distanceToSquared(he.point)-a(ue).distanceToSquared(he.point))[0];ee.push({point:ae.addScaledVector(J,Pe+Math.max(L,B*(k?1:0))+9e-4),vertex:me})}if(ee.length<12)return;let se=m(ee.map(z=>z.point),L,D,ee,!0);if(k){let z=Math.max(8,Math.round(se.getLength()/O));for(let Z=0;Z<z;Z++)g(se.getPointAt(Z/z),B,k,ee)}if(V){let{point:z,vertex:Z}=ee[0];x(z.clone().add(nt(0,-.003,.001)),.003,85e-5,"gold",Z),g(z.clone().add(nt(0,-.013,.003)),.007,"gold",Z,[.88,1.5,.52]),g(z.clone().add(nt(0,-.013,.006)),.0055,"emerald",Z,[.85,1.45,.4])}}function _(S,R,I,D){g(S,I*.55,"gold",R);for(let L=0;L<5;L++){let k=L*2*Math.PI/5;g(S.clone().add(nt(I*Math.cos(k),I*Math.sin(k),3e-4)),I*.54,D,R)}}function w(S,R,I,D,L,k){let O=S.clone().add(nt(0,-I,0));x(O,I,9e-4,D,R,k),g(O.clone().add(nt(0,-I,0)),.0018,L,R)}function b(S){return nt().fromBufferAttribute(n.normal,S).normalize()}function A(S,R,I,D,L,k){let O=b(R),B=Oi.clone().addScaledVector(O,-O.y).normalize(),V=S.clone().addScaledVector(B,-I*.91).addScaledVector(O,I*.41),X=new Ve().makeBasis(O,B,nt().crossVectors(O,B));d(new is(I,D,10,48).applyMatrix4(X).translate(...V.toArray()),L,R),k&&g(V.clone().addScaledVector(B,-I),D*2.2,k,R)}function y(S,R,I,D){let L=b(R),k=new ct().setFromUnitVectors(gu,L),O=new is(I*.86,I*.17,8,28).applyQuaternion(k);d(O.translate(...S.toArray()),"silver",R);let B=S.clone().addScaledVector(L,I*.28),V=new ns(I,D==="crystal"||D==="ruby"?8:20,8).scale(1,1,.72).applyQuaternion(k);d(V.translate(...B.toArray()),D,R)}function E(S,R){let I=b(S),D=a(S).add(R);u.set(D.clone().addScaledVector(I,.015),I.clone().negate());let L=u.intersectObject(h,!1)[0];return L&&L.distance<.03?L.point:D}if(e.nose){let S=e.nose,R=S==="Septum horseshoe",I=R?326:7645,D=a(I);if(R){let L=D.clone().add(nt(0,-.003,0)),k=new is(.005,9e-4,8,36,Math.PI*1.62).rotateZ(-.31*Math.PI);d(k.translate(...L.toArray()),"silver",I);for(let O of[-.31*Math.PI,1.31*Math.PI])g(L.clone().add(nt(.005*Math.cos(O),.005*Math.sin(O),0)),.0016,"silver",I)}else if(S==="Floral nose pin")_(D,I,.002,"ruby");else if(S.includes("stud"))y(D,I,.0023,S==="Crystal stud"?"crystal":"gold");else{let L=S==="Beaded nath"?.012:.005;if(A(D,I,L,75e-5,"gold",S==="Beaded nath"?"pearl":null),S==="Double nostril hoop"&&A(E(I,nt(.002,0,-.002)),I,L,75e-5,"gold"),S==="Beaded nath")for(let k of[-.004,.004])g(D.clone().add(nt(k,-2*L+.001,-k*.5)),.002,"ruby",I)}}if(e.helix){let R=a(13180),I=e.helix;I==="Pearl helix stud"?g(R,.003,"pearl",13180):I==="Crystal cluster"?_(R,13180,.002,"crystal"):(A(R,13180,.0045,85e-5,"silver",I==="Beaded helix hoop"?"ruby":null),I==="Twin cuffs"&&A(E(13180,nt(0,-.009,.001)),13180,.0045,.001,"gold"))}if(e.eyebrow){let R=a(7331),I=e.eyebrow;if(I==="Gold brow hoop")A(R,7331,.004,85e-5,"gold");else{let D=I==="Ruby curved bar"?"ruby":I==="Crystal brow pair"?"crystal":"silver";for(let L of[-1,1])y(E(7331,nt(.0015*L,.004+.0036*L,0)),7331,.0019,D)}}if(e.earrings)for(let[S,R]of wn.lobes.entries()){let I=S===0?1:-1,D=a(R).add(nt(I*.001,0,.001));switch(e.earrings){case"Pearl studs":g(D,.0048,"pearl",R);break;case"Gold hoops":x(D.clone().add(nt(I*.003,-.012,0)),.0125,.0016,"gold",R,I*.75);break;case"Emerald drops":g(D,.0032,"gold",R),x(D.clone().add(nt(0,-.007,0)),.004,.001,"gold",R),g(D.clone().add(nt(0,-.018,0)),.0065,"emerald",R,[.8,1.45,.7]);break;case"Double hoops":for(let L of[.008,.013])x(D.clone().add(nt(0,-L,0)),L,.0012,"gold",R,I*.65);break;case"Pearl chandeliers":x(D.clone().add(nt(0,-.008,0)),.008,.001,"gold",R);for(let L of[-.006,0,.006])g(D.clone().add(nt(L,-.021+Math.abs(L),0)),.0034,"pearl",R);break;case"Crystal huggies":w(D,R,.005,"silver","crystal",I*.7);break;case"Ruby flowers":_(D,R,.004,"ruby");break;case"Jhumkas":{g(D,.004,"ruby",R);let L=D.clone().add(nt(I*.002,-.018,0));x(D.clone().add(nt(0,-.007,0)),.0045,.001,"gold",R),d(new ns(.009,24,12,0,Math.PI*2,0,Math.PI/2).translate(...L.toArray()),"gold",R);for(let k=0;k<10;k++)g(L.clone().add(nt(.0085*Math.cos(k*Math.PI/5),-.001,.0085*Math.sin(k*Math.PI/5))),.0022,"pearl",R);break}}}let v=wn.forehead,M=a(v),P=nt().fromBufferAttribute(n.normal,v);if(e.bindi){if(e.bindi==="Gold halo"&&x(M.clone().addScaledVector(P,.001),.0048,9e-4,"gold",v),e.bindi==="Triple kumkum")for(let D of[.007,.012])g(M.clone().add(nt(0,D,0)),.0023,"kumkum",v,[1,1,.5]);if(e.bindi==="Pearl crescent")for(let D=-3;D<=3;D++)g(M.clone().add(nt(D*.0017,-.006+4e-4*D*D,.001)),.0012,"pearl",v);let S=e.bindi==="Crystal bindi",R=e.bindi==="Maroon teardrop",I=R?new uo([new ve(0,-.0045),new ve(.0027,-.003),new ve(.0031,-.001),new ve(.0022,.0017),new ve(0,.006)],20):new ns(S?.0034:.004,24,12);I.scale(1,1,S?.43:.18).applyQuaternion(new ct().setFromUnitVectors(gu,P)),d(I.translate(...M.clone().addScaledVector(P,6e-4).toArray()),S?"crystal":R?"maroon":"kumkum",v)}let C=a(wn.navel);if(e.piercing){let S=E(wn.navel,nt(0,.004,0));if(e.piercing==="Gold hoop")A(S,wn.navel,.006,.0012,"gold");else if(e.piercing==="Captive bead ring")A(S,wn.navel,.006,.001,"silver","ruby");else{let R=E(wn.navel,nt(0,.009,0)),I=C.clone();m([R,S.clone().addScaledVector(b(wn.navel),-.003),I],.001,"silver",wn.navel),y(R,wn.navel,.0024,"silver"),y(I,wn.navel,.0043,e.piercing==="Ruby barbell"?"ruby":"silver"),(e.piercing==="Twin gem drop"||e.piercing==="Pearl dangle")&&(x(I.clone().add(nt(0,-.006,0)),.0035,9e-4,"gold",wn.navel),g(I.clone().add(nt(0,-.012,0)),.0037,e.piercing==="Pearl dangle"?"pearl":"emerald",wn.navel,[.85,1.2,.85])),e.piercing==="Crystal flower"&&_(I.clone().add(nt(0,-.003,.003)),wn.navel,.0028,"crystal")}}if(e.necklace){let S=c("Neck").add(nt(0,.036,.008)),R={"Ruby collar":"ruby","Emerald collar":"emerald","Pearl lariat":"pearl"}[e.necklace];if(R||e.necklace==="Layered gold")p(S,Oi,.053,"gold",.0012,{beads:R,radius:.0032,spacing:.012,overClothes:!0}),["Layered gold","Pearl lariat"].includes(e.necklace)&&p(S,Oi,.091,"gold",.0011,{pendant:!0,overClothes:!0});else{let I=e.necklace==="Gold pendant",D=e.necklace==="Pearl strand";p(c("Neck").add(nt(0,.036,.008)),Oi,I?.08:D?.052:.016,I?"gold":"silver",I?.0014:D?9e-4:.0023,{beads:D?"pearl":null,pendant:I,overClothes:!0})}}if(e.waistChain){let S=c("Spine");S.y=C.y+.023;let R=e.waistChain==="Silver beads";p(S,Oi,.021,R?"silver":"gold",.0014,{beads:{"Ruby stations":"ruby","Pearl festoon":"pearl"}[e.waistChain]??(R?"silver":null),spacing:.018,radius:.0025}),["Double chain","Pearl festoon","Triple gold"].includes(e.waistChain)&&p(S,Oi,.037,"gold",.0012),e.waistChain==="Triple gold"&&p(S,Oi,.055,"gold",.0011)}for(let S of["Left","Right"]){if(e.bracelets){let R=c(S+"Hand"),I=c(S+"ForeArm").sub(R).normalize(),D=R.addScaledVector(I,.018),L=e.bracelets==="Pearl bracelet",k=e.bracelets==="Silver cuff";p(D,I,0,k?"silver":"gold",k?.004:.0018,{beads:{"Crystal tennis bracelet":"crystal","Emerald beads":"emerald","Ruby stations":"ruby"}[e.bracelets]??(L?"pearl":null),spacing:e.bracelets==="Ruby stations"?.016:.008,radius:.0038}),e.bracelets==="Mixed bangles"&&p(D.clone().addScaledVector(I,.008),I,0,"silver",.003),e.bracelets==="Gold bangles"&&p(D.addScaledVector(I,.007),I,0,"gold",.0024)}if(e.anklets){let R=e.anklets==="Pearl anklet",I=e.anklets==="Gold bells";p(c(S+"Foot").add(nt(0,.034,0)),Oi,.004,I?"gold":"silver",.0014,{beads:{"Ruby bead chain":"ruby","Crystal stations":"crystal"}[e.anklets]??(R?"pearl":I?"gold":null),spacing:R?.009:.022,radius:R?.003:.0037}),e.anklets==="Double anklet"&&p(c(S+"Foot").add(nt(0,.042,0)),Oi,.002,"gold",.0014)}}l.dispose();for(let[S,R]of r){let[I,D,L]=N1[S],k=new Xt({color:I,metalness:D,roughness:L,flatShading:["ruby","emerald","crystal"].includes(S),side:Dt}),O=fp(R),B=t.geometry.morphAttributes.position??[];B.some(X=>R.some(te=>{let H=te.userData.anchor;return H!==void 0&&(X.getX(H)||X.getY(H)||X.getZ(H))}))&&(O.morphTargetsRelative=!0,O.morphAttributes.position=B.map(X=>{let te=new Float32Array(O.attributes.position.count*3),H=0;for(let ee of R){let se=ee.attributes.position.count,z=ee.userData.anchor;if(z!==void 0){let Z=X.getX(z),$=X.getY(z),J=X.getZ(z);for(let ae=H;ae<H+se*3;ae+=3)te[ae]=Z,te[ae+1]=$,te[ae+2]=J}H+=se*3}return new ft(te,3)}));for(let X of R)X.dispose();let V=new dn(O,k);O.morphAttributes.position&&(V.morphTargetInfluences=t.morphTargetInfluences),V.bind(s,t.bindMatrix),V.frustumCulled=!1,V.castShadow=V.receiveShadow=!0,V.raycast=()=>{},o.add(V)}return o.name="Jewelry",i.group.add(o),()=>{o.removeFromParent();for(let S of o.children)S.geometry.dispose(),S.material.dispose()}}var pp={type:"change"},yu={type:"start"},gp={type:"end"},uc=new Di,mp=new ln,O1=Math.cos(70*pe.DEG2RAD),Zt=new F,Mn=2*Math.PI,Mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},xu=1e-6,fc=class extends wo{constructor(e,t=null){super(e,t),this.state=Mt.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ls.ROTATE,MIDDLE:ls.DOLLY,RIGHT:ls.PAN},this.touches={ONE:cs.ROTATE,TWO:cs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new ct,this._lastTargetPosition=new F,this._quat=new ct().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new vi,this._sphericalDelta=new vi,this._scale=1,this._panOffset=new F,this._rotateStart=new ve,this._rotateEnd=new ve,this._rotateDelta=new ve,this._panStart=new ve,this._panEnd=new ve,this._panDelta=new ve,this._dollyStart=new ve,this._dollyEnd=new ve,this._dollyDelta=new ve,this._dollyDirection=new F,this._mouse=new ve,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=z1.bind(this),this._onPointerDown=B1.bind(this),this._onPointerUp=V1.bind(this),this._onContextMenu=Z1.bind(this),this._onMouseWheel=W1.bind(this),this._onKeyDown=X1.bind(this),this._onTouchStart=q1.bind(this),this._onTouchMove=Y1.bind(this),this._onMouseDown=G1.bind(this),this._onMouseMove=H1.bind(this),this._interceptControlDown=j1.bind(this),this._interceptControlUp=$1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(pp),this.update(),this.state=Mt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Zt.copy(t).sub(this.target),Zt.applyQuaternion(this._quat),this._spherical.setFromVector3(Zt),this.autoRotate&&this.state===Mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Mn:n>Math.PI&&(n-=Mn),s<-Math.PI?s+=Mn:s>Math.PI&&(s-=Mn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Zt.setFromSpherical(this._spherical),Zt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Zt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Zt.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new F(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Zt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(uc.origin.copy(this.object.position),uc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(uc.direction))<O1?this.object.lookAt(this.target):(mp.setFromNormalAndCoplanarPoint(this.object.up,this.target),uc.intersectPlane(mp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>xu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>xu||this._lastTargetPosition.distanceToSquared(this.target)>xu?(this.dispatchEvent(pp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Mn/60*this.autoRotateSpeed*e:Mn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Zt.setFromMatrixColumn(t,0),Zt.multiplyScalar(-e),this._panOffset.add(Zt)}_panUp(e,t){this.screenSpacePanning===!0?Zt.setFromMatrixColumn(t,1):(Zt.setFromMatrixColumn(t,0),Zt.crossVectors(this.object.up,Zt)),Zt.multiplyScalar(e),this._panOffset.add(Zt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Zt.copy(s).sub(this.target);let r=Zt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ve,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function B1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function z1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function V1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(gp),this.state=Mt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function G1(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ls.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Mt.DOLLY;break;case ls.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Mt.ROTATE}break;case ls.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Mt.PAN}break;default:this.state=Mt.NONE}this.state!==Mt.NONE&&this.dispatchEvent(yu)}function H1(i){switch(this.state){case Mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function W1(i){this.enabled===!1||this.enableZoom===!1||this.state!==Mt.NONE||(i.preventDefault(),this.dispatchEvent(yu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(gp))}function X1(i){this.enabled!==!1&&this._handleKeyDown(i)}function q1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case cs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Mt.TOUCH_ROTATE;break;case cs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Mt.TOUCH_PAN;break;default:this.state=Mt.NONE}break;case 2:switch(this.touches.TWO){case cs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Mt.TOUCH_DOLLY_PAN;break;case cs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Mt.TOUCH_DOLLY_ROTATE;break;default:this.state=Mt.NONE}break;default:this.state=Mt.NONE}this.state!==Mt.NONE&&this.dispatchEvent(yu)}function Y1(i){switch(this._trackPointer(i),this.state){case Mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Mt.NONE}}function Z1(i){this.enabled!==!1&&i.preventDefault()}function j1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var dc=class extends go{constructor(e){super(e),this.type=_n}parse(e){let o=function(v,M){switch(v){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(M||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(M||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(M||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(M||""))}},f=function(v,M,P){M=M||1024;let S=v.pos,R=-1,I=0,D="",L=String.fromCharCode.apply(null,new Uint16Array(v.subarray(S,S+128)));for(;0>(R=L.indexOf(`
`))&&I<M&&S<v.byteLength;)D+=L,I+=L.length,S+=128,L=String.fromCharCode.apply(null,new Uint16Array(v.subarray(S,S+128)));return-1<R?(P!==!1&&(v.pos+=I+R+1),D+L.slice(0,R)):!1},u=function(v){let M=/^#\?(\S+)/,P=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,C=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,S=/^\s*FORMAT=(\S+)\s*$/,R=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,I={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},D,L;for((v.pos>=v.byteLength||!(D=f(v)))&&o(1,"no header found"),(L=D.match(M))||o(3,"bad initial token"),I.valid|=1,I.programtype=L[1],I.string+=D+`
`;D=f(v),D!==!1;){if(I.string+=D+`
`,D.charAt(0)==="#"){I.comments+=D+`
`;continue}if((L=D.match(P))&&(I.gamma=parseFloat(L[1])),(L=D.match(C))&&(I.exposure=parseFloat(L[1])),(L=D.match(S))&&(I.valid|=2,I.format=L[1]),(L=D.match(R))&&(I.valid|=4,I.height=parseInt(L[1],10),I.width=parseInt(L[2],10)),I.valid&2&&I.valid&4)break}return I.valid&2||o(3,"missing format specifier"),I.valid&4||o(3,"missing image size specifier"),I},d=function(v,M,P){let C=M;if(C<8||C>32767||v[0]!==2||v[1]!==2||v[2]&128)return new Uint8Array(v);C!==(v[2]<<8|v[3])&&o(3,"wrong scanline width");let S=new Uint8Array(4*M*P);S.length||o(4,"unable to allocate buffer space");let R=0,I=0,D=4*C,L=new Uint8Array(4),k=new Uint8Array(D),O=P;for(;O>0&&I<v.byteLength;){I+4>v.byteLength&&o(1),L[0]=v[I++],L[1]=v[I++],L[2]=v[I++],L[3]=v[I++],(L[0]!=2||L[1]!=2||(L[2]<<8|L[3])!=C)&&o(3,"bad rgbe scanline format");let B=0,V;for(;B<D&&I<v.byteLength;){V=v[I++];let te=V>128;if(te&&(V-=128),(V===0||B+V>D)&&o(3,"bad scanline data"),te){let H=v[I++];for(let ee=0;ee<V;ee++)k[B++]=H}else k.set(v.subarray(I,I+V),B),B+=V,I+=V}let X=C;for(let te=0;te<X;te++){let H=0;S[R]=k[te+H],H+=C,S[R+1]=k[te+H],H+=C,S[R+2]=k[te+H],H+=C,S[R+3]=k[te+H],R+=4}O--}return S},g=function(v,M,P,C){let S=v[M+3],R=Math.pow(2,S-128)/255;P[C+0]=v[M+0]*R,P[C+1]=v[M+1]*R,P[C+2]=v[M+2]*R,P[C+3]=1},x=function(v,M,P,C){let S=v[M+3],R=Math.pow(2,S-128)/255;P[C+0]=ts.toHalfFloat(Math.min(v[M+0]*R,65504)),P[C+1]=ts.toHalfFloat(Math.min(v[M+1]*R,65504)),P[C+2]=ts.toHalfFloat(Math.min(v[M+2]*R,65504)),P[C+3]=ts.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let p=u(m),_=p.width,w=p.height,b=d(m.subarray(m.pos),_,w),A,y,E;switch(this.type){case Qt:E=b.length/4;let v=new Float32Array(E*4);for(let P=0;P<E;P++)g(b,P*4,v,P*4);A=v,y=Qt;break;case _n:E=b.length/4;let M=new Uint16Array(E*4);for(let P=0;P<E;P++)x(b,P*4,M,P*4);A=M,y=_n;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:_,height:w,data:A,header:p.string,gamma:p.gamma,exposure:p.exposure,type:y,colorSpace:Is,minFilter:Ct,magFilter:Ct,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};var pc=class extends Ls{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new mi;e.deleteAttribute("uv");let t=new Xt({side:nn}),n=new Xt,s=new bo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new dt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new so(e,n,6),a=new Wt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new dt(e,Lr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new dt(e,Lr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new dt(e,Lr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new dt(e,Lr(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let u=new dt(e,Lr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let d=new dt(e,Lr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Lr(i){return new Ds({color:0,emissive:16777215,emissiveIntensity:i})}var Un=Uint8Array,Dr=Uint16Array,J1=Int32Array,vp=new Un([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),xp=new Un([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),K1=new Un([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),yp=function(i,e){for(var t=new Dr(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new J1(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},bp=yp(vp,2),_p=bp.b,Q1=bp.r;_p[28]=258,Q1[258]=28;var wp=yp(xp,0),eb=wp.b,MS=wp.r,wu=new Dr(32768);for(bt=0;bt<32768;++bt)Bi=(bt&43690)>>1|(bt&21845)<<1,Bi=(Bi&52428)>>2|(Bi&13107)<<2,Bi=(Bi&61680)>>4|(Bi&3855)<<4,wu[bt]=((Bi&65280)>>8|(Bi&255)<<8)>>1;var Bi,bt,Vo=(function(i,e,t){for(var n=i.length,s=0,r=new Dr(e);s<n;++s)i[s]&&++r[i[s]-1];var o=new Dr(e);for(s=1;s<e;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(t){a=new Dr(1<<e);var c=15-e;for(s=0;s<n;++s)if(i[s])for(var l=s<<4|i[s],h=e-i[s],f=o[i[s]-1]++<<h,u=f|(1<<h)-1;f<=u;++f)a[wu[f]>>c]=l}else for(a=new Dr(n),s=0;s<n;++s)i[s]&&(a[s]=wu[o[i[s]-1]++]>>15-i[s]);return a}),Go=new Un(288);for(bt=0;bt<144;++bt)Go[bt]=8;var bt;for(bt=144;bt<256;++bt)Go[bt]=9;var bt;for(bt=256;bt<280;++bt)Go[bt]=7;var bt;for(bt=280;bt<288;++bt)Go[bt]=8;var bt,Mp=new Un(32);for(bt=0;bt<32;++bt)Mp[bt]=5;var bt;var tb=Vo(Go,9,1);var nb=Vo(Mp,5,1),bu=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},si=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},_u=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},ib=function(i){return(i+7)/8|0},sb=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Un(i.subarray(e,t))};var rb=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],ri=function(i,e,t){var n=new Error(e||rb[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,ri),!t)throw n;return n},ob=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new Un(0);var o=!t,a=o||e.i!=2,c=e.i;o&&(t=new Un(s*3));var l=function(he){var Pe=t.length;if(he>Pe){var me=new Un(Math.max(Pe*2,he));me.set(t),t=me}},h=e.f||0,f=e.p||0,u=e.b||0,d=e.l,g=e.d,x=e.m,m=e.n,p=s*8;do{if(!d){h=si(i,f,1);var _=si(i,f+1,3);if(f+=3,_)if(_==1)d=tb,g=nb,x=9,m=5;else if(_==2){var y=si(i,f,31)+257,E=si(i,f+10,15)+4,v=y+si(i,f+5,31)+1;f+=14;for(var M=new Un(v),P=new Un(19),C=0;C<E;++C)P[K1[C]]=si(i,f+C*3,7);f+=E*3;for(var S=bu(P),R=(1<<S)-1,I=Vo(P,S,1),C=0;C<v;){var D=I[si(i,f,R)];f+=D&15;var w=D>>4;if(w<16)M[C++]=w;else{var L=0,k=0;for(w==16?(k=3+si(i,f,3),f+=2,L=M[C-1]):w==17?(k=3+si(i,f,7),f+=3):w==18&&(k=11+si(i,f,127),f+=7);k--;)M[C++]=L}}var O=M.subarray(0,y),B=M.subarray(y);x=bu(O),m=bu(B),d=Vo(O,x,1),g=Vo(B,m,1)}else ri(1);else{var w=ib(f)+4,b=i[w-4]|i[w-3]<<8,A=w+b;if(A>s){c&&ri(0);break}a&&l(u+b),t.set(i.subarray(w,A),u),e.b=u+=b,e.p=f=A*8,e.f=h;continue}if(f>p){c&&ri(0);break}}a&&l(u+131072);for(var V=(1<<x)-1,X=(1<<m)-1,te=f;;te=f){var L=d[_u(i,f)&V],H=L>>4;if(f+=L&15,f>p){c&&ri(0);break}if(L||ri(2),H<256)t[u++]=H;else if(H==256){te=f,d=null;break}else{var ee=H-254;if(H>264){var C=H-257,se=vp[C];ee=si(i,f,(1<<se)-1)+_p[C],f+=se}var z=g[_u(i,f)&X],Z=z>>4;z||ri(3),f+=z&15;var B=eb[Z];if(Z>3){var se=xp[Z];B+=_u(i,f)&(1<<se)-1,f+=se}if(f>p){c&&ri(0);break}a&&l(u+131072);var $=u+ee;if(u<B){var J=r-B,ae=Math.min(B,$);for(J+u<0&&ri(3);u<ae;++u)t[u]=n[J+u]}for(;u<$;++u)t[u]=t[u-B]}}e.l=d,e.p=te,e.b=u,e.f=h,d&&(h=1,e.m=x,e.d=g,e.n=m)}while(!h);return u!=t.length&&o?sb(t,0,u):t.subarray(0,u)};var ab=new Un(0);var lb=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&ri(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},cb=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function Sp(i,e){var t=lb(i);return t+8>i.length&&ri(6,"invalid gzip data"),ob(i.subarray(t,-8),{i:2},e&&e.out||new Un(cb(i)),e&&e.dictionary)}var hb=typeof TextDecoder<"u"&&new TextDecoder,ub=0;try{hb.decode(ab,{stream:!0}),ub=1}catch{}var Mu=(i,e)=>[`${i}/l-${e}`,`${i}/r-${e}`],Qe=(i,e,t,n,s,r="decr",o="incr")=>({id:i,label:e,group:t,neg:[`${n}/${s}-${r}`],pos:[`${n}/${s}-${o}`]}),jt=(i,e,t,n,s,r="decr",o="incr")=>({id:i,label:e,group:t,neg:Mu(n,`${s}-${r}`),pos:Mu(n,`${s}-${o}`)}),mc=(i,e,t,n)=>({id:i,label:e,group:t,neg:[],pos:[n]}),Ho=[Qe("headWidth","Head width","head","head","head-scale-horiz"),Qe("headHeight","Head height","head","head","head-scale-vert"),Qe("headDepth","Head depth","head","head","head-scale-depth"),Qe("faceFat","Face fullness","head","head","head-fat"),mc("headOval","Oval face","head","head/head-oval"),mc("headRound","Round face","head","head/head-round"),mc("headSquare","Square face","head","head/head-square"),mc("headHeart","Heart face","head","head/head-invertedtriangular"),Qe("foreheadHeight","Forehead height","head","forehead","forehead-scale-vert"),Qe("foreheadSlope","Forehead slope","head","forehead","forehead-trans","backward","forward"),Qe("jaw","Jaw width","head","chin","chin-bones"),Qe("chinWidth","Chin width","head","chin","chin-width"),Qe("chinHeight","Chin height","head","chin","chin-height"),Qe("chinProminence","Chin prominence","head","chin","chin-prominent"),Qe("chinCleft","Chin cleft","head","chin","chin-cleft"),jt("cheekBones","Cheekbones","head","cheek","cheek-bones"),jt("cheekVolume","Cheek volume","head","cheek","cheek-volume"),jt("eyeSize","Eye size","eyes","eyes","eye-scale"),jt("eyeOpening","Eye opening","eyes","eyes","eye-height2"),jt("eyeSpacing","Eye spacing","eyes","eyes","eye-trans","in","out"),jt("eyeHeight","Eye height","eyes","eyes","eye-trans","down","up"),jt("eyeTilt","Eye tilt","eyes","eyes","eye-corner1","down","up"),jt("eyeFold","Eyelid fold","eyes","eyes","eye-epicanthus","in","out"),jt("eyeBags","Eye bags","eyes","eyes","eye-bag"),Qe("browHeight","Brow height","eyes","eyebrows","eyebrows-trans","down","up"),Qe("browAngle","Brow angle","eyes","eyebrows","eyebrows-angle","down","up"),Qe("browDepth","Brow ridge","eyes","eyebrows","eyebrows-trans","backward","forward"),Qe("noseWidth","Nose width","nose","nose","nose-scale-horiz"),Qe("noseLength","Nose length","nose","nose","nose-scale-vert"),Qe("noseDepth","Nose projection","nose","nose","nose-scale-depth"),Qe("noseBridge","Bridge width","nose","nose","nose-width1"),Qe("noseHump","Nose hump","nose","nose","nose-hump"),Qe("noseTip","Tip up/down","nose","nose","nose-point","down","up"),Qe("noseTipWidth","Tip width","nose","nose","nose-point-width"),Qe("nostrils","Nostril width","nose","nose","nose-nostrils-width"),Qe("noseFlare","Nostril flare","nose","nose","nose-flaring"),Qe("mouthWidth","Mouth width","mouth","mouth","mouth-scale-horiz"),Qe("mouthHeight","Mouth position","mouth","mouth","mouth-trans","down","up"),Qe("upperLip","Upper lip","mouth","mouth","mouth-upperlip-volume"),Qe("lowerLip","Lower lip","mouth","mouth","mouth-lowerlip-volume"),Qe("cupidsBow","Cupid's bow","mouth","mouth","mouth-cupidsbow"),Qe("mouthCorners","Mouth corners","mouth","mouth","mouth-angles","down","up"),Qe("mouthDepth","Mouth depth","mouth","mouth","mouth-scale-depth"),Qe("dimples","Dimples","mouth","mouth","mouth-dimples","in","out"),jt("earSize","Ear size","ears","ears","ear-scale"),jt("earAngle","Ear angle","ears","ears","ear-rot","backward","forward"),jt("earLobe","Ear lobe","ears","ears","ear-lobe"),{id:"earPointed",label:"Pointed ears",group:"ears",neg:[],pos:Mu("ears","ear-shape-pointed")},jt("deltoid","Shoulder cap","body","arms","upperarm-shoulder-muscle"),jt("upperArm","Upper arm definition","body","arms","upperarm-muscle"),jt("forearm","Forearm definition","body","arms","lowerarm-muscle"),jt("fingers","Finger length","body","hands","hand-fingers-length"),Qe("wrist","Wrist circumference","body","hands","measure-wrist-circ"),jt("footWidth","Foot width","body","feet","foot-scale-horiz"),Qe("ankle","Ankle circumference","body","feet","measure-ankle-circ"),jt("thigh","Thigh definition","body","legs","upperleg-muscle"),jt("calf","Calf definition","body","legs","lowerleg-muscle"),Qe("knee","Knee circumference","body","legs","measure-knee-circ"),Qe("pectoral","Pectoral definition","body","torso","torso-muscle-pectoral"),Qe("dorsi","Upper back definition","body","torso","torso-muscle-dorsi"),Qe("neckWidth","Neck width","body","neck","neck-scale-horiz"),Qe("neckLength","Neck length","body","neck","neck-scale-vert"),Qe("shoulders","Shoulders","body","torso","measure-shoulder-dist"),Qe("chest","Chest","body","torso","measure-bust-circ"),Qe("waist","Waist","body","torso","measure-waist-circ"),Qe("hips","Hips","body","torso","measure-hips-circ"),Qe("vShape","V-shape","body","torso","torso-vshape"),Qe("belly","Belly","body","stomach","stomach-pregnant"),Qe("buttocks","Buttocks","body","buttocks","buttocks-volume")];var fb={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},db={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16};function pb(i){let e="";for(let t=0;t<i.length;t+=8192)e+=String.fromCharCode(...i.subarray(t,t+8192));return e}function Su(i){let e=new DataView(i);if(e.getUint32(0,!0)!==1179937895)throw new Error("not a GLB");let t=e.getUint32(12,!0),n=JSON.parse(decodeURIComponent(escape(pb(new Uint8Array(i,20,t))))),s=20+t+8,r=l=>{let h=n.accessors[l],f=n.bufferViews[h.bufferView],u=fb[h.componentType],d=db[h.type],g=new u(h.count*d),x=s+(f.byteOffset??0)+(h.byteOffset??0),m=f.byteStride??d*u.BYTES_PER_ELEMENT;if(m===d*u.BYTES_PER_ELEMENT&&x%u.BYTES_PER_ELEMENT===0)g.set(new u(i,x,h.count*d));else{let p={5120:"getInt8",5121:"getUint8",5122:"getInt16",5123:"getUint16",5125:"getUint32",5126:"getFloat32"}[h.componentType];for(let _=0;_<h.count;_++)for(let w=0;w<d;w++)g[_*d+w]=e[p](x+_*m+w*u.BYTES_PER_ELEMENT,!0)}return{array:g,itemSize:d,normalized:!!h.normalized}},o=n.meshes[0].primitives[0],a={};for(let[l,h]of Object.entries(o.attributes))a[l]=r(h);let c=r(o.indices).array;return{attributes:a,index:c}}function Ur(i){if(i.array instanceof Float32Array)return i.array;let e=new Float32Array(i.array.length),t=i.normalized?i.array instanceof Uint8Array?255:i.array instanceof Uint16Array?65535:i.array instanceof Int8Array?127:i.array instanceof Int16Array?32767:1:1;for(let n=0;n<e.length;n++)e[n]=i.normalized&&t!==1?Math.max(-1,i.array[n]/t):i.array[n];return e}var Ap={female_casualsuit01:{label:"Casual tee",fit:"female",slot:"outfit"},female_casualsuit02:{label:"Casual layers",fit:"female",slot:"outfit"},female_elegantsuit01:{label:"Elegant",fit:"female",slot:"outfit"},female_sportsuit01:{label:"Sport",fit:"female",slot:"outfit"},male_casualsuit01:{label:"Casual 1",fit:"male",slot:"outfit"},male_casualsuit02:{label:"Casual 2",fit:"male",slot:"outfit"},male_casualsuit03:{label:"Casual 3",fit:"male",slot:"outfit"},male_casualsuit04:{label:"Casual 4",fit:"male",slot:"outfit"},male_casualsuit05:{label:"Casual 5",fit:"male",slot:"outfit"},male_casualsuit06:{label:"Casual 6",fit:"male",slot:"outfit"},male_elegantsuit01:{label:"Suit",fit:"male",slot:"outfit"},male_worksuit01:{label:"Workwear",fit:"male",slot:"outfit"},toigo_camisole_dress_with_full_skirt:{label:"Camisole dress",fit:"female",slot:"outfit"},toigo_halter_dress_knee_length:{label:"Halter dress",fit:"female",slot:"outfit"},toigo_halter_dress_midi:{label:"Halter midi",fit:"female",slot:"outfit"},toigo_halter_dress_with_fluted_skirt:{label:"Halter gown",fit:"female",slot:"outfit"},toigo_shift_dress:{label:"Shift dress",fit:"female",slot:"outfit"},toigo_keyhole_neck_dress:{label:"Keyhole dress",fit:"female",slot:"outfit"},toigo_dress_with_tiered_skirt:{label:"Tiered dress",fit:"female",slot:"outfit"},toigo_bodice_dress_with_lace_ruffle_skirt:{label:"Lace ruffle dress",fit:"female",slot:"outfit"},toigo_strapless_ruffle_top_dress:{label:"Strapless dress",fit:"female",slot:"outfit"},toigo_cut_out_dress:{label:"Cut-out dress",fit:"female",slot:"outfit"},toigo_female_suit:{label:"Skirt suit",fit:"female",slot:"outfit"},toigo_female_suit_2:{label:"Trouser suit",fit:"female",slot:"outfit"},"toigo_female_double-breasted_suit":{label:"Double-breasted suit",fit:"female",slot:"outfit"},toigo_male_suit_3:{label:"Suit and tie",fit:"male",slot:"outfit"},"toigo_male_double-breasted_suit":{label:"Double-breasted suit",fit:"male",slot:"outfit"},toigo_suit_with_dinner_jacket:{label:"Dinner jacket",fit:"male",slot:"outfit"},shoes01:{label:"Shoes 1",fit:"unisex",slot:"shoes"},shoes02:{label:"Shoes 2",fit:"unisex",slot:"shoes"},shoes03:{label:"Shoes 3",fit:"unisex",slot:"shoes"},shoes04:{label:"Shoes 4",fit:"unisex",slot:"shoes"},shoes05:{label:"Shoes 5",fit:"unisex",slot:"shoes"},shoes06:{label:"Shoes 6",fit:"unisex",slot:"shoes"},fedora01:{label:"Fedora",fit:"unisex",slot:"hat"},fedora_cocked:{label:"Fedora (tilted)",fit:"unisex",slot:"hat"},abaya01:{label:"Abaya",fit:"female",slot:"outfit"},jalabiya01:{label:"Jalabiya",fit:"female",slot:"outfit"},dress_knee01:{label:"Day dress",fit:"female",slot:"outfit"},dress_maxi01:{label:"Maxi dress",fit:"female",slot:"outfit"},gown01:{label:"Evening gown",fit:"female",slot:"outfit"},hijab01:{label:"Hijab",fit:"female",slot:"headwear"},amira01:{label:"Al-amira",fit:"female",slot:"headwear"}};var mb=i=>i.replace(/_/g," ").replace(/(\d+)$/," $1").replace(/\s+/g," ").trim(),gb=i=>i.charAt(0).toUpperCase()+i.slice(1);function Tp(i){if(Ap[i])return Ap[i];let e=i.startsWith("shoes")?"shoes":/hijab|amira|shayla|scarf|turban/.test(i)?"headwear":/hat|fedora|cap|helmet/.test(i)?"hat":"outfit",t=i.startsWith("female")?"female":i.startsWith("male")?"male":"unisex";return{label:gb(mb(i.replace(/^(fe)?male_/,""))),fit:t,slot:e}}var vb=["neutral","smiling","joy","excited","sad","angry","surprised","scared","thoughtful","confident"],xb="neutral";var yb={happy:"smiling",smile:"smiling",joyful:"joy",mad:"angry",fear:"scared",afraid:"scared",shocked:"surprised"};function bb(i){return typeof i=="string"&&vb.includes(i)}function _b(i,e=xb){if(typeof i!="string")return e;let t=i.trim().toLowerCase();return bb(t)?t:yb[t]??e}var wb={neutral:{},smiling:{mouthSmile:.6,mouthDimple:.2,eyeSquintLeft:.15,eyeSquintRight:.15},joy:{mouthSmile:1,mouthDimple:.35,mouthUpperUp:.2,jawOpen:.22,eyeSquintLeft:.5,eyeSquintRight:.5,browUpLeft:.2,browUpRight:.2},excited:{mouthSmile:.85,jawOpen:.5,mouthUpperUp:.15,eyeWideLeft:.45,eyeWideRight:.45,browUpLeft:.55,browUpRight:.55,browInnerUpLeft:.3,browInnerUpRight:.3},sad:{mouthFrown:.75,mouthPress:.2,browInnerUpLeft:.85,browInnerUpRight:.85,eyeBlinkLeft:.18,eyeBlinkRight:.18,eyeSquintLeft:.1,eyeSquintRight:.1},angry:{browDownLeft:1,browDownRight:1,eyeSquintLeft:.4,eyeSquintRight:.4,noseSneerLeft:.5,noseSneerRight:.5,nostrilFlareLeft:.4,nostrilFlareRight:.4,mouthPress:.45,mouthFrown:.4,neckTense:.3},surprised:{browUpLeft:.9,browUpRight:.9,browInnerUpLeft:.5,browInnerUpRight:.5,eyeWideLeft:.8,eyeWideRight:.8,jawOpen:.55,mouthFunnel:.3},scared:{browInnerUpLeft:1,browInnerUpRight:1,browUpLeft:.4,browUpRight:.4,eyeWideLeft:.9,eyeWideRight:.9,mouthStretch:.6,jawOpen:.2,mouthFrown:.2,neckTense:.4},thoughtful:{browUpRight:.45,browDownLeft:.2,eyeSquintLeft:.2,eyeSquintRight:.2,mouthPress:.3,mouthLeft:.3,mouthPucker:.15},confident:{mouthSmile:.35,mouthDimple:.25,mouthLeft:.15,eyeSquintLeft:.2,eyeSquintRight:.2,browOuterUpRight:.3}};function Ep(i,e=1,t){let n=Math.max(0,Math.min(1,e)),s={};for(let[r,o]of Object.entries(wb[_b(i)]))s[r]=o*n;return t?{...s,...t}:s}var Mb=et.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );",`float smoothNL = dot( formaSkinNormal, directLight.direction );
  float poreNL = dot( geometryNormal, directLight.direction );
  vec3 skinNL = mix( vec3( smoothNL ), vec3( poreNL ), vec3( 0.12, 0.30, 0.51 ) );
  vec3 wrap = vec3( 0.37, 0.18, 0.08 );
  vec3 wrapped = pow( clamp( ( skinNL + wrap ) / ( 1.0 + wrap ), 0.0, 1.0 ), 1.0 + wrap );
  wrapped *= ( 2.0 + wrap ) / ( 2.0 * ( 1.0 + wrap ) );
  reflectedLight.directDiffuse += wrapped * directLight.color * BRDF_Lambert( material.diffuseContribution );`),Sb=`
  #ifdef USE_MAP
    vec2 face = vMapUv.yx * 2048.0 - vec2(1058.,1716.);
    vec2 grainUv = vMapUv * 11.84;
    face.x = abs(face.x);
    if (face.x < 245. && abs(face.y) < 240.) {
      float cheek = formaSpot(face, vec2(116.,77.), vec2(70.,51.));
      float orbit = formaSpot(face, vec2(78.,-4.), vec2(57.,32.));
      float lowerLid = formaSpot(face, vec2(74.,22.), vec2(43.,12.));
      float nose = formaSpot(face, vec2(0.,75.), vec2(38.,33.));
      float lip = formaSpot(face, vec2(0.,148.), vec2(46.,21.));
      float crease = formaSpot(face, vec2(0.,144.), vec2(45.,4.));
      float hairline = formaSpot(face, vec2(0.,-152.), vec2(168.,45.));
      float temple = formaSpot(face, vec2(173.,-18.), vec2(49.,115.));
      vec3 tint = vec3(1.) - vec3(.06,.22,.18)*(cheek + .6*nose)
        - vec3(.16,.24,.27)*orbit - vec3(.08,.11,.08)*lowerLid
        - vec3(.12,.46,.39)*lip - vec3(.32)*crease
        - vec3(.26,.32,.35)*(hairline + temple);
      // Sample the existing pore map in UV space, fading detail at distance.
      #ifdef USE_NORMALMAP
        float grain = texture2D(normalMap, grainUv).r - .5;
        tint += grain * vec3(.19,.28,.24) * formaSpot(face, vec2(0.,30.), vec2(175.,160.));
      #endif
      diffuseColor.rgb *= max(tint, vec3(.22));
    }
  #endif
`;function Cp(i){i.fragmentShader=i.fragmentShader.replace("void main() {",`float formaSpot(vec2 p, vec2 center, vec2 size) {
      vec2 d = (p-center)/size;
      return exp(-dot(d,d)) * (1.-smoothstep(205.,239.,max(p.x,abs(p.y))));
    }
    void main() {`).replace("#include <map_fragment>",`#include <map_fragment>
`+Sb).replace("#include <lights_physical_pars_fragment>",`vec3 formaSkinNormal;
`+Mb).replace("#include <normal_fragment_maps>",`formaSkinNormal = nonPerturbedNormal;
#include <normal_fragment_maps>`)}function Rp(i){i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      #ifdef USE_MAP
        // Iris centers in the packaged MakeHuman eye atlas, with V increasing down.
        vec2 irisCenter = vMapUv.x < 0.5 ? vec2( 0.292, 0.704 ) : vec2( 0.707, 0.295 );
        vec2 eyeOffset = vMapUv - irisCenter;
        float iris = 1.0 - smoothstep( 0.105, 0.119, length( eyeOffset ) );
        diffuseColor.rgb *= mix( vec3( .72, .68, .65 ), vec3( .47, .40, .33 ), iris );
      #endif`).replace("#include <opaque_fragment>",`#ifdef USE_MAP
        float lidOcclusion = 0.46 * ( 1.0 - smoothstep( -0.090, 0.038, eyeOffset.y ) );
        outgoingLight *= 1.0 - lidOcclusion;
        // A small, soft window reflection on the curved cornea.
        vec3 reflected = reflect(-normalize(vViewPosition), normal);
        float glint = smoothstep(.985, .999, dot(reflected, normalize(vec3(.46,.56,.72))));
        outgoingLight += vec3(.95,.96,1.) * glint * iris * (1.-lidOcclusion);
      #endif
      #include <opaque_fragment>`)}var Pp=[4347,4370,4372,6431,4374,4376,4267,4259,4250,4241,4232,4223,4215,4205];function Au(i,e){let t=0,n=Pp.map((l,h)=>{let f=l*3,u=Pp[Math.max(0,h-1)]*3,d=i[f+1],g=i[f+2];return t+=Math.hypot(d-i[u+1],g-i[u+2]),{y:d,z:g,distance:t}}),s=n[1],r=n[4],o=n[7],a=n[11],c=Math.max(.035,r.distance-s.distance);return(l,h,f,u)=>{let d=l/(c*.34);if(Math.abs(d)>3.8||h<r.y-.06||h>n.at(-1).y+.04)return u.set(Math.sign(l)*5,4,4,0);let g=1/0,x=0;for(let A=1;A<n.length;A++){let y=n[A-1],E=n[A],v=E.y-y.y,M=E.z-y.z,P=pe.clamp(((h-y.y)*v+(f-y.z)*M)/Math.max(1e-8,v*v+M*M),0,1),C=(h-y.y-P*v)**2+(f-y.z-P*M)**2;C<g&&(g=C,x=pe.lerp(y.distance,E.distance,P))}let m=(x-s.distance)/c,p=(x-o.distance)/Math.max(.018,c*.31),_=((x-a.distance)/.042)**2+(d/1.3)**2,w=Math.exp(-_)*Math.exp(-g/.0012),b=Math.abs(d)+Math.max(0,Math.sqrt(g)-.023)*83;return u.set(Math.sign(l)*b,e<.5?m:4,p,w)}}function Wo(i,e){let t=e.LeftLeg,n=e.RightLeg,s=(r,o,a)=>pe.clamp((r.angles[o]-r.restAngles[o])/a,-.4,1);i.set(s(t,1,40),s(n,1,40),s(t,0,90),s(n,0,90))}function Ip(i,e){i.uniforms.pelvicPose=e,i.vertexShader=`attribute vec4 skinDetailCoord;
attribute vec3 papillaCoord;
varying vec4 skinDetail;
varying vec3 papillaSurface;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    skinDetail = skinDetailCoord;
    papillaSurface = papillaCoord;`),i.fragmentShader=`varying vec4 skinDetail;
varying vec3 papillaSurface;
uniform vec4 pelvicPose;
float formaFold(vec2 p) { return exp(-dot(p, p)); }
float formaSkinHash(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}
`+i.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      // Pigmentation and fine folds over the modeled exterior contours.
      float hipPull = mix(pelvicPose.y, pelvicPose.x, smoothstep(-0.74, 0.74, skinDetail.x));
      float hipFlex = mix(pelvicPose.w, pelvicPose.z, smoothstep(-0.74, 0.74, skinDetail.x));
      float x = skinDetail.x;
      float s = skinDetail.y;
      float skinZone = (1.0 - smoothstep(1.2, 2.45, abs(x))) *
        max(1.0 - smoothstep(0.58, 1.17, abs(s - 0.49)),
            1.0 - smoothstep(0.83, 2.30, abs(skinDetail.z)));
      float fade = 1.0 - smoothstep(1.22, 1.76, abs(x));
      // Skin grain sampled in rest space follows the same points through pose
      // and morphs. Fade frequencies as they approach a pixel.
      vec3 grain = touchPoint * 2700.0;
      float grainAA = 1.0 - smoothstep(0.25, 1.08, length(fwidth(grain)));
      vec3 cell = floor(grain);
      float seed = formaSkinHash(cell);
      vec3 offset = fract(grain) - (0.37 + 0.25 * vec3(seed,fract(seed*9.5),fract(seed*5.7)));
      float pore = (1.0-smoothstep(0.08,0.30,length(offset))) * grainAA;
      diffuseColor.rgb *= 1.0 - 0.047 * pore;
      float relief = -0.000025 * pore;
      vec2 papilla = papillaSurface.xy;
      float radius = length(papilla);
      float papillaDetail = papillaSurface.z * (1.0 - smoothstep(0.015, 0.030, radius));
      vec2 ridge = papilla * 400.0;
      vec2 glandCell = floor(ridge);
      float fleck = formaSkinHash(vec3(glandCell, 0.8));
      vec2 bump = fract(ridge) - (0.24 + 0.52*vec2(fleck,fract(fleck*8.4)));
      float soft = 1.0 - smoothstep(0.33, 1.08, length(fwidth(ridge)));
      float glands = papillaDetail * soft * (1.0-smoothstep(0.08,0.28,length(bump))) *
        smoothstep(0.72,0.95,fleck) * smoothstep(0.007,0.012,radius);
      relief += 0.00014*glands;
      roughnessFactor = mix(roughnessFactor, 0.69 - 0.08*glands, papillaDetail*0.69);
      #ifdef USE_MAP
        vec2 uvDx = dFdx(vMapUv), uvDy = dFdy(vMapUv);
        if (papillaSurface.z > 0.01) {
          // The atlas includes a fixed painted tip and its shadow. Sample
          // adjacent skin and rebuild the pigment over the selected geometry.
          bool leftChart = vMapUv.x < 0.38;
          vec2 atlasCenter = vec2(leftChart ? 665.0 : 894.0, 613.0) / 2048.0;
          float side = leftChart ? -1.0 : 1.0;
          vec3 tone = 0.54 * textureGrad(map, atlasCenter + vec2(0.0, -0.032), uvDx, uvDy).rgb
                    + 0.46 * textureGrad(map, atlasCenter + vec2(0.032 * side, 0.004), uvDx, uvDy).rgb;
          float contour = radius + 0.0007 * sin(papilla.y * 380.0) * cos(papilla.x * 350.0);
          float pigment = 1.0 - smoothstep(0.016, 0.041, contour);
          vec3 livePigment = tone * diffuse * mix(vec3(1.0), vec3(0.50, 0.28, 0.26), pigment);
          float replace = papillaSurface.z * (1.0-smoothstep(0.041,0.060,radius));
          diffuseColor.rgb = mix(diffuseColor.rgb, livePigment, replace);
          diffuseColor.rgb *= 1.0 - 0.040*pore + 0.055*glands;
        }
        if (skinDetail.w > 0.005) {
          float backSide = vMapUv.x < 0.37 ? 1.0 : -1.0;
          vec3 neighbor = textureGrad(map, vMapUv + vec2(backSide * 0.036, 0.006), uvDx, uvDy).rgb * diffuse;
          diffuseColor.rgb = mix(diffuseColor.rgb, neighbor * vec3(0.98, 0.88, 0.84), smoothstep(0.08, 0.64, skinDetail.w));
        }
        if (fade > 0.0 && s > -0.31 && s < 1.34) {
          fade *= smoothstep(-0.31, -0.12, s) * (1.0 - smoothstep(1.14, 1.34, s));
          float contour = clamp(s, 0.0, 1.0) * PI;
          float side = abs(x + 0.025 * sin(s * 9.0));
          float inner = formaFold(vec2((side - 0.25 * sin(contour)) / 0.10, (s - 0.49) / 0.31));
          float vestibule = formaFold(vec2(x / 0.27, (s - 0.50) / 0.39));
          float urethra = formaFold(vec2((x + 0.015) / 0.047, (s - 0.41) / 0.034));
          float opening = formaFold(vec2(x / (0.145 + 0.011 * hipPull), (s - 0.74) / 0.117));
          relief += fade * (0.00025 * inner - 0.00032 * urethra);
          diffuseColor.rgb *= mix(vec3(1.0), vec3(0.95, 0.54, 0.59), fade * (0.48 * inner + 0.60 * vestibule));
          diffuseColor.rgb *= 1.0 - fade * (0.24 * opening + 0.13 * urethra);
        }
        float rearY = skinDetail.z;
        if (abs(x) < 1.45 && abs(rearY) < 1.34) {
          vec2 crease = vec2(x, rearY * 1.16);
          float r = length(crease);
          float angle = atan(crease.y, crease.x + 0.00001);
          float rim = formaFold(vec2((r - 0.31) / 0.19, 0.0));
          float slit = formaFold(vec2(x / (0.142 + 0.012 * hipFlex), rearY / 0.218));
          float folds = 0.55 + 0.45 * cos(7.0 * angle + 0.5 * sin(3.0 * angle));
          float local = 1.0 - smoothstep(0.55, 1.24, r);
          diffuseColor.rgb *= mix(vec3(1.0), vec3(0.82, 0.65, 0.62), local * (0.55 * slit + 0.31 * rim));
          relief += local * 0.00035 * rim * folds;
        }
      #endif
      roughnessFactor = mix(roughnessFactor, max(roughnessFactor, 0.74), skinZone);
      vec2 reliefGradient = vec2(dFdx(relief), dFdy(relief));
    `).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      material.specularColor *= 1.0 - 0.59 * skinZone;
      material.specularColorBlended *= 1.0 - 0.59 * skinZone;
      material.specularF90 *= 1.0 - 0.62 * skinZone;
    `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      normal = normalize(mix(normal, formaSkinNormal, 0.55 * papillaDetail));
      // Screen-space height derivatives, evaluated before the light loop.
      vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
      vec3 r1 = cross(sy, normal), r2 = cross(normal, sx);
      float det = dot(sx, r1) * faceDirection;
      vec3 gradient = sign(det) * (reliefGradient.x * r1 + reliefGradient.y * r2);
      if (dot(gradient, gradient) > 1e-20) {
        vec3 slope = gradient / max(abs(det), 1e-10);
        slope *= min(1.0, 0.48 / max(length(slope), 1e-8));
        normal = normalize(normal - slope);
        formaSkinNormal = normalize(formaSkinNormal - 0.40 * slope);
      }
    `)}function Ab(i,e,t,n,s,r){switch((n>=0?1:0)|(s>=0?2:0)|(r>=0?4:0)){case 1:return[i,n,t,n,e,t];case 2:return[e,s,i,s,t,i];case 4:return[t,r,e,r,i,e];case 3:return[n,e,s,i,n,t,n,s,t];case 6:return[s,t,r,e,s,i,s,r,i];case 5:return[r,i,n,t,r,e,r,n,e];case 7:return[i,n,r,n,e,s,r,s,t,n,s,r];default:return[i,e,t]}}var Tu=(i,e)=>i<e?i+"/"+e:e+"/"+i;function Lp(i,e,t,n,s){let r=t.length,o=Array.from(t),a=Au(n,0),c=new F,l=new F,h=new ot,f=o.map(re=>new F().fromArray(n,re*3)),u=[1817,8489].map(re=>new F().fromArray(n,re*3)),d=cu.map(re=>new F().fromArray(n,re*3)),g=u[0].distanceTo(u[1])*.84,x=[],m=new Set,p=new Map,_=new Map,w=n.length/3,b=Array.from({length:e.length/3},(re,ue)=>({offset:3*ue,indices:[e[3*ue],e[3*ue+1],e[3*ue+2]]}));function A(re,ue){let ge=Tu(re,ue);if(!p.has(ge)){let Ee=Tu(o[re],o[ue]);_.has(Ee)||_.set(Ee,w++);let Re=o.length;p.set(ge,Re),o.push(_.get(Ee)),f.push(f[re].clone().lerp(f[ue],.5)),x.push([re,ue])}return p.get(ge)}let y=i.getAttribute("uv");function E(re){let ue=y.getX(re),ge=y.getY(re);return ue>.723&&ue<.992&&ge>.388&&ge<.646}for(let[re,ue,ge]of[[2.8,2.4,g],[1.62,1.5,.63*g],[.94,.98,.053],[0,0,.024],[0,0,.013]]){for(let{indices:[Ee,Re,qe]}of b){c.copy(f[Ee]).add(f[Re]).add(f[qe]).multiplyScalar(1/3),a(c.x,c.y,c.z,h);let Ze=re>0&&Math.abs(h.x)<=re&&(h.y>-.26&&h.y<1.23||Math.abs(h.z)<ue),Fe=ge<=.053?d:u,Ke=ge>0&&Fe.some(xt=>xt.distanceToSquared(c)<ge**2),W=ge===g&&E(Ee)&&E(Re)&&E(qe);!Ze&&!Ke&&!W||(A(Ee,Re),A(Re,qe),A(qe,Ee))}b=b.flatMap(({offset:Ee,indices:[Re,qe,Ze]})=>{let Fe=(N,T)=>_.has(Tu(o[N],o[T]))?A(N,T):-1,Ke=Fe(Re,qe),W=Fe(qe,Ze),xt=Fe(Ze,Re);if(Ke<0&&W<0&&xt<0)return[{offset:Ee,indices:[Re,qe,Ze]}];m.add(Ee);let rt=Ab(Re,qe,Ze,Ke,W,xt);return Array.from({length:rt.length/3},(N,T)=>({offset:Ee,indices:rt.slice(3*T,3*T+3)}))})}let v=Uint32Array.from(b.flatMap(re=>re.indices)),M=Uint32Array.from(b,re=>re.offset),P=b.filter(re=>m.has(re.offset)).flatMap(re=>re.indices),C=new Set(P);for(let[re,ue]of Object.entries(i.attributes)){let ge=new ue.array.constructor(o.length*ue.itemSize);ge.set(ue.array),i.setAttribute(re,new ft(ge,ue.itemSize,ue.normalized))}let{uv:S,skinIndex:R,skinWeight:I}=i.attributes,D=new Map,L=[];for(let re=0;re<r;re++){if(!D.has(o[re])){let ue=new Map;for(let ge=0;ge<4;ge++)ue.set(R.getComponent(re,ge),(ue.get(R.getComponent(re,ge))??0)+I.getComponent(re,ge));D.set(o[re],ue)}L.push(D.get(o[re]))}x.forEach(([re,ue],ge)=>{let Ee=r+ge;S.setXY(Ee,(S.getX(re)+S.getX(ue))*.5,(S.getY(re)+S.getY(ue))*.5);let Re=new Map;for(let qe of[re,ue])for(let[Ze,Fe]of L[qe])Re.set(Ze,(Re.get(Ze)??0)+Fe*.5);L.push(Re)});let k=s.findIndex(re=>re.endsWith(":Hips")),O=s.findIndex(re=>re.endsWith(":LeftUpLeg")),B=s.findIndex(re=>re.endsWith(":RightUpLeg")),V=Math.max(.75,(n[4370*3+2]-n[4374*3+2])/.068),X=n[4374*3+1],te=new Set([...C].map(re=>o[re]));for(let re=0;re<o.length;re++){let ue=f[re],ge=Math.abs(ue.x)/V,Ee=(ue.y-X)/V,Re=(1-pe.smoothstep(ge,.057,.133))*pe.smoothstep(Ee,-.113,-.043)*(1-pe.smoothstep(Ee,.05,.116)),qe=te.has(o[re]);qe&&C.add(re);let Ze=qe&&ue.y<u[0].y-g;if(!Ze&&Re<.001&&re<r)continue;let Fe=new Map(L[re]);a(ue.x,ue.y,ue.z,h);let Ke=Ze?(1-pe.smoothstep(Math.abs(h.x),.19,1.53))*Math.max(1-pe.smoothstep(Math.abs(h.y-.53),.45,1.06),1-pe.smoothstep(Math.abs(h.z),.62,1.54)):0,W=(1-pe.smoothstep(Ee-.6*ge,-.077,.042))*pe.smoothstep(ge,.008,.073)*(1-.76*Ke),xt=Math.max(.92*Re,.64*Ke),rt=ue.x>=0?O:B;for(let[G,j]of Fe)Fe.set(G,j*(1-xt));xt>0&&(Fe.set(k,(Fe.get(k)??0)+xt*(1-W)),Fe.set(rt,(Fe.get(rt)??0)+xt*W));let N=[...Fe].sort((G,j)=>j[1]-G[1]||G[0]-j[0]).slice(0,4),T=N.reduce((G,[,j])=>G+j,0);for(let G=0;G<4;G++)R.setComponent(re,G,N[G]?.[0]??0),I.setComponent(re,G,(N[G]?.[1]??0)/T)}let H=b.filter(re=>re.indices.some(ue=>C.has(ue))).flatMap(re=>re.indices),ee=new Float32Array(w*3),se=new Float32Array(o.length*3),z=d.map(re=>[...C].filter(ue=>f[ue].distanceToSquared(re)<.087**2)),Z=new Set([...C].filter(re=>u.some(ue=>f[re].distanceToSquared(ue)<.104**2)).map(re=>o[re])),$=new Map,J=new Map;for(let re of C)Z.has(o[re])&&J.set(o[re],re);for(let re=0;re<H.length;re+=3)for(let ue=0;ue<3;ue++){let ge=o[H[re+ue]];if(!Z.has(ge))continue;$.has(ge)||$.set(ge,new Map);let Ee=$.get(ge);for(let Re of[H[re+(ue+1)%3],H[re+(ue+2)%3]])Ee.set(o[Re],Re)}let ae=new Float32Array(w*3),he=new Float32Array(w);for(let[re,ue]of J){let ge=Math.min(...u.map(Ee=>Ee.distanceTo(f[ue])));he[re]=1-pe.smoothstep(ge,.064,.103)}function Pe(re,ue,ge){let{position:Ee,normal:Re}=i.attributes,qe=new F,Ze=new F,Fe=new F;for(let T=0;T<r;T++){let G=t[T]*3;se[3*T]=re[G],se[3*T+1]=re[G+1],se[3*T+2]=re[G+2]}x.forEach(([T,G],j)=>{let ne=r+j;for(let de=0;de<3;de++)se[3*ne+de]=(se[3*T+de]+se[3*G+de])*.5;qe.fromBufferAttribute(Ee,T).lerp(l.fromBufferAttribute(Ee,G),.5),Fe.set(0,0,0);for(let de of[T,G])c.fromBufferAttribute(Re,de),Ze.copy(qe).sub(l.fromBufferAttribute(Ee,de)),Fe.addScaledVector(c,-.35*Ze.dot(c));qe.add(Fe.clampLength(0,E(ne)?65e-5:.0028)),Ee.setXYZ(ne,qe.x,qe.y,qe.z),Fe.fromBufferAttribute(Re,T).lerp(l.fromBufferAttribute(Re,G),.5).normalize(),Re.setXYZ(ne,Fe.x,Fe.y,Fe.z)});let Ke=i.getAttribute("skinDetailCoord")??new ft(new Float32Array(o.length*4),4),W=Au(re,ue);for(let T=0;T<o.length;T++)W(se[3*T],se[3*T+1],se[3*T+2],h),Ke.setXYZW(T,h.x,h.y,h.z,h.w);for(let T of C)c.fromBufferAttribute(Ee,T),h.fromBufferAttribute(Ke,T),c.addScaledVector(l.fromBufferAttribute(Re,T),Tb(h)),Ee.setXYZ(T,c.x,c.y,c.z);for(let T=0;T<2;T++){for(let[G,j]of $){let ne=J.get(G);c.fromBufferAttribute(Ee,ne),Fe.set(0,0,0);let de=0;for(let xe of j.values()){l.fromBufferAttribute(Ee,xe).sub(c);let oe=1/Math.max(7e-4,l.length());Fe.addScaledVector(l,oe),de+=oe}l.fromBufferAttribute(Re,ne),l.multiplyScalar(Fe.dot(l)*.52*he[G]/de).clampLength(0,65e-5).toArray(ae,G*3)}for(let G of C)Z.has(o[G])&&(c.fromBufferAttribute(Ee,G).add(l.fromArray(ae,3*o[G])),Ee.setXYZ(G,c.x,c.y,c.z))}Qd(i,z,se,re,ue,ge),i.setAttribute("skinDetailCoord",Ke),Ke.needsUpdate=!0,ee.fill(0);let xt=new F,rt=new F;for(let T=0;T<H.length;T+=3){let G=H[T],j=H[T+1],ne=H[T+2];xt.fromBufferAttribute(Ee,G),rt.fromBufferAttribute(Ee,j).sub(xt).cross(l.fromBufferAttribute(Ee,ne).sub(xt));for(let de of[G,j,ne]){let xe=o[de]*3;ee[xe]+=rt.x,ee[xe+1]+=rt.y,ee[xe+2]+=rt.z}}for(let T of C)c.fromArray(ee,o[T]*3).normalize(),Re.setXYZ(T,c.x,c.y,c.z);let N=i.getAttribute("papillaCoord");for(let T=0;T<2;T++){for(let[G,j]of $){let ne=J.get(G);c.fromBufferAttribute(Re,ne);let de=Math.hypot(N.getX(ne),N.getY(ne)),xe=N.getZ(ne)>0?pe.smoothstep(de,.007,.015):1;Fe.set(0,0,0);for(let oe of j.values())Fe.add(l.fromBufferAttribute(Re,oe));c.lerp(Fe.normalize(),.36*xe*he[G]).normalize().toArray(ae,G*3)}for(let G of C)Z.has(o[G])&&(c.fromArray(ae,3*o[G]),Re.setXYZ(G,c.x,c.y,c.z))}Ee.needsUpdate=Re.needsUpdate=!0}function me(re){x.forEach(([ue,ge],Ee)=>{for(let Re=0;Re<3;Re++)re[3*(r+Ee)+Re]=.5*(re[3*ue+Re]+re[3*ge+Re])})}return{indices:v,parents:M,fit:Pe,interpolateMorph:me}}var zs=(i,e)=>Math.exp(-(i*i+e*e));function Tb({x:i,y:e,z:t}){let n=Math.abs(i+.028*Math.sin(e*8)),s=Math.sin(Math.PI*pe.clamp(e,0,1)),r=zs((n-.53*s)/.245,(e-.47)/.4),o=zs((n-.25*s)/.094,(e-.49)/.31),a=zs(i/.185,(e-.13)/.09),c=zs(i/.275,(e-.5)/.3),l=zs(i/.145,(e-.74)/.117),h=(1-pe.smoothstep(Math.abs(i),.91,1.64))*pe.smoothstep(e,-.32,-.07)*(1-pe.smoothstep(e,.98,1.29)),f=Math.hypot(i,t*1.18),u=Math.atan2(t,i),d=zs((f-.315)/.144,0),g=zs(i/.142,t/.218),x=1-pe.smoothstep(f,.68,1.25);return h*(.0051*r+.0035*o+.0023*a-.0019*c-.0043*l)+x*(.00175*d*(.83+.17*Math.cos(6*u+.6*Math.sin(u)))-.0035*g)}var Eb=Object.values(Fo),Cb={gender:.5,age:.15,muscle:.5,weight:.5,height:.5,proportions:.5,cupSize:.5,firmness:.5,african:1/3,asian:1/3,caucasian:1/3,detail:{},skin:"young_caucasian_female",skinTint:"#ffffff",eyes:"brownlight",eyebrows:"eyebrow001",eyebrowColor:"#3b2a1e",eyelashes:"eyelashes01",hair:null,hairColor:"#3b2a1e",clothes:["female_casualsuit01","shoes01"]},Rb={512:512,"1k":1024,"2k":2048},Pb=i=>i>=2048?"2k":i>=1024?"1k":"512",Ib=async i=>new vo().loadAsync(i);function Eu(i,e,t,n){let s=n?new Int16Array(t):new Uint16Array(t),r=0;for(let o=0;o<t;o++)r=r+(i[e+o]|i[e+t+o]<<8)&65535,s[o]=r;return s}function Lb(i,e,t){let n=new Int16Array(t),s=0;for(let r=0;r<t;r++)s=s+i[e+r]&255,n[r]=s>127?s-256:s;return n}async function Np(i,e={}){let t=i.replace(/\/$/,""),n=e.fetch??(async y=>(await fetch(y)).arrayBuffer()),s=async y=>{let E=new Uint8Array(await n(y)),v=y.endsWith(".gz")&&E[0]===31&&E[1]===139?Sp(E):E;return v.buffer.slice(v.byteOffset,v.byteOffset+v.byteLength)},r=new Uint8Array(await n(`${t}/manifest.json`)),o="";for(let y=0;y<r.length;y+=8192)o+=String.fromCharCode(...r.subarray(y,y+8192));let a=JSON.parse(o),[c,l]=await Promise.all([s(`${t}/${a.shapes.file}`),s(`${t}/${a.body.file}`)]),h=new Uint8Array(c),f=a.vertexCount,u=a.shapes,d=new Float32Array(f*3);for(let y=0;y<3;y++){let E=Eu(h,u.baseOffset+y*f*2,f,!1);for(let v=0;v<f;v++)d[v*3+y]=u.baseMin[y]+E[v]*u.baseScale[y]}let g=new Map;for(let y of u.morphs){let E=Eu(h,y.offset,y.count,!1),v=new Int16Array(y.count*3),M=y.offset+y.count*2;for(let P=0;P<3;P++){let C=y.bits===8?Lb(h,M,y.count):Eu(h,M,y.count,!0);M+=y.count*(y.bits===8?1:2);for(let S=0;S<y.count;S++)v[S*3+P]=C[S]}g.set(y.name,{idx:E,d:v,scale:y.scale})}let x=e.loadTexture??Ib,m=a.mobileTextures,p=e.textureFormat==="mobile"&&m?"mobile":"webp";e.textureFormat==="mobile"&&!m&&console.warn("humanforge: this asset package has no mobile texture pack (npm run build:mobile); using WebP");let _=(e.mobileBaseUrl??m?.baseUrl??`${t}/${m?.dir??"mobile"}`).replace(/\/$/,""),w=new Map,b=(y,E,v)=>{let M=p==="mobile"?m.files[y]:void 0;if(M){let P=Math.min(Rb[E],M.max,v);return{url:`${_}/${y}_${Pb(P)}.${M.ext}`,size:P}}return y.startsWith("skins/")?E==="2k"?{url:`${t}/${y}_2k.webp`,size:a.textureSizes.skin2k}:{url:`${t}/${y}_1k.webp`,size:a.textureSizes.skin1k}:{url:`${t}/${y}.webp`,size:v}},A=(y,E,v)=>{let{url:M,size:P}=b(y,E,v),C=w.get(M);return C||(C=x(M,P).then(S=>(S.colorSpace=/_[nr]$/.test(y)?"":en,S.flipY=!1,S.needsUpdate=!0,S)),w.set(M,C),C.catch(()=>w.delete(M))),C};return{baseUrl:t,manifest:a,base:d,morphs:g,body:Su(l),loadTexture:x,fetchBinary:s,proxyCache:new Map,textureCache:w,textureFormat:p,resolveTexture:b,getTexture:A}}var gc=i=>i.replace(/\.(webp|png|jpe?g)$/,"");var oi=i=>Math.min(1,Math.max(0,i));function Db(i){let e={},t=oi(i.gender);e["macro/sexF"]=Math.max(0,1-2*t),e["macro/sexM"]=Math.max(0,2*t-1);let n=(o,a,c)=>{let l=oi(o),[h,f]=l>=.5?[a,2*l-1]:[c,1-2*l];e[`macro/${h}F`]=(e[`macro/${h}F`]??0)+f*(1-t),e[`macro/${h}M`]=(e[`macro/${h}M`]??0)+f*t};n(i.muscle,"muscleUp","muscleDown"),n(i.weight,"weightUp","weightDown"),n(.5+(oi(i.height)-.5)*.36,"heightUp","heightDown"),n(i.proportions,"proportionsUp","proportionsDown"),n(i.cupSize,"cupUp","cupDown"),n(i.firmness,"firmUp","firmDown");let s=18+72*oi(i.age);if(s<25){let o=(25-s)/7;e["macro/ageYoungF"]=o*(1-t),e["macro/ageYoungM"]=o*t}else{let o=(s-25)/65;e["macro/ageOldF"]=o*(1-t),e["macro/ageOldM"]=o*t}let r=i.african+i.asian+i.caucasian||1;for(let o of["african","asian","caucasian"]){let a=i[o]/r;e[`macro/${o}F`]=a*(1-t),e[`macro/${o}M`]=a*t}return e}function Ub(i,e,t){let n=vc(i.body.attributes._MH),s=i.body.index,r=new Map;for(let a=0;a<s.length;a+=3)for(let c=0;c<3;c++){let l=n[s[a+c]];if(!t[l])continue;let h=r.get(l);h||r.set(l,h=new Set),h.add(n[s[a+(c+1)%3]]),h.add(n[s[a+(c+2)%3]])}let o=e.slice();for(let a=0;a<7;a++){o.set(e);for(let[c,l]of r){let h=t[c]/l.size,f=3*c+2,u=0;for(let d of l)u+=o[3*d+2]-o[f];e[f]+=h*u}}}function Dp(i,e,t=new Float32Array(i.base.length)){t.set(i.base);let n=(m,p)=>{let _=i.morphs.get(m);if(!_||Math.abs(p)<1e-4)return;let w=_.scale*p;for(let b=0;b<_.idx.length;b++){let A=_.idx[b]*3;t[A]+=_.d[b*3]*w,t[A+1]+=_.d[b*3+1]*w,t[A+2]+=_.d[b*3+2]*w}};for(let[m,p]of Object.entries(Db(e)))n(m,p);for(let m of Ho){let p=e.detail[m.id]??0;m.id==="hips"&&p>0&&(Ho.find(w=>w.id==="buttocks").pos.forEach(w=>n(w,p*.65)),p*=.62),p>0?m.pos.forEach(_=>n(_,p)):p<0&&m.neg.forEach(_=>n(_,-p))}let s=1-oi(e.gender),r=Math.max(-1,Math.min(1,e.detail.breastSize??0))*s,o=Math.max(0,e.detail.bustExpansion??0)*s,{bustWidth:a=0,bustUpper:c=0,bustLift:l=0,bustDepth:h=0,bustFlare:f=0,bustSpacing:u=0,bustAngle:d=0,bustAsymmetry:g=0}=e.detail,x=a||c||l||h||f||u||d||g;if(r>0&&n("macro/cupUpF",r),r<0||o||s&&x){let m=[1817,8489].map(M=>t.slice(M*3,M*3+3)),p=(m[1][0]-m[0][0])*.5,_=Math.max(.6,Math.min(1.4,1-2.8*l-.9*c)),w=o/(p+o)*_,b=r<0?i.morphs.get("macro/cupDownF"):void 0,A=o?new Float32Array(t.length/3):null,y=M=>{let P=oi(M);return P*P*(3-2*P)},E=(M,P)=>{let[C,S,R]=m[t[M]<0?0:1],I=(t[M]-C)/(1.18*p),D=(t[M+1]-S-.13*p)/(.98*p),L=Math.min(0,(t[M+2]-R)/(1.05*p));if(P){let B=(t[M+1]-S)/p,V=(t[M]-C)/p*Math.sign(C),X=V<0?.78:1.08,te=B<0?.73:1.11,H=Math.hypot(V/X,B/te);return y((1-H)/.84)*y(1+L)}let k=oi(1-I*I-D*D-L*L),O=oi((Math.abs(t[M])/p-.22)/.58);return k*k*(3-2*k)*O*O*(3-2*O)},v=b&&Float32Array.from(b.idx,M=>E(M*3,!1));if(o||x)for(let M=0;M<t.length;M+=3){let P=p*E(M,!0);if(!P&&!o)continue;let C=t[M]<0?0:1,S=(t[M]-m[C][0])/p,R=C?1:-1,I=(t[M+1]-m[C][1])/p;if(o){let L=S*R,k=(t[M+2]-m[C][2])/p,O=-.52*w,B=.88+(.17+.1*w)*y((L+.24)/.64),V=.82+.45*y((I-O+.12)/.64),X=Math.hypot((L-.045*w)/B,(I-O)/V),te=y((L+.78)/.21)*y((1.08-L)/.2)*y((I+.98)/.39)*y((1.11-I)/.36)*y((k+1.05)/.27),H=y((1-X)/.38)*te,ee=Math.sqrt(Math.max(0,1-X**4));t[M+2]+=.22*o*H*ee,A&&(A[M/3]=.16*y(o/.066)*te)}let D=P*s*(1+.35*Math.min(0,r));t[M]+=D*(R*u+S*(a-f*I)),t[M+1]+=D*(l-R*g*.5),t[M+2]+=D*(h+c*I+R*(d*S+g))}if(b&&v){let M=b.scale*Math.abs(r)*.65;for(let P=0;P<b.idx.length;P++){let C=b.idx[P]*3,S=M*v[P];for(let R=0;R<3;R++)t[C+R]+=b.d[3*P+R]*S}}A&&Ub(i,t,A)}return t}function kb(i,e){let t=i.morphs.get(e);if(!t)return null;let n=new Float32Array(i.base.length);for(let s=0;s<t.idx.length;s++){let r=t.idx[s]*3;n[r]=t.d[s*3]*t.scale,n[r+1]=t.d[s*3+1]*t.scale,n[r+2]=t.d[s*3+2]*t.scale}return n}var Rt=new F,vs=new F,Up=new F,vc=i=>i.array instanceof Uint16Array?i.array:Uint16Array.from(i.array);function kp(i,e,t){let n=new yt,s=i.attributes.POSITION.array.length/3;return n.setAttribute("position",new ft(new Float32Array(s*3),3)),n.setAttribute("normal",new ft(new Float32Array(s*3),3)),n.setAttribute("uv",new ft(Ur(i.attributes.TEXCOORD_0),2)),n.setAttribute("skinIndex",new ft(vc(i.attributes[e]),4)),n.setAttribute("skinWeight",new ft(Ur(i.attributes[t]),4)),n.setIndex(new ft(i.index,1)),i.attributes.COLOR_0&&n.setAttribute("color",new ft(Ur(i.attributes.COLOR_0),i.attributes.COLOR_0.itemSize)),n}function Fb(i,e,t){let n=new Map,s=[];for(let r=0;r<i.length/3;r++){let o="";for(let c=0;c<3;c++)o+=`${i[r*3+c]},${Math.round(e[r*3+c]*1e4)},${Math.round(t[r*3+c]*1e5)},`;let a=n.get(o);a===void 0?n.set(o,r):s.push(r,a)}return Uint32Array.from(s)}function Fp(i){i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
	diffuseColor.rgb *= mix(0.35, 1.0, smoothstep(0.05, 0.85, diffuseColor.a));`)},i.customProgramCacheKey=()=>"humanforge-hair"}var xc=class{group=new Rn;pkg;body;skeleton;mh;baseIndex;pelvicMesh;positions;proxies=new Map;config={...Cb};exprNames;exprDeltas;skinMat;version=0;textureSize="2k";anisotropy=4;normalMaps=!0;constructor(e){this.pkg=e;let t=kp(e.body,"JOINTS_0","WEIGHTS_0");this.mh=vc(e.body.attributes._MH),this.baseIndex=e.body.index;let n=e.manifest.bones.map(r=>Object.assign(new mr,{name:r.name}));this.pelvicMesh=Lp(t,this.baseIndex,this.mh,e.base,n.map(r=>r.name)),e.manifest.bones.forEach((r,o)=>{r.parent>=0&&n[r.parent].add(n[o])}),this.skeleton=new io(n),this.skinMat=new br({roughness:1,specularIntensity:.65}),this.skinMat.normalScale.setScalar(.32),this.body=new dn(t,this.skinMat),this.body.name="body",this.body.frustumCulled=!1,this.body.add(n[0]),this.group.add(this.body),this.positions=new Float32Array(e.base.length);let s=new Set([...Object.keys(e.manifest.expressions),"eye-left-closure","eye-right-closure","mouth-corner-puller","mouth-pursing","mouth-open","eye-left-slit","eye-right-slit","eyebrows-left-down","eyebrows-right-down","mouth-depression"]);this.exprNames=[...s].filter(r=>e.morphs.has(`expr/${r}`)),this.exprDeltas=this.exprNames.map(r=>kb(e,`expr/${r}`)),this.attachMorphs(t,(r,o)=>r<this.mh.length?this.mh[r]*3+o:-1);for(let r of t.morphAttributes.position??[])this.pelvicMesh.interpolateMorph(r.array);this.body.updateMorphTargets(),this.body.morphTargetDictionary=Object.fromEntries(this.exprNames.map((r,o)=>[this.alias(r),o]))}get bones(){return this.skeleton.bones}get bodySurface(){return{mesh:this.body,indices:this.pelvicMesh.indices}}fitClothProfile(e){let t=this.config.detail.clothProfile??0;if(!t)return;let n=e.geometry.getAttribute("position"),s=new Float32Array(n.count);for(let r of[1817,8489]){let o=Rt.fromArray(this.positions,r*3);for(let a=0;a<n.count;a++){let c=(n.getX(a)-o.x)/.038,l=(n.getY(a)-o.y)/.038,h=(n.getZ(a)-o.z)/.055,f=1-c*c-l*l-h*h;f>0&&(s[a]=t*.003*f*f,n.setZ(a,n.getZ(a)+s[a]))}}return s}relaxBustFabric(e){let t=oi(this.config.detail.breastSize??0);if(!t)return;let n=e.geometry,s=n.getAttribute("position"),r=n.getIndex(),o=Rt.fromArray(this.positions,8489*3),a=Math.abs(o.x),c=Uint32Array.from({length:s.count},(d,g)=>g),l=n.userData.normalSeams;if(l)for(let d=0;d<l.length;d+=2)c[l[d]]=l[d+1];let h=new Float32Array(s.count);for(let d=0;d<s.count;d++){let g=(Math.abs(s.getX(d))-a)/(1.2*a),x=(s.getY(d)-o.y)/(1.15*a),m=Math.min(0,(s.getZ(d)-o.z)/(1.25*a)),p=Math.max(0,1-g*g-x*x-m*m);h[d]=t*p*p}let f=new Float32Array(s.count),u=new Float32Array(s.count);for(let d=0;d<3;d++){f.fill(0),u.fill(0);for(let g=0;g<r.count;g+=3)for(let x=0;x<3;x++){let m=r.getX(g+x),p=r.getX(g+(x+1)%3);if(!h[m]&&!h[p])continue;let _=1/Math.max(.001,Math.hypot(s.getX(m)-s.getX(p),s.getY(m)-s.getY(p),s.getZ(m)-s.getZ(p)));f[c[m]]+=_*s.getZ(p),u[c[m]]+=_,f[c[p]]+=_*s.getZ(m),u[c[p]]+=_}for(let g=0;g<s.count;g++){let x=c[g];if(h[g]&&u[x]){let m=s.getZ(g);s.setZ(g,m+h[g]*Math.max(0,f[x]/u[x]-m))}}}return h}updateGarmentNormals(e){let t=e.geometry;t.computeVertexNormals();let n=t.userData.normalSeams;if(!n)return;let s=t.getAttribute("normal");for(let r=0;r<n.length;r+=2){let o=n[r+1];Rt.fromBufferAttribute(s,o).add(vs.fromBufferAttribute(s,n[r])),s.setXYZ(o,Rt.x,Rt.y,Rt.z)}for(let r=0;r<n.length;r+=2)Rt.fromBufferAttribute(s,n[r+1]).normalize(),s.setXYZ(n[r+1],Rt.x,Rt.y,Rt.z),s.setXYZ(n[r],Rt.x,Rt.y,Rt.z)}alias(e){return this.pkg.manifest.expressions[e]??e}attachMorphs(e,t,n){if(!this.exprDeltas.length)return;let s=e.getAttribute("position").count;e.morphAttributes.position=this.exprDeltas.map(r=>{let o=new Float32Array(s*3);for(let a=0;a<s;a++)for(let c=0;c<3;c++)o[a*3+c]=n?n.w[a*3]*r[n.r[a*3]*3+c]+n.w[a*3+1]*r[n.r[a*3+1]*3+c]+n.w[a*3+2]*r[n.r[a*3+2]*3+c]:r[t(a,c)]??0;return new ft(o,3)}),e.morphTargetsRelative=!0}async setConfig(e){let t=this.config,n=this.config={...t,...e,detail:{...t.detail,...e.detail??{}}},s=++this.version,r=new Map;r.set("eyes","eyes-high-poly"),n.eyebrows&&r.set("eyebrows",`eyebrows-${n.eyebrows}`),n.eyelashes&&r.set("eyelashes",`eyelashes-${n.eyelashes}`),r.set("teeth","teeth-teeth_base"),r.set("tongue","tongue-tongue01");let o=m=>this.pkg.manifest.proxies.find(p=>p.kind==="clothes"&&p.id===m);n.hair&&!n.clothes.some(m=>o(m)?.hidesHair)&&r.set("hair",`hair-${n.hair}`),n.clothes.forEach(m=>r.set(`clothes:${m}`,`clothes-${m}`));let a=[...r.entries()].map(async([m,p])=>{let _=this.proxies.get(m);return _&&`${_.meta.kind}-${_.meta.id}`===p?null:[m,await this.loadProxy(p)]}),c=this.pkg.manifest.textureSizes,l=this.texture(`skins/${n.skin}`,c.skin2k),h=this.texture(`eyes/${n.eyes}`,c.eyes),[f,u,d,g,x]=await Promise.all([Promise.all(a),l,h,this.skinPores(),this.texture("textures/skin-regions_r",512)]);if(s===this.version){for(let m of[...this.proxies.keys()])r.has(m)||this.removeProxy(m);for(let m of f)!m||!m[1]||(this.removeProxy(m[0]),this.proxies.set(m[0],m[1]),this.group.add(m[1].mesh),m[1].soft&&this.group.add(m[1].soft));this.skinMat.map!==u&&(this.skinMat.map||(this.skinMat.needsUpdate=!0),this.skinMat.map=u),(!!this.skinMat.normalMap!=!!g||!this.skinMat.roughnessMap)&&(this.skinMat.needsUpdate=!0),this.skinMat.normalMap=g,this.skinMat.roughnessMap=x,this.skinMat.color.set(n.skinTint);for(let[m,p]of this.proxies){let _=p.mesh.material;m==="hair"&&(_.color.set(n.hairColor),p.soft?.material?.color.set(n.hairColor)),m==="eyebrows"&&_.color.set(n.eyebrowColor),m==="eyes"&&_.map!==d&&(_.map||(_.needsUpdate=!0),_.map=d),p.meta.kind==="clothes"&&p.meta.tintable&&_.color.set(n.garmentColors?.[Tp(p.meta.id).slot]??p.meta.color??"#ffffff")}this.reshape()}}getConfig(){return this.config}async reloadTextures(){let e=this.config,t=this.pkg.manifest.textureSizes,n=this.version,[s,r,o,a]=await Promise.all([this.texture(`skins/${e.skin}`,t.skin2k),this.texture(`eyes/${e.eyes}`,t.eyes),this.skinPores(),this.texture("textures/skin-regions_r",512)]),c=await Promise.all([...this.proxies.values()].map(async l=>[l,l.meta.texture?await this.texture(gc(l.meta.texture),l.meta.textureSize):null,l.meta.normalTexture&&this.normalMaps?await this.texture(gc(l.meta.normalTexture),1024):null]));if(n===this.version){this.skinMat.map=s,!!this.skinMat.normalMap!=!!o&&(this.skinMat.needsUpdate=!0),this.skinMat.normalMap=o,this.skinMat.roughnessMap=a;for(let[l,h,f]of c)for(let u of[l.mesh.material,l.soft?.material].filter(Boolean)){let d=!!u.normalMap!=!!f;if(l.meta.tileable)for(let g of[h,f])g&&g.wrapS!==Jn&&(g.wrapS=g.wrapT=Jn,g.needsUpdate=!0);l.meta.kind==="eyes"?u.map=r:h&&(u.map=h),u.normalMap=f,d&&(u.needsUpdate=!0)}}}setExpression(e,t){let n=this.exprNames.findIndex(s=>s===e||this.alias(s)===e);if(!(n<0))for(let s of[this.body,...[...this.proxies.values()].map(r=>r.mesh)])s.morphTargetInfluences&&n<s.morphTargetInfluences.length&&(s.morphTargetInfluences[n]=t)}get expressionNames(){return this.exprNames.map(e=>this.alias(e))}setMood(e,t=1,n){let s=Ep(e,t,n);for(let r of this.expressionNames)this.setExpression(r,s[r]??0)}async skinPores(){if(!this.normalMaps)return null;let e=await this.texture("textures/skin-pores_n",256);return e.wrapS!==Jn&&(e.wrapS=e.wrapT=Jn,e.repeat.set(32,32),e.needsUpdate=!0),e}texture(e,t){return this.pkg.getTexture(e,this.textureSize,t).then(n=>(n.anisotropy!==this.anisotropy&&(n.anisotropy=this.anisotropy,n.needsUpdate=!0),n))}async loadProxy(e){let t=this.pkg.manifest.proxies.find(m=>`${m.kind}-${m.id}`===e);if(!t)return null;let n=this.pkg.proxyCache.get(e);n||(n=this.pkg.fetchBinary(`${this.pkg.baseUrl}/${t.file}`).then(Su),this.pkg.proxyCache.set(e,n));let[s,r,o]=await Promise.all([n,t.texture?this.texture(gc(t.texture),t.textureSize):null,t.normalTexture&&this.normalMaps?this.texture(gc(t.normalTexture),1024):null]),a=kp(s,"_JOINTS","_WEIGHTS"),c=vc(s.attributes._REFS),l=Ur(s.attributes._REFW),h=Ur(s.attributes._OFFS),f={map:r,normalMap:o,metalness:0,roughness:t.roughness??(t.kind==="hair"?.55:.8),side:t.doubleSided?Dt:$n,vertexColors:!!a.getAttribute("color")},u=t.kind==="eyes"?new br({...f,roughness:.42,specularIntensity:.25,clearcoat:.6,clearcoatRoughness:.14}):new Xt(f);if(t.kind==="eyes"&&(u.onBeforeCompile=Rp),t.tileable)for(let m of[r,o])m&&m.wrapS!==Jn&&(m.wrapS=m.wrapT=Jn,m.needsUpdate=!0);let d;if(t.kind==="hair"){u.alphaTest=.5,u.alphaToCoverage=!0,u.side=Dt,Fp(u);let m=u.clone();Fp(m),m.alphaTest=.04,m.alphaToCoverage=!1,m.transparent=!0,m.depthWrite=!1,d=new dn(a,m),d.name=`${e}-tips`,d.userData.softPass=!0,d.frustumCulled=!1,d.renderOrder=3}else t.transparent&&(u.transparent=!0,u.depthWrite=!1);let g=new dn(a,u);g.name=e,g.frustumCulled=!1,g.renderOrder=t.transparent?2+t.zDepth/100:0,["eyebrows","eyelashes","teeth","tongue"].includes(t.kind)&&(this.attachMorphs(a,()=>0,{r:c,w:l}),g.updateMorphTargets(),g.morphTargetDictionary=this.body.morphTargetDictionary,g.morphTargetInfluences=[...this.body.morphTargetInfluences??[]]);let x=t.kind==="clothes"?Fb(c,l,h):void 0;return x?.length&&(a.userData.normalSeams=x),{meta:t,mesh:g,soft:d,refs:c,refw:l,offs:h}}removeProxy(e){let t=this.proxies.get(e);t&&(this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose(),t.soft&&(this.group.remove(t.soft),t.soft.material.dispose()),this.proxies.delete(e))}reshape(){let e=Dp(this.pkg,this.config,this.positions),t=this.pkg.manifest,n=0;for(let v of t.groundVerts)n+=e[v*3+1];n/=t.groundVerts.length;for(let v=1;v<e.length;v+=3)e[v]-=n;let s=4121*3,r=e[s],o=e[s+1];for(let v of[4121,4120,4116,4117,4118,4119,10762,10763,10764]){let M=v*3,P=((e[M]-r)/.0055)**2+((e[M+1]-o)/.008)**2;e[M+2]-=.008*Math.exp(-P)}let a=this.body.geometry,c=a.getAttribute("position"),l=this.mh;for(let v=0;v<l.length;v++)c.setXYZ(v,e[l[v]*3],e[l[v]*3+1],e[l[v]*3+2]);c.needsUpdate=!0;let h=new Uint8Array(t.vertexCount);for(let v of this.proxies.values())v.meta.kind!=="clothes"&&v.meta.deleteVerts?.forEach(([M,P])=>h.fill(1,M,P+1));let f=this.baseIndex,u=[],d=new Float32Array(e.length);for(let v=0;v<f.length;v+=3){let M=l[f[v]],P=l[f[v+1]],C=l[f[v+2]];Rt.fromArray(e,M*3),vs.fromArray(e,P*3).sub(Rt),Up.fromArray(e,C*3).sub(Rt),vs.cross(Up);for(let S of[M,P,C])d[S*3]+=vs.x,d[S*3+1]+=vs.y,d[S*3+2]+=vs.z}let{indices:g,parents:x}=this.pelvicMesh;for(let v=0;v<x.length;v++){let M=x[v];!h[l[f[M]]]&&!h[l[f[M+1]]]&&!h[l[f[M+2]]]&&u.push(g[3*v],g[3*v+1],g[3*v+2])}a.setIndex(u);let m=a.getAttribute("normal"),p=this.config.detail.bustExpansion??0,_=d;if(p>0){_=d.slice();let v=[],M=[],P=e[8489*3+1];for(let S=0;S<e.length;S+=3)Math.abs(e[S+1]-P)<.17&&Math.abs(e[S])<.24&&e[S+2]>.06&&v.push(S);for(let S=0;S<f.length;S+=3){let R=l[f[S]]*3;if(Math.abs(e[R+1]-P)>.21||Math.abs(e[R])>.29||e[R+2]<.02)continue;let I=l[f[S+1]]*3,D=l[f[S+2]]*3;M.push(R,I,I,D,D,R)}let C=new Float32Array(e.length);for(let S of v)Rt.fromArray(_,S).normalize().toArray(_,S);for(let S=0;S<7;S++){C.fill(0);for(let R=0;R<M.length;R+=2){let I=M[R],D=M[R+1];for(let L=0;L<3;L++)C[I+L]+=_[D+L]}for(let R of v){let I=oi(p/.105)*oi((e[R+2]-.065)/.06);Rt.fromArray(_,R).lerp(vs.fromArray(C,R).normalize(),.62*I).normalize().toArray(_,R)}}}for(let v=0;v<l.length;v++)Rt.fromArray(_,l[v]*3).normalize(),m.setXYZ(v,Rt.x,Rt.y,Rt.z);this.pelvicMesh.fit(e,this.config.gender,Eb[this.config.detail.papillaProfile]??Fo.Flat),m.needsUpdate=!0,a.computeBoundingSphere();let w=this.config.detail.bustExpansion>0&&this.config.clothes.includes("female_casualsuit01")?Dp(this.pkg,{...this.config,detail:{...this.config.detail,breastSize:0,bustExpansion:0}}):null;for(let v of this.proxies.values()){let M=v.meta.scale.map(([L,k,O],B)=>Math.abs(e[L*3+B]-e[k*3+B])/O),P=v.mesh.geometry,C=P.getAttribute("position"),S=v.refs,R=v.refw,I=v.offs,D=w&&v.meta.id==="female_casualsuit01"?new Float32Array(C.count*3):null;P.userData.pattern=D;for(let L=0;L<C.count;L++){let k=S[L*3]*3,O=S[L*3+1]*3,B=S[L*3+2]*3,V=R[L*3],X=R[L*3+1],te=R[L*3+2];if(D&&w)for(let H=0;H<3;H++)D[L*3+H]=V*w[k+H]+X*w[O+H]+te*w[B+H]+I[L*3+H]*M[H]-(H===1?n:0);C.setXYZ(L,V*e[k]+X*e[O]+te*e[B]+I[L*3]*M[0],V*e[k+1]+X*e[O+1]+te*e[B+1]+I[L*3+1]*M[1],V*e[k+2]+X*e[O+2]+te*e[B+2]+I[L*3+2]*M[2])}if(v.meta.kind==="clothes"&&v.meta.deleteVerts?.length){let L=new Uint8Array(t.vertexCount);for(let[k,O]of v.meta.deleteVerts)L.fill(1,k,O+1);for(let k=0;k<C.count;k++){Rt.set(0,0,0);for(let O=0;O<3;O++){let B=k*3+O,V=S[B];L[V]&&Rt.addScaledVector(vs.fromArray(d,V*3).normalize(),R[B])}C.setXYZ(k,C.getX(k)+.012*Rt.x,C.getY(k)+.012*Rt.y,C.getZ(k)+.012*Rt.z)}}if(v.meta.kind==="hair"&&this.config.longBob){P.computeBoundingBox();let L=P.boundingBox,k=L.max.y,O=k-(k-L.min.y)*.48;for(let B=0;B<C.count;B++){let V=Math.max(0,O-C.getY(B));C.setY(B,C.getY(B)-.95*V)}}C.needsUpdate=!0,this.updateGarmentNormals(v.mesh),P.computeBoundingSphere()}let b=Array.from(this.proxies.values()).find(v=>v.meta.id==="shoes01");if(b){let v=b.mesh.geometry;v.computeBoundingBox();let M=v.boundingBox,P=M.max.y;for(let C of this.proxies.values())C===b||C.meta.kind!=="clothes"||(C.mesh.geometry.computeBoundingBox(),P=Math.min(P,C.mesh.geometry.boundingBox.min.y));if(P<M.max.y-.012){let C=v.getAttribute("position"),S=M.min.y+.32*(M.max.y-M.min.y),I=(Math.max(S+.008,P-.012)-S)/(M.max.y-S);for(let D=0;D<C.count;D++){let L=C.getY(D);L>S&&C.setY(D,S+(L-S)*I)}C.needsUpdate=!0,v.computeVertexNormals(),v.computeBoundingSphere()}}let A=(v,M)=>{M.set(0,0,0);for(let P of v)M.x+=e[P*3],M.y+=e[P*3+1],M.z+=e[P*3+2];return M.divideScalar(v.length)},y=t.bones.map(v=>{let M=A(v.head,new F),P=A(v.tail,new F),C=new ct().setFromUnitVectors(new F(0,1,0),P.sub(M).normalize());return new Ve().compose(M,C,new F(1,1,1))}),E=this.skeleton.bones;t.bones.forEach((v,M)=>{(v.parent<0?y[M].clone():y[v.parent].clone().invert().multiply(y[M])).decompose(E[M].position,E[M].quaternion,E[M].scale)}),this.group.updateMatrixWorld(!0),this.body.bind(this.skeleton);for(let v of this.proxies.values())v.mesh.bind(this.skeleton,this.body.bindMatrix),v.soft?.bind(this.skeleton,this.body.bindMatrix)}metrics(){let e=this.skeleton.bones.find(s=>/Head$/.test(s.name)),t=e?e.getWorldPosition(new F):new F(0,1.5,0);this.body.geometry.computeBoundingBox();let n=this.body.geometry.boundingBox;return{headY:t.y+.1,height:n.max.y}}dispose(){for(let e of[...this.proxies.keys()])this.removeProxy(e);this.body.geometry.dispose(),this.skinMat.dispose(),this.skeleton.dispose()}};var Cu={face:{reaction:"angry",pitch:288,breath:.19,length:.93,weight:1.16},scalp:{reaction:"startle",pitch:246,breath:.3,length:.76,weight:.94},neck:{reaction:"guard",pitch:274,breath:.37,length:1.04,weight:1.15},chest:{reaction:"guard",pitch:256,breath:.44,length:1.12,weight:1.06},abdomen:{reaction:"brace",pitch:189,breath:.56,length:1.21,weight:.94},back:{reaction:"startle",pitch:213,breath:.47,length:.81,weight:.82},hip:{reaction:"brace",pitch:208,breath:.26,length:1.01,weight:.82},glutes:{reaction:"smirk",pitch:229,breath:.24,length:.91,weight:.75},shoulder:{reaction:"startle",pitch:237,breath:.38,length:.74,weight:.78},upperArm:{reaction:"guard",pitch:225,breath:.31,length:.79,weight:.81},forearm:{reaction:"brace",pitch:216,breath:.29,length:.66,weight:.86},hand:{reaction:"startle",pitch:302,breath:.18,length:.62,weight:1.09},thigh:{reaction:"brace",pitch:203,breath:.43,length:1.02,weight:.89},lowerLeg:{reaction:"guard",pitch:253,breath:.32,length:.72,weight:1.02},foot:{reaction:"startle",pitch:316,breath:.16,length:.65,weight:1.14}};function yc(i,e,t){let{height:n,headZ:s,chestZ:r,hipY:o,hipZ:a,neckY:c}=t,l=e.y-o;return/Head$/.test(i)?e.z>s&&e.y<n*.985?"face":"scalp":/Hand/.test(i)?"hand":/Foot|Toe/.test(i)?"foot":/ForeArm/.test(i)?"forearm":/Shoulder/.test(i)?"shoulder":/Arm/.test(i)?"upperArm":/Leg/.test(i)&&!/UpLeg/.test(i)?"lowerLeg":/Neck/.test(i)&&e.y>c-n*.03?"neck":l<n*.055&&l>-n*.074&&e.z<a-n*.025?"glutes":l<n*.055?l<-n*.027?"thigh":"hip":e.z<r?"back":e.y>n*.673?"chest":"abdomen"}function Op(i,e){let{mode:t,intensity:n,expression:s,carry:r}=i,o=s==="smirk"?.68:.72+1.92*n,a=Math.max(0,e);if(a>=o)return null;let c=Math.min(1,a/(t==="slap"?.045:.105)),l=c*Math.exp(-a*(t==="slap"?6:3.4)),h=c*(1-a/o)**1.55,f=(.43+.57*n)*(t==="press"?.42:1),u={squint:0,jaw:0,tension:0,brow:0,frown:0,smile:0,side:i.side};switch(s){case"angry":Object.assign(u,{squint:.6*l+.26*h,jaw:.4*l,tension:.43*h,brow:.98*h,frown:.69*h});break;case"smirk":Object.assign(u,{squint:.29*l,jaw:.2*l,smile:.73*h});break;case"startle":Object.assign(u,{squint:.5*l,jaw:1.23*l,tension:.16*h,brow:.17*h,frown:.11*h});break;case"guard":Object.assign(u,{squint:.51*h,jaw:.58*l,tension:.27*h,brow:.51*h,frown:.34*h});break;case"brace":Object.assign(u,{squint:.45*h,jaw:.37*l,tension:.82*h,brow:.22*h,frown:.29*h});break;case"pain":Object.assign(u,{squint:.84*h+.39*l,jaw:.9*l,tension:.68*h,brow:.79*h,frown:.91*h});break}let d=Cu[i.region];u.jaw*=.78+.36*d.pitch/270,u.brow*=.75+.26*d.weight,u.tension*=.71+.67*d.breath,u.frown*=.85+.24*d.weight;for(let g of["squint","jaw","tension","brow","frown","smile"])u[g]=pe.clamp(u[g]*f,0,1);return u.squint=Math.max((r??0)*(1-c),u.squint),u}var Ru=()=>({center:new ot(0,0,0,0),visual:new ot(0,0,0,0),load:0,pinch:0,wound:0,blood:0,wetAge:0,flow:new ot(0,0,0,0),contact:null}),bc=class{constructor(){this.sites=Array.from({length:8},Ru),this.texture={value:null},this.rows={value:0},this.count={value:0},this.allocate(this.sites.length),this.fatigue=new Map}allocate(e){this.texture.value?.dispose(),this.texture.value=new yn(new Float32Array(e*12),3,e,pn,Qt),this.texture.value.needsUpdate=!0,this.rows.value=e}upload(){this.sites.length>this.rows.value&&this.allocate(Math.max(this.sites.length,this.rows.value*2));let e=this.texture.value.image.data,t=0;for(let n of this.sites)n.visual.lengthSq()&&(n.center.toArray(e,t),n.visual.toArray(e,t+4),n.flow.toArray(e,t+8),t+=12);this.count.value=t/12,this.texture.value.needsUpdate=!0}dispose(){this.texture.value.dispose()}clear(){this.sites=Array.from({length:8},Ru),this.count.value=0,this.fatigue.clear()}release(e,t,n,s="abdomen",r=!1,o=null){let a={press:.03,slap:.053,pinch:.019}[t],c=p=>Math.hypot(e.x-p.center.x,e.y-p.center.y,e.z-p.center.z),l=r?null:this.sites.filter(p=>(p.load>.001||p.blood)&&c(p)<Math.min(a,p.center.w)*.65).sort((p,_)=>c(p)-c(_))[0];if(!r&&!l){for(let p of this.sites)!p.blood&&(!l||p.load<l.load)&&(l=p);l||(l=Ru(),this.sites.push(l)),l.center.set(e.x,e.y,e.z,a),l.load=l.pinch=0,l.visual.set(0,0,0,0)}let h=Math.sign(e.x),f=Cu[s],u=s+"/"+h,d=this.fatigue.get(u)??0,g=Math.min(2.3,d+n*f.weight*{press:.08,slap:.31,pinch:.26}[t]);this.fatigue.set(u,g);let x=Math.min(1,.23*n*f.weight+(l?.load??0)*.38+d*.46),m=g>.91||x>.72?"pain":f.reaction==="smirk"&&(t!=="slap"||g>.52)?"guard":f.reaction;if(l&&(l.load=Math.min(1.7,l.load+n*{press:.12,slap:.29,pinch:.22}[t]),t==="pinch")){l.pinch=Math.min(1.5,l.pinch+n*.27);let p=Math.max(0,Math.min(1,((o?.travel??0)-.012)/.045));p>0&&n>.9&&l.pinch>.65&&(l.wound=Math.min(1,l.wound+p*(n-.8)*.55),l.blood=Math.max(l.blood,.006),l.wetAge=0,l.contact=o)}return{mode:t,region:s,intensity:x,side:h,expression:m}}tick(e){let t=!1;for(let[n,s]of this.fatigue){let r=s*Math.exp(-e/39);r<.009?this.fatigue.delete(n):this.fatigue.set(n,r)}for(let n of this.sites){if(!n.load&&!n.pinch&&!n.blood&&!n.visual.x)continue;n.blood||(n.load*=Math.exp(-e/36),n.pinch*=Math.exp(-e/45),n.load<.003&&(n.load=0),n.pinch<.003&&(n.pinch=0));let s=n.visual.x+(Math.min(1,n.load)-n.visual.x)*(1-Math.exp(-e*2.8));if(n.wound){n.wetAge+=e,n.blood=Math.min(.12,n.blood+e*n.wound*.012*Math.exp(-n.wetAge/8));let{bone:a,inverse:c,normal:l}=n.contact;a.updateWorldMatrix(!0,!1);let h=new Xe().setFromMatrix4(new Ve().multiplyMatrices(a.matrixWorld,c)),f=l.clone().applyMatrix3(h.clone().invert().transpose()).normalize(),u=new F(0,-1,0).addScaledVector(f,f.y),d=u.length();u.applyMatrix3(h.invert()).normalize();let g=Math.min(.035,Math.sqrt(n.blood)*.1)*d;n.flow.set(u.x,u.y,u.z,g),t=!0,n.wetAge>=16&&(n.wound=0,n.contact=null)}let r=s<.001?0:s,o=Math.min(1,Math.max(0,(n.pinch-.55)*1.6));(Math.abs(r-n.visual.x)>1e-6||o!==n.visual.z)&&(t=!0),n.visual.set(r,0,o,Math.min(1,n.blood/.035))}return t&&this.upload(),t}};var Bp={face:[.007,.022,.003,.002,18,25],breast:[.016,.048,.01,.03,4.2,6.4],glutes:[.013,.037,.008,.012,7,12],calf:[.009,.03,.006,.008,10,15],thigh:[.011,.033,.007,.009,8,14],abdomen:[.013,.037,.008,.01,7,13],upperArm:[.009,.029,.006,.006,10,17],firm:[.005,.022,.003,.002,16,23]};function zp(i,e,t){let n=yc(i,e,t),{height:s,calves:r,breasts:o}=t,a=o[e.x<0?0:1];if(/Spine/.test(i)&&a&&Math.abs(e.x)>.012*s&&e.z>a.z-.035*s&&e.distanceToSquared(a)<(.069*s)**2)return"breast";if(n==="lowerLeg"){let c=r[i.startsWith("Left")?"Left":"Right"],l=(c.knee.y-e.y)/(c.knee.y-c.ankle.y);if(l>.12&&l<.74&&e.z<pe.lerp(c.knee.z,c.ankle.z,l))return"calf"}return n}function Vp(i,e,t){e.calves=Object.fromEntries(["Left","Right"].map(u=>{let{lower:d,end:g}=t[u+"Leg"];return[u,{knee:d.getWorldPosition(new F),ankle:g.getWorldPosition(new F)}]}));let{attributes:n,userData:s}=i.bodySurface.mesh.geometry,{position:r,skinIndex:o,skinWeight:a}=n;e.breasts=s.papillaCenters??[];let c=i.bones.map(u=>u.name.split(":").pop()),l=new Map,h=new F,f=(u,d)=>u+"/"+Math.sign(d.x);for(let u=0;u<r.count;u++){let d=0;for(let E=1;E<4;E++)a.getComponent(u,E)>a.getComponent(u,d)&&(d=E);let g=c[o.getComponent(u,d)];if(!/Spine|Hips|Leg/.test(g))continue;h.fromBufferAttribute(r,u);let x=zp(g,h,e),{height:m,chestZ:p,hipZ:_,calves:w}=e;if(x!=="breast"&&x!=="glutes"&&x!=="calf")continue;let b=w[h.x>=0?"Left":"Right"],A=(x==="breast"?h.z-p:x==="glutes"?_-h.z:pe.lerp(b.knee.z,b.ankle.z,(b.knee.y-h.y)/(b.knee.y-b.ankle.y))-h.z)/m,y=f(x,h);l.set(y,Math.max(l.get(y)??0,A))}return(u,d)=>{let g=zp(u,d,e),[x,m,p,_,w,b]=Bp[g]??Bp.firm,A={breast:.083,glutes:.073,calf:.035}[g],y=A?pe.clamp((l.get(f(g,d))??A)/A,.7,1.5):1,E=g==="breast"?e.breasts[d.x<0?0:1]:null;return{lift:x*Math.sqrt(y),width:m*Math.sqrt(y),depth:p*Math.sqrt(y),center:E,rebound:_*y,frequency:w/Math.sqrt(y),damping:b}}}var _c=class{constructor(){this.waves=Array.from({length:4},()=>({center:new ot,displacement:new ot,age:1/0})),this.centers={value:this.waves.map(e=>e.center)},this.displacements={value:this.waves.map(e=>e.displacement)}}clear(){for(let e of this.waves)e.displacement.set(0,0,0,0),e.age=1/0}release(e,t,n,s,r,o,a,c){let l=this.waves.reduce((d,g)=>d.age>=g.age?d:g),h=t==="slap"&&s.center,f=s.width*(h?1.58:t==="slap"?2.05:1.35),u=h?s.center.clone().lerp(e,.26):e;l.center.set(u.x,u.y,u.z,f),l.axis=r.clone().multiplyScalar(-1).addScaledVector(o,t==="slap"?.38:.09).normalize(),l.amplitude=s.rebound*n*c*(t==="slap"?1:t==="press"?.27:.11),l.lifetime=h?.94:t==="pinch"?.24:.72,l.frequency=s.frequency,l.damping=s.damping*(t==="slap"?1:1.4),l.kind=Number(a)+2*+!!h,l.age=0,l.displacement.set(0,0,0,0)}tick(e){let t=!1;for(let n of this.waves){if(n.age>=n.lifetime||!Number.isFinite(n.age))continue;n.age+=e;let s=n.age*n.frequency*Math.PI*2,r=n.age<n.lifetime?n.amplitude*Math.sin(s)*Math.exp(-n.damping*n.age):0,o=n.kind>=2&&r!==0?-.32*n.amplitude*(1-Math.cos(s))*Math.exp(-n.damping*n.age):0;n.displacement.set(n.axis.x*r,n.axis.y*r+o,n.axis.z*r,n.kind),t=!0}return t}};var Ft=()=>new F,Xo=i=>i.getWorldPosition(Ft()),Pu=pe.clamp;function Gp(i,e){let{a:t,b:n,c:s}=i.face,r=i.barycoord.toArray(),o=[t,n,s],a=i.object.geometry.attributes,c=Ft(),l=new Map;o.forEach((f,u)=>{c.addScaledVector(Ft().fromBufferAttribute(a.position,f),r[u]);for(let d=0;d<4;d++){let g=a.skinIndex.getComponent(f,d);l.set(g,(l.get(g)||0)+r[u]*a.skinWeight.getComponent(f,d))}});let h=[...l].sort((f,u)=>u[1]-f[1])[0][0];return{local:c,attrs:a,vertices:o,weights:r,name:e[h].name.split(":").pop()}}function Nb(i,e,t,n,s,r,o,a,c){let l={value:Ft()},h={value:0},f=i.material,u={value:0},d={value:new ve(.036,.007)},g={value:0},x={value:Ft().set(0,0,1)},m={value:Ft().set(1,0,0)},p={value:Ft()};return!e&&!i.geometry.hasAttribute("touchAnchor")&&i.geometry.setAttribute("touchAnchor",i.geometry.attributes.position.clone()),f.customProgramCacheKey=()=>"forma-contact-"+(e?t.length:"skin-scatter"),f.onBeforeCompile=_=>{Object.assign(_.uniforms,{lipColor:o,lipOpacity:a,touchMarks:s.texture,touchRows:s.rows,touchCount:s.count,pinchGrip:u,pinchLift:g,contactNormal:x,contactTangent:m,pinchDrag:p,contactShape:d,waveCenters:r.centers,waveDisplacements:r.displacements,breathScale:n,contactCenter:l,contactPressure:h,boneLag:{value:t}}),_.vertexShader=`attribute vec3 breathField;
uniform float pinchGrip;
uniform float pinchLift;
${e?"":"attribute vec3 touchAnchor; varying vec3 touchPoint;"}
uniform float breathScale;
uniform vec3 contactCenter;
uniform float contactPressure;
uniform vec2 contactShape;
uniform vec3 contactNormal, contactTangent, pinchDrag;
uniform vec4 waveCenters[4], waveDisplacements[4];
varying float contactWeight;
${e?"uniform vec3 boneLag["+t.length+"];":""}
`+_.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      vec3 offset = position - contactCenter;
      float radius = contactShape.x;
      float falloff = exp(-dot(offset,offset)/(radius*radius));
      contactWeight = contactPressure * falloff;
      float dent = contactWeight * contactShape.y;
      vec3 displacement = -normal * dent;
      vec3 gradient = offset * (2.0*dent/(radius*radius));
      if(pinchGrip>.001){
        vec3 across=contactTangent;
        vec3 along=cross(contactNormal,across);
        float x=dot(offset,across)/radius;
        float y=dot(offset,along)/radius;
        float z=dot(offset,contactNormal)/radius;
        float taper=exp(-1.25*y*y-6.0*z*z);
        float crest=exp(-11.0*x*x);
        float shoulders=exp(-1.8*x*x);
        // A narrow crest draws in both sides. The shallow trough at its
        // shoulders keeps the lifted fold local to the skin under the grip.
        float height=pinchGrip*pinchLift*taper*(1.12*crest-.12*shoulders);
        vec3 gather=-across*(.52*radius*x);
        displacement+=contactNormal*height+pinchGrip*taper*shoulders*(gather+pinchDrag);
        gradient+=across*(pinchGrip*pinchLift*taper*x*(-24.64*crest+.432*shoulders)/radius)
                  -along*(2.5*y*height/radius);
      }
      for(int i=0;i<4;i++){
        vec4 wave=waveDisplacements[i];
        if(dot(wave.xyz,wave.xyz)<.0000000001)continue;
        vec3 d=position-waveCenters[i].xyz;
        float r=waveCenters[i].w*${e?"1.28":"1.0"};
        bool breast=wave.w>=2.0;
        if(breast)d*=vec3(1.0,.80,1.38);
        float pinned=breast ? smoothstep(.012,.060,sign(waveCenters[i].x)*position.x) *
          smoothstep(-.085,-.031,position.z-waveCenters[i].z) : 1.0;
        float w=exp(-dot(d,d)/(r*r))*pinned*${e?"mix(.58,.82,mod(wave.w,2.0))":"1.0"};
        displacement+=wave.xyz*w;
        gradient-=d*(2.0*w*dot(objectNormal,wave.xyz)/(r*r));
      }
      objectNormal=normalize(objectNormal-gradient+normal*dot(normal,gradient));
      ${e?"":"touchPoint=touchAnchor;"}`).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed += breathField * breathScale + displacement;`),e&&(_.vertexShader=_.vertexShader.replace("#include <skinning_vertex>",`#include <skinning_vertex>
      vec3 lag = boneLag[int(skinIndex.x)] * skinWeight.x + boneLag[int(skinIndex.y)] * skinWeight.y
               + boneLag[int(skinIndex.z)] * skinWeight.z + boneLag[int(skinIndex.w)] * skinWeight.w;
      vec3 n = normalize(objectNormal);
      float ripple = sin(position.y*95.0 + position.x*30.0);
      transformed += (lag - n*dot(n,lag))*0.65 + n*(0.35+0.25*ripple)*length(lag);`));let w=`
      vec2 lipUV=vMapUv*2048.;
      float longitudinal=(lipUV.y-1058.3)/47.;
      float edge=sqrt(max(0.,1.-longitudinal*longitudinal));
      float bow=5.*exp(-(longitudinal/.17)*(longitudinal/.17));
      float upper=1858.-edge*(29.-bow);
      float lower=1858.+edge*39.;
      float pigment=lipOpacity*(1.-smoothstep(.92,1.,abs(longitudinal)))
        *smoothstep(upper-1.,upper+2.,lipUV.x)*(1.-smoothstep(lower-2.,lower+1.,lipUV.x));
      float detail=dot(diffuseColor.rgb,vec3(.30,.59,.11));
      diffuseColor.rgb=mix(diffuseColor.rgb,lipColor*(.38+1.9*detail),pigment);

      for(int i=0;i<touchCount;i++){
        float row=(float(i)+.5)/touchRows;
        vec4 center=texture2D(touchMarks,vec2(1./6.,row));
        vec3 d=touchPoint-center.xyz;
        if(dot(d,d)>max(.004,9.*center.w*center.w))continue;
        vec4 mark=texture2D(touchMarks,vec2(.5,row));
        float u=dot(d,d)/max(.00001,center.w*center.w);
        float red=mark.x*exp(-u*1.5);
        diffuseColor.rgb*=mix(vec3(1.),vec3(1.06,.30,.32),red);
        diffuseColor.rgb*=1.-.30*red*red;
        float spot=mark.z*(1.-smoothstep(.012,.075,u));
        diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.58,.40,.62),spot);
        float blood=mark.w;
        if(blood==0.)continue;
        vec4 trailData=texture2D(touchMarks,vec2(5./6.,row));
        vec3 flow=trailData.xyz;
        float reach=trailData.w;
        float along=clamp(dot(d,flow),0.,reach);
        float width=mix(.00045,.0012,blood);
        float trail=exp(-dot(d-flow*along,d-flow*along)/(width*width));
        float bead=exp(-dot(d-flow*reach,d-flow*reach)/(width*width*2.2));
        float film=blood*max(trail,bead);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.24,.009,.012),film);
      }`;_.fragmentShader=`varying float contactWeight;
`+(e?"":`uniform vec3 lipColor; uniform float lipOpacity; varying vec3 touchPoint; uniform sampler2D touchMarks; uniform float touchRows; uniform int touchCount;
`)+_.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+(e?"diffuseColor.rgb*=mix(vec3(1.),vec3(.93),contactWeight);":"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.66,.55),contactWeight*.16);"+w)),e||(Cp(_),Ip(_,c))},f.needsUpdate=!0,{center:l,pressure:h,pinch:u,contactShape:d,lift:g,normal:x,tangent:m,drag:p}}var wc=class{constructor(e,t,n,s,r){Object.assign(this,{avatar:e,camera:t,canvas:n,controls:s,onGrab:r}),this.breath={value:0},this.simulation={value:0},this.bones=e.bones,this.named=Object.fromEntries(this.bones.map(c=>[c.name.split(":").pop(),c])),this.motion=this.bones.map(Ft),this.velocity=this.bones.map(Ft),this.previous=this.bones.map(Ft),this.surfaces=new WeakMap,this.touch=new bc,this.tissue=new _c,this.voice=new rc,this.pelvicPose={value:new ot},this.lipColor={value:new He},this.lipOpacity={value:0},this.mode="pose",this.ray=new ei,this.ready=!1,this.pointers=new Set,this.events=new AbortController;let o=(c,l)=>n.addEventListener(c,l,{capture:!0,signal:this.events.signal});o("pointerdown",c=>{if(this.replay||this.mode==="orbit"||this.blockPose?.())return;if(this.pointers.add(c.pointerId),this.grab){let _=this.grab.event;this.release(),this.replay=!0;try{n.dispatchEvent(new PointerEvent("pointerdown",_))}finally{this.replay=!1}return}if(!this.ready||this.pointers.size!==1||c.button!==0)return;this.pickRay(c);let l=["slap","pinch","press"].includes(this.mode),h=[];e.group.traverseVisible(_=>{!_.isMesh||_.userData.softPass||l&&/^(eyes|eyelashes|eyebrows|teeth|tongue)-/.test(_.name)||h.push(_)}),this.seat&&h.push(...this.seat.pickMeshes);let f=this.clothMesh?.();f&&h.push(f);let u=this.ray.intersectObjects(h,!1)[0];if(this.mode==="slap"&&f&&u?.object===f||(f&&u?.object===f&&(u=this.garmentHit(u)),!u||!u.object.isSkinnedMesh)||l&&!this.surfaces.has(u.object)&&!u.object.name.startsWith("clothes-"))return;let d=Gp(u,this.bones),{name:g,local:x}=d;if(this.mode==="wrist"&&!/^(Left|Right)(Hand|ForeArm)/.test(g))return;let m=this.grab={id:c.pointerId,event:c,start:u.point,x:c.clientX,y:c.clientY,plane:new ln().setFromNormalAndCoplanarPoint(t.getWorldDirection(Ft()),u.point)},p=g.match(/^(Left|Right)/)?.[1];if(m.mode=this.mode,l){m.started=performance.now();let _=e.bodySurface.mesh,w=u.object===_?u:this.ray.intersectObject(_,!1)[0];if(w&&w.distance>=u.distance-.008&&w.distance<=u.distance+.12){let b=w===u?d:Gp(w,this.bones),A=b.attrs.touchAnchor;m.anchor=Ft(),b.vertices.forEach((M,P)=>m.anchor.addScaledVector(Ft().fromBufferAttribute(A,M),b.weights[P])),m.region=yc(b.name,b.local,this.touchLandmarks),m.tissue=this.tissueAt(b.name,b.local),m.skinPoint=b.local,m.covered=w!==u,m.force=c.pressure||.5;let y=this.bones.indexOf(this.named[b.name]),E=Ft();b.vertices.forEach((M,P)=>E.addScaledVector(Ft().fromBufferAttribute(b.attrs.normal,M),b.weights[P])),m.skinContact={bone:this.bones[y],inverse:_.skeleton.boneInverses[y].clone(),normal:E.normalize()};let v=new Ve().multiplyMatrices(this.bones[y].matrixWorld,m.skinContact.inverse);m.toSkin=new Xe().setFromMatrix4(v.invert()),m.tangent=Ft(),this.gripDirection(m,Ft().setFromMatrixColumn(t.matrixWorld,0)),m.support=this.seat?.tissueSupport(m.region,w.point)??1}}else if(this.mode==="wrist"){let _=this.named[p+"Hand"],w=this.named[p+"HandMiddle1"].position.clone().normalize(),b=this.named[p+"HandIndex1"].position.clone().sub(this.named[p+"HandPinky1"].position);b.addScaledVector(w,-w.dot(b)).normalize(),m.wrist={hand:_,across:b,normal:w.clone().cross(b).normalize(),side:p,start:this.wrists[p].slice(),rest:this.rest[this.bones.indexOf(_)]}}else if(p&&/Arm|Hand|Leg|Foot|Toe|Shoulder/.test(g)){let _=/Arm|Hand|Shoulder/.test(g);m.limb=this.limbs[p+(_?"Arm":"Leg")],m.upperOnly=/Shoulder|UpLeg/.test(g)||g===p+"Arm",m.tip=Xo(m.upperOnly?m.limb.lower:m.limb.end)}else{m.joint=/Head|Neck/.test(g)?this.named.Neck:this.named.Spine;let _=m.joint===this.named.Neck,w=_?[this.named.Neck,this.named.Head]:[this.named.Spine,this.named.Spine1,this.named.Spine2],b=_?[.65,.35]:[.4,.35,.25],A=new ct,y=new ct;m.spine=w.map((E,v)=>{let M=this.rest[this.bones.indexOf(E)];return A.multiply(M),y.multiply(E.quaternion),{bone:E,rest:M,basis:A.clone(),fraction:b[v]}}),m.base=y.multiply(A.invert()).multiply(m.spine[0].rest)}this.contact=this.surfaces.get(u.object),this.contact&&(this.contact.center.value.copy(x),this.contact.pressure.value=this.contact.pinch.value=0,this.contact.drag.value.set(0,0,0),this.contact.contactShape.value.set(m.tissue?.width*1.2||.036,m.tissue?.depth||.006),this.contact.lift.value=(m.tissue?.lift??.006)*(m.support??1)*(m.covered?.55:1),m.skinContact&&(this.contact.normal.value.copy(m.skinContact.normal),this.contact.tangent.value.copy(m.tangent))),this.strength=.55+.45*(c.pressure||.5),s.enabled=!1,r(),n.setPointerCapture(c.pointerId),c.stopImmediatePropagation()}),o("pointermove",c=>{let l=this.grab;if(!l||l.id!==c.pointerId||(c.stopImmediatePropagation(),l.event=c,this.strength=.55+.45*(c.pressure||.5),Math.hypot(c.clientX-l.x,c.clientY-l.y)<2&&!l.moved))return;if(l.moved=!0,l.anchor&&["slap","pinch"].includes(l.mode)){this.pickRay(c);let u=this.ray.ray.intersectPlane(l.plane,Ft());if(u){let d=this.gripDirection(l,u.sub(l.start));l.mode==="pinch"&&this.contact&&(this.contact.tangent.value.copy(l.tangent),this.contact.drag.value.copy(d).multiplyScalar(.42).clampLength(0,l.tissue.lift*1.25*l.support))}}if(l.wrist){let u=l.wrist,d=200/Math.max(1,n.clientHeight),g=u.start[0]+(l.y-c.clientY)*d,x=u.start[1]+(c.clientX-l.x)*d,m=Math.max(1,Math.hypot(g/(g<0?54:60),x/(x<0?40:17))),p=[g/m,x/m],_=this.wrists[u.side],w=u.side==="Left"?1:-1,b=y=>{let E=this.wrists[u.side]=_.map((v,M)=>pe.lerp(v,p[M],y));u.hand.quaternion.copy(u.rest).multiply(new ct().setFromAxisAngle(u.across,w*pe.degToRad(E[0]))).multiply(new ct().setFromAxisAngle(u.normal,pe.degToRad(E[1])))},A=this.limbs[u.side+"Arm"];this.seat?Oo(b,()=>ms(A.chairSupports,[A]),5):b(1),this.poseRevision=(this.poseRevision||0)+1;return}if(l.mode!=="pose")return;this.pickRay(c);let h=this.ray.ray.intersectPlane(l.plane,Ft());if(!h)return;let f=h.sub(l.start);if(l.limb)hp(l.limb,l.tip.clone().add(f),l.upperOnly);else{let u=t.getWorldDirection(Ft()).cross(f).negate().normalize();u.applyQuaternion(l.joint.parent.getWorldQuaternion(new ct).invert());let d=l.base.clone().premultiply(new ct().setFromAxisAngle(u,f.length()*2.2)),g=this.rest[this.bones.indexOf(l.joint)],x=g.clone().invert().multiply(d),m=new zn().setFromQuaternion(x,"YXZ"),p=l.joint===this.named.Neck?[.63,1.05,.48]:this.seat?[.3,.23,.19]:[.32,.29,.24],_=Math.max(1,Math.hypot(m.x/p[0],m.y/p[1],m.z/p[2]));m.set(m.x/_,m.y/_,m.z/_,"YXZ");let w=g.clone().multiply(new ct().setFromEuler(m)).multiply(g.clone().invert()),b=l.spine.map(({bone:y,rest:E,basis:v,fraction:M})=>{let P=new ct().slerp(w,M);return{bone:y,from:y.quaternion.clone(),to:E.clone().multiply(v.clone().invert()).multiply(P).multiply(v)}}),A=y=>b.forEach(({bone:E,from:v,to:M})=>E.quaternion.slerpQuaternions(v,M,y));if(this.seat){let y=Math.max(1,Math.ceil(Math.max(...b.map(({from:E,to:v})=>E.angleTo(v)))/.06));Oo(A,this.seat.measureUpperBody,y)}else A(1)}this.poseRevision=(this.poseRevision||0)+1});let a=c=>{if(this.pointers.delete(c.pointerId),this.grab?.id===c.pointerId){let l=this.grab;if(c.type==="pointerup"&&l.anchor){let h=Math.max(.035,(performance.now()-l.started)/1e3),f=Math.hypot(c.clientX-l.x,c.clientY-l.y)/Math.max(n.clientHeight,1),u=l.mode==="slap"?Pu(.46+.34*l.force+.62*f/h,.46,1.4):Pu(.44+.4*l.force+h*.35,.44,1.36);this.pickRay(c);let d=this.ray.ray.intersectPlane(l.plane,Ft()),g=d?this.gripDirection(l,d.sub(l.start)).length():0,x=this.touch.release(l.anchor,l.mode,u*(l.covered?.78:1),l.region,l.covered,{...l.skinContact,travel:g});this.tissue.release(l.skinPoint,l.mode,u,l.tissue,l.skinContact.normal,l.tangent,l.covered,l.support*(l.covered?.78:1)),this.reaction={...x,carry:this.faceSquint||0,start:performance.now()},this.voiceEnabled!==!1&&this.voice.play(x)}this.release(),c.stopImmediatePropagation()}};for(let c of["pointerup","pointercancel","lostpointercapture"])o(c,a)}pickRay(e){let t=this.canvas.getBoundingClientRect();this.ray.setFromCamera(new ve(2*(e.clientX-t.left)/t.width-1,1-2*(e.clientY-t.top)/t.height),this.camera)}gripDirection(e,t){let{normal:n}=e.skinContact,s=t.applyMatrix3(e.toSkin);return s.addScaledVector(n,-s.dot(n)),s.lengthSq()>1e-8?e.tangent.copy(s).normalize():e.tangent.lengthSq()||(e.tangent.set(0,1,0).cross(n).normalize(),e.tangent.lengthSq()||e.tangent.set(1,0,0)),s}release(){this.awake=!0,this.grab=null,this.controls.enabled=!0}dispose(){this.release(),this.events.abort(),this.voice.dispose(),this.touch.dispose()}suspend(){this.release(),this.ready=!1}refit(e){let t=this.rest;e||(this.clearTouch(),this.wrists={Left:[0,0],Right:[0,0]});let n=this.limbs;this.limbs={};let s=Xo(this.named.Hips);this.touchLandmarks={height:this.avatar.metrics().height,headZ:Xo(this.named.Head).z,hipY:s.y,hipZ:s.z,neckY:Xo(this.named.Neck).y,chestZ:Xo(this.named.Spine2).z};let r=sp(this.avatar);for(let[o,a]of[["Left",1],["Right",-1]])for(let c of[!0,!1]){let l=o+(c?"Arm":"Leg"),h=(c?["Arm","ForeArm","Hand"]:["UpLeg","Leg","Foot"]).map(u=>this.named[o+u]),f=lp(...h,c?this.named[o+"Shoulder"]:null,a);this.limbs[l]=f,f.obstacles=r,Hn(f,f.angles),f.restAngles=f.angles.slice(),e&&n&&(f.angles=n[l].angles.slice())}for(let o of Object.values(this.limbs))o.peers=Object.values(this.limbs).filter(a=>a!==o);this.tissueAt=Vp(this.avatar,this.touchLandmarks,this.limbs),this.tissue.clear(),this.gaitLimbs=Object.values(this.limbs).map(o=>({limb:o,bones:[o.upper,o.lower,...o.shoulder?[o.shoulder]:[]].map(a=>({b:a,q:new ct}))})),this.rest=this.bones.map(o=>o.quaternion.clone()),e&&t&&this.pose&&this.bones.forEach((o,a)=>o.quaternion.multiply(this.pose[a])),this.avatar.group.updateMatrixWorld(!0),Wo(this.pelvicPose.value,this.limbs),this.bones.forEach((o,a)=>{o.getWorldPosition(this.previous[a]),this.motion[a].set(0,0,0),this.velocity[a].set(0,0,0)}),this.activeSurfaces=[];for(let o of this.avatar.group.children){o.boundingSphere=new fn(new F(0,1,0),3);let a=o.name.startsWith("clothes-")&&o.name!=="clothes-shoes01";!a&&o.name!=="body"||(this.surfaces.has(o)||this.surfaces.set(o,Nb(o,a,this.motion,this.breath,this.touch,this.tissue,this.lipColor,this.lipOpacity,this.pelvicPose)),this.activeSurfaces.push(this.surfaces.get(o)))}this.ready=!0,this.awake=!0}previewWalk(e){for(let t of this.gaitLimbs){let{limb:n,bones:s}=t,r=n.arm;for(let{b:l,q:h}of s)h.copy(l.quaternion);t.angles=n.angles;let o=e+(n.side<0?Math.PI:0),a=Math.sin(o),c=Math.max(0,Math.cos(o));Hn(n,r?[-19*a,12,0,18-8*a]:[5+22*a,2,0,4+42*c*c])}this.avatar.group.updateMatrixWorld(!0),Wo(this.pelvicPose.value,this.limbs)}endWalkPreview(){for(let{limb:e,bones:t,angles:n}of this.gaitLimbs){e.angles=n;for(let{b:s,q:r}of t)s.quaternion.copy(r)}this.avatar.group.updateMatrixWorld(!0),Wo(this.pelvicPose.value,this.limbs)}previewSeat(e){if(!this.seat||this.grab)return!1;let t=this.named.Spine1,n=t.parent.getWorldQuaternion(new ct).invert(),s=Ft().set(1,0,0).applyQuaternion(n),r=Ft().set(0,0,1).applyQuaternion(n),o=t.quaternion.clone(),a=this.seat.measureUpperBody(),c=this.reaction?(performance.now()-this.reaction.start)/1e3:1/0,l=this.reaction?.mode==="slap"&&c<.55?this.reaction.intensity*Math.sin(Math.PI*Math.min(c/.55,1))*Math.exp(-c*3):0;return t.quaternion.premultiply(new ct().setFromAxisAngle(s,.008+.007*Math.sin(e*1.35)+.055*l)).premultiply(new ct().setFromAxisAngle(r,.009*Math.sin(e*.75)+.035*l*(this.reaction?.side??0))),ac(this.seat.measureUpperBody(),a)?(this.seatPreview={spine:t,original:o},!0):(t.quaternion.copy(o),this.avatar.group.updateMatrixWorld(!0),!1)}endSeatPreview(){let{spine:e,original:t}=this.seatPreview;e.quaternion.copy(t),this.seatPreview=null,this.avatar.group.updateMatrixWorld(!0)}capturePose(){this.rest&&(this.pose=this.bones.map((e,t)=>this.rest[t].clone().invert().multiply(e.quaternion)))}clearTouch(){this.touch.clear(),this.tissue.clear(),this.reaction=null,this.voice.pause();for(let e of this.activeSurfaces??[])e.pressure.value=e.pinch.value=0}reset(){this.poseRevision=(this.poseRevision||0)+1,this.release(),this.contact=null,this.clearTouch(),this.pose=null,this.wrists={Left:[0,0],Right:[0,0]};for(let e of Object.values(this.limbs??{}))e.angles=e.restAngles.slice();this.rest&&this.bones.forEach((e,t)=>e.quaternion.copy(this.rest[t])),this.awake=!0}tick(e,t=e){if(!this.ready)return!1;let n=this.touch.tick(t),s=this.tissue.tick(e);if(!this.grab&&!this.awake)return n||s;this.avatar.group.updateMatrixWorld(!0),Wo(this.pelvicPose.value,this.limbs),e=Pu(e,.001,.033);let r=!1,o=Ft();this.bones.forEach((a,c)=>{o.setFromMatrixPosition(a.matrixWorld);let l=this.motion[c],h=this.velocity[c];l.addScaledVector(this.previous[c].sub(o),.55).clampLength(0,.032),this.previous[c].copy(o),h.addScaledVector(l,-175*e).multiplyScalar(Math.exp(-13*e)),l.addScaledVector(h,e),l.lengthSq()+h.lengthSq()*.01>1e-9?r=!0:(l.set(0,0,0),h.set(0,0,0))});for(let a of this.activeSurfaces){let c=this.contact===a&&this.grab,l=c&&!["pinch","slap"].includes(c.mode)?this.strength*(c.support??1):0,h=c?.mode==="pinch"&&c.anchor?this.strength:0;for(let[f,u,d]of[[a.pressure,l,l?29:17],[a.pinch,h,h?23:20]])f.value+=(u-f.value)*(1-Math.exp(-t*d)),Math.abs(u-f.value)<.001?f.value=u:r=!0}return this.awake=r||!!this.grab,!0}};var Iu={sundress:{name:"Marigold sundress",color:"#cd863b",hem:.37,flare:.055,pleat:.005},cocktail:{name:"Garnet cocktail dress",color:"#802d49",hem:.44,flare:.015,pleat:0},gown:{name:"Midnight gown",color:"#32496c",hem:.12,flare:.11,pleat:.009}},Hp=28;function Wp(i,e){let{mesh:t,indices:n}=i.bodySurface,{position:s,skinIndex:r,skinWeight:o}=t.geometry.attributes,a=i.metrics().height,c=64,l=24,h=l+Hp,f=[],u=[],d=[],g=[],x=[],m=Array.from({length:s.count},(v,M)=>!/Arm|Hand|Shoulder/.test(i.bones[r.getX(M)].name)),p=[];for(let v=0;v<n.length;v+=3){let M=[n[v],n[v+1],n[v+2]];M.every(P=>m[P])&&p.push(M)}let _=Array.from({length:c},(v,M)=>2*Math.PI*M/c),w=_.map(Math.cos),b=_.map(Math.sin);for(let v=0;v<=h;v++){let M=v<l?pe.lerp(e.hem,.62,v/l):pe.lerp(.62,.765,(v-l)/(h-l)),P=(M-e.hem)/(.765-e.hem),C=a*M,S=a*.535,R=Math.max(S,C),I=[];for(let O of p)for(let B=0;B<3;B++){let V=O[B],X=O[(B+1)%3],te=s.getY(V),H=s.getY(X);if(te>R==H>R)continue;let ee=(R-te)/(H-te);I.push([pe.lerp(s.getX(V),s.getX(X),ee),pe.lerp(s.getZ(V),s.getZ(X),ee),ee<.5?V:X])}let D=(Math.max(...I.map(O=>O[1]))+Math.min(...I.map(O=>O[1])))/2,L=_.map((O,B)=>Math.max(...I.map(([V,X])=>V*w[B]+(X-D)*b[B]))),k=Math.max(0,(S-C)/(S-a*e.hem));for(let O=0;O<=c;O++){let B=O%c,V=_[B],X=1/0;for(let z=0;z<c;z++){let Z=w[z]*w[B]+b[z]*b[B];Z>.001&&(X=Math.min(X,L[z]/Z))}X+=.012+k*(e.flare+e.pleat*Math.cos(12*V));let te=X*w[B],H=D+X*b[B];f.push(te,C-.012*Math.pow(P,12)*Math.max(0,Math.sin(V))**6,H),u.push(O/c,P);let ee=0,se=1/0;for(let[z,Z,$]of I){let J=(z-te)**2+(Z-H)**2;J<se&&(se=J,ee=$)}for(let z=0;z<4;z++)g.push(r.getComponent(ee,z)),x.push(o.getComponent(ee,z));if(v&&O){let z=v*(c+1)+O,Z=z-c-2;d.push(Z,z-1,z,Z,z,Z+1)}}}let A=3*(c+1);for(let v=0;v<8;v++)for(let M=h-1;M>0;M--)for(let P=1;P<c/2;P++){let C=M*A+3*P+2,S=f[C+A-1]-f[C-1],R=f[C+A],I=f[C-A];f[C]=Math.max(f[C],R-.85*S,.5*f[C]+.25*(R+I))}let y=new yt;y.setAttribute("position",new Je(f,3)),y.setAttribute("uv",new Je(u,2)),y.setAttribute("skinIndex",new Qn(g,4)),y.setAttribute("skinWeight",new Je(x,4)),y.setIndex(d),y.userData.normalSeams=Uint32Array.from({length:2*(h+1)},(v,M)=>Math.floor(M/2)*(c+1)+(M%2===0?c:0));let E=new dn(y,new Xt({color:e.color,roughness:.76,side:Dt}));return E.name="clothes-dress",E.frustumCulled=!1,E.castShadow=E.receiveShadow=!0,E.bind(t.skeleton,t.bindMatrix),i.updateGarmentNormals(E),E}function Xp(i,e){let{position:t}=i.geometry.attributes,n=t.array,s=i.geometry.userData.normalSeams.length/2,r=t.count/s,o=r-1,a=n.slice(),c=new Float32Array(3);for(let l=0;l<12;l++){a.set(n);for(let h=s-Hp;h<s;h++){for(let u=0;u<o;u++){let d=3*(h*r+u),g=u?d-3:d+3*(o-1),x=u===o-1?d-3*(o-1):d+3;for(let p=d;p<d+3;p++){let _=(a[g+p-d]+a[x+p-d])*.5,w=h===s-1?a[p]:(a[p-3*r]+a[p+3*r])*.5;n[p]=.2*a[p]+.4*(_+w)}let m=e.sample(n[d],n[d+1],n[d+2],c);if(m<.016){let p=Math.hypot(...c);if(p<.01)n.set(a.subarray(d,d+3),d);else for(let _=0;_<3;_++)n[d+_]+=(.016-m)*c[_]/p}}let f=3*h*r;n.copyWithin(f+3*o,f,f+3)}}}var qp={traditional:"Traditional sarees",modern:"Modern sarees",black:"Black sarees",lehenga:"Lehengas",kurti:"Kurtis & sets",dress:"One-piece dresses",original:"Original outfits"},Lu={banarasi:{name:"Ruby Banarasi saree",group:"traditional",cut:"saree",fabric:"#a31f40",accent:"#edb96b",blouse:"#63152d",weave:"brocade",hem:.035,flare:.045,fold:.018,drape:.58,tailoring:{neck:"sweetheart",back:"round",sleeve:.63,closure:"front",weave:"brocade"}},kanjivaram:{name:"Emerald Kanjivaram saree",group:"traditional",cut:"saree",fabric:"#146b56",accent:"#eac779",blouse:"#8e2548",weave:"checks",hem:.037,flare:.057,fold:.016,drape:.62,tailoring:{neck:"round",back:"u",sleeve:.94,closure:"front",dori:!0,weave:"brocade"}},kasavu:{name:"Ivory Kerala kasavu saree",group:"traditional",cut:"saree",fabric:"#f1e4ca",accent:"#b3863d",blouse:"#7e2d34",weave:"plain",hem:.045,flare:.041,fold:.017,drape:.53,tailoring:{neck:"boat",back:"boat",sleeve:.84,closure:"back",weave:"plain"}},bandhani:{name:"Magenta Bandhani saree",group:"traditional",cut:"saree",fabric:"#a92f69",accent:"#ffe1a6",blouse:"#652358",weave:"bandhani",hem:.046,flare:.059,fold:.021,drape:.57,tailoring:{neck:"square",back:"u",sleeve:.38,closure:"front",dori:!0,weave:"bandhani"}},organza:{name:"Blush floral organza saree",group:"modern",cut:"saree",fabric:"#e1a5ad",accent:"#a04568",blouse:"#9e5369",weave:"floral",hem:.044,flare:.062,fold:.016,drape:.41,tailoring:{neck:"square",back:"square",sleeve:.58,puff:.024,closure:"back",weave:"floral"}},satin:{name:"Ink satin pre-draped saree",group:"modern",cut:"saree",fabric:"#26365c",accent:"#8fa4d1",blouse:"#243050",weave:"plain",hem:.063,flare:.028,fold:.008,drape:.3,asymmetry:.04,roughness:.34,tailoring:{neck:"v",back:"v",sleeve:0,closure:"back",weave:"plain"}},ruffle:{name:"Lilac ruffle saree",group:"modern",cut:"saree",fabric:"#a892cd",accent:"#ebd9fb",blouse:"#644885",weave:"plain",hem:.063,flare:.095,fold:.025,drape:.39,ruffle:!0,tailoring:{neck:"round",back:"u",sleeve:.4,puff:.021,closure:"front",dori:!0,weave:"plain"}},bridal:{name:"Maroon bridal lehenga",group:"lehenga",cut:"lehenga",fabric:"#7c2338",accent:"#f1b962",blouse:"#751d34",weave:"brocade",hem:.037,flare:.23,fold:.031,drape:.45},mirrorwork:{name:"Peacock mirror-work lehenga",group:"lehenga",cut:"lehenga",fabric:"#176d7e",accent:"#d3e9d8",blouse:"#144758",weave:"mirrors",hem:.071,flare:.166,fold:.026,drape:.34},floralLehenga:{name:"Peach floral lehenga",group:"lehenga",cut:"lehenga",fabric:"#e79d79",accent:"#a3415a",blouse:"#bd6170",weave:"floral",hem:.055,flare:.194,fold:.02},straightKurti:{name:"Indigo straight-cut kurti",group:"kurti",cut:"kurti",fabric:"#304d80",accent:"#f1ddc2",blouse:"#e7d9bd",weave:"checks",hem:.34,flare:.015,fold:.003,sleeve:.69,sideSlits:!0},anarkali:{name:"Wine Anarkali set",group:"kurti",cut:"kurti",fabric:"#8b345f",accent:"#edb77e",blouse:"#5c2548",weave:"brocade",hem:.17,flare:.14,fold:.019,sleeve:.88},chikankari:{name:"Mint chikankari kurti set",group:"kurti",cut:"kurti",fabric:"#9abeaa",accent:"#fbf6e7",blouse:"#ece6d9",weave:"floral",hem:.27,flare:.044,fold:.008,sleeve:.82,sideSlits:!0},sharara:{name:"Mustard kurti and sharara",group:"kurti",cut:"kurti",fabric:"#bb8229",accent:"#ffe0a4",blouse:"#a76b25",weave:"mirrors",hem:.395,flare:.042,fold:.01,sleeve:.43,trouserFlare:.057},wrapMidi:{name:"Terracotta wrap midi",group:"dress",cut:"wrap",fabric:"#b75946",accent:"#f5b38f",weave:"plain",hem:.25,flare:.062,fold:.013,asymmetry:.052,sleeve:.41},floralMaxi:{name:"Garden floral maxi",group:"dress",cut:"scoop",fabric:"#304d3f",accent:"#e7b0a5",weave:"floral",hem:.068,flare:.125,fold:.017,straps:.13},slipMidi:{name:"Champagne satin slip dress",group:"dress",cut:"scoop",fabric:"#c99a76",accent:"#f0ca9f",weave:"plain",hem:.24,flare:.036,fold:.004,straps:.055,roughness:.35},swingMini:{name:"Lilac fit-and-flare mini",group:"dress",cut:"scoop",fabric:"#8967ac",accent:"#dcc2e7",weave:"plain",hem:.447,flare:.101,fold:.019,straps:.24},eveningOneShoulder:{name:"Cobalt one-shoulder gown",group:"dress",cut:"oneShoulder",fabric:"#284ba0",accent:"#8babea",weave:"plain",hem:.043,flare:.108,fold:.012,straps:.29,asymmetry:.046,roughness:.47},blackGold:{name:"Black gold-border silk saree",group:"black",cut:"saree",fabric:"#171922",accent:"#d9ad5d",blouse:"#31202a",weave:"brocade",hem:.042,flare:.052,fold:.019,drape:.51,tailoring:{neck:"boat",back:"square",sleeve:.92,closure:"back",weave:"brocade"}},blackSequin:{name:"Black sequin saree",group:"black",cut:"saree",fabric:"#191826",accent:"#b2a4bd",blouse:"#252034",weave:"mirrors",hem:.052,flare:.036,fold:.012,drape:.35,roughness:.45,tailoring:{neck:"sweetheart",back:"u",sleeve:0,closure:"front",dori:!0,weave:"mirrors"}},blackFloral:{name:"Black floral organza saree",group:"black",cut:"saree",fabric:"#1e1d27",accent:"#d88d99",blouse:"#392337",weave:"floral",hem:.046,flare:.073,fold:.016,drape:.46,tailoring:{neck:"v",back:"v",sleeve:.52,puff:.026,closure:"back",weave:"floral"}}};var ai=256,Du=["main","top","drape","trousers"],Yp=[...Du,"sleeve","cord","tassel"];function Zp(i,e,t,n){let s=n?Yp:Du,r=n?ai*2:ai;return[(1.5+(r-3)*e)/r,(s.indexOf(i)+(1.5+(ai-3)*t)/ai)/s.length]}function jp(i){let e=i.tailoring?Yp:Du,t=i.tailoring?ai*2:ai,n=new Uint8Array(t*ai*e.length*4),s=new He(i.fabric),r=new He(i.accent),o=new He(i.blouse??i.fabric),a=new He,c=o.clone().lerp(r,.58);e.forEach((h,f)=>{let u=h==="top"||h==="sleeve",d=u||h==="trousers"?o:s,g=u&&i.tailoring?i.tailoring.weave:i.weave;for(let x=0;x<ai;x++)for(let m=0;m<t;m++){let p=(m+.5)/t,_=(x+.5)/ai,w=h==="drape"?Math.min(p,1-p,_,1-_):Math.min(_,1-_),b=h==="drape"||h==="main"&&(i.cut==="saree"||i.cut==="lehenga"||i.cut==="kurti"&&_<.5),A=b&&(w<.013||w>.026&&w<.058),y=b&&w>.066&&w<.087&&(m+x)%6<3,E=h==="drape"?4:12,v=h==="drape"?12:9,M=Math.floor(_*v)%2*.5,P=(p*E+M)%1-.5,C=_*v%1-.5,S=Math.hypot(P,C),R=Math.atan2(C,P),I=0;switch(g){case"brocade":I=S<.13+.1*Math.cos(R*4)?.84:0;break;case"checks":I=Math.abs(P)<.08||Math.abs(C)<.065?.36:0;break;case"bandhani":I=Math.abs(S-.17)<.065?.88:0;break;case"floral":I=S<.17+.1*Math.cos(R*5)?.7:0;break;case"mirrors":I=Math.abs(P)+Math.abs(C)<.22?.85:0;break}let D=A?.94:y?.65:I*(h==="trousers"?0:u&&i.tailoring?.55:1),L=.96+.045*((m+x)%2)+.018*Math.sin(m*1.7+x*.6);if(a.copy(d).lerp(r,D).multiplyScalar(L),u&&i.tailoring){let O=h==="sleeve"?1-_:Math.min(_,1-_),B=h==="sleeve"&&i.tailoring.sleeve>0;(O<.016||B&&O>.049&&O<.061)&&a.lerp(r,.75),B&&O>.017&&O<.049&&a.lerp(r,.3+I*.4),O>.02&&O<.029&&m%7<4&&a.lerp(c,.67),h==="top"&&Ob(a,r,c,p,_,i.tailoring.closure)}h==="cord"&&a.copy(c).multiplyScalar(.78+.22*Math.cos(Math.PI*2*(4*p-12*_))),h==="tassel"&&a.copy(_<.3?r:c).multiplyScalar(.78+.21*Math.cos(Math.PI*2*(_<.3?8*_:17*p))),a.convertLinearToSRGB();let k=4*((f*ai+x)*t+m);n[k]=Math.min(255,a.r*255),n[k+1]=Math.min(255,a.g*255),n[k+2]=Math.min(255,a.b*255),n[k+3]=255}});let l=new yn(n,t,ai*e.length);return l.colorSpace=en,l.magFilter=Ct,l.minFilter=Dn,l.generateMipmaps=!0,l.needsUpdate=!0,l}function Ob(i,e,t,n,s,r){let o=n<.5,a=o?.25:.75,c=Math.abs(n-a),l=Math.abs(c-(.083-.024*Math.sin(Math.PI*s)+.037*s**3));if(l<.0028&&i.multiplyScalar(.76),l>.0028&&l<.005&&Math.floor(s*70)%3!==0&&i.lerp(t,.25),o!==(r==="front")||c>.016)return;let h=(n-a)*510;if(h>-6&&h<6&&i.multiplyScalar(.76+.2*(h+6)/12),h<-5&&Math.floor(s*70)%3!==0&&i.lerp(t,.52),s<.11||s>.9)return;let f=((s-.12)*5%1-.5)*45,u=Math.abs(Math.hypot((h+2)*.85,f)-2.3)<.72;(h>=-.3&&h<=4.5&&Math.abs(f-Math.max(0,h-2.5)*.86)<.65||u)&&i.lerp(e,f>=0?.55:.92)}var Mc=Math.PI*2,{clamp:Bb,lerp:zb,smoothstep:xs}=pe;function $p({grid:i,ring:e,avatar:t,names:n,height:s,points:r,triangles:o,normal:a,vertex:c,faces:l},h){let f=["Left","Right"].map(E=>{let v=t.bones[n.indexOf(E+"Arm")].getWorldPosition(new F),M=t.bones[n.indexOf(E+"ForeArm")].getWorldPosition(new F),P=M.clone().sub(v).normalize(),C=new F(0,0,1).addScaledVector(P,-P.z).normalize(),S=new F().crossVectors(P,C),R=h.sleeve?v.distanceTo(M)*h.sleeve:-.002;return{shoulder:v,axis:P,depth:C,across:S,reach:R}}),u=(f[0].shoulder.x-f[1].shoulder.x)*.5,d=(f[0].shoulder.z+f[1].shoulder.z)*.5,g=s*.652,x=h.closure==="front"?.25:.75,m=E=>{let v=f[E.x>=0?0:1],M=E.clone().sub(v.shoulder),P=M.dot(v.axis),C=E.x/u,S=(E.z-d)/.092,R=S>=0?h.neck:h.back,I=Vb(R,Math.abs(C))*s,D=(Math.atan2(S,C)/Mc+1)%1,L=(Math.atan2(M.dot(v.depth),M.dot(v.across))/Mc+1)%1,k=xs(P,-.014,v.reach),O=Math.abs(v.shoulder.x)*(h.sleeve?1.03:.92);return{sleeveU:L,sleeveV:k,elbowDistance:P,around:D,v:Bb((E.y-g)/(I-g),0,1),cuts:[E.y-g,I-E.y,Math.max(v.reach-P,O-Math.abs(E.x))]}},p=r.map((E,v)=>({point:E,nearest:v,info:m(E),n:new F().fromBufferAttribute(a,v)})),_=new Map;function w(E,v,M){let{point:P,n:C,info:S,nearest:R}=E,I=v?S.sleeveU:S.around,D=v?S.sleeveV:S.v,k=(E.key??String(R))+"/"+v+"/"+M;if(_.has(k))return _.get(k);let O=(h.puff??0)*Math.sin(Math.PI*S.sleeveV)*xs(S.elbowDistance,-.018,.025)*(1+.12*Math.cos(12*Mc*S.sleeveU)),B=.0022*Math.exp(-(((S.around-x)/.014)**2)),V=P.clone().addScaledVector(C,.0085+O+B),X=c(V,R,v?"sleeve":"top",M?1:I,D);return _.set(k,X),X}for(let E of o){let v=Array.from(E,S=>p[S]);if(v.every(S=>S.point.y<g||S.point.y>s*.857||S.info.elbowDistance>.32))continue;for(let S=0;S<3&&v.length;S++){let R=[];for(let I=0;I<v.length;I++){let D=v[I],L=v[(I+1)%v.length],k=D.info.cuts[S],O=L.info.cuts[S];if(k>=0&&R.push(D),k>0&&O<0||k<0&&O>0){let B=k/(k-O),V=D.point.clone().lerp(L.point,B),X=[D.key??D.nearest,L.key??L.nearest].sort().join("-")+":"+S,te=B<.5?D.nearest:L.nearest,H=m(V);H.cuts[S]=0,S===0&&(H.v=0),S===1&&(H.v=1),S===2&&(H.sleeveV=1),R.push({point:V,n:D.n.clone().lerp(L.n,B).normalize(),info:H,nearest:te,key:X})}}v=R}if(v.length<3)continue;let M=!!h.sleeve&&v.reduce((S,R)=>S+R.info.elbowDistance,0)/v.length>.035&&v.reduce((S,R)=>S+Math.abs(R.point.x),0)/v.length>u,P=v.some(S=>(M?S.info.sleeveU:S.info.around)>.82),C=v.map(S=>w(S,M,P&&(M?S.info.sleeveU:S.info.around)<.18));for(let S=2;S<C.length;S++)l.push(C[0],C[S-1],C[S])}if(!h.dori)return;let b=.752,A=([E,v,M])=>{let[P,C]=e(1.5*Math.PI+E,b-v,.02+M);return{point:P,nearest:C}};function y(E,v,M,P=!1){let C=E.map(A),S=new gi(C.map(R=>R.point));i(M,16,8,(R,I)=>{let D=S.getPoint(I),L=S.getTangent(I),k=new F(0,0,-1),O=new F().crossVectors(L,k).normalize(),B=Mc*R,V=P?v*(.32+.68*I)*(1+.06*Math.cos(6*B)):v,X=C[Math.round(I*(C.length-1))].nearest;return D.addScaledVector(O,V*Math.cos(B)).addScaledVector(k,V*Math.sin(B)),[D,X]})}y([[-.86,0,-.008],[-.54,.011,0],[0,.017,.005],[.54,.011,0],[.86,0,-.008]],.0017,"cord");for(let E of[-1,1]){y([[0,.017,.007],[E*.22,.002,.008],[E*.28,.012,.01],[E*.18,.027,.011],[0,.017,.009]],.00145,"cord");let v=E<0?.088:.075;y([[0,.017,.01],[E*.09,.039,.009],[E*.16,v,.007]],.0015,"cord"),y([[E*.16,v,.007],[E*.17,v+.008,.006],[E*.18,v+.016,.006]],.0048,"tassel",!0)}}function Vb(i,e){let t,n;switch(i){case"boat":t=.799,n=xs(e,.28,.63);break;case"v":t=.721,n=Math.min(1,e/.58);break;case"u":t=.678,n=xs(e,.1,.64);break;case"square":t=.739,n=xs(e,.4,.59);break;case"sweetheart":t=.738,n=.27*xs(e,0,.27)+.73*xs(e,.35,.6);break;default:t=.755,n=xs(e,.08,.62);break}return zb(t,.855,n)}var kr=Math.PI*2,Jp=Array.from({length:32},(i,e)=>{let t=kr*e/32;return[Math.cos(t),Math.sin(t)]}),zi=pe.lerp,Gb=new Set(["saree","lehenga"]);function Qp(i,e){let{mesh:t,indices:n}=i.bodySurface,{position:s,normal:r,skinIndex:o,skinWeight:a}=t.geometry.attributes,c=i.metrics().height,l=i.bones.map(R=>R.name.split(":").at(-1)),h=Array.from({length:s.count},(R,I)=>new F().fromBufferAttribute(s,I)),f=h.map((R,I)=>l[o.getX(I)]),u=[];for(let R=0;R<n.length;R+=3)u.push(n.slice(R,R+3));let d=[],g=[],x=[],m=[],p=[];function _(R,I,D,L,k){let O=d.length/3;d.push(R.x,R.y,R.z),g.push(...Zp(D,L,k,e.tailoring));for(let B=0;B<4;B++)m.push(o.getComponent(I,B)),p.push(a.getComponent(I,B));return O}function w(R,I,D,L,k=0){let O=d.length/3;for(let B=0;B<=I;B++)for(let V=0;V<=D;V++){let X=V/D,te=B/I,[H,ee]=L(X,te);if(_(H,ee,R,X,zi(k,1-k,te)),B&&V){let se=O+B*(D+1)+V,z=se-D-2;x.push(z,se-1,se,z,se,z+1)}}}let b=R=>Kp(h,u,R,new F,new F(0,1,0),new F(1,0,0),new F(0,0,1)),A=b(R=>!/Arm|Hand|Shoulder/.test(f[R]));function y(R,I,D){let L=Math.min(.824,I),[k,O]=A(L*c,R,D);return k.y=I*c,[k,O]}let E=Gb.has(e.cut),v=e.cut==="kurti",M=e.cut==="saree"?.597:.575;if(w("main",32,48,(R,I)=>{let D=kr*R,L=Math.max(0,Math.sin(D)),k=Math.abs(Math.cos(D)),O=E?M:Uu(e.cut,D),B=e.hem+(e.asymmetry??0)*L*(.5+.5*Math.cos(D)),V=e.sideSlits?k**30*.069*(1-I)**3:0,X=zi(B,O,I)+V,te=Math.max(0,(.58-X)/(.58-e.hem)),H=Math.cos((e.cut==="saree"?16:12)*D),ee=e.fold*H*(e.cut==="saree"?.45+.55*L**8:1),se=e.ruffle?.016*Math.cos(16*D+24*I)*(1-I)**2:0,[z,Z]=y(D,Math.max(.53,X),.014+te*(e.flare*te**.25+ee+se));return z.y=X*c,[z,Z]}),e.tailoring?$p({avatar:i,names:l,grid:w,ring:y,height:c,points:h,triangles:u,normal:r,vertex:_,faces:x},e.tailoring):E&&w("top",8,40,(R,I)=>{let D=kr*R,L=.655+.011*Math.max(0,Math.sin(D));return y(D,zi(L,Uu("blouse",D),I),.013)}),E&&!e.tailoring||e.straps){let R=e.straps??.25;for(let I of e.cut==="oneShoulder"?[-1]:[-1,1])w("top",14,5,(D,L)=>{let k=(I>0?0:Math.PI)+(I>0?1:-1)*zi(1.02,-1.03,L),O=Uu(E?"blouse":e.cut,k),B=Math.sin(Math.PI*L),V=zi(O-.023,.828,B**.6);return y(k+(D-.5)*R*(1-.27*B),V,.021)})}if(e.drape){let R=e.cut==="saree"?[[.54,.585],[1.28,.637],[2,.739],[2.76,.82],[3.45,.82],[4.08,.655],[4.25,.405]]:[[.62,.573],[1.36,.628],[2.02,.733],[2.76,.82],[3.45,.82],[4.02,.678],[4.36,.479]],I=new yr(R.map(([D,L])=>new ve(D,L)));w("drape",30,14,(D,L)=>{let{x:k,y:O}=I.getPoint(L),B=I.getTangent(L).multiply(new ve(.14,c)).normalize(),V=e.drape*(.14+.05*L),X=(D-.5)*V,te=(.003+(e.ruffle?.012:.004)*(1-L))*Math.cos(kr*D*3),H=Math.min(.837,O+B.x*X/c),[ee,se]=y(k-B.y*X/.14,Math.max(.56,H),.035+te+Math.max(0,.6-H)*.39);return ee.y=H*c,[ee,se]})}if(e.sleeve)for(let R of["Left","Right"]){let I=i.bones[l.indexOf(R+"Arm")].getWorldPosition(new F),D=i.bones[l.indexOf(R+"ForeArm")].getWorldPosition(new F),L=new F().subVectors(D,I).normalize(),k=new F(0,0,1).addScaledVector(L,-L.z).normalize(),O=new F().crossVectors(L,k),B=Kp(h,u,V=>f[V].startsWith(R)&&/Arm|Shoulder/.test(f[V]),I,L,O,k);w(v?"main":"top",12,24,(V,X)=>B(zi(.004,I.distanceTo(D)*e.sleeve,X),kr*V,.013),.12)}if(v)for(let R of[-1,1]){let I=b(L=>R*h[L].x>0),D=e.trouserFlare?.086:.108;w("trousers",22,24,(L,k)=>I(zi(D,.476,k)*c,kr*L,.011+(e.trouserFlare??0)*(1-k)**1.8))}let P=new yt;P.setAttribute("position",new Je(d,3)),P.setAttribute("uv",new Je(g,2)),P.setAttribute("skinIndex",new Qn(m,4)),P.setAttribute("skinWeight",new Je(p,4)),P.setIndex(x),P.computeVertexNormals();let C=new Xt({map:jp(e),roughness:e.roughness??.69,side:Dt}),S=new dn(P,C);return S.name="clothes-wardrobe",S.frustumCulled=!1,S.castShadow=S.receiveShadow=!0,S.bind(t.skeleton,t.bindMatrix),S}function Uu(i,e){let t=Math.max(0,Math.sin(e)),n=Math.abs(Math.cos(e));switch(i){case"kurti":return .757+.065*n**2-.036*t**12;case"wrap":return .755+.063*n**2-.051*t**4;case"scoop":return .774-.042*t**4;case"oneShoulder":return .769-.037*Math.cos(e);default:return .774-.027*t**3}}function Kp(i,e,t,n,s,r,o){let a=i.map(f=>{let u=f.clone().sub(n);return[u.dot(r),u.dot(o),u.dot(s)]}),c=i.map((f,u)=>t(u)),l=new Map;for(let f of e)if(f.every(u=>c[u]))for(let u=0;u<3;u++){let d=Math.min(f[u],f[(u+1)%3]),g=Math.max(f[u],f[(u+1)%3]);l.set(d*i.length+g,[d,g])}let h=new Map;return(f,u,d)=>{let g=Math.round(f*400),x=h.get(g);if(!x){let C=g/400,S=[];for(let[D,L]of l.values()){let[k,O,B]=a[D],[V,X,te]=a[L];if(B>C==te>C)continue;let H=(C-B)/(te-B);S.push([zi(k,V,H),zi(O,X,H),H<.5?D:L])}let R=[0,1].map(D=>(Math.min(...S.map(L=>L[D]))+Math.max(...S.map(L=>L[D])))*.5),I=Jp.map(([D,L])=>Math.max(...S.map(([k,O])=>(k-R[0])*D+(O-R[1])*L)));x={contacts:S,center:R,hull:I},h.set(g,x)}let{contacts:m,center:p,hull:_}=x,w=Math.cos(u),b=Math.sin(u),A=1/0;Jp.forEach(([C,S],R)=>{let I=C*w+S*b;I>.001&&(A=Math.min(A,_[R]/I))});let y=p[0]+A*w,E=p[1]+A*b,v,M=1/0;for(let[C,S,R]of m){let I=(C-y)**2+(S-E)**2;I<M&&(M=I,v=R)}return[n.clone().addScaledVector(s,f).addScaledVector(r,y+d*w).addScaledVector(o,E+d*b),v]}}function em(i){let{mesh:e,indices:t}=i.bodySurface,n=i.bones.map(l=>/:Spine[12]?$/.test(l.name)),r=i.bones.find(l=>l.name.endsWith(":Spine2")).matrixWorld.elements,o;for(let l of i.group.children){if(l!==e&&!l.name.startsWith("clothes-"))continue;let{position:h,skinIndex:f,skinWeight:u}=l.geometry.attributes,d=l.geometry.getAttribute("breathField")??new ft(new Float32Array(h.count*3),3),g=d.array;for(let x=0;x<h.count;x++){let m=0;for(let p=0;p<4;p++)n[f.getComponent(x,p)]&&(m+=u.getComponent(x,p));g[3*x]=m*(h.getX(x)-r[12]),g[3*x+2]=m*(h.getZ(x)-r[14])}l.geometry.setAttribute("breathField",d),d.needsUpdate=!0,l===e&&(o=g)}let a=e.geometry.attributes.position,c=0;for(let l=0;l<t.length;l+=3){let h=t[l],f=t[l+1],u=t[l+2],d=a.getX(f)-a.getX(h),g=a.getY(f)-a.getY(h),x=a.getZ(f)-a.getZ(h),m=a.getX(u)-a.getX(h),p=a.getY(u)-a.getY(h),_=a.getZ(u)-a.getZ(h),w=o[3*h]+o[3*f]+o[3*u],b=o[3*h+2]+o[3*f+2]+o[3*u+2];c+=((g*_-x*p)*w+(d*p-g*m)*b)/6}if(!(c>0))throw new Error("Invalid thorax surface orientation or skin weights");return .001/c}function tm(i,e){let t=i.geometry,n=t.index.array,s=t.attributes.uv,r=new Map,o=40,a=(m,p)=>m+","+p;for(let m=0;m<n.length;m+=3){let p=[n[m],n[m+1],n[m+2]],_=p.map(b=>s.getX(b)*o),w=p.map(b=>s.getY(b)*o);for(let b=Math.floor(Math.min(..._));b<=Math.floor(Math.max(..._));b++)for(let A=Math.floor(Math.min(...w));A<=Math.floor(Math.max(...w));A++){let y=a(b,A);r.has(y)||r.set(y,[]),r.get(y).push(m)}}let c=e.clone(),l=c.attributes,h=new fi,f=new F,u=new F,d=new F,g=new F;for(let m=0;m<l.position.count;m++){f.set(l.uv.getX(m),l.uv.getY(m),0);let p=Math.floor(f.x*o),_=Math.floor(f.y*o),w=[];for(let P=0;P<=3&&!w.length;P++)for(let C=p-P;C<=p+P;C++)for(let S=_-P;S<=_+P;S++)w.push(...r.get(a(C,S))??[]);if(!w.length)throw new Error("Edited garment has incompatible fabric coordinates");let b=1/0,A,y;for(let P of w){let C=[n[P],n[P+1],n[P+2]];if([h.a,h.b,h.c].forEach((R,I)=>R.set(s.getX(C[I]),s.getY(C[I]),0)),h.getArea()<1e-12)continue;h.closestPointToPoint(f,u);let S=u.distanceToSquared(f);if(!(S>=b)&&(h.getBarycoord(u,d),b=S,A=C,y=d.toArray(),S<1e-14))break}if(!A)throw new Error("Edited garment has degenerate fabric coordinates");g.set(0,0,0);let E=new Map;A.forEach((P,C)=>{g.addScaledVector(u.fromBufferAttribute(t.attributes.position,P),y[C]);for(let S=0;S<4;S++){let R=t.attributes.skinIndex.getComponent(P,S);E.set(R,(E.get(R)??0)+y[C]*t.attributes.skinWeight.getComponent(P,S))}}),l.position.setXYZ(m,g.x,g.y,g.z);let v=[...E].sort((P,C)=>C[1]-P[1]).slice(0,4),M=v.reduce((P,[,C])=>P+C,0);for(let P=0;P<4;P++)l.skinIndex.setComponent(m,P,v[P]?.[0]??0),l.skinWeight.setComponent(m,P,(v[P]?.[1]??0)/M)}c.computeVertexNormals();let x=new dn(c,i.material);return x.name=i.name,x.bind(i.skeleton,i.bindMatrix),x.matrixWorld.copy(i.matrixWorld),x}function nm(i,e){return i.attributes.position.count===e.attributes.position.count&&i.index.count===e.index.count&&i.index.array.every((t,n)=>t===e.index.array[n])}var qo={denier:60,elasticity:.42,resistance:.72,stiffness:.36,damping:.32,friction:.55,density:180,wind:.8,direction:35,gravity:9.81},Fr=1/60,Sc=class{constructor(e,t,n){this.field=n;let s=new Map,r=[],o=[];for(let a=0;a<e.length;a+=3){let c=[0,1,2].map(l=>Math.round(e[a+l]*1e5)).join("/");s.has(c)||(s.set(c,r.length/3),r.push(e[a],e[a+1],e[a+2])),o.push(s.get(c))}this.sourceVertex=new Uint32Array(r.length/3),o.forEach((a,c)=>{this.sourceVertex[a]=c}),this.initial=Float32Array.from(r),this.pattern=Uint32Array.from(t,a=>o[a]),this.settings={...qo},this.handles=new Map,this.history=[],this.gradient=new Float32Array(3),this.reset()}reset(){this.handles.clear(),this.history.length=0,this.rest=this.initial.slice(),this.pos=this.rest.slice(),this.prev=this.rest.slice(),this.origin=Uint32Array.from({length:this.rest.length/3},(r,o)=>o),this.faces=this.pattern.slice(),this.time=0,this.damage=0,this.cooldown=0,this.rebuild();let e=this.pos.length/3,t=Int32Array.from({length:e},(r,o)=>o),n=r=>{for(;t[r]!==r;)t[r]=t[t[r]],r=t[r];return r};for(let r=0;r<this.structural;r++)t[n(this.a[r])]=n(this.b[r]);let s=new Float32Array(e).fill(-1/0);for(let r=0;r<e;r++){let o=n(r);s[o]=Math.max(s[o],this.rest[3*r+1])}this.panel=t.map((r,o)=>n(o)),this.free=Float32Array.from(t,(r,o)=>this.rest[3*o+1]>s[n(o)]-.022?0:1),this.initialFree=this.free.slice(),this.updateSupport(),this.tension=0}rebuild(){let e=new Map,t=new Set,n=[],s=[],r=[],o=[],a=(c,l)=>{n.push(c),s.push(l),r.push(Math.max(1e-4,Math.hypot(...[0,1,2].map(h=>this.rest[3*c+h]-this.rest[3*l+h]))))};for(let c=0;c<this.faces.length;c+=3)for(let l=0;l<3;l++){let h=this.faces[c+l],f=this.faces[c+(l+1)%3],u=this.faces[c+(l+2)%3];if(h===f)continue;let d=Math.min(h,f)*this.rest.length+Math.max(h,f);if(e.has(d)){t.delete(d);let g=e.get(d);g!==u&&o.push(g,u)}else e.set(d,u),t.add(d),a(h,f)}this.structural=n.length,this.neighbors=Array.from({length:this.origin.length},()=>[]);for(let c=0;c<this.structural;c++)this.neighbors[n[c]].push(s[c]),this.neighbors[s[c]].push(n[c]);if(this.corners=Array.from({length:this.origin.length},()=>[]),this.faces.forEach((c,l)=>this.corners[c].push(l)),this.lips=[],!this.damage)this.originalBoundary=t;else for(let c=0;c<this.structural;c++){let l=n[c],h=s[c],f=this.origin[l],u=this.origin[h];t.has(Math.min(l,h)*this.rest.length+Math.max(l,h))&&!this.originalBoundary.has(Math.min(f,u)*this.initial.length+Math.max(f,u))&&this.lips.push(l,h)}for(let c=0;c<o.length;c+=2)a(o[c],o[c+1]);this.a=Uint32Array.from(n),this.b=Uint32Array.from(s),this.length=Float32Array.from(r),this.heat=new Float32Array(this.rest.length/3),this.clearance=this.heat.map((c,l)=>Math.min(0,this.field.sample(this.rest[3*l],this.rest[3*l+1],this.rest[3*l+2],this.gradient)-.002)),this.fitted=this.heat.map((c,l)=>{let h=l*3,f=this.field.sample(this.rest[h],this.rest[h+1],this.rest[h+2],this.gradient);return Math.max(0,Math.min(1,1-f/.035))}),this.contact=new Float32Array(this.heat.length),this.revision=(this.revision||0)+1}updateSupport(){this.attached=new Uint8Array(this.origin.length);let e=[];for(let o=0;o<this.free.length;o++)this.free[o]||(this.attached[o]=1,e.push(o));for(;e.length;)for(let o of this.neighbors[e.pop()])this.attached[o]||(this.attached[o]=1,e.push(o));let t=.095,n=new Float32Array(this.origin.length).fill(t),s=o=>{n[o]>0&&(n[o]=0,e.push(o))};for(let o of this.lips)s(o);for(let o=0;o<this.initialFree.length;o++)!this.initialFree[o]&&this.free[o]&&s(o);let r=this.rest;for(let o=0;o<e.length;o++){let a=e[o],c=3*a;for(let l of this.neighbors[a]){let h=3*l,f=n[a]+Math.hypot(r[c]-r[h],r[c+1]-r[h+1],r[c+2]-r[h+2]);f<n[l]-1e-6&&(n[l]=f,e.push(l))}}if(this.support=n.map((o,a)=>{let c=Math.min(1,o/t);return this.attached[a]*c*c*(3-2*c)}),this.contactEdges=[],this.damage)for(let o=0;o<this.structural;o++){let a=this.a[o],c=this.b[o];if(!this.attached[a]||n[a]>=t&&n[c]>=t)continue;let l=3*a,h=3*c,f=this.field.sample((r[l]+r[h])*.5,(r[l+1]+r[h+1])*.5,(r[l+2]+r[h+2])*.5,this.gradient);f>0&&this.contactEdges.push({i:o,clearance:Math.min(.008,f)})}}remember(){this.history.push(this.snapshot()),this.history.length>8&&this.history.shift()}releaseAttachment(e,t){let{face:n,weights:s,target:r,start:o}=e;if(!o||Math.hypot(...r.map((d,g)=>d-o[g]))<.12*t)return!1;let a=this.faces[3*n+s.indexOf(Math.max(...s))],c=[a],l=new Set(c),h=[],f=this.rest,u=3*a;for(;c.length;){let d=c.pop();this.free[d]||h.push(d);for(let g of this.neighbors[d]){if(l.has(g))continue;l.add(g);let x=3*g;Math.hypot(f[x]-f[u],f[x+1]-f[u+1],f[x+2]-f[u+2])<=.12&&c.push(g)}}if(!h.length)return!1;this.remember();for(let d of h)this.free[d]=1;return this.damage++,this.updateSupport(),!0}snapshot(){return{pos:this.pos.slice(),prev:this.prev.slice(),rest:this.rest.slice(),free:this.free.slice(),faces:this.faces.slice(),origin:this.origin.slice(),attached:this.attached.slice(),damage:this.damage}}undo(){return this.history.length?(this.handles.clear(),Object.assign(this,this.history.pop()),this.rebuild(),this.updateSupport(),this.cooldown=.35,this.tension=0,!0):!1}split(e,t){let n=3*e,s=3*t,r=this.rest,o=[],a=r[s]-r[n],c=r[s+1]-r[n+1],l=r[s+2]-r[n+2],h=this.corners[e];for(let d of h){let g=d%3,x=d-g,m=3*this.faces[x+(g+1)%3],p=3*this.faces[x+(g+2)%3];(r[m]+r[p]-2*r[n])*a+(r[m+1]+r[p+1]-2*r[n+1])*c+(r[m+2]+r[p+2]-2*r[n+2])*l>0&&o.push(d)}if(!o.length||o.length===h.length)return!1;this.remember();let f=this.free.length,u=new Uint32Array(f+1);u.set(this.origin),u[f]=this.origin[e],this.origin=u;for(let d of["rest","pos","prev","free"]){let g=this[d],x=d==="free"?1:3,m=new Float32Array(g.length+x);m.set(g),m.set(g.subarray(e*x,(e+1)*x),g.length),this[d]=m}this.free[f]=1;for(let d of o)this.faces[d]=f;return this.damage++,this.rebuild(),this.updateSupport(),!0}step(){let e=this.settings,t=Fr,n=this.pos,s=this.prev,r=this.free.length;this.time+=t,this.cooldown-=t;let o=Math.exp(-t*(.7+8*e.damping)),a=e.direction*Math.PI/180,c=e.wind*e.wind*90/e.density,l=Math.cos(a)*c,h=Math.sin(a)*c,f=8e-4+e.denier*25e-6;for(let _=0;_<r;_++){if(!this.free[_]){for(let A=3*_;A<3*_+3;A++)n[A]+=(this.rest[A]-n[A])*.28,s[A]=n[A];continue}let w=_*3,b=.7+.3*Math.sin(this.time*2.3+5*n[w+1]+2*n[w]);for(let A=0;A<3;A++){let y=A===1?-e.gravity:A===0?l*b:h*b,E=n[w+A],v=this.support[_]*(this.rest[w+A]-E)*(100+220*e.resistance)*180/e.density;n[w+A]+=o*(E-s[w+A])+(y+v)*t*t,s[w+A]=E}}let u=.16+.81*e.resistance*(1-.65*e.elasticity),d=.002+.18*e.stiffness**2*(.6+e.denier/120),g=.36+.85*e.elasticity+.002*e.denier,x=this.cooldown<=0,m=[];this.heat.fill(0);let p=0;for(let _=0;_<3;_++){for(let w of this.handles.values()){let b=3*w.face,A=w.weights,y=3*this.faces[b],E=3*this.faces[b+1],v=3*this.faces[b+2],[M,P,C]=A,S=.74/(M*M+P*P+C*C);for(let R=0;R<3;R++){let I=(w.target[R]-M*n[y+R]-P*n[E+R]-C*n[v+R])*S;n[y+R]+=M*I,n[E+R]+=P*I,n[v+R]+=C*I}}for(let w=0;w<this.a.length;w++){let b=this.a[w],A=this.b[w],y=3*b,E=3*A,v=this.free[b],M=this.free[A],P=v+M;if(!P)continue;let C=n[E]-n[y],S=n[E+1]-n[y+1],R=n[E+2]-n[y+2],I=Math.sqrt(C*C+S*S+R*R);if(I<1e-7)continue;let D=w<this.structural;if(D&&_===0&&this.handles.size){let B=Math.max(0,(I-this.length[w])/(Math.max(.055,this.length[w])*g));p=Math.max(p,B),this.heat[b]=Math.max(this.heat[b],B),this.heat[A]=Math.max(this.heat[A],B),x&&B>1&&m.push({edge:w,load:B})}let L=(1-this.length[w]/I)*(D?u:d)/P,k=v*L,O=M*L;n[y]+=C*k,n[y+1]+=S*k,n[y+2]+=R*k,n[E]-=C*O,n[E+1]-=S*O,n[E+2]-=R*O}for(let w=0;w<r;w++){if(!this.free[w])continue;let b=w*3,A=this.gradient,y=this.field.sample(n[b],n[b+1],n[b+2],A);this.contact[w]=Math.max(0,1-Math.abs(y)/.045);let E=this.attached[w]?Math.min(.012,.9*(this.field.pitch??0)):0,v=f+Math.max(-.003,this.clearance[w])+E*(1-this.support[w]);if(y<v){let P=A[0]*A[0]+A[1]*A[1]+A[2]*A[2],C=Math.min(.012,(v-y)/Math.max(.25,P));for(let S=0;S<3;S++)n[b+S]+=A[S]*C,s[b+S]+=(n[b+S]-s[b+S])*e.friction*.24}if(this.support[w]&&!this.handles.size){let P=this.fitted[w]*.22*this.support[w];for(let C=b;C<b+3;C++)n[C]+=(this.rest[C]-n[C])*P}let M=this.seat;M&&n[b]>M.left&&n[b]<M.right&&n[b+2]>M.back&&n[b+2]<M.front&&n[b+1]<M.y+f&&s[b+1]>=M.y-.012&&(n[b+1]=s[b+1]=M.y+f),n[b+1]<f&&(n[b+1]=f,s[b+1]=f)}for(let{i:w,clearance:b}of this.contactEdges){let A=this.a[w],y=this.b[w],E=3*A,v=3*y,M=this.gradient,P=this.free[A]+this.free[y];if(!P)continue;let C=this.field.sample((n[E]+n[v])*.5,(n[E+1]+n[v+1])*.5,(n[E+2]+n[v+2])*.5,M),S=f+b-C;if(S<=0)continue;let R=2*Math.min(.009,S)/P/Math.max(.5,Math.hypot(M[0],M[1],M[2]));for(let I=0;I<3;I++){let D=M[I]*R;this.free[A]&&(n[E+I]+=D,s[E+I]+=D),this.free[y]&&(n[v+I]+=D,s[v+I]+=D)}}}for(let _=0;_<this.structural;_++){let w=this.a[_],b=this.b[_],A=3*w,y=3*b,E=Math.hypot(n[y]-n[A],n[y+1]-n[A+1],n[y+2]-n[A+2]),v=Math.max(0,(E-this.length[_])/(Math.max(.055,this.length[_])*g));this.heat[w]=Math.max(this.heat[w],v),this.heat[b]=Math.max(this.heat[b],v),p=Math.max(p,v),x&&v>1&&m.push({edge:_,load:v})}if(this.tension=p,x){for(let _ of this.handles.values())if(this.releaseAttachment(_,g))return this.cooldown=.16,!0;m.sort((_,w)=>w.load-_.load);for(let{edge:_}of m){let w=this.a[_],b=this.b[_];if(this.free[w]&&this.split(w,b)||this.free[b]&&this.split(b,w))return this.cooldown=.16,!0}}return!1}};function ku(i){let e=new Float32Array(3*i.geometry.attributes.position.count),t=new F;for(let n=0;n<e.length;n+=3)i.getVertexPosition(n/3,t).applyMatrix4(i.matrixWorld).toArray(e,n);return e}var Ac=class{constructor(e,t,n){e.group.updateMatrixWorld(!0);let s=e.bodySurface;this.body=s.mesh,this.original=e.group.children.find(c=>c.name.startsWith("clothes-")&&c.name!=="clothes-shoes01"),this.target=this.original,n?.template&&!nm(this.original.geometry,n.template)&&(this.original=tm(this.target,n.template)),n?.template?.dispose();let r=this.original.geometry;this.pattern=r.index.array,this.uv=r.attributes.uv;let o=ku(s.mesh);this.bodyIndices=s.indices;let a=new Ni(o,s.indices);this.cloth=n?.cloth??new Sc(ku(this.original),this.pattern,a),n&&(this.cloth.field=a,this.followPose()),this.conformBody(),this.cloth.rebuild(),this.cloth.updateSupport(),this.needsField=!1,this.material=this.original.material.clone(),this.material.vertexColors=!0,this.material.side=Dt,this.mesh=new dt(new yt,this.material),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.fray=new ro(new yt,new xr({color:this.material.color,map:this.material.map,transparent:!0,opacity:.78,depthWrite:!1})),this.fray.frustumCulled=!1,this.mesh.add(this.fray),this.target.visible=!1,t.add(this.mesh),this.accumulator=0,this.paused=n?.paused??!1,this.ao=!0,this.sync()}conformBody(){let e=this.cloth,t=new Float32Array(3);for(let n of[e,...e.history])for(let s=0;s<n.origin.length;s++){if(!n.attached[s])continue;let r=3*s;for(let o of["rest","pos"]){let a=n[o];for(let c=0;c<12;c++){let l=e.field.sample(a[r],a[r+1],a[r+2],t);if(l>=.014)break;let h=Math.hypot(...t);if(h<.01)break;let f=Math.min(.025,(.014-l)/h);for(let u=0;u<3;u++){let d=t[u]*f/h;a[r+u]+=d,o==="pos"&&(n.prev[r+u]+=d)}}}}}garmentHit(e){let t=3*e.faceIndex,n=this.cloth;if(!n.attached[n.faces[t]])return null;let[s,r,o]=this.pattern.subarray(t,t+3);return{...e,object:this.original,face:{a:s,b:r,c:o}}}followPose(){let e=this.cloth,t=new F,n=new Float32Array(e.initial.length);for(let s=0;s<e.sourceVertex.length;s++){this.original.getVertexPosition(e.sourceVertex[s],t).applyMatrix4(this.original.matrixWorld);let r=3*s;n[r]=t.x-e.initial[r],n[r+1]=t.y-e.initial[r+1],n[r+2]=t.z-e.initial[r+2],t.toArray(e.initial,r)}for(let s of[e,...e.history])for(let r=0;r<s.origin.length;r++)if(s.attached[r])for(let o=0;o<3;o++){let a=3*r+o,c=n[3*s.origin[r]+o];s.pos[a]+=c,s.prev[a]+=c,s.rest[a]+=c}this.needsField=!0}refreshField(){this.needsField&&(this.cloth.field=new Ni(ku(this.body),this.bodyIndices),this.cloth.rebuild(),this.cloth.updateSupport(),this.needsField=!1)}topology(){let e=this.cloth,t=new Map,n=[],s=[],r=[];for(let f=0;f<e.faces.length;f++){let u=e.faces[f],d=this.pattern[f],g=u*this.uv.count+d;t.has(g)||(t.set(g,n.length),n.push(u),s.push(this.uv.getX(d),this.uv.getY(d))),r.push(t.get(g))}this.particles=Uint32Array.from(n),this.particleNormals=new Float32Array(e.pos.length);let o=new yt;for(let f of["position","color","normal"])o.setAttribute(f,new ft(new Float32Array(n.length*3),3).setUsage(Jl));o.setAttribute("uv",new Je(s,2)),o.setIndex(r),this.mesh.geometry.dispose(),this.mesh.geometry=o,this.revision=e.revision,this.fray.geometry.dispose(),this.fray.geometry=new yt,this.threads=[];let a=[],c=new Set,l=e.origin.length,h=(f,u)=>Math.min(f,u)*l+Math.max(f,u);for(let f=0;f<e.lips.length;f+=2)c.add(h(e.lips[f],e.lips[f+1]));if(c.size)for(let f=0;f<e.faces.length;f++){let u=f-f%3+(f+1)%3,d=f-f%3+(f+2)%3,g=e.faces[f],x=e.faces[u];if(!c.has(h(g,x)))continue;let m=Math.hypot(...[0,1,2].map(b=>e.rest[g*3+b]-e.rest[x*3+b])),p=Math.min(32,Math.ceil(m/.0025)),_=g*16777619+x>>>0,w=()=>(_=Math.imul(_,1664525)+1013904223>>>0)/4294967296;for(let b=0;b<p;b++){let A=(b+w())/p;this.threads.push({a:r[f],b:r[u],opposite:r[d],t:A,length:8e-4+.0038*w(),lean:(w()-.5)*.004});let y=pe.lerp(s[2*r[f]],s[2*r[u]],A),E=pe.lerp(s[2*r[f]+1],s[2*r[u]+1],A);a.push(y,E,y,E)}}this.fray.geometry.setAttribute("uv",new Je(a,2)),this.fray.geometry.setAttribute("position",new Je(this.threads.length*6,3).setUsage(Jl))}updateSurface(){let e=this.mesh.geometry,{position:t,normal:n}=e.attributes,s=this.particleNormals,r=this.cloth.faces,o=new F,a=new F,c=new F;s.fill(0);let l=e.index.array;for(let u=0;u<l.length;u+=3){o.fromBufferAttribute(t,l[u]),a.fromBufferAttribute(t,l[u+1]).sub(o),c.fromBufferAttribute(t,l[u+2]).sub(o).cross(a).negate();for(let d=u;d<u+3;d++){let g=r[d]*3;s[g]+=c.x,s[g+1]+=c.y,s[g+2]+=c.z}}for(let u=0;u<this.particles.length;u++)c.fromArray(s,this.particles[u]*3).normalize(),n.setXYZ(u,c.x,c.y,c.z);n.needsUpdate=!0,e.computeBoundingSphere();let h=this.fray.geometry.attributes.position,f=0;for(let u of this.threads)o.fromBufferAttribute(t,u.a),a.fromBufferAttribute(t,u.b).sub(o),o.addScaledVector(a,u.t),a.normalize(),c.fromBufferAttribute(t,u.opposite).sub(o),c.addScaledVector(a,-a.dot(c)).normalize(),h.setXYZ(f++,o.x,o.y,o.z),o.addScaledVector(c,-u.length).addScaledVector(a,u.lean),h.setXYZ(f++,o.x,o.y,o.z);h.needsUpdate=!0}sync(){let e=this.cloth;this.revision!==e.revision&&this.topology();let t=this.mesh.geometry,n=t.attributes.position,s=t.attributes.color,r=new Set(Array.from(e.handles.values(),o=>o.id));for(let o=0;o<this.particles.length;o++){let a=this.particles[o],c=a*3;n.setXYZ(o,e.pos[c],e.pos[c+1],e.pos[c+2]);let l=r.size?Math.min(1,e.heat[a]):0,h=this.ao?1-.16*e.contact[a]:1;r.has(a)?s.setXYZ(o,.3,1,.72):s.setXYZ(o,h*(1+.75*l),h*(1-.7*l),h*(1-.92*l))}n.needsUpdate=s.needsUpdate=!0,this.updateSurface()}previewWalk(e){if(!e&&!this.walkVisible)return;this.walkVisible=e;let t=this.cloth,n=new F;if(this.gaitDelta??=new Float32Array(t.initial.length),e)for(let r=0;r<t.sourceVertex.length;r++){this.original.getVertexPosition(t.sourceVertex[r],n).applyMatrix4(this.original.matrixWorld);let o=r*3;this.gaitDelta[o]=n.x-t.initial[o],this.gaitDelta[o+1]=n.y-t.initial[o+1],this.gaitDelta[o+2]=n.z-t.initial[o+2]}let s=this.mesh.geometry.attributes.position;for(let r=0;r<this.particles.length;r++){let o=this.particles[r],a=o*3,c=t.origin[o]*3,l=e&&t.attached[o];s.setXYZ(r,t.pos[a]+(l?this.gaitDelta[c]:0),t.pos[a+1]+(l?this.gaitDelta[c+1]:0),t.pos[a+2]+(l?this.gaitDelta[c+2]:0))}s.needsUpdate=!0,this.updateSurface()}tick(e,t){if(this.paused||(this.accumulator+=Math.min(e,2*Fr),this.accumulator<Fr))return!1;for(;this.accumulator>=Fr;)this.accumulator-=Fr,this.cloth.step()&&t();return this.sync(),!0}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.material.dispose(),this.fray.geometry.dispose(),this.fray.material.dispose(),this.target.visible=!0,this.cloth.handles.clear(),this.original!==this.target&&this.original.geometry.dispose()}};var pt=i=>document.getElementById(i),Hb=[["denier","Yarn size",10,200,5," D"],["elasticity","Elasticity",0,1,.01,""],["resistance","Stretch resistance",0,1,.01,""],["stiffness","Bend stiffness",0,1,.01,""],["damping","Damping",0,1,.01,""],["friction","Contact friction",0,1,.01,""],["density","Areal density",50,400,5," g/m\xB2"],["wind","Wind speed",0,8,.1," m/s"],["direction","Wind direction",-180,180,5,"\xB0"],["gravity","Gravity",0,20,.1," m/s\xB2"]],Tc=class{constructor(e,t,n,s,r,o,a){Object.assign(this,{avatar:e,scene:t,camera:n,controls:s,canvas:r,refresh:o,resetCamera:a}),this.saved=new Map,this.settings={...qo},this.active=!1,this.ray=new ei,this.orbit=new Set,this.events=new AbortController;let c=(l,h,f,u=!1)=>l.addEventListener(h,f,{capture:u,signal:this.events.signal});for(let[l,[h,f,u,d,g,x]]of Hb.entries()){let m=document.createElement("label");m.className="lab-slider";let p=document.createElement("input"),_=document.createElement("output");p.type="range",Object.assign(p,{min:u,max:d,step:g,value:this.settings[h]});let w=()=>_.value=p.value+x;w(),p.oninput=()=>{this.settings[h]=Number(p.value),w()},m.append(f,_,p),pt(l<7?"materials":"weather").append(m),p.dataset.property=h}this.light=t.children.find(l=>l.isDirectionalLight),pt("light").oninput=l=>{this.light.intensity=+l.target.value,o()},pt("background").oninput=l=>{pt("stage").style.background=l.target.value,o()},pt("occlusion").onchange=l=>{this.session&&(this.session.ao=l.target.checked,this.session.sync(),o())},pt("sound").onchange=l=>{l.target.checked&&this.unlockAudio()},pt("pause").onclick=()=>this.pause(),pt("repair").onclick=()=>this.restore(!1),pt("lab-reset").onclick=()=>this.restore(!0),pt("undo").onclick=()=>this.undo(),pt("views").onchange=l=>{this.view(l.target.value)};for(let[l,h]of[["near",.8],["far",1.25]])pt(l).onclick=()=>this.zoom(h);c(r,"pointerdown",l=>this.down(l),!0),c(r,"pointermove",l=>this.move(l),!0);for(let l of["pointerup","pointercancel","lostpointercapture"])c(r,l,h=>{this.orbit.delete(h.pointerId),this.session?.cloth.handles.delete(h.pointerId)&&(h.stopImmediatePropagation(),this.refresh())},!0);c(r,"keydown",l=>this.key(l)),c(r,"keyup",l=>{l.code==="Space"&&this.session?.cloth.handles.delete("key")}),c(window,"blur",()=>this.release()),c(document,"visibilitychange",()=>{document.hidden&&this.release()}),this.customView=()=>{pt("views").value="custom"},s.addEventListener("start",this.customView)}attach(e,t){this.active=t,!this.session&&(t||this.saved.has(e))&&(this.session=new Ac(this.avatar,this.scene,this.saved.get(e)),this.saved.delete(e),this.keyId=e,this.session.cloth.settings=this.settings,this.session.ao=pt("occlusion").checked),this.status()}get pulling(){return this.active&&pt("fabric-tool").value==="pull"}get inspecting(){return this.active&&pt("fabric-tool").value==="inspect"}release(){if(this.session){let e=Array.from(this.session.cloth.handles.keys());this.session.cloth.handles.clear();for(let t of e)typeof t=="number"&&this.canvas.hasPointerCapture(t)&&this.canvas.releasePointerCapture(t)}this.orbit.clear()}detach(){if(this.release(),!this.session)return;let{cloth:e,paused:t}=this.session;this.saved.get(this.keyId)?.template?.dispose(),this.saved.set(this.keyId,{cloth:e,paused:t,template:this.session.original.geometry.clone()}),this.session.dispose(),e.field=null,this.session=null}dispose(){this.detach();for(let e of this.saved.values())e.template?.dispose();this.saved.clear(),this.events.abort(),this.controls.removeEventListener("start",this.customView),this.audio?.close().catch(()=>{})}restore(e){this.session&&(this.release(),this.session.cloth.reset(),this.session.conformBody(),this.session.cloth.rebuild(),e&&(Object.assign(this.settings,qo),pt("light").value=2.15,pt("light").oninput({target:pt("light")}),pt("background").value="#dedcd1",pt("stage").style.background="",pt("occlusion").checked=this.session.ao=!0,document.querySelectorAll("[data-property]").forEach(t=>{t.value=qo[t.dataset.property],t.oninput()}),this.session.paused=!1,this.resetCamera(),pt("views").value="front"),this.session.sync(),this.status(),this.refresh())}undo(){this.session?.cloth.history.length&&(this.release(),this.session.cloth.undo(),this.session.sync(),this.status(),this.refresh())}pause(){this.session&&(this.release(),this.session.paused=!this.session.paused,this.session.sync(),this.status(),this.refresh())}zoom(e){let t=this.camera.position.clone().sub(this.controls.target);t.setLength(pe.clamp(t.length()*e,this.controls.minDistance,this.controls.maxDistance)),this.camera.position.copy(this.controls.target).add(t),this.controls.update(),this.refresh()}view(e){if(e==="custom")return;let t=this.camera.position.distanceTo(this.controls.target),n={front:[0,0,1],back:[0,0,-1],side:[1,0,0]}[e];this.camera.position.copy(this.controls.target).addScaledVector(new F(...n),t),this.controls.update(),this.refresh()}point(e){let t=this.canvas.getBoundingClientRect();this.ray.setFromCamera(new ve((e.clientX-t.left)*2/t.width-1,1-(e.clientY-t.top)*2/t.height),this.camera)}hit(){let e=[this.session.mesh,...this.avatar.group.children.filter(t=>t.visible&&!t.userData.softPass)];return this.ray.intersectObjects(e,!1)[0]}pick(e){let t=this.session,n=t.cloth,s=this.hit();if(s?.object!==t.mesh)return!1;let r=[s.face.a,s.face.b,s.face.c].map(c=>t.particles[c]),o=s.barycoord.toArray(),a=r[o.indexOf(Math.max(...o))];return Array.from(n.handles.values()).some(c=>c.id===a)?!1:(n.handles.set(e,{id:a,face:s.faceIndex,weights:o,start:s.point.toArray(),target:s.point.toArray(),plane:new ln().setFromNormalAndCoplanarPoint(this.camera.getWorldDirection(new F),s.point)}),this.controls.autoRotate=!1,pt("spin").setAttribute("aria-pressed","false"),this.feedback("grab"),!0)}inspect(){let e=this.hit();if(!e)return!1;this.controls.autoRotate=!1,pt("spin").setAttribute("aria-pressed","false");let t=this.camera.position.clone().sub(this.controls.target).normalize();return this.controls.target.copy(e.point),this.camera.position.copy(e.point).addScaledVector(t,.24),this.controls.update(),pt("views").value="custom",this.refresh(),!0}down(e){if(!(!this.session||!this.pulling&&!this.inspecting)){if(this.canvas.focus({preventScroll:!0}),this.inspecting){e.isPrimary&&e.button===0&&(this.point(e),this.inspect()&&e.stopImmediatePropagation());return}if(!this.session.paused&&!this.orbit.size&&e.button===0&&!e.shiftKey&&!e.ctrlKey&&!e.altKey&&this.session.cloth.handles.size<3&&(this.point(e),this.pick(e.pointerId))){this.canvas.setPointerCapture(e.pointerId),e.stopImmediatePropagation();return}if(this.session.cloth.handles.size){e.stopImmediatePropagation();return}this.orbit.add(e.pointerId)}}move(e){let t=this.session?.cloth.handles.get(e.pointerId);if(!t)return;this.point(e);let n=this.ray.ray.intersectPlane(t.plane,new F);n&&n.toArray(t.target),e.stopImmediatePropagation()}key(e){if(this.inspecting&&this.session){e.code==="Space"?(e.preventDefault(),e.repeat||(this.ray.setFromCamera(new ve,this.camera),this.inspect())):e.key==="+"||e.key==="="?this.zoom(.86):e.key==="-"?this.zoom(1.16):e.key==="0"&&this.resetCamera();return}if(!this.pulling||!this.session)return;let t=this.session.cloth.handles.get("key");if(e.code==="Space")e.preventDefault(),!e.repeat&&!this.session.paused&&(this.ray.setFromCamera(new ve(0,0),this.camera),this.pick("key"));else if(e.key.startsWith("Arrow")){e.preventDefault();let n=+(e.key==="ArrowRight")-+(e.key==="ArrowLeft"),s=+(e.key==="ArrowUp")-+(e.key==="ArrowDown");if(t)new F(n*.018,s*.018,0).applyQuaternion(this.camera.quaternion).add(new F().fromArray(t.target)).toArray(t.target);else{let r=new vi().setFromVector3(this.camera.position.clone().sub(this.controls.target));r.theta+=n*.12,r.phi=pe.clamp(r.phi-s*.12,this.controls.minPolarAngle,this.controls.maxPolarAngle),this.camera.position.setFromSpherical(r).add(this.controls.target),this.controls.update(),pt("views").value="custom"}}else e.key==="+"||e.key==="="?this.zoom(.86):e.key==="-"?this.zoom(1.16):e.key==="0"?this.resetCamera():e.key.toLowerCase()==="p"&&!e.repeat?this.pause():e.key.toLowerCase()==="z"&&(e.ctrlKey||e.metaKey)&&(e.preventDefault(),this.undo())}unlockAudio(){try{this.audio??=new AudioContext,this.audio.resume().catch(()=>{})}catch{}}feedback(e){if(pt("haptics").checked&&navigator.vibrate&&navigator.vibrate(e==="tear"?[12,18,17]:6),!pt("sound").checked)return;(!this.audio||this.audio.state!=="running")&&this.unlockAudio();let t=this.audio;if(!t||t.state!=="running")return;let n=e==="tear"?.13:.05,s=t.createBuffer(1,Math.ceil(t.sampleRate*n),t.sampleRate),r=s.getChannelData(0),o=0;for(let c=0;c<r.length;c++)o=o*.65+(Math.random()-.5)*.35,r[c]=o*(1-c/r.length)**2*(e==="tear"?.48:.18);let a=t.createBufferSource();a.buffer=s,a.connect(t.destination),a.onended=()=>a.disconnect(),a.start()}status(){if(!this.session)return;let e=this.session.cloth,t=Math.min(100,Math.round(e.tension*100));pt("sim-state").textContent=this.session.paused?"Paused":"Live",pt("strain").textContent=t+"% tension",pt("meter").value=t,pt("damage").textContent=e.damage?e.damage+(e.damage===1?" tear":" tears"):"Intact",pt("pause").textContent=this.session.paused?"Resume":"Pause",pt("undo").disabled=!e.history.length}tick(e,t,n){if(!this.session||document.hidden||(this.poseRevision!==n.poseRevision&&(this.poseRevision=n.poseRevision,this.session.followPose(),this.session.sync(),this.refresh()),!this.active||n.grab||this.session.paused))return!1;this.session.refreshField();let s=this.session.tick(e,()=>this.feedback("tear"));if(t>=(this.nextStatus||0)){this.status(),this.nextStatus=t+120;let r=this.session.cloth;!this.session.paused&&r.handles.size&&r.tension>.4&&t>(this.nextSound||0)&&(this.feedback("stretch"),this.nextSound=t+350)}return s}};var ht=(i,e={})=>({length:i,...e}),ys=(i,e={})=>({tie:i,tail:"plain",...e}),Wn=(i,e={})=>({tie:i,coil:!0,...e}),mn=(i={})=>ys("low",{tail:"braid",...i}),Vi=(i,e={})=>ht(2.5,{bangs:i,...e}),Fu={"Open hairstyles":{"Straight hair":ht(3.4),"Wavy hair":ht(3.2,{wave:.13}),"Curly hair":ht(2.6,{curl:.16}),"Beach waves":ht(3,{wave:.23,layers:.3}),"Loose curls":ht(3.3,{curl:.23,turns:2}),"Tight curls":ht(2.3,{curl:.12,turns:7}),Blowout:ht(2.7,{wave:.18,volume:.2,layers:.55}),"Slicked-back hair":ht(3,{sweep:1.8}),"Middle-parted hair":ht(3.1,{part:0}),"Side-parted hair":ht(3.1,{part:.48,tuck:1.08,wave:.07,layers:.36,volume:.045,sweep:.95,backSweep:.43,fringe:1.32,drape:4.73})},"Ponytail hairstyles":{"High ponytail":ys("high"),"Low ponytail":ys("low"),"Side ponytail":ys("side"),"Messy ponytail":ys("mid",{messy:!0}),"Bubble ponytail":ys("mid",{tail:"bubble"}),"Sleek ponytail":ys("mid",{slim:!0}),"Braided ponytail":mn({tie:"high"}),Pigtails:ys("pair")},"Bun hairstyles":{"Messy bun":Wn("mid",{messy:!0}),"High bun":Wn("high"),"Low bun":Wn("low"),"Space buns":Wn("space"),"Braided bun":Wn("mid",{plait:!0}),"Top knot":Wn("top",{slim:!0}),"Sleek bun":Wn("mid",{slim:!0}),"Ballet bun":Wn("mid",{flat:!0}),"French twist":Wn("mid",{upright:!0}),"Chignon bun":Wn("low",{flat:!0})},"Braided hairstyles":{"Classic braid":mn(),"French braid":mn({rows:1}),"Dutch braid":mn({rows:1,raised:!0}),"Fishtail braid":mn({tail:"fishtail"}),"Waterfall braid":ht(2.8,{band:"waterfall",wave:.12}),"Crown braid":{band:"crown",coil:!0,tie:"low",slim:!0},"Side braid":mn({tie:"side"}),"Double braids":mn({tie:"pair"}),"Boxer braids":mn({tie:"pair",rows:2,raised:!0}),"Box braids":mn({rows:12,box:!0}),Cornrows:mn({rows:8}),"Rope braid":mn({tail:"rope"})},"Half-tied hairstyles":{"Half-up half-down":ht(3,{tie:"mid",tail:"plain",sweep:1.12}),"Half bun":ht(2.8,{tie:"high",coil:!0,sweep:1.22}),"Half ponytail":ht(2.5,{tie:"high",tail:"plain",sweep:1.45}),"Claw clip hairstyle":ht(1.4,{tie:"mid",coil:!0,upright:!0,clip:!0,sweep:1.65}),"Half-up braided hairstyle":ht(3,{tie:"mid",tail:"braid",sweep:1.25}),"Twisted half-up hairstyle":ht(2.8,{band:"twist",wave:.12,sweep:1.3})},"Short haircuts":{"Bob cut":ht(.89,{blunt:!0,part:.12}),"Long bob (Lob)":ht(2.22,{blunt:!0,part:.12,fringe:.9,wave:.035}),"Asymmetrical cut":ht(.95,{asym:.85,tuck:1.02}),"Shag cut":ht(1.35,{layers:.65,wave:.14,bangs:"choppy"}),"French bob":ht(.82,{bangs:"straight"})},"Medium and long haircuts":{"Layer cut":ht(3,{layers:1}),"Butterfly cut":ht(3.4,{layers:1.3,wave:.18,bangs:"curtain",fringe:1.16,drape:4.2}),"Wolf cut":ht(2.7,{layers:1.4,taper:1,bangs:"choppy"}),"Feather cut":ht(2.9,{layers:.9,wave:.17}),"U-cut":ht(3.2,{taper:.7}),"V-cut":ht(3.4,{point:1.4}),"Step cut":ht(3.3,{step:!0}),"Blunt cut":ht(2.4,{blunt:!0}),"Hime cut":ht(3.2,{hime:!0,bangs:"straight"}),"Jellyfish cut":ht(3.3,{shelf:1.1}),"Octopus cut":ht(3.4,{shelf:1.8,wave:.18,layers:.65})},"Bangs and fringes":{"Curtain bangs":Vi("curtain"),"Straight bangs":Vi("straight"),"Side-swept bangs":Vi("side"),"Wispy bangs":Vi("wispy"),"Baby bangs":Vi("baby"),"Bottleneck bangs":Vi("bottleneck"),"Korean see-through bangs":Vi("sheer"),"Choppy bangs":Vi("choppy"),"Face-framing bangs":Vi("frame")},"Traditional Indian hairstyles":{"Gajra bun":Wn("low",{flowers:!0}),"Paranda braid":mn({ribbon:!0}),"Traditional jada":mn({jewels:!0}),"Puff hairstyle":ht(2.8,{puff:!0,sweep:1.45}),"Floral curls":ht(3.1,{curl:.2,flowers:!0}),"Traditional single braid":mn({long:!0}),"Traditional double braids":mn({tie:"pair",long:!0}),"Bridal bun":Wn("mid",{flowers:!0,jewels:!0,flat:!0}),"Maang tikka hairstyle":ht(3.2,{part:0,tikka:!0})}},Ec=Object.assign(Object.create(null),...Object.values(Fu));function im(i){let e=new Ds({map:i,vertexColors:!0,alphaTest:.27,side:Dt});return e.onBeforeCompile=t=>{let n=et.lights_lambert_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );",`vec3 dpdx = dFdx(-vViewPosition), dpdy = dFdy(-vViewPosition);
       vec3 longitudinal = dpdy*dFdx(vMapUv.x)-dpdx*dFdy(vMapUv.x);
       float norm2 = dot(longitudinal,longitudinal);
       vec3 tangent = longitudinal * inversesqrt(max(norm2,1e-24));
       vec3 h = directLight.direction + geometryViewDir;
       h *= inversesqrt(max(dot(h,h),1e-8));
       float th = dot(tangent,h);
       float fibre = step(1e-21,norm2);
       float primary = pow(max(0.0,1.0-th*th),32.0);
       float shifted = th - .15*dot(geometryNormal,h);
       float secondary = pow(max(0.0,1.0-shifted*shifted),12.0);
       float back = max(0.0,-dot(geometryNormal,directLight.direction));
       reflectedLight.directDiffuse += (irradiance + directLight.color*.18*back*fibre)
         * BRDF_Lambert(material.diffuseColor);
       reflectedLight.directDiffuse += directLight.color*fibre*(.35+.65*dotNL)
         * (vec3(.056,.048,.042)*primary + .18*material.diffuseColor*secondary);`);t.fragmentShader=t.fragmentShader.replace("#include <lights_lambert_pars_fragment>",n)},e.customProgramCacheKey=()=>"forma-fibre-lighting-v1",e}function sm(){let s=new Uint8Array(131072),r=9731,o=()=>(r=1664525*r+1013904223>>>0)/4294967296;for(let c=0;c<4;c++)for(let l=0;l<98;l++){let h=o(),f=o()*6.28,u=.64+.36*o(),d=.55+.45*o(),g=.035*(o()-.5);for(let x=0;x<128;x++){let m=x/127;if(m>u)break;let p=(.5+(h-.5)*(.88-.18*m)+g*Math.sin(f+5*m))*64,_=Math.min(1.15,(u-m)*72);for(let w=-1;w<=1;w++){let b=Math.round(p)+w;if(b<0||b>=64)continue;let A=(x*256+c*64+b)*4,y=Math.max(0,Math.min(1,_+.45-Math.abs(b-p)));y*255<=s[A+3]||(s.fill(Math.round(255*d*(.76+.24*m)),A,A+3),s[A+3]=Math.round(255*y))}}}s.fill(255,0,4);let a=new yn(s,256,128);return a.generateMipmaps=!0,a.minFilter=Dn,a.magFilter=Ct,a.needsUpdate=!0,a}var gn=1/60,Sn=()=>new F,rm=new WeakMap;function Wb(i){let{mesh:e,indices:t}=i.bodySurface,n=e.geometry.attributes.position,s=rm.get(e);if(s?.version===n.version)return s.field;let r=i.metrics().height-.78,o=[],a=[],c=new Map;for(let h=0;h<t.length;h+=3){let f=t[h],u=t[h+1],d=t[h+2];if(!(Math.max(n.getY(f),n.getY(u),n.getY(d))<r))for(let g of[f,u,d])c.has(g)||(c.set(g,o.length/3),o.push(n.getX(g),n.getY(g),n.getZ(g))),a.push(c.get(g))}let l=new Ni(new Float32Array(o),a,.008);return rm.set(e,{version:n.version,field:l}),l}function Xb(i){let{mesh:e}=i.bodySurface,t=Sn(),n=Sn(),s=Sn(),r=new Float32Array(3),o=Wb(i),a=i.bones.map(h=>/Head$|Neck|Spine|Shoulder|Arm/.test(h.name)?{bone:h,bind:h.matrixWorld.clone(),toRest:new Ve,fromRest:new Ve,box:new Bt,inverse:h.matrixWorld.clone().invert(),center:Sn(),extent:Sn(),worldCenter:Sn(),radiusSquared:0}:null),c=i.group.children.filter(h=>h===e||h.isSkinnedMesh&&h.name.startsWith("clothes-"));for(let h of c){let f=h.geometry.attributes;for(let u=0;u<f.position.count;u++){let d=a[f.skinIndex.getX(u)];d&&d.box.expandByPoint(t.fromBufferAttribute(f.position,u).applyMatrix4(h.matrixWorld).applyMatrix4(d.inverse))}}let l=a.filter(h=>h&&!h.box.isEmpty());for(let h of l)h.box.getCenter(h.center),h.box.getSize(h.extent).multiplyScalar(.5).addScalar(.003),h.radiusSquared=Math.max(h.extent.x,h.extent.y,h.extent.z)**2;return{update(){for(let h of l)h.inverse.copy(h.bone.matrixWorld).invert(),h.toRest.multiplyMatrices(h.bind,h.inverse),h.fromRest.copy(h.toRest).invert(),h.worldCenter.copy(h.center).applyMatrix4(h.bone.matrixWorld)},skinContact(h,f){for(let u of l){if(h.distanceToSquared(u.worldCenter)>u.radiusSquared*1.4||(n.copy(h).applyMatrix4(u.inverse),t.copy(n).sub(u.center),Math.abs(t.x)>u.extent.x+.018||Math.abs(t.y)>u.extent.y+.018||Math.abs(t.z)>u.extent.z+.018))continue;n.copy(h).applyMatrix4(u.toRest);let d=o.sample(n.x,n.y,n.z,r);d>=f||(s.fromArray(r),!(s.lengthSq()<.01)&&(n.addScaledVector(s.normalize(),f-d),h.copy(n).applyMatrix4(u.fromRest)))}},project(h,f){for(let u of l){if(h.distanceToSquared(u.worldCenter)>u.radiusSquared)continue;n.copy(h).applyMatrix4(u.inverse).sub(u.center),s.copy(n).divide(u.extent);let d=s.lengthSq();d<1&&d>1e-10&&(h.copy(n).multiplyScalar(1/Math.sqrt(d)).add(u.center).applyMatrix4(u.bone.matrixWorld),f.lerp(h,.09))}}}}function om(i,e,t,n,s,r){let o=i.geometry.attributes.position,a=o.array.slice(),c=e.bodySurface.mesh,l=new Ve,h=Sn(),f=Sn(),u=Sn(),d=t.length?Xb(e):null,g=e.bones.filter(C=>/Head$|Neck|Spine|Shoulder|Arm/.test(C.name)),x=g.map(()=>new Ve),m=s.tail==="braid"||s.tail==="rope"||s.curl?340:s.length<1?410:145,p=Math.exp(-(s.curl?12:9)*gn);for(let C of t){C.samples=[];for(let S=0;S<=C.steps;S+=3)C.samples.push(S);C.samples.at(-1)!==C.steps&&C.samples.push(C.steps),C.positions=C.samples.map(S=>C.centers[S].clone().applyMatrix4(i.matrixWorld)),C.old=C.positions.map(S=>S.clone()),C.lengths=C.positions.map((S,R)=>R?S.distanceTo(C.positions[R-1]):0),C.bend=C.positions.map((S,R)=>R>1?S.distanceTo(C.positions[R-2]):0),C.stretchLambda=new Float64Array(C.samples.length),C.bendLambda=new Float64Array(C.samples.length),C.shift=C.samples.map(Sn)}let _=[];for(let C=1;C<t.length;C++){let S=t[C],R=t[C-1];if(R.samples.length===S.samples.length)for(let I=2;I<S.samples.length;I++){if(S.samples[I]<=S.steps*S.pin||R.samples[I]<=R.steps*R.pin)continue;let D=S.positions[I].distanceTo(R.positions[I]);D>.001&&D<.028&&_.push({a:S.positions[I],b:R.positions[I],distance:D})}}function w(C,S,R,I,D,L){let k=C.positions,O=R>=2&&C.samples[R]>C.pin*C.steps?1:0;f.subVectors(k[S],k[R]);let B=f.length();if(B<1e-8)return;let V=(-(B-I)-D*L[S])/(1+O+D);L[S]+=V,f.multiplyScalar(V/B),k[S].add(f),O&&k[R].sub(f)}let b=0,A=!0,y=0,E=Sn(),v=Sn(),M=Sn(),P=Sn();return(C,S=E)=>{i.updateWorldMatrix(!0,!1);let R=g.some((L,k)=>!L.matrixWorld.equals(x[k]));if(!A&&!R&&y>8&&S.equals(M))return!1;if(M.equals(S)||(y=0,M.copy(S)),A||R){g.forEach((L,k)=>x[k].copy(L.matrixWorld)),l.copy(i.matrixWorld).invert(),d?.update();for(let L of n){u.set(0,0,0),L.indices.forEach((k,O)=>u.addScaledVector(c.getVertexPosition(k,h),L.weights[O])),u.applyMatrix4(c.matrixWorld).applyMatrix4(l).sub(L.rest);for(let k=0;k<L.count;k++){let O=L.start+k;h.fromArray(a,3*O).addScaledVector(u,Math.exp(-Math.floor(k/3)*.7)),o.setXYZ(O,h.x,h.y,h.z)}}if(A)for(let L of t)for(let k=0;k<L.samples.length;k++)L.positions[k].copy(L.centers[L.samples[k]]).applyMatrix4(i.matrixWorld),L.old[k].copy(L.positions[k]);y=0}b+=Math.min(C,4*gn);let I=0,D=!1;for(;b>=gn;){D=!0,b-=gn;for(let L of t){let k=L.positions;for(let O=0;O<k.length;O++){let B=L.samples[O];if(u.copy(L.centers[B]).applyMatrix4(i.matrixWorld),O<2||B<=L.pin*L.steps){k[O].copy(u),L.old[O].copy(u);continue}f.subVectors(k[O],L.old[O]).multiplyScalar(p),v.copy(S).multiplyScalar(gn).sub(f),P.copy(v).multiplyScalar(Math.min(.4,2.5*v.length())),f.add(P.clampLength(0,24*gn*gn)),L.old[O].copy(k[O]),k[O].add(f).addScaledVector(u.sub(k[O]),m*gn*gn),k[O].y-=9.81*.16*gn*gn}L.stretchLambda.fill(0),L.bendLambda.fill(0);for(let O=0;O<4;O++)for(let B=2;B<k.length;B++)L.samples[B]<=L.pin*L.steps||(w(L,B,B-2,L.bend[B],(s.curl||s.tail==="braid"?8e-5:4e-4)/(gn*gn),L.bendLambda),w(L,B,B-1,L.lengths[B],1e-6/(gn*gn),L.stretchLambda),d.project(k[B],L.old[B]));for(let O=2;O<k.length;O++)I=Math.max(I,k[O].distanceToSquared(L.old[O]))}for(let L of _){f.subVectors(L.a,L.b);let k=f.length();if(k<1e-7)continue;let O=pe.clamp(k,L.distance*.66,L.distance*1.35);f.multiplyScalar((k-O)*.22/k),L.a.sub(f),L.b.add(f)}}if(D||R||A){for(let L of t){for(let k=0;k<L.samples.length;k++)L.shift[k].copy(L.positions[k]).applyMatrix4(l).sub(L.centers[L.samples[k]]);for(let k=1;k<=L.steps;k++){if(k<=L.pin*L.steps)continue;let O=Math.min(Math.floor(k/3),L.samples.length-2);f.lerpVectors(L.shift[O],L.shift[O+1],(k-L.samples[O])/(L.samples[O+1]-L.samples[O]));for(let B=0;B<3;B++){let V=L.start+k*3+B;h.fromArray(a,3*V).add(f).applyMatrix4(i.matrixWorld),d.skinContact(h,.002),h.applyMatrix4(l),o.setXYZ(V,h.x,h.y,h.z)}}}for(let{guide:L,row:k,start:O,count:B}of r){let V=Math.min(Math.floor(k/3),L.samples.length-2);f.lerpVectors(L.shift[V],L.shift[V+1],(k-L.samples[V])/(L.samples[V+1]-L.samples[V]));for(let X=O;X<O+B;X++)h.fromArray(a,3*X).add(f),o.setXYZ(X,h.x,h.y,h.z)}o.needsUpdate=!0,i.geometry.computeBoundingSphere()}return D&&(y=I<1e-10?y+1:0),A=!1,D||R}}var Gt=Math.PI*2,$e=Math.sin,kt=Math.cos,vn=pe.lerp,Pt=(i,e,t)=>new F(i,e,t),am=new WeakMap;function qb(i){let e=i.bodySurface.mesh,t=e.geometry.attributes.position,n=i.metrics().height,s=i.bones.find(y=>/Head$/.test(y.name)),r=new Bt,o=new F,a=n-s.getWorldPosition(o).y;for(let y=0;y<t.count;y++)o.fromBufferAttribute(t,y),o.y>n-a*.44&&o.y<n-a*.18&&r.expandByPoint(o);let c=(r.max.x-r.min.x)/2,l=r.getCenter(new F);l.y=n-c;let h=new Map,f=i.bodySurface.indices,u=c*.4;for(let y=0;y<f.length;y+=3){let E=f[y],v=f[y+1],M=f[y+2];if(Math.max(t.getY(E),t.getY(v),t.getY(M))<=n-a*.9)continue;let P=Math.floor((t.getX(E)+t.getX(v)+t.getX(M))/(3*u)),C=Math.floor((t.getZ(E)+t.getZ(v)+t.getZ(M))/(3*u)),S=P+1024*C;h.has(S)||h.set(S,{indices:[],bounds:new Bt});let R=h.get(S);R.indices.push(E,v,M),R.bounds.expandByPoint(o.fromBufferAttribute(t,E)),R.bounds.expandByPoint(o.fromBufferAttribute(t,v)),R.bounds.expandByPoint(o.fromBufferAttribute(t,M))}let d=new Ui({side:Dt}),g=Array.from(h.values(),y=>{let E=new yt;return E.setAttribute("position",t),E.setIndex(y.indices),E.boundingBox=y.bounds,E.boundingSphere=y.bounds.getBoundingSphere(new fn),new dt(E,d)}),x=new ei,m=[],p=am.get(t);p?.version!==t.version&&(p={version:t.version,radii:new Map},am.set(t,p));let _=p.radii;function w(){return m.length=0,x.intersectObjects(g,!1,m)[0]}function b(y,E){let v=(y/Gt%1+1)%1*64,M=pe.clamp(E,0,2.34)*12;function P(I,D){I%=64;let L=I*32+D;if(_.has(L))return _.get(L);let k=Pt($e(I*Gt/64)*$e(D/12),kt(D/12),kt(I*Gt/64)*$e(D/12));x.set(l.clone().addScaledVector(k,c*3),k.clone().negate());let O=w(),B=O?O.point.distanceTo(l)/c:1;return _.set(L,B),B}let C=Math.floor(v),S=Math.floor(M),R=vn(vn(P(C,S),P(C+1,S),v-C),vn(P(C,S+1),P(C+1,S+1),v-C),M-S);return Pt($e(y)*$e(E),kt(E),kt(y)*$e(E)).multiplyScalar(R+.006)}function A(y){let E=y.clone().normalize();x.set(l.clone().addScaledVector(E,c*3),E.clone().negate());let v=w();if(!v)return null;let{a:M,b:P,c:C}=v.face;return{indices:[M,P,C],weights:v.barycoord.toArray(),rest:v.point.clone().sub(l).divideScalar(c)}}return{head:s,center:l,unit:c,surface:b,bind:A,dispose(){for(let y of g)y.geometry.dispose();d.dispose()}}}function lm(i,e,t){if(!Object.keys(e).length)return null;let n=i.bones.map(s=>[s.position.clone(),s.quaternion.clone(),s.scale.clone()]);try{return i.bodySurface.mesh.skeleton.pose(),i.group.updateMatrixWorld(!0),Nu(i,e,t)}finally{i.bones.forEach((s,r)=>{let[o,a,c]=n[r];s.position.copy(o),s.quaternion.copy(a),s.scale.copy(c)}),i.group.updateMatrixWorld(!0)}}function Nu(i,e,t,n){if(!e||e.proxy||!Object.keys(e).length)return null;let s=qb(i),{unit:r,center:o,head:a,surface:c}=s,l=[],h=[],f=[],u=[],d=[],g=[],x=[],m=[],p=new He(t),_=H=>{let ee=$e(H*78.233+1.24)*43758.5453;return ee-Math.floor(ee)};function w(H,ee,se,z=p,Z=-1){let $=l.length/3;for(let J=0;J<=ee;J++)for(let ae=0;ae<=H;ae++){let[he,Pe=1]=se(ae/H,J/ee);Z<0?u.push(.5/256,.5/128):u.push((Z+.015+.97*ae/H)/4,.005+.99*J/ee),l.push(he.x,he.y,he.z),h.push(z.r*Pe,z.g*Pe,z.b*Pe);let me=$+J*(H+1)+ae;ae&&J&&f.push(me-H-2,me-1,me,me-H-2,me,me-H-1)}for(let J=0;J<ee;J+=2)for(let ae=0;ae<H;ae++){let he=$+J*(H+1)+ae,Pe=he+1,me=$+Math.min(ee,J+2)*(H+1)+ae;d.push(he,me,me+1,he,me+1,Pe)}}let b=0;function A(H,ee,{steps:se=24,tint:z=p,free:Z=!1,bind:$=!1,pin:J=0,roll:ae=0}={}){let he=b++,Pe=l.length/3,me=Array.from({length:se+1},(qe,Ze)=>H(Ze/se)),re=$&&s.bind(me[0]);if(re){let qe=re.rest.clone().sub(me[0]);for(let Ze=0;Ze<=se;Ze++)me[Ze].addScaledVector(qe,Math.exp(-Ze*.7));x.push({...re,start:Pe,count:(se+1)*3})}let ue=Pt(),ge=Pt(),Ee=Pt(),Re=Pt();w(2,se,(qe,Ze)=>{let Fe=Math.round(Ze*se),Ke=me[Fe];qe===0&&(ue.subVectors(me[Math.min(se,Fe+1)],me[Math.max(0,Fe-1)]).normalize(),Re.set(Ke.x,Math.max(0,Ke.y)*.6,Ke.z).normalize(),ge.crossVectors(ue,Re),ge.lengthSq()<1e-6&&ge.copy(Ee),ge.normalize(),ae&&ge.applyAxisAngle(ue,ae),ge.dot(Ee)<0&&ge.negate(),Ee.copy(ge));let W=ee(Ze),xt=2*qe-1;return[Ke.clone().addScaledVector(ge,xt*W).addScaledVector(Re,(1-xt*xt)*W*.21*Math.min(1,Ze*se)),(.8+.28*_(he))*(.9+.1*Ze)]},z,he%4),n?.({start:Pe,centers:me,unit:r,center:o,binding:re,pin:J,free:Z,widths:me.map((qe,Ze)=>ee(Ze/se)*r)}),Z&&g.push({start:Pe,steps:se,centers:me,pin:J})}function y(H,ee,se,z,Z,$=0){if($>0&&g.length){let J,ae=1/0,he=0;for(let Pe of g)for(let me=0;me<Pe.centers.length;me++){let re=Pe.centers[me].distanceToSquared(H);re<ae&&(ae=re,J=Pe,he=me)}m.push({guide:J,row:he,start:l.length/3,count:99})}w(10,8,(J,ae)=>[H.clone().add(Pt(ee*$e(Math.PI*ae)*$e(Gt*J),se*kt(Math.PI*ae),z*$e(Math.PI*ae)*kt(Gt*J))),1,$],Z)}let E=H=>{let ee=kt(H),se=$e(H)**2,z=(.17+.1*se)*pe.smoothstep(ee,0,.8);return 1.62-.34*ee+.43*Math.max(0,-ee)**2+.29*se+z+.16*se*Math.max(0,ee)+.09*Math.max(0,ee)**2},v=(H,ee)=>{let se=e.part??0,z=H+se*(1-ee),Z=c(z,.009+E(z)*ee),$=(e.volume||0)+(e.puff?.29*Math.max(0,kt(z)):0);return Z.multiplyScalar(1+$*(1-ee*.7))};w(96,32,(H,ee)=>{let se=Gt*H,z=ee*(E(se)-.032+.009*$e(17*se)),Z=.021+.004*$e(29*se+2*z)*$e(z),$=.54+.09*$e(39*se+3*z)*$e(z);return[c(se,z).multiplyScalar(1+Z),$]});for(let H=0;H<172;H++){let ee=Gt*(H+.42*_(H))/172,se=$e(ee)>=0?1:-1,z=e.part??0,Z=.962+.039*_(H+19);A(J=>{if(e.tie&&!e.length){let me=Pt(...M(e.tie,se)).normalize(),re=Math.tan(E(ee)*Z*.5),ue=vn(re*$e(ee),me.x/(1+me.y),J),ge=vn(re*kt(ee),me.z/(1+me.y),J),Ee=ue*ue+ge*ge,Re=Pt(2*ue,1-Ee,2*ge).divideScalar(1+Ee);return c(Math.atan2(Re.x,Re.z),Math.acos(pe.clamp(Re.y,-1,1))).multiplyScalar(1+.035*$e(Math.PI*J))}let ae=vn(.035+.48*Math.abs(kt(ee)),E(ee)*Z,J),he=(kt(ee)>0?0:Math.PI)+z+se*.025,Pe=he+Math.atan2($e(ee-he),kt(ee-he))*J**.68;return c(Pe,ae).multiplyScalar(1+(.035+(e.volume||0))*$e(Math.PI*J))},J=>(.062+.015*_(H+3))*(e.tie&&!e.length?.86:.22+.78*$e(Math.PI*.85*J))*(1-.64*J**5),{steps:16,bind:!0})}for(let H=0;H<106;H++){let ee=Gt*(H+_(H)*.8)/106,se=E(ee)*(.921+.062*_(H+11));A(z=>c(ee+.038*$e(ee)*z,se-.09+.126*z).multiplyScalar(1+(.011+.032*_(H+31))*$e(Math.PI*z)),z=>.012*(1-.93*z),{steps:6,bind:!0,free:H%8===0,pin:.56})}function M(H,ee){return{high:[0,.82,-.76],low:[0,-.48,-1.02],mid:[0,.18,-1.13],side:[.91,-.41,-.51],pair:[ee*.85,-.24,-.71],space:[ee*.79,.77,-.34],top:[0,1.08,-.14]}[H]}if(e.length){let se=function(z,Z,$){let J=Math.abs(Math.PI-z)/Math.PI,he=(e.tuck||0)*pe.smoothstep(z,Math.PI,Gt-H)*pe.smoothstep(Z,.22,.62),Pe=$e(z-he),me=kt(z-he);if(Z<.27)return v(z,vn(.25,1,Z/.27)).multiplyScalar(1.008);Z=(Z-.27)/.73;let re=v(z-he,1).multiplyScalar(1.008),ue=e.length-(e.layers||0)*_($)-(e.taper||0)*J-(e.point||0)*J*1.5+(e.asym||0)*Pe;e.step&&(ue-=Math.floor(J*4)*.28),e.hime&&J>.58&&(ue=1),e.shelf&&$%4!==0&&(ue=e.shelf);let ge=Math.max(.15,ue)*(1-.065*_($+4))*Z,Ee=1-Math.exp(-6*ge),Re=(e.wave||0)*$e(ge*5+$*.24)*Ee,qe=Math.floor($/4),Ze=Z*Gt*(e.turns||3.5)*(.86+.28*_(qe))+Gt*_(qe+11)+.07*($%4),Fe=(e.curl||0)*Ee*(.83+.32*_(qe)),Ke=re.clone();return Ke.y-=ge,Ke.x+=Pe*(.24*Ee+Re)+Fe*kt(Ze),Ke.z+=me*(.12*Ee+Re)+Fe*$e(Ze)-Math.max(0,ge-.95)*.22-(e.backSweep||0)*pe.smoothstep(ge,.3,1.55),e.blunt&&(Ke.y=vn(Ke.y,-e.length,Z)),Ke},H=e.sweep??.86,ee=88;for(let z=0;z<ee;z++){let Z=vn(H,Gt-H,z/(ee-1)),$=(e.curl?.125:.102)*(1+.15*_(z));A(J=>se(Z,J,z),J=>$*(.05+.95*Math.min(1,J/.32))*(1-(e.blunt?.15:.88)*J**3),{steps:e.curl?52:25,free:!0,bind:!0,pin:.27})}}if(e.drape)for(let H of[-1,1]){let ee=H<0?48:34;for(let se=0;se<ee;se++){let z=se/ee,Z=_(se+387),$=2.1*z+.22*Math.floor(se/6)+.41*Z+(H<0?.86:0),J=e.part??0,ae=H*(.91+.68*z),he=e.drape*(.74+.21*Z+.1*z)*(H<0?1:.82),Pe=new gi([c(J,.5+.4*z),c(vn(J,ae,.49),1.02+.19*z).multiplyScalar(1.18),c(ae,1.49).multiplyScalar(1.19),Pt(H*(1.03+.41*z),-1,.86-.49*z),Pt(H*(1.02+.55*z),-1.76,1.14-.33*z),Pt(H*(1.08+.65*z),-2.53,1.62-.24*z),Pt(H*(1.02+.78*z),-he,1.94-.32*z)]);A(me=>{let re=Pe.getPoint(me),ue=(.045+.11*me)*$e(me*Math.PI*.81);return re.x+=ue*$e(17*me+$),re.z+=ue*kt(12*me+$)+.055*Z,re},me=>.126*(.32+.68*$e(Math.PI*me))*(1-.87*me**7),{steps:30,bind:!0,free:!0,pin:.69})}}if(e.fringe)for(let H of[-1,1])for(let ee=0;ee<20;ee++){let se=ee/19,z=H*(.78+.56*se),Z=e.fringe*(.63+.37*se+.14*_(ee)),$=c(z,1.7).multiplyScalar(1.09);A(J=>{if(J<.6){let he=J/.6,Pe=vn(e.part??0,z,he**.82);return c(Pe,vn(.9,1.7,he)).multiplyScalar(1.025+.065*he+.09*$e(Math.PI*he))}let ae=(J-.6)/.4;return $.clone().add(Pt(H*(.11*$e(3.3*ae)+.045*ae),-Z*ae,-.24*ae+.035*$e(6*ae)))},J=>.068*(1-.96*J**4),{steps:20,bind:!0,free:!0,pin:.64})}if(e.bangs)for(let H=0;H<31;H++){let ee=(H-15)/15,se=Math.abs(ee),z=1.29;switch(e.bangs){case"baby":z=1.07;break;case"curtain":z=1.02+.7*se;break;case"bottleneck":z=1.28+.43*se**2;break;case"side":z=1.22+.36*(ee+1)/2;break;case"choppy":z+=.22*_(H);break;case"frame":z=1.48+.48*se;break;case"wispy":case"sheer":z+=.12*_(H);break}let Z=e.bangs==="frame"?.54:0,$=ee*(1-Z)+Math.sign(ee||1)*Z;A(J=>c($+(e.bangs==="side"?.68*(J-1):0),vn(.58,z+.21,J)).multiplyScalar(1.045),J=>(e.bangs==="sheer"?.024:e.bangs==="wispy"?.037:.069)*(1-.88*J**3),{steps:14,bind:!0,free:!0,pin:.7})}let P=new He(14263885),C=new He(16771799),S=new He(11412293);function R(H){for(let ee=0;ee<5;ee++)y(H.clone().add(Pt(.072*kt(ee*Gt/5),.072*$e(ee*Gt/5),-.035)),.063,.059,.052,C);y(H.clone().add(Pt(0,0,-.085)),.043,.042,.029,P)}function I(H,ee,se=3,z=5,Z=!1){for(let $=0;$<se;$++)A(J=>{let ae=H(J),he=J*Gt*z+$*Gt/se,Pe=ee*(1-.55*J);return ae.x+=Pe*kt(he),ae.z+=Pe*.65*$e(se===2?he:2*he),ae},J=>ee*.67*(1-.66*J),{steps:Math.ceil(z*12),free:Z,tint:e.ribbon&&$===0?S:p})}if(e.rows)for(let H=0;H<e.rows;H++){let ee=e.rows===1?0:(H/(e.rows-1)-.5)*2.5,se=z=>{let Z=vn(1,-1.85,z),$=.7*$e(ee),J=Pt($,kt(Z),$e(Z)).normalize();return c(Math.atan2(J.x,J.z),Math.acos(J.y)).multiplyScalar(e.raised?1.13:1.075)};if(I(se,e.rows>3?.045:e.raised?.135:.1,3,5),e.box){let z=se(1);I(Z=>z.clone().add(Pt(.25*$e(ee)*Z,-3*Z,-.68*Z)),.066,3,8,!0)}}if(e.band)for(let H of[-1,1])I(se=>c(H*vn(.42,Math.PI,se),1.03+.48*se).multiplyScalar(1.1),.085,e.band==="twist"?2:3,6);if(e.tie&&!e.box)for(let H of["pair","space"].includes(e.tie)?[-1,1]:[1]){let ee=Pt(...M(e.tie,H)).normalize(),se=c(Math.atan2(ee.x,ee.z),Math.acos(ee.y)),z=se.x;if(e.coil){let Z=e.flat?.53:e.slim?.31:.43,$=e.upright?.7:e.flat?.29:.4,J=se.clone().addScaledVector(ee,e.tie==="top"?.2:.14);for(let ae=0;ae<36;ae++)A(he=>{let Pe=.035+he*(Math.PI-.07),me=he*Gt*.78+ae*Gt/36;return J.clone().add(Pt(Z*$e(Pe)*kt(me),$*kt(Pe),(.36-(e.flat?.1:0))*$e(Pe)*$e(me)))},he=>.09*(.25+.75*$e(Math.PI*he)),{steps:28});for(let ae=0;ae<(e.plait?3:1);ae++)A(he=>{let Pe=.06+he*(Math.PI-.12),me=he*Gt*4+ae*.2;return J.clone().add(Pt(Z*$e(Pe)*kt(me),$*kt(Pe),.36*$e(Pe)*$e(me)))},()=>e.plait?.063:.079,{steps:80});if(e.flowers)for(let ae=0;ae<13;ae++){let he=Gt*ae/13;R(J.clone().add(Pt(Z*kt(he),$*$e(he),-.15)))}if(e.clip)for(let ae=0;ae<5;ae++)y(J.clone().add(Pt(.05,ae*.1-.21,-.34)),.22,.032,.065,P);e.jewels&&y(J.clone().add(Pt(0,0,-.38)),.115,.12,.04,P)}else{let Z=e.long?4.2:e.length?1.8:e.tie==="high"?3.55:2.85,$=J=>se.clone().add(Pt(z*.3*J,-Z*J+.22*$e(Math.PI*J),-.48*(1-Math.exp(-6*J))-.48*J));if(["braid","fishtail","rope"].includes(e.tail))I($,e.tail==="fishtail"?.22:.16,e.tail==="rope"?2:3,e.tail==="fishtail"?13:7,!0);else for(let J=0;J<16;J++)A(ae=>{let he=$(ae*(1-.12*_(J+7))),Pe=J*Gt/16+.25*ae,me=(e.slim?.11:.19)*(1-.7*ae)*(e.tail==="bubble"?.25+.95*Math.abs($e(ae*Math.PI*5)):1);return he.add(Pt(me*kt(Pe),0,me*$e(Pe)))},ae=>.07*(1-.83*ae),{steps:32,free:!0,roll:J*2.4});if(y(se,.19,.09,.16,S),e.jewels)for(let J=1;J<8;J++){let ae=$(J/8);ae.z-=.15,y(ae,.084,.09,.035,P,(J/8)**2)}if(e.ribbon)for(let J=0;J<3;J++){let ae=$(1);ae.x+=.1*(J-1),y(ae,.065,.16,.06,J===1?P:S,1)}}if(e.messy)for(let Z=0;Z<8;Z++)A($=>se.clone().add(Pt(.48*$e(Z+4*$)*$,-.66*$,.42*kt(Z)*$)),$=>.04*(1-.9*$))}if(e.flowers&&!e.coil)for(let H=0;H<5;H++)R(c(1.5+.15*H,1.1+.04*H).multiplyScalar(1.13));e.tikka&&(A(H=>c(0,.06+1.16*H).multiplyScalar(1.08),()=>.018,{tint:P}),y(c(0,1.28).multiplyScalar(1.09),.078,.11,.03,P)),s.dispose();let D=new yt;D.setAttribute("position",new Je(l,3)),D.setAttribute("color",new Je(h,3)),D.setAttribute("uv",new Je(u,2)),D.setIndex(f),D.computeVertexNormals();let L=D.index,k=L.array.slice(),O=!0,B=sm(),V=im(B),X=new dt(D,V);return X.castShadow=!0,X.receiveShadow=!0,X.position.copy(o),X.scale.setScalar(r),i.group.add(X),a.attach(X),X.name="Active scalp groom",{tick:om(X,i,g,x,e,m),setClose(H){if(O===H)return;O=H;let ee=O?k:d;L.array.set(ee),L.needsUpdate=!0,D.setDrawRange(0,ee.length)},dispose(){X.removeFromParent(),D.dispose(),V.dispose(),B.dispose()}}}var vt=i=>document.getElementById(i),Br=[["Everyday","female_casualsuit01"],["Layers","female_casualsuit02"],["Evening","female_elegantsuit01"],["Sport","female_sportsuit01"]],Yb=[["Lace ruffle dress","toigo_bodice_dress_with_lace_ruffle_skirt"],["Full-skirt camisole","toigo_camisole_dress_with_full_skirt"],["Cutout dress","toigo_cut_out_dress"],["Tiered dress","toigo_dress_with_tiered_skirt"],["Fluted halter gown","toigo_halter_dress_with_fluted_skirt"],["Keyhole dress","toigo_keyhole_neck_dress"]];Br.push(...Object.entries(Iu).map(([i,e])=>[e.name,i]),...Yb);Br.push(...Object.entries(Lu).map(([i,e])=>[e.name,i,e.group]));var _s={female:{name:"Female model",sex:"female",hair:"Side-parted hair"},mira:{name:"Mira",sex:"female",height:.32,weight:.62,tone:6,outfit:4,hair:"Long bob (Lob)"},ada:{name:"Ada",sex:"female",height:.76,muscle:.73,tone:4,outfit:6,hair:"Butterfly cut"}},dm={"Face and neck":["cheekBones","jaw","eyeOpening","eyeFold","noseBridge","upperLip","cupidsBow","earLobe","neckWidth"],"Facial proportions":["browDepth","cheekVolume","chinWidth","chinHeight","chinProminence","foreheadSlope","eyeSize","eyeTilt","browHeight","noseDepth","noseTip","mouthWidth","mouthDepth","mouthCorners","lowerLip"],"Chest and back":["pectoral","dorsi","chest","hips"],"Arms and hands":["deltoid","upperArm","forearm","wrist","fingers"],"Legs and feet":["thigh","knee","calf","ankle","footWidth"]},Zb=Object.fromEntries(Ho.map(i=>[i.id,i.label])),jb={female:{noseDepth:.16,mouthWidth:.18,mouthCorners:.19,eyeTilt:.09,cheekBones:.16,eyeFold:.12,upperLip:.09,earLobe:.12,pectoral:.08,dorsi:.12,forearm:.16,thigh:.17,calf:.19,fingers:.07},mira:{chinHeight:.19,eyeSize:.14,eyeTilt:.18,browHeight:.11,noseTip:-.21,mouthCorners:.12,jaw:-.13,cupidsBow:.22,upperLip:.17,hips:.16,deltoid:.09,calf:.12,footWidth:.1},ada:{jaw:.3,chinWidth:.22,mouthWidth:.32,upperLip:.24,lowerLip:.19,eyeFold:.17,cheekBones:.29,noseBridge:.19,earLobe:-.12,pectoral:.24,dorsi:.28,deltoid:.34,thigh:.27,calf:.26}},$b={jaw:-.56,chinWidth:-.42,chinHeight:-.28,chinProminence:-.16,cheekVolume:.49,cheekBones:.2,browDepth:-.45,browHeight:.16,eyeOpening:.12,upperLip:.18,lowerLip:.17,cupidsBow:.12};function pm(i,e){return Object.fromEntries(Object.values(dm).flat().map(t=>[t,e.sculpt?.[t]??pe.clamp((jb[i]?.[t]??0)+($b[t]??0),-1,1)]))}var Jb={bob:"Bob cut",lob:"Long bob (Lob)"},wi,Pc=0,Ic=!1,mm=[["Porcelain","caucasian","#ffffff","#eec6af"],["Peach","caucasian","#f2d5bf","#dbaa8c"],["Golden","asian","#ffffff","#d0a078"],["Bronze","asian","#d8b090","#ad7952"],["Umber","african","#ffffff","#895e48"],["Espresso","african","#b79785","#614338"],["Freckles","freckles","#ffffff","#e8b69e"],["Honey","honey","#ffffff","#ce976e"],["Warm umber","umberwarm","#ffffff","#a77562"]],cm={Lean:[.25,.36],Balanced:[.48,.5],Athletic:[.88,.46],Full:[.42,.82]},gm={outfit:0,tone:7,muscle:.48,weight:.5,waist:.5,shoulders:.5,height:.5,...Pr},Vs=Object.fromEntries(Object.entries(_s).map(([i,{name:e,sex:t,...n}])=>[i,{...gm,hair:"Bob cut",hairColor:"#4e362c",...n}])),Xn="female",Fn="wardrobe",Hi,Bu,Mi;function vm(){sn().walk==="sit"?Mi.sit(Ge):Mi.stand(Ge),At?.session&&(At.session.cloth.seat=Mi.seat)}function xm(i,e=!0){e&&(Bu?.(),Bu=dp(lt,i.styling));let t=vu[i.styling?.lipstick];Ge.lipColor.value.set(t??16777215),Ge.lipOpacity.value=t?.85:0,gt.shadowMap.needsUpdate=!0,$t=!0}function ym(){Hi&&(Hi.removeFromParent(),Hi.geometry.dispose(),Hi.material.map?.dispose(),Hi.material.dispose(),Hi=null)}try{let i=JSON.parse(localStorage.getItem("forma-v1"));if(i){Object.hasOwn(_s,i.model)&&(Xn=i.model);for(let e of Object.keys(_s)){let t=i.profiles?.[e];t&&(Object.assign(Vs[e],t),(i.version??1)<3&&Number.isFinite(t.sculpt?.chest)&&(Vs[e].breastSize=pe.clamp(t.sculpt.chest,-1,1),Vs[e].sculpt={...t.sculpt,chest:.22*Vs[e].breastSize}))}}}catch{}for(let[i,e]of Object.entries(Vs))e.hair=Jb[e.hair]??e.hair,Object.hasOwn(Ec,e.hair)||(e.hair=_s[i].hair),ep(e),(!Number.isInteger(e.outfit)||!Br[e.outfit])&&(e.outfit=_s[i].outfit??gm.outfit);var sn=()=>Vs[Xn],Ge,Cc,At,lt,xn,St,gt,kn,Si=!1,Yo=!1,bs=!1,zr=!0,$t=!0,Gi,Wi=!1,zu="rest",Vu=25,hm=0,bm=0,Nr,um=0;function Gs(i=!1){if(!Ge)return;let e=Wi&&!document.hidden&&Ge.ready&&!Si;Ge.breath.value=0,Ge.simulation.value=e?1:0;for(let t of["eye-left-closure","eye-right-closure"])lt.setExpression(t,0);Lc(sn().expression),$t=!0,!(!Gi&&!Wi)&&(Gi||(Gi=new Worker("physiology-worker.js"),Gi.onmessage=({data:t})=>{if(t.generation!==hm||!Ge.simulation.value)return;(t.closure||Nr?.closure)&&(lt.setExpression("eye-left-closure",t.closure),lt.setExpression("eye-right-closure",t.closure)),Nr=t,Ge.breath.value=t.inspiredLitres*bm;let n=vt("physiology-output");n&&performance.now()-um>=250&&(n.textContent=_m(),um=performance.now()),$t=!0},Gi.onerror=()=>{Gi.terminate(),Gi=null,Wi=!1,Nr=null,Gs(),Or(),vt("status").textContent="Physiology worker unavailable. Fitting room controls are available."}),i&&(Nr=null),Gi.postMessage({generation:++hm,running:e,reset:i,workload:zu,roomC:Vu,time:performance.timeOrigin+performance.now()}))}function Lc(i,e=0){let t=i==="laugh",n=.5+.5*Math.sin(e*15+Math.sin(e*3)),s=Ge?.reaction,r=0,o=0,a=0,c=0,l=0,h=0,f=0;if(s){let g=Op(s,(performance.now()-s.start)/1e3);g?{squint:r,jaw:o,tension:a,brow:c,frown:l,smile:h,side:f}=g:Ge.reaction=null}let u=Ge.grab;if(u?.anchor&&u.mode==="pinch"){let g=Math.min(1,(performance.now()-u.started)/650);r=Math.max(r,g*.48),a=Math.max(a,g*.55),c=Math.max(c,g*.29),l=Math.max(l,g*.21),f=Math.sign(u.anchor.x)}Ge.faceSquint=r;let d=1-Math.max(r,a,c,l);lt.setExpression("eyebrows-left-down",c*(f<0?.59:1)),lt.setExpression("eyebrows-right-down",c*(f>0?.59:1)),lt.setExpression("mouth-depression",l),lt.setExpression("mouth-corner-puller",Math.max(h,d*(t?.75+.2*n:i==="smile"?1:0))),lt.setExpression("mouth-pursing",Math.max(a,i==="purse"?d:0)),lt.setExpression("mouth-open",Math.max(o,t?d*(.18+.47*n):0));for(let[g,x]of[["eye-left-slit",1],["eye-right-slit",-1]])lt.setExpression(g,Math.max(r*(f===-x?.72:1),t?d*(.24+.18*n):0))}function _m(){if(!Nr)return"";let i=Nr;return Math.round(i.heartRate)+" beats/min, "+i.frequency.toFixed(1)+" breaths/min, "+i.ventilation.toFixed(1)+" L/min, "+i.energyKcal.toFixed(2)+" kcal used, "+Math.round(i.heatWatts)+" W heat production. "+i.coreC.toFixed(2)+" C core, "+i.skinC.toFixed(1)+" C skin, "+Math.round(i.sweatGramsPerHour)+" g/h sweat."}function Kb(i){let e=document.createElement("details"),t=document.createElement("summary");t.textContent="Breathing and exercise",e.append(t);let n=document.createElement("label"),s=document.createElement("input");s.type="checkbox",s.checked=Wi,n.append(s," Simulate reference adult");let r=document.createElement("select");r.setAttribute("aria-label","Reference workload");for(let[c,l]of Object.entries({rest:"Rest",moderate:"40% peak oxygen uptake",vigorous:"60% peak oxygen uptake",high:"80% peak oxygen uptake"}))r.add(new Option(l,c));r.value=zu,r.disabled=!Wi;let o=document.createElement("p");o.id="physiology-output",o.textContent=Wi?_m():"",s.onchange=()=>{Wi=s.checked,r.disabled=!Wi,o.textContent="",Gs(!0)},r.onchange=()=>{zu=r.value,Gs()};let a=document.createElement("select");a.setAttribute("aria-label","Room temperature");for(let c of[15,25,35])a.add(new Option(c+" C room",String(c)));a.value=String(Vu),a.onchange=()=>{Vu=Number(a.value),Wi&&Gs()},e.append(n,r,a,o),i.append(e)}function Ou(i,e,t,n){let s=document.createElement("button");return s.className=t,s.textContent=i,s.setAttribute("aria-pressed",String(e)),s.onclick=n,s}function An(i,e=!0){let t=sn().styling;Object.assign(sn(),i),localStorage.setItem("forma-v1",JSON.stringify({version:4,model:Xn,profiles:Vs})),e&&Or();let n=Object.keys(i);if(n.length===1&&["expression","walk","voice"].includes(n[0])){if(n[0]==="voice"&&Ge?.voice.select(sn().voice),n[0]==="walk"&&Ge?.ready&&!Si){let s=Ge.named.Hips,r=s.position.y;At.release(),vm();let o=(s.position.y-r)*(bs?1:.47);St.target.y+=o,xn.position.y+=o,St.update()}lt&&(Lc(sn().expression),$t=!0,gt.shadowMap.needsUpdate=!0);return}if(n.length===1&&n[0]==="styling"&&!Si&&!zr){let s=Object.keys(hc).some(r=>r!=="lipstick"&&t?.[r]!==i.styling[r]);xm(sn(),s);return}if(!Si&&!zr&&n.length&&n.every(s=>s==="hair"||s==="hairColor")){let s=++Pc;wi?.dispose(),wi=null,gt.shadowMap.needsUpdate=!0,$t=!0;let{hair:r,hairColor:o}=sn();requestAnimationFrame(()=>{if(!(s!==Pc||Ic)){try{wi=lm(lt,Ec[r],o)}catch(a){Dc(a)}gt.shadowMap.needsUpdate=!0,$t=!0}});return}wm(n.length===1&&["bustShape","cupLabel","nippleType"].includes(n[0]))}var fm=new Map,Rc="";function Or(){vt("model").value=Xn,document.querySelectorAll("[data-tab]").forEach(h=>h.setAttribute("aria-pressed",h.dataset.tab===Fn));let i=vt("options"),e=sn();i.dataset.view&&fm.set(i.dataset.view,{top:i.scrollTop,left:i.scrollLeft,expanded:[...i.querySelectorAll("details[open] summary")].map(h=>h.textContent)}),i.dataset.view=Xn+"/"+Fn,i.replaceChildren(),vt("look").textContent=Br[e.outfit][0];let t=Fn==="fabric";i.hidden=t,vt("fabric").hidden=!t,vt("rest").hidden=!1,vt("mode-label").textContent=t?"FABRIC LAB":"FITTING ROOM";let n=vt("interaction-mode");n.hidden=t;let s=vt("fabric-tool").value,r=t?s==="slap"?"slap":"pose":n.value;Ge&&(Ge.mode=r);let o={pose:"Drag the model to pose",orbit:"Drag up, down or sideways to orbit",wrist:"Drag a hand up or sideways to bend the wrist",slap:"Tap or swipe the skin to slap",press:"Hold the skin to press, then release",pinch:"Hold skin to pinch, drag to pull the fold, then release"},a={pull:"Drag the fabric to pull",inspect:"Tap the model or fabric for a close-up",slap:"Tap or swipe exposed skin"};if(vt("gesture").innerHTML=(t?a[s]??o[r]:o[r])+(r==="orbit"?"":"<br>Drag the background to orbit"),t)return;let c=document.createElement("div");if(i.append(c),c.className=Fn==="wardrobe"?"cards":"row",Fn==="wardrobe"){let u=function(){c.replaceChildren(),Br.forEach(([x,m,p="original"],_)=>{if(Rc&&Rc!==p)return;let w=Ou(x,e.outfit===_,"card",()=>{An({outfit:_}),i.querySelector('[aria-pressed="true"].card')?.focus({preventScroll:!0})}),b=new Image;b.alt="",b.loading="lazy",b.src="human/previews/clothes-"+m+".webp",w.prepend(b),c.append(w)})},h=document.createElement("div"),f=document.createElement("select");h.className="wardrobe-controls",f.setAttribute("aria-label","Outfit category"),f.add(new Option("All outfits",""));for(let[x,m]of Object.entries(qp))f.add(new Option(m,x));f.value=Rc,f.onchange=()=>{Rc=f.value,u(),i.scrollTop=0};let d=document.createElement("label"),g=document.createElement("input");g.type="checkbox",g.checked=e.shoes!==!1,g.onchange=()=>An({shoes:g.checked},!1),d.append(g," Wear shoes"),d.className="footwear",h.append(f,d),i.prepend(h),u()}else if(Fn==="motion"){for(let[x,m,p]of[["expression","Facial expression",[["neutral","Neutral"],["smile","Smile"],["laugh","Laugh"],["purse","Purse lips"]]],["voice","Voice",Object.entries(uu).map(([_,w])=>[_,w.name])],["walk","Movement",[["stand","Stand"],["walk","Walk in place"],["sit","Sit on chair"]]]]){let _=document.createElement("label"),w=document.createElement("select");_.append(m,w),c.append(_),c.className="styling-options";for(let[b,A]of p)w.add(new Option(A,b));w.value=e[x]??(x==="voice"?{female:"aura",mira:"ciciMedium",ada:"ciciMature"}[Xn]:p[0][0]),w.onchange=()=>An({[x]:w.value},!1)}let h=document.createElement("label"),f=document.createElement("input");f.type="checkbox",f.checked=Ge?.voiceEnabled!==!1,f.onchange=()=>{Ge.voiceEnabled=f.checked,f.checked||Ge.voice?.pause()},h.append("Touch voice",f),c.append(h);let u=document.createElement("details"),d=document.createElement("summary"),g=document.createElement("p");d.textContent="Voice credits",g.style.whiteSpace="pre-wrap",g.style.overflowWrap="anywhere",u.append(d,g),u.ontoggle=async()=>{if(!(!u.open||g.textContent))try{let x=await fetch("licenses/RecordedVoices.txt");if(!x.ok)throw new Error("Voice credits unavailable");g.textContent=await x.text()}catch{g.textContent="Voice credits are unavailable."}},i.append(u)}else if(Fn==="styling"){c.className="styling-options";for(let[h,[f,...u]]of Object.entries(hc)){let d=document.createElement("label"),g=document.createElement("select");d.append(f,g),c.append(d),g.add(new Option("None",""));for(let x of u)g.add(new Option(x,x));g.value=e.styling?.[h]??"",g.onchange=()=>An({styling:{...e.styling,[h]:g.value}},!1)}}else if(Fn==="hair"){let h=document.createElement("select");h.setAttribute("aria-label","Hairstyle");for(let[d,g]of Object.entries(Fu)){let x=document.createElement("optgroup");x.label=d;for(let m of Object.keys(g))x.append(new Option(m,m));h.append(x)}h.value=e.hair,h.onchange=()=>An({hair:h.value}),c.append(h);let f=document.createElement("label"),u=document.createElement("input");u.type="color",u.value=e.hairColor,u.onchange=()=>An({hairColor:u.value}),f.append("Hair color ",u),i.append(f)}else if(Fn==="skin")mm.forEach(([h,,,f],u)=>{let d=Ou(h,e.tone===u,"tone",()=>An({tone:u}));d.style.setProperty("--swatch",f),d.prepend(document.createElement("i")),c.append(d)});else{for(let[f,[u,d]]of Object.entries(cm))c.append(Ou(f,e.muscle===u&&e.weight===d,"pill",()=>An({muscle:u,weight:d})));np(i,e,An);for(let[f,u]of Object.entries({muscle:"Muscle",weight:"Body mass",waist:"Waist",shoulders:"Shoulders",height:"Height"})){let d=document.createElement("label");d.className="slider",d.append(u);let g=document.createElement("input");g.type="range",g.min=0,g.max=100,g.value=Math.round(e[f]*100);let x=document.createElement("output");x.textContent=g.value,g.oninput=()=>{x.textContent=g.value,An({[f]:g.value/100},!1),(f==="muscle"||f==="weight")&&c.querySelectorAll("button").forEach(m=>{let[p,_]=cm[m.textContent];m.setAttribute("aria-pressed",e.muscle===p&&e.weight===_)})},d.append(g,x),i.append(d)}Kb(i);let h=pm(Xn,e);for(let[f,u]of Object.entries(dm)){let d=document.createElement("details"),g=document.createElement("summary");g.textContent=f,d.append(g);for(let x of u){let m=document.createElement("label"),p=document.createElement("input"),_=document.createElement("output");m.className="slider",p.type="range",p.min=-100,p.max=100,p.value=Math.round(h[x]*100),_.value=p.value,p.oninput=()=>{_.value=p.value,An({sculpt:{...e.sculpt,[x]:Number(p.value)/100}},!1)},m.append(Zb[x],p,_),d.append(m)}if(f==="Legs and feet"){let x=document.createElement("label"),m=document.createElement("input");m.type="checkbox",m.checked=e.shoes!==!1,m.onchange=()=>An({shoes:m.checked},!1),x.append(m," Wear shoes"),d.append(x)}i.append(d)}}let l=fm.get(i.dataset.view);for(let h of i.querySelectorAll("details"))h.open=l?.expanded.includes(h.querySelector("summary").textContent)??!1;i.scrollTop=l?.top??0,i.scrollLeft=l?.left??0}function Gu(){if(!lt||zr)return;let{height:i,headY:e}=lt.metrics(),n=(bs?i*.32:i*1.23)/(2*Math.tan(pe.degToRad(xn.fov/2)))/Math.min(1,xn.aspect*1.7);St.target.set(0,bs?e-.09:(i+(Mi?.standing?Ge.named.Hips.position.y-Mi.standing.hipY:0))*.47,0),xn.position.copy(St.target).add(new F(.12,.045,1).normalize().multiplyScalar(n)),St.update(),$t=!0}async function wm(i=!1){if(Pc++,Yo=!0,!(!lt||Si)){Si=!0;try{for(;Yo;){Yo=!1;let e={...sn()},t=Xn,n=_s[t].sex,[,s,r]=mm[e.tone];Ge.ready&&(Mi.stand(Ge),Ge.capturePose()),Ge.suspend(),Gs(t!==Cc),At.detach(),ym();let o=Br[e.outfit][1],a=Iu[o],c=Lu[o],l=Ec[e.hair];if(Ic)return;if(Yo)continue;i||(wi?.dispose(),wi=null),i=!1;let h=tp(e);if(await lt.setConfig({gender:0,hair:null,longBob:!1,hairColor:e.hairColor,skin:"young_"+s+"_"+n,skinTint:r,clothes:[...a||c?[]:[o],...e.shoes===!1?[]:["shoes01"]],muscle:e.muscle,weight:e.weight,height:e.height,detail:{...pm(t,e),...h,waist:e.waist*2-1,shoulders:e.shoulders*2-1}}),Ic)return;if(Yo)continue;(a||c)&&(Hi=c?Qp(lt,c):Wp(lt,a),lt.group.add(Hi));let f=lt.bodySurface.mesh,u=new Ni(f.geometry.attributes.position.array,lt.bodySurface.indices,.008),d=new Float32Array(3);for(let g of lt.group.children.filter(x=>x.name.startsWith("clothes-")&&x.name!=="clothes-shoes01")){let x=g.geometry.attributes.position;Kd(lt,g,h.bustExpansion);let m=lt.relaxBustFabric(g),p=lt.fitClothProfile(g),_=lt.metrics().height,w=h.bustExpansion;for(let b=0;b<x.count;b++){let A=x.getX(b),y=x.getY(b),E=x.getZ(b),v=a||c?0:.065*w*Math.max(0,1-((Math.abs(A)/_-.09)/.05)**2-((y/_-.7)/.07)**2)*pe.smoothstep(E,0,.07),M=g.geometry.userData.topPanel?.[b]&&w>0?.008*pe.smoothstep(E,.055,.135)*Math.max(0,1-((Math.abs(A)/_-.057)/.055)**2-((y/_-.7)/.066)**2):0,P=g.geometry.userData.topPanel?.[b]?.012*(1-pe.smoothstep(y/_,.542,.583)):0;y-=P*1.2;let C=.014+P+v+M+(a?.008:.014)*(m?.[b]??0)+(p?.[b]??0);for(let S=0;S<12;S++){let R=u.sample(A,y,E,d),I=Math.hypot(...d);if(R>=C||I<.01)break;let D=Math.min(.025,(C-R)/I)/I;A+=d[0]*D,y+=d[1]*D,E+=d[2]*D}x.setXYZ(b,A,y,E)}a&&g===Hi&&Xp(g,u),x.needsUpdate=!0,lt.updateGarmentNormals(g)}wi??=Nu(lt,l,e.hairColor),xm(e),bm=em(lt),Ge.refit(Cc===t),Ge.voice.select(e.voice??{female:"aura",mira:"ciciMedium",ada:"ciciMature"}[t]),vm(),(zr||bs&&Cc!==t)&&(zr=!1,Gu()),Cc=t,gt.shadowMap.needsUpdate=!0,$t=!0,vt("status").textContent="",await new Promise(requestAnimationFrame)}At.attach(Xn+"/"+sn().outfit,Fn==="fabric"),At.session&&(At.session.cloth.seat=Mi.seat)}catch(e){Dc(e)}finally{Si=!1,Gs()}}}function Dc(i){console.error(i),vt("status").textContent=/webgl|graphics context/i.test(String(i))?"The studio needs WebGL 2. Check graphics acceleration or update your browser or Android WebView. ":"The 3D view could not load. ";let e=document.createElement("button");e.textContent="Retry",e.onclick=()=>location.reload(),vt("status").append(e)}async function Qb(){let i=vt("model");i.replaceChildren(...Object.entries(_s).map(([w,b])=>new Option(b.name,w)));let e=new URLSearchParams(location.search).get("model");Object.hasOwn(_s,e)&&(Xn=e),i.onchange=w=>{history.replaceState(null,"",location.pathname),Xn=w.target.value,An({})},Or();let t=document.querySelector(".drawer");function n(w){t.classList.toggle("folded",w),vt("collapse").textContent=w?"+":"\u2212",vt("collapse").setAttribute("aria-expanded",String(!w)),vt("collapse").setAttribute("aria-label",(w?"Expand":"Collapse")+" customization panel")}vt("collapse").onclick=()=>n(!t.classList.contains("folded")),document.querySelectorAll("[data-tab]").forEach(w=>w.onclick=()=>{n(!1),Fn!==w.dataset.tab&&(Fn=w.dataset.tab,Or(),At&&(Ge.release(),At.release(),Si||At.attach(Xn+"/"+sn().outfit,Fn==="fabric"),At.session&&(At.session.cloth.seat=Mi.seat),$t=!0))});let s=vt("mount");gt=new tc({antialias:!0,alpha:!0,powerPreference:"high-performance"}),gt.setPixelRatio(Math.min(devicePixelRatio,1.8)),gt.toneMapping=Mo,gt.toneMappingExposure=.82,s.append(gt.domElement),gt.domElement.tabIndex=0,gt.domElement.setAttribute("aria-label","Interactive model viewport"),gt.domElement.addEventListener("webglcontextlost",w=>{w.preventDefault(),gt.setAnimationLoop(null),Dc(new Error("Graphics context lost"))}),gt.shadowMap.enabled=!0,gt.shadowMap.autoUpdate=!1,gt.shadowMap.type=Us,kn=new Ls,xn=new tn(29,1,.035,40);let r=new Cr(gt),o;try{let w=await new dc().loadAsync("human/studio_small_08_1k.hdr");try{o=r.fromEquirectangular(w)}finally{w.dispose()}kn.environmentIntensity=.56}catch(w){console.warn("Using procedural room lighting",w);let b=new pc;o=r.fromScene(b,.04),b.dispose(),kn.environmentIntensity=.32}finally{r.dispose()}kn.environment=o.texture;for(let[w,b,A]of[[16771795,2.15,[3.6,3.1,2.4]],[14543615,1.45,[-2,3,-2]]]){let y=new _o(w,b);y.position.set(...A),kn.add(y),b>2&&(y.castShadow=!0,y.target.position.y=.85,kn.add(y.target),Object.assign(y.shadow.camera,{left:-1.25,right:1.25,top:1.25,bottom:-1.25,near:.1,far:8}),y.shadow.camera.updateProjectionMatrix(),y.shadow.mapSize.set(1536,1536),y.shadow.normalBias=.0016)}kn.add(new xo(16775403,10919052,.36));let a=new dt(new lo(.68,.7,.035,96),new Xt({color:12894125,roughness:.88}));a.position.y=-.0175,a.receiveShadow=!0,kn.add(a),St=new fc(xn,gt.domElement),St.minDistance=.14,St.maxDistance=8,St.maxPolarAngle=Math.PI*.91,St.minPolarAngle=Math.PI*.065,St.autoRotateSpeed=1.3,St.addEventListener("change",()=>$t=!0),vt("spin").onclick=()=>{St.autoRotate=!St.autoRotate,vt("spin").setAttribute("aria-pressed",St.autoRotate)};for(let[w,b]of[["tilt-up",-.29],["tilt-down",.29]])vt(w).onclick=()=>{let A=xn.position.clone().sub(St.target),y=new vi().setFromVector3(A);y.phi=pe.clamp(y.phi+b,St.minPolarAngle,St.maxPolarAngle),xn.position.setFromSpherical(y).add(St.target),St.update()};vt("rest").onclick=()=>{Ge?.ready&&(sn().walk!=="stand"&&An({walk:"stand"}),Ge.reset(),Lc(sn().expression),gt.shadowMap.needsUpdate=!0,$t=!0)},vt("focus").onclick=()=>{bs=!bs,vt("focus").textContent=bs?"\u2299 Full body":"\u2299 Close-up",Gu()},vt("reset").onclick=()=>{bs=!1,St.autoRotate=!1,vt("spin").setAttribute("aria-pressed","false"),vt("focus").textContent="\u2299 Close-up",Gu()};let c=new ResizeObserver(()=>{gt.setSize(s.clientWidth,s.clientHeight),xn.aspect=s.clientWidth/s.clientHeight,xn.updateProjectionMatrix(),$t=!0});c.observe(s);let l=new F,h=performance.now()+4e3,f=0,u=matchMedia("(prefers-reduced-motion: reduce)"),d=0,g=0,x=0,m=null,p=!1;gt.setAnimationLoop(w=>{let b=(w-g)/1e3,A=Math.min(.05,b);g=w;let y=St.autoRotate&&!!wi,E=At?.active&&At.session&&!At.session.paused||Ge?.simulation.value,v=Ge?.ready&&!Si&&!document.hidden;if(v&&!Ge.simulation.value){let te=(w-h)/1e3,H=u.matches||te<0||te>.21?0:te<.075?pe.smoothstep(te,0,.075):1-pe.smoothstep(te,.075,.21);te>.21&&(h=w+2900+Math.random()*3600),H!==f&&(f=H,lt.setExpression("eye-left-closure",f),lt.setExpression("eye-right-closure",f),$t=!0)}else f=0;let M=v&&sn().walk==="walk"&&!Ge.grab&&!At?.session?.cloth.handles.size,P=v&&Ge.seat&&!Ge.grab&&!At?.session?.cloth.handles.size,C=v&&sn().expression==="laugh",S=E||y||M||P||C;if(S&&m===null&&(m=gt.getPixelRatio()),!S&&m!==null&&(gt.setPixelRatio(m),m=null,p=!1,x=0,$t=!0),S&&!document.hidden&&(x=b>.036?x+1:Math.max(0,x-2),x>=16)){let te=gt.getPixelRatio(),H=Math.min(1,m);y&&(p=!0),te>H&&gt.setPixelRatio(Math.max(H,te-.25)),x=0,$t=!0}St.update(A),a.visible=xn.position.y>=a.position.y;let R=Ge?.tick(A,b);wi?.setClose(!p&&xn.position.distanceTo(St.target)<1.65);let I=At?.tick(A,w,Ge),D=Ge?.grab?.mode==="pinch"&&!!Ge.grab.anchor,L=v&&(!!Ge.reaction||D||Ge.faceSquint>0);(C||L)&&Lc(sn().expression,w*.001),M&&(d+=A*5.3,Ge.previewWalk(d));let k=P&&Ge.previewSeat(w*.001);At?.session?.previewWalk(M||k);let O=At?.settings.wind??0,B=pe.degToRad(At?.settings.direction??0),V=O>1?1+.14*Math.sin(w*.0023)+.07*Math.sin(w*.0041):1;l.set(Math.cos(B),0,Math.sin(B)).multiplyScalar(O*V);let X=v&&wi?.tick(A,l);(M||k||C||L||R||X||I||Ge?.simulation.value)&&(gt.shadowMap.needsUpdate=!0,$t=!0),$t&&!Si&&!zr&&(gt.render(kn,xn),$t=!1),M&&Ge.endWalkPreview(),k&&Ge.endSeatPreview()});let _=await Np("human");lt=new xc(_),kn.add(lt.group),Ge=new wc(lt,xn,gt.domElement,St,()=>{St.autoRotate=!1,vt("spin").setAttribute("aria-pressed","false")}),lt.bodySurface.mesh.castShadow=!0,lt.bodySurface.mesh.receiveShadow=!0,At=new Tc(lt,kn,xn,St,gt.domElement,()=>{gt.shadowMap.needsUpdate=!0,$t=!0},()=>vt("reset").click()),Ge.blockPose=()=>At.pulling||At.inspecting,Ge.clothMesh=()=>At.session?.mesh,Ge.garmentHit=w=>At.session.garmentHit(w),Mi=new cc(kn),vt("interaction-mode").onchange=()=>{Ge.release(),Or()},vt("fabric-tool").onchange=()=>{At.release(),Ge.release(),Or()},document.addEventListener("visibilitychange",()=>Gs()),window.addEventListener("pagehide",w=>{if(!w.persisted){Ic=!0,Pc++,Gi?.terminate(),gt.setAnimationLoop(null),c.disconnect(),At.dispose(),Mi.dispose(),Ge.dispose(),St.dispose(),wi?.dispose(),Bu?.(),ym(),lt.dispose(),a.geometry.dispose(),a.material.dispose(),o.dispose();for(let b of _.textureCache.values())b.then(A=>A.dispose(),()=>{});kn.traverse(b=>b.shadow?.dispose()),gt.dispose()}}),await wm()}Qb().catch(Dc);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
