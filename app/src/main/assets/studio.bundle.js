(()=>{var us={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},fs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},id=0,Bh=1,sd=2;var Fs=1,rd=2,Tr=3,ei=0,sn=1,It=2,bi=0,Is=1,Oh=2,zh=3,Vh=4,od=5;var is=100,ad=101,ld=102,cd=103,hd=104,ud=200,fd=201,dd=202,pd=203,Da=204,ka=205,md=206,gd=207,vd=208,xd=209,yd=210,bd=211,_d=212,wd=213,Md=214,Ua=0,Fa=1,Na=2,Ls=3,Ba=4,Oa=5,za=6,Va=7,xl=0,Sd=1,Ad=2,ri=0,Gh=1,Hh=2,Wh=3,Ro=4,qh=5,Xh=6,Yh=7,Ah="attached",Td="detached",Zh=300,ds=301,Ns=302,yl=303,bl=304,Po=306,ti=1e3,Wn=1001,Ga=1002,Kt=1003,Ed=1004;var Io=1005;var Pt=1006,_l=1007;var Fn=1008;var Mn=1009,jh=1010,$h=1011,Er=1012,wl=1013,oi=1014,Qt=1015,Sn=1016,Ml=1017,Sl=1018,Cr=1020,Jh=35902,Kh=35899,Qh=1021,eu=1022,gn=1023,mi=1026,ps=1027,Al=1028,Tl=1029,ms=1030,El=1031;var Cl=1033,Lo=33776,Do=33777,ko=33778,Uo=33779,Rl=35840,Pl=35841,Il=35842,Ll=35843,Dl=36196,kl=37492,Ul=37496,Fl=37488,Nl=37489,Fo=37490,Bl=37491,Ol=37808,zl=37809,Vl=37810,Gl=37811,Hl=37812,Wl=37813,ql=37814,Xl=37815,Yl=37816,Zl=37817,jl=37818,$l=37819,Jl=37820,Kl=37821,Ql=36492,ec=36494,tc=36495,nc=36283,ic=36284,No=36285,sc=36286;var ro=2300,Ha=2301,La=2302,Th=2303,Eh=2400,Ch=2401,Rh=2402;var Cd=3200,tu=3201;var Bo=0,Rd=1,Bi="",tn="srgb",Ds="srgb-linear",oo="linear",St="srgb";var Rs=7680;var Ph=519,Pd=512,Id=513,Ld=514,rc=515,Dd=516,kd=517,oc=518,Ud=519,Ih=35044,ac=35048;var nu="300 es",Qn=2e3,hr=2001;function Zm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function jm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fd(){let i=ur("canvas");return i.style.display="block",i}var yf={},fr=null;function iu(...i){let e="THREE."+i.shift();fr?fr("log",e,...i):console.log(e,...i)}function Nd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=Nd(i);let e="THREE."+i.shift();if(fr)fr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=Nd(i);let e="THREE."+i.shift();if(fr)fr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ps(...i){let e=i.join(" ");e in yf||(yf[e]=!0,Ge(...i))}function Bd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Od={[Ua]:Fa,[Na]:za,[Ba]:Va,[Ls]:Oa,[Fa]:Ua,[za]:Na,[Va]:Ba,[Oa]:Ls},ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bf=1234567,to=Math.PI/180,dr=180/Math.PI;function Bs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function su(i,e){return(i%e+e)%e}function $m(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Jm(i,e,t){return i!==e?(t-i)/(e-i):0}function no(i,e,t){return(1-t)*i+t*e}function Km(i,e,t,n){return no(i,e,1-Math.exp(-t*n))}function Qm(i,e=1){return e-Math.abs(su(i,e*2)-e)}function e0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function t0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function n0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function i0(i,e){return i+Math.random()*(e-i)}function s0(i){return i*(.5-Math.random())}function r0(i){i!==void 0&&(bf=i);let e=bf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function o0(i){return i*to}function a0(i){return i*dr}function l0(i){return(i&i-1)===0&&i!==0}function c0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function h0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function u0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*f,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ar(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function fn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var ge={DEG2RAD:to,RAD2DEG:dr,generateUUID:Bs,clamp:st,euclideanModulo:su,mapLinear:$m,inverseLerp:Jm,lerp:no,damp:Km,pingpong:Qm,smoothstep:e0,smootherstep:t0,randInt:n0,randFloat:i0,randFloatSpread:s0,seededRandom:r0,degToRad:o0,radToDeg:a0,isPowerOfTwo:l0,ceilPowerOfTwo:c0,floorPowerOfTwo:h0,setQuaternionFromProperEuler:u0,normalize:fn,denormalize:ar},Se=class i{static{i.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ct=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],g=r[o+2],y=r[o+3];if(f!==y||c!==u||l!==d||h!==g){let m=c*u+l*d+h*g+f*y;m<0&&(u=-u,d=-d,g=-g,y=-y,m=-m);let p=1-a;if(m<.9995){let b=Math.acos(m),M=Math.sin(b);p=Math.sin(p*b)/M,a=Math.sin(a*b)/M,c=c*p+u*a,l=l*p+d*a,h=h*p+g*a,f=f*p+y*a}else{c=c*p+u*a,l=l*p+d*a,h=h*p+g*a,f=f*p+y*a;let b=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=b,l*=b,h*=b,f*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*f+c*d-l*u,e[t+1]=c*g+h*u+l*f-a*d,e[t+2]=l*g+h*d+a*u-c*f,e[t+3]=h*g-a*f-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"YZX":this._x=u*h*f+l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f-u*d*g;break;case"XZY":this._x=u*h*f-l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f+u*d*g;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{static{i.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_f.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_f.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jc.copy(this).projectOnVector(e),this.sub(Jc)}reflect(e){return this.sub(Jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jc=new F,_f=new ct,je=class i{static{i.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],y=s[0],m=s[3],p=s[6],b=s[1],M=s[4],x=s[7],T=s[2],w=s[5],C=s[8];return r[0]=o*y+a*b+c*T,r[3]=o*m+a*M+c*w,r[6]=o*p+a*x+c*C,r[1]=l*y+h*b+f*T,r[4]=l*m+h*M+f*w,r[7]=l*p+h*x+f*C,r[2]=u*y+d*b+g*T,r[5]=u*m+d*M+g*w,r[8]=u*p+d*x+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,u=a*c-h*r,d=l*r-o*c,g=t*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=f*y,e[1]=(s*l-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=u*y,e[4]=(h*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(n*c-l*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Ps("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kc.makeScale(e,t)),this}rotate(e){return Ps("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kc.makeRotation(-e)),this}translate(e,t){return Ps("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kc=new je,wf=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mf=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function f0(){let i={enabled:!0,workingColorSpace:Ds,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===St&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ps("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ps("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ds]:{primaries:e,whitePoint:n,transfer:oo,toXYZ:wf,fromXYZ:Mf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:n,transfer:St,toXYZ:wf,fromXYZ:Mf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}var dt=f0();function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ys,Wa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ys===void 0&&(Ys=ur("canvas")),Ys.width=e.width,Ys.height=e.height;let s=Ys.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ki(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ki(t[n]/255)*255):t[n]=ki(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},d0=0,pr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qc(s[o].image)):r.push(Qc(s[o]))}else r=Qc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Qc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var p0=0,eh=new F,dn=class i extends ni{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Wn,s=Wn,r=Pt,o=Fn,a=gn,c=Mn,l=i.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=Bs(),this.name="",this.source=new pr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(eh).x}get height(){return this.source.getSize(eh).y}get depth(){return this.source.getSize(eh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ti:e.x=e.x-Math.floor(e.x);break;case Wn:e.x=e.x<0?0:1;break;case Ga:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ti:e.y=e.y-Math.floor(e.y);break;case Wn:e.y=e.y<0?0:1;break;case Ga:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Zh;dn.DEFAULT_ANISOTROPY=1;var at=class i{static{i.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],g=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,x=(d+1)/2,T=(p+1)/2,w=(h+u)/4,C=(f+y)/4,v=(g+m)/4;return M>x&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=C/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=v/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=C/r,s=v/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(f-y)/b,this.z=(u-h)/b,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qa=class extends ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new dn(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new pr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends qa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ao=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xa=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qe=class i{static{i.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,h,f,u,d,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,f,u,d,g,y,m)}set(e,t,n,s,r,o,a,c,l,h,f,u,d,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Zs.setFromMatrixColumn(e,0).length(),r=1/Zs.setFromMatrixColumn(e,1).length(),o=1/Zs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,g=a*h,y=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=d+g*l,t[5]=u-y*l,t[9]=-a*c,t[2]=y-u*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,d=c*f,g=l*h,y=l*f;t[0]=u+y*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=y+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,d=c*f,g=l*h,y=l*f;t[0]=u-y*a,t[4]=-o*f,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=y-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,d=o*f,g=a*h,y=a*f;t[0]=c*h,t[4]=g*l-d,t[8]=u*l+y,t[1]=c*f,t[5]=y*l+u,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,d=o*l,g=a*c,y=a*l;t[0]=c*h,t[4]=y-u*f,t[8]=g*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*f+g,t[10]=u-y*f}else if(e.order==="XZY"){let u=o*c,d=o*l,g=a*c,y=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+y,t[5]=o*h,t[9]=d*f-g,t[2]=g*f-d,t[6]=a*h,t[10]=y*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(m0,e,g0)}lookAt(e,t,n){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Ji.crossVectors(n,Rn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Ji.crossVectors(n,Rn)),Ji.normalize(),la.crossVectors(Rn,Ji),s[0]=Ji.x,s[4]=la.x,s[8]=Rn.x,s[1]=Ji.y,s[5]=la.y,s[9]=Rn.y,s[2]=Ji.z,s[6]=la.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],y=n[6],m=n[10],p=n[14],b=n[3],M=n[7],x=n[11],T=n[15],w=s[0],C=s[4],v=s[8],S=s[12],_=s[1],E=s[5],A=s[9],P=s[13],I=s[2],L=s[6],D=s[10],U=s[14],z=s[3],G=s[7],W=s[11],Z=s[15];return r[0]=o*w+a*_+c*I+l*z,r[4]=o*C+a*E+c*L+l*G,r[8]=o*v+a*A+c*D+l*W,r[12]=o*S+a*P+c*U+l*Z,r[1]=h*w+f*_+u*I+d*z,r[5]=h*C+f*E+u*L+d*G,r[9]=h*v+f*A+u*D+d*W,r[13]=h*S+f*P+u*U+d*Z,r[2]=g*w+y*_+m*I+p*z,r[6]=g*C+y*E+m*L+p*G,r[10]=g*v+y*A+m*D+p*W,r[14]=g*S+y*P+m*U+p*Z,r[3]=b*w+M*_+x*I+T*z,r[7]=b*C+M*E+x*L+T*G,r[11]=b*v+M*A+x*D+T*W,r[15]=b*S+M*P+x*U+T*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],g=e[3],y=e[7],m=e[11],p=e[15],b=c*d-l*u,M=a*d-l*f,x=a*u-c*f,T=o*d-l*h,w=o*u-c*h,C=o*f-a*h;return t*(y*b-m*M+p*x)-n*(g*b-m*T+p*w)+s*(g*M-y*T+p*C)-r*(g*x-y*w+m*C)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],g=e[12],y=e[13],m=e[14],p=e[15],b=t*a-n*o,M=t*c-s*o,x=t*l-r*o,T=n*c-s*a,w=n*l-r*a,C=s*l-r*c,v=h*y-f*g,S=h*m-u*g,_=h*p-d*g,E=f*m-u*y,A=f*p-d*y,P=u*p-d*m,I=b*P-M*A+x*E+T*_-w*S+C*v;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/I;return e[0]=(a*P-c*A+l*E)*L,e[1]=(s*A-n*P-r*E)*L,e[2]=(y*C-m*w+p*T)*L,e[3]=(u*w-f*C-d*T)*L,e[4]=(c*_-o*P-l*S)*L,e[5]=(t*P-s*_+r*S)*L,e[6]=(m*x-g*C-p*M)*L,e[7]=(h*C-u*x+d*M)*L,e[8]=(o*A-a*_+l*v)*L,e[9]=(n*_-t*A-r*v)*L,e[10]=(g*w-y*x+p*b)*L,e[11]=(f*x-h*w-d*b)*L,e[12]=(a*S-o*E-c*v)*L,e[13]=(t*E-n*S+s*v)*L,e[14]=(y*M-g*T-m*b)*L,e[15]=(h*T-f*M+u*b)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,f=a+a,u=r*l,d=r*h,g=r*f,y=o*h,m=o*f,p=a*f,b=c*l,M=c*h,x=c*f,T=n.x,w=n.y,C=n.z;return s[0]=(1-(y+p))*T,s[1]=(d+x)*T,s[2]=(g-M)*T,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(u+p))*w,s[6]=(m+b)*w,s[7]=0,s[8]=(g+M)*C,s[9]=(m-b)*C,s[10]=(1-(u+y))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Zs.set(s[0],s[1],s[2]).length(),a=Zs.set(s[4],s[5],s[6]).length(),c=Zs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),$n.copy(this);let l=1/o,h=1/a,f=1/c;return $n.elements[0]*=l,$n.elements[1]*=l,$n.elements[2]*=l,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=f,$n.elements[9]*=f,$n.elements[10]*=f,t.setFromRotationMatrix($n),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Qn,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),g,y;if(c)g=r/(o-r),y=o*r/(o-r);else if(a===Qn)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===hr)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Qn,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),g,y;if(c)g=1/(o-r),y=o/(o-r);else if(a===Qn)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===hr)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zs=new F,$n=new qe,m0=new F(0,0,0),g0=new F(1,1,1),Ji=new F,la=new F,Rn=new F,Sf=new qe,Af=new ct,_n=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Af.setFromEuler(this),this.setFromQuaternion(Af,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},v0=0,Tf=new F,js=new ct,Ei=new qe,ca=new F,Yr=new F,x0=new F,y0=new ct,Ef=new F(1,0,0),Cf=new F(0,1,0),Rf=new F(0,0,1),Pf={type:"added"},b0={type:"removed"},$s={type:"childadded",child:null},th={type:"childremoved",child:null},Wt=class i extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new _n,n=new ct,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new je}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(Ef,e)}rotateY(e){return this.rotateOnAxis(Cf,e)}rotateZ(e){return this.rotateOnAxis(Rf,e)}translateOnAxis(e,t){return Tf.copy(e).applyQuaternion(this.quaternion),this.position.add(Tf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ef,e)}translateY(e){return this.translateOnAxis(Cf,e)}translateZ(e){return this.translateOnAxis(Rf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ca.copy(e):ca.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Yr,ca,this.up):Ei.lookAt(ca,Yr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),js.setFromRotationMatrix(Ei),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pf),$s.child=e,this.dispatchEvent($s),$s.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(b0),th.child=e,this.dispatchEvent(th),th.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pf),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,e,x0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,y0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Wt.DEFAULT_UP=new F(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},_0={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&u>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new In;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},ha={h:0,s:0,l:0};function nh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=su(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=nh(o,r,e+1/3),this.g=nh(o,r,e),this.b=nh(o,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=tn){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let n=zd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return dt.workingToColorSpace(an.copy(this),e),Math.round(st(an.r*255,0,255))*65536+Math.round(st(an.g*255,0,255))*256+Math.round(st(an.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(an.copy(this),t);let n=an.r,s=an.g,r=an.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=tn){dt.workingToColorSpace(an.copy(this),e);let t=an.r,n=an.g,s=an.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ki),this.setHSL(Ki.h+e,Ki.s+t,Ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ki),e.getHSL(ha);let n=no(Ki.h,ha.h,t),s=no(Ki.s,ha.s,t),r=no(Ki.l,ha.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new He;He.NAMES=zd;var ks=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jn=new F,Ci=new F,ih=new F,Ri=new F,Js=new F,Ks=new F,If=new F,sh=new F,rh=new F,oh=new F,ah=new at,lh=new at,ch=new at,pi=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Jn.subVectors(e,t),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Jn.subVectors(s,t),Ci.subVectors(n,t),ih.subVectors(e,t);let o=Jn.dot(Jn),a=Jn.dot(Ci),c=Jn.dot(ih),l=Ci.dot(Ci),h=Ci.dot(ih),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ri.x),c.addScaledVector(o,Ri.y),c.addScaledVector(a,Ri.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return ah.setScalar(0),lh.setScalar(0),ch.setScalar(0),ah.fromBufferAttribute(e,t),lh.fromBufferAttribute(e,n),ch.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ah,r.x),o.addScaledVector(lh,r.y),o.addScaledVector(ch,r.z),o}static isFrontFacing(e,t,n,s){return Jn.subVectors(n,t),Ci.subVectors(e,t),Jn.cross(Ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Jn.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Js.subVectors(s,n),Ks.subVectors(r,n),sh.subVectors(e,n);let c=Js.dot(sh),l=Ks.dot(sh);if(c<=0&&l<=0)return t.copy(n);rh.subVectors(e,s);let h=Js.dot(rh),f=Ks.dot(rh);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Js,o);oh.subVectors(e,r);let d=Js.dot(oh),g=Ks.dot(oh);if(g>=0&&d<=g)return t.copy(r);let y=d*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Ks,a);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return If.subVectors(r,s),a=(f-h)/(f-h+(d-g)),t.copy(s).addScaledVector(If,a);let p=1/(m+y+u);return o=y*p,a=u*p,t.copy(n).addScaledVector(Js,o).addScaledVector(Ks,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nt=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ua.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(e.matrixWorld),this.union(ua)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zr),fa.subVectors(this.max,Zr),Qs.subVectors(e.a,Zr),er.subVectors(e.b,Zr),tr.subVectors(e.c,Zr),Qi.subVectors(er,Qs),es.subVectors(tr,er),As.subVectors(Qs,tr);let t=[0,-Qi.z,Qi.y,0,-es.z,es.y,0,-As.z,As.y,Qi.z,0,-Qi.x,es.z,0,-es.x,As.z,0,-As.x,-Qi.y,Qi.x,0,-es.y,es.x,0,-As.y,As.x,0];return!hh(t,Qs,er,tr,fa)||(t=[1,0,0,0,1,0,0,0,1],!hh(t,Qs,er,tr,fa))?!1:(da.crossVectors(Qi,es),t=[da.x,da.y,da.z],hh(t,Qs,er,tr,fa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pi=[new F,new F,new F,new F,new F,new F,new F,new F],Kn=new F,ua=new Nt,Qs=new F,er=new F,tr=new F,Qi=new F,es=new F,As=new F,Zr=new F,fa=new F,da=new F,Ts=new F;function hh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ts.fromArray(i,r);let a=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),c=e.dot(Ts),l=t.dot(Ts),h=n.dot(Ts);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Di=w0();function w0(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function M0(i){Math.abs(i)>65504&&Ge("DataUtils.toHalfFloat(): Value out of range."),i=st(i,-65504,65504),Di.floatView[0]=i;let e=Di.uint32View[0],t=e>>23&511;return Di.baseTable[t]+((e&8388607)>>Di.shiftTable[t])}function S0(i){let e=i>>10;return Di.uint32View[0]=Di.mantissaTable[Di.offsetTable[e]+(i&1023)]+Di.exponentTable[e],Di.floatView[0]}var ss=class{static toHalfFloat(e){return M0(e)}static fromHalfFloat(e){return S0(e)}},Ht=new F,pa=new Se,A0=0,pt=class extends ni{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:A0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ih,this.updateRanges=[],this.gpuType=Qt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.applyMatrix3(e),this.setXY(t,pa.x,pa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ar(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=fn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ar(t,this.array)),t}setX(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ar(t,this.array)),t}setY(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ar(t,this.array)),t}setZ(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ar(t,this.array)),t}setW(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),n=fn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),n=fn(n,this.array),s=fn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),n=fn(n,this.array),s=fn(s,this.array),r=fn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ih&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var ii=class extends pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var lo=class extends pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},T0=new Nt,jr=new F,uh=new F,pn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):T0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jr.subVectors(e,this.center);let t=jr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(jr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jr.copy(e.center).add(uh)),this.expandByPoint(jr.copy(e.center).sub(uh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},E0=0,Hn=new qe,fh=new Wt,nr=new F,Pn=new Nt,$r=new Nt,Jt=new F,wt=class i extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zm(e)?lo:ii)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return fh.lookAt(e),fh.updateMatrix(),this.applyMatrix4(fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];$r.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(Pn.min,$r.min),Pn.expandByPoint(Jt),Jt.addVectors(Pn.max,$r.max),Pn.expandByPoint(Jt)):(Pn.expandByPoint($r.min),Pn.expandByPoint($r.max))}Pn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Jt.fromBufferAttribute(a,l),c&&(nr.fromBufferAttribute(e,l),Jt.add(nr)),s=Math.max(s,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new pt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[];for(let v=0;v<n.count;v++)a[v]=new F,c[v]=new F;let l=new F,h=new F,f=new F,u=new Se,d=new Se,g=new Se,y=new F,m=new F;function p(v,S,_){l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,_),u.fromBufferAttribute(r,v),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,_),h.sub(l),f.sub(l),d.sub(u),g.sub(u);let E=1/(d.x*g.y-g.x*d.y);isFinite(E)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(E),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(E),a[v].add(y),a[S].add(y),a[_].add(y),c[v].add(m),c[S].add(m),c[_].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let v=0,S=b.length;v<S;++v){let _=b[v],E=_.start,A=_.count;for(let P=E,I=E+A;P<I;P+=3)p(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let M=new F,x=new F,T=new F,w=new F;function C(v){T.fromBufferAttribute(s,v),w.copy(T);let S=a[v];M.copy(S),M.sub(T.multiplyScalar(T.dot(S))).normalize(),x.crossVectors(w,S);let E=x.dot(c[v])<0?-1:1;o.setXYZW(v,M.x,M.y,M.z,E)}for(let v=0,S=b.length;v<S;++v){let _=b[v],E=_.start,A=_.count;for(let P=E,I=E+A;P<I;P+=3)C(e.getX(P+0)),C(e.getX(P+1)),C(e.getX(P+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,h=new F,f=new F;if(e)for(let u=0,d=e.count;u<d;u+=3){let g=e.getX(u+0),y=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),d=0,g=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*h;for(let p=0;p<h;p++)u[g++]=l[d++]}return new pt(u,h,f)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=e(u,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var C0=0,gi=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Bs(),this.name="",this.type="Material",this.blending=Is,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=ka,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Da&&(n.blendSrc=this.blendSrc),this.blendDst!==ka&&(n.blendDst=this.blendDst),this.blendEquation!==is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ph&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Se().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ii=new F,dh=new F,ma=new F,ts=new F,ph=new F,ga=new F,mh=new F,Ui=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){dh.copy(e).add(t).multiplyScalar(.5),ma.copy(t).sub(e).normalize(),ts.copy(this.origin).sub(dh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ma),a=ts.dot(this.direction),c=-ts.dot(ma),l=ts.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*c-a,u=o*a-c,g=r*h,f>=0)if(u>=-g)if(u<=g){let y=1/h;f*=y,u*=y,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(dh).addScaledVector(ma,u),d}intersectSphere(e,t){Ii.subVectors(e.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,n,s,r){ph.subVectors(t,e),ga.subVectors(n,e),mh.crossVectors(ph,ga);let o=this.direction.dot(mh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ts.subVectors(this.origin,e);let c=a*this.direction.dot(ga.crossVectors(ts,ga));if(c<0)return null;let l=a*this.direction.dot(ph.cross(ts));if(l<0||c+l>o)return null;let h=-a*ts.dot(mh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fi=class extends gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Lf=new qe,Es=new Ui,va=new pn,Df=new F,xa=new F,ya=new F,ba=new F,gh=new F,_a=new F,kf=new F,wa=new F,ft=class extends Wt{constructor(e=new wt,t=new Fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){_a.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(gh.fromBufferAttribute(f,e),o?_a.addScaledVector(gh,h):_a.addScaledVector(gh.sub(t),h))}t.add(_a)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(r),Es.copy(e.ray).recast(e.near),!(va.containsPoint(Es.origin)===!1&&(Es.intersectSphere(va,Df)===null||Es.origin.distanceToSquared(Df)>(e.far-e.near)**2))&&(Lf.copy(r).invert(),Es.copy(e.ray).applyMatrix4(Lf),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=b,T=M;x<T;x+=3){let w=a.getX(x),C=a.getX(x+1),v=a.getX(x+2);s=Ma(this,p,e,n,l,h,f,w,C,v),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let b=a.getX(m),M=a.getX(m+1),x=a.getX(m+2);s=Ma(this,o,e,n,l,h,f,b,M,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let x=b,T=M;x<T;x+=3){let w=x,C=x+1,v=x+2;s=Ma(this,p,e,n,l,h,f,w,C,v),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let b=m,M=m+1,x=m+2;s=Ma(this,o,e,n,l,h,f,b,M,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function R0(i,e,t,n,s,r,o,a){let c;if(e.side===sn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ei,a),c===null)return null;wa.copy(a),wa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(wa);return l<t.near||l>t.far?null:{distance:l,point:wa.clone(),object:i}}function Ma(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,xa),i.getVertexPosition(c,ya),i.getVertexPosition(l,ba);let h=R0(i,e,t,n,xa,ya,ba,kf);if(h){let f=new F;pi.getBarycoord(kf,xa,ya,ba,f),s&&(h.uv=pi.getInterpolatedAttribute(s,a,c,l,f,new Se)),r&&(h.uv1=pi.getInterpolatedAttribute(r,a,c,l,f,new Se)),o&&(h.normal=pi.getInterpolatedAttribute(o,a,c,l,f,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new F,materialIndex:0};pi.getNormal(xa,ya,ba,u.normal),h.face=u,h.barycoord=f}return h}var Jr=new at,Uf=new at,Ff=new at,P0=new at,Nf=new qe,Sa=new F,vh=new pn,Bf=new qe,xh=new Ui,mn=class extends ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ah,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Nt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Sa),this.boundingBox.expandByPoint(Sa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Sa),this.boundingSphere.expandByPoint(Sa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vh.copy(this.boundingSphere),vh.applyMatrix4(s),e.ray.intersectsSphere(vh)!==!1&&(Bf.copy(s).invert(),xh.copy(e.ray).applyMatrix4(Bf),!(this.boundingBox!==null&&xh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Td?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Uf.fromBufferAttribute(s.attributes.skinIndex,e),Ff.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Jr.copy(t),t.set(0,0,0,0)):(Jr.set(...t,1),t.set(0,0,0)),Jr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Ff.getComponent(r);if(o!==0){let a=Uf.getComponent(r);Nf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(P0.copy(Jr).applyMatrix4(Nf),o)}}return t.isVector4&&(t.w=Jr.w),t.applyMatrix4(this.bindMatrixInverse)}},vr=class extends Wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},wn=class extends dn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Kt,h=Kt,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Of=new qe,I0=new qe,co=class i{constructor(e=[],t=[]){this.uuid=Bs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:I0;Of.multiplyMatrices(a,t[r]),Of.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new wn(t,e,e,gn,Qt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ge("Skeleton: No bone found with UUID:",r),o=new vr),this.bones.push(o),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},xr=class extends pt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ir=new qe,zf=new qe,Aa=[],Vf=new Nt,L0=new qe,Kr=new ft,Qr=new pn,ho=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,L0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),Vf.copy(e.boundingBox).applyMatrix4(ir),this.boundingBox.union(Vf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),Qr.copy(e.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(Qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(n),e.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ir),zf.multiplyMatrices(n,ir),Kr.matrixWorld=zf,Kr.raycast(e,Aa);for(let o=0,a=Aa.length;o<a;o++){let c=Aa[o];c.instanceId=r,c.object=this,t.push(c)}Aa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new wn(new Float32Array(s*this.count),s,this.count,Al,Qt));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},yh=new F,D0=new F,k0=new je,ln=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=yh.subVectors(n,t).cross(D0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(yh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||k0.getNormalMatrix(e),s=this.coplanarPoint(yh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Cs=new pn,U0=new Se(.5,.5),Ta=new F,yr=class{constructor(e=new ln,t=new ln,n=new ln,s=new ln,r=new ln,o=new ln){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],y=r[9],m=r[10],p=r[11],b=r[12],M=r[13],x=r[14],T=r[15];if(s[0].setComponents(l-o,d-h,p-g,T-b).normalize(),s[1].setComponents(l+o,d+h,p+g,T+b).normalize(),s[2].setComponents(l+a,d+f,p+y,T+M).normalize(),s[3].setComponents(l-a,d-f,p-y,T-M).normalize(),n)s[4].setComponents(c,u,m,x).normalize(),s[5].setComponents(l-c,d-u,p-m,T-x).normalize();else if(s[4].setComponents(l-c,d-u,p-m,T-x).normalize(),t===Qn)s[5].setComponents(l+c,d+u,p+m,T+x).normalize();else if(t===hr)s[5].setComponents(c,u,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){Cs.center.set(0,0,0);let t=U0.distanceTo(e.center);return Cs.radius=.7071067811865476+t,Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ta.x=s.normal.x>0?e.max.x:e.min.x,Ta.y=s.normal.y>0?e.max.y:e.min.y,Ta.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var br=class extends gi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ya=new F,Za=new F,Gf=new qe,eo=new Ui,Ea=new pn,bh=new F,Hf=new F,ja=class extends Wt{constructor(e=new wt,t=new br){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ya.fromBufferAttribute(t,s-1),Za.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ya.distanceTo(Za);e.setAttribute("lineDistance",new Je(n,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=r,e.ray.intersectsSphere(Ea)===!1)return;Gf.copy(s).invert(),eo.copy(e.ray).applyMatrix4(Gf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=d,m=g-1;y<m;y+=l){let p=h.getX(y),b=h.getX(y+1),M=Ca(this,e,eo,c,p,b,y);M&&t.push(M)}if(this.isLineLoop){let y=h.getX(g-1),m=h.getX(d),p=Ca(this,e,eo,c,y,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=d,m=g-1;y<m;y+=l){let p=Ca(this,e,eo,c,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=Ca(this,e,eo,c,g-1,d,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ca(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Ya.fromBufferAttribute(a,s),Za.fromBufferAttribute(a,r),t.distanceSqToSegment(Ya,Za,bh,Hf)>n)return;bh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(bh);if(!(l<e.near||l>e.far))return{distance:l,point:Hf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Wf=new F,qf=new F,uo=class extends ja{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Wf.fromBufferAttribute(t,s),qf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Wf.distanceTo(qf);e.setAttribute("lineDistance",new Je(n,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fo=class extends dn{constructor(e=[],t=ds,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ni=class extends dn{constructor(e,t,n=oi,s,r,o,a=Kt,c=Kt,l,h=mi,f=1){if(h!==mi&&h!==ps)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},$a=class extends Ni{constructor(e,t=oi,n=ds,s,r,o=Kt,a=Kt,c,l=mi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},po=class extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vi=class i extends wt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(f,2));function g(y,m,p,b,M,x,T,w,C,v,S){let _=x/C,E=T/v,A=x/2,P=T/2,I=w/2,L=C+1,D=v+1,U=0,z=0,G=new F;for(let W=0;W<D;W++){let Z=W*E-P;for(let oe=0;oe<L;oe++){let pe=oe*_-A;G[y]=pe*b,G[m]=Z*M,G[p]=I,l.push(G.x,G.y,G.z),G[y]=0,G[m]=0,G[p]=w>0?1:-1,h.push(G.x,G.y,G.z),f.push(oe/C),f.push(1-W/v),U+=1}}for(let W=0;W<v;W++)for(let Z=0;Z<C;Z++){let oe=u+Z+L*W,pe=u+Z+L*(W+1),Ae=u+(Z+1)+L*(W+1),Te=u+(Z+1)+L*W;c.push(oe,pe,Te),c.push(pe,Ae,Te),z+=6}a.addGroup(d,z,S),d+=z,u+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var mo=class i extends wt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,y=[],m=n/2,p=0;b(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Je(f,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(d,2));function b(){let x=new F,T=new F,w=0,C=(t-e)/n;for(let v=0;v<=r;v++){let S=[],_=v/r,E=_*(t-e)+e;for(let A=0;A<=s;A++){let P=A/s,I=P*c+a,L=Math.sin(I),D=Math.cos(I);T.x=E*L,T.y=-_*n+m,T.z=E*D,f.push(T.x,T.y,T.z),x.set(L,C,D).normalize(),u.push(x.x,x.y,x.z),d.push(P,1-_),S.push(g++)}y.push(S)}for(let v=0;v<s;v++)for(let S=0;S<r;S++){let _=y[S][v],E=y[S+1][v],A=y[S+1][v+1],P=y[S][v+1];(e>0||S!==0)&&(h.push(_,E,P),w+=3),(t>0||S!==r-1)&&(h.push(E,A,P),w+=3)}l.addGroup(p,w,0),p+=w}function M(x){let T=g,w=new Se,C=new F,v=0,S=x===!0?e:t,_=x===!0?1:-1;for(let A=1;A<=s;A++)f.push(0,m*_,0),u.push(0,_,0),d.push(.5,.5),g++;let E=g;for(let A=0;A<=s;A++){let I=A/s*c+a,L=Math.cos(I),D=Math.sin(I);C.x=S*D,C.y=m*_,C.z=S*L,f.push(C.x,C.y,C.z),u.push(0,_,0),w.x=L*.5+.5,w.y=D*.5*_+.5,d.push(w.x,w.y),g++}for(let A=0;A<s;A++){let P=T+A,I=E+A;x===!0?h.push(I,I+1,P):h.push(I+1,I,P),v+=3}l.addGroup(p,v,x===!0?1:2),p+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Se:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],o=[],a=new F,c=new qe;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(st(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(st(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},go=class extends qn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ja=class extends go{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ru(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Xf=new F,Yf=new F,_h=new ru,wh=new ru,Mh=new ru,Dn=class extends qn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Yf.subVectors(s[0],s[1]).add(s[0]),l=Yf);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Xf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),_h.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,g,y,m),wh.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,g,y,m),Mh.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(_h.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),wh.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),Mh.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(_h.calc(c),wh.calc(c),Mh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function F0(i,e){let t=1-i;return t*t*e}function N0(i,e){return 2*(1-i)*i*e}function B0(i,e){return i*i*e}function io(i,e,t,n){return F0(i,e)+N0(i,t)+B0(i,n)}function O0(i,e){let t=1-i;return t*t*t*e}function z0(i,e){let t=1-i;return 3*t*t*i*e}function V0(i,e){return 3*(1-i)*i*i*e}function G0(i,e){return i*i*i*e}function so(i,e,t,n,s){return O0(i,e)+z0(i,t)+V0(i,n)+G0(i,s)}var Ka=class extends qn{constructor(e=new Se,t=new Se,n=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(so(e,s.x,r.x,o.x,a.x),so(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_r=class extends qn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(so(e,s.x,r.x,o.x,a.x),so(e,s.y,r.y,o.y,a.y),so(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qa=class extends qn{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},el=class extends qn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tl=class extends qn{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(io(e,s.x,r.x,o.x),io(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends qn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(io(e,s.x,r.x,o.x),io(e,s.y,r.y,o.y),io(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wr=class extends qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Zf(a,c.x,l.x,h.x,f.x),Zf(a,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Se().fromArray(s))}return this}},H0=Object.freeze({__proto__:null,ArcCurve:Ja,CatmullRomCurve3:Dn,CubicBezierCurve:Ka,CubicBezierCurve3:_r,EllipseCurve:go,LineCurve:Qa,LineCurve3:el,QuadraticBezierCurve:tl,QuadraticBezierCurve3:vo,SplineCurve:wr});var xo=class i extends wt{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=st(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,f=new F,u=new Se,d=new F,g=new F,y=new F,m=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-m,d.z=p*0,y.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),c.push(d.x,d.y,d.z),y.copy(g)}for(let b=0;b<=t;b++){let M=n+b*h*s,x=Math.sin(M),T=Math.cos(M);for(let w=0;w<=e.length-1;w++){f.x=e[w].x*x,f.y=e[w].y,f.z=e[w].x*T,o.push(f.x,f.y,f.z),u.x=b/t,u.y=w/(e.length-1),a.push(u.x,u.y);let C=c[3*w+0]*x,v=c[3*w+1],S=c[3*w+0]*T;l.push(C,v,S)}}for(let b=0;b<t;b++)for(let M=0;M<e.length-1;M++){let x=M+b*e.length,T=x,w=x+e.length,C=x+e.length+1,v=x+1;r.push(T,w,v),r.push(C,v,w)}this.setIndex(r),this.setAttribute("position",new Je(o,3)),this.setAttribute("uv",new Je(a,2)),this.setAttribute("normal",new Je(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var yo=class i extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=e/a,u=t/c,d=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let b=p*u-o;for(let M=0;M<l;M++){let x=M*f-r;g.push(x,-b,0),y.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let M=b+l*p,x=b+l*(p+1),T=b+1+l*(p+1),w=b+1+l*p;d.push(M,x,w),d.push(x,T,w)}this.setIndex(d),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(y,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var xi=class i extends wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new F,u=new F,d=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let b=[],M=p/n,x=o+M*a,T=e*Math.cos(x),w=Math.sqrt(e*e-T*T),C=0;p===0&&o===0?C=.5/t:p===n&&c===Math.PI&&(C=-.5/t);for(let v=0;v<=t;v++){let S=v/t,_=s+S*r;f.x=-w*Math.cos(_),f.y=T,f.z=w*Math.sin(_),g.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),m.push(S+C,1-M),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let M=h[p][b+1],x=h[p][b],T=h[p+1][b],w=h[p+1][b+1];(p!==0||o>0)&&d.push(M,x,w),(p!==n-1||c<Math.PI)&&d.push(x,T,w)}this.setIndex(d),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(y,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var rs=class i extends wt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],f=[],u=new F,d=new F,g=new F;for(let y=0;y<=n;y++){let m=o+y/n*a;for(let p=0;p<=s;p++){let b=p/s*r;d.x=(e+t*Math.cos(m))*Math.cos(b),d.y=(e+t*Math.cos(m))*Math.sin(b),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),u.x=e*Math.cos(b),u.y=e*Math.sin(b),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),f.push(p/s),f.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let p=(s+1)*y+m-1,b=(s+1)*(y-1)+m-1,M=(s+1)*(y-1)+m,x=(s+1)*y+m;c.push(p,b,x),c.push(b,M,x)}this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var bo=class i extends wt{constructor(e=new vo(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,c=new F,l=new Se,h=new F,f=[],u=[],d=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new Je(f,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(d,2));function y(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),b(),p()}function m(M){h=e.getPointAt(M/t,h);let x=o.normals[M],T=o.binormals[M];for(let w=0;w<=s;w++){let C=w/s*Math.PI*2,v=Math.sin(C),S=-Math.cos(C);c.x=S*x.x+v*T.x,c.y=S*x.y+v*T.y,c.z=S*x.z+v*T.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let x=1;x<=s;x++){let T=(s+1)*(M-1)+(x-1),w=(s+1)*M+(x-1),C=(s+1)*M+x,v=(s+1)*(M-1)+x;g.push(T,w,v),g.push(w,C,v)}}function b(){for(let M=0;M<=t;M++)for(let x=0;x<=s;x++)l.x=M/t,l.y=x/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new H0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Os(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(jf(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(jf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function cn(i){let e={};for(let t=0;t<i.length;t++){let n=Os(i[t]);for(let s in n)e[s]=n[s]}return e}function jf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function W0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ou(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var Vd={clone:Os,merge:cn},q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,X0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=q0,this.fragmentShader=X0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=W0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new He().setHex(s.value);break;case"v2":this.uniforms[n].value=new Se().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new at().fromArray(s.value);break;case"m3":this.uniforms[n].value=new je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nl=class extends kn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qt=class extends gi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bo,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},os=class extends qt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Us=class extends gi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bo,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=xl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mr=class extends gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},il=class extends gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ra(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}var as=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sl=class extends as{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eh,endingEnd:Eh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ch:r=e,a=2*t-n;break;case Rh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ch:o=e,c=2*n-t;break;case Rh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),y=g*g,m=y*g,p=-u*m+2*u*y-u*g,b=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*g+1,M=(-1-d)*m+(1.5+d)*y+.5*g,x=d*m-d*y;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+b*o[l+T]+M*o[c+T]+x*o[f+T];return r}},rl=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},ol=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},al=class extends as{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-t)/(s-t),y=1-g;for(let m=0;m!==a;++m)r[m]=o[l+m]*y+o[c+m]*g;return r}let u=a*2,d=e-1;for(let g=0;g!==a;++g){let y=o[l+g],m=o[c+g],p=d*u+g*2,b=f[p],M=f[p+1],x=e*u+g*2,T=h[x],w=h[x+1],C=(n-t)/(s-t),v,S,_,E,A;for(let P=0;P<8;P++){v=C*C,S=v*C,_=1-C,E=_*_,A=E*_;let L=A*t+3*E*C*b+3*_*v*T+S*s-n;if(Math.abs(L)<1e-10)break;let D=3*E*(b-t)+6*_*C*(T-b)+3*v*(s-T);if(Math.abs(D)<1e-10)break;C=C-L/D,C=Math.max(0,Math.min(1,C))}r[g]=A*y+3*E*C*M+3*_*v*w+S*m}return r}},Un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ra(t,this.TimeBufferType),this.values=Ra(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ra(e.times,Array),values:Ra(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new al(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ro:t=this.InterpolantFactoryMethodDiscrete;break;case Ha:t=this.InterpolantFactoryMethodLinear;break;case La:t=this.InterpolantFactoryMethodSmooth;break;case Th:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ro;case this.InterpolantFactoryMethodLinear:return Ha;case this.InterpolantFactoryMethodSmooth:return La;case this.InterpolantFactoryMethodBezier:return Th}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){$e("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){$e("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&jm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){$e("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===La,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let y=t[f+g];if(y!==t[u+g]||y!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=Ha;var ls=class extends Un{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=ro;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};ll.prototype.ValueTypeName="color";var cl=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};cl.prototype.ValueTypeName="number";var hl=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)ct.slerpFlat(r,0,o,l-a,o,l,c);return r}},_o=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}};_o.prototype.ValueTypeName="quaternion";_o.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends Un{constructor(e,t,n){super(e,t,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=ro;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};ul.prototype.ValueTypeName="vector";var cr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&($f(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!$f(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function $f(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var fl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],g=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gd=new fl,hs=class{constructor(e){this.manager=e!==void 0?e:Gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};hs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Li={},Lh=class extends Error{constructor(e,t){super(e),this.response=t}},dl=class extends hs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=cr.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Li[e]!==void 0){Li[e].push({onLoad:t,onProgress:n,onError:s});return}Li[e]=[],Li[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ge("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Li[e],f=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,g=d!==0,y=0,m=new ReadableStream({start(p){b();function b(){f.read().then(({done:M,value:x})=>{if(M)p.close();else{y+=x.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:d});for(let w=0,C=h.length;w<C;w++){let v=h[w];v.onProgress&&v.onProgress(T)}p.enqueue(x),b()}},M=>{p.error(M)})}}});return new Response(m)}else throw new Lh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{cr.add(`file:${e}`,l);let h=Li[e];delete Li[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Li[e];if(h===void 0)throw this.manager.itemError(e),l;delete Li[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var sr=new WeakMap,pl=class extends hs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=cr.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=sr.get(o);f===void 0&&(f=[],sr.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=ur("img");function c(){h(),t&&t(this);let f=sr.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}sr.delete(this),r.manager.itemEnd(e)}function l(f){h(),s&&s(f),cr.remove(`image:${e}`);let u=sr.get(this)||[];for(let d=0;d<u.length;d++){let g=u[d];g.onError&&g.onError(f)}sr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),cr.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var wo=class extends hs{constructor(e){super(e)}load(e,t,n,s){let r=this,o=new wn,a=new dl(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(h){s!==void 0?s(h):$e(h);return}r._applyTexData(o,l),t&&t(o,l)},n,s),o}createDataTexture(e){let t=new wn;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:Wn,e.wrapT=t.wrapT!==void 0?t.wrapT:Wn,e.magFilter=t.magFilter!==void 0?t.magFilter:Pt,e.minFilter=t.minFilter!==void 0?t.minFilter:Pt,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Fn),t.mipmapCount===1&&(e.minFilter=Pt),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},Mo=class extends hs{constructor(e){super(e)}load(e,t,n,s){let r=new dn,o=new pl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Sr=class extends Wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},So=class extends Sr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Sh=new qe,Jf=new F,Kf=new F,ml=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yr,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Jf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jf),Kf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kf),t.updateMatrixWorld(),Sh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sh,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===hr||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Pa=new F,Ia=new ct,di=new F,Ao=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pa,Ia,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,Ia,di.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Pa,Ia,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,Ia,di.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ns=new F,Qf=new Se,ed=new Se,nn=class extends Ao{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(to*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dr*2*Math.atan(Math.tan(to*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,Qf,ed),t.subVectors(ed,Qf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(to*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Dh=class extends ml{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0}},To=class extends Sr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Dh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ar=class extends Ao{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},kh=class extends ml{constructor(){super(new Ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Eo=class extends Sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new kh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var rr=-90,or=1,gl=class extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(rr,or,e,t);s.layers=this.layers,this.add(s);let r=new nn(rr,or,e,t);r.layers=this.layers,this.add(r);let o=new nn(rr,or,e,t);o.layers=this.layers,this.add(o);let a=new nn(rr,or,e,t);a.layers=this.layers,this.add(a);let c=new nn(rr,or,e,t);c.layers=this.layers,this.add(c);let l=new nn(rr,or,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},vl=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var au="\\[\\]\\.:\\/",Y0=new RegExp("["+au+"]","g"),lu="[^"+au+"]",Z0="[^"+au.replace("\\.","")+"]",j0=/((?:WC+[\/:])*)/.source.replace("WC",lu),$0=/(WCOD+)?/.source.replace("WCOD",Z0),J0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lu),K0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lu),Q0=new RegExp("^"+j0+$0+J0+K0+"$"),eg=["material","materials","bones","map"],Uh=class{constructor(e,t,n){let s=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Y0,"")}static parseTrackName(e){let t=Q0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);eg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=Uh;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N_=new Float32Array(1);var td=new qe,si=class{constructor(e,t,n=0,s=1/0){this.ray=new Ui(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):$e("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return td.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(td),this}intersectObject(e,t=!0,n=[]){return Fh(e,this,n,t),n.sort(nd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Fh(e[s],this,n,t);return n.sort(nd),n}};function nd(i,e){return i.distance-e.distance}function Fh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Fh(r[o],e,t,!0)}}var yi=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=st(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(st(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Nh=class i{static{i.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var Co=class extends ni{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){Ge("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function cu(i,e,t,n){let s=tg(n);switch(t){case Qh:return i*e;case Al:return i*e/s.components*s.byteLength;case Tl:return i*e/s.components*s.byteLength;case ms:return i*e*2/s.components*s.byteLength;case El:return i*e*2/s.components*s.byteLength;case eu:return i*e*3/s.components*s.byteLength;case gn:return i*e*4/s.components*s.byteLength;case Cl:return i*e*4/s.components*s.byteLength;case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ko:case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pl:case Ll:return Math.max(i,16)*Math.max(e,8)/4;case Rl:case Il:return Math.max(i,8)*Math.max(e,8)/2;case Dl:case kl:case Fl:case Nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ul:case Fo:case Bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ql:case ec:case tc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case nc:case ic:return Math.ceil(i/4)*Math.ceil(e/4)*8;case No:case sc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tg(i){switch(i){case Mn:case jh:return{byteLength:1,components:1};case Er:case $h:case Sn:return{byteLength:2,components:1};case Ml:case Sl:return{byteLength:2,components:4};case oi:case wl:case Qt:return{byteLength:4,components:1};case Jh:case Kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function up(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function lg(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],y=f[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,f[u]=y)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let y=f[d];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var cg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hg=`#ifdef USE_ALPHAHASH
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
#endif`,ug=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mg=`#ifdef USE_AOMAP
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
#endif`,gg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vg=`#ifdef USE_BATCHING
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
#endif`,xg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_g=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wg=`#ifdef USE_IRIDESCENCE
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
#endif`,Mg=`#ifdef USE_BUMPMAP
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Lg=`#define PI 3.141592653589793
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
} // validated`,Dg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Og="gl_FragColor = linearToOutputTexel( gl_FragColor );",zg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$g=`#ifdef USE_GRADIENTMAP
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
}`,Jg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ev=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tv=`#ifdef USE_ENVMAP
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
#endif`,nv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ov=`PhysicalMaterial material;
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
#endif`,av=`uniform sampler2D dfgLUT;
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
}`,lv=`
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
#endif`,cv=`#if defined( RE_IndirectDiffuse )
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
#endif`,hv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uv=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,fv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yv=`#if defined( USE_POINTS_UV )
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
#endif`,bv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_v=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Av=`#ifdef USE_MORPHTARGETS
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
#endif`,Tv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ev=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lv=`#ifdef USE_NORMALMAP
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
#endif`,Dv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Uv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ov=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zv=`float getShadowMask() {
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
}`,jv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$v=`#ifdef USE_SKINNING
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
#endif`,Jv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kv=`#ifdef USE_SKINNING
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
#endif`,Qv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ex=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ix=`#ifdef USE_TRANSMISSION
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
#endif`,sx=`#ifdef USE_TRANSMISSION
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hx=`uniform sampler2D t2D;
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,px=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mx=`#include <common>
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
}`,gx=`#if DEPTH_PACKING == 3200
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
}`,vx=`#define DISTANCE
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
}`,xx=`#define DISTANCE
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_x=`uniform float scale;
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
}`,wx=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,Sx=`uniform vec3 diffuse;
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
}`,Ax=`#define LAMBERT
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
}`,Tx=`#define LAMBERT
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
}`,Ex=`#define MATCAP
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
}`,Cx=`#define MATCAP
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
}`,Rx=`#define NORMAL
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
}`,Px=`#define NORMAL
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
}`,Ix=`#define PHONG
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
}`,Lx=`#define PHONG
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
}`,Dx=`#define STANDARD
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
}`,kx=`#define STANDARD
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
}`,Ux=`#define TOON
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
}`,Fx=`#define TOON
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
}`,Nx=`uniform float size;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,Ox=`#include <common>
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
}`,zx=`uniform vec3 color;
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
}`,Vx=`uniform float rotation;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:cg,alphahash_pars_fragment:hg,alphamap_fragment:ug,alphamap_pars_fragment:fg,alphatest_fragment:dg,alphatest_pars_fragment:pg,aomap_fragment:mg,aomap_pars_fragment:gg,batching_pars_vertex:vg,batching_vertex:xg,begin_vertex:yg,beginnormal_vertex:bg,bsdfs:_g,iridescence_fragment:wg,bumpmap_pars_fragment:Mg,clipping_planes_fragment:Sg,clipping_planes_pars_fragment:Ag,clipping_planes_pars_vertex:Tg,clipping_planes_vertex:Eg,color_fragment:Cg,color_pars_fragment:Rg,color_pars_vertex:Pg,color_vertex:Ig,common:Lg,cube_uv_reflection_fragment:Dg,defaultnormal_vertex:kg,displacementmap_pars_vertex:Ug,displacementmap_vertex:Fg,emissivemap_fragment:Ng,emissivemap_pars_fragment:Bg,colorspace_fragment:Og,colorspace_pars_fragment:zg,envmap_fragment:Vg,envmap_common_pars_fragment:Gg,envmap_pars_fragment:Hg,envmap_pars_vertex:Wg,envmap_physical_pars_fragment:tv,envmap_vertex:qg,fog_vertex:Xg,fog_pars_vertex:Yg,fog_fragment:Zg,fog_pars_fragment:jg,gradientmap_pars_fragment:$g,lightmap_pars_fragment:Jg,lights_lambert_fragment:Kg,lights_lambert_pars_fragment:Qg,lights_pars_begin:ev,lights_toon_fragment:nv,lights_toon_pars_fragment:iv,lights_phong_fragment:sv,lights_phong_pars_fragment:rv,lights_physical_fragment:ov,lights_physical_pars_fragment:av,lights_fragment_begin:lv,lights_fragment_maps:cv,lights_fragment_end:hv,lightprobes_pars_fragment:uv,logdepthbuf_fragment:fv,logdepthbuf_pars_fragment:dv,logdepthbuf_pars_vertex:pv,logdepthbuf_vertex:mv,map_fragment:gv,map_pars_fragment:vv,map_particle_fragment:xv,map_particle_pars_fragment:yv,metalnessmap_fragment:bv,metalnessmap_pars_fragment:_v,morphinstance_vertex:wv,morphcolor_vertex:Mv,morphnormal_vertex:Sv,morphtarget_pars_vertex:Av,morphtarget_vertex:Tv,normal_fragment_begin:Ev,normal_fragment_maps:Cv,normal_pars_fragment:Rv,normal_pars_vertex:Pv,normal_vertex:Iv,normalmap_pars_fragment:Lv,clearcoat_normal_fragment_begin:Dv,clearcoat_normal_fragment_maps:kv,clearcoat_pars_fragment:Uv,iridescence_pars_fragment:Fv,opaque_fragment:Nv,packing:Bv,premultiplied_alpha_fragment:Ov,project_vertex:zv,dithering_fragment:Vv,dithering_pars_fragment:Gv,roughnessmap_fragment:Hv,roughnessmap_pars_fragment:Wv,shadowmap_pars_fragment:qv,shadowmap_pars_vertex:Xv,shadowmap_vertex:Yv,shadowmask_pars_fragment:Zv,skinbase_vertex:jv,skinning_pars_vertex:$v,skinning_vertex:Jv,skinnormal_vertex:Kv,specularmap_fragment:Qv,specularmap_pars_fragment:ex,tonemapping_fragment:tx,tonemapping_pars_fragment:nx,transmission_fragment:ix,transmission_pars_fragment:sx,uv_pars_fragment:rx,uv_pars_vertex:ox,uv_vertex:ax,worldpos_vertex:lx,background_vert:cx,background_frag:hx,backgroundCube_vert:ux,backgroundCube_frag:fx,cube_vert:dx,cube_frag:px,depth_vert:mx,depth_frag:gx,distance_vert:vx,distance_frag:xx,equirect_vert:yx,equirect_frag:bx,linedashed_vert:_x,linedashed_frag:wx,meshbasic_vert:Mx,meshbasic_frag:Sx,meshlambert_vert:Ax,meshlambert_frag:Tx,meshmatcap_vert:Ex,meshmatcap_frag:Cx,meshnormal_vert:Rx,meshnormal_frag:Px,meshphong_vert:Ix,meshphong_frag:Lx,meshphysical_vert:Dx,meshphysical_frag:kx,meshtoon_vert:Ux,meshtoon_frag:Fx,points_vert:Nx,points_frag:Bx,shadow_vert:Ox,shadow_frag:zx,sprite_vert:Vx,sprite_frag:Gx},Ie={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},wi={basic:{uniforms:cn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:cn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:cn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:cn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:cn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new He(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:cn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:cn([Ie.points,Ie.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:cn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:cn([Ie.common,Ie.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:cn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:cn([Ie.sprite,Ie.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:cn([Ie.common,Ie.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:cn([Ie.lights,Ie.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};wi.physical={uniforms:cn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var lc={r:0,b:0,g:0},Hx=new qe,fp=new je;fp.set(-1,0,0,0,1,0,0,0,1);function Wx(i,e,t,n,s,r){let o=new He(0),a=s===!0?0:1,c,l,h=null,f=0,u=null;function d(b){let M=b.isScene===!0?b.background:null;if(M&&M.isTexture){let x=b.backgroundBlurriness>0;M=e.get(M,x)}return M}function g(b){let M=!1,x=d(b);x===null?m(o,a):x&&x.isColor&&(m(x,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(b,M){let x=d(M);x&&(x.isCubeTexture||x.mapping===Po)?(l===void 0&&(l=new ft(new vi(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Os(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Hx.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(fp),l.material.toneMapped=dt.getTransfer(x.colorSpace)!==St,(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ft(new yo(2,2),new kn({name:"BackgroundMaterial",uniforms:Os(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=dt.getTransfer(x.colorSpace)!==St,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,M){b.getRGB(lc,ou(i)),t.buffers.color.setClear(lc.r,lc.g,lc.b,M,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,M=1){o.set(b),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,m(o,a)},render:g,addToRenderList:y,dispose:p}}function qx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(E,A,P,I,L){let D=!1,U=f(E,I,P,A);r!==U&&(r=U,l(r.object)),D=d(E,I,P,L),D&&g(E,I,P,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,x(E,A,P,I),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return i.createVertexArray()}function l(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function f(E,A,P,I){let L=I.wireframe===!0,D=n[A.id];D===void 0&&(D={},n[A.id]=D);let U=E.isInstancedMesh===!0?E.id:0,z=D[U];z===void 0&&(z={},D[U]=z);let G=z[P.id];G===void 0&&(G={},z[P.id]=G);let W=G[L];return W===void 0&&(W=u(c()),G[L]=W),W}function u(E){let A=[],P=[],I=[];for(let L=0;L<t;L++)A[L]=0,P[L]=0,I[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:P,attributeDivisors:I,object:E,attributes:{},index:null}}function d(E,A,P,I){let L=r.attributes,D=A.attributes,U=0,z=P.getAttributes();for(let G in z)if(z[G].location>=0){let Z=L[G],oe=D[G];if(oe===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(oe=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(oe=E.instanceColor)),Z===void 0||Z.attribute!==oe||oe&&Z.data!==oe.data)return!0;U++}return r.attributesNum!==U||r.index!==I}function g(E,A,P,I){let L={},D=A.attributes,U=0,z=P.getAttributes();for(let G in z)if(z[G].location>=0){let Z=D[G];Z===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(Z=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(Z=E.instanceColor));let oe={};oe.attribute=Z,Z&&Z.data&&(oe.data=Z.data),L[G]=oe,U++}r.attributes=L,r.attributesNum=U,r.index=I}function y(){let E=r.newAttributes;for(let A=0,P=E.length;A<P;A++)E[A]=0}function m(E){p(E,0)}function p(E,A){let P=r.newAttributes,I=r.enabledAttributes,L=r.attributeDivisors;P[E]=1,I[E]===0&&(i.enableVertexAttribArray(E),I[E]=1),L[E]!==A&&(i.vertexAttribDivisor(E,A),L[E]=A)}function b(){let E=r.newAttributes,A=r.enabledAttributes;for(let P=0,I=A.length;P<I;P++)A[P]!==E[P]&&(i.disableVertexAttribArray(P),A[P]=0)}function M(E,A,P,I,L,D,U){U===!0?i.vertexAttribIPointer(E,A,P,L,D):i.vertexAttribPointer(E,A,P,I,L,D)}function x(E,A,P,I){y();let L=I.attributes,D=P.getAttributes(),U=A.defaultAttributeValues;for(let z in D){let G=D[z];if(G.location>=0){let W=L[z];if(W===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(W=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(W=E.instanceColor)),W!==void 0){let Z=W.normalized,oe=W.itemSize,pe=e.get(W);if(pe===void 0)continue;let Ae=pe.buffer,Te=pe.type,j=pe.bytesPerElement,he=Te===i.INT||Te===i.UNSIGNED_INT||W.gpuType===wl;if(W.isInterleavedBufferAttribute){let me=W.data,Ue=me.stride,Pe=W.offset;if(me.isInstancedInterleavedBuffer){for(let Ce=0;Ce<G.locationSize;Ce++)p(G.location+Ce,me.meshPerAttribute);E.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Ce=0;Ce<G.locationSize;Ce++)m(G.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,Ae);for(let Ce=0;Ce<G.locationSize;Ce++)M(G.location+Ce,oe/G.locationSize,Te,Z,Ue*j,(Pe+oe/G.locationSize*Ce)*j,he)}else{if(W.isInstancedBufferAttribute){for(let me=0;me<G.locationSize;me++)p(G.location+me,W.meshPerAttribute);E.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let me=0;me<G.locationSize;me++)m(G.location+me);i.bindBuffer(i.ARRAY_BUFFER,Ae);for(let me=0;me<G.locationSize;me++)M(G.location+me,oe/G.locationSize,Te,Z,oe*j,oe/G.locationSize*me*j,he)}}else if(U!==void 0){let Z=U[z];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(G.location,Z);break;case 3:i.vertexAttrib3fv(G.location,Z);break;case 4:i.vertexAttrib4fv(G.location,Z);break;default:i.vertexAttrib1fv(G.location,Z)}}}}b()}function T(){S();for(let E in n){let A=n[E];for(let P in A){let I=A[P];for(let L in I){let D=I[L];for(let U in D)h(D[U].object),delete D[U];delete I[L]}}delete n[E]}}function w(E){if(n[E.id]===void 0)return;let A=n[E.id];for(let P in A){let I=A[P];for(let L in I){let D=I[L];for(let U in D)h(D[U].object),delete D[U];delete I[L]}}delete n[E.id]}function C(E){for(let A in n){let P=n[A];for(let I in P){let L=P[I];if(L[E.id]===void 0)continue;let D=L[E.id];for(let U in D)h(D[U].object),delete D[U];delete L[E.id]}}}function v(E){for(let A in n){let P=n[A],I=E.isInstancedMesh===!0?E.id:0,L=P[I];if(L!==void 0){for(let D in L){let U=L[D];for(let z in U)h(U[z].object),delete U[z];delete L[D]}delete P[I],Object.keys(P).length===0&&delete n[A]}}}function S(){_(),o=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:_,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:v,releaseStatesOfProgram:C,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function Xx(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Yx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==gn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let v=C===Sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Mn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Qt&&!v)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ge("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:x,maxSamples:T,samples:w}}function Zx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ln,a=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,M=b*4,x=p.clippingState||null;c.value=x,x=h(g,u,M,d);for(let T=0;T!==M;++T)x[T]=t[T];p.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,g){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let p=d+y*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=d;M!==y;++M,x+=4)o.copy(f[M]).applyMatrix4(b,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var gs=4,Hd=[.125,.215,.35,.446,.526,.582],zs=20,jx=256,Oo=new Ar,Wd=new He,hu=null,uu=0,fu=0,du=!1,$x=new F,Ir=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=$x}=r;hu=this._renderer.getRenderTarget(),uu=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(hu,uu,fu),this._renderer.xr.enabled=du,e.scissorTest=!1,Rr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ds||e.mapping===Ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hu=this._renderer.getRenderTarget(),uu=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Pt,minFilter:Pt,generateMipmaps:!1,type:Sn,format:gn,colorSpace:Ds,depthBuffer:!1},s=qd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qd(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Jx(r)),this._blurMaterial=Qx(r,e,t),this._ggxMaterial=Kx(r,e,t)}return s}_compileMaterial(e){let t=new ft(new wt,e);this._renderer.compile(t,Oo)}_sceneToCubeUV(e,t,n,s,r){let c=new nn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(Wd),f.toneMapping=ri,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ft(new vi,new Fi({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1})));let y=this._backgroundBox,m=y.material,p=!1,b=e.background;b?b.isColor&&(m.color.copy(b),e.background=null,p=!0):(m.color.copy(Wd),p=!0);for(let M=0;M<6;M++){let x=M%3;x===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):x===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));let T=this._cubeSize;Rr(s,x*T,M>2?T:0,T,T),f.setRenderTarget(s),p&&f.render(y,c),f.render(e,c)}f.toneMapping=d,f.autoClear=u,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ds||e.mapping===Ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Rr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Oo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),f=Math.sqrt(l*l-h*h),u=0+l*1.25,d=f*u,{_lodMax:g}=this,y=this._sizeLods[n],m=3*y*(n>g-gs?n-g+gs:0),p=4*(this._cubeSize-y);c.envMap.value=e.texture,c.roughness.value=d,c.mipInt.value=g-t,Rr(r,m,p,3*y,2*y),s.setRenderTarget(r),s.render(a,Oo),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-n,Rr(e,m,p,3*y,2*y),s.setRenderTarget(e),s.render(a,Oo)}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&$e("blur direction must be either latitudinal or longitudinal!");let h=3,f=this._lodMeshes[s];f.material=l;let u=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*zs-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):zs;m>zs&&Ge(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${zs}`);let p=[],b=0;for(let C=0;C<zs;++C){let v=C/y,S=Math.exp(-v*v/2);p.push(S),C===0?b+=S:C<m&&(b+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/b;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-n;let x=this._sizeLods[s],T=3*x*(s>M-gs?s-M+gs:0),w=4*(this._cubeSize-x);Rr(t,T,w,3*x,2*x),c.setRenderTarget(t),c.render(f,Oo)}};function Jx(i){let e=[],t=[],n=[],s=i,r=i-gs+1+Hd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-gs?c=Hd[o-i+gs-1]:o===0&&(c=0),t.push(c);let l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,y=3,m=2,p=1,b=new Float32Array(y*g*d),M=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let w=0;w<d;w++){let C=w%3*2/3-1,v=w>2?0:-1,S=[C,v,0,C+2/3,v,0,C+2/3,v+1,0,C,v,0,C+2/3,v+1,0,C,v+1,0];b.set(S,y*g*w),M.set(u,m*g*w);let _=[w,w,w,w,w,w];x.set(_,p*g*w)}let T=new wt;T.setAttribute("position",new pt(b,y)),T.setAttribute("uv",new pt(M,m)),T.setAttribute("faceIndex",new pt(x,p)),n.push(new ft(T,null)),s>gs&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function qd(i,e,t){let n=new Ln(i,e,t);return n.texture.mapping=Po,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Rr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Kx(i,e,t){return new kn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:jx,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:fc(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Qx(i,e,t){let n=new Float32Array(zs),s=new F(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fc(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Xd(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fc(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Yd(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function fc(){return`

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
	`}var hc=class extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new fo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vi(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:bi});r.uniforms.tEquirect.value=t;let o=new ft(s,r),a=t.minFilter;return t.minFilter===Fn&&(t.minFilter=Pt),new gl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};function ey(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===yl||d===bl)if(e.has(u)){let g=e.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new hc(g.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",l),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let d=u.mapping,g=d===yl||d===bl,y=d===ds||d===Ns;if(g||y){let m=t.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Ir(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let b=u.image;return g&&b&&b.height>0||y&&b&&c(b)?(n===null&&(n=new Ir(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,d){return d===yl?u.mapping=ds:d===bl&&(u.mapping=Ns),u}function c(u){let d=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&d++;return d===g}function l(u){let d=u.target;d.removeEventListener("dispose",l);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function ty(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ps("WebGLRenderer: "+n+" extension not supported."),s}}}function ny(i,e,t,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function c(f){let u=f.attributes;for(let d in u)e.update(u[d],i.ARRAY_BUFFER)}function l(f){let u=[],d=f.index,g=f.attributes.position,y=0;if(g===void 0)return;if(d!==null){let b=d.array;y=d.version;for(let M=0,x=b.length;M<x;M+=3){let T=b[M+0],w=b[M+1],C=b[M+2];u.push(T,w,w,C,C,T)}}else{let b=g.array;y=g.version;for(let M=0,x=b.length/3-1;M<x;M+=3){let T=M+0,w=M+1,C=M+2;u.push(T,w,w,C,C,T)}}let m=new(g.count>=65535?lo:ii)(u,1);m.version=y;let p=r.get(f);p&&e.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function iy(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*o),t.update(u,n,1)}function l(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let y=0;for(let m=0;m<d;m++)y+=u[m];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function sy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:$e("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ry(i,e,t){let n=new WeakMap,s=new at;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let S=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),y===!0&&(M=3);let x=a.attributes.position.count*M,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*T*4*f),C=new ao(w,x,T,f);C.type=Qt,C.needsUpdate=!0;let v=M*4;for(let _=0;_<f;_++){let E=m[_],A=p[_],P=b[_],I=x*T*4*_;for(let L=0;L<E.count;L++){let D=L*v;d===!0&&(s.fromBufferAttribute(E,L),w[I+D+0]=s.x,w[I+D+1]=s.y,w[I+D+2]=s.z,w[I+D+3]=0),g===!0&&(s.fromBufferAttribute(A,L),w[I+D+4]=s.x,w[I+D+5]=s.y,w[I+D+6]=s.z,w[I+D+7]=0),y===!0&&(s.fromBufferAttribute(P,L),w[I+D+8]=s.x,w[I+D+9]=s.y,w[I+D+10]=s.z,w[I+D+11]=P.itemSize===4?s.w:1)}}u={count:f,texture:C,size:new Se(x,T)},n.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function oy(i,e,t,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,f=l.geometry,u=e.get(l,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var ay={[Gh]:"LINEAR_TONE_MAPPING",[Hh]:"REINHARD_TONE_MAPPING",[Wh]:"CINEON_TONE_MAPPING",[Ro]:"ACES_FILMIC_TONE_MAPPING",[Xh]:"AGX_TONE_MAPPING",[Yh]:"NEUTRAL_TONE_MAPPING",[qh]:"CUSTOM_TONE_MAPPING"};function ly(i,e,t,n,s,r){let o=new Ln(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,depthTexture:s?new Ni(e,t):void 0}),a=new Ln(e,t,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),c=new wt;c.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Je([0,2,0,0,2,0],2));let l=new nl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ft(c,l),f=new Ar(-1,1,1,-1,0,1),u=null,d=null,g=!1,y,m=null,p=[],b=!1;this.setSize=function(M,x){o.setSize(M,x),a.setSize(M,x);for(let T=0;T<p.length;T++){let w=p[T];w.setSize&&w.setSize(M,x)}},this.setEffects=function(M){p=M,b=p.length>0&&p[0].isRenderPass===!0;let x=o.width,T=o.height;for(let w=0;w<p.length;w++){let C=p[w];C.setSize&&C.setSize(x,T)}},this.begin=function(M,x){if(g||M.toneMapping===ri&&p.length===0)return!1;if(m=x,x!==null){let T=x.width,w=x.height;(o.width!==T||o.height!==w)&&this.setSize(T,w)}return b===!1&&M.setRenderTarget(o),y=M.toneMapping,M.toneMapping=ri,!0},this.hasRenderPass=function(){return b},this.end=function(M,x){M.toneMapping=y,g=!0;let T=o,w=a;for(let C=0;C<p.length;C++){let v=p[C];if(v.enabled!==!1&&(v.render(M,w,T,x),v.needsSwap!==!1)){let S=T;T=w,w=S}}if(u!==M.outputColorSpace||d!==M.toneMapping){u=M.outputColorSpace,d=M.toneMapping,l.defines={},dt.getTransfer(u)===St&&(l.defines.SRGB_TRANSFER="");let C=ay[d];C&&(l.defines[C]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=T.texture,M.setRenderTarget(m),M.render(h,f),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),a.dispose(),c.dispose(),l.dispose()}}var dp=new dn,gu=new Ni(1,1),pp=new ao,mp=new Xa,gp=new fo,Zd=[],jd=[],$d=new Float32Array(16),Jd=new Float32Array(9),Kd=new Float32Array(4);function Lr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Zd[s];if(r===void 0&&(r=new Float32Array(s),Zd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function dc(i,e){let t=jd[e];t===void 0&&(t=new Int32Array(e),jd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function dy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Kd.set(n),i.uniformMatrix2fv(this.addr,!1,Kd),Yt(t,n)}}function py(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Jd.set(n),i.uniformMatrix3fv(this.addr,!1,Jd),Yt(t,n)}}function my(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;$d.set(n),i.uniformMatrix4fv(this.addr,!1,$d),Yt(t,n)}}function gy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function by(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function Sy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(gu.compareFunction=t.isReversedDepthBuffer()?oc:rc,r=gu):r=dp,t.setTexture2D(e||r,s)}function Ay(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||mp,s)}function Ty(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||gp,s)}function Ey(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||pp,s)}function Cy(i){switch(i){case 5126:return cy;case 35664:return hy;case 35665:return uy;case 35666:return fy;case 35674:return dy;case 35675:return py;case 35676:return my;case 5124:case 35670:return gy;case 35667:case 35671:return vy;case 35668:case 35672:return xy;case 35669:case 35673:return yy;case 5125:return by;case 36294:return _y;case 36295:return wy;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return Ay;case 35680:case 36300:case 36308:case 36293:return Ty;case 36289:case 36303:case 36311:case 36292:return Ey}}function Ry(i,e){i.uniform1fv(this.addr,e)}function Py(i,e){let t=Lr(e,this.size,2);i.uniform2fv(this.addr,t)}function Iy(i,e){let t=Lr(e,this.size,3);i.uniform3fv(this.addr,t)}function Ly(i,e){let t=Lr(e,this.size,4);i.uniform4fv(this.addr,t)}function Dy(i,e){let t=Lr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ky(i,e){let t=Lr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Uy(i,e){let t=Lr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Fy(i,e){i.uniform1iv(this.addr,e)}function Ny(i,e){i.uniform2iv(this.addr,e)}function By(i,e){i.uniform3iv(this.addr,e)}function Oy(i,e){i.uniform4iv(this.addr,e)}function zy(i,e){i.uniform1uiv(this.addr,e)}function Vy(i,e){i.uniform2uiv(this.addr,e)}function Gy(i,e){i.uniform3uiv(this.addr,e)}function Hy(i,e){i.uniform4uiv(this.addr,e)}function Wy(i,e,t){let n=this.cache,s=e.length,r=dc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=gu:o=dp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function qy(i,e,t){let n=this.cache,s=e.length,r=dc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||mp,r[o])}function Xy(i,e,t){let n=this.cache,s=e.length,r=dc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||gp,r[o])}function Yy(i,e,t){let n=this.cache,s=e.length,r=dc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||pp,r[o])}function Zy(i){switch(i){case 5126:return Ry;case 35664:return Py;case 35665:return Iy;case 35666:return Ly;case 35674:return Dy;case 35675:return ky;case 35676:return Uy;case 5124:case 35670:return Fy;case 35667:case 35671:return Ny;case 35668:case 35672:return By;case 35669:case 35673:return Oy;case 5125:return zy;case 36294:return Vy;case 36295:return Gy;case 36296:return Hy;case 35678:case 36198:case 36298:case 36306:case 35682:return Wy;case 35679:case 36299:case 36307:return qy;case 35680:case 36300:case 36308:case 36293:return Xy;case 36289:case 36303:case 36311:case 36292:return Yy}}var vu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cy(t.type)}},xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zy(t.type)}},yu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},pu=/(\w+)(\])?(\[|\.)?/g;function Qd(i,e){i.seq.push(e),i.map[e.id]=e}function jy(i,e,t){let n=i.name,s=n.length;for(pu.lastIndex=0;;){let r=pu.exec(n),o=pu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Qd(t,l===void 0?new vu(a,i,e):new xu(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new yu(a),Qd(t,f)),t=f}}}var Pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);jy(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function ep(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var $y=37297,Jy=0;function Ky(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var tp=new je;function Qy(i){dt._getMatrix(tp,dt.workingColorSpace,i);let e=`mat3( ${tp.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case oo:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function np(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Ky(i.getShaderSource(e),a)}else return r}function e1(i,e){let t=Qy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var t1={[Gh]:"Linear",[Hh]:"Reinhard",[Wh]:"Cineon",[Ro]:"ACESFilmic",[Xh]:"AgX",[Yh]:"Neutral",[qh]:"Custom"};function n1(i,e){let t=t1[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var cc=new F;function i1(){dt.getLuminanceCoefficients(cc);let i=cc.x.toFixed(4),e=cc.y.toFixed(4),t=cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vo).join(`
`)}function r1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function o1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Vo(i){return i!==""}function ip(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var a1=/^[ \t]*#include +<([\w\d./]+)>/gm;function bu(i){return i.replace(a1,c1)}var l1=new Map;function c1(i,e){let t=it[e];if(t===void 0){let n=l1.get(e);if(n!==void 0)t=it[n],Ge('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return bu(t)}var h1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rp(i){return i.replace(h1,u1)}function u1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function op(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var f1={[Fs]:"SHADOWMAP_TYPE_PCF",[Tr]:"SHADOWMAP_TYPE_VSM"};function d1(i){return f1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var p1={[ds]:"ENVMAP_TYPE_CUBE",[Ns]:"ENVMAP_TYPE_CUBE",[Po]:"ENVMAP_TYPE_CUBE_UV"};function m1(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":p1[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var g1={[Ns]:"ENVMAP_MODE_REFRACTION"};function v1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":g1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var x1={[xl]:"ENVMAP_BLENDING_MULTIPLY",[Sd]:"ENVMAP_BLENDING_MIX",[Ad]:"ENVMAP_BLENDING_ADD"};function y1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":x1[i.combine]||"ENVMAP_BLENDING_NONE"}function b1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function _1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=d1(t),l=m1(t),h=v1(t),f=y1(t),u=b1(t),d=s1(t),g=r1(r),y=s.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Vo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Vo).join(`
`),p.length>0&&(p+=`
`)):(m=[op(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vo).join(`
`),p=[op(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?it.tonemapping_pars_fragment:"",t.toneMapping!==ri?n1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,e1("linearToOutputTexel",t.outputColorSpace),i1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vo).join(`
`)),o=bu(o),o=ip(o,t),o=sp(o,t),a=bu(a),a=ip(a,t),a=sp(a,t),o=rp(o),a=rp(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=b+m+o,x=b+p+a,T=ep(s,s.VERTEX_SHADER,M),w=ep(s,s.FRAGMENT_SHADER,x);s.attachShader(y,T),s.attachShader(y,w),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function C(E){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(y)||"",P=s.getShaderInfoLog(T)||"",I=s.getShaderInfoLog(w)||"",L=A.trim(),D=P.trim(),U=I.trim(),z=!0,G=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,T,w);else{let W=np(s,T,"vertex"),Z=np(s,w,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+L+`
`+W+`
`+Z)}else L!==""?Ge("WebGLProgram: Program Info Log:",L):(D===""||U==="")&&(G=!1);G&&(E.diagnostics={runnable:z,programLog:L,vertexShader:{log:D,prefix:m},fragmentShader:{log:U,prefix:p}})}s.deleteShader(T),s.deleteShader(w),v=new Pr(s,y),S=o1(s,y)}let v;this.getUniforms=function(){return v===void 0&&C(this),v};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(y,$y)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jy++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=T,this.fragmentShader=w,this}var w1=0,_u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wu(e),t.set(e,n)),n}},wu=class{constructor(e){this.id=w1++,this.code=e,this.usedTimes=0}};function M1(i){return i===ms||i===Fo||i===No}function S1(i,e,t,n,s,r){let o=new mr,a=new _u,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return c.add(v),v===0?"uv":`uv${v}`}function y(v,S,_,E,A,P){let I=E.fog,L=A.geometry,D=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=e.get(v.envMap||D,U),G=z&&z.mapping===Po?z.image.height:null,W=d[v.type];v.precision!==null&&(u=n.getMaxPrecision(v.precision),u!==v.precision&&Ge("WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));let Z=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,oe=Z!==void 0?Z.length:0,pe=0;L.morphAttributes.position!==void 0&&(pe=1),L.morphAttributes.normal!==void 0&&(pe=2),L.morphAttributes.color!==void 0&&(pe=3);let Ae,Te,j,he;if(W){let Be=wi[W];Ae=Be.vertexShader,Te=Be.fragmentShader}else{Ae=v.vertexShader,Te=v.fragmentShader;let Be=a.getVertexShaderStage(v),Ft=a.getFragmentShaderStage(v);a.update(v,Be,Ft),j=Be.id,he=Ft.id}let me=i.getRenderTarget(),Ue=i.state.buffers.depth.getReversed(),Pe=A.isInstancedMesh===!0,Ce=A.isBatchedMesh===!0,Ke=!!v.map,Qe=!!v.matcap,ut=!!z,B=!!v.aoMap,V=!!v.lightMap,X=!!v.bumpMap&&v.wireframe===!1,J=!!v.normalMap,ne=!!v.displacementMap,K=!!v.emissiveMap,Q=!!v.metalnessMap,ae=!!v.roughnessMap,O=v.anisotropy>0,ke=v.clearcoat>0,we=v.dispersion>0,N=v.iridescence>0,R=v.sheen>0,H=v.transmission>0,q=O&&!!v.anisotropyMap,ee=ke&&!!v.clearcoatMap,de=ke&&!!v.clearcoatNormalMap,le=ke&&!!v.clearcoatRoughnessMap,te=N&&!!v.iridescenceMap,ce=N&&!!v.iridescenceThicknessMap,ye=R&&!!v.sheenColorMap,be=R&&!!v.sheenRoughnessMap,_e=!!v.specularMap,Me=!!v.specularColorMap,We=!!v.specularIntensityMap,Ye=H&&!!v.transmissionMap,tt=H&&!!v.thicknessMap,Y=!!v.gradientMap,fe=!!v.alphaMap,ue=v.alphaTest>0,Ee=!!v.alphaHash,Re=!!v.extensions,ve=ri;v.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(ve=i.toneMapping);let ze={shaderID:W,shaderType:v.type,shaderName:v.name,vertexShader:Ae,fragmentShader:Te,defines:v.defines,customVertexShaderID:j,customFragmentShaderID:he,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:Ce,batchingColor:Ce&&A._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&A.instanceColor!==null,instancingMorph:Pe&&A.morphTexture!==null,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ke,matcap:Qe,envMap:ut,envMapMode:ut&&z.mapping,envMapCubeUVHeight:G,aoMap:B,lightMap:V,bumpMap:X,normalMap:J,displacementMap:ne,emissiveMap:K,normalMapObjectSpace:J&&v.normalMapType===Rd,normalMapTangentSpace:J&&v.normalMapType===Bo,packedNormalMap:J&&v.normalMapType===Bo&&M1(v.normalMap.format),metalnessMap:Q,roughnessMap:ae,anisotropy:O,anisotropyMap:q,clearcoat:ke,clearcoatMap:ee,clearcoatNormalMap:de,clearcoatRoughnessMap:le,dispersion:we,iridescence:N,iridescenceMap:te,iridescenceThicknessMap:ce,sheen:R,sheenColorMap:ye,sheenRoughnessMap:be,specularMap:_e,specularColorMap:Me,specularIntensityMap:We,transmission:H,transmissionMap:Ye,thicknessMap:tt,gradientMap:Y,opaque:v.transparent===!1&&v.blending===Is&&v.alphaToCoverage===!1,alphaMap:fe,alphaTest:ue,alphaHash:Ee,combine:v.combine,mapUv:Ke&&g(v.map.channel),aoMapUv:B&&g(v.aoMap.channel),lightMapUv:V&&g(v.lightMap.channel),bumpMapUv:X&&g(v.bumpMap.channel),normalMapUv:J&&g(v.normalMap.channel),displacementMapUv:ne&&g(v.displacementMap.channel),emissiveMapUv:K&&g(v.emissiveMap.channel),metalnessMapUv:Q&&g(v.metalnessMap.channel),roughnessMapUv:ae&&g(v.roughnessMap.channel),anisotropyMapUv:q&&g(v.anisotropyMap.channel),clearcoatMapUv:ee&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:de&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:be&&g(v.sheenRoughnessMap.channel),specularMapUv:_e&&g(v.specularMap.channel),specularColorMapUv:Me&&g(v.specularColorMap.channel),specularIntensityMapUv:We&&g(v.specularIntensityMap.channel),transmissionMapUv:Ye&&g(v.transmissionMap.channel),thicknessMapUv:tt&&g(v.thicknessMap.channel),alphaMapUv:fe&&g(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(J||O),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!L.attributes.uv&&(Ke||fe),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&J===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ue,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:pe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:P.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&_.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:Ke&&v.map.isVideoTexture===!0&&dt.getTransfer(v.map.colorSpace)===St,decodeVideoTextureEmissive:K&&v.emissiveMap.isVideoTexture===!0&&dt.getTransfer(v.emissiveMap.colorSpace)===St,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===It,flipSided:v.side===sn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Re&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&v.extensions.multiDraw===!0||Ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function m(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let _ in v.defines)S.push(_),S.push(v.defines[_]);return v.isRawShaderMaterial===!1&&(p(S,v),b(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function p(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function b(v,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function M(v){let S=d[v.type],_;if(S){let E=wi[S];_=Vd.clone(E.uniforms)}else _=v.uniforms;return _}function x(v,S){let _=h.get(S);return _!==void 0?++_.usedTimes:(_=new _1(i,S,v,s),l.push(_),h.set(S,_)),_}function T(v){if(--v.usedTimes===0){let S=l.indexOf(v);l[S]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){a.remove(v)}function C(){a.dispose()}return{getParameters:y,getProgramCacheKey:m,getUniforms:M,acquireProgram:x,releaseProgram:T,releaseShaderCache:w,programs:l,dispose:C}}function A1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function T1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ap(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function lp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,g,y,m,p){let b=i[e];return b===void 0?(b={id:u.id,object:u,geometry:d,material:g,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:p},i[e]=b):(b.id=u.id,b.object=u,b.geometry=d,b.material=g,b.materialVariant=o(u),b.groupOrder=y,b.renderOrder=u.renderOrder,b.z=m,b.group=p),e++,b}function c(u,d,g,y,m,p){let b=a(u,d,g,y,m,p);g.transmission>0?n.push(b):g.transparent===!0?s.push(b):t.push(b)}function l(u,d,g,y,m,p){let b=a(u,d,g,y,m,p);g.transmission>0?n.unshift(b):g.transparent===!0?s.unshift(b):t.unshift(b)}function h(u,d,g){t.length>1&&t.sort(u||T1),n.length>1&&n.sort(d||ap),s.length>1&&s.sort(d||ap),g&&(t.reverse(),n.reverse(),s.reverse())}function f(){for(let u=e,d=i.length;u<d;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function E1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new lp,i.set(n,[o])):s>=r.length?(o=new lp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function C1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new He};break;case"SpotLight":t={position:new F,direction:new F,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function R1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var P1=0;function I1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function L1(i){let e=new C1,t=R1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let s=new F,r=new qe,o=new qe;function a(l){let h=0,f=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,y=0,m=0,p=0,b=0,M=0,x=0,T=0,w=0,C=0;l.sort(I1);for(let S=0,_=l.length;S<_;S++){let E=l[S],A=E.color,P=E.intensity,I=E.distance,L=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===ms?L=E.shadow.map.texture:L=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=A.r*P,f+=A.g*P,u+=A.b*P;else if(E.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(E.sh.coefficients[D],P);C++}else if(E.isDirectionalLight){let D=e.get(E);if(D.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let U=E.shadow,z=t.get(E);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize=U.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=L,n.directionalShadowMatrix[d]=E.shadow.matrix,b++}n.directional[d]=D,d++}else if(E.isSpotLight){let D=e.get(E);D.position.setFromMatrixPosition(E.matrixWorld),D.color.copy(A).multiplyScalar(P),D.distance=I,D.coneCos=Math.cos(E.angle),D.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),D.decay=E.decay,n.spot[y]=D;let U=E.shadow;if(E.map&&(n.spotLightMap[T]=E.map,T++,U.updateMatrices(E),E.castShadow&&w++),n.spotLightMatrix[y]=U.matrix,E.castShadow){let z=t.get(E);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize=U.mapSize,n.spotShadow[y]=z,n.spotShadowMap[y]=L,x++}y++}else if(E.isRectAreaLight){let D=e.get(E);D.color.copy(A).multiplyScalar(P),D.halfWidth.set(E.width*.5,0,0),D.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=D,m++}else if(E.isPointLight){let D=e.get(E);if(D.color.copy(E.color).multiplyScalar(E.intensity),D.distance=E.distance,D.decay=E.decay,E.castShadow){let U=E.shadow,z=t.get(E);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize=U.mapSize,z.shadowCameraNear=U.camera.near,z.shadowCameraFar=U.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=E.shadow.matrix,M++}n.point[g]=D,g++}else if(E.isHemisphereLight){let D=e.get(E);D.skyColor.copy(E.color).multiplyScalar(P),D.groundColor.copy(E.groundColor).multiplyScalar(P),n.hemi[p]=D,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let v=n.hash;(v.directionalLength!==d||v.pointLength!==g||v.spotLength!==y||v.rectAreaLength!==m||v.hemiLength!==p||v.numDirectionalShadows!==b||v.numPointShadows!==M||v.numSpotShadows!==x||v.numSpotMaps!==T||v.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,v.directionalLength=d,v.pointLength=g,v.spotLength=y,v.rectAreaLength=m,v.hemiLength=p,v.numDirectionalShadows=b,v.numPointShadows=M,v.numSpotShadows=x,v.numSpotMaps=T,v.numLightProbes=C,n.version=P1++)}function c(l,h){let f=0,u=0,d=0,g=0,y=0,m=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let M=l[p];if(M.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(M.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let x=n.point[u];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let x=n.hemi[y];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:n}}function cp(i){let e=new L1(i),t=[],n=[],s=[];function r(u){f.camera=u,t.length=0,n.length=0,s.length=0}function o(u){t.push(u)}function a(u){n.push(u)}function c(u){s.push(u)}function l(){e.setup(t)}function h(u){e.setupView(t,u)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function D1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new cp(i),e.set(s,[a])):r>=o.length?(a=new cp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var k1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U1=`uniform sampler2D shadow_pass;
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
}`,F1=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],N1=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],hp=new qe,zo=new F,mu=new F;function B1(i,e,t){let n=new yr,s=new Se,r=new Se,o=new at,a=new Mr,c=new il,l={},h=t.maxTextureSize,f={[ei]:sn,[sn]:ei,[It]:It},u=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:k1,fragmentShader:U1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new wt;g.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ft(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fs;let p=this.type;this.render=function(w,C,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===rd&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Fs);let S=i.getRenderTarget(),_=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),A=i.state;A.setBlending(bi),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let P=p!==this.type;P&&C.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(L=>L.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,L=w.length;I<L;I++){let D=w[I],U=D.shadow;if(U===void 0){Ge("WebGLShadowMap:",D,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let z=U.getFrameExtents();s.multiply(z),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,U.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=G,U.map===null||P===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Tr){if(D.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Ln(s.x,s.y,{format:ms,type:Sn,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),U.map.texture.name=D.name+".shadowMap",U.map.depthTexture=new Ni(s.x,s.y,Qt),U.map.depthTexture.name=D.name+".shadowMapDepth",U.map.depthTexture.format=mi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Kt,U.map.depthTexture.magFilter=Kt}else D.isPointLight?(U.map=new hc(s.x),U.map.depthTexture=new $a(s.x,oi)):(U.map=new Ln(s.x,s.y),U.map.depthTexture=new Ni(s.x,s.y,oi)),U.map.depthTexture.name=D.name+".shadowMap",U.map.depthTexture.format=mi,this.type===Fs?(U.map.depthTexture.compareFunction=G?oc:rc,U.map.depthTexture.minFilter=Pt,U.map.depthTexture.magFilter=Pt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Kt,U.map.depthTexture.magFilter=Kt);U.camera.updateProjectionMatrix()}let W=U.map.isWebGLCubeRenderTarget?6:1;for(let Z=0;Z<W;Z++){if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(U.map),i.clear());let oe=U.getViewport(Z);o.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),A.viewport(o)}if(D.isPointLight){let oe=U.camera,pe=U.matrix,Ae=D.distance||oe.far;Ae!==oe.far&&(oe.far=Ae,oe.updateProjectionMatrix()),zo.setFromMatrixPosition(D.matrixWorld),oe.position.copy(zo),mu.copy(oe.position),mu.add(F1[Z]),oe.up.copy(N1[Z]),oe.lookAt(mu),oe.updateMatrixWorld(),pe.makeTranslation(-zo.x,-zo.y,-zo.z),hp.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),U._frustum.setFromProjectionMatrix(hp,oe.coordinateSystem,oe.reversedDepth)}else U.updateMatrices(D);n=U.getFrustum(),x(C,v,U.camera,D,this.type)}U.isPointLightShadow!==!0&&this.type===Tr&&b(U,v),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,_,E)};function b(w,C){let v=e.update(y);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ln(s.x,s.y,{format:ms,type:Sn})),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,v,u,y,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,v,d,y,null)}function M(w,C,v,S){let _=null,E=v.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)_=E;else if(_=v.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let A=_.uuid,P=C.uuid,I=l[A];I===void 0&&(I={},l[A]=I);let L=I[P];L===void 0&&(L=_.clone(),I[P]=L,C.addEventListener("dispose",T)),_=L}if(_.visible=C.visible,_.wireframe=C.wireframe,S===Tr?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:f[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,v.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let A=i.properties.get(_);A.light=v}return _}function x(w,C,v,S,_){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===Tr)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,w.matrixWorld);let P=e.update(w),I=w.material;if(Array.isArray(I)){let L=P.groups;for(let D=0,U=L.length;D<U;D++){let z=L[D],G=I[z.materialIndex];if(G&&G.visible){let W=M(w,G,S,_);w.onBeforeShadow(i,w,C,v,P,W,z),i.renderBufferDirect(v,null,P,W,w,z),w.onAfterShadow(i,w,C,v,P,W,z)}}}else if(I.visible){let L=M(w,I,S,_);w.onBeforeShadow(i,w,C,v,P,L,null),i.renderBufferDirect(v,null,P,L,w,null),w.onAfterShadow(i,w,C,v,P,L,null)}}let A=w.children;for(let P=0,I=A.length;P<I;P++)x(A[P],C,v,S,_)}function T(w){w.target.removeEventListener("dispose",T);for(let v in l){let S=l[v],_=w.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}function O1(i,e){function t(){let Y=!1,fe=new at,ue=null,Ee=new at(0,0,0,0);return{setMask:function(Re){ue!==Re&&!Y&&(i.colorMask(Re,Re,Re,Re),ue=Re)},setLocked:function(Re){Y=Re},setClear:function(Re,ve,ze,Be,Ft){Ft===!0&&(Re*=Be,ve*=Be,ze*=Be),fe.set(Re,ve,ze,Be),Ee.equals(fe)===!1&&(i.clearColor(Re,ve,ze,Be),Ee.copy(fe))},reset:function(){Y=!1,ue=null,Ee.set(-1,0,0,0)}}}function n(){let Y=!1,fe=!1,ue=null,Ee=null,Re=null;return{setReversed:function(ve){if(fe!==ve){let ze=e.get("EXT_clip_control");ve?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),fe=ve;let Be=Re;Re=null,this.setClear(Be)}},getReversed:function(){return fe},setTest:function(ve){ve?me(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(ve){ue!==ve&&!Y&&(i.depthMask(ve),ue=ve)},setFunc:function(ve){if(fe&&(ve=Od[ve]),Ee!==ve){switch(ve){case Ua:i.depthFunc(i.NEVER);break;case Fa:i.depthFunc(i.ALWAYS);break;case Na:i.depthFunc(i.LESS);break;case Ls:i.depthFunc(i.LEQUAL);break;case Ba:i.depthFunc(i.EQUAL);break;case Oa:i.depthFunc(i.GEQUAL);break;case za:i.depthFunc(i.GREATER);break;case Va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=ve}},setLocked:function(ve){Y=ve},setClear:function(ve){Re!==ve&&(Re=ve,fe&&(ve=1-ve),i.clearDepth(ve))},reset:function(){Y=!1,ue=null,Ee=null,Re=null,fe=!1}}}function s(){let Y=!1,fe=null,ue=null,Ee=null,Re=null,ve=null,ze=null,Be=null,Ft=null;return{setTest:function(xt){Y||(xt?me(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(xt){fe!==xt&&!Y&&(i.stencilMask(xt),fe=xt)},setFunc:function(xt,bn,Vn){(ue!==xt||Ee!==bn||Re!==Vn)&&(i.stencilFunc(xt,bn,Vn),ue=xt,Ee=bn,Re=Vn)},setOp:function(xt,bn,Vn){(ve!==xt||ze!==bn||Be!==Vn)&&(i.stencilOp(xt,bn,Vn),ve=xt,ze=bn,Be=Vn)},setLocked:function(xt){Y=xt},setClear:function(xt){Ft!==xt&&(i.clearStencil(xt),Ft=xt)},reset:function(){Y=!1,fe=null,ue=null,Ee=null,Re=null,ve=null,ze=null,Be=null,Ft=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},u={},d=new WeakMap,g=[],y=null,m=!1,p=null,b=null,M=null,x=null,T=null,w=null,C=null,v=new He(0,0,0),S=0,_=!1,E=null,A=null,P=null,I=null,L=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,z=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(G)[1]),U=z>=1):G.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),U=z>=2);let W=null,Z={},oe=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),Ae=new at().fromArray(oe),Te=new at().fromArray(pe);function j(Y,fe,ue,Ee){let Re=new Uint8Array(4),ve=i.createTexture();i.bindTexture(Y,ve),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<ue;ze++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,Re):i.texImage2D(fe+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Re);return ve}let he={};he[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),me(i.DEPTH_TEST),o.setFunc(Ls),X(!1),J(Bh),me(i.CULL_FACE),B(bi);function me(Y){h[Y]!==!0&&(i.enable(Y),h[Y]=!0)}function Ue(Y){h[Y]!==!1&&(i.disable(Y),h[Y]=!1)}function Pe(Y,fe){return u[Y]!==fe?(i.bindFramebuffer(Y,fe),u[Y]=fe,Y===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=fe),Y===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function Ce(Y,fe){let ue=g,Ee=!1;if(Y){ue=d.get(fe),ue===void 0&&(ue=[],d.set(fe,ue));let Re=Y.textures;if(ue.length!==Re.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,ze=Re.length;ve<ze;ve++)ue[ve]=i.COLOR_ATTACHMENT0+ve;ue.length=Re.length,Ee=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(ue)}function Ke(Y){return y!==Y?(i.useProgram(Y),y=Y,!0):!1}let Qe={[is]:i.FUNC_ADD,[ad]:i.FUNC_SUBTRACT,[ld]:i.FUNC_REVERSE_SUBTRACT};Qe[cd]=i.MIN,Qe[hd]=i.MAX;let ut={[ud]:i.ZERO,[fd]:i.ONE,[dd]:i.SRC_COLOR,[Da]:i.SRC_ALPHA,[yd]:i.SRC_ALPHA_SATURATE,[vd]:i.DST_COLOR,[md]:i.DST_ALPHA,[pd]:i.ONE_MINUS_SRC_COLOR,[ka]:i.ONE_MINUS_SRC_ALPHA,[xd]:i.ONE_MINUS_DST_COLOR,[gd]:i.ONE_MINUS_DST_ALPHA,[bd]:i.CONSTANT_COLOR,[_d]:i.ONE_MINUS_CONSTANT_COLOR,[wd]:i.CONSTANT_ALPHA,[Md]:i.ONE_MINUS_CONSTANT_ALPHA};function B(Y,fe,ue,Ee,Re,ve,ze,Be,Ft,xt){if(Y===bi){m===!0&&(Ue(i.BLEND),m=!1);return}if(m===!1&&(me(i.BLEND),m=!0),Y!==od){if(Y!==p||xt!==_){if((b!==is||T!==is)&&(i.blendEquation(i.FUNC_ADD),b=is,T=is),xt)switch(Y){case Is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oh:i.blendFunc(i.ONE,i.ONE);break;case zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",Y);break}else switch(Y){case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zh:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vh:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",Y);break}M=null,x=null,w=null,C=null,v.set(0,0,0),S=0,p=Y,_=xt}return}Re=Re||fe,ve=ve||ue,ze=ze||Ee,(fe!==b||Re!==T)&&(i.blendEquationSeparate(Qe[fe],Qe[Re]),b=fe,T=Re),(ue!==M||Ee!==x||ve!==w||ze!==C)&&(i.blendFuncSeparate(ut[ue],ut[Ee],ut[ve],ut[ze]),M=ue,x=Ee,w=ve,C=ze),(Be.equals(v)===!1||Ft!==S)&&(i.blendColor(Be.r,Be.g,Be.b,Ft),v.copy(Be),S=Ft),p=Y,_=!1}function V(Y,fe){Y.side===It?Ue(i.CULL_FACE):me(i.CULL_FACE);let ue=Y.side===sn;fe&&(ue=!ue),X(ue),Y.blending===Is&&Y.transparent===!1?B(bi):B(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Ee=Y.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),K(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function X(Y){E!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),E=Y)}function J(Y){Y!==id?(me(i.CULL_FACE),Y!==A&&(Y===Bh?i.cullFace(i.BACK):Y===sd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),A=Y}function ne(Y){Y!==P&&(U&&i.lineWidth(Y),P=Y)}function K(Y,fe,ue){Y?(me(i.POLYGON_OFFSET_FILL),(I!==fe||L!==ue)&&(I=fe,L=ue,o.getReversed()&&(fe=-fe),i.polygonOffset(fe,ue))):Ue(i.POLYGON_OFFSET_FILL)}function Q(Y){Y?me(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function ae(Y){Y===void 0&&(Y=i.TEXTURE0+D-1),W!==Y&&(i.activeTexture(Y),W=Y)}function O(Y,fe,ue){ue===void 0&&(W===null?ue=i.TEXTURE0+D-1:ue=W);let Ee=Z[ue];Ee===void 0&&(Ee={type:void 0,texture:void 0},Z[ue]=Ee),(Ee.type!==Y||Ee.texture!==fe)&&(W!==ue&&(i.activeTexture(ue),W=ue),i.bindTexture(Y,fe||he[Y]),Ee.type=Y,Ee.texture=fe)}function ke(){let Y=Z[W];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function we(){try{i.compressedTexImage2D(...arguments)}catch(Y){$e("WebGLState:",Y)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(Y){$e("WebGLState:",Y)}}function R(){try{i.texSubImage2D(...arguments)}catch(Y){$e("WebGLState:",Y)}}function H(){try{i.texSubImage3D(...arguments)}catch(Y){$e("WebGLState:",Y)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){$e("WebGLState:",Y)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){$e("WebGLState:",Y)}}function de(){try{i.texStorage2D(...arguments)}catch(Y){$e("WebGLState:",Y)}}function le(){try{i.texStorage3D(...arguments)}catch(Y){$e("WebGLState:",Y)}}function te(){try{i.texImage2D(...arguments)}catch(Y){$e("WebGLState:",Y)}}function ce(){try{i.texImage3D(...arguments)}catch(Y){$e("WebGLState:",Y)}}function ye(Y){return f[Y]!==void 0?f[Y]:i.getParameter(Y)}function be(Y,fe){f[Y]!==fe&&(i.pixelStorei(Y,fe),f[Y]=fe)}function _e(Y){Ae.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),Ae.copy(Y))}function Me(Y){Te.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),Te.copy(Y))}function We(Y,fe){let ue=l.get(fe);ue===void 0&&(ue=new WeakMap,l.set(fe,ue));let Ee=ue.get(Y);Ee===void 0&&(Ee=i.getUniformBlockIndex(fe,Y.name),ue.set(Y,Ee))}function Ye(Y,fe){let Ee=l.get(fe).get(Y);c.get(fe)!==Ee&&(i.uniformBlockBinding(fe,Ee,Y.__bindingPointIndex),c.set(fe,Ee))}function tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},W=null,Z={},u={},d=new WeakMap,g=[],y=null,m=!1,p=null,b=null,M=null,x=null,T=null,w=null,C=null,v=new He(0,0,0),S=0,_=!1,E=null,A=null,P=null,I=null,L=null,Ae.set(0,0,i.canvas.width,i.canvas.height),Te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:me,disable:Ue,bindFramebuffer:Pe,drawBuffers:Ce,useProgram:Ke,setBlending:B,setMaterial:V,setFlipSided:X,setCullFace:J,setLineWidth:ne,setPolygonOffset:K,setScissorTest:Q,activeTexture:ae,bindTexture:O,unbindTexture:ke,compressedTexImage2D:we,compressedTexImage3D:N,texImage2D:te,texImage3D:ce,pixelStorei:be,getParameter:ye,updateUBOMapping:We,uniformBlockBinding:Ye,texStorage2D:de,texStorage3D:le,texSubImage2D:R,texSubImage3D:H,compressedTexSubImage2D:q,compressedTexSubImage3D:ee,scissor:_e,viewport:Me,reset:tt}}function z1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Se,h=new WeakMap,f=new Set,u,d=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(N,R){return g?new OffscreenCanvas(N,R):ur("canvas")}function m(N,R,H){let q=1,ee=we(N);if((ee.width>H||ee.height>H)&&(q=H/Math.max(ee.width,ee.height)),q<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let de=Math.floor(q*ee.width),le=Math.floor(q*ee.height);u===void 0&&(u=y(de,le));let te=R?y(de,le):u;return te.width=de,te.height=le,te.getContext("2d").drawImage(N,0,0,de,le),Ge("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+de+"x"+le+")."),te}else return"data"in N&&Ge("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),N;return N}function p(N){return N.generateMipmaps}function b(N){i.generateMipmap(N)}function M(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(N,R,H,q,ee,de=!1){if(N!==null){if(i[N]!==void 0)return i[N];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let le;q&&(le=e.get("EXT_texture_norm16"),le||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=R;if(R===i.RED&&(H===i.FLOAT&&(te=i.R32F),H===i.HALF_FLOAT&&(te=i.R16F),H===i.UNSIGNED_BYTE&&(te=i.R8),H===i.UNSIGNED_SHORT&&le&&(te=le.R16_EXT),H===i.SHORT&&le&&(te=le.R16_SNORM_EXT)),R===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(te=i.R8UI),H===i.UNSIGNED_SHORT&&(te=i.R16UI),H===i.UNSIGNED_INT&&(te=i.R32UI),H===i.BYTE&&(te=i.R8I),H===i.SHORT&&(te=i.R16I),H===i.INT&&(te=i.R32I)),R===i.RG&&(H===i.FLOAT&&(te=i.RG32F),H===i.HALF_FLOAT&&(te=i.RG16F),H===i.UNSIGNED_BYTE&&(te=i.RG8),H===i.UNSIGNED_SHORT&&le&&(te=le.RG16_EXT),H===i.SHORT&&le&&(te=le.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(te=i.RG8UI),H===i.UNSIGNED_SHORT&&(te=i.RG16UI),H===i.UNSIGNED_INT&&(te=i.RG32UI),H===i.BYTE&&(te=i.RG8I),H===i.SHORT&&(te=i.RG16I),H===i.INT&&(te=i.RG32I)),R===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(te=i.RGB8UI),H===i.UNSIGNED_SHORT&&(te=i.RGB16UI),H===i.UNSIGNED_INT&&(te=i.RGB32UI),H===i.BYTE&&(te=i.RGB8I),H===i.SHORT&&(te=i.RGB16I),H===i.INT&&(te=i.RGB32I)),R===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),H===i.UNSIGNED_INT&&(te=i.RGBA32UI),H===i.BYTE&&(te=i.RGBA8I),H===i.SHORT&&(te=i.RGBA16I),H===i.INT&&(te=i.RGBA32I)),R===i.RGB&&(H===i.UNSIGNED_SHORT&&le&&(te=le.RGB16_EXT),H===i.SHORT&&le&&(te=le.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),R===i.RGBA){let ce=de?oo:dt.getTransfer(ee);H===i.FLOAT&&(te=i.RGBA32F),H===i.HALF_FLOAT&&(te=i.RGBA16F),H===i.UNSIGNED_BYTE&&(te=ce===St?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&le&&(te=le.RGBA16_EXT),H===i.SHORT&&le&&(te=le.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function T(N,R){let H;return N?R===null||R===oi||R===Cr?H=i.DEPTH24_STENCIL8:R===Qt?H=i.DEPTH32F_STENCIL8:R===Er&&(H=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===oi||R===Cr?H=i.DEPTH_COMPONENT24:R===Qt?H=i.DEPTH_COMPONENT32F:R===Er&&(H=i.DEPTH_COMPONENT16),H}function w(N,R){return p(N)===!0||N.isFramebufferTexture&&N.minFilter!==Kt&&N.minFilter!==Pt?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function C(N){let R=N.target;R.removeEventListener("dispose",C),S(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function v(N){let R=N.target;R.removeEventListener("dispose",v),E(R)}function S(N){let R=n.get(N);if(R.__webglInit===void 0)return;let H=N.source,q=d.get(H);if(q){let ee=q[R.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&_(N),Object.keys(q).length===0&&d.delete(H)}n.remove(N)}function _(N){let R=n.get(N);i.deleteTexture(R.__webglTexture);let H=N.source,q=d.get(H);delete q[R.__cacheKey],o.memory.textures--}function E(N){let R=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(R.__webglFramebuffer[q]))for(let ee=0;ee<R.__webglFramebuffer[q].length;ee++)i.deleteFramebuffer(R.__webglFramebuffer[q][ee]);else i.deleteFramebuffer(R.__webglFramebuffer[q]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[q])}else{if(Array.isArray(R.__webglFramebuffer))for(let q=0;q<R.__webglFramebuffer.length;q++)i.deleteFramebuffer(R.__webglFramebuffer[q]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let q=0;q<R.__webglColorRenderbuffer.length;q++)R.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[q]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let H=N.textures;for(let q=0,ee=H.length;q<ee;q++){let de=n.get(H[q]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),o.memory.textures--),n.remove(H[q])}n.remove(N)}let A=0;function P(){A=0}function I(){return A}function L(N){A=N}function D(){let N=A;return N>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),A+=1,N}function U(N){let R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function z(N,R){let H=n.get(N);if(N.isVideoTexture&&O(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&H.__version!==N.version){let q=N.image;if(q===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Ue(H,N,R);return}}else N.isExternalTexture&&(H.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+R)}function G(N,R){let H=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&H.__version!==N.version){Ue(H,N,R);return}else N.isExternalTexture&&(H.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+R)}function W(N,R){let H=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&H.__version!==N.version){Ue(H,N,R);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+R)}function Z(N,R){let H=n.get(N);if(N.isCubeDepthTexture!==!0&&N.version>0&&H.__version!==N.version){Pe(H,N,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+R)}let oe={[ti]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[Ga]:i.MIRRORED_REPEAT},pe={[Kt]:i.NEAREST,[Ed]:i.NEAREST_MIPMAP_NEAREST,[Io]:i.NEAREST_MIPMAP_LINEAR,[Pt]:i.LINEAR,[_l]:i.LINEAR_MIPMAP_NEAREST,[Fn]:i.LINEAR_MIPMAP_LINEAR},Ae={[Pd]:i.NEVER,[Ud]:i.ALWAYS,[Id]:i.LESS,[rc]:i.LEQUAL,[Ld]:i.EQUAL,[oc]:i.GEQUAL,[Dd]:i.GREATER,[kd]:i.NOTEQUAL};function Te(N,R){if(R.type===Qt&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Pt||R.magFilter===_l||R.magFilter===Io||R.magFilter===Fn||R.minFilter===Pt||R.minFilter===_l||R.minFilter===Io||R.minFilter===Fn)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,oe[R.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,oe[R.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,oe[R.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,pe[R.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,pe[R.minFilter]),R.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Ae[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Kt||R.minFilter!==Io&&R.minFilter!==Fn||R.type===Qt&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function j(N,R){let H=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",C));let q=R.source,ee=d.get(q);ee===void 0&&(ee={},d.set(q,ee));let de=U(R);if(de!==N.__cacheKey){ee[de]===void 0&&(ee[de]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ee[de].usedTimes++;let le=ee[N.__cacheKey];le!==void 0&&(ee[N.__cacheKey].usedTimes--,le.usedTimes===0&&_(R)),N.__cacheKey=de,N.__webglTexture=ee[de].texture}return H}function he(N,R,H){return Math.floor(Math.floor(N/H)/R)}function me(N,R,H,q){let de=N.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,H,q,R.data);else{de.sort((be,_e)=>be.start-_e.start);let le=0;for(let be=1;be<de.length;be++){let _e=de[le],Me=de[be],We=_e.start+_e.count,Ye=he(Me.start,R.width,4),tt=he(_e.start,R.width,4);Me.start<=We+1&&Ye===tt&&he(Me.start+Me.count-1,R.width,4)===Ye?_e.count=Math.max(_e.count,Me.start+Me.count-_e.start):(++le,de[le]=Me)}de.length=le+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),ce=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let be=0,_e=de.length;be<_e;be++){let Me=de[be],We=Math.floor(Me.start/4),Ye=Math.ceil(Me.count/4),tt=We%R.width,Y=Math.floor(We/R.width),fe=Ye,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),t.pixelStorei(i.UNPACK_SKIP_ROWS,Y),t.texSubImage2D(i.TEXTURE_2D,0,tt,Y,fe,ue,H,q,R.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function Ue(N,R,H){let q=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(q=i.TEXTURE_3D);let ee=j(N,R),de=R.source;t.bindTexture(q,N.__webglTexture,i.TEXTURE0+H);let le=n.get(de);if(de.version!==le.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let ue=dt.getPrimaries(dt.workingColorSpace),Ee=R.colorSpace===Bi?null:dt.getPrimaries(R.colorSpace),Re=R.colorSpace===Bi||ue===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let ce=m(R.image,!1,s.maxTextureSize);ce=ke(R,ce);let ye=r.convert(R.format,R.colorSpace),be=r.convert(R.type),_e=x(R.internalFormat,ye,be,R.normalized,R.colorSpace,R.isVideoTexture);Te(q,R);let Me,We=R.mipmaps,Ye=R.isVideoTexture!==!0,tt=le.__version===void 0||ee===!0,Y=de.dataReady,fe=w(R,ce);if(R.isDepthTexture)_e=T(R.format===ps,R.type),tt&&(Ye?t.texStorage2D(i.TEXTURE_2D,1,_e,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,_e,ce.width,ce.height,0,ye,be,null));else if(R.isDataTexture)if(We.length>0){Ye&&tt&&t.texStorage2D(i.TEXTURE_2D,fe,_e,We[0].width,We[0].height);for(let ue=0,Ee=We.length;ue<Ee;ue++)Me=We[ue],Ye?Y&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Me.width,Me.height,ye,be,Me.data):t.texImage2D(i.TEXTURE_2D,ue,_e,Me.width,Me.height,0,ye,be,Me.data);R.generateMipmaps=!1}else Ye?(tt&&t.texStorage2D(i.TEXTURE_2D,fe,_e,ce.width,ce.height),Y&&me(R,ce,ye,be)):t.texImage2D(i.TEXTURE_2D,0,_e,ce.width,ce.height,0,ye,be,ce.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ye&&tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,_e,We[0].width,We[0].height,ce.depth);for(let ue=0,Ee=We.length;ue<Ee;ue++)if(Me=We[ue],R.format!==gn)if(ye!==null)if(Ye){if(Y)if(R.layerUpdates.size>0){let Re=cu(Me.width,Me.height,R.format,R.type);for(let ve of R.layerUpdates){let ze=Me.data.subarray(ve*Re/Me.data.BYTES_PER_ELEMENT,(ve+1)*Re/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,ve,Me.width,Me.height,1,ye,ze)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Me.width,Me.height,ce.depth,ye,Me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,_e,Me.width,Me.height,ce.depth,0,Me.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?Y&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Me.width,Me.height,ce.depth,ye,be,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,_e,Me.width,Me.height,ce.depth,0,ye,be,Me.data)}else{Ye&&tt&&t.texStorage2D(i.TEXTURE_2D,fe,_e,We[0].width,We[0].height);for(let ue=0,Ee=We.length;ue<Ee;ue++)Me=We[ue],R.format!==gn?ye!==null?Ye?Y&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,Me.width,Me.height,ye,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,_e,Me.width,Me.height,0,Me.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?Y&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Me.width,Me.height,ye,be,Me.data):t.texImage2D(i.TEXTURE_2D,ue,_e,Me.width,Me.height,0,ye,be,Me.data)}else if(R.isDataArrayTexture)if(Ye){if(tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,_e,ce.width,ce.height,ce.depth),Y)if(R.layerUpdates.size>0){let ue=cu(ce.width,ce.height,R.format,R.type);for(let Ee of R.layerUpdates){let Re=ce.data.subarray(Ee*ue/ce.data.BYTES_PER_ELEMENT,(Ee+1)*ue/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ee,ce.width,ce.height,1,ye,be,Re)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,ye,be,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,_e,ce.width,ce.height,ce.depth,0,ye,be,ce.data);else if(R.isData3DTexture)Ye?(tt&&t.texStorage3D(i.TEXTURE_3D,fe,_e,ce.width,ce.height,ce.depth),Y&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,ye,be,ce.data)):t.texImage3D(i.TEXTURE_3D,0,_e,ce.width,ce.height,ce.depth,0,ye,be,ce.data);else if(R.isFramebufferTexture){if(tt)if(Ye)t.texStorage2D(i.TEXTURE_2D,fe,_e,ce.width,ce.height);else{let ue=ce.width,Ee=ce.height;for(let Re=0;Re<fe;Re++)t.texImage2D(i.TEXTURE_2D,Re,_e,ue,Ee,0,ye,be,null),ue>>=1,Ee>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in i){let ue=i.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),ce.parentNode!==ue){ue.appendChild(ce),f.add(R),ue.onpaint=Ee=>{let Re=Ee.changedElements;for(let ve of f)Re.includes(ve.image)&&(ve.needsUpdate=!0)},ue.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ce);else{let Re=i.RGBA,ve=i.RGBA,ze=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Re,ve,ze,ce)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(We.length>0){if(Ye&&tt){let ue=we(We[0]);t.texStorage2D(i.TEXTURE_2D,fe,_e,ue.width,ue.height)}for(let ue=0,Ee=We.length;ue<Ee;ue++)Me=We[ue],Ye?Y&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ye,be,Me):t.texImage2D(i.TEXTURE_2D,ue,_e,ye,be,Me);R.generateMipmaps=!1}else if(Ye){if(tt){let ue=we(ce);t.texStorage2D(i.TEXTURE_2D,fe,_e,ue.width,ue.height)}Y&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,be,ce)}else t.texImage2D(i.TEXTURE_2D,0,_e,ye,be,ce);p(R)&&b(q),le.__version=de.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function Pe(N,R,H){if(R.image.length!==6)return;let q=j(N,R),ee=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+H);let de=n.get(ee);if(ee.version!==de.__version||q===!0){t.activeTexture(i.TEXTURE0+H);let le=dt.getPrimaries(dt.workingColorSpace),te=R.colorSpace===Bi?null:dt.getPrimaries(R.colorSpace),ce=R.colorSpace===Bi||le===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let ye=R.isCompressedTexture||R.image[0].isCompressedTexture,be=R.image[0]&&R.image[0].isDataTexture,_e=[];for(let ve=0;ve<6;ve++)!ye&&!be?_e[ve]=m(R.image[ve],!0,s.maxCubemapSize):_e[ve]=be?R.image[ve].image:R.image[ve],_e[ve]=ke(R,_e[ve]);let Me=_e[0],We=r.convert(R.format,R.colorSpace),Ye=r.convert(R.type),tt=x(R.internalFormat,We,Ye,R.normalized,R.colorSpace),Y=R.isVideoTexture!==!0,fe=de.__version===void 0||q===!0,ue=ee.dataReady,Ee=w(R,Me);Te(i.TEXTURE_CUBE_MAP,R);let Re;if(ye){Y&&fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,tt,Me.width,Me.height);for(let ve=0;ve<6;ve++){Re=_e[ve].mipmaps;for(let ze=0;ze<Re.length;ze++){let Be=Re[ze];R.format!==gn?We!==null?Y?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze,0,0,Be.width,Be.height,We,Be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze,tt,Be.width,Be.height,0,Be.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze,0,0,Be.width,Be.height,We,Ye,Be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze,tt,Be.width,Be.height,0,We,Ye,Be.data)}}}else{if(Re=R.mipmaps,Y&&fe){Re.length>0&&Ee++;let ve=we(_e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,tt,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(be){Y?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,_e[ve].width,_e[ve].height,We,Ye,_e[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,tt,_e[ve].width,_e[ve].height,0,We,Ye,_e[ve].data);for(let ze=0;ze<Re.length;ze++){let Ft=Re[ze].image[ve].image;Y?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze+1,0,0,Ft.width,Ft.height,We,Ye,Ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze+1,tt,Ft.width,Ft.height,0,We,Ye,Ft.data)}}else{Y?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,We,Ye,_e[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,tt,We,Ye,_e[ve]);for(let ze=0;ze<Re.length;ze++){let Be=Re[ze];Y?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze+1,0,0,We,Ye,Be.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze+1,tt,We,Ye,Be.image[ve])}}}p(R)&&b(i.TEXTURE_CUBE_MAP),de.__version=ee.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function Ce(N,R,H,q,ee,de){let le=r.convert(H.format,H.colorSpace),te=r.convert(H.type),ce=x(H.internalFormat,le,te,H.normalized,H.colorSpace),ye=n.get(R),be=n.get(H);if(be.__renderTarget=R,!ye.__hasExternalTextures){let _e=Math.max(1,R.width>>de),Me=Math.max(1,R.height>>de);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,de,ce,_e,Me,R.depth,0,le,te,null):t.texImage2D(ee,de,ce,_e,Me,0,le,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),ae(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,ee,be.__webglTexture,0,Q(R)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,ee,be.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(N,R,H){if(i.bindRenderbuffer(i.RENDERBUFFER,N),R.depthBuffer){let q=R.depthTexture,ee=q&&q.isDepthTexture?q.type:null,de=T(R.stencilBuffer,ee),le=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ae(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q(R),de,R.width,R.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Q(R),de,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,de,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,N)}else{let q=R.textures;for(let ee=0;ee<q.length;ee++){let de=q[ee],le=r.convert(de.format,de.colorSpace),te=r.convert(de.type),ce=x(de.internalFormat,le,te,de.normalized,de.colorSpace);ae(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q(R),ce,R.width,R.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Q(R),ce,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ce,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Qe(N,R,H){let q=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(R.depthTexture);if(ee.__renderTarget=R,(!ee.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),q){if(ee.__webglInit===void 0&&(ee.__webglInit=!0,R.depthTexture.addEventListener("dispose",C)),ee.__webglTexture===void 0){ee.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),Te(i.TEXTURE_CUBE_MAP,R.depthTexture);let ye=r.convert(R.depthTexture.format),be=r.convert(R.depthTexture.type),_e;R.depthTexture.format===mi?_e=i.DEPTH_COMPONENT24:R.depthTexture.format===ps&&(_e=i.DEPTH24_STENCIL8);for(let Me=0;Me<6;Me++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,_e,R.width,R.height,0,ye,be,null)}}else z(R.depthTexture,0);let de=ee.__webglTexture,le=Q(R),te=q?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,ce=R.depthTexture.format===ps?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===mi)ae(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,te,de,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,ce,te,de,0);else if(R.depthTexture.format===ps)ae(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,te,de,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,ce,te,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ut(N){let R=n.get(N),H=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){let q=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),q){let ee=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,q.removeEventListener("dispose",ee)};q.addEventListener("dispose",ee),R.__depthDisposeCallback=ee}R.__boundDepthTexture=q}if(N.depthTexture&&!R.__autoAllocateDepthBuffer)if(H)for(let q=0;q<6;q++)Qe(R.__webglFramebuffer[q],N,q);else{let q=N.texture.mipmaps;q&&q.length>0?Qe(R.__webglFramebuffer[0],N,0):Qe(R.__webglFramebuffer,N,0)}else if(H){R.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[q]),R.__webglDepthbuffer[q]===void 0)R.__webglDepthbuffer[q]=i.createRenderbuffer(),Ke(R.__webglDepthbuffer[q],N,!1);else{let ee=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=R.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,de)}}else{let q=N.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),Ke(R.__webglDepthbuffer,N,!1);else{let ee=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,de)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function B(N,R,H){let q=n.get(N);R!==void 0&&Ce(q.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&ut(N)}function V(N){let R=N.texture,H=n.get(N),q=n.get(R);N.addEventListener("dispose",v);let ee=N.textures,de=N.isWebGLCubeRenderTarget===!0,le=ee.length>1;if(le||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=R.version,o.memory.textures++),de){H.__webglFramebuffer=[];for(let te=0;te<6;te++)if(R.mipmaps&&R.mipmaps.length>0){H.__webglFramebuffer[te]=[];for(let ce=0;ce<R.mipmaps.length;ce++)H.__webglFramebuffer[te][ce]=i.createFramebuffer()}else H.__webglFramebuffer[te]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){H.__webglFramebuffer=[];for(let te=0;te<R.mipmaps.length;te++)H.__webglFramebuffer[te]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(le)for(let te=0,ce=ee.length;te<ce;te++){let ye=n.get(ee[te]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&ae(N)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let te=0;te<ee.length;te++){let ce=ee[te];H.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[te]);let ye=r.convert(ce.format,ce.colorSpace),be=r.convert(ce.type),_e=x(ce.internalFormat,ye,be,ce.normalized,ce.colorSpace,N.isXRRenderTarget===!0),Me=Q(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,_e,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,H.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Ke(H.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Te(i.TEXTURE_CUBE_MAP,R);for(let te=0;te<6;te++)if(R.mipmaps&&R.mipmaps.length>0)for(let ce=0;ce<R.mipmaps.length;ce++)Ce(H.__webglFramebuffer[te][ce],N,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ce);else Ce(H.__webglFramebuffer[te],N,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);p(R)&&b(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(le){for(let te=0,ce=ee.length;te<ce;te++){let ye=ee[te],be=n.get(ye),_e=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(_e=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,be.__webglTexture),Te(_e,ye),Ce(H.__webglFramebuffer,N,ye,i.COLOR_ATTACHMENT0+te,_e,0),p(ye)&&b(_e)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(te=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,q.__webglTexture),Te(te,R),R.mipmaps&&R.mipmaps.length>0)for(let ce=0;ce<R.mipmaps.length;ce++)Ce(H.__webglFramebuffer[ce],N,R,i.COLOR_ATTACHMENT0,te,ce);else Ce(H.__webglFramebuffer,N,R,i.COLOR_ATTACHMENT0,te,0);p(R)&&b(te),t.unbindTexture()}N.depthBuffer&&ut(N)}function X(N){let R=N.textures;for(let H=0,q=R.length;H<q;H++){let ee=R[H];if(p(ee)){let de=M(N),le=n.get(ee).__webglTexture;t.bindTexture(de,le),b(de),t.unbindTexture()}}}let J=[],ne=[];function K(N){if(N.samples>0){if(ae(N)===!1){let R=N.textures,H=N.width,q=N.height,ee=i.COLOR_BUFFER_BIT,de=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(N),te=R.length>1;if(te)for(let ye=0;ye<R.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer);let ce=N.texture.mipmaps;ce&&ce.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ye=0;ye<R.length;ye++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[ye]);let be=n.get(R[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,be,0)}i.blitFramebuffer(0,0,H,q,0,0,H,q,ee,i.NEAREST),c===!0&&(J.length=0,ne.length=0,J.push(i.COLOR_ATTACHMENT0+ye),N.depthBuffer&&N.resolveDepthBuffer===!1&&(J.push(de),ne.push(de),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ne)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let ye=0;ye<R.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,le.__webglColorRenderbuffer[ye]);let be=n.get(R[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let R=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function Q(N){return Math.min(s.maxSamples,N.samples)}function ae(N){let R=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function O(N){let R=o.render.frame;h.get(N)!==R&&(h.set(N,R),N.update())}function ke(N,R){let H=N.colorSpace,q=N.format,ee=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||H!==Ds&&H!==Bi&&(dt.getTransfer(H)===St?(q!==gn||ee!==Mn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",H)),R}function we(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=P,this.getTextureUnits=I,this.setTextureUnits=L,this.setTexture2D=z,this.setTexture2DArray=G,this.setTexture3D=W,this.setTextureCube=Z,this.rebindTextures=B,this.setupRenderTarget=V,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ae,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function V1(i,e){function t(n,s=Bi){let r,o=dt.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===Ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jh)return i.BYTE;if(n===$h)return i.SHORT;if(n===Er)return i.UNSIGNED_SHORT;if(n===wl)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===Qt)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===Qh)return i.ALPHA;if(n===eu)return i.RGB;if(n===gn)return i.RGBA;if(n===mi)return i.DEPTH_COMPONENT;if(n===ps)return i.DEPTH_STENCIL;if(n===Al)return i.RED;if(n===Tl)return i.RED_INTEGER;if(n===ms)return i.RG;if(n===El)return i.RG_INTEGER;if(n===Cl)return i.RGBA_INTEGER;if(n===Lo||n===Do||n===ko||n===Uo)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rl||n===Pl||n===Il||n===Ll)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dl||n===kl||n===Ul||n===Fl||n===Nl||n===Fo||n===Bl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dl||n===kl)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ul)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fl)return r.COMPRESSED_R11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fo)return r.COMPRESSED_RG11_EAC;if(n===Bl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ol||n===zl||n===Vl||n===Gl||n===Hl||n===Wl||n===ql||n===Xl||n===Yl||n===Zl||n===jl||n===$l||n===Jl||n===Kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ol)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ql)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$l)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ql||n===ec||n===tc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ql)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nc||n===ic||n===No||n===sc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===nc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===No)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var G1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H1=`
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

}`,Mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new po(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new kn({vertexShader:G1,fragmentShader:H1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new yo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Su=class extends ni{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,g=null,y=typeof XRWebGLBinding<"u",m=new Mu,p={},b=t.getContextAttributes(),M=null,x=null,T=[],w=[],C=new Se,v=null,S=new nn;S.viewport=new at;let _=new nn;_.viewport=new at;let E=[S,_],A=new vl,P=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let he=T[j];return he===void 0&&(he=new gr,T[j]=he),he.getTargetRaySpace()},this.getControllerGrip=function(j){let he=T[j];return he===void 0&&(he=new gr,T[j]=he),he.getGripSpace()},this.getHand=function(j){let he=T[j];return he===void 0&&(he=new gr,T[j]=he),he.getHandSpace()};function L(j){let he=w.indexOf(j.inputSource);if(he===-1)return;let me=T[he];me!==void 0&&(me.update(j.inputSource,j.frame,l||o),me.dispatchEvent({type:j.type,data:j.inputSource}))}function D(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",U);for(let j=0;j<T.length;j++){let he=w[j];he!==null&&(w[j]=null,T[j].disconnect(he))}P=null,I=null,m.reset();for(let j in p)delete p[j];e.setRenderTarget(M),d=null,u=null,f=null,s=null,x=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",D),s.addEventListener("inputsourceschange",U),b.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(C),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Ue=null,Pe=null;b.depth&&(Pe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=b.stencil?ps:mi,Ue=b.stencil?Cr:oi);let Ce={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ce),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new Ln(u.textureWidth,u.textureHeight,{format:gn,type:Mn,depthTexture:new Ni(u.textureWidth,u.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let me={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Ln(d.framebufferWidth,d.framebufferHeight,{format:gn,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Te.setContext(s),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function U(j){for(let he=0;he<j.removed.length;he++){let me=j.removed[he],Ue=w.indexOf(me);Ue>=0&&(w[Ue]=null,T[Ue].disconnect(me))}for(let he=0;he<j.added.length;he++){let me=j.added[he],Ue=w.indexOf(me);if(Ue===-1){for(let Ce=0;Ce<T.length;Ce++)if(Ce>=w.length){w.push(me),Ue=Ce;break}else if(w[Ce]===null){w[Ce]=me,Ue=Ce;break}if(Ue===-1)break}let Pe=T[Ue];Pe&&Pe.connect(me)}}let z=new F,G=new F;function W(j,he,me){z.setFromMatrixPosition(he.matrixWorld),G.setFromMatrixPosition(me.matrixWorld);let Ue=z.distanceTo(G),Pe=he.projectionMatrix.elements,Ce=me.projectionMatrix.elements,Ke=Pe[14]/(Pe[10]-1),Qe=Pe[14]/(Pe[10]+1),ut=(Pe[9]+1)/Pe[5],B=(Pe[9]-1)/Pe[5],V=(Pe[8]-1)/Pe[0],X=(Ce[8]+1)/Ce[0],J=Ke*V,ne=Ke*X,K=Ue/(-V+X),Q=K*-V;if(he.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Q),j.translateZ(K),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Pe[10]===-1)j.projectionMatrix.copy(he.projectionMatrix),j.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{let ae=Ke+K,O=Qe+K,ke=J-Q,we=ne+(Ue-Q),N=ut*Qe/O*ae,R=B*Qe/O*ae;j.projectionMatrix.makePerspective(ke,we,N,R,ae,O),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Z(j,he){he===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(he.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let he=j.near,me=j.far;m.texture!==null&&(m.depthNear>0&&(he=m.depthNear),m.depthFar>0&&(me=m.depthFar)),A.near=_.near=S.near=he,A.far=_.far=S.far=me,(P!==A.near||I!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),P=A.near,I=A.far),A.layers.mask=j.layers.mask|6,S.layers.mask=A.layers.mask&-5,_.layers.mask=A.layers.mask&-3;let Ue=j.parent,Pe=A.cameras;Z(A,Ue);for(let Ce=0;Ce<Pe.length;Ce++)Z(Pe[Ce],Ue);Pe.length===2?W(A,S,_):A.projectionMatrix.copy(S.projectionMatrix),oe(j,A,Ue)};function oe(j,he,me){me===null?j.matrix.copy(he.matrixWorld):(j.matrix.copy(me.matrixWorld),j.matrix.invert(),j.matrix.multiply(he.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(he.projectionMatrix),j.projectionMatrixInverse.copy(he.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=dr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(j){c=j,u!==null&&(u.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(A)},this.getCameraTexture=function(j){return p[j]};let pe=null;function Ae(j,he){if(h=he.getViewerPose(l||o),g=he,h!==null){let me=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let Ue=!1;me.length!==A.cameras.length&&(A.cameras.length=0,Ue=!0);for(let Qe=0;Qe<me.length;Qe++){let ut=me[Qe],B=null;if(d!==null)B=d.getViewport(ut);else{let X=f.getViewSubImage(u,ut);B=X.viewport,Qe===0&&(e.setRenderTargetTextures(x,X.colorTexture,X.depthStencilTexture),e.setRenderTarget(x))}let V=E[Qe];V===void 0&&(V=new nn,V.layers.enable(Qe),V.viewport=new at,E[Qe]=V),V.matrix.fromArray(ut.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(ut.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(B.x,B.y,B.width,B.height),Qe===0&&(A.matrix.copy(V.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),Ue===!0&&A.cameras.push(V)}let Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Qe=f.getDepthInformation(me[0]);Qe&&Qe.isValid&&Qe.texture&&m.init(Qe,s.renderState)}if(Pe&&Pe.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let Qe=0;Qe<me.length;Qe++){let ut=me[Qe].camera;if(ut){let B=p[ut];B||(B=new po,p[ut]=B);let V=f.getCameraImage(ut);B.sourceTexture=V}}}}for(let me=0;me<T.length;me++){let Ue=w[me],Pe=T[me];Ue!==null&&Pe!==void 0&&Pe.update(Ue,he,l||o)}pe&&pe(j,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),g=null}let Te=new up;Te.setAnimationLoop(Ae),this.setAnimationLoop=function(j){pe=j},this.dispose=function(){}}},W1=new qe,vp=new je;vp.set(-1,0,0,0,1,0,0,0,1);function q1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ou(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,M,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),M=b.envMap,x=b.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(W1.makeRotationFromEuler(x)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(vp),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function X1(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,T){let w=T.program;n.uniformBlockBinding(x,w)}function l(x,T){let w=s[x.id];w===void 0&&(m(x),w=h(x),s[x.id]=w,x.addEventListener("dispose",b));let C=T.program;n.updateUBOMapping(x,C);let v=e.render.frame;r[x.id]!==v&&(u(x),r[x.id]=v)}function h(x){let T=f();x.__bindingPointIndex=T;let w=i.createBuffer(),C=x.__size,v=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,C,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,w),w}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return $e("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){let T=s[x.id],w=x.uniforms,C=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let v=0,S=w.length;v<S;v++){let _=w[v];if(Array.isArray(_))for(let E=0,A=_.length;E<A;E++)d(_[E],v,E,C);else d(_,v,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,T,w,C){if(y(x,T,w,C)===!0){let v=x.__offset,S=x.value;if(Array.isArray(S)){let _=0;for(let E=0;E<S.length;E++){let A=S[E],P=p(A);g(A,x.__data,_),typeof A!="number"&&typeof A!="boolean"&&!A.isMatrix3&&!ArrayBuffer.isView(A)&&(_+=P.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(S,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,x.__data)}}function g(x,T,w){typeof x=="number"||typeof x=="boolean"?T[0]=x:x.isMatrix3?(T[0]=x.elements[0],T[1]=x.elements[1],T[2]=x.elements[2],T[3]=0,T[4]=x.elements[3],T[5]=x.elements[4],T[6]=x.elements[5],T[7]=0,T[8]=x.elements[6],T[9]=x.elements[7],T[10]=x.elements[8],T[11]=0):ArrayBuffer.isView(x)?T.set(new x.constructor(x.buffer,x.byteOffset,T.length)):x.toArray(T,w)}function y(x,T,w,C){let v=x.value,S=T+"_"+w;if(C[S]===void 0)return typeof v=="number"||typeof v=="boolean"?C[S]=v:ArrayBuffer.isView(v)?C[S]=v.slice():C[S]=v.clone(),!0;{let _=C[S];if(typeof v=="number"||typeof v=="boolean"){if(_!==v)return C[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(_.equals(v)===!1)return _.copy(v),!0}}return!1}function m(x){let T=x.uniforms,w=0,C=16;for(let S=0,_=T.length;S<_;S++){let E=Array.isArray(T[S])?T[S]:[T[S]];for(let A=0,P=E.length;A<P;A++){let I=E[A],L=Array.isArray(I.value)?I.value:[I.value];for(let D=0,U=L.length;D<U;D++){let z=L[D],G=p(z),W=w%C,Z=W%G.boundary,oe=W+Z;w+=Z,oe!==0&&C-oe<G.storage&&(w+=C-oe),I.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=w,w+=G.storage}}}let v=w%C;return v>0&&(w+=C-v),x.__size=w,x.__cache={},this}function p(x){let T={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(T.boundary=4,T.storage=4):x.isVector2?(T.boundary=8,T.storage=8):x.isVector3||x.isColor?(T.boundary=16,T.storage=12):x.isVector4?(T.boundary=16,T.storage=16):x.isMatrix3?(T.boundary=48,T.storage=48):x.isMatrix4?(T.boundary=64,T.storage=64):x.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(T.boundary=16,T.storage=x.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",x),T}function b(x){let T=x.target;T.removeEventListener("dispose",b);let w=o.indexOf(T.__bindingPointIndex);o.splice(w,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function M(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:M}}var Y1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function Z1(){return _i===null&&(_i=new wn(Y1,16,16,ms,Sn),_i.name="DFG_LUT",_i.minFilter=Pt,_i.magFilter=Pt,_i.wrapS=Wn,_i.wrapT=Wn,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var uc=class{constructor(e={}){let{canvas:t=Fd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Mn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let y=d,m=new Set([Cl,El,Tl]),p=new Set([Mn,oi,Er,Cr,Ml,Sl]),b=new Uint32Array(4),M=new Int32Array(4),x=new F,T=null,w=null,C=[],v=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,E=!1,A=null,P=null,I=null,L=null;this._outputColorSpace=tn;let D=0,U=0,z=null,G=-1,W=null,Z=new at,oe=new at,pe=null,Ae=new He(0),Te=0,j=t.width,he=t.height,me=1,Ue=null,Pe=null,Ce=new at(0,0,j,he),Ke=new at(0,0,j,he),Qe=!1,ut=new yr,B=!1,V=!1,X=new qe,J=new F,ne=new at,K={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function ae(){return z===null?me:1}let O=n;function ke(k,$){return t.getContext(k,$)}try{let k={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"185"}`),t.addEventListener("webglcontextlost",Ft,!1),t.addEventListener("webglcontextrestored",xt,!1),t.addEventListener("webglcontextcreationerror",bn,!1),O===null){let $="webgl2";if(O=ke($,k),O===null)throw ke($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(k){throw $e("WebGLRenderer: "+k.message),k}let we,N,R,H,q,ee,de,le,te,ce,ye,be,_e,Me,We,Ye,tt,Y,fe,ue,Ee,Re,ve;function ze(){we=new ty(O),we.init(),Ee=new V1(O,we),N=new Yx(O,we,e,Ee),R=new O1(O,we),N.reversedDepthBuffer&&u&&R.buffers.depth.setReversed(!0),P=O.createFramebuffer(),I=O.createFramebuffer(),L=O.createFramebuffer(),H=new sy(O),q=new A1,ee=new z1(O,we,R,q,N,Ee,H),de=new ey(_),le=new lg(O),Re=new qx(O,le),te=new ny(O,le,H,Re),ce=new oy(O,te,le,Re,H),Y=new ry(O,N,ee),We=new Zx(q),ye=new S1(_,de,we,N,Re,We),be=new q1(_,q),_e=new E1,Me=new D1(we),tt=new Wx(_,de,R,ce,g,c),Ye=new B1(_,ce,N),ve=new X1(O,H,N,R),fe=new Xx(O,we,H),ue=new iy(O,we,H),H.programs=ye.programs,_.capabilities=N,_.extensions=we,_.properties=q,_.renderLists=_e,_.shadowMap=Ye,_.state=R,_.info=H}ze(),y!==Mn&&(S=new ly(y,t.width,t.height,a,s,r));let Be=new Su(_,O);this.xr=Be,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let k=we.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=we.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(k){k!==void 0&&(me=k,this.setSize(j,he,!1))},this.getSize=function(k){return k.set(j,he)},this.setSize=function(k,$,re=!0){if(Be.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}j=k,he=$,t.width=Math.floor(k*me),t.height=Math.floor($*me),re===!0&&(t.style.width=k+"px",t.style.height=$+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,k,$)},this.getDrawingBufferSize=function(k){return k.set(j*me,he*me).floor()},this.setDrawingBufferSize=function(k,$,re){j=k,he=$,me=re,t.width=Math.floor(k*re),t.height=Math.floor($*re),this.setViewport(0,0,k,$)},this.setEffects=function(k){if(y===Mn){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(k){for(let $=0;$<k.length;$++)if(k[$].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(k||[])},this.getCurrentViewport=function(k){return k.copy(Z)},this.getViewport=function(k){return k.copy(Ce)},this.setViewport=function(k,$,re,ie){k.isVector4?Ce.set(k.x,k.y,k.z,k.w):Ce.set(k,$,re,ie),R.viewport(Z.copy(Ce).multiplyScalar(me).round())},this.getScissor=function(k){return k.copy(Ke)},this.setScissor=function(k,$,re,ie){k.isVector4?Ke.set(k.x,k.y,k.z,k.w):Ke.set(k,$,re,ie),R.scissor(oe.copy(Ke).multiplyScalar(me).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(k){R.setScissorTest(Qe=k)},this.setOpaqueSort=function(k){Ue=k},this.setTransparentSort=function(k){Pe=k},this.getClearColor=function(k){return k.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(k=!0,$=!0,re=!0){let ie=0;if(k){let se=!1;if(z!==null){let De=z.texture.format;se=m.has(De)}if(se){let De=z.texture.type,Ne=p.has(De),Le=tt.getClearColor(),Ve=tt.getClearAlpha(),Xe=Le.r,ot=Le.g,lt=Le.b;Ne?(b[0]=Xe,b[1]=ot,b[2]=lt,b[3]=Ve,O.clearBufferuiv(O.COLOR,0,b)):(M[0]=Xe,M[1]=ot,M[2]=lt,M[3]=Ve,O.clearBufferiv(O.COLOR,0,M))}else ie|=O.COLOR_BUFFER_BIT}$&&(ie|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(ie|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&O.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(k){k.setRenderer(this),A=k},this.dispose=function(){t.removeEventListener("webglcontextlost",Ft,!1),t.removeEventListener("webglcontextrestored",xt,!1),t.removeEventListener("webglcontextcreationerror",bn,!1),tt.dispose(),_e.dispose(),Me.dispose(),q.dispose(),de.dispose(),ce.dispose(),Re.dispose(),ve.dispose(),ye.dispose(),Be.dispose(),Be.removeEventListener("sessionstart",ra),Be.removeEventListener("sessionend",ff),Ss.stop()};function Ft(k){k.preventDefault(),iu("WebGLRenderer: Context Lost."),E=!0}function xt(){iu("WebGLRenderer: Context Restored."),E=!1;let k=H.autoReset,$=Ye.enabled,re=Ye.autoUpdate,ie=Ye.needsUpdate,se=Ye.type;ze(),H.autoReset=k,Ye.enabled=$,Ye.autoUpdate=re,Ye.needsUpdate=ie,Ye.type=se}function bn(k){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function Vn(k){let $=k.target;$.removeEventListener("dispose",Vn),jc($)}function jc(k){un(k),q.remove(k)}function un(k){let $=q.get(k).programs;$!==void 0&&($.forEach(function(re){ye.releaseProgram(re)}),k.isShaderMaterial&&ye.releaseShaderCache(k))}this.renderBufferDirect=function(k,$,re,ie,se,De){$===null&&($=K);let Ne=se.isMesh&&se.matrixWorld.determinantAffine()<0,Le=qm(k,$,re,ie,se);R.setMaterial(ie,Ne);let Ve=re.index,Xe=1;if(ie.wireframe===!0){if(Ve=te.getWireframeAttribute(re),Ve===void 0)return;Xe=2}let ot=re.drawRange,lt=re.attributes.position,Ze=ot.start*Xe,At=(ot.start+ot.count)*Xe;De!==null&&(Ze=Math.max(Ze,De.start*Xe),At=Math.min(At,(De.start+De.count)*Xe)),Ve!==null?(Ze=Math.max(Ze,0),At=Math.min(At,Ve.count)):lt!=null&&(Ze=Math.max(Ze,0),At=Math.min(At,lt.count));let Vt=At-Ze;if(Vt<0||Vt===1/0)return;Re.setup(se,ie,Le,re,Ve);let zt,Ct=fe;if(Ve!==null&&(zt=le.get(Ve),Ct=ue,Ct.setIndex(zt)),se.isMesh)ie.wireframe===!0?(R.setLineWidth(ie.wireframeLinewidth*ae()),Ct.setMode(O.LINES)):Ct.setMode(O.TRIANGLES);else if(se.isLine){let rn=ie.linewidth;rn===void 0&&(rn=1),R.setLineWidth(rn*ae()),se.isLineSegments?Ct.setMode(O.LINES):se.isLineLoop?Ct.setMode(O.LINE_LOOP):Ct.setMode(O.LINE_STRIP)}else se.isPoints?Ct.setMode(O.POINTS):se.isSprite&&Ct.setMode(O.TRIANGLES);if(se.isBatchedMesh)if(we.get("WEBGL_multi_draw"))Ct.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let rn=se._multiDrawStarts,Fe=se._multiDrawCounts,Cn=se._multiDrawCount,yt=Ve?le.get(Ve).bytesPerElement:1,Gn=q.get(ie).currentProgram.getUniforms();for(let fi=0;fi<Cn;fi++)Gn.setValue(O,"_gl_DrawID",fi),Ct.render(rn[fi]/yt,Fe[fi])}else if(se.isInstancedMesh)Ct.renderInstances(Ze,Vt,se.count);else if(re.isInstancedBufferGeometry){let rn=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Fe=Math.min(re.instanceCount,rn);Ct.renderInstances(Ze,Vt,Fe)}else Ct.render(Ze,Vt)};function Ms(k,$,re){k.transparent===!0&&k.side===It&&k.forceSinglePass===!1?(k.side=sn,k.needsUpdate=!0,aa(k,$,re),k.side=ei,k.needsUpdate=!0,aa(k,$,re),k.side=It):aa(k,$,re)}this.compile=function(k,$,re=null){re===null&&(re=k),w=Me.get(re),w.init($),v.push(w),re.traverseVisible(function(se){se.isLight&&se.layers.test($.layers)&&(w.pushLight(se),se.castShadow&&w.pushShadow(se))}),k!==re&&k.traverseVisible(function(se){se.isLight&&se.layers.test($.layers)&&(w.pushLight(se),se.castShadow&&w.pushShadow(se))}),w.setupLights();let ie=new Set;return k.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let De=se.material;if(De)if(Array.isArray(De))for(let Ne=0;Ne<De.length;Ne++){let Le=De[Ne];Ms(Le,re,se),ie.add(Le)}else Ms(De,re,se),ie.add(De)}),w=v.pop(),ie},this.compileAsync=function(k,$,re=null){let ie=this.compile(k,$,re);return new Promise(se=>{function De(){if(ie.forEach(function(Ne){q.get(Ne).currentProgram.isReady()&&ie.delete(Ne)}),ie.size===0){se(k);return}setTimeout(De,10)}we.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let Xr=null;function sa(k){Xr&&Xr(k)}function ra(){Ss.stop()}function ff(){Ss.start()}let Ss=new up;Ss.setAnimationLoop(sa),typeof self<"u"&&Ss.setContext(self),this.setAnimationLoop=function(k){Xr=k,Be.setAnimationLoop(k),k===null?Ss.stop():Ss.start()},Be.addEventListener("sessionstart",ra),Be.addEventListener("sessionend",ff),this.render=function(k,$){if($!==void 0&&$.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;A!==null&&A.renderStart(k,$);let re=Be.enabled===!0&&Be.isPresenting===!0,ie=S!==null&&(z===null||re)&&S.begin(_,z);if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Be.enabled===!0&&Be.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(Be.cameraAutoUpdate===!0&&Be.updateCamera($),$=Be.getCamera()),k.isScene===!0&&k.onBeforeRender(_,k,$,z),w=Me.get(k,v.length),w.init($),w.state.textureUnits=ee.getTextureUnits(),v.push(w),X.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),ut.setFromProjectionMatrix(X,Qn,$.reversedDepth),V=this.localClippingEnabled,B=We.init(this.clippingPlanes,V),T=_e.get(k,C.length),T.init(),C.push(T),Be.enabled===!0&&Be.isPresenting===!0){let Ne=_.xr.getDepthSensingMesh();Ne!==null&&$c(Ne,$,-1/0,_.sortObjects)}$c(k,$,0,_.sortObjects),T.finish(),_.sortObjects===!0&&T.sort(Ue,Pe,$.reversedDepth),Q=Be.enabled===!1||Be.isPresenting===!1||Be.hasDepthSensing()===!1,Q&&tt.addToRenderList(T,k),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),B===!0&&We.beginShadows();let se=w.state.shadowsArray;if(Ye.render(se,k,$),B===!0&&We.endShadows(),(ie&&S.hasRenderPass())===!1){let Ne=T.opaque,Le=T.transmissive;if(w.setupLights(),$.isArrayCamera){let Ve=$.cameras;if(Le.length>0)for(let Xe=0,ot=Ve.length;Xe<ot;Xe++){let lt=Ve[Xe];pf(Ne,Le,k,lt)}Q&&tt.render(k);for(let Xe=0,ot=Ve.length;Xe<ot;Xe++){let lt=Ve[Xe];df(T,k,lt,lt.viewport)}}else Le.length>0&&pf(Ne,Le,k,$),Q&&tt.render(k),df(T,k,$)}z!==null&&U===0&&(ee.updateMultisampleRenderTarget(z),ee.updateRenderTargetMipmap(z)),ie&&S.end(_),k.isScene===!0&&k.onAfterRender(_,k,$),Re.resetDefaultState(),G=-1,W=null,v.pop(),v.length>0?(w=v[v.length-1],ee.setTextureUnits(w.state.textureUnits),B===!0&&We.setGlobalState(_.clippingPlanes,w.state.camera)):w=null,C.pop(),C.length>0?T=C[C.length-1]:T=null,A!==null&&A.renderEnd()};function $c(k,$,re,ie){if(k.visible===!1)return;if(k.layers.test($.layers)){if(k.isGroup)re=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update($);else if(k.isLightProbeGrid)w.pushLightProbeGrid(k);else if(k.isLight)w.pushLight(k),k.castShadow&&w.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||ut.intersectsSprite(k)){ie&&ne.setFromMatrixPosition(k.matrixWorld).applyMatrix4(X);let Ne=ce.update(k),Le=k.material;Le.visible&&T.push(k,Ne,Le,re,ne.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||ut.intersectsObject(k))){let Ne=ce.update(k),Le=k.material;if(ie&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),ne.copy(k.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),ne.copy(Ne.boundingSphere.center)),ne.applyMatrix4(k.matrixWorld).applyMatrix4(X)),Array.isArray(Le)){let Ve=Ne.groups;for(let Xe=0,ot=Ve.length;Xe<ot;Xe++){let lt=Ve[Xe],Ze=Le[lt.materialIndex];Ze&&Ze.visible&&T.push(k,Ne,Ze,re,ne.z,lt)}}else Le.visible&&T.push(k,Ne,Le,re,ne.z,null)}}let De=k.children;for(let Ne=0,Le=De.length;Ne<Le;Ne++)$c(De[Ne],$,re,ie)}function df(k,$,re,ie){let{opaque:se,transmissive:De,transparent:Ne}=k;w.setupLightsView(re),B===!0&&We.setGlobalState(_.clippingPlanes,re),ie&&R.viewport(Z.copy(ie)),se.length>0&&oa(se,$,re),De.length>0&&oa(De,$,re),Ne.length>0&&oa(Ne,$,re),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function pf(k,$,re,ie){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ie.id]===void 0){let Ze=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ie.id]=new Ln(1,1,{generateMipmaps:!0,type:Ze?Sn:Mn,minFilter:Fn,samples:Math.max(4,N.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let De=w.state.transmissionRenderTarget[ie.id],Ne=ie.viewport||Z;De.setSize(Ne.z*_.transmissionResolutionScale,Ne.w*_.transmissionResolutionScale);let Le=_.getRenderTarget(),Ve=_.getActiveCubeFace(),Xe=_.getActiveMipmapLevel();_.setRenderTarget(De),_.getClearColor(Ae),Te=_.getClearAlpha(),Te<1&&_.setClearColor(16777215,.5),_.clear(),Q&&tt.render(re);let ot=_.toneMapping;_.toneMapping=ri;let lt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),w.setupLightsView(ie),B===!0&&We.setGlobalState(_.clippingPlanes,ie),oa(k,re,ie),ee.updateMultisampleRenderTarget(De),ee.updateRenderTargetMipmap(De),we.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let At=0,Vt=$.length;At<Vt;At++){let zt=$[At],{object:Ct,geometry:rn,material:Fe,group:Cn}=zt;if(Fe.side===It&&Ct.layers.test(ie.layers)){let yt=Fe.side;Fe.side=sn,Fe.needsUpdate=!0,mf(Ct,re,ie,rn,Fe,Cn),Fe.side=yt,Fe.needsUpdate=!0,Ze=!0}}Ze===!0&&(ee.updateMultisampleRenderTarget(De),ee.updateRenderTargetMipmap(De))}_.setRenderTarget(Le,Ve,Xe),_.setClearColor(Ae,Te),lt!==void 0&&(ie.viewport=lt),_.toneMapping=ot}function oa(k,$,re){let ie=$.isScene===!0?$.overrideMaterial:null;for(let se=0,De=k.length;se<De;se++){let Ne=k[se],{object:Le,geometry:Ve,group:Xe}=Ne,ot=Ne.material;ot.allowOverride===!0&&ie!==null&&(ot=ie),Le.layers.test(re.layers)&&mf(Le,$,re,Ve,ot,Xe)}}function mf(k,$,re,ie,se,De){k.onBeforeRender(_,$,re,ie,se,De),k.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),se.onBeforeRender(_,$,re,ie,k,De),se.transparent===!0&&se.side===It&&se.forceSinglePass===!1?(se.side=sn,se.needsUpdate=!0,_.renderBufferDirect(re,$,ie,se,k,De),se.side=ei,se.needsUpdate=!0,_.renderBufferDirect(re,$,ie,se,k,De),se.side=It):_.renderBufferDirect(re,$,ie,se,k,De),k.onAfterRender(_,$,re,ie,se,De)}function aa(k,$,re){$.isScene!==!0&&($=K);let ie=q.get(k),se=w.state.lights,De=w.state.shadowsArray,Ne=se.state.version,Le=ye.getParameters(k,se.state,De,$,re,w.state.lightProbeGridArray),Ve=ye.getProgramCacheKey(Le),Xe=ie.programs;ie.environment=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?$.environment:null,ie.fog=$.fog;let ot=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap;ie.envMap=de.get(k.envMap||ie.environment,ot),ie.envMapRotation=ie.environment!==null&&k.envMap===null?$.environmentRotation:k.envMapRotation,Xe===void 0&&(k.addEventListener("dispose",Vn),Xe=new Map,ie.programs=Xe);let lt=Xe.get(Ve);if(lt!==void 0){if(ie.currentProgram===lt&&ie.lightsStateVersion===Ne)return vf(k,Le),lt}else Le.uniforms=ye.getUniforms(k),A!==null&&k.isNodeMaterial&&A.build(k,re,Le),k.onBeforeCompile(Le,_),lt=ye.acquireProgram(Le,Ve),Xe.set(Ve,lt),ie.uniforms=Le.uniforms;let Ze=ie.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Ze.clippingPlanes=We.uniform),vf(k,Le),ie.needsLights=Ym(k),ie.lightsStateVersion=Ne,ie.needsLights&&(Ze.ambientLightColor.value=se.state.ambient,Ze.lightProbe.value=se.state.probe,Ze.directionalLights.value=se.state.directional,Ze.directionalLightShadows.value=se.state.directionalShadow,Ze.spotLights.value=se.state.spot,Ze.spotLightShadows.value=se.state.spotShadow,Ze.rectAreaLights.value=se.state.rectArea,Ze.ltc_1.value=se.state.rectAreaLTC1,Ze.ltc_2.value=se.state.rectAreaLTC2,Ze.pointLights.value=se.state.point,Ze.pointLightShadows.value=se.state.pointShadow,Ze.hemisphereLights.value=se.state.hemi,Ze.directionalShadowMatrix.value=se.state.directionalShadowMatrix,Ze.spotLightMatrix.value=se.state.spotLightMatrix,Ze.spotLightMap.value=se.state.spotLightMap,Ze.pointShadowMatrix.value=se.state.pointShadowMatrix),ie.lightProbeGrid=w.state.lightProbeGridArray.length>0,ie.currentProgram=lt,ie.uniformsList=null,lt}function gf(k){if(k.uniformsList===null){let $=k.currentProgram.getUniforms();k.uniformsList=Pr.seqWithValue($.seq,k.uniforms)}return k.uniformsList}function vf(k,$){let re=q.get(k);re.outputColorSpace=$.outputColorSpace,re.batching=$.batching,re.batchingColor=$.batchingColor,re.instancing=$.instancing,re.instancingColor=$.instancingColor,re.instancingMorph=$.instancingMorph,re.skinning=$.skinning,re.morphTargets=$.morphTargets,re.morphNormals=$.morphNormals,re.morphColors=$.morphColors,re.morphTargetsCount=$.morphTargetsCount,re.numClippingPlanes=$.numClippingPlanes,re.numIntersection=$.numClipIntersection,re.vertexAlphas=$.vertexAlphas,re.vertexTangents=$.vertexTangents,re.toneMapping=$.toneMapping}function Wm(k,$){if(k.length===0)return null;if(k.length===1)return k[0].texture!==null?k[0]:null;x.setFromMatrixPosition($.matrixWorld);for(let re=0,ie=k.length;re<ie;re++){let se=k[re];if(se.texture!==null&&se.boundingBox.containsPoint(x))return se}return null}function qm(k,$,re,ie,se){$.isScene!==!0&&($=K),ee.resetTextureUnits();let De=$.fog,Ne=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?$.environment:null,Le=z===null?_.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:dt.workingColorSpace,Ve=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,Xe=de.get(ie.envMap||Ne,Ve),ot=ie.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,lt=!!re.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Ze=!!re.morphAttributes.position,At=!!re.morphAttributes.normal,Vt=!!re.morphAttributes.color,zt=ri;ie.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(zt=_.toneMapping);let Ct=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,rn=Ct!==void 0?Ct.length:0,Fe=q.get(ie),Cn=w.state.lights;if(B===!0&&(V===!0||k!==W)){let kt=k===W&&ie.id===G;We.setState(ie,k,kt)}let yt=!1;ie.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==Cn.state.version||Fe.outputColorSpace!==Le||se.isBatchedMesh&&Fe.batching===!1||!se.isBatchedMesh&&Fe.batching===!0||se.isBatchedMesh&&Fe.batchingColor===!0&&se.colorTexture===null||se.isBatchedMesh&&Fe.batchingColor===!1&&se.colorTexture!==null||se.isInstancedMesh&&Fe.instancing===!1||!se.isInstancedMesh&&Fe.instancing===!0||se.isSkinnedMesh&&Fe.skinning===!1||!se.isSkinnedMesh&&Fe.skinning===!0||se.isInstancedMesh&&Fe.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&Fe.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&Fe.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&Fe.instancingMorph===!1&&se.morphTexture!==null||Fe.envMap!==Xe||ie.fog===!0&&Fe.fog!==De||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==We.numPlanes||Fe.numIntersection!==We.numIntersection)||Fe.vertexAlphas!==ot||Fe.vertexTangents!==lt||Fe.morphTargets!==Ze||Fe.morphNormals!==At||Fe.morphColors!==Vt||Fe.toneMapping!==zt||Fe.morphTargetsCount!==rn||!!Fe.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(yt=!0):(yt=!0,Fe.__version=ie.version);let Gn=Fe.currentProgram;yt===!0&&(Gn=aa(ie,$,se),A&&ie.isNodeMaterial&&A.onUpdateProgram(ie,Gn,Fe));let fi=!1,Zi=!1,qs=!1,Rt=Gn.getUniforms(),Gt=Fe.uniforms;if(R.useProgram(Gn.program)&&(fi=!0,Zi=!0,qs=!0),ie.id!==G&&(G=ie.id,Zi=!0),Fe.needsLights){let kt=Wm(w.state.lightProbeGridArray,se);Fe.lightProbeGrid!==kt&&(Fe.lightProbeGrid=kt,Zi=!0)}if(fi||W!==k){R.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),Rt.setValue(O,"projectionMatrix",k.projectionMatrix),Rt.setValue(O,"viewMatrix",k.matrixWorldInverse);let $i=Rt.map.cameraPosition;$i!==void 0&&$i.setValue(O,J.setFromMatrixPosition(k.matrixWorld)),N.logarithmicDepthBuffer&&Rt.setValue(O,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Rt.setValue(O,"isOrthographic",k.isOrthographicCamera===!0),W!==k&&(W=k,Zi=!0,qs=!0)}if(Fe.needsLights&&(Cn.state.directionalShadowMap.length>0&&Rt.setValue(O,"directionalShadowMap",Cn.state.directionalShadowMap,ee),Cn.state.spotShadowMap.length>0&&Rt.setValue(O,"spotShadowMap",Cn.state.spotShadowMap,ee),Cn.state.pointShadowMap.length>0&&Rt.setValue(O,"pointShadowMap",Cn.state.pointShadowMap,ee)),se.isSkinnedMesh){Rt.setOptional(O,se,"bindMatrix"),Rt.setOptional(O,se,"bindMatrixInverse");let kt=se.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),Rt.setValue(O,"boneTexture",kt.boneTexture,ee))}se.isBatchedMesh&&(Rt.setOptional(O,se,"batchingTexture"),Rt.setValue(O,"batchingTexture",se._matricesTexture,ee),Rt.setOptional(O,se,"batchingIdTexture"),Rt.setValue(O,"batchingIdTexture",se._indirectTexture,ee),Rt.setOptional(O,se,"batchingColorTexture"),se._colorsTexture!==null&&Rt.setValue(O,"batchingColorTexture",se._colorsTexture,ee));let ji=re.morphAttributes;if((ji.position!==void 0||ji.normal!==void 0||ji.color!==void 0)&&Y.update(se,re,Gn),(Zi||Fe.receiveShadow!==se.receiveShadow)&&(Fe.receiveShadow=se.receiveShadow,Rt.setValue(O,"receiveShadow",se.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&$.environment!==null&&(Gt.envMapIntensity.value=$.environmentIntensity),Gt.dfgLUT!==void 0&&(Gt.dfgLUT.value=Z1()),Zi){if(Rt.setValue(O,"toneMappingExposure",_.toneMappingExposure),Fe.needsLights&&Xm(Gt,qs),De&&ie.fog===!0&&be.refreshFogUniforms(Gt,De),be.refreshMaterialUniforms(Gt,ie,me,he,w.state.transmissionRenderTarget[k.id]),Fe.needsLights&&Fe.lightProbeGrid){let kt=Fe.lightProbeGrid;Gt.probesSH.value=kt.texture,Gt.probesMin.value.copy(kt.boundingBox.min),Gt.probesMax.value.copy(kt.boundingBox.max),Gt.probesResolution.value.copy(kt.resolution)}Pr.upload(O,gf(Fe),Gt,ee)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Pr.upload(O,gf(Fe),Gt,ee),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Rt.setValue(O,"center",se.center),Rt.setValue(O,"modelViewMatrix",se.modelViewMatrix),Rt.setValue(O,"normalMatrix",se.normalMatrix),Rt.setValue(O,"modelMatrix",se.matrixWorld),ie.uniformsGroups!==void 0){let kt=ie.uniformsGroups;for(let $i=0,Xs=kt.length;$i<Xs;$i++){let xf=kt[$i];ve.update(xf,Gn),ve.bind(xf,Gn)}}return Gn}function Xm(k,$){k.ambientLightColor.needsUpdate=$,k.lightProbe.needsUpdate=$,k.directionalLights.needsUpdate=$,k.directionalLightShadows.needsUpdate=$,k.pointLights.needsUpdate=$,k.pointLightShadows.needsUpdate=$,k.spotLights.needsUpdate=$,k.spotLightShadows.needsUpdate=$,k.rectAreaLights.needsUpdate=$,k.hemisphereLights.needsUpdate=$}function Ym(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(k,$,re){let ie=q.get(k);ie.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),q.get(k.texture).__webglTexture=$,q.get(k.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:re,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,$){let re=q.get(k);re.__webglFramebuffer=$,re.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(k,$=0,re=0){z=k,D=$,U=re;let ie=null,se=!1,De=!1;if(k){let Le=q.get(k);if(Le.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(O.FRAMEBUFFER,Le.__webglFramebuffer),Z.copy(k.viewport),oe.copy(k.scissor),pe=k.scissorTest,R.viewport(Z),R.scissor(oe),R.setScissorTest(pe),G=-1;return}else if(Le.__webglFramebuffer===void 0)ee.setupRenderTarget(k);else if(Le.__hasExternalTextures)ee.rebindTextures(k,q.get(k.texture).__webglTexture,q.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let ot=k.depthTexture;if(Le.__boundDepthTexture!==ot){if(ot!==null&&q.has(ot)&&(k.width!==ot.image.width||k.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(k)}}let Ve=k.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(De=!0);let Xe=q.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(Xe[$])?ie=Xe[$][re]:ie=Xe[$],se=!0):k.samples>0&&ee.useMultisampledRTT(k)===!1?ie=q.get(k).__webglMultisampledFramebuffer:Array.isArray(Xe)?ie=Xe[re]:ie=Xe,Z.copy(k.viewport),oe.copy(k.scissor),pe=k.scissorTest}else Z.copy(Ce).multiplyScalar(me).floor(),oe.copy(Ke).multiplyScalar(me).floor(),pe=Qe;if(re!==0&&(ie=P),R.bindFramebuffer(O.FRAMEBUFFER,ie)&&R.drawBuffers(k,ie),R.viewport(Z),R.scissor(oe),R.setScissorTest(pe),se){let Le=q.get(k.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+$,Le.__webglTexture,re)}else if(De){let Le=$;for(let Ve=0;Ve<k.textures.length;Ve++){let Xe=q.get(k.textures[Ve]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ve,Xe.__webglTexture,re,Le)}}else if(k!==null&&re!==0){let Le=q.get(k.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Le.__webglTexture,re)}G=-1},this.readRenderTargetPixels=function(k,$,re,ie,se,De,Ne,Le=0){if(!(k&&k.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=q.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ve=Ve[Ne]),Ve){R.bindFramebuffer(O.FRAMEBUFFER,Ve);try{let Xe=k.textures[Le],ot=Xe.format,lt=Xe.type;if(k.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Le),!N.textureFormatReadable(ot)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!N.textureTypeReadable(lt)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=k.width-ie&&re>=0&&re<=k.height-se&&O.readPixels($,re,ie,se,Ee.convert(ot),Ee.convert(lt),De)}finally{let Xe=z!==null?q.get(z).__webglFramebuffer:null;R.bindFramebuffer(O.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(k,$,re,ie,se,De,Ne,Le=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=q.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ve=Ve[Ne]),Ve)if($>=0&&$<=k.width-ie&&re>=0&&re<=k.height-se){R.bindFramebuffer(O.FRAMEBUFFER,Ve);let Xe=k.textures[Le],ot=Xe.format,lt=Xe.type;if(k.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Le),!N.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!N.textureTypeReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ze),O.bufferData(O.PIXEL_PACK_BUFFER,De.byteLength,O.STREAM_READ),O.readPixels($,re,ie,se,Ee.convert(ot),Ee.convert(lt),0);let At=z!==null?q.get(z).__webglFramebuffer:null;R.bindFramebuffer(O.FRAMEBUFFER,At);let Vt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Bd(O,Vt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ze),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,De),O.deleteBuffer(Ze),O.deleteSync(Vt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,$=null,re=0){let ie=Math.pow(2,-re),se=Math.floor(k.image.width*ie),De=Math.floor(k.image.height*ie),Ne=$!==null?$.x:0,Le=$!==null?$.y:0;ee.setTexture2D(k,0),O.copyTexSubImage2D(O.TEXTURE_2D,re,0,0,Ne,Le,se,De),R.unbindTexture()},this.copyTextureToTexture=function(k,$,re=null,ie=null,se=0,De=0){let Ne,Le,Ve,Xe,ot,lt,Ze,At,Vt,zt=k.isCompressedTexture?k.mipmaps[De]:k.image;if(re!==null)Ne=re.max.x-re.min.x,Le=re.max.y-re.min.y,Ve=re.isBox3?re.max.z-re.min.z:1,Xe=re.min.x,ot=re.min.y,lt=re.isBox3?re.min.z:0;else{let Gt=Math.pow(2,-se);Ne=Math.floor(zt.width*Gt),Le=Math.floor(zt.height*Gt),k.isDataArrayTexture?Ve=zt.depth:k.isData3DTexture?Ve=Math.floor(zt.depth*Gt):Ve=1,Xe=0,ot=0,lt=0}ie!==null?(Ze=ie.x,At=ie.y,Vt=ie.z):(Ze=0,At=0,Vt=0);let Ct=Ee.convert($.format),rn=Ee.convert($.type),Fe;$.isData3DTexture?(ee.setTexture3D($,0),Fe=O.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(ee.setTexture2DArray($,0),Fe=O.TEXTURE_2D_ARRAY):(ee.setTexture2D($,0),Fe=O.TEXTURE_2D),R.activeTexture(O.TEXTURE0),R.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,$.flipY),R.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),R.pixelStorei(O.UNPACK_ALIGNMENT,$.unpackAlignment);let Cn=R.getParameter(O.UNPACK_ROW_LENGTH),yt=R.getParameter(O.UNPACK_IMAGE_HEIGHT),Gn=R.getParameter(O.UNPACK_SKIP_PIXELS),fi=R.getParameter(O.UNPACK_SKIP_ROWS),Zi=R.getParameter(O.UNPACK_SKIP_IMAGES);R.pixelStorei(O.UNPACK_ROW_LENGTH,zt.width),R.pixelStorei(O.UNPACK_IMAGE_HEIGHT,zt.height),R.pixelStorei(O.UNPACK_SKIP_PIXELS,Xe),R.pixelStorei(O.UNPACK_SKIP_ROWS,ot),R.pixelStorei(O.UNPACK_SKIP_IMAGES,lt);let qs=k.isDataArrayTexture||k.isData3DTexture,Rt=$.isDataArrayTexture||$.isData3DTexture;if(k.isDepthTexture){let Gt=q.get(k),ji=q.get($),kt=q.get(Gt.__renderTarget),$i=q.get(ji.__renderTarget);R.bindFramebuffer(O.READ_FRAMEBUFFER,kt.__webglFramebuffer),R.bindFramebuffer(O.DRAW_FRAMEBUFFER,$i.__webglFramebuffer);for(let Xs=0;Xs<Ve;Xs++)qs&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,q.get(k).__webglTexture,se,lt+Xs),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,q.get($).__webglTexture,De,Vt+Xs)),O.blitFramebuffer(Xe,ot,Ne,Le,Ze,At,Ne,Le,O.DEPTH_BUFFER_BIT,O.NEAREST);R.bindFramebuffer(O.READ_FRAMEBUFFER,null),R.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(se!==0||k.isRenderTargetTexture||q.has(k)){let Gt=q.get(k),ji=q.get($);R.bindFramebuffer(O.READ_FRAMEBUFFER,I),R.bindFramebuffer(O.DRAW_FRAMEBUFFER,L);for(let kt=0;kt<Ve;kt++)qs?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Gt.__webglTexture,se,lt+kt):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Gt.__webglTexture,se),Rt?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ji.__webglTexture,De,Vt+kt):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ji.__webglTexture,De),se!==0?O.blitFramebuffer(Xe,ot,Ne,Le,Ze,At,Ne,Le,O.COLOR_BUFFER_BIT,O.NEAREST):Rt?O.copyTexSubImage3D(Fe,De,Ze,At,Vt+kt,Xe,ot,Ne,Le):O.copyTexSubImage2D(Fe,De,Ze,At,Xe,ot,Ne,Le);R.bindFramebuffer(O.READ_FRAMEBUFFER,null),R.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Rt?k.isDataTexture||k.isData3DTexture?O.texSubImage3D(Fe,De,Ze,At,Vt,Ne,Le,Ve,Ct,rn,zt.data):$.isCompressedArrayTexture?O.compressedTexSubImage3D(Fe,De,Ze,At,Vt,Ne,Le,Ve,Ct,zt.data):O.texSubImage3D(Fe,De,Ze,At,Vt,Ne,Le,Ve,Ct,rn,zt):k.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,De,Ze,At,Ne,Le,Ct,rn,zt.data):k.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,De,Ze,At,zt.width,zt.height,Ct,zt.data):O.texSubImage2D(O.TEXTURE_2D,De,Ze,At,Ne,Le,Ct,rn,zt);R.pixelStorei(O.UNPACK_ROW_LENGTH,Cn),R.pixelStorei(O.UNPACK_IMAGE_HEIGHT,yt),R.pixelStorei(O.UNPACK_SKIP_PIXELS,Gn),R.pixelStorei(O.UNPACK_SKIP_ROWS,fi),R.pixelStorei(O.UNPACK_SKIP_IMAGES,Zi),De===0&&$.generateMipmaps&&O.generateMipmap(Fe),R.unbindTexture()},this.initRenderTarget=function(k){q.get(k).__webglFramebuffer===void 0&&ee.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?ee.setTextureCube(k,0):k.isData3DTexture?ee.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?ee.setTexture2DArray(k,0):ee.setTexture2D(k,0),R.unbindTexture()},this.resetState=function(){D=0,U=0,z=null,R.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};function j1(i){let{position:e}=i.attributes,t=Uint32Array.from({length:e.count},(a,c)=>c);function n(a){for(;t[a]!==a;)t[a]=t[t[a]],a=t[a];return a}let s=i.index.array,r=i.userData.normalSeams??[];for(let a=0;a<s.length;a+=3)t[n(s[a])]=n(s[a+1]),t[n(s[a+2])]=n(s[a+1]);for(let a=0;a<r.length;a+=2)t[n(r[a])]=n(r[a+1]);let o=0;for(let a=1;a<e.count;a++)e.getY(a)>e.getY(o)&&(o=a);return Uint8Array.from(t,(a,c)=>+(n(c)===n(o)))}function xp(i,e,t){if(e.name!=="clothes-female_casualsuit01")return;let{pattern:n}=e.geometry.userData,{position:s}=e.geometry.attributes,r=i.metrics().height,o=e.geometry.userData.topPanel??=j1(e.geometry);if(!n)return;let{position:a,skinIndex:c}=i.bodySurface.mesh.geometry.attributes,l=.005,h=.49*r,f=Math.ceil(.36*r/l),u=Array.from({length:41},(y,m)=>{let p=Math.PI*m/40;return{x:Math.cos(p),z:Math.sin(p),support:new Float32Array(f)}}),d=i.bones.map(y=>!/Arm|Hand|Shoulder/.test(y.name));for(let y=0;y<a.count;y++){let m=Math.round((a.getY(y)-h)/l);if(!(m<0||m>=f||!d[c.getX(y)]))for(let p of u)p.support[m]=Math.max(p.support[m],a.getX(y)*p.x+a.getZ(y)*p.z)}let g=ge.smoothstep(t,0,.065);for(let{z:y,support:m}of u){let p=y*y*g,b=l*ge.lerp(1.03,.77,p),M=l*ge.lerp(1.08,1.3,p);for(let T=f-2;T>=0;T--)m[T]=Math.max(m[T],m[T+1]-b);for(let T=1;T<f;T++)m[T]=Math.max(m[T],m[T-1]-M);let x=m.slice();for(let T=0;T<24;T++){let w=m.slice();for(let C=1;C<f-1;C++)m[C]=Math.max(x[C],(w[C-1]+2*w[C]+w[C+1])/4)}}for(let y=0;y<s.count;y++){if(!o[y])continue;let m=n[3*y],p=n[3*y+1],b=n[3*y+2],M=g*ge.smoothstep(b,0,.07)*(1-ge.smoothstep(Math.abs(m)/r,.092,.119))*ge.smoothstep(p/r,.515,.603)*(1-ge.smoothstep(p/r,.744,.812));if(!M)continue;let x=Math.atan2(m,b),T=x-.64*t*Math.sin(2*x),w=Math.sin(T),C=Math.cos(T),v=p-.07*t*ge.smoothstep(p/r,.56,.675),S=(v-h)/l,_=Math.floor(S),E=1/0;for(let P of u){let I=w*P.x+C*P.z;I>.01&&(E=Math.min(E,(ge.lerp(P.support[_],P.support[_+1],S-_)+.018)/I))}let A=.14*t*Math.exp(-((E*w/.065)**2));s.setXYZ(y,ge.lerp(s.getX(y),E*w,M),ge.lerp(s.getY(y),v,M),ge.lerp(s.getZ(y),E*C-A,M))}}var Go={Flat:{height:6e-4,radius:.0068,dimple:0,falloff:.66,fabric:0},Protruding:{height:.0078,radius:.0062,dimple:0,falloff:.49,fabric:1},Inverted:{height:.0018,radius:.0069,dimple:.0054,falloff:.58,fabric:-1},Rounded:{height:.0048,radius:.0075,dimple:0,falloff:.76,fabric:.6},Tapered:{height:.0092,radius:.0068,dimple:0,falloff:.95,fabric:1.2},Dimpled:{height:.0035,radius:.0069,dimple:.0027,falloff:.59,fabric:.35}},Au=[1762,8434];function $1(i){let t=Array.from({length:6},()=>new Float64Array(7));for(let{x:n,y:s,z:r,weight:o}of i){let a=[1,n,s,n*n,n*s,s*s];for(let c=0;c<6;c++){let l=o*a[c];for(let h=0;h<6;h++)t[c][h]+=l*a[h];t[c][6]+=l*r}}for(let n=0;n<6;n++){let s=n;for(let o=n+1;o<6;o++)Math.abs(t[o][n])>Math.abs(t[s][n])&&(s=o);[t[n],t[s]]=[t[s],t[n]];let r=t[n][n];if(Math.abs(r)<1e-7)return null;for(let o=n;o<=6;o++)t[n][o]/=r;for(let o=0;o<6;o++){if(o===n)continue;let a=t[o][n];for(let c=n;c<=6;c++)t[o][c]-=a*t[n][c]}}return t.map(n=>n[6])}function yp(i,e,t,n,s,r){let{position:o,normal:a}=i.attributes,c=i.getAttribute("papillaCoord")??new pt(new Float32Array(o.count*3),3);c.array.fill(0),i.setAttribute("papillaCoord",c),c.needsUpdate=!0;let l=1-ge.clamp(s,0,1),h=Au.map(p=>new F().fromArray(n,3*p));if(i.userData.papillaCenters=l>.1?h:[],!l)return;let f=new F,u=new F,d=new F,g=new F,y=new F,m=new F;for(let p=0;p<h.length;p++){let b=h[p],M=e[p];d.set(0,0,0);for(let v of M){let S=f.fromArray(t,3*v).distanceTo(b),_=Math.max(0,1-Math.abs(S-.022)/.012);_&&d.addScaledVector(g.fromBufferAttribute(a,v),_)}d.lengthSq()<1e-6&&d.set(.18*Math.sign(b.x),0,1),d.normalize(),y.set(0,1,0).cross(d).normalize(),m.crossVectors(d,y);let x=0,T=0,w=[];for(let v of M){u.fromBufferAttribute(o,v).sub(b);let S=u.dot(y),_=u.dot(m),E=u.dot(d),A=Math.hypot(S,_),P=Math.max(0,1-Math.abs(A-.052)/.018);!P||Math.abs(E)>.045||(w.push({x:S/.052,y:_/.052,z:E,weight:P}),x+=P*E,T+=P)}x=T?x/T:0;let C=$1(w)??[x+.0189,0,0,-.0189,0,-.0189];for(let v of M){u.fromArray(t,3*v).sub(b);let S=u.dot(y),_=u.dot(m),E=Math.hypot(S,_),A=1-ge.smoothstep(Math.abs(u.dot(d)),.026,.049);c.setXYZ(v,S,_,A*l*(1-ge.smoothstep(E,.054,.079)));let P=A*(1-ge.smoothstep(E,.029,.054));if(!P)continue;f.fromBufferAttribute(o,v);let I=u.copy(f).sub(b).dot(d),L=Math.hypot(S-.092*_,_*1.1),D=Math.max(0,1-(L/r.radius)**(2/r.falloff))**2,U=Math.exp(-((S/.0024)**2+(_/.00165)**2)),z=8e-4*(1-ge.smoothstep(E,.0045,.014)),G=r.height*D-r.dimple*U+z,W=S/.052,Z=_/.052,oe=C[0]+C[1]*W+C[2]*Z+C[3]*W*W+C[4]*W*Z+C[5]*Z*Z,pe=I+ge.clamp(oe-I,-.021,.021)+G;f.addScaledVector(d,l*P*(pe-I)),o.setXYZ(v,f.x,f.y,f.z)}}}var Tu={Balanced:{},Round:{width:.11,upper:.12,lift:.047},Teardrop:{upper:-.095,width:.055,lift:-.035},Bell:{upper:-.12,flare:.23,lift:-.06},Athletic:{width:.2,depth:-.08,lift:.055},Slender:{width:-.13,lift:-.055,depth:.04},Relaxed:{lift:-.12,upper:-.06,width:.035},"East-west":{spacing:.092,angle:.135},"Side-set":{spacing:.105,width:-.03},"Close-set":{spacing:-.09,width:.025},Asymmetric:{asymmetry:.065}},vs="AA A B C D DD E F FF G GG H HH J JJ K KK L".split(" "),pc=Go,Dr={bustShape:"Balanced",cupLabel:"C",nippleType:"Flat"},Vs=vs.indexOf(Dr.cupLabel);function bp(i){if(Number.isFinite(i.breastSize)){let e=Math.max(-1,Math.min(1,i.breastSize));i.cupLabel=vs[Math.round(Vs+e*(e<0?Vs:vs.length-1-Vs))]}delete i.breastSize,vs.includes(i.cupLabel)||(i.cupLabel=Dr.cupLabel),Object.hasOwn(Tu,i.bustShape)||(i.bustShape=Dr.bustShape),Object.hasOwn(pc,i.nippleType)||(i.nippleType=Dr.nippleType)}function _p(i){let e=vs.indexOf(i.cupLabel)-Vs,t=Tu[i.bustShape];return{breastSize:e/(e<0?Vs:vs.length-1-Vs),bustExpansion:Math.max(0,e)*(.0082-8e-4*Math.max(0,e)/(vs.length-1-Vs)),bustWidth:t.width??0,bustUpper:t.upper??0,bustLift:t.lift??0,bustDepth:t.depth??0,bustFlare:t.flare??0,bustSpacing:t.spacing??0,bustAngle:t.angle??0,bustAsymmetry:t.asymmetry??0,papillaProfile:Object.keys(pc).indexOf(i.nippleType),clothProfile:pc[i.nippleType].fabric}}function wp(i,e,t){let n=document.createElement("div");n.className="fit-controls";for(let[r,o,a]of[["bustShape","Breast shape",Object.keys(Tu)],["cupLabel","Cup",vs],["nippleType","Nipple type",Object.keys(pc)]]){let c=document.createElement("label"),l=document.createElement("select");l.id=r;for(let h of a)l.add(new Option(h,h));l.value=e[r],l.onchange=()=>t({[r]:l.value}),c.append(o,l),n.append(c)}let s=document.createElement("div");s.className="fit-note",s.textContent="Cup labels are relative to the torso. Fabric can soften or hide the selected profile.",i.append(n,s)}var Oi=class{constructor(e,t,n=.012){this.pitch=n;let s=[1/0,1/0,1/0],r=s.map(()=>-1/0);for(let b=0;b<e.length;b++){let M=b%3;s[M]=Math.min(s[M],e[b]),r[M]=Math.max(r[M],e[b])}this.origin=s.map(b=>b-3*n);let[o,a,c]=this.size=r.map((b,M)=>Math.ceil((b-s[M])/n)+7),l=e.map((b,M)=>(b-this.origin[M%3])/n),h=new Map;for(let b=0;b<t.length;b+=3){let M=3*t[b],x=3*t[b+1],T=3*t[b+2],w=l[M],C=l[M+1],v=l[x]-w,S=l[x+1]-C,_=l[T]-w,E=l[T+1]-C,A=v*E-S*_;if(!(Math.abs(A)<1e-7))for(let P=Math.ceil(Math.min(C,C+S,C+E));P<=Math.max(C,C+S,C+E);P++)for(let I=Math.ceil(Math.min(w,w+v,w+_));I<=Math.max(w,w+v,w+_);I++){let L=((I-w)*E-(P-C)*_)/A,D=(v*(P-C)-S*(I-w))/A;if(L<0||D<0||L+D>1)continue;let U=P*o+I;h.has(U)||h.set(U,[]),h.get(U).push(l[M+2]+L*(l[x+2]-l[M+2])+D*(l[T+2]-l[M+2]))}}let f=this.values=new Float32Array(o*a*c).fill(1e7),u=new Uint8Array(f.length);for(let[b,M]of h){M.sort((w,C)=>w-C);let x=M.filter((w,C)=>!C||w-M[C-1]>1e-4),T=0;for(let w=0;w<c;w++){for(;T<x.length&&x[T]<w;)T++;let C=Math.min(w-(x[T-1]??-1e4),(x[T]??1e4)-w),v=b+w*o*a;f[v]=C*C,u[v]=T%2}}let d=Math.max(o,a),g=new Int32Array(d),y=new Float64Array(d+1),m=new Float32Array(d);function p(b,M,x){let T=0;y[0]=-1/0,y[1]=1/0,g[0]=0;for(let w=0;w<x;w++)m[w]=f[b+w*M];for(let w=1;w<x;w++){let C;do{let v=g[T];if(C=(m[w]+w*w-m[v]-v*v)/(2*(w-v)),C>y[T])break;T--}while(T>=0);g[++T]=w,y[T]=C,y[T+1]=1/0}T=0;for(let w=0;w<x;w++){for(;y[T+1]<w;)T++;f[b+w*M]=(w-g[T])**2+m[g[T]]}}for(let b=0;b<c;b++){for(let M=0;M<a;M++)p((b*a+M)*o,1,o);for(let M=0;M<o;M++)p(b*o*a+M,o,a)}for(let b=0;b<f.length;b++)f[b]=Math.sqrt(f[b])*n*(u[b]?-1:1)}sample(e,t,n,s){let[r,o,a]=this.size,c=this.origin,l=this.pitch,h=(e-c[0])/l,f=(t-c[1])/l,u=(n-c[2])/l;if(h<0||f<0||u<0||h>=r-1||f>=o-1||u>=a-1)return 1;let d=Math.floor(h),g=Math.floor(f),y=Math.floor(u),m=h-d,p=f-g,b=u-y,M=r*o,x=d+r*g+M*y,T=this.values,w=T[x],C=T[x+1],v=T[x+r],S=T[x+r+1],_=T[x+M],E=T[x+M+1],A=T[x+M+r],P=T[x+M+r+1],I=w+(C-w)*m,L=v+(S-v)*m,D=_+(E-_)*m,U=A+(P-A)*m,z=I+(L-I)*p,G=D+(U-D)*p;return s[0]=((1-b)*((1-p)*(C-w)+p*(S-v))+b*((1-p)*(E-_)+p*(P-A)))/l,s[1]=((1-b)*(L-I)+b*(U-D))/l,s[2]=(G-z)/l,z+(G-z)*b}};var Mp={aura:{face:{slap:["nox-v1-hit-02.wav","nox-v1-hit-short-06.wav","nox-v2-hit-short-10.wav","nox-v1-hit-short-07.wav","nox-v1-breath-shocked-01.wav","montreal-46-surprise.wav","nox-v2-breath-gasp-04.wav","nox-v2-breath-gasp-01.wav","montreal-58-surprise.wav","nox-v2-pain-02.wav"],pinch:["gruntwork-02.wav","nox-v2-effort-09.wav","nox-v1-effort-09.wav","nox-v1-pain-05.wav","nox-v2-pain-04.wav","nox-v2-pain-01.wav","nox-v2-pain-03.wav","nox-v1-breath-gasp-04.wav","nox-v1-breath-gasp-06.wav","nox-v2-breath-gasp-02.wav"],press:["nox-v1-breath-moderate-sequence-05-take5.wav","nox-v1-breath-moderate-sequence-06-take3.wav","nox-v1-breath-moderate-sequence-08-take5.wav","nox-v1-sigh-13.wav","nox-v2-reflexion-mouth-close-08.wav","nox-v1-reflexion-mouth-close-15.wav","nox-v1-nod-02.wav","nox-v1-nod-07.wav","nox-v2-reflexion-mouth-open-01.wav","nox-v1-nod-06.wav"]},scalp:{slap:["skyrae-05.wav","nox-v2-hit-03.wav","nox-v2-hit-short-09.wav","nox-v1-breath-shocked-06.wav","nox-v1-breath-shocked-07.wav","nox-v1-breath-shocked-03.wav","nox-v1-breath-gasp-03.wav","nox-v1-breath-gasp-09.wav","nox-v1-breath-gasp-08.wav","nox-v1-breath-gasp-05.wav"],pinch:["gruntwork-06.wav","nox-v1-effort-04.wav","nox-v1-effort-26.wav","gruntwork-24.wav","montreal-60-pain.wav","nox-v1-pain-01.wav","nox-v1-breath-gasp-02.wav","montreal-60-surprise.wav","nox-v1-breath-shocked-04.wav","nox-v1-breath-shocked-10.wav"],press:["nox-v1-breath-nose-fast-sequence-02-take2.wav","nox-v1-breath-moderate-sequence-02-take1.wav","nox-v1-breath-moderate-sequence-07-take4.wav","nox-v1-reflexion-mouth-open-01.wav","nox-v1-sigh-02.wav","nox-v1-sigh-07.wav","nox-v2-reflexion-mouth-open-03.wav","nox-v2-reflexion-mouth-open-04.wav","nox-v1-reflexion-mouth-close-05.wav","nox-v2-reflexion-mouth-close-03.wav"]},neck:{slap:["nox-v2-hit-short-06.wav","nox-v1-hit-short-10.wav","skyrae-02.wav","nox-v2-hit-short-07.wav","montreal-45-surprise.wav","montreal-53-surprise.wav","nox-v1-breath-shocked-09.wav","nox-v1-breath-shocked-02.wav","nox-v1-breath-gasp-01.wav","nox-v1-pain-08.wav"],pinch:["nox-v2-effort-10.wav","nox-v1-effort-35.wav","nox-v1-effort-18.wav","nox-v1-effort-03.wav","nox-v1-pain-03.wav","nox-v1-pain-06.wav","nox-v1-pain-04.wav","nox-v1-breath-shocked-05.wav","nox-v1-breath-shocked-08.wav","nox-v2-breath-gasp-03.wav"],press:["nox-v1-breath-frozen-sequence-02-take1.wav","nox-v1-breath-strong-sequence-01-take4.wav","nox-v1-breath-single-11.wav","nox-v1-sigh-12.wav","nox-v1-reflexion-mouth-close-06.wav","nox-v1-sigh-14.wav","nox-v1-reflexion-mouth-close-04.wav","nox-v1-reflexion-mouth-close-07.wav","gruntwork-01.wav","gruntwork-35.wav"]},chest:{slap:["nox-v1-hit-03.wav","nox-v1-hit-short-20.wav","nox-v2-hit-04.wav","nox-v2-hit-short-08.wav","nox-v1-breath-gasp-07.wav","nox-v1-breath-shocked-01.wav","montreal-46-surprise.wav","nox-v2-breath-gasp-04.wav","nox-v2-effort-07.wav","nox-v1-effort-24.wav"],pinch:["gruntwork-07.wav","nox-v2-effort-06.wav","nox-v1-effort-11.wav","nox-v1-effort-31.wav","nox-v1-pain-07.wav","montreal-58-pain.wav","nox-v2-breath-gasp-01.wav","montreal-58-surprise.wav","nox-v1-nod-04.wav","nox-v1-sigh-05.wav"],press:["nox-v1-breath-moderate-sequence-02-take3.wav","nox-v1-breath-moderate-sequence-09-take5.wav","nox-v1-breath-moderate-sequence-01-take5.wav","nox-v1-breath-moderate-sequence-05-take3.wav","nox-v1-reflexion-mouth-close-01.wav","nox-v1-sigh-06.wav","nox-v1-reflexion-mouth-close-11.wav","nox-v1-reflexion-mouth-close-02.wav","cici-2-attack-2.wav","nox-v1-effort-22.wav"]},abdomen:{slap:["nox-v1-hit-short-13.wav","nox-v2-hit-short-05.wav","nox-v1-hit-short-11.wav","nox-v1-breath-gasp-04.wav","nox-v1-breath-gasp-06.wav","nox-v2-breath-gasp-02.wav","gruntwork-16.wav","nox-v1-effort-21.wav","cici-3-jump-3.wav","nox-v1-effort-13.wav"],pinch:["nox-v2-effort-02.wav","gruntwork-09.wav","cici-3-jump-2.wav","nox-v2-effort-12.wav","nox-v1-effort-32.wav","nox-v1-effort-08.wav","nox-v1-pain-02.wav","nox-v1-breath-shocked-06.wav","nox-v2-reflexion-mouth-close-04.wav","nox-v2-reflexion-mouth-close-07.wav"],press:["nox-v1-breath-strong-sequence-02-take2.wav","nox-v1-breath-moderate-sequence-08-take2.wav","nox-v1-breath-single-10.wav","nox-v2-reflexion-mouth-close-06.wav","nox-v1-sigh-03.wav","nox-v1-nod-03.wav","nox-v1-reflexion-mouth-close-10.wav","nox-v1-effort-20.wav","nox-v1-effort-16.wav","nox-v1-effort-30.wav"]},back:{slap:["nox-v1-hit-01.wav","nox-v1-hit-short-21.wav","skyrae-06.wav","nox-v1-hit-short-18.wav","skyrae-03.wav","nox-v1-breath-shocked-07.wav","nox-v1-breath-shocked-03.wav","nox-v1-breath-gasp-03.wav","gruntwork-04.wav","cici-2-attack-3.wav"],pinch:["cici-3-attack-3.wav","nox-v1-effort-27.wav","cici-3-attack-2.wav","gruntwork-17.wav","gruntwork-29.wav","nox-v2-effort-05.wav","nox-v2-pain-05.wav","nox-v1-breath-gasp-09.wav","nox-v1-breath-gasp-08.wav","nox-v1-sigh-15.wav"],press:["nox-v1-breath-moderate-sequence-02-take4.wav","nox-v1-breath-strong-sequence-02-take4.wav","nox-v1-breath-moderate-sequence-01-take2.wav","nox-v2-reflexion-mouth-close-05.wav","nox-v1-reflexion-mouth-open-02.wav","nox-v1-reflexion-mouth-close-09.wav","nox-v1-reflexion-mouth-close-14.wav","nox-v1-reflexion-mouth-close-12.wav","nox-v1-reflexion-mouth-open-03.wav","cici-3-attack-1.wav"]},hip:{slap:["nox-v2-hit-01.wav","nox-v1-hit-short-09.wav","nox-v1-hit-short-22.wav","nox-v2-hit-short-01.wav","nox-v1-breath-gasp-05.wav","nox-v1-breath-gasp-02.wav","montreal-60-surprise.wav","gruntwork-05.wav","gruntwork-25.wav","gruntwork-33.wav"],pinch:["nox-v1-effort-19.wav","nox-v1-effort-05.wav","gruntwork-13.wav","cici-3-jump-1.wav","gruntwork-11.wav","nox-v2-pain-02.wav","nox-v1-breath-shocked-04.wav","nox-v2-reflexion-mouth-open-06.wav","nox-v1-reflexion-mouth-close-13.wav","nox-v2-reflexion-mouth-close-01.wav"],press:["nox-v1-breath-single-04.wav","nox-v1-breath-moderate-sequence-08-take1.wav","nox-v1-breath-single-05.wav","nox-v1-breath-nose-single-01.wav","nox-v1-reflexion-mouth-open-05.wav","nox-v1-reflexion-mouth-close-03.wav","nox-v2-reflexion-mouth-open-05.wav","nox-v1-sigh-08.wav","nox-v1-sigh-01.wav","nox-v1-effort-25.wav"]},glutes:{slap:["aura-0.wav","aura-2.wav","aura-3.wav","aura-5.wav","nox-v1-hit-short-17.wav","nox-v2-hit-short-03.wav","nox-v1-hit-short-02.wav","nox-v2-hit-short-02.wav","nox-v1-breath-shocked-10.wav","montreal-45-surprise.wav"],pinch:["aura-1.wav","aura-4.wav","nox-v2-effort-08.wav","gruntwork-30.wav","gruntwork-27.wav","cici-2-jump-2.wav","nox-v1-effort-07.wav","montreal-53-surprise.wav","nox-v1-breath-shocked-09.wav","nox-v1-nod-01.wav"],press:["nox-v1-breath-moderate-sequence-07-take5.wav","nox-v1-breath-moderate-sequence-01-take4.wav","nox-v1-breath-moderate-sequence-05-take2.wav","nox-v2-reflexion-mouth-open-02.wav","nox-v2-reflexion-mouth-close-02.wav","nox-v2-reflexion-mouth-close-09.wav","nox-v1-reflexion-mouth-close-08.wav","nox-v1-nod-05.wav","nox-v1-sigh-04.wav","nox-v1-reflexion-mouth-open-04.wav"]},shoulder:{slap:["nox-v2-hit-02.wav","nox-v1-hit-short-05.wav","nox-v2-hit-short-04.wav","nox-v1-hit-short-14.wav","nox-v1-hit-short-04.wav","nox-v1-breath-shocked-02.wav","nox-v1-breath-gasp-01.wav","nox-v1-breath-shocked-05.wav","nox-v1-breath-shocked-08.wav","nox-v2-effort-01.wav"],pinch:["nox-v1-effort-34.wav","gruntwork-21.wav","nox-v1-effort-29.wav","nox-v2-effort-03.wav","nox-v1-effort-10.wav","nox-v1-pain-05.wav","nox-v2-pain-04.wav","nox-v2-breath-gasp-03.wav","nox-v1-breath-gasp-07.wav","vocalsound-f1110-0-sigh.wav"],press:["nox-v1-breath-single-08.wav","nox-v1-breath-moderate-sequence-06-take1.wav","nox-v1-breath-moderate-sequence-02-take5.wav","vocalsound-f0962-0-sigh.wav","vocalsound-f1097-0-sigh.wav","vocalsound-f0676-0-sigh.wav","vocalsound-f1047-0-sigh.wav","vocalsound-f0229-0-sigh.wav","vocalsound-f0843-0-sigh.wav","cici-2-attack-1.wav"]},upperArm:{slap:["nox-v1-hit-short-12.wav","nox-v1-hit-short-16.wav","skyrae-01.wav","nox-v1-hit-short-15.wav","skyrae-04.wav","nox-v1-breath-shocked-01.wav","montreal-46-surprise.wav","gruntwork-08.wav","gruntwork-36.wav","nox-v1-effort-12.wav"],pinch:["nox-v1-effort-23.wav","gruntwork-14.wav","nox-v1-effort-14.wav","nox-v1-effort-06.wav","gruntwork-03.wav","gruntwork-26.wav","nox-v2-pain-01.wav","nox-v2-pain-03.wav","nox-v2-breath-gasp-04.wav","vocalsound-f0995-0-sigh.wav"],press:["nox-v1-breath-single-12.wav","nox-v1-breath-frozen-sequence-01-take3.wav","nox-v1-breath-strong-sequence-02-take5.wav","vocalsound-f1261-0-sigh.wav","vocalsound-f0622-0-sigh.wav","vocalsound-f0146-0-sigh.wav","vocalsound-f0703-0-sigh.wav","vocalsound-f0919-0-sigh.wav","vocalsound-f0567-0-sigh.wav","nox-v1-effort-28.wav"]},forearm:{slap:["nox-v1-hit-short-19.wav","nox-v1-hit-short-08.wav","nox-v1-hit-short-01.wav","nox-v1-hit-short-03.wav","nox-v2-breath-gasp-01.wav","montreal-58-surprise.wav","nox-v1-breath-gasp-04.wav","nox-v1-effort-15.wav","nox-v2-effort-04.wav","montreal-60-pain.wav"],pinch:["gruntwork-10.wav","nox-v2-effort-11.wav","nox-v1-effort-02.wav","gruntwork-34.wav","gruntwork-28.wav","gruntwork-31.wav","nox-v1-pain-01.wav","nox-v1-pain-08.wav","nox-v1-breath-gasp-06.wav","nox-v2-breath-gasp-02.wav"],press:["nox-v1-breath-strong-sequence-02-take3.wav","nox-v1-breath-strong-sequence-01-take1.wav","nox-v1-breath-moderate-sequence-05-take4.wav","vocalsound-f0735-0-sigh.wav","vocalsound-f0128-0-sigh.wav","vocalsound-f0835-0-sigh.wav","vocalsound-f0336-0-sigh.wav","vocalsound-f0776-0-sigh.wav","vocalsound-f0280-0-sigh.wav","gruntwork-15.wav"]},hand:{slap:["nox-v1-hit-02.wav","nox-v1-hit-short-06.wav","nox-v2-hit-short-10.wav","nox-v1-breath-shocked-06.wav","nox-v1-breath-shocked-07.wav","nox-v1-breath-shocked-03.wav","nox-v1-breath-gasp-03.wav","nox-v1-breath-gasp-09.wav","nox-v1-breath-gasp-08.wav","nox-v1-pain-03.wav"],pinch:["nox-v1-effort-01.wav","nox-v1-effort-17.wav","gruntwork-12.wav","gruntwork-23.wav","nox-v1-pain-06.wav","nox-v1-pain-04.wav","nox-v1-pain-07.wav","nox-v1-breath-gasp-05.wav","nox-v1-breath-gasp-02.wav","montreal-60-surprise.wav"],press:["nox-v1-breath-frozen-sequence-02-take5.wav","nox-v1-breath-moderate-sequence-09-take1.wav","nox-v1-breath-moderate-sequence-01-take3.wav","vocalsound-f0821-0-sigh.wav","vocalsound-f0631-0-sigh.wav","vocalsound-f0087-0-sigh.wav","vocalsound-f0820-0-sigh.wav","vocalsound-f0496-0-sigh.wav","vocalsound-f0410-0-sigh.wav","vocalsound-f0736-0-sigh.wav"]},thigh:{slap:["aura-6.wav","nox-v1-hit-short-07.wav","skyrae-05.wav","nox-v2-hit-03.wav","nox-v2-hit-short-09.wav","nox-v2-hit-short-06.wav","nox-v1-breath-shocked-04.wav","nox-v1-breath-shocked-10.wav","nox-v1-effort-33.wav","cici-2-jump-1.wav"],pinch:["cici-2-jump-3.wav","gruntwork-32.wav","gruntwork-02.wav","nox-v2-effort-09.wav","nox-v1-effort-09.wav","montreal-58-pain.wav","montreal-45-surprise.wav","vocalsound-f0773-0-sigh.wav","vocalsound-f0157-0-sigh.wav","vocalsound-f0165-0-sigh.wav"],press:["nox-v1-breath-strong-sequence-01-take3.wav","nox-v1-breath-strong-sequence-02-take1.wav","nox-v1-breath-single-09.wav","nox-v1-breath-frozen-sequence-01-take4.wav","vocalsound-f1061-0-sigh.wav","vocalsound-f0415-0-sigh.wav","vocalsound-f0457-0-sigh.wav","vocalsound-f0298-0-sigh.wav","vocalsound-f1086-0-sigh.wav","gruntwork-06.wav"]},lowerLeg:{slap:["nox-v1-hit-short-10.wav","skyrae-02.wav","nox-v2-hit-short-07.wav","nox-v1-hit-03.wav","nox-v1-hit-short-20.wav","montreal-53-surprise.wav","nox-v1-breath-shocked-09.wav","nox-v1-breath-shocked-02.wav","nox-v1-effort-04.wav","nox-v1-effort-26.wav"],pinch:["gruntwork-24.wav","nox-v2-effort-10.wav","nox-v1-effort-35.wav","nox-v1-effort-18.wav","nox-v1-effort-03.wav","gruntwork-01.wav","nox-v1-pain-02.wav","nox-v2-pain-05.wav","nox-v1-breath-gasp-01.wav","vocalsound-f0617-0-sigh.wav"],press:["nox-v1-breath-single-02.wav","nox-v1-breath-single-01.wav","nox-v1-breath-moderate-sequence-04-take2.wav","vocalsound-f0109-0-sigh.wav","vocalsound-f0647-0-sigh.wav","vocalsound-f0405-0-sigh.wav","vocalsound-f0912-0-sigh.wav","vocalsound-f0710-0-sigh.wav","vocalsound-f1149-0-sigh.wav","gruntwork-35.wav"]},foot:{slap:["nox-v2-hit-04.wav","nox-v2-hit-short-08.wav","nox-v1-hit-short-13.wav","nox-v2-hit-short-05.wav","nox-v1-breath-shocked-05.wav","nox-v1-breath-shocked-08.wav","nox-v2-breath-gasp-03.wav","nox-v1-breath-gasp-07.wav","nox-v1-breath-shocked-01.wav","nox-v2-pain-02.wav"],pinch:["nox-v2-effort-07.wav","nox-v1-effort-24.wav","gruntwork-07.wav","nox-v2-effort-06.wav","nox-v1-pain-05.wav","nox-v2-pain-04.wav","nox-v2-pain-01.wav","montreal-46-surprise.wav","nox-v2-breath-gasp-04.wav","nox-v2-breath-gasp-01.wav"],press:["nox-v1-breath-moderate-sequence-08-take4.wav","nox-v1-breath-frozen-sequence-02-take2.wav","nox-v1-breath-moderate-sequence-09-take4.wav","vocalsound-f1249-0-sigh.wav","vocalsound-f0234-0-sigh.wav","vocalsound-f0585-1-sigh.wav","vocalsound-f1042-0-sigh.wav","vocalsound-f0513-0-sigh.wav","vocalsound-f0412-0-sigh.wav","vocalsound-f1014-0-sigh.wav"]}},ciciMedium:{face:{slap:["nox-v1-hit-short-02.wav","nox-v1-hit-short-19.wav","nox-v1-hit-short-22.wav","nox-v1-hit-short-16.wav","nox-v1-breath-shocked-02.wav","nox-v1-breath-shocked-04.wav","nox-v1-breath-shocked-03.wav","nox-v1-breath-gasp-09.wav","nox-v1-breath-shocked-05.wav","nox-v1-pain-07.wav"],pinch:["nox-v1-effort-25.wav","nox-v1-effort-26.wav","nox-v1-effort-34.wav","nox-v1-pain-01.wav","nox-v1-pain-05.wav","nox-v1-pain-04.wav","nox-v1-pain-06.wav","nox-v1-breath-gasp-04.wav","nox-v1-breath-gasp-05.wav","nox-v1-breath-shocked-08.wav"],press:["nox-v1-breath-nose-fast-sequence-02-take2.wav","nox-v1-breath-moderate-sequence-02-take4.wav","nox-v1-breath-frozen-sequence-02-take2.wav","nox-v1-reflexion-mouth-open-05.wav","nox-v1-nod-03.wav","nox-v1-sigh-12.wav","nox-v1-nod-02.wav","nox-v1-reflexion-mouth-close-12.wav","nox-v1-reflexion-mouth-open-03.wav","nox-v1-reflexion-mouth-close-06.wav"]},scalp:{slap:["nox-v1-hit-short-05.wav","nox-v1-hit-03.wav","nox-v1-hit-short-15.wav","nox-v1-breath-gasp-02.wav","nox-v1-breath-gasp-07.wav","nox-v1-breath-shocked-06.wav","nox-v1-breath-gasp-03.wav","nox-v1-breath-shocked-07.wav","nox-v1-breath-gasp-08.wav","nox-v1-breath-shocked-01.wav"],pinch:["nox-v1-effort-33.wav","nox-v1-effort-09.wav","nox-v1-effort-29.wav","nox-v1-effort-15.wav","nox-v1-pain-02.wav","nox-v1-pain-03.wav","nox-v1-breath-shocked-09.wav","nox-v1-breath-gasp-06.wav","nox-v1-breath-shocked-10.wav","nox-v1-breath-gasp-01.wav"],press:["nox-v1-breath-frozen-sequence-01-take3.wav","nox-v1-breath-moderate-sequence-09-take4.wav","nox-v1-breath-moderate-sequence-09-take3.wav","nox-v1-nod-06.wav","nox-v1-sigh-15.wav","nox-v1-reflexion-mouth-close-09.wav","nox-v1-reflexion-mouth-open-01.wav","nox-v1-reflexion-mouth-close-02.wav","nox-v1-sigh-07.wav","nox-v1-sigh-08.wav"]},neck:{slap:["nox-v1-hit-short-18.wav","nox-v1-hit-short-20.wav","nox-v1-hit-short-17.wav","nox-v1-hit-short-10.wav","montreal-53-surprise.wav","montreal-46-surprise.wav","montreal-60-surprise.wav","montreal-58-surprise.wav","montreal-45-surprise.wav","nox-v1-pain-08.wav"],pinch:["cici-2-attack-3.wav","nox-v1-effort-22.wav","nox-v1-effort-28.wav","cici-2-jump-2.wav","montreal-60-pain.wav","montreal-58-pain.wav","nox-v2-pain-03.wav","nox-v2-breath-gasp-01.wav","nox-v2-breath-gasp-04.wav","nox-v2-breath-gasp-03.wav"],press:["nox-v1-breath-moderate-sequence-06-take1.wav","nox-v1-breath-frozen-sequence-02-take5.wav","nox-v1-breath-single-02.wav","nox-v1-reflexion-mouth-close-14.wav","nox-v1-sigh-03.wav","nox-v1-reflexion-mouth-open-04.wav","nox-v1-sigh-13.wav","nox-v1-reflexion-mouth-close-15.wav","nox-v1-effort-35.wav","nox-v1-effort-21.wav"]},chest:{slap:["nox-v1-hit-short-04.wav","nox-v1-hit-short-21.wav","nox-v1-hit-02.wav","nox-v1-hit-short-01.wav","nox-v2-breath-gasp-02.wav","nox-v1-breath-shocked-02.wav","nox-v1-breath-shocked-04.wav","nox-v1-breath-shocked-03.wav","nox-v1-effort-03.wav","cici-2-jump-1.wav"],pinch:["nox-v1-effort-10.wav","nox-v1-effort-08.wav","cici-2-attack-2.wav","nox-v1-effort-18.wav","nox-v2-pain-02.wav","nox-v2-pain-04.wav","nox-v1-breath-gasp-09.wav","nox-v1-breath-shocked-05.wav","nox-v1-nod-05.wav","nox-v1-reflexion-mouth-close-04.wav"],press:["nox-v1-breath-frozen-sequence-02-take1.wav","nox-v1-breath-moderate-sequence-07-take2.wav","nox-v1-breath-moderate-sequence-01-take5.wav","nox-v1-breath-single-01.wav","nox-v1-nod-07.wav","nox-v1-sigh-01.wav","nox-v1-sigh-04.wav","nox-v1-reflexion-mouth-close-11.wav","cici-2-attack-1.wav","nox-v1-effort-16.wav"]},abdomen:{slap:["nox-v1-hit-short-13.wav","nox-v1-hit-short-03.wav","nox-v1-hit-short-14.wav","nox-v1-breath-gasp-04.wav","nox-v1-breath-gasp-05.wav","nox-v1-breath-shocked-08.wav","nox-v1-effort-14.wav","nox-v1-effort-05.wav","nox-v1-effort-27.wav","nox-v1-effort-02.wav"],pinch:["nox-v1-effort-01.wav","nox-v1-effort-30.wav","nox-v1-effort-24.wav","nox-v1-effort-13.wav","nox-v1-effort-07.wav","nox-v1-effort-20.wav","nox-v2-pain-05.wav","nox-v1-breath-gasp-02.wav","nox-v1-reflexion-mouth-close-05.wav","nox-v1-reflexion-mouth-close-08.wav"],press:["nox-v1-breath-frozen-sequence-01-take2.wav","nox-v1-breath-moderate-sequence-04-take3.wav","nox-v1-breath-single-13.wav","nox-v1-sigh-14.wav","nox-v1-sigh-02.wav","nox-v1-reflexion-mouth-close-10.wav","nox-v1-reflexion-mouth-close-01.wav","nox-v1-effort-23.wav","nox-v1-effort-31.wav","nox-v1-effort-11.wav"]},back:{slap:["nox-v1-hit-01.wav","nox-v1-hit-short-09.wav","nox-v1-hit-short-11.wav","nox-v1-hit-short-12.wav","nox-v1-hit-short-08.wav","nox-v1-breath-gasp-07.wav","nox-v1-breath-shocked-06.wav","nox-v1-breath-gasp-03.wav","nox-v1-effort-32.wav","cici-2-jump-3.wav"],pinch:["nox-v1-effort-19.wav","nox-v1-effort-06.wav","nox-v1-effort-17.wav","nox-v1-effort-04.wav","nox-v1-effort-12.wav","gruntwork-33.wav","nox-v2-pain-01.wav","nox-v1-breath-shocked-07.wav","nox-v1-breath-gasp-08.wav","nox-v1-sigh-06.wav"],press:["nox-v1-breath-moderate-sequence-01-take2.wav","nox-v1-breath-frozen-sequence-01-take1.wav","nox-v1-breath-moderate-sequence-08-take3.wav","nox-v1-reflexion-mouth-close-07.wav","nox-v1-sigh-05.wav","nox-v1-reflexion-mouth-close-03.wav","nox-v1-nod-01.wav","nox-v1-reflexion-mouth-close-13.wav","nox-v1-nod-04.wav","gruntwork-31.wav"]},hip:{slap:["nox-v1-hit-short-07.wav","nox-v1-hit-short-06.wav","skyrae-05.wav","skyrae-06.wav","nox-v1-breath-shocked-01.wav","nox-v1-breath-shocked-09.wav","nox-v1-breath-gasp-06.wav","gruntwork-21.wav","gruntwork-04.wav","gruntwork-14.wav"],pinch:["gruntwork-13.wav","gruntwork-23.wav","gruntwork-34.wav","gruntwork-36.wav","gruntwork-24.wav","nox-v1-pain-07.wav","nox-v1-breath-shocked-10.wav","nox-v1-reflexion-mouth-open-02.wav","nox-v2-reflexion-mouth-open-05.wav","nox-v2-reflexion-mouth-close-01.wav"],press:["nox-v1-breath-moderate-sequence-05-take2.wav","nox-v1-breath-strong-sequence-02-take4.wav","nox-v1-breath-moderate-sequence-02-take5.wav","nox-v1-breath-moderate-sequence-07-take4.wav","nox-v2-reflexion-mouth-close-02.wav","nox-v2-reflexion-mouth-close-07.wav","nox-v2-reflexion-mouth-close-04.wav","nox-v2-reflexion-mouth-open-02.wav","nox-v2-reflexion-mouth-close-03.wav","gruntwork-28.wav"]},glutes:{slap:["cici-2-1.wav","cici-2-2.wav","skyrae-03.wav","skyrae-02.wav","skyrae-01.wav","skyrae-04.wav","nox-v1-breath-gasp-01.wav","montreal-53-surprise.wav","montreal-46-surprise.wav","gruntwork-26.wav"],pinch:["gruntwork-32.wav","gruntwork-09.wav","gruntwork-05.wav","gruntwork-11.wav","gruntwork-16.wav","montreal-60-surprise.wav","montreal-58-surprise.wav","nox-v2-reflexion-mouth-open-04.wav","nox-v2-reflexion-mouth-open-06.wav","nox-v2-reflexion-mouth-open-01.wav"],press:["nox-v1-breath-moderate-sequence-07-take3.wav","nox-v1-breath-strong-sequence-02-take3.wav","nox-v1-breath-strong-sequence-01-take1.wav","nox-v2-reflexion-mouth-close-05.wav","nox-v2-reflexion-mouth-close-09.wav","nox-v2-reflexion-mouth-open-03.wav","nox-v2-reflexion-mouth-close-08.wav","nox-v2-reflexion-mouth-close-06.wav","vocalsound-f0872-0-sigh.wav","vocalsound-f0281-0-sigh.wav"]},shoulder:{slap:["cici-2-3.wav","nox-v2-hit-short-10.wav","nox-v2-hit-short-04.wav","nox-v2-hit-02.wav","nox-v2-hit-01.wav","nox-v2-hit-short-06.wav","montreal-45-surprise.wav","nox-v2-breath-gasp-01.wav","nox-v2-breath-gasp-04.wav","nox-v2-breath-gasp-03.wav"],pinch:["gruntwork-07.wav","gruntwork-29.wav","gruntwork-35.wav","gruntwork-30.wav","gruntwork-03.wav","nox-v1-pain-01.wav","nox-v1-pain-05.wav","nox-v2-breath-gasp-02.wav","nox-v1-breath-shocked-02.wav","vocalsound-f0232-0-sigh.wav"],press:["nox-v1-breath-strong-sequence-02-take5.wav","nox-v1-breath-nose-single-01.wav","nox-v1-breath-moderate-sequence-01-take3.wav","vocalsound-f0592-2-sigh.wav","vocalsound-f0117-0-sigh.wav","vocalsound-f0274-0-sigh.wav","vocalsound-f1274-0-sigh.wav","vocalsound-f1219-0-sigh.wav","vocalsound-f1261-0-sigh.wav","gruntwork-02.wav"]},upperArm:{slap:["nox-v2-hit-04.wav","nox-v2-hit-short-01.wav","nox-v2-hit-short-03.wav","nox-v2-hit-03.wav","nox-v2-hit-short-02.wav","nox-v1-breath-shocked-04.wav","nox-v1-breath-shocked-03.wav","gruntwork-10.wav","gruntwork-12.wav","gruntwork-25.wav"],pinch:["gruntwork-27.wav","gruntwork-08.wav","gruntwork-15.wav","gruntwork-01.wav","gruntwork-17.wav","gruntwork-06.wav","nox-v1-pain-04.wav","nox-v1-pain-06.wav","nox-v1-breath-gasp-09.wav","vocalsound-f0085-0-sigh.wav"],press:["nox-v1-breath-strong-sequence-01-take5.wav","nox-v1-breath-moderate-sequence-02-take3.wav","nox-v1-breath-moderate-sequence-09-take1.wav","vocalsound-f0933-0-sigh.wav","vocalsound-f0614-0-sigh.wav","vocalsound-f0810-0-sigh.wav","vocalsound-f0961-0-sigh.wav","vocalsound-f0797-0-sigh.wav","vocalsound-f0165-0-sigh.wav","nox-v2-effort-04.wav"]},forearm:{slap:["nox-v2-hit-short-07.wav","nox-v2-hit-short-08.wav","nox-v2-hit-short-09.wav","nox-v2-hit-short-05.wav","nox-v1-breath-shocked-05.wav","nox-v1-breath-gasp-04.wav","nox-v1-breath-gasp-05.wav","cici-3-jump-2.wav","nox-v2-effort-06.wav","nox-v1-pain-02.wav"],pinch:["nox-v2-effort-10.wav","cici-3-jump-1.wav","cici-3-attack-3.wav","nox-v2-effort-03.wav","nox-v2-effort-01.wav","nox-v2-effort-05.wav","nox-v1-pain-03.wav","nox-v1-pain-08.wav","nox-v1-breath-shocked-08.wav","nox-v1-breath-gasp-02.wav"],press:["nox-v1-breath-strong-sequence-01-take4.wav","nox-v1-breath-moderate-sequence-01-take4.wav","nox-v1-breath-moderate-sequence-02-take1.wav","vocalsound-f0437-0-sigh.wav","vocalsound-f1154-0-sigh.wav","vocalsound-f0830-0-sigh.wav","vocalsound-f0311-0-sigh.wav","vocalsound-f0463-0-sigh.wav","vocalsound-f0405-0-sigh.wav","nox-v2-effort-02.wav"]},hand:{slap:["nox-v1-hit-short-02.wav","nox-v1-hit-short-19.wav","nox-v1-hit-short-22.wav","nox-v1-breath-gasp-07.wav","nox-v1-breath-shocked-06.wav","nox-v1-breath-gasp-03.wav","nox-v1-breath-shocked-07.wav","nox-v1-breath-gasp-08.wav","nox-v1-breath-shocked-01.wav","montreal-60-pain.wav"],pinch:["nox-v2-effort-07.wav","cici-3-jump-3.wav","nox-v2-effort-09.wav","nox-v2-effort-11.wav","montreal-58-pain.wav","nox-v2-pain-03.wav","nox-v2-pain-02.wav","nox-v1-breath-shocked-09.wav","nox-v1-breath-gasp-06.wav","nox-v1-breath-shocked-10.wav"],press:["nox-v1-breath-frozen-sequence-01-take4.wav","nox-v1-breath-moderate-sequence-08-take5.wav","nox-v1-breath-moderate-sequence-05-take4.wav","vocalsound-f0294-0-sigh.wav","vocalsound-f1189-0-sigh.wav","vocalsound-f0622-0-sigh.wav","vocalsound-f0229-0-sigh.wav","vocalsound-f0581-3-sigh.wav","vocalsound-f0569-0-sigh.wav","vocalsound-f1265-0-sigh.wav"]},thigh:{slap:["nox-v1-hit-short-16.wav","nox-v1-hit-short-05.wav","nox-v1-hit-03.wav","nox-v1-hit-short-15.wav","nox-v1-hit-short-18.wav","nox-v1-breath-gasp-01.wav","montreal-53-surprise.wav","cici-3-attack-2.wav","nox-v2-effort-12.wav","nox-v2-effort-08.wav"],pinch:["cici-3-attack-1.wav","nox-v1-effort-25.wav","nox-v1-effort-26.wav","nox-v1-effort-34.wav","nox-v1-effort-33.wav","nox-v2-pain-04.wav","montreal-46-surprise.wav","vocalsound-f0607-3-sigh.wav","vocalsound-f1141-0-sigh.wav","vocalsound-f0631-0-sigh.wav"],press:["nox-v1-breath-frozen-sequence-02-take4.wav","nox-v1-breath-moderate-sequence-08-take2.wav","nox-v1-breath-moderate-sequence-05-take5.wav","nox-v1-breath-single-09.wav","vocalsound-f0978-0-sigh.wav","vocalsound-f0593-0-sigh.wav","vocalsound-f0585-0-sigh.wav","vocalsound-f1288-1-sigh.wav","vocalsound-f0499-0-sigh.wav","nox-v1-effort-09.wav"]},lowerLeg:{slap:["nox-v1-hit-short-20.wav","nox-v1-hit-short-17.wav","nox-v1-hit-short-10.wav","nox-v1-hit-short-04.wav","nox-v1-hit-short-21.wav","montreal-60-surprise.wav","montreal-58-surprise.wav","montreal-45-surprise.wav","nox-v1-effort-29.wav","nox-v1-effort-15.wav"],pinch:["cici-2-attack-3.wav","nox-v1-effort-22.wav","nox-v1-effort-28.wav","cici-2-jump-2.wav","nox-v1-effort-35.wav","nox-v1-effort-21.wav","nox-v2-pain-05.wav","nox-v2-pain-01.wav","nox-v2-breath-gasp-01.wav","vocalsound-f1137-0-sigh.wav"],press:["nox-v1-breath-moderate-sequence-09-take5.wav","nox-v1-breath-single-10.wav","nox-v1-breath-moderate-sequence-09-take2.wav","vocalsound-f1061-0-sigh.wav","vocalsound-f0109-0-sigh.wav","vocalsound-f0511-0-sigh.wav","vocalsound-f0739-0-sigh.wav","vocalsound-f0816-0-sigh.wav","vocalsound-f0149-0-sigh.wav","nox-v1-effort-03.wav"]},foot:{slap:["nox-v1-hit-02.wav","nox-v1-hit-short-01.wav","nox-v1-hit-short-13.wav","nox-v1-hit-short-03.wav","nox-v2-breath-gasp-04.wav","nox-v2-breath-gasp-03.wav","nox-v2-breath-gasp-02.wav","nox-v1-breath-shocked-02.wav","nox-v1-breath-shocked-04.wav","nox-v1-pain-07.wav"],pinch:["cici-2-jump-1.wav","nox-v1-effort-10.wav","nox-v1-effort-08.wav","cici-2-attack-2.wav","nox-v1-pain-01.wav","nox-v1-pain-05.wav","nox-v1-pain-04.wav","nox-v1-breath-shocked-03.wav","nox-v1-breath-gasp-09.wav","nox-v1-breath-shocked-05.wav"],press:["nox-v1-breath-moderate-sequence-04-take2.wav","nox-v1-breath-single-05.wav","nox-v1-breath-single-11.wav","vocalsound-f0122-0-sigh.wav","vocalsound-f0302-0-sigh.wav","vocalsound-f0147-0-sigh.wav","vocalsound-f1204-0-sigh.wav","vocalsound-f1042-0-sigh.wav","vocalsound-f0236-0-sigh.wav","vocalsound-f1244-0-sigh.wav"]}},ciciMature:{face:{slap:["nox-v2-hit-03.wav","nox-v2-hit-short-06.wav","nox-v2-hit-short-09.wav","nox-v2-hit-short-05.wav","nox-v2-breath-gasp-02.wav","nox-v2-breath-gasp-04.wav","nox-v2-breath-gasp-03.wav","nox-v2-breath-gasp-01.wav","montreal-46-surprise.wav","nox-v2-pain-02.wav"],pinch:["cici-3-attack-1.wav","nox-v2-effort-10.wav","nox-v2-effort-07.wav","nox-v2-pain-01.wav","nox-v2-pain-05.wav","nox-v2-pain-03.wav","nox-v2-pain-04.wav","montreal-60-surprise.wav","montreal-45-surprise.wav","montreal-53-surprise.wav"],press:["nox-v1-breath-strong-sequence-01-take3.wav","nox-v1-breath-strong-sequence-01-take1.wav","nox-v1-breath-single-05.wav","nox-v2-reflexion-mouth-open-03.wav","nox-v2-reflexion-mouth-open-02.wav","nox-v2-reflexion-mouth-close-03.wav","nox-v2-reflexion-mouth-close-02.wav","nox-v2-reflexion-mouth-close-07.wav","nox-v2-reflexion-mouth-close-08.wav","nox-v2-reflexion-mouth-open-01.wav"]},scalp:{slap:["nox-v2-hit-short-07.wav","nox-v2-hit-short-01.wav","nox-v2-hit-02.wav","montreal-58-surprise.wav","nox-v1-breath-gasp-07.wav","nox-v1-breath-shocked-04.wav","nox-v1-breath-gasp-05.wav","nox-v1-breath-shocked-01.wav","nox-v1-breath-shocked-07.wav","nox-v1-breath-gasp-01.wav"],pinch:["nox-v2-effort-01.wav","cici-3-attack-3.wav","cici-3-jump-3.wav","cici-3-jump-2.wav","montreal-60-pain.wav","montreal-58-pain.wav","nox-v1-breath-shocked-02.wav","nox-v1-breath-gasp-02.wav","nox-v1-breath-shocked-06.wav","nox-v1-breath-shocked-03.wav"],press:["nox-v1-breath-single-04.wav","nox-v1-breath-moderate-sequence-03-take2.wav","nox-v1-breath-moderate-sequence-09-take4.wav","nox-v2-reflexion-mouth-close-06.wav","nox-v2-reflexion-mouth-open-04.wav","nox-v2-reflexion-mouth-open-05.wav","nox-v2-reflexion-mouth-close-05.wav","nox-v2-reflexion-mouth-close-01.wav","nox-v2-reflexion-mouth-open-06.wav","nox-v2-reflexion-mouth-close-09.wav"]},neck:{slap:["nox-v2-hit-short-08.wav","nox-v2-hit-short-03.wav","nox-v2-hit-short-02.wav","nox-v2-hit-01.wav","nox-v1-breath-shocked-09.wav","nox-v1-breath-gasp-04.wav","nox-v1-breath-gasp-03.wav","nox-v1-breath-gasp-08.wav","nox-v1-breath-shocked-10.wav","nox-v1-pain-06.wav"],pinch:["nox-v2-effort-05.wav","nox-v2-effort-04.wav","nox-v2-effort-12.wav","nox-v2-effort-03.wav","nox-v1-pain-08.wav","nox-v1-pain-01.wav","nox-v1-pain-04.wav","nox-v1-breath-shocked-05.wav","nox-v1-breath-gasp-06.wav","nox-v1-breath-shocked-08.wav"],press:["nox-v1-breath-frozen-sequence-02-take2.wav","nox-v1-breath-moderate-sequence-06-take3.wav","nox-v1-breath-moderate-sequence-08-take3.wav","nox-v2-reflexion-mouth-close-04.wav","nox-v1-nod-05.wav","nox-v1-reflexion-mouth-close-06.wav","nox-v1-sigh-06.wav","nox-v1-nod-06.wav","nox-v2-effort-06.wav","nox-v2-effort-11.wav"]},chest:{slap:["nox-v2-hit-04.wav","nox-v2-hit-short-10.wav","nox-v2-hit-short-04.wav","skyrae-02.wav","nox-v1-breath-gasp-09.wav","nox-v2-breath-gasp-02.wav","nox-v2-breath-gasp-04.wav","nox-v2-breath-gasp-03.wav","nox-v2-effort-02.wav","nox-v2-effort-09.wav"],pinch:["cici-3-jump-1.wav","nox-v2-effort-08.wav","cici-3-attack-2.wav","gruntwork-25.wav","nox-v1-pain-03.wav","nox-v1-pain-07.wav","nox-v2-breath-gasp-01.wav","montreal-46-surprise.wav","nox-v1-reflexion-mouth-close-01.wav","nox-v1-sigh-08.wav"],press:["nox-v1-breath-moderate-sequence-07-take3.wav","nox-v1-breath-moderate-sequence-07-take4.wav","nox-v1-breath-frozen-sequence-02-take5.wav","nox-v1-breath-moderate-sequence-06-take5.wav","nox-v1-sigh-13.wav","nox-v1-nod-02.wav","nox-v1-sigh-05.wav","nox-v1-reflexion-mouth-close-07.wav","gruntwork-08.wav","gruntwork-09.wav"]},abdomen:{slap:["skyrae-06.wav","skyrae-05.wav","skyrae-01.wav","montreal-60-surprise.wav","montreal-45-surprise.wav","montreal-53-surprise.wav","gruntwork-04.wav","gruntwork-15.wav","gruntwork-35.wav","gruntwork-30.wav"],pinch:["gruntwork-12.wav","gruntwork-10.wav","gruntwork-28.wav","gruntwork-13.wav","gruntwork-02.wav","gruntwork-05.wav","nox-v1-pain-02.wav","montreal-58-surprise.wav","nox-v1-reflexion-mouth-close-14.wav","nox-v1-sigh-01.wav"],press:["nox-v1-breath-strong-sequence-02-take4.wav","nox-v1-breath-single-12.wav","nox-v1-breath-moderate-sequence-08-take4.wav","nox-v1-sigh-02.wav","nox-v1-reflexion-mouth-close-03.wav","nox-v1-nod-07.wav","nox-v1-reflexion-mouth-close-09.wav","gruntwork-21.wav","gruntwork-01.wav","gruntwork-26.wav"]},back:{slap:["skyrae-04.wav","skyrae-03.wav","nox-v1-hit-short-04.wav","nox-v1-hit-short-12.wav","nox-v1-hit-short-07.wav","nox-v1-breath-gasp-07.wav","nox-v1-breath-shocked-04.wav","nox-v1-breath-gasp-05.wav","gruntwork-34.wav","gruntwork-24.wav"],pinch:["gruntwork-23.wav","gruntwork-32.wav","gruntwork-17.wav","gruntwork-07.wav","gruntwork-33.wav","gruntwork-31.wav","nox-v1-pain-05.wav","nox-v1-breath-shocked-01.wav","nox-v1-breath-shocked-07.wav","nox-v1-nod-01.wav"],press:["nox-v1-breath-frozen-sequence-01-take1.wav","nox-v1-breath-strong-sequence-02-take1.wav","nox-v1-breath-nose-fast-sequence-02-take2.wav","nox-v1-reflexion-mouth-close-08.wav","nox-v1-reflexion-mouth-close-10.wav","nox-v1-sigh-15.wav","nox-v1-reflexion-mouth-close-15.wav","nox-v1-sigh-03.wav","nox-v1-reflexion-mouth-close-04.wav","gruntwork-27.wav"]},hip:{slap:["nox-v1-hit-short-14.wav","nox-v1-hit-short-17.wav","nox-v1-hit-short-11.wav","nox-v1-hit-short-05.wav","nox-v1-breath-gasp-01.wav","nox-v1-breath-shocked-02.wav","nox-v1-breath-gasp-02.wav","gruntwork-03.wav","gruntwork-29.wav","gruntwork-16.wav"],pinch:["gruntwork-14.wav","gruntwork-36.wav","gruntwork-06.wav","gruntwork-11.wav","cici-2-attack-1.wav","nox-v2-pain-02.wav","nox-v1-breath-shocked-06.wav","nox-v1-reflexion-mouth-close-05.wav","nox-v1-reflexion-mouth-open-01.wav","nox-v1-sigh-07.wav"],press:["nox-v1-breath-strong-sequence-01-take4.wav","nox-v1-breath-moderate-sequence-04-take3.wav","nox-v1-breath-moderate-sequence-07-take2.wav","nox-v1-breath-moderate-sequence-01-take4.wav","nox-v1-nod-03.wav","nox-v1-reflexion-mouth-open-02.wav","nox-v1-nod-04.wav","nox-v1-reflexion-mouth-close-02.wav","nox-v1-reflexion-mouth-close-12.wav","nox-v1-effort-26.wav"]},glutes:{slap:["cici-3-1.wav","cici-3-2.wav","nox-v1-hit-short-10.wav","nox-v1-hit-short-09.wav","nox-v1-hit-01.wav","nox-v1-hit-short-01.wav","nox-v1-breath-shocked-03.wav","nox-v1-breath-shocked-09.wav","nox-v1-breath-gasp-04.wav","nox-v1-effort-27.wav"],pinch:["nox-v1-effort-01.wav","nox-v1-effort-12.wav","nox-v1-effort-23.wav","nox-v1-effort-31.wav","nox-v1-effort-04.wav","nox-v1-breath-gasp-03.wav","nox-v1-breath-gasp-08.wav","nox-v1-reflexion-mouth-close-13.wav","nox-v1-reflexion-mouth-close-11.wav","nox-v1-reflexion-mouth-open-05.wav"],press:["nox-v1-breath-moderate-sequence-05-take5.wav","nox-v1-breath-single-08.wav","nox-v1-breath-moderate-sequence-01-take2.wav","nox-v1-sigh-04.wav","nox-v1-sigh-12.wav","nox-v1-sigh-14.wav","nox-v1-reflexion-mouth-open-04.wav","nox-v1-reflexion-mouth-open-03.wav","vocalsound-f1074-0-sigh.wav","vocalsound-f1288-0-sigh.wav"]},shoulder:{slap:["nox-v1-hit-short-22.wav","nox-v1-hit-short-13.wav","nox-v1-hit-02.wav","nox-v1-hit-03.wav","nox-v1-hit-short-06.wav","nox-v1-breath-shocked-10.wav","nox-v1-breath-shocked-05.wav","nox-v1-breath-gasp-06.wav","nox-v1-breath-shocked-08.wav","nox-v1-effort-10.wav"],pinch:["nox-v1-effort-34.wav","nox-v1-effort-07.wav","nox-v1-effort-20.wav","nox-v1-effort-30.wav","nox-v1-effort-17.wav","nox-v2-pain-01.wav","nox-v2-pain-05.wav","nox-v1-breath-gasp-09.wav","nox-v2-breath-gasp-02.wav","vocalsound-f0974-0-sigh.wav"],press:["nox-v1-breath-frozen-sequence-02-take4.wav","nox-v1-breath-moderate-sequence-01-take1.wav","nox-v1-breath-strong-sequence-02-take5.wav","vocalsound-f0890-0-sigh.wav","vocalsound-f0296-0-sigh.wav","vocalsound-f0254-0-sigh.wav","vocalsound-f0236-0-sigh.wav","vocalsound-f0052-0-sigh.wav","vocalsound-f0916-0-sigh.wav","nox-v1-effort-16.wav"]},upperArm:{slap:["cici-3-3.wav","nox-v1-hit-short-21.wav","nox-v1-hit-short-18.wav","nox-v1-hit-short-16.wav","nox-v1-hit-short-19.wav","nox-v1-hit-short-03.wav","nox-v2-breath-gasp-04.wav","nox-v2-breath-gasp-03.wav","nox-v1-effort-35.wav","nox-v1-effort-25.wav"],pinch:["nox-v1-effort-21.wav","nox-v1-effort-22.wav","nox-v1-effort-19.wav","cici-2-attack-2.wav","nox-v1-effort-08.wav","nox-v1-effort-02.wav","nox-v2-pain-03.wav","nox-v2-pain-04.wav","nox-v2-breath-gasp-01.wav","vocalsound-f0978-0-sigh.wav"],press:["nox-v1-breath-moderate-sequence-02-take4.wav","nox-v1-breath-frozen-sequence-02-take1.wav","nox-v1-breath-frozen-sequence-01-take3.wav","vocalsound-f1264-0-sigh.wav","vocalsound-f0378-0-sigh.wav","vocalsound-f0067-0-sigh.wav","vocalsound-f0517-0-sigh.wav","vocalsound-f0480-0-sigh.wav","vocalsound-f0373-0-sigh.wav","cici-2-attack-3.wav"]},forearm:{slap:["nox-v1-hit-short-02.wav","nox-v1-hit-short-15.wav","nox-v1-hit-short-08.wav","nox-v1-hit-short-20.wav","montreal-46-surprise.wav","montreal-60-surprise.wav","montreal-45-surprise.wav","nox-v1-effort-11.wav","nox-v1-effort-29.wav","montreal-60-pain.wav"],pinch:["nox-v1-effort-18.wav","nox-v1-effort-14.wav","cici-2-jump-3.wav","nox-v1-effort-33.wav","nox-v1-effort-06.wav","nox-v1-effort-13.wav","montreal-58-pain.wav","nox-v1-pain-06.wav","montreal-53-surprise.wav","montreal-58-surprise.wav"],press:["nox-v1-breath-moderate-sequence-08-take5.wav","nox-v1-breath-moderate-sequence-01-take5.wav","nox-v1-breath-moderate-sequence-02-take3.wav","vocalsound-f1217-0-sigh.wav","vocalsound-f0468-0-sigh.wav","vocalsound-f0964-0-sigh.wav","vocalsound-f1068-0-sigh.wav","vocalsound-f0889-0-sigh.wav","vocalsound-f1149-0-sigh.wav","nox-v1-effort-09.wav"]},hand:{slap:["nox-v2-hit-03.wav","nox-v2-hit-short-06.wav","nox-v2-hit-short-09.wav","nox-v1-breath-gasp-07.wav","nox-v1-breath-shocked-04.wav","nox-v1-breath-gasp-05.wav","nox-v1-breath-shocked-01.wav","nox-v1-breath-shocked-07.wav","nox-v1-breath-gasp-01.wav","nox-v1-pain-08.wav"],pinch:["nox-v1-effort-32.wav","cici-2-jump-1.wav","cici-2-jump-2.wav","nox-v1-effort-05.wav","nox-v1-pain-01.wav","nox-v1-pain-04.wav","nox-v1-pain-03.wav","nox-v1-breath-shocked-02.wav","nox-v1-breath-gasp-02.wav","nox-v1-breath-shocked-06.wav"],press:["nox-v1-breath-moderate-sequence-05-take4.wav","nox-v1-breath-moderate-sequence-02-take1.wav","nox-v1-breath-single-09.wav","vocalsound-f0669-0-sigh.wav","vocalsound-f1276-0-sigh.wav","vocalsound-f1073-1-sigh.wav","vocalsound-f0710-0-sigh.wav","vocalsound-f0511-0-sigh.wav","vocalsound-f0310-0-sigh.wav","vocalsound-f0182-0-sigh.wav"]},thigh:{slap:["nox-v2-hit-short-05.wav","nox-v2-hit-short-07.wav","nox-v2-hit-short-01.wav","nox-v2-hit-02.wav","nox-v2-hit-short-08.wav","nox-v1-breath-shocked-03.wav","nox-v1-breath-shocked-09.wav","nox-v1-effort-15.wav","nox-v1-effort-24.wav","nox-v1-effort-28.wav"],pinch:["nox-v1-effort-03.wav","cici-3-attack-1.wav","nox-v2-effort-10.wav","nox-v2-effort-07.wav","nox-v2-effort-01.wav","nox-v1-pain-07.wav","nox-v1-breath-gasp-04.wav","vocalsound-f0858-0-sigh.wav","vocalsound-f0458-0-sigh.wav","vocalsound-f1055-0-sigh.wav"],press:["nox-v1-breath-strong-sequence-02-take3.wav","nox-v1-breath-moderate-sequence-08-take1.wav","nox-v1-breath-frozen-sequence-01-take2.wav","nox-v1-breath-single-11.wav","vocalsound-f1073-0-sigh.wav","vocalsound-f0241-0-sigh.wav","vocalsound-f1009-0-sigh.wav","vocalsound-f0590-0-sigh.wav","vocalsound-f0369-0-sigh.wav","cici-3-attack-3.wav"]},lowerLeg:{slap:["nox-v2-hit-short-03.wav","nox-v2-hit-short-02.wav","nox-v2-hit-01.wav","nox-v2-hit-04.wav","nox-v2-hit-short-10.wav","nox-v1-breath-gasp-03.wav","nox-v1-breath-gasp-08.wav","nox-v1-breath-shocked-10.wav","cici-3-jump-3.wav","cici-3-jump-2.wav"],pinch:["nox-v2-effort-05.wav","nox-v2-effort-04.wav","nox-v2-effort-12.wav","nox-v2-effort-03.wav","nox-v2-effort-06.wav","nox-v2-effort-11.wav","nox-v1-pain-02.wav","nox-v1-pain-05.wav","nox-v1-breath-shocked-05.wav","vocalsound-f0336-0-sigh.wav"],press:["nox-v1-breath-moderate-sequence-02-take5.wav","nox-v1-breath-strong-sequence-01-take5.wav","nox-v1-breath-moderate-sequence-09-take5.wav","vocalsound-f0229-0-sigh.wav","vocalsound-f0368-0-sigh.wav","vocalsound-f1176-0-sigh.wav","vocalsound-f0676-0-sigh.wav","vocalsound-f0465-0-sigh.wav","vocalsound-f0629-0-sigh.wav","nox-v2-effort-02.wav"]},foot:{slap:["nox-v2-hit-short-04.wav","skyrae-02.wav","skyrae-06.wav","skyrae-05.wav","nox-v1-breath-gasp-06.wav","nox-v1-breath-shocked-08.wav","nox-v1-breath-gasp-09.wav","nox-v2-breath-gasp-02.wav","nox-v2-breath-gasp-04.wav","nox-v2-pain-02.wav"],pinch:["nox-v2-effort-09.wav","cici-3-jump-1.wav","nox-v2-effort-08.wav","cici-3-attack-2.wav","nox-v2-pain-01.wav","nox-v2-pain-05.wav","nox-v2-pain-03.wav","nox-v2-breath-gasp-03.wav","nox-v2-breath-gasp-01.wav","montreal-46-surprise.wav"],press:["nox-v1-breath-frozen-sequence-01-take5.wav","nox-v1-breath-moderate-sequence-06-take1.wav","nox-v1-breath-single-13.wav","vocalsound-f0311-0-sigh.wav","vocalsound-f0927-0-sigh.wav","vocalsound-f0512-0-sigh.wav","vocalsound-f0066-0-sigh.wav","vocalsound-f0736-0-sigh.wav","vocalsound-f0930-0-sigh.wav","vocalsound-f0990-0-sigh.wav"]}}};var Eu={aura:{name:"AuraVoice",files:Array.from({length:7},(i,e)=>"aura-"+e+".wav")},ciciMedium:{name:"Cicifyre \xB7 medium",files:[1,2,3].map(i=>"cici-2-"+i+".wav")},ciciMature:{name:"Cicifyre \xB7 mature",files:[1,2,3].map(i=>"cici-3-"+i+".wav")}};function K1(i,e,t){return Mp[i]?.[e]?.[t]??[]}var mc=class{constructor(){this.bank="aura",this.buffers=new Map,this.playing=[],this.decks=new Map,this.recent=new Map,this.sequence=0,this.request=0}select(e){!Eu[e]||e===this.bank||(this.pause(),this.bank=e)}async load(e){let t=this.buffers.get(e);this.buffers.delete(e);let n=t??fetch("voice/recorded/"+e).then(s=>{if(!s.ok)throw new Error("Voice recording unavailable");return s.arrayBuffer()}).then(s=>this.context.decodeAudioData(s));return this.buffers.set(e,n),this.buffers.size>32&&this.buffers.delete(this.buffers.keys().next().value),t||n.catch(()=>{this.buffers.get(e)===n&&this.buffers.delete(e)}),n}async play(e){let{mode:t,region:n,intensity:s}=e,r=K1(this.bank,n,t);if(!globalThis.AudioContext||!r.length)return;let o=[this.bank,n,t].join("/"),a=this.decks.get(o);a?.length||this.decks.set(o,a=r.slice());let c=Math.min(...a.map(g=>this.recent.get(g)??0)),l=a.filter(g=>(this.recent.get(g)??0)===c),h=l[Math.floor(Math.random()*l.length)];a.splice(a.indexOf(h),1),this.recent.set(h,++this.sequence),this.context??=new AudioContext;let f=this.context,u=this.request,d=this.bank;try{let[,g]=await Promise.all([f.resume(),this.load(h)]);if(this.request!==u||this.bank!==d||f.state!=="running")return;let y=f.createBufferSource(),m=f.createGain();y.buffer=g;let p=.32+.32*Math.min(1,s);m.gain.value=p*{press:.48,pinch:.78,slap:1}[t],y.connect(m).connect(f.destination);let b={source:y,gain:m};y.onended=()=>{y.disconnect(),m.disconnect();let x=this.playing.indexOf(b);x>=0&&this.playing.splice(x,1)};let M=this.playing.filter(x=>!x.fading);if(M.length>=2){let x=M[0];x.fading=!0;let T=f.currentTime;x.gain.gain.setTargetAtTime(0,T,.025),x.source.stop(T+.1)}this.playing.push(b),y.start()}catch(g){this.request===u&&console.warn("Could not play touch recording",g)}}pause(){this.request++;for(let{source:e}of this.playing.splice(0))e.stop()}dispose(){this.pause(),this.buffers.clear(),this.context?.close().catch(()=>{})}};var Ho=new F;function Xn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ho.copy(e),Ho[n]=0,Ho.normalize();let l=.5*o/(o+a),h=1-Ho.angleTo(i)/c;return Math.sign(Ho[t])===1?h*l:a/(o+a)+l+l*(1-h)}var gc=class i extends vi{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new F,l=new F,h=new F(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,g=f.length/6,y=new F,m=.5/o;for(let p=0,b=0;p<f.length;p+=3,b+=2)switch(c.fromArray(f,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[p+0]=h.x*Math.sign(c.x)+l.x*r,f[p+1]=h.y*Math.sign(c.y)+l.y*r,f[p+2]=h.z*Math.sign(c.z)+l.z*r,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/g)){case 0:y.set(1,0,0),d[b+0]=Xn(y,l,"z","y",r,n),d[b+1]=1-Xn(y,l,"y","z",r,t);break;case 1:y.set(-1,0,0),d[b+0]=1-Xn(y,l,"z","y",r,n),d[b+1]=1-Xn(y,l,"y","z",r,t);break;case 2:y.set(0,1,0),d[b+0]=1-Xn(y,l,"x","z",r,e),d[b+1]=Xn(y,l,"z","x",r,n);break;case 3:y.set(0,-1,0),d[b+0]=1-Xn(y,l,"x","z",r,e),d[b+1]=1-Xn(y,l,"z","x",r,n);break;case 4:y.set(0,0,1),d[b+0]=1-Xn(y,l,"x","y",r,e),d[b+1]=1-Xn(y,l,"y","x",r,t);break;case 5:y.set(0,0,-1),d[b+0]=Xn(y,l,"x","y",r,e),d[b+1]=1-Xn(y,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Sp(i){let e=[{bone:"Head",match:/Head|Neck/},{bone:"Spine2",match:/Spine1|Spine2/},{bone:"Hips",match:/Hips|Spine$/}];for(let o of e)o.box=new Nt;let{position:t,skinIndex:n,skinWeight:s}=i.bodySurface.mesh.geometry.attributes,r=new F;for(let o=0;o<t.count;o++){let a=0;for(let l=1;l<4;l++)s.getComponent(o,l)>s.getComponent(o,a)&&(a=l);let c=i.bones[n.getComponent(o,a)].name.split(":").pop();e.find(l=>l.match.test(c))?.box.expandByPoint(r.fromBufferAttribute(t,o))}return e.filter(o=>!o.box.isEmpty()).map(o=>{let a=i.bones.find(f=>f.name.endsWith(":"+o.bone));a.updateWorldMatrix(!0,!1);let c=o.box.getSize(new F).multiplyScalar(.49);c.set(1/c.x,1/c.y,1/c.z);let l=o.box.getCenter(new F),h=new qe().makeScale(...c.toArray()).multiply(new qe().makeTranslation(-l.x,-l.y,-l.z)).multiply(a.matrixWorld);return{bone:a,bindToSphere:h}})}function Cu(i,e,t){let n=i.clone().applyMatrix4(t),s=e.clone().applyMatrix4(t).sub(n),r=Math.max(0,Math.min(1,-n.dot(s)/Math.max(1e-10,s.lengthSq())));return Math.max(0,1-n.addScaledVector(s,r).length())}function Q1(i,e,t,n,s){let r=e.clone().sub(i),o=n.clone().sub(t),a=i.clone().sub(t),c=r.lengthSq(),l=o.lengthSq(),h=r.dot(o),f=r.dot(a),u=o.dot(a),d=p=>Math.max(0,Math.min(1,p)),g=c*l-h*h,y=g>1e-10?d((h*u-l*f)/g):0,m=d((h*y+u)/Math.max(1e-10,l));return y=d((h*m-f)/Math.max(1e-10,c)),Math.max(0,1-a.addScaledVector(r,y).addScaledVector(o,-m).length()/s)}function Ap(i){let e=[i.upper,i.lower,i.end,i.end.children.find(n=>/Middle1|ToeBase/.test(n.name))].filter(Boolean).map(n=>n.getWorldPosition(new F));return(i.arm?[.13,.1,.09]:[.19,.12,.1]).slice(0,e.length-1).map((n,s)=>[e[s],e[s+1],n*i.lengths[0]])}function xs(i,e,t=[]){let n=e.flatMap(Ap),s=new F;return i.map(r=>{let o=0;for(let[a,c,l]of n){let h=Math.max(1,Math.ceil(a.distanceTo(c)/l));for(let f=0;f<=h;f++)s.lerpVectors(a,c,f/h),o=Math.max(o,l-r.distanceToPoint(s))}for(let a of t)o=Math.max(o,.008-r.distanceToPoint(a));return o})}function vc(i,e){return i.every((t,n)=>t<=Math.max(.004,e[n]+.001))}function Wo(i,e,t){let n=e();for(let s=1;s<=t;s++)if(i(s/t),!vc(e(),n)){i((s-1)/t);break}}function Tp(i,e,t,n){let s=i.obstacles.map(({bone:p,bindToSphere:b})=>(p.updateWorldMatrix(!0,!1),b.clone().multiply(p.matrixWorld.clone().invert()))),r=new F,o=new F,a=new F,c=new F,l=(i.peers??[]).flatMap(Ap),h=p=>{n(i,p),i.upper.getWorldPosition(r),i.lower.getWorldPosition(o),i.end.getWorldPosition(a);let b=i.end.children.find(w=>/Middle1|ToeBase/.test(w.name));b?b.getWorldPosition(c):c.copy(a);let M=[[r,o],[o,a],[a,c]],x=i.arm?[.13,.1,.09]:[.19,.12,.1],T=Math.max(0,-Math.min(o.y,a.y,c.y)/i.lengths[0]);for(let w=0;w<M.length;w++)for(let[C,v,S]of l)T=Math.max(T,Q1(...M[w],C,v,S+x[w]*i.lengths[0]));r.lerp(o,i.arm?.3:.48);for(let w of s)T=Math.max(T,Cu(r,o,w),Cu(o,a,w),Cu(a,c,w));return T},f=.012,u=h(e),d=e,g=i.chairSupports,y=g&&xs(g,[i]),m=Math.max(1,Math.ceil(Math.max(...t.map((p,b)=>Math.abs(p-e[b])))/5));for(let p=1;p<=m;p++){let b=e.map((x,T)=>x+(t[T]-x)*p/m),M=h(b);if(M>Math.max(f,u+1e-5)||g&&!vc(xs(g,[i]),y)){n(i,d);break}d=b,u=M}}var xc=new F(0,-1,0),Ep=new F(1,0,0),eb=new F(0,0,1),qo=Math.PI/180,ys=i=>i.getWorldQuaternion(new ct),Mi=i=>i.getWorldPosition(new F),Xo=(i,e)=>new ct().setFromAxisAngle(i,e*qo);function Cp(i,e,t,n,s){let r=!!n,o=r?n.parent:i.parent,a=ys(o),c=(l,h)=>new ct().setFromUnitVectors(Mi(h).sub(Mi(l)).normalize(),xc).multiply(ys(l));return{upper:i,lower:e,end:t,shoulder:n,base:o,reference:a,arm:r,side:s,upperNeutral:c(i,e),lowerNeutral:c(e,t),footRest:r?null:ys(t),shoulderRest:n?.quaternion.clone(),lengths:[Mi(i).distanceTo(Mi(e)),Mi(e).distanceTo(Mi(t))],angles:r?[0,16,0,12]:[0,0,0,1]}}function Rp(i,[e,t,n]){let s=new F(-e,0,i.side*t),r=s.length();return Xo(s.normalize(),r).multiply(Xo(xc,i.side*n))}function Ru(i,e){let[t,n,s,r]=e;r=ge.clamp(r,0,i.arm?150:141.9);let o=90+40*ge.smoothstep(r,0,90),a=i.arm?t<0?42:172:t<0?18:o,c=i.arm?n<0?30:168:n<0?20:45,l=Math.max(1,Math.hypot(t/a,n/c));return[t/l,n/l,ge.clamp(s,-45,45),r]}function Yn(i,e){i.angles=Ru(i,e);let t=ys(i.base).multiply(i.reference.clone().invert()),n=Rp(i,i.angles);if(i.shoulder){let o=Math.min(18,Math.max(0,Math.hypot(...i.angles.slice(0,2))-30)*.14),a=i.reference.clone().invert().multiply(Xo(eb,i.side*o)).multiply(i.reference);i.shoulder.quaternion.copy(a.multiply(i.shoulderRest))}let s=t.multiply(n);i.upper.quaternion.copy(ys(i.upper.parent).invert().multiply(s).multiply(i.upperNeutral));let r=Xo(Ep,(i.arm?-1:1)*i.angles[3]);i.lower.quaternion.copy(i.upperNeutral.clone().invert().multiply(r).multiply(i.lowerNeutral))}function Pp(i,e,t=!1){if(i.seated){let f=i.angles.slice(),u=f.slice(),d=ys(i.upper).multiply(i.upperNeutral.clone().invert());if(t){let p=e.clone().sub(Mi(i.upper));u[0]=ge.clamp(Math.atan2(p.z,-p.y)/qo,87,107),u[1]=ge.clamp(i.side*Math.asin(ge.clamp(p.normalize().x,-1,1))/qo,2,15)}else{let p=e.clone().sub(Mi(i.lower)).applyQuaternion(d.invert());u[3]=ge.clamp(Math.atan2(-p.z,-p.y)/qo,4,85)}let g=p=>{Yn(i,f.map((b,M)=>ge.lerp(b,u[M],p))),i.end.quaternion.copy(ys(i.lower).invert()).multiply(i.footRest)},y=i.seated.ankleY;Wo(g,()=>[...xs(i.chairSupports,[i]),y-Mi(i.end).y],Math.max(1,Math.ceil(Math.max(...u.map((p,b)=>Math.abs(p-f[b])))/4)));return}let n=ys(i.base).multiply(i.reference.clone().invert()),s=e.clone().sub(Mi(i.upper)).applyQuaternion(n.invert()),[r,o]=i.lengths,a=i.angles.slice();t||(a[3]=Math.acos(ge.clamp((s.lengthSq()-r*r-o*o)/(2*r*o),-1,1))/qo),a=Ru(i,a);let c=xc.clone().multiplyScalar(r);t||c.add(xc.clone().applyQuaternion(Xo(Ep,(i.arm?-1:1)*a[3])).multiplyScalar(o));let l=f=>c.clone().applyQuaternion(Rp(i,f)).distanceToSquared(s),h=l(a);for(let f of[36,24,16,10,6,3,1,.4])for(let u=0;u<(t?2:3);u++){let d=a;for(let g of[-1,1]){let y=d.slice();y[u]+=g*f;let m=Ru(i,y),p=l(m);p<h-1e-10&&(h=p,a=m)}}i.obstacles?Tp(i,i.angles,a,Yn):Yn(i,a)}var Pu=[8,14,25,42],kr=()=>new F,Iu=i=>i.getWorldPosition(kr());function tb(i,e,t){let{position:n,normal:s,skinIndex:r,skinWeight:o}=i.geometry.attributes,a=i.skeleton.bones.map((u,d)=>new je().setFromMatrix4(new qe().multiplyMatrices(u.matrixWorld,i.skeleton.boneInverses[d]).multiply(i.bindMatrix))),c=[],l=new je,h=kr(),f=kr();for(let[u,d]of e){let g=t+.014-d;if(g<=0)continue;l.elements.fill(0);for(let M=0;M<4;M++){let x=o.getComponent(u,M),T=a[r.getComponent(u,M)];for(let w=0;w<9;w++)l.elements[w]+=x*T.elements[w]}if(Math.abs(l.determinant())<1e-5)continue;let y=kr().fromBufferAttribute(n,u);f.fromBufferAttribute(s,u),c.push([u,y.clone(),f.clone()]);let m=.78*(1-Math.exp(-g/.009)),p=.78*(g-.009*(1-Math.exp(-g/.009))),b=l.clone().invert();y.add(h.set(0,p,0).applyMatrix3(b)),f.applyMatrix3(b.transpose()),f.y/=1-m,f.applyMatrix3(l.transpose()).normalize(),n.setXYZ(u,y.x,y.y,y.z),s.setXYZ(u,f.x,f.y,f.z)}return n.needsUpdate=s.needsUpdate=!0,()=>{for(let[u,d,g]of c)n.setXYZ(u,d.x,d.y,d.z),s.setXYZ(u,g.x,g.y,g.z);n.needsUpdate=s.needsUpdate=!0}}var yc=class{constructor(e){this.group=new In,e.add(this.group),this.wood=new qt({color:8413251,roughness:.62}),this.padding=new qt({color:5269862,roughness:.88})}sit(e){if(this.standing)return;let{avatar:t,named:n,limbs:s}=e,r=[s.LeftLeg,s.RightLeg],o=[s.LeftArm,s.RightArm],a=o.filter(W=>W.angles.every((Z,oe)=>Z===W.restAngles[oe]));this.standing={arms:a.map(W=>({arm:W,angles:W.angles.slice()})),hipY:n.Hips.position.y,legs:r.map(W=>({angles:W.angles.slice(),foot:W.end.quaternion.clone()}))};for(let W of a)Yn(W,Pu);for(let W of r)Yn(W,[87,4,0,85]),W.end.quaternion.copy(W.end.parent.getWorldQuaternion(new ct).invert()).multiply(W.footRest);t.group.updateMatrixWorld(!0);let c=Iu(n.Hips),l=Iu(n.LeftLeg),h=r[0].lengths[0],f=new Nt,u=new Nt,d=kr(),g=t.bones.map(W=>W.name.split(":").pop()),y=[],m=[],p=new Map,b=new Map(o.map(W=>[W,[]])),M=new Map,x=.018,T=(W,Z)=>Math.floor(W/x)+","+Math.floor(Z/x),w=1/0;for(let W of[t.bodySurface.mesh,...t.group.children.filter(Z=>Z.name==="clothes-shoes01")])for(let Z of new Set(W.geometry.index.array)){if(W.getVertexPosition(Z,d).applyMatrix4(W.matrixWorld),w=Math.min(w,d.y),W!==t.bodySurface.mesh)continue;let oe=W.geometry.attributes,pe=0;for(let Te=1;Te<4;Te++)oe.skinWeight.getComponent(Z,Te)>oe.skinWeight.getComponent(Z,pe)&&(pe=Te);let Ae=g[oe.skinIndex.getComponent(Z,pe)];if(/Spine|Head|Neck/.test(Ae)&&d.z<c.z+.024){let Te=[d.x,d.y,d.z].map(j=>Math.floor(j/.028)).join(",");M.has(Te)||M.set(Te,[Z,kr()])}if(/Hand/.test(Ae)&&b.get(Ae.startsWith("Left")?o[0]:o[1]).push(Z),/UpLeg/.test(Ae)){let Te=T(d.x,d.z);p.set(Te,Math.max(p.get(Te)??-1/0,d.y))}!/Hips|UpLeg|Spine/.test(Ae)||Math.abs(d.x-c.x)>h*.7||(d.z<l.z-.22*h&&d.y>c.y-h*.46&&d.y<c.y+h*.12&&(f.expandByPoint(d),m.push([Z,d.y]),d.z<c.z+.35*h&&y.push(d.y)),d.y>c.y+h*.25&&d.y<c.y+h*.56&&u.expandByPoint(d))}for(let W of this.standing.arms){let{arm:Z}=W;for(let oe=Pu[3];oe<=82&&(Yn(Z,[...Pu.slice(0,3),oe]),Z.upper.updateWorldMatrix(!0,!0),!!b.get(Z).some(Ae=>(t.bodySurface.mesh.getVertexPosition(Ae,d),d.y<(p.get(T(d.x,d.z))??-1/0)+.004)));oe+=2);W.seatedAngles=Z.angles.slice()}n.Hips.position.y-=w,t.group.updateMatrixWorld(!0),y.sort((W,Z)=>W-Z);let C=(y[Math.floor(.08*y.length)]??f.min.y)-w,v=f.min.z-.02,S=l.z-h*.16;this.restoreSkin=tb(t.bodySurface.mesh,m,C+w);let _=f.max.x-f.min.x+.045,E=(S+v)/2,A=.045,P=(W,Z,oe,pe,Ae,Te,j,he)=>{let me=new ft(new gc(W,Z,oe,3,he),j);me.position.set(pe,Ae,Te),me.castShadow=me.receiveShadow=!0,this.group.add(me)};P(_,A,S-v,c.x,C-A/2,E,this.padding,.018),this.seat={left:c.x-_/2,right:c.x+_/2,front:S,back:v,y:C};let I=u.min.z-.024,L=h*.68;P(_*.9,L,.044,c.x,C+h*.57,I,this.padding,.02);for(let W of[-1,1]){let Z=c.x+W*(_*.5-.035);for(let oe of[v+.036,S-.036])P(.032,C-A,.032,Z,(C-A)/2,oe,this.wood,.005);P(.03,h*.63,.03,Z,C+h*.3,I-.021,this.wood,.005)}let D=this.group.children.map(W=>new Nt().setFromObject(W));for(let W of[...o,...r])W.chairSupports=D;for(let W of r)W.seated={ankleY:Iu(W.end).y};let U=[...M.values()],z=U.map(([,W])=>W),G=t.bodySurface.mesh;e.seat={pickMeshes:this.group.children,measureUpperBody:()=>{t.group.updateMatrixWorld(!0);for(let[W,Z]of U)G.getVertexPosition(W,Z).applyMatrix4(G.matrixWorld);return xs(D,o,z)},tissueSupport:(W,Z)=>W==="glutes"||W==="thigh"?.34+.66*Math.min(1,Math.max(0,(Z.y-C)/.085)):1},e.release(),e.poseRevision=(e.poseRevision||0)+1}stand(e){if(!this.standing)return;let{limbs:t,named:n}=e;this.restoreSkin(),this.restoreSkin=null,e.seat=null;for(let s of Object.values(t))s.chairSupports=null;n.Hips.position.y=this.standing.hipY;for(let{arm:s,angles:r,seatedAngles:o}of this.standing.arms)s.angles.every((a,c)=>Math.abs(a-o[c])<1e-6)&&Yn(s,r);[t.LeftLeg,t.RightLeg].forEach((s,r)=>{s.seated=!1,Yn(s,this.standing.legs[r].angles),s.end.quaternion.copy(this.standing.legs[r].foot)}),e.avatar.group.updateMatrixWorld(!0);for(let s of this.group.children)s.geometry.dispose();this.group.clear(),this.seat=null,this.standing=null,e.release(),e.poseRevision=(e.poseRevision||0)+1}dispose(){for(let e of this.group.children)e.geometry.dispose();this.group.removeFromParent(),this.wood.dispose(),this.padding.dispose()}};function Lp(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new wt,l=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(let h in r){let f=Ip(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][u]);let g=Ip(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}}return c}function Ip(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new pt(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/t;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<t;g++){let y=h.getComponent(u,g);a.setComponent(u+f,g,y)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Du={Rosewood:"#995760","Dusty rose":"#bd727b","Peach nude":"#ca907e",Terracotta:"#ac604b",Coral:"#de7769",Ruby:"#b92b48","Classic red":"#c33338",Berry:"#8e385c",Plum:"#722f53",Cocoa:"#845347",Mauve:"#ac7089",Burgundy:"#78253a"},bc={earrings:["Earrings","Pearl studs","Gold hoops","Emerald drops","Jhumkas","Double hoops","Pearl chandeliers","Crystal huggies","Ruby flowers"],nose:["Nose piercing","Gold nose stud","Crystal stud","Nostril hoop","Beaded nath","Double nostril hoop","Floral nose pin","Septum horseshoe"],helix:["Helix piercing","Silver helix hoop","Twin cuffs","Pearl helix stud","Crystal cluster","Beaded helix hoop"],eyebrow:["Eyebrow piercing","Silver curved bar","Ruby curved bar","Gold brow hoop","Crystal brow pair"],lipstick:["Lipstick",...Object.keys(Du)],necklace:["Necklace","Gold pendant","Pearl strand","Silver choker","Ruby collar","Layered gold","Emerald collar","Pearl lariat"],bindi:["Bindi","Kumkum dot","Maroon teardrop","Crystal bindi","Gold halo","Triple kumkum","Pearl crescent"],piercing:["Navel piercing","Silver barbell","Ruby barbell","Gold hoop","Captive bead ring","Twin gem drop","Pearl dangle","Crystal flower"],waistChain:["Belly chain","Fine gold","Silver beads","Double chain","Ruby stations","Pearl festoon","Triple gold"],bracelets:["Bracelets","Gold bangles","Pearl bracelet","Silver cuff","Crystal tennis bracelet","Emerald beads","Mixed bangles","Ruby stations"],anklets:["Anklets","Silver chain","Gold bells","Pearl anklet","Double anklet","Ruby bead chain","Crystal stations"]},nb={gold:[14987614,.91,.24],silver:[14541286,.94,.21],pearl:[16772577,.18,.21],emerald:[1472857,.3,.14],ruby:[10627398,.32,.17],crystal:[15136507,.38,.12],kumkum:[10756904,0,.8],maroon:[7020337,0,.62]},rt=(i=0,e=0,t=0)=>new F(i,e,t),zi=rt(0,1,0),Lu=rt(0,0,1),An={lobes:[13030,5828],forehead:236,navel:4670};function Dp(i,e={}){if(!Object.keys(bc).some(A=>A!=="lipstick"&&e[A]))return;let t=i.bodySurface.mesh,n=t.geometry.attributes,s=t.skeleton,r=new Map,o=new In,a=A=>rt().fromBufferAttribute(n.position,A),c=A=>{let P=s.bones.findIndex(I=>I.name.endsWith(":"+A));return rt().setFromMatrixPosition(s.boneInverses[P].clone().invert())},l=new Fi({side:It}),h=new ft(t.geometry,l),f=i.group.children.filter(A=>A.name.startsWith("clothes-")&&!A.userData.softPass).map(A=>new ft(A.geometry,l)),u=new si;function d(A,P,I){let L=A.attributes.position,D=new Uint16Array(L.count*4),U=new Float32Array(L.count*4),z=rt();for(let G=0;G<L.count;G++){let W=I;if(Array.isArray(I)){z.fromBufferAttribute(L,G);let Z=1/0;for(let oe of I){let pe=z.distanceToSquared(oe.point);pe<Z&&(Z=pe,W=oe.vertex)}}for(let Z=0;Z<4;Z++)D[G*4+Z]=n.skinIndex.getComponent(W,Z),U[G*4+Z]=n.skinWeight.getComponent(W,Z)}typeof I=="number"&&(A.userData.anchor=I),A.setAttribute("skinIndex",new ii(D,4)),A.setAttribute("skinWeight",new Je(U,4)),r.has(P)||r.set(P,[]),r.get(P).push(A)}function g(A,P,I,L,D=[1,1,1]){d(new xi(P,16,12).scale(...D).translate(...A.toArray()),I,L)}function y(A,P,I,L,D,U=0){d(new rs(P,I,8,40).rotateY(U).translate(...A.toArray()),L,D)}function m(A,P,I,L,D=!1){let U=new Dn(A,D);return d(new bo(U,D?96:16,P,8,D),I,L),U}function p(A,P,I,L,D,{beads:U,spacing:z=.009,radius:G=.003,pendant:W,overClothes:Z=!1}={}){let oe=rt().crossVectors(P,Lu).normalize(),pe=rt().crossVectors(oe,P).normalize(),Ae=[];for(let j=0;j<48;j++){let he=2*Math.PI*j/48,me=Math.cos(he),Ue=pe.clone().multiplyScalar(me).addScaledVector(oe,Math.sin(he)),Pe=A.clone().addScaledVector(P,-I*Math.max(0,me)**2);u.set(Pe,Ue);let Ce=u.intersectObject(h,!1)[0];if(!Ce)continue;let Ke=Ce.distance;if(Z){let ut=u.intersectObjects(f,!1).find(B=>B.distance>=Ke&&B.distance<Ke+.035);ut&&(Ke=ut.distance)}let Qe=[Ce.face.a,Ce.face.b,Ce.face.c].sort((ut,B)=>a(ut).distanceToSquared(Ce.point)-a(B).distanceToSquared(Ce.point))[0];Ae.push({point:Pe.addScaledVector(Ue,Ke+Math.max(D,G*(U?1:0))+9e-4),vertex:Qe})}if(Ae.length<12)return;let Te=m(Ae.map(j=>j.point),D,L,Ae,!0);if(U){let j=Math.max(8,Math.round(Te.getLength()/z));for(let he=0;he<j;he++)g(Te.getPointAt(he/j),G,U,Ae)}if(W){let{point:j,vertex:he}=Ae[0];y(j.clone().add(rt(0,-.003,.001)),.003,85e-5,"gold",he),g(j.clone().add(rt(0,-.013,.003)),.007,"gold",he,[.88,1.5,.52]),g(j.clone().add(rt(0,-.013,.006)),.0055,"emerald",he,[.85,1.45,.4])}}function b(A,P,I,L){g(A,I*.55,"gold",P);for(let D=0;D<5;D++){let U=D*2*Math.PI/5;g(A.clone().add(rt(I*Math.cos(U),I*Math.sin(U),3e-4)),I*.54,L,P)}}function M(A,P,I,L,D,U){let z=A.clone().add(rt(0,-I,0));y(z,I,9e-4,L,P,U),g(z.clone().add(rt(0,-I,0)),.0018,D,P)}function x(A){return rt().fromBufferAttribute(n.normal,A).normalize()}function T(A,P,I,L,D,U){let z=x(P),G=zi.clone().addScaledVector(z,-z.y).normalize(),W=A.clone().addScaledVector(G,-I*.91).addScaledVector(z,I*.41),Z=new qe().makeBasis(z,G,rt().crossVectors(z,G));d(new rs(I,L,10,48).applyMatrix4(Z).translate(...W.toArray()),D,P),U&&g(W.clone().addScaledVector(G,-I),L*2.2,U,P)}function w(A,P,I,L){let D=x(P),U=new ct().setFromUnitVectors(Lu,D),z=new rs(I*.86,I*.17,8,28).applyQuaternion(U);d(z.translate(...A.toArray()),"silver",P);let G=A.clone().addScaledVector(D,I*.28),W=new xi(I,L==="crystal"||L==="ruby"?8:20,8).scale(1,1,.72).applyQuaternion(U);d(W.translate(...G.toArray()),L,P)}function C(A,P){let I=x(A),L=a(A).add(P);u.set(L.clone().addScaledVector(I,.015),I.clone().negate());let D=u.intersectObject(h,!1)[0];return D&&D.distance<.03?D.point:L}if(e.nose){let A=e.nose,P=A==="Septum horseshoe",I=P?326:7645,L=a(I);if(P){let D=L.clone().add(rt(0,-.003,0)),U=new rs(.005,9e-4,8,36,Math.PI*1.62).rotateZ(-.31*Math.PI);d(U.translate(...D.toArray()),"silver",I);for(let z of[-.31*Math.PI,1.31*Math.PI])g(D.clone().add(rt(.005*Math.cos(z),.005*Math.sin(z),0)),.0016,"silver",I)}else if(A==="Floral nose pin")b(L,I,.002,"ruby");else if(A.includes("stud"))w(L,I,.0023,A==="Crystal stud"?"crystal":"gold");else{let D=A==="Beaded nath"?.012:.005;if(T(L,I,D,75e-5,"gold",A==="Beaded nath"?"pearl":null),A==="Double nostril hoop"&&T(C(I,rt(.002,0,-.002)),I,D,75e-5,"gold"),A==="Beaded nath")for(let U of[-.004,.004])g(L.clone().add(rt(U,-2*D+.001,-U*.5)),.002,"ruby",I)}}if(e.helix){let P=a(13180),I=e.helix;I==="Pearl helix stud"?g(P,.003,"pearl",13180):I==="Crystal cluster"?b(P,13180,.002,"crystal"):(T(P,13180,.0045,85e-5,"silver",I==="Beaded helix hoop"?"ruby":null),I==="Twin cuffs"&&T(C(13180,rt(0,-.009,.001)),13180,.0045,.001,"gold"))}if(e.eyebrow){let P=a(7331),I=e.eyebrow;if(I==="Gold brow hoop")T(P,7331,.004,85e-5,"gold");else{let L=I==="Ruby curved bar"?"ruby":I==="Crystal brow pair"?"crystal":"silver";for(let D of[-1,1])w(C(7331,rt(.0015*D,.004+.0036*D,0)),7331,.0019,L)}}if(e.earrings)for(let[A,P]of An.lobes.entries()){let I=A===0?1:-1,L=a(P).add(rt(I*.001,0,.001));switch(e.earrings){case"Pearl studs":g(L,.0048,"pearl",P);break;case"Gold hoops":y(L.clone().add(rt(I*.003,-.012,0)),.0125,.0016,"gold",P,I*.75);break;case"Emerald drops":g(L,.0032,"gold",P),y(L.clone().add(rt(0,-.007,0)),.004,.001,"gold",P),g(L.clone().add(rt(0,-.018,0)),.0065,"emerald",P,[.8,1.45,.7]);break;case"Double hoops":for(let D of[.008,.013])y(L.clone().add(rt(0,-D,0)),D,.0012,"gold",P,I*.65);break;case"Pearl chandeliers":y(L.clone().add(rt(0,-.008,0)),.008,.001,"gold",P);for(let D of[-.006,0,.006])g(L.clone().add(rt(D,-.021+Math.abs(D),0)),.0034,"pearl",P);break;case"Crystal huggies":M(L,P,.005,"silver","crystal",I*.7);break;case"Ruby flowers":b(L,P,.004,"ruby");break;case"Jhumkas":{g(L,.004,"ruby",P);let D=L.clone().add(rt(I*.002,-.018,0));y(L.clone().add(rt(0,-.007,0)),.0045,.001,"gold",P),d(new xi(.009,24,12,0,Math.PI*2,0,Math.PI/2).translate(...D.toArray()),"gold",P);for(let U=0;U<10;U++)g(D.clone().add(rt(.0085*Math.cos(U*Math.PI/5),-.001,.0085*Math.sin(U*Math.PI/5))),.0022,"pearl",P);break}}}let v=An.forehead,S=a(v),_=rt().fromBufferAttribute(n.normal,v);if(e.bindi){if(e.bindi==="Gold halo"&&y(S.clone().addScaledVector(_,.001),.0048,9e-4,"gold",v),e.bindi==="Triple kumkum")for(let L of[.007,.012])g(S.clone().add(rt(0,L,0)),.0023,"kumkum",v,[1,1,.5]);if(e.bindi==="Pearl crescent")for(let L=-3;L<=3;L++)g(S.clone().add(rt(L*.0017,-.006+4e-4*L*L,.001)),.0012,"pearl",v);let A=e.bindi==="Crystal bindi",P=e.bindi==="Maroon teardrop",I=P?new xo([new Se(0,-.0045),new Se(.0027,-.003),new Se(.0031,-.001),new Se(.0022,.0017),new Se(0,.006)],20):new xi(A?.0034:.004,24,12);I.scale(1,1,A?.43:.18).applyQuaternion(new ct().setFromUnitVectors(Lu,_)),d(I.translate(...S.clone().addScaledVector(_,6e-4).toArray()),A?"crystal":P?"maroon":"kumkum",v)}let E=a(An.navel);if(e.piercing){let A=C(An.navel,rt(0,.004,0));if(e.piercing==="Gold hoop")T(A,An.navel,.006,.0012,"gold");else if(e.piercing==="Captive bead ring")T(A,An.navel,.006,.001,"silver","ruby");else{let P=C(An.navel,rt(0,.009,0)),I=E.clone();m([P,A.clone().addScaledVector(x(An.navel),-.003),I],.001,"silver",An.navel),w(P,An.navel,.0024,"silver"),w(I,An.navel,.0043,e.piercing==="Ruby barbell"?"ruby":"silver"),(e.piercing==="Twin gem drop"||e.piercing==="Pearl dangle")&&(y(I.clone().add(rt(0,-.006,0)),.0035,9e-4,"gold",An.navel),g(I.clone().add(rt(0,-.012,0)),.0037,e.piercing==="Pearl dangle"?"pearl":"emerald",An.navel,[.85,1.2,.85])),e.piercing==="Crystal flower"&&b(I.clone().add(rt(0,-.003,.003)),An.navel,.0028,"crystal")}}if(e.necklace){let A=c("Neck").add(rt(0,.036,.008)),P={"Ruby collar":"ruby","Emerald collar":"emerald","Pearl lariat":"pearl"}[e.necklace];if(P||e.necklace==="Layered gold")p(A,zi,.053,"gold",.0012,{beads:P,radius:.0032,spacing:.012,overClothes:!0}),["Layered gold","Pearl lariat"].includes(e.necklace)&&p(A,zi,.091,"gold",.0011,{pendant:!0,overClothes:!0});else{let I=e.necklace==="Gold pendant",L=e.necklace==="Pearl strand";p(c("Neck").add(rt(0,.036,.008)),zi,I?.08:L?.052:.016,I?"gold":"silver",I?.0014:L?9e-4:.0023,{beads:L?"pearl":null,pendant:I,overClothes:!0})}}if(e.waistChain){let A=c("Spine");A.y=E.y+.023;let P=e.waistChain==="Silver beads";p(A,zi,.021,P?"silver":"gold",.0014,{beads:{"Ruby stations":"ruby","Pearl festoon":"pearl"}[e.waistChain]??(P?"silver":null),spacing:.018,radius:.0025}),["Double chain","Pearl festoon","Triple gold"].includes(e.waistChain)&&p(A,zi,.037,"gold",.0012),e.waistChain==="Triple gold"&&p(A,zi,.055,"gold",.0011)}for(let A of["Left","Right"]){if(e.bracelets){let P=c(A+"Hand"),I=c(A+"ForeArm").sub(P).normalize(),L=P.addScaledVector(I,.018),D=e.bracelets==="Pearl bracelet",U=e.bracelets==="Silver cuff";p(L,I,0,U?"silver":"gold",U?.004:.0018,{beads:{"Crystal tennis bracelet":"crystal","Emerald beads":"emerald","Ruby stations":"ruby"}[e.bracelets]??(D?"pearl":null),spacing:e.bracelets==="Ruby stations"?.016:.008,radius:.0038}),e.bracelets==="Mixed bangles"&&p(L.clone().addScaledVector(I,.008),I,0,"silver",.003),e.bracelets==="Gold bangles"&&p(L.addScaledVector(I,.007),I,0,"gold",.0024)}if(e.anklets){let P=e.anklets==="Pearl anklet",I=e.anklets==="Gold bells";p(c(A+"Foot").add(rt(0,.034,0)),zi,.004,I?"gold":"silver",.0014,{beads:{"Ruby bead chain":"ruby","Crystal stations":"crystal"}[e.anklets]??(P?"pearl":I?"gold":null),spacing:P?.009:.022,radius:P?.003:.0037}),e.anklets==="Double anklet"&&p(c(A+"Foot").add(rt(0,.042,0)),zi,.002,"gold",.0014)}}l.dispose();for(let[A,P]of r){let[I,L,D]=nb[A],U=new qt({color:I,metalness:L,roughness:D,flatShading:["ruby","emerald","crystal"].includes(A),side:It}),z=Lp(P),G=t.geometry.morphAttributes.position??[];G.some(Z=>P.some(oe=>{let pe=oe.userData.anchor;return pe!==void 0&&(Z.getX(pe)||Z.getY(pe)||Z.getZ(pe))}))&&(z.morphTargetsRelative=!0,z.morphAttributes.position=G.map(Z=>{let oe=new Float32Array(z.attributes.position.count*3),pe=0;for(let Ae of P){let Te=Ae.attributes.position.count,j=Ae.userData.anchor;if(j!==void 0){let he=Z.getX(j),me=Z.getY(j),Ue=Z.getZ(j);for(let Pe=pe;Pe<pe+Te*3;Pe+=3)oe[Pe]=he,oe[Pe+1]=me,oe[Pe+2]=Ue}pe+=Te*3}return new pt(oe,3)}));for(let Z of P)Z.dispose();let W=new mn(z,U);z.morphAttributes.position&&(W.morphTargetInfluences=t.morphTargetInfluences),W.bind(s,t.bindMatrix),W.frustumCulled=!1,W.castShadow=W.receiveShadow=!0,W.raycast=()=>{},o.add(W)}return o.name="Jewelry",i.group.add(o),()=>{o.removeFromParent();for(let A of o.children)A.geometry.dispose(),A.material.dispose()}}var kp={type:"change"},Uu={type:"start"},Fp={type:"end"},_c=new Ui,Up=new ln,ib=Math.cos(70*ge.DEG2RAD),Zt=new F,Tn=2*Math.PI,Tt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ku=1e-6,wc=class extends Co{constructor(e,t=null){super(e,t),this.state=Tt.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:us.ROTATE,MIDDLE:us.DOLLY,RIGHT:us.PAN},this.touches={ONE:fs.ROTATE,TWO:fs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new ct,this._lastTargetPosition=new F,this._quat=new ct().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new yi,this._sphericalDelta=new yi,this._scale=1,this._panOffset=new F,this._rotateStart=new Se,this._rotateEnd=new Se,this._rotateDelta=new Se,this._panStart=new Se,this._panEnd=new Se,this._panDelta=new Se,this._dollyStart=new Se,this._dollyEnd=new Se,this._dollyDelta=new Se,this._dollyDirection=new F,this._mouse=new Se,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=rb.bind(this),this._onPointerDown=sb.bind(this),this._onPointerUp=ob.bind(this),this._onContextMenu=db.bind(this),this._onMouseWheel=cb.bind(this),this._onKeyDown=hb.bind(this),this._onTouchStart=ub.bind(this),this._onTouchMove=fb.bind(this),this._onMouseDown=ab.bind(this),this._onMouseMove=lb.bind(this),this._interceptControlDown=pb.bind(this),this._interceptControlUp=mb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(kp),this.update(),this.state=Tt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Zt.copy(t).sub(this.target),Zt.applyQuaternion(this._quat),this._spherical.setFromVector3(Zt),this.autoRotate&&this.state===Tt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Tn:n>Math.PI&&(n-=Tn),s<-Math.PI?s+=Tn:s>Math.PI&&(s-=Tn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Zt.setFromSpherical(this._spherical),Zt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Zt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Zt.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new F(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Zt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(_c.origin.copy(this.object.position),_c.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(_c.direction))<ib?this.object.lookAt(this.target):(Up.setFromNormalAndCoplanarPoint(this.object.up,this.target),_c.intersectPlane(Up,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ku||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ku||this._lastTargetPosition.distanceToSquared(this.target)>ku?(this.dispatchEvent(kp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Tn/60*this.autoRotateSpeed*e:Tn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Zt.setFromMatrixColumn(t,0),Zt.multiplyScalar(-e),this._panOffset.add(Zt)}_panUp(e,t){this.screenSpacePanning===!0?Zt.setFromMatrixColumn(t,1):(Zt.setFromMatrixColumn(t,0),Zt.crossVectors(this.object.up,Zt)),Zt.multiplyScalar(e),this._panOffset.add(Zt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Zt.copy(s).sub(this.target);let r=Zt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Se,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function sb(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function rb(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function ob(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Fp),this.state=Tt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function ab(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case us.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Tt.DOLLY;break;case us.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Tt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Tt.ROTATE}break;case us.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Tt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Tt.PAN}break;default:this.state=Tt.NONE}this.state!==Tt.NONE&&this.dispatchEvent(Uu)}function lb(i){switch(this.state){case Tt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Tt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Tt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function cb(i){this.enabled===!1||this.enableZoom===!1||this.state!==Tt.NONE||(i.preventDefault(),this.dispatchEvent(Uu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Fp))}function hb(i){this.enabled!==!1&&this._handleKeyDown(i)}function ub(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case fs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Tt.TOUCH_ROTATE;break;case fs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Tt.TOUCH_PAN;break;default:this.state=Tt.NONE}break;case 2:switch(this.touches.TWO){case fs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Tt.TOUCH_DOLLY_PAN;break;case fs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Tt.TOUCH_DOLLY_ROTATE;break;default:this.state=Tt.NONE}break;default:this.state=Tt.NONE}this.state!==Tt.NONE&&this.dispatchEvent(Uu)}function fb(i){switch(this._trackPointer(i),this.state){case Tt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Tt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Tt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Tt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Tt.NONE}}function db(i){this.enabled!==!1&&i.preventDefault()}function pb(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function mb(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Mc=class extends wo{constructor(e){super(e),this.type=Sn}parse(e){let o=function(v,S){switch(v){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(S||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(S||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(S||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(S||""))}},f=function(v,S,_){S=S||1024;let A=v.pos,P=-1,I=0,L="",D=String.fromCharCode.apply(null,new Uint16Array(v.subarray(A,A+128)));for(;0>(P=D.indexOf(`
`))&&I<S&&A<v.byteLength;)L+=D,I+=D.length,A+=128,D=String.fromCharCode.apply(null,new Uint16Array(v.subarray(A,A+128)));return-1<P?(_!==!1&&(v.pos+=I+P+1),L+D.slice(0,P)):!1},u=function(v){let S=/^#\?(\S+)/,_=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,E=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,A=/^\s*FORMAT=(\S+)\s*$/,P=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,I={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},L,D;for((v.pos>=v.byteLength||!(L=f(v)))&&o(1,"no header found"),(D=L.match(S))||o(3,"bad initial token"),I.valid|=1,I.programtype=D[1],I.string+=L+`
`;L=f(v),L!==!1;){if(I.string+=L+`
`,L.charAt(0)==="#"){I.comments+=L+`
`;continue}if((D=L.match(_))&&(I.gamma=parseFloat(D[1])),(D=L.match(E))&&(I.exposure=parseFloat(D[1])),(D=L.match(A))&&(I.valid|=2,I.format=D[1]),(D=L.match(P))&&(I.valid|=4,I.height=parseInt(D[1],10),I.width=parseInt(D[2],10)),I.valid&2&&I.valid&4)break}return I.valid&2||o(3,"missing format specifier"),I.valid&4||o(3,"missing image size specifier"),I},d=function(v,S,_){let E=S;if(E<8||E>32767||v[0]!==2||v[1]!==2||v[2]&128)return new Uint8Array(v);E!==(v[2]<<8|v[3])&&o(3,"wrong scanline width");let A=new Uint8Array(4*S*_);A.length||o(4,"unable to allocate buffer space");let P=0,I=0,L=4*E,D=new Uint8Array(4),U=new Uint8Array(L),z=_;for(;z>0&&I<v.byteLength;){I+4>v.byteLength&&o(1),D[0]=v[I++],D[1]=v[I++],D[2]=v[I++],D[3]=v[I++],(D[0]!=2||D[1]!=2||(D[2]<<8|D[3])!=E)&&o(3,"bad rgbe scanline format");let G=0,W;for(;G<L&&I<v.byteLength;){W=v[I++];let oe=W>128;if(oe&&(W-=128),(W===0||G+W>L)&&o(3,"bad scanline data"),oe){let pe=v[I++];for(let Ae=0;Ae<W;Ae++)U[G++]=pe}else U.set(v.subarray(I,I+W),G),G+=W,I+=W}let Z=E;for(let oe=0;oe<Z;oe++){let pe=0;A[P]=U[oe+pe],pe+=E,A[P+1]=U[oe+pe],pe+=E,A[P+2]=U[oe+pe],pe+=E,A[P+3]=U[oe+pe],P+=4}z--}return A},g=function(v,S,_,E){let A=v[S+3],P=Math.pow(2,A-128)/255;_[E+0]=v[S+0]*P,_[E+1]=v[S+1]*P,_[E+2]=v[S+2]*P,_[E+3]=1},y=function(v,S,_,E){let A=v[S+3],P=Math.pow(2,A-128)/255;_[E+0]=ss.toHalfFloat(Math.min(v[S+0]*P,65504)),_[E+1]=ss.toHalfFloat(Math.min(v[S+1]*P,65504)),_[E+2]=ss.toHalfFloat(Math.min(v[S+2]*P,65504)),_[E+3]=ss.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let p=u(m),b=p.width,M=p.height,x=d(m.subarray(m.pos),b,M),T,w,C;switch(this.type){case Qt:C=x.length/4;let v=new Float32Array(C*4);for(let _=0;_<C;_++)g(x,_*4,v,_*4);T=v,w=Qt;break;case Sn:C=x.length/4;let S=new Uint16Array(C*4);for(let _=0;_<C;_++)y(x,_*4,S,_*4);T=S,w=Sn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:b,height:M,data:T,header:p.string,gamma:p.gamma,exposure:p.exposure,type:w,colorSpace:Ds,minFilter:Pt,magFilter:Pt,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};var Sc=class extends ks{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new vi;e.deleteAttribute("uv");let t=new qt({side:sn}),n=new qt,s=new To(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ft(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ho(e,n,6),a=new Wt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new ft(e,Ur(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new ft(e,Ur(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new ft(e,Ur(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new ft(e,Ur(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let u=new ft(e,Ur(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let d=new ft(e,Ur(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ur(i){return new Us({color:0,emissive:16777215,emissiveIntensity:i})}var Bn=Uint8Array,Fr=Uint16Array,gb=Int32Array,Np=new Bn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Bp=new Bn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),vb=new Bn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Op=function(i,e){for(var t=new Fr(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new gb(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},zp=Op(Np,2),Vp=zp.b,xb=zp.r;Vp[28]=258,xb[258]=28;var Gp=Op(Bp,0),yb=Gp.b,r2=Gp.r,Bu=new Fr(32768);for(Mt=0;Mt<32768;++Mt)Vi=(Mt&43690)>>1|(Mt&21845)<<1,Vi=(Vi&52428)>>2|(Vi&13107)<<2,Vi=(Vi&61680)>>4|(Vi&3855)<<4,Bu[Mt]=((Vi&65280)>>8|(Vi&255)<<8)>>1;var Vi,Mt,Yo=(function(i,e,t){for(var n=i.length,s=0,r=new Fr(e);s<n;++s)i[s]&&++r[i[s]-1];var o=new Fr(e);for(s=1;s<e;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(t){a=new Fr(1<<e);var c=15-e;for(s=0;s<n;++s)if(i[s])for(var l=s<<4|i[s],h=e-i[s],f=o[i[s]-1]++<<h,u=f|(1<<h)-1;f<=u;++f)a[Bu[f]>>c]=l}else for(a=new Fr(n),s=0;s<n;++s)i[s]&&(a[s]=Bu[o[i[s]-1]++]>>15-i[s]);return a}),Zo=new Bn(288);for(Mt=0;Mt<144;++Mt)Zo[Mt]=8;var Mt;for(Mt=144;Mt<256;++Mt)Zo[Mt]=9;var Mt;for(Mt=256;Mt<280;++Mt)Zo[Mt]=7;var Mt;for(Mt=280;Mt<288;++Mt)Zo[Mt]=8;var Mt,Hp=new Bn(32);for(Mt=0;Mt<32;++Mt)Hp[Mt]=5;var Mt;var bb=Yo(Zo,9,1);var _b=Yo(Hp,5,1),Fu=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},ai=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Nu=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},wb=function(i){return(i+7)/8|0},Mb=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Bn(i.subarray(e,t))};var Sb=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],li=function(i,e,t){var n=new Error(e||Sb[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,li),!t)throw n;return n},Ab=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new Bn(0);var o=!t,a=o||e.i!=2,c=e.i;o&&(t=new Bn(s*3));var l=function(Ce){var Ke=t.length;if(Ce>Ke){var Qe=new Bn(Math.max(Ke*2,Ce));Qe.set(t),t=Qe}},h=e.f||0,f=e.p||0,u=e.b||0,d=e.l,g=e.d,y=e.m,m=e.n,p=s*8;do{if(!d){h=ai(i,f,1);var b=ai(i,f+1,3);if(f+=3,b)if(b==1)d=bb,g=_b,y=9,m=5;else if(b==2){var w=ai(i,f,31)+257,C=ai(i,f+10,15)+4,v=w+ai(i,f+5,31)+1;f+=14;for(var S=new Bn(v),_=new Bn(19),E=0;E<C;++E)_[vb[E]]=ai(i,f+E*3,7);f+=C*3;for(var A=Fu(_),P=(1<<A)-1,I=Yo(_,A,1),E=0;E<v;){var L=I[ai(i,f,P)];f+=L&15;var M=L>>4;if(M<16)S[E++]=M;else{var D=0,U=0;for(M==16?(U=3+ai(i,f,3),f+=2,D=S[E-1]):M==17?(U=3+ai(i,f,7),f+=3):M==18&&(U=11+ai(i,f,127),f+=7);U--;)S[E++]=D}}var z=S.subarray(0,w),G=S.subarray(w);y=Fu(z),m=Fu(G),d=Yo(z,y,1),g=Yo(G,m,1)}else li(1);else{var M=wb(f)+4,x=i[M-4]|i[M-3]<<8,T=M+x;if(T>s){c&&li(0);break}a&&l(u+x),t.set(i.subarray(M,T),u),e.b=u+=x,e.p=f=T*8,e.f=h;continue}if(f>p){c&&li(0);break}}a&&l(u+131072);for(var W=(1<<y)-1,Z=(1<<m)-1,oe=f;;oe=f){var D=d[Nu(i,f)&W],pe=D>>4;if(f+=D&15,f>p){c&&li(0);break}if(D||li(2),pe<256)t[u++]=pe;else if(pe==256){oe=f,d=null;break}else{var Ae=pe-254;if(pe>264){var E=pe-257,Te=Np[E];Ae=ai(i,f,(1<<Te)-1)+Vp[E],f+=Te}var j=g[Nu(i,f)&Z],he=j>>4;j||li(3),f+=j&15;var G=yb[he];if(he>3){var Te=Bp[he];G+=Nu(i,f)&(1<<Te)-1,f+=Te}if(f>p){c&&li(0);break}a&&l(u+131072);var me=u+Ae;if(u<G){var Ue=r-G,Pe=Math.min(G,me);for(Ue+u<0&&li(3);u<Pe;++u)t[u]=n[Ue+u]}for(;u<me;++u)t[u]=t[u-G]}}e.l=d,e.p=oe,e.b=u,e.f=h,d&&(h=1,e.m=y,e.d=g,e.n=m)}while(!h);return u!=t.length&&o?Mb(t,0,u):t.subarray(0,u)};var Tb=new Bn(0);var Eb=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&li(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},Cb=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function Wp(i,e){var t=Eb(i);return t+8>i.length&&li(6,"invalid gzip data"),Ab(i.subarray(t,-8),{i:2},e&&e.out||new Bn(Cb(i)),e&&e.dictionary)}var Rb=typeof TextDecoder<"u"&&new TextDecoder,Pb=0;try{Rb.decode(Tb,{stream:!0}),Pb=1}catch{}var Ou=(i,e)=>[`${i}/l-${e}`,`${i}/r-${e}`],nt=(i,e,t,n,s,r="decr",o="incr")=>({id:i,label:e,group:t,neg:[`${n}/${s}-${r}`],pos:[`${n}/${s}-${o}`]}),jt=(i,e,t,n,s,r="decr",o="incr")=>({id:i,label:e,group:t,neg:Ou(n,`${s}-${r}`),pos:Ou(n,`${s}-${o}`)}),Ac=(i,e,t,n)=>({id:i,label:e,group:t,neg:[],pos:[n]}),jo=[nt("headWidth","Head width","head","head","head-scale-horiz"),nt("headHeight","Head height","head","head","head-scale-vert"),nt("headDepth","Head depth","head","head","head-scale-depth"),nt("faceFat","Face fullness","head","head","head-fat"),Ac("headOval","Oval face","head","head/head-oval"),Ac("headRound","Round face","head","head/head-round"),Ac("headSquare","Square face","head","head/head-square"),Ac("headHeart","Heart face","head","head/head-invertedtriangular"),nt("foreheadHeight","Forehead height","head","forehead","forehead-scale-vert"),nt("foreheadSlope","Forehead slope","head","forehead","forehead-trans","backward","forward"),nt("jaw","Jaw width","head","chin","chin-bones"),nt("chinWidth","Chin width","head","chin","chin-width"),nt("chinHeight","Chin height","head","chin","chin-height"),nt("chinProminence","Chin prominence","head","chin","chin-prominent"),nt("chinCleft","Chin cleft","head","chin","chin-cleft"),jt("cheekBones","Cheekbones","head","cheek","cheek-bones"),jt("cheekVolume","Cheek volume","head","cheek","cheek-volume"),jt("eyeSize","Eye size","eyes","eyes","eye-scale"),jt("eyeOpening","Eye opening","eyes","eyes","eye-height2"),jt("eyeSpacing","Eye spacing","eyes","eyes","eye-trans","in","out"),jt("eyeHeight","Eye height","eyes","eyes","eye-trans","down","up"),jt("eyeTilt","Eye tilt","eyes","eyes","eye-corner1","down","up"),jt("eyeFold","Eyelid fold","eyes","eyes","eye-epicanthus","in","out"),jt("eyeBags","Eye bags","eyes","eyes","eye-bag"),nt("browHeight","Brow height","eyes","eyebrows","eyebrows-trans","down","up"),nt("browAngle","Brow angle","eyes","eyebrows","eyebrows-angle","down","up"),nt("browDepth","Brow ridge","eyes","eyebrows","eyebrows-trans","backward","forward"),nt("noseWidth","Nose width","nose","nose","nose-scale-horiz"),nt("noseLength","Nose length","nose","nose","nose-scale-vert"),nt("noseDepth","Nose projection","nose","nose","nose-scale-depth"),nt("noseBridge","Bridge width","nose","nose","nose-width1"),nt("noseHump","Nose hump","nose","nose","nose-hump"),nt("noseTip","Tip up/down","nose","nose","nose-point","down","up"),nt("noseTipWidth","Tip width","nose","nose","nose-point-width"),nt("nostrils","Nostril width","nose","nose","nose-nostrils-width"),nt("noseFlare","Nostril flare","nose","nose","nose-flaring"),nt("mouthWidth","Mouth width","mouth","mouth","mouth-scale-horiz"),nt("mouthHeight","Mouth position","mouth","mouth","mouth-trans","down","up"),nt("upperLip","Upper lip","mouth","mouth","mouth-upperlip-volume"),nt("lowerLip","Lower lip","mouth","mouth","mouth-lowerlip-volume"),nt("cupidsBow","Cupid's bow","mouth","mouth","mouth-cupidsbow"),nt("mouthCorners","Mouth corners","mouth","mouth","mouth-angles","down","up"),nt("mouthDepth","Mouth depth","mouth","mouth","mouth-scale-depth"),nt("dimples","Dimples","mouth","mouth","mouth-dimples","in","out"),jt("earSize","Ear size","ears","ears","ear-scale"),jt("earAngle","Ear angle","ears","ears","ear-rot","backward","forward"),jt("earLobe","Ear lobe","ears","ears","ear-lobe"),{id:"earPointed",label:"Pointed ears",group:"ears",neg:[],pos:Ou("ears","ear-shape-pointed")},jt("deltoid","Shoulder cap","body","arms","upperarm-shoulder-muscle"),jt("upperArm","Upper arm definition","body","arms","upperarm-muscle"),jt("forearm","Forearm definition","body","arms","lowerarm-muscle"),jt("fingers","Finger length","body","hands","hand-fingers-length"),nt("wrist","Wrist circumference","body","hands","measure-wrist-circ"),jt("footWidth","Foot width","body","feet","foot-scale-horiz"),nt("ankle","Ankle circumference","body","feet","measure-ankle-circ"),jt("thigh","Thigh definition","body","legs","upperleg-muscle"),jt("calf","Calf definition","body","legs","lowerleg-muscle"),nt("knee","Knee circumference","body","legs","measure-knee-circ"),nt("pectoral","Pectoral definition","body","torso","torso-muscle-pectoral"),nt("dorsi","Upper back definition","body","torso","torso-muscle-dorsi"),nt("neckWidth","Neck width","body","neck","neck-scale-horiz"),nt("neckLength","Neck length","body","neck","neck-scale-vert"),nt("shoulders","Shoulders","body","torso","measure-shoulder-dist"),nt("chest","Chest","body","torso","measure-bust-circ"),nt("waist","Waist","body","torso","measure-waist-circ"),nt("hips","Hips","body","torso","measure-hips-circ"),nt("vShape","V-shape","body","torso","torso-vshape"),nt("belly","Belly","body","stomach","stomach-pregnant"),nt("buttocks","Buttocks","body","buttocks","buttocks-volume")];var Ib={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Lb={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16};function Db(i){let e="";for(let t=0;t<i.length;t+=8192)e+=String.fromCharCode(...i.subarray(t,t+8192));return e}function zu(i){let e=new DataView(i);if(e.getUint32(0,!0)!==1179937895)throw new Error("not a GLB");let t=e.getUint32(12,!0),n=JSON.parse(decodeURIComponent(escape(Db(new Uint8Array(i,20,t))))),s=20+t+8,r=l=>{let h=n.accessors[l],f=n.bufferViews[h.bufferView],u=Ib[h.componentType],d=Lb[h.type],g=new u(h.count*d),y=s+(f.byteOffset??0)+(h.byteOffset??0),m=f.byteStride??d*u.BYTES_PER_ELEMENT;if(m===d*u.BYTES_PER_ELEMENT&&y%u.BYTES_PER_ELEMENT===0)g.set(new u(i,y,h.count*d));else{let p={5120:"getInt8",5121:"getUint8",5122:"getInt16",5123:"getUint16",5125:"getUint32",5126:"getFloat32"}[h.componentType];for(let b=0;b<h.count;b++)for(let M=0;M<d;M++)g[b*d+M]=e[p](y+b*m+M*u.BYTES_PER_ELEMENT,!0)}return{array:g,itemSize:d,normalized:!!h.normalized}},o=n.meshes[0].primitives[0],a={};for(let[l,h]of Object.entries(o.attributes))a[l]=r(h);let c=r(o.indices).array;return{attributes:a,index:c}}function Nr(i){if(i.array instanceof Float32Array)return i.array;let e=new Float32Array(i.array.length),t=i.normalized?i.array instanceof Uint8Array?255:i.array instanceof Uint16Array?65535:i.array instanceof Int8Array?127:i.array instanceof Int16Array?32767:1:1;for(let n=0;n<e.length;n++)e[n]=i.normalized&&t!==1?Math.max(-1,i.array[n]/t):i.array[n];return e}var qp={female_casualsuit01:{label:"Casual tee",fit:"female",slot:"outfit"},female_casualsuit02:{label:"Casual layers",fit:"female",slot:"outfit"},female_elegantsuit01:{label:"Elegant",fit:"female",slot:"outfit"},female_sportsuit01:{label:"Sport",fit:"female",slot:"outfit"},male_casualsuit01:{label:"Casual 1",fit:"male",slot:"outfit"},male_casualsuit02:{label:"Casual 2",fit:"male",slot:"outfit"},male_casualsuit03:{label:"Casual 3",fit:"male",slot:"outfit"},male_casualsuit04:{label:"Casual 4",fit:"male",slot:"outfit"},male_casualsuit05:{label:"Casual 5",fit:"male",slot:"outfit"},male_casualsuit06:{label:"Casual 6",fit:"male",slot:"outfit"},male_elegantsuit01:{label:"Suit",fit:"male",slot:"outfit"},male_worksuit01:{label:"Workwear",fit:"male",slot:"outfit"},toigo_camisole_dress_with_full_skirt:{label:"Camisole dress",fit:"female",slot:"outfit"},toigo_halter_dress_knee_length:{label:"Halter dress",fit:"female",slot:"outfit"},toigo_halter_dress_midi:{label:"Halter midi",fit:"female",slot:"outfit"},toigo_halter_dress_with_fluted_skirt:{label:"Halter gown",fit:"female",slot:"outfit"},toigo_shift_dress:{label:"Shift dress",fit:"female",slot:"outfit"},toigo_keyhole_neck_dress:{label:"Keyhole dress",fit:"female",slot:"outfit"},toigo_dress_with_tiered_skirt:{label:"Tiered dress",fit:"female",slot:"outfit"},toigo_bodice_dress_with_lace_ruffle_skirt:{label:"Lace ruffle dress",fit:"female",slot:"outfit"},toigo_strapless_ruffle_top_dress:{label:"Strapless dress",fit:"female",slot:"outfit"},toigo_cut_out_dress:{label:"Cut-out dress",fit:"female",slot:"outfit"},toigo_female_suit:{label:"Skirt suit",fit:"female",slot:"outfit"},toigo_female_suit_2:{label:"Trouser suit",fit:"female",slot:"outfit"},"toigo_female_double-breasted_suit":{label:"Double-breasted suit",fit:"female",slot:"outfit"},toigo_male_suit_3:{label:"Suit and tie",fit:"male",slot:"outfit"},"toigo_male_double-breasted_suit":{label:"Double-breasted suit",fit:"male",slot:"outfit"},toigo_suit_with_dinner_jacket:{label:"Dinner jacket",fit:"male",slot:"outfit"},shoes01:{label:"Shoes 1",fit:"unisex",slot:"shoes"},shoes02:{label:"Shoes 2",fit:"unisex",slot:"shoes"},shoes03:{label:"Shoes 3",fit:"unisex",slot:"shoes"},shoes04:{label:"Shoes 4",fit:"unisex",slot:"shoes"},shoes05:{label:"Shoes 5",fit:"unisex",slot:"shoes"},shoes06:{label:"Shoes 6",fit:"unisex",slot:"shoes"},fedora01:{label:"Fedora",fit:"unisex",slot:"hat"},fedora_cocked:{label:"Fedora (tilted)",fit:"unisex",slot:"hat"},abaya01:{label:"Abaya",fit:"female",slot:"outfit"},jalabiya01:{label:"Jalabiya",fit:"female",slot:"outfit"},dress_knee01:{label:"Day dress",fit:"female",slot:"outfit"},dress_maxi01:{label:"Maxi dress",fit:"female",slot:"outfit"},gown01:{label:"Evening gown",fit:"female",slot:"outfit"},hijab01:{label:"Hijab",fit:"female",slot:"headwear"},amira01:{label:"Al-amira",fit:"female",slot:"headwear"}};var kb=i=>i.replace(/_/g," ").replace(/(\d+)$/," $1").replace(/\s+/g," ").trim(),Ub=i=>i.charAt(0).toUpperCase()+i.slice(1);function Xp(i){if(qp[i])return qp[i];let e=i.startsWith("shoes")?"shoes":/hijab|amira|shayla|scarf|turban/.test(i)?"headwear":/hat|fedora|cap|helmet/.test(i)?"hat":"outfit",t=i.startsWith("female")?"female":i.startsWith("male")?"male":"unisex";return{label:Ub(kb(i.replace(/^(fe)?male_/,""))),fit:t,slot:e}}var Fb=["neutral","smiling","joy","excited","sad","angry","surprised","scared","thoughtful","confident"],Nb="neutral";var Bb={happy:"smiling",smile:"smiling",joyful:"joy",mad:"angry",fear:"scared",afraid:"scared",shocked:"surprised"};function Ob(i){return typeof i=="string"&&Fb.includes(i)}function zb(i,e=Nb){if(typeof i!="string")return e;let t=i.trim().toLowerCase();return Ob(t)?t:Bb[t]??e}var Vb={neutral:{},smiling:{mouthSmile:.6,mouthDimple:.2,eyeSquintLeft:.15,eyeSquintRight:.15},joy:{mouthSmile:1,mouthDimple:.35,mouthUpperUp:.2,jawOpen:.22,eyeSquintLeft:.5,eyeSquintRight:.5,browUpLeft:.2,browUpRight:.2},excited:{mouthSmile:.85,jawOpen:.5,mouthUpperUp:.15,eyeWideLeft:.45,eyeWideRight:.45,browUpLeft:.55,browUpRight:.55,browInnerUpLeft:.3,browInnerUpRight:.3},sad:{mouthFrown:.75,mouthPress:.2,browInnerUpLeft:.85,browInnerUpRight:.85,eyeBlinkLeft:.18,eyeBlinkRight:.18,eyeSquintLeft:.1,eyeSquintRight:.1},angry:{browDownLeft:1,browDownRight:1,eyeSquintLeft:.4,eyeSquintRight:.4,noseSneerLeft:.5,noseSneerRight:.5,nostrilFlareLeft:.4,nostrilFlareRight:.4,mouthPress:.45,mouthFrown:.4,neckTense:.3},surprised:{browUpLeft:.9,browUpRight:.9,browInnerUpLeft:.5,browInnerUpRight:.5,eyeWideLeft:.8,eyeWideRight:.8,jawOpen:.55,mouthFunnel:.3},scared:{browInnerUpLeft:1,browInnerUpRight:1,browUpLeft:.4,browUpRight:.4,eyeWideLeft:.9,eyeWideRight:.9,mouthStretch:.6,jawOpen:.2,mouthFrown:.2,neckTense:.4},thoughtful:{browUpRight:.45,browDownLeft:.2,eyeSquintLeft:.2,eyeSquintRight:.2,mouthPress:.3,mouthLeft:.3,mouthPucker:.15},confident:{mouthSmile:.35,mouthDimple:.25,mouthLeft:.15,eyeSquintLeft:.2,eyeSquintRight:.2,browOuterUpRight:.3}};function Yp(i,e=1,t){let n=Math.max(0,Math.min(1,e)),s={};for(let[r,o]of Object.entries(Vb[zb(i)]))s[r]=o*n;return t?{...s,...t}:s}var Gb=it.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );",`float smoothNL = dot( formaSkinNormal, directLight.direction );
  float poreNL = dot( geometryNormal, directLight.direction );
  // Yuna: shorter blue/green mean free path, longer red one (dermal scatter).
  vec3 skinNL = mix( vec3( smoothNL ), vec3( poreNL ), mix( vec3( 0.12, 0.30, 0.51 ), vec3( 0.08, 0.26, 0.46 ), formaYuna ) );
  vec3 wrap = mix( vec3( 0.37, 0.18, 0.08 ), vec3( 0.46, 0.22, 0.10 ), formaYuna );
  vec3 wrapped = pow( clamp( ( skinNL + wrap ) / ( 1.0 + wrap ), 0.0, 1.0 ), 1.0 + wrap );
  wrapped *= ( 2.0 + wrap ) / ( 2.0 * ( 1.0 + wrap ) );
  reflectedLight.directDiffuse += wrapped * directLight.color * BRDF_Lambert( material.diffuseContribution );
  // Forward transmission through thin tissue (ears, alae, eyelids).
  float back = clamp( dot( -formaSkinNormal, directLight.direction ) * 0.6 + 0.4, 0.0, 1.0 );
  reflectedLight.directDiffuse += formaThin * back * back * vec3( 1.0, 0.36, 0.22 ) * directLight.color * BRDF_Lambert( material.diffuseContribution ) * 0.85;`),Hb=`
  #ifdef USE_MAP
  if (yunaSkin < 0.5) {
    // Keep microtexture from the underlying albedo, with a softer
    // peach undertone continuous over the face, ears, neck and body.
    if(softIvory>0.5){
      vec3 base=diffuseColor.rgb;
      diffuseColor.rgb=mix(base,vec3(1.,.61,.446),.51);
    }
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
      if(softIvory>0.5){
        float flush=formaSpot(face,vec2(117.,57.),vec2(57.,38.));
        float mouth=formaSpot(face,vec2(0.,148.),vec2(47.,23.));
        vec3 ivoryTint=vec3(1.)-vec3(.01,.19,.11)*flush
          -vec3(.15,.26,.23)*orbit-vec3(.03,.09,.07)*nose
          -vec3(.13,.14,.13)*(hairline+temple);
        diffuseColor.rgb*=ivoryTint;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.59,.061,.081),smoothstep(.18,.72,mouth)*.92);
        diffuseColor.rgb*=1.-.52*crease;
        float liner=formaSpot(face,vec2(78.,-6.),vec2(42.,9.));
        diffuseColor.rgb*=1.-.58*liner;
      }else{
        diffuseColor.rgb *= max(tint, vec3(.22));
      }
    }
  }
  #endif
`;function Zp(i,e={value:0},t={value:0},n={value:null},s={value:new He(0)}){Object.assign(i.uniforms,{softIvory:e,yunaSkin:t,yunaDetail:n,hairTint:s}),i.fragmentShader=`uniform float softIvory;
uniform float yunaSkin;
uniform sampler2D yunaDetail;
uniform vec3 hairTint;
varying float vHairCover;
`+i.fragmentShader,i.vertexShader=`attribute float hairCover;
varying float vHairCover;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vHairCover = hairCover;`),i.fragmentShader=i.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      vec4 yunaD = vec4(.62,.5,1.,1.);
      #ifdef USE_MAP
        if (yunaSkin > 0.5) yunaD = texture2D(yunaDetail, vMapUv);
      #endif
      roughnessFactor = mix(roughnessFactor, yunaD.r, yunaSkin);
      formaYuna = yunaSkin;
      formaThin = yunaSkin * (1.0 - yunaD.b);`).replace("vec2 reliefGradient = vec2(dFdx(relief), dFdy(relief));",`
      #ifdef USE_MAP
        float texelFootprint = length(fwidth(vMapUv * 2048.0));
        relief += yunaSkin * (yunaD.g - 0.5) * 0.00032 * (1.0 - smoothstep(1.5, 4.0, texelFootprint));
      #endif
      vec2 reliefGradient = vec2(dFdx(relief), dFdy(relief));`),i.fragmentShader=i.fragmentShader.replace("void main() {",`float formaSpot(vec2 p, vec2 center, vec2 size) {
      vec2 d = (p-center)/size;
      return exp(-dot(d,d)) * (1.-smoothstep(205.,239.,max(p.x,abs(p.y))));
    }
    void main() {`).replace("#include <map_fragment>",`#include <map_fragment>
`+Hb+`diffuseColor.rgb = mix(diffuseColor.rgb, hairTint, 0.88 * vHairCover);
`).replace("#include <lights_physical_pars_fragment>",`vec3 formaSkinNormal;
float formaYuna = 0.0;
float formaThin = 0.0;
`+Gb).replace("#include <opaque_fragment>",`if(softIvory>0.5){
      // A soft diffuse fill keeps the shadowed cheek and neck connected.
      outgoingLight+=.095*diffuseColor.rgb;
    }
    #include <opaque_fragment>`).replace("#include <normal_fragment_maps>",`formaSkinNormal = nonPerturbedNormal;
#include <normal_fragment_maps>`)}function jp(i){i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
      #include <opaque_fragment>`)}var $p=[4347,4370,4372,6431,4374,4376,4267,4259,4250,4241,4232,4223,4215,4205],$o=4,Gs={hood:.16,meatus:.42,introitus:.72};function Vu(i,e){let t=new Dn($p.map(f=>new F(0,i[f*3+1],i[f*3+2]))),n=0,s=t.getPoints(($p.length-1)*$o),r=s.map(({y:f,z:u},d)=>(n+=d?s[d].distanceTo(s[d-1]):0,{y:f,z:u,distance:n})),o=r[$o],a=r[4*$o],c=r[7*$o],l=r[11*$o],h=Math.max(.035,a.distance-o.distance);return(f,u,d,g)=>{let y=f/(h*.34);if(Math.abs(y)>3.8||u<a.y-.06||u>r.at(-1).y+.04)return g.set(Math.sign(f)*5,4,4,0);let m=1/0,p=0;for(let C=1;C<r.length;C++){let v=r[C-1],S=r[C],_=S.y-v.y,E=S.z-v.z,A=ge.clamp(((u-v.y)*_+(d-v.z)*E)/Math.max(1e-9,_*_+E*E),0,1),P=(u-v.y-A*_)**2+(d-v.z-A*E)**2;P<m&&(m=P,p=ge.lerp(v.distance,S.distance,A))}let b=(p-o.distance)/h,M=(p-c.distance)/Math.max(.018,h*.31),x=((p-l.distance)/.042)**2+(y/1.3)**2,T=Math.exp(-x-m/.0012),w=Math.abs(y)+Math.max(0,Math.sqrt(m)-.023)*83;return g.set(Math.sign(f)*w,e<.5?b:4,M,T)}}var Jo=ge.smoothstep,Gi=(i,e)=>Math.exp(-(i*i+e*e));function Jp({x:i,y:e,z:t}){let n=ge.clamp(e,0,1),s=Math.sin(Math.PI*n),r=Jo(e,-.28,.03)*(1-Jo(e,.95,1.23)),o=Math.abs(i+.018*Math.sin(e*6.4)),a=Gi((o-.56*s)/.27,(e-.48)/.43),c=.11+.035*s,l=(.016*Math.sin(27*e+1.6*Math.sign(i))+.013*Math.sin(14*e))*s,h=Gi((o-(.1+.18*s+l))/c,(e-.5)/.35),f=Gi((o-.07)/.19,(e-Gs.hood)/.103),u=Gi(i/.084,(e-.24)/.061),d=Gi(i/(.23+.06*s),(e-.53)/.3),g=Gi(i/.058,(e-Gs.meatus)/.047),y=Gi(i/.148,(e-Gs.introitus)/.124),m=(1-Jo(o,.94,1.52))*r*(.0044*a+.004*h+.0023*f+85e-5*u-.0023*d-.0012*g-.0052*y),p=Math.hypot(i,t*1.16),b=Math.atan2(t*1.16,i),M=Gi((i-.018*Math.sin(5*t))/.117,t/.256),x=Gi((p-.251)/.151,0),T=(.62+.38*Math.cos(8*b+.52*Math.sin(3*b)+2.3*p))**2,w=x*T*(1-Jo(p,.59,.96)),C=(1-Jo(p,.65,1.22))*(75e-5*x+.00125*w-.0048*M);return m+C}function Wb(i,e,t,n,s,r){switch((n>=0?1:0)|(s>=0?2:0)|(r>=0?4:0)){case 1:return[i,n,t,n,e,t];case 2:return[e,s,i,s,t,i];case 4:return[t,r,e,r,i,e];case 3:return[n,e,s,i,n,t,n,s,t];case 6:return[s,t,r,e,s,i,s,r,i];case 5:return[r,i,n,t,r,e,r,n,e];case 7:return[i,n,r,n,e,s,r,s,t,n,s,r];default:return[i,e,t]}}var Gu=(i,e)=>i<e?i+"/"+e:e+"/"+i;function Kp(i,e,t,n,s){let r=t.length,o=Array.from(t),a=Vu(n,0),c=new F,l=new F,h=new at,f=o.map(B=>new F().fromArray(n,B*3)),u=[1817,8489].map(B=>new F().fromArray(n,B*3)),d=Au.map(B=>new F().fromArray(n,B*3)),g=u[0].distanceTo(u[1])*.84,y=[],m=new Set,p=new Map,b=new Map,M=n.length/3,x=Array.from({length:e.length/3},(B,V)=>({offset:3*V,indices:[e[3*V],e[3*V+1],e[3*V+2]]}));function T(B,V){let X=Gu(B,V);if(!p.has(X)){let J=Gu(o[B],o[V]);b.has(J)||b.set(J,M++);let ne=o.length;p.set(X,ne),o.push(b.get(J)),f.push(f[B].clone().lerp(f[V],.5)),y.push([B,V])}return p.get(X)}let w=i.getAttribute("uv");function C(B){let V=w.getX(B),X=w.getY(B);return V>.723&&V<.992&&X>.388&&X<.646}let v=[[2.8,2.4,g],[1.62,1.5,.63*g],[.94,.98,.065],[.57,.67,.025],[0,0,.013]];for(let[B,V,X]of v){for(let{indices:[J,ne,K]}of x){c.copy(f[J]).add(f[ne]).add(f[K]).multiplyScalar(1/3),a(c.x,c.y,c.z,h);let Q=B>0&&Math.abs(h.x)<=B&&(h.y>-.26&&h.y<1.23||Math.abs(h.z)<V),ae=X<=.065?d:u,O=X>0&&ae.some(we=>we.distanceToSquared(c)<X**2),ke=X===g&&C(J)&&C(ne)&&C(K);!Q&&!O&&!ke||(T(J,ne),T(ne,K),T(K,J))}x=x.flatMap(({offset:J,indices:[ne,K,Q]})=>{let ae=(R,H)=>b.has(Gu(o[R],o[H]))?T(R,H):-1,O=ae(ne,K),ke=ae(K,Q),we=ae(Q,ne);if(O<0&&ke<0&&we<0)return[{offset:J,indices:[ne,K,Q]}];m.add(J);let N=Wb(ne,K,Q,O,ke,we);return Array.from({length:N.length/3},(R,H)=>({offset:J,indices:N.slice(3*H,3*H+3)}))})}let S=Uint32Array.from(x.flatMap(B=>B.indices)),_=Uint32Array.from(x,B=>B.offset),E=x.filter(B=>m.has(B.offset)).flatMap(B=>B.indices),A=new Set(E);for(let[B,V]of Object.entries(i.attributes)){let X=new V.array.constructor(o.length*V.itemSize);X.set(V.array),i.setAttribute(B,new pt(X,V.itemSize,V.normalized))}let{uv:P,skinIndex:I,skinWeight:L}=i.attributes,D=new Map,U=[];for(let B=0;B<r;B++){if(!D.has(o[B])){let V=new Map;for(let X=0;X<4;X++)V.set(I.getComponent(B,X),(V.get(I.getComponent(B,X))??0)+L.getComponent(B,X));D.set(o[B],V)}U.push(D.get(o[B]))}y.forEach(([B,V],X)=>{let J=r+X;P.setXY(J,(P.getX(B)+P.getX(V))*.5,(P.getY(B)+P.getY(V))*.5);let ne=new Map;for(let K of[B,V])for(let[Q,ae]of U[K])ne.set(Q,(ne.get(Q)??0)+ae*.5);U.push(ne)});let z=s.findIndex(B=>B.endsWith(":Hips")),G=s.findIndex(B=>B.endsWith(":LeftUpLeg")),W=s.findIndex(B=>B.endsWith(":RightUpLeg")),Z=Math.max(.75,(n[4370*3+2]-n[4374*3+2])/.068),oe=n[4374*3+1],pe=new Set([...A].map(B=>o[B]));for(let B=0;B<o.length;B++){let V=f[B],X=Math.abs(V.x)/Z,J=(V.y-oe)/Z,ne=(1-ge.smoothstep(X,.057,.133))*ge.smoothstep(J,-.113,-.043)*(1-ge.smoothstep(J,.05,.116));pe.has(o[B])&&A.add(B);let Q=V.y<u[0].y-g&&X<.105;if(!Q&&ne<.001&&B<r)continue;let ae=new Map(U[B]);a(V.x,V.y,V.z,h);let O=Q?(1-ge.smoothstep(Math.abs(h.x),.24,1.6))*Math.max(1-ge.smoothstep(Math.abs(h.y-.53),.45,1.06),1-ge.smoothstep(Math.abs(h.z),.62,1.54)):0,ke=(1-ge.smoothstep(J-.6*X,-.077,.042))*ge.smoothstep(X,.008,.073)*(1-.76*O),we=Math.max(.92*ne,.86*O),N=V.x>=0?G:W;for(let[q,ee]of ae)ae.set(q,ee*(1-we));we>0&&(ae.set(z,(ae.get(z)??0)+we*(1-ke)),ae.set(N,(ae.get(N)??0)+we*ke));let R=[...ae].sort((q,ee)=>ee[1]-q[1]||q[0]-ee[0]).slice(0,4),H=R.reduce((q,[,ee])=>q+ee,0);for(let q=0;q<4;q++)I.setComponent(B,q,R[q]?.[0]??0),L.setComponent(B,q,(R[q]?.[1]??0)/H)}let Ae=d.map(B=>f.flatMap((V,X)=>Math.sign(V.x)===Math.sign(B.x)&&V.distanceToSquared(B)<.112**2?[X]:[]));for(let B of Ae)for(let V of B)A.add(V);let Te=x.filter(B=>B.indices.some(V=>A.has(V))).flatMap(B=>B.indices),j=new Float32Array(M*3),he=new Float32Array(o.length*3),me=new Map,Ue=new Map,Pe=new Float32Array(M),Ce=new Float32Array(M);for(let B of A){let V=f[B],X=o[B],J=Math.min(...u.map(ke=>ke.distanceTo(V))),ne=1-ge.smoothstep(J,.064,.103);a(V.x,V.y,V.z,h);let K=Math.abs(h.x),Q=(1-ge.smoothstep(K,.6,2.06))*ge.smoothstep(h.y,-.57,-.25)*(1-ge.smoothstep(h.y,.99,1.46)),ae=(1-ge.smoothstep(K,.49,1.88))*(1-ge.smoothstep(Math.abs(h.z),.86,2.16)),O=Math.max(Q,ae);!ne&&!O||(Ue.set(X,B),Pe[X]=Math.max(ne,O),Ce[X]=O)}for(let B=0;B<Te.length;B+=3)for(let V=0;V<3;V++){let X=o[Te[B+V]];if(!Pe[X])continue;me.has(X)||me.set(X,new Map);let J=me.get(X);for(let ne of[Te[B+(V+1)%3],Te[B+(V+2)%3]])J.set(o[ne],ne)}let Ke=new Float32Array(M*3);function Qe(B,V,X){let{position:J,normal:ne}=i.attributes,K=new F,Q=new F,ae=new F;for(let H=0;H<r;H++){let q=t[H]*3;he[3*H]=B[q],he[3*H+1]=B[q+1],he[3*H+2]=B[q+2]}y.forEach(([H,q],ee)=>{let de=r+ee;for(let le=0;le<3;le++)he[3*de+le]=(he[3*H+le]+he[3*q+le])*.5;K.fromBufferAttribute(J,H).lerp(l.fromBufferAttribute(J,q),.5),ae.set(0,0,0);for(let le of[H,q])c.fromBufferAttribute(ne,le),Q.copy(K).sub(l.fromBufferAttribute(J,le)),ae.addScaledVector(c,-.35*Q.dot(c));K.add(ae.clampLength(0,C(de)?65e-5:.0028)),J.setXYZ(de,K.x,K.y,K.z),ae.fromBufferAttribute(ne,H).lerp(l.fromBufferAttribute(ne,q),.5).normalize(),ne.setXYZ(de,ae.x,ae.y,ae.z)});let O=i.getAttribute("skinDetailCoord")??new pt(new Float32Array(o.length*4),4),ke=Vu(B,V);for(let H=0;H<o.length;H++)ke(he[3*H],he[3*H+1],he[3*H+2],h),O.setXYZW(H,h.x,h.y,h.z,h.w);for(let H=0;H<4;H++){for(let[q,ee]of me){let de=Ce[q];if(H>=2&&!de)continue;let le=Ue.get(q);c.fromBufferAttribute(J,le),ae.set(0,0,0);let te=0;for(let ce of ee.values()){l.fromBufferAttribute(J,ce).sub(c);let ye=1/Math.max(7e-4,l.length());ae.addScaledVector(l,ye),te+=ye}l.fromBufferAttribute(ne,le),l.multiplyScalar(ae.dot(l)*(.52+.2*de)*Pe[q]/te).clampLength(0,65e-5+.0013*de).toArray(Ke,q*3)}for(let q of A)Pe[o[q]]&&(H<2||Ce[o[q]])&&(c.fromBufferAttribute(J,q).add(l.fromArray(Ke,3*o[q])),J.setXYZ(q,c.x,c.y,c.z))}for(let H of A)c.fromBufferAttribute(J,H),h.fromBufferAttribute(O,H),c.addScaledVector(l.fromBufferAttribute(ne,H),Jp(h)),J.setXYZ(H,c.x,c.y,c.z);yp(i,Ae,he,B,V,X),i.setAttribute("skinDetailCoord",O),O.needsUpdate=!0,j.fill(0);let we=new F,N=new F;for(let H=0;H<Te.length;H+=3){let q=Te[H],ee=Te[H+1],de=Te[H+2];we.fromBufferAttribute(J,q),N.fromBufferAttribute(J,ee).sub(we).cross(l.fromBufferAttribute(J,de).sub(we));for(let le of[q,ee,de]){let te=o[le]*3;j[te]+=N.x,j[te+1]+=N.y,j[te+2]+=N.z}}for(let H of A)c.fromArray(j,o[H]*3).normalize(),ne.setXYZ(H,c.x,c.y,c.z);let R=i.getAttribute("papillaCoord");for(let H=0;H<2;H++){for(let[q,ee]of me){let de=Ue.get(q);c.fromBufferAttribute(ne,de);let le=Math.hypot(R.getX(de),R.getY(de)),te=R.getZ(de)>0?ge.smoothstep(le,.007,.015):1;ae.set(0,0,0);for(let ce of ee.values())ae.add(l.fromBufferAttribute(ne,ce));c.lerp(ae.normalize(),(.36+.12*Ce[q])*te*Pe[q]).normalize().toArray(Ke,q*3)}for(let q of A)Pe[o[q]]&&(c.fromArray(Ke,3*o[q]),ne.setXYZ(q,c.x,c.y,c.z))}J.needsUpdate=ne.needsUpdate=!0}function ut(B){y.forEach(([V,X],J)=>{for(let ne=0;ne<3;ne++)B[3*(r+J)+ne]=.5*(B[3*V+ne]+B[3*X+ne])})}return{indices:S,parents:_,fit:Qe,interpolateMorph:ut}}var Zn=(i,e,t)=>{let n=Math.max(0,Math.min(1,(i-e)/(t-e)));return n*n*(3-2*n)},Tc=i=>Math.exp(-i*i),qb={asian:.8,caucasian:.2,african:0},Hu=787,Wu=881;function Xb(i,e,t,n){let s=i.morphs.get(t);if(!s||!n)return;let r=s.scale*n;for(let o=0;o<s.idx.length;o++){let a=s.idx[o]*3;e[a]+=s.d[o*3]*r,e[a+1]+=s.d[o*3+1]*r,e[a+2]+=s.d[o*3+2]*r}}function Yb(i){let e=i.length/3,t=new Float32Array(e),n=i[Hu*3+1],s=i[Wu*3+1]-n;for(let r=0;r<e;r++){let o=i[r*3+1],a=Math.abs(i[r*3]);t[r]=Zn(o,n-.3*s,n-.08*s)*(1-Zn(a,.12,.16))}return t}function Zb(i){let e=i[Hu*3+1],t=i[Wu*3+1]-e,n=-1,s=-1e9;for(let r=0;r<i.length/3;r++){let o=r*3;Math.abs(i[o])>.004||i[o+1]<e+.03||i[o+1]>e+.12||i[o+2]>s&&(s=i[o+2],n=r)}return{my:e,tz:s,tipY:i[n*3+1],scale:t/.206}}function Qp(i,e){let t=Yb(e),n=1/3,s=new Float32Array(e.length);for(let l of["asian","caucasian","african"])Xb(i,s,`macro/${l}F`,qb[l]-n);let r=e[Hu*3+1],o=e[Wu*3+1]-r,a=[0,0,0],c=0;for(let l=0;l<e.length/3;l++){let h=l*3,f=e[h+1];f<r-.08*o||f>r+.04*o||Math.abs(e[h])>.12||(a[0]+=s[h],a[1]+=s[h+1],a[2]+=s[h+2],c++)}if(c)for(let l=0;l<3;l++)a[l]/=c;for(let l=0;l<e.length/3;l++){let h=t[l];if(!h)continue;let f=l*3;for(let u=0;u<3;u++)e[f+u]+=(s[f+u]-a[u])*h}Qb(e)}var jb={left:[14664,14628,14646,14610],right:[14700,14736,14718,14682]};function $b(i,e){let[t,n,s,r]=jb[e];return[(i[t*3]+i[n*3])/2,(i[s*3+1]+i[r*3+1])/2,(i[t*3+2]+i[n*3+2])/2]}var Jb=13380;function Kb(i,e){for(let t of["left","right"]){let[n,s,r]=$b(i,t);for(let o=0;o<Jb*3;o+=3){let a=(i[o]-n)/e*(t==="left"?1:-1),c=(i[o+1]-s)/e,l=(i[o+2]-r)/e;if(Math.abs(a)>17||c>2||c<-24||l<-2)continue;let h=Math.hypot(c,l);if(h<11.5)continue;let f=Tc(a/10.5)*(1-Zn(Math.abs(a),12,16)),u=Zn(c,-22,-12)*(1-Zn(c,-4.5,-1.5)),d=Zn(h,11.5,13)*(1-Zn(h,18,24)),g=.3*f*u*Math.max(d,Zn(c,-14,-9));if(!g)continue;let y=Math.cos(g),m=Math.sin(g);i[o+1]=s+(c*y+l*m)*e,i[o+2]=r+(l*y-c*m)*e}}}function Qb(i){let e=Zb(i),t=.001*e.scale;Kb(i,t);for(let n=0;n<i.length;n+=3){let s=i[n]/t,r=Math.abs(s),o=Math.sign(s),a=(i[n+1]-e.my)/t,c=(i[n+2]-e.tz)/t;if(a<-45||a>230||r>95)continue;let l=0,h=0,f=0,u=Zn(r,14,46),d=Tc((a-30)/34)*(1-Zn(a,72,96)),g=Zn(c,-125,-80);l-=o*.12*(r-10)*u*d*g;let y=Tc(r/26)*Tc((a-6)/22)*Zn(c,-75,-45);h-=2.2*y,f+=1*y,(l||h||f)&&(i[n]+=l*t,i[n+1]+=h*t,i[n+2]+=f*t)}}var e_=Object.values(Go),t_={gender:.5,age:.15,muscle:.5,weight:.5,height:.5,proportions:.5,cupSize:.5,firmness:.5,african:1/3,asian:1/3,caucasian:1/3,detail:{},skin:"young_caucasian_female",skinTint:"#ffffff",eyes:"brownlight",eyebrows:"eyebrow001",eyebrowColor:"#3b2a1e",eyelashes:"eyelashes01",hair:null,hairColor:"#3b2a1e",clothes:["female_casualsuit01","shoes01"]},n_={512:512,"1k":1024,"2k":2048},i_=i=>i>=2048?"2k":i>=1024?"1k":"512",s_=async i=>new Mo().loadAsync(i);function qu(i,e,t,n){let s=n?new Int16Array(t):new Uint16Array(t),r=0;for(let o=0;o<t;o++)r=r+(i[e+o]|i[e+t+o]<<8)&65535,s[o]=r;return s}function r_(i,e,t){let n=new Int16Array(t),s=0;for(let r=0;r<t;r++)s=s+i[e+r]&255,n[r]=s>127?s-256:s;return n}async function sm(i,e={}){let t=i.replace(/\/$/,""),n=e.fetch??(async w=>(await fetch(w)).arrayBuffer()),s=async w=>{let C=new Uint8Array(await n(w)),v=w.endsWith(".gz")&&C[0]===31&&C[1]===139?Wp(C):C;return v.buffer.slice(v.byteOffset,v.byteOffset+v.byteLength)},r=new Uint8Array(await n(`${t}/manifest.json`)),o="";for(let w=0;w<r.length;w+=8192)o+=String.fromCharCode(...r.subarray(w,w+8192));let a=JSON.parse(o),[c,l]=await Promise.all([s(`${t}/${a.shapes.file}`),s(`${t}/${a.body.file}`)]),h=new Uint8Array(c),f=a.vertexCount,u=a.shapes,d=new Float32Array(f*3);for(let w=0;w<3;w++){let C=qu(h,u.baseOffset+w*f*2,f,!1);for(let v=0;v<f;v++)d[v*3+w]=u.baseMin[w]+C[v]*u.baseScale[w]}let g=new Map;for(let w of u.morphs){let C=qu(h,w.offset,w.count,!1),v=new Int16Array(w.count*3),S=w.offset+w.count*2;for(let _=0;_<3;_++){let E=w.bits===8?r_(h,S,w.count):qu(h,S,w.count,!0);S+=w.count*(w.bits===8?1:2);for(let A=0;A<w.count;A++)v[A*3+_]=E[A]}g.set(w.name,{idx:C,d:v,scale:w.scale})}let y=e.loadTexture??s_,m=a.mobileTextures,p=e.textureFormat==="mobile"&&m?"mobile":"webp";e.textureFormat==="mobile"&&!m&&console.warn("humanforge: this asset package has no mobile texture pack (npm run build:mobile); using WebP");let b=(e.mobileBaseUrl??m?.baseUrl??`${t}/${m?.dir??"mobile"}`).replace(/\/$/,""),M=new Map,x=(w,C,v)=>{let S=p==="mobile"?m.files[w]:void 0;if(S){let _=Math.min(n_[C],S.max,v);return{url:`${b}/${w}_${i_(_)}.${S.ext}`,size:_}}return w.startsWith("skins/")?C==="2k"?{url:`${t}/${w}_2k.webp`,size:a.textureSizes.skin2k}:{url:`${t}/${w}_1k.webp`,size:a.textureSizes.skin1k}:{url:`${t}/${w}.webp`,size:v}},T=(w,C,v)=>{let{url:S,size:_}=x(w,C,v),E=M.get(S);return E||(E=y(S,_).then(A=>(A.colorSpace=/_[nr]$/.test(w)?"":tn,A.flipY=!1,A.needsUpdate=!0,A)),M.set(S,E),E.catch(()=>M.delete(S))),E};return{baseUrl:t,manifest:a,base:d,morphs:g,body:zu(l),loadTexture:y,fetchBinary:s,proxyCache:new Map,textureCache:M,textureFormat:p,resolveTexture:x,getTexture:T}}var Ec=i=>i.replace(/\.(webp|png|jpe?g)$/,"");var ci=i=>Math.min(1,Math.max(0,i));function o_(i){let e={},t=ci(i.gender);e["macro/sexF"]=Math.max(0,1-2*t),e["macro/sexM"]=Math.max(0,2*t-1);let n=(o,a,c)=>{let l=ci(o),[h,f]=l>=.5?[a,2*l-1]:[c,1-2*l];e[`macro/${h}F`]=(e[`macro/${h}F`]??0)+f*(1-t),e[`macro/${h}M`]=(e[`macro/${h}M`]??0)+f*t};n(i.muscle,"muscleUp","muscleDown"),n(i.weight,"weightUp","weightDown"),n(.5+(ci(i.height)-.5)*.36,"heightUp","heightDown"),n(i.proportions,"proportionsUp","proportionsDown"),n(i.cupSize,"cupUp","cupDown"),n(i.firmness,"firmUp","firmDown");let s=18+72*ci(i.age);if(s<25){let o=(25-s)/7;e["macro/ageYoungF"]=o*(1-t),e["macro/ageYoungM"]=o*t}else{let o=(s-25)/65;e["macro/ageOldF"]=o*(1-t),e["macro/ageOldM"]=o*t}let r=i.african+i.asian+i.caucasian||1;for(let o of["african","asian","caucasian"]){let a=i[o]/r;e[`macro/${o}F`]=a*(1-t),e[`macro/${o}M`]=a*t}return e}function a_(i,e,t){let n=Cc(i.body.attributes._MH),s=i.body.index,r=new Map;for(let a=0;a<s.length;a+=3)for(let c=0;c<3;c++){let l=n[s[a+c]];if(!t[l])continue;let h=r.get(l);h||r.set(l,h=new Set),h.add(n[s[a+(c+1)%3]]),h.add(n[s[a+(c+2)%3]])}let o=e.slice();for(let a=0;a<7;a++){o.set(e);for(let[c,l]of r){let h=t[c]/l.size,f=3*c+2,u=0;for(let d of l)u+=o[3*d+2]-o[f];e[f]+=h*u}}}function em(i,e,t=new Float32Array(i.base.length)){t.set(i.base);let n=(m,p)=>{let b=i.morphs.get(m);if(!b||Math.abs(p)<1e-4)return;let M=b.scale*p;for(let x=0;x<b.idx.length;x++){let T=b.idx[x]*3;t[T]+=b.d[x*3]*M,t[T+1]+=b.d[x*3+1]*M,t[T+2]+=b.d[x*3+2]*M}};for(let[m,p]of Object.entries(o_(e)))n(m,p);for(let m of jo){let p=e.detail[m.id]??0;m.id==="hips"&&p>0&&(jo.find(M=>M.id==="buttocks").pos.forEach(M=>n(M,p*.65)),p*=.62),p>0?m.pos.forEach(b=>n(b,p)):p<0&&m.neg.forEach(b=>n(b,-p))}let s=1-ci(e.gender),r=Math.max(-1,Math.min(1,e.detail.breastSize??0))*s,o=Math.max(0,e.detail.bustExpansion??0)*s,{bustWidth:a=0,bustUpper:c=0,bustLift:l=0,bustDepth:h=0,bustFlare:f=0,bustSpacing:u=0,bustAngle:d=0,bustAsymmetry:g=0}=e.detail,y=a||c||l||h||f||u||d||g;if(r>0&&n("macro/cupUpF",r),r<0||o||s&&y){let m=[1817,8489].map(S=>t.slice(S*3,S*3+3)),p=(m[1][0]-m[0][0])*.5,b=Math.max(.6,Math.min(1.4,1-2.8*l-.9*c)),M=o/(p+o)*b,x=r<0?i.morphs.get("macro/cupDownF"):void 0,T=o?new Float32Array(t.length/3):null,w=S=>{let _=ci(S);return _*_*(3-2*_)},C=(S,_)=>{let[E,A,P]=m[t[S]<0?0:1],I=(t[S]-E)/(1.18*p),L=(t[S+1]-A-.13*p)/(.98*p),D=Math.min(0,(t[S+2]-P)/(1.05*p));if(_){let G=(t[S+1]-A)/p,W=(t[S]-E)/p*Math.sign(E),Z=W<0?.78:1.08,oe=G<0?.73:1.11,pe=Math.hypot(W/Z,G/oe);return w((1-pe)/.84)*w(1+D)}let U=ci(1-I*I-L*L-D*D),z=ci((Math.abs(t[S])/p-.22)/.58);return U*U*(3-2*U)*z*z*(3-2*z)},v=x&&Float32Array.from(x.idx,S=>C(S*3,!1));if(o||y)for(let S=0;S<t.length;S+=3){let _=p*C(S,!0);if(!_&&!o)continue;let E=t[S]<0?0:1,A=(t[S]-m[E][0])/p,P=E?1:-1,I=(t[S+1]-m[E][1])/p;if(o){let D=A*P,U=(t[S+2]-m[E][2])/p,z=-.52*M,G=.88+(.17+.1*M)*w((D+.24)/.64),W=.82+.45*w((I-z+.12)/.64),Z=Math.hypot((D-.045*M)/G,(I-z)/W),oe=w((D+.78)/.21)*w((1.08-D)/.2)*w((I+.98)/.39)*w((1.11-I)/.36)*w((U+1.05)/.27),pe=w((1-Z)/.38)*oe,Ae=Math.sqrt(Math.max(0,1-Z**4));t[S+2]+=.22*o*pe*Ae,T&&(T[S/3]=.16*w(o/.066)*oe)}let L=_*s*(1+.35*Math.min(0,r));t[S]+=L*(P*u+A*(a-f*I)),t[S+1]+=L*(l-P*g*.5),t[S+2]+=L*(h+c*I+P*(d*A+g))}if(x&&v){let S=x.scale*Math.abs(r)*.65;for(let _=0;_<x.idx.length;_++){let E=x.idx[_]*3,A=S*v[_];for(let P=0;P<3;P++)t[E+P]+=x.d[3*_+P]*A}}T&&a_(i,t,T)}return t}function l_(i,e){let t=i.morphs.get(e);if(!t)return null;let n=new Float32Array(i.base.length);for(let s=0;s<t.idx.length;s++){let r=t.idx[s]*3;n[r]=t.d[s*3]*t.scale,n[r+1]=t.d[s*3+1]*t.scale,n[r+2]=t.d[s*3+2]*t.scale}return n}var Lt=new F,bs=new F,tm=new F,Cc=i=>i.array instanceof Uint16Array?i.array:Uint16Array.from(i.array);function nm(i,e,t){let n=new wt,s=i.attributes.POSITION.array.length/3;return n.setAttribute("position",new pt(new Float32Array(s*3),3)),n.setAttribute("normal",new pt(new Float32Array(s*3),3)),n.setAttribute("uv",new pt(Nr(i.attributes.TEXCOORD_0),2)),n.setAttribute("skinIndex",new pt(Cc(i.attributes[e]),4)),n.setAttribute("skinWeight",new pt(Nr(i.attributes[t]),4)),n.setIndex(new pt(i.index,1)),i.attributes.COLOR_0&&n.setAttribute("color",new pt(Nr(i.attributes.COLOR_0),i.attributes.COLOR_0.itemSize)),n}function c_(i,e,t){let n=new Map,s=[];for(let r=0;r<i.length/3;r++){let o="";for(let c=0;c<3;c++)o+=`${i[r*3+c]},${Math.round(e[r*3+c]*1e4)},${Math.round(t[r*3+c]*1e5)},`;let a=n.get(o);a===void 0?n.set(o,r):s.push(r,a)}return Uint32Array.from(s)}function im(i){i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
	diffuseColor.rgb *= mix(0.35, 1.0, smoothstep(0.05, 0.85, diffuseColor.a));`)},i.customProgramCacheKey=()=>"humanforge-hair"}var Rc=class{group=new In;pkg;body;skeleton;mh;baseIndex;pelvicMesh;positions;proxies=new Map;config={...t_};exprNames;legacyMorphs=0;exprDeltas;skinMat;get faceProfile(){return this.config.faceProfile}version=0;textureSize="2k";anisotropy=4;normalMaps=!0;constructor(e){this.pkg=e;let t=nm(e.body,"JOINTS_0","WEIGHTS_0");this.mh=Cc(e.body.attributes._MH),this.baseIndex=e.body.index;let n=e.manifest.bones.map(r=>Object.assign(new vr,{name:r.name}));this.pelvicMesh=Kp(t,this.baseIndex,this.mh,e.base,n.map(r=>r.name)),e.manifest.bones.forEach((r,o)=>{r.parent>=0&&n[r.parent].add(n[o])}),this.skeleton=new co(n),this.skinMat=new os({roughness:1,specularIntensity:.65}),this.skinMat.userData.softIvory={value:0},this.skinMat.userData.yunaSkin={value:0},this.skinMat.userData.yunaDetail={value:null},this.skinMat.userData.hairTint={value:new He(2759960)},this.skinMat.normalScale.setScalar(.32),this.body=new mn(t,this.skinMat),this.body.name="body",this.body.frustumCulled=!1,this.body.add(n[0]),this.group.add(this.body),this.positions=new Float32Array(e.base.length);let s=new Set([...Object.keys(e.manifest.expressions),"eye-left-closure","eye-right-closure","mouth-corner-puller","mouth-pursing","mouth-open","eye-left-slit","eye-right-slit","eyebrows-left-down","eyebrows-right-down","mouth-depression","eyebrows-left-inner-up","eyebrows-right-inner-up","mouth-compression"]);this.exprNames=[...s].filter(r=>e.morphs.has(`expr/${r}`)),this.legacyMorphs=this.exprNames.filter(r=>!["eyebrows-left-inner-up","eyebrows-right-inner-up","mouth-compression"].includes(r)).length,this.exprDeltas=this.exprNames.map(r=>l_(e,`expr/${r}`)),this.attachMorphs(t,(r,o)=>r<this.mh.length?this.mh[r]*3+o:-1);for(let r of t.morphAttributes.position??[])this.pelvicMesh.interpolateMorph(r.array);this.body.updateMorphTargets(),this.body.morphTargetDictionary=Object.fromEntries(this.exprNames.map((r,o)=>[this.alias(r),o]))}get bones(){return this.skeleton.bones}get bodySurface(){return{mesh:this.body,indices:this.pelvicMesh.indices}}fitClothProfile(e){let t=this.config.detail.clothProfile??0;if(!t)return;let n=e.geometry.getAttribute("position"),s=new Float32Array(n.count);for(let r of[1817,8489]){let o=Lt.fromArray(this.positions,r*3);for(let a=0;a<n.count;a++){let c=(n.getX(a)-o.x)/.038,l=(n.getY(a)-o.y)/.038,h=(n.getZ(a)-o.z)/.055,f=1-c*c-l*l-h*h;f>0&&(s[a]=t*.003*f*f,n.setZ(a,n.getZ(a)+s[a]))}}return s}relaxBustFabric(e){let t=ci(this.config.detail.breastSize??0);if(!t)return;let n=e.geometry,s=n.getAttribute("position"),r=n.getIndex(),o=Lt.fromArray(this.positions,8489*3),a=Math.abs(o.x),c=Uint32Array.from({length:s.count},(d,g)=>g),l=n.userData.normalSeams;if(l)for(let d=0;d<l.length;d+=2)c[l[d]]=l[d+1];let h=new Float32Array(s.count);for(let d=0;d<s.count;d++){let g=(Math.abs(s.getX(d))-a)/(1.2*a),y=(s.getY(d)-o.y)/(1.15*a),m=Math.min(0,(s.getZ(d)-o.z)/(1.25*a)),p=Math.max(0,1-g*g-y*y-m*m);h[d]=t*p*p}let f=new Float32Array(s.count),u=new Float32Array(s.count);for(let d=0;d<3;d++){f.fill(0),u.fill(0);for(let g=0;g<r.count;g+=3)for(let y=0;y<3;y++){let m=r.getX(g+y),p=r.getX(g+(y+1)%3);if(!h[m]&&!h[p])continue;let b=1/Math.max(.001,Math.hypot(s.getX(m)-s.getX(p),s.getY(m)-s.getY(p),s.getZ(m)-s.getZ(p)));f[c[m]]+=b*s.getZ(p),u[c[m]]+=b,f[c[p]]+=b*s.getZ(m),u[c[p]]+=b}for(let g=0;g<s.count;g++){let y=c[g];if(h[g]&&u[y]){let m=s.getZ(g);s.setZ(g,m+h[g]*Math.max(0,f[y]/u[y]-m))}}}return h}updateGarmentNormals(e){let t=e.geometry;t.computeVertexNormals();let n=t.userData.normalSeams;if(!n)return;let s=t.getAttribute("normal");for(let r=0;r<n.length;r+=2){let o=n[r+1];Lt.fromBufferAttribute(s,o).add(bs.fromBufferAttribute(s,n[r])),s.setXYZ(o,Lt.x,Lt.y,Lt.z)}for(let r=0;r<n.length;r+=2)Lt.fromBufferAttribute(s,n[r+1]).normalize(),s.setXYZ(n[r+1],Lt.x,Lt.y,Lt.z),s.setXYZ(n[r],Lt.x,Lt.y,Lt.z)}alias(e){return this.pkg.manifest.expressions[e]??e}attachMorphs(e,t,n){if(!this.exprDeltas.length)return;let s=e.getAttribute("position").count;e.morphAttributes.position=this.exprDeltas.map(r=>{let o=new Float32Array(s*3);for(let a=0;a<s;a++)for(let c=0;c<3;c++)o[a*3+c]=n?n.w[a*3]*r[n.r[a*3]*3+c]+n.w[a*3+1]*r[n.r[a*3+1]*3+c]+n.w[a*3+2]*r[n.r[a*3+2]*3+c]:r[t(a,c)]??0;return new pt(o,3)}),e.morphTargetsRelative=!0}async setConfig(e){let t=this.config,n=this.config={...t,...e,detail:{...t.detail,...e.detail??{}}},s=++this.version,r=new Map;r.set("eyes","eyes-high-poly"),n.eyebrows&&r.set("eyebrows",`eyebrows-${n.eyebrows}`),n.eyelashes&&r.set("eyelashes",`eyelashes-${n.eyelashes}`),r.set("teeth","teeth-teeth_base"),r.set("tongue","tongue-tongue01");let o=p=>this.pkg.manifest.proxies.find(b=>b.kind==="clothes"&&b.id===p);n.hair&&!n.clothes.some(p=>o(p)?.hidesHair)&&r.set("hair",`hair-${n.hair}`),n.clothes.forEach(p=>r.set(`clothes:${p}`,`clothes-${p}`));let a=[...r.entries()].map(async([p,b])=>{let M=this.proxies.get(p);return M&&`${M.meta.kind}-${M.meta.id}`===b?null:[p,await this.loadProxy(b)]}),c=this.pkg.manifest.textureSizes,l=this.texture(`skins/${n.skin}`,c.skin2k),h=this.texture(`eyes/${n.eyes}`,c.eyes),[f,u,d,g,y,m]=await Promise.all([Promise.all(a),l,h,this.skinPores(),this.texture("textures/skin-regions_r",512),n.skinDetail?this.texture(n.skinDetail,2048):null]);if(s===this.version){for(let p of[...this.proxies.keys()])r.has(p)||this.removeProxy(p);for(let p of f)!p||!p[1]||(this.removeProxy(p[0]),this.proxies.set(p[0],p[1]),this.group.add(p[1].mesh),p[1].soft&&this.group.add(p[1].soft));this.skinMat.map!==u&&(this.skinMat.map||(this.skinMat.needsUpdate=!0),this.skinMat.map=u),(!!this.skinMat.normalMap!=!!g||!this.skinMat.roughnessMap)&&(this.skinMat.needsUpdate=!0),this.skinMat.normalMap=g,this.skinMat.roughnessMap=y,this.skinMat.color.set(n.skinTint),this.skinMat.userData.softIvory.value=n.softIvory?1:0,m&&m.colorSpace!==""&&(m.colorSpace="",m.needsUpdate=!0),this.skinMat.userData.yunaSkin.value=m?1:0,this.skinMat.userData.yunaDetail.value=m,this.skinMat.normalScale.setScalar(m?.11:n.softIvory?.13:.32);for(let[p,b]of this.proxies){let M=b.mesh.material;p==="hair"&&(M.color.set(n.hairColor),b.soft?.material?.color.set(n.hairColor)),p==="eyebrows"&&(M.color.set(n.faceProfile==="yuna"?"#1a110c":n.eyebrowColor),M.opacity=n.faceProfile==="yuna"?.92:1),p==="eyelashes"&&(M.color.set(n.faceProfile==="yuna"?"#140d09":"#ffffff"),M.opacity=n.faceProfile==="yuna"?.85:1),p==="eyes"&&M.map!==d&&(M.map||(M.needsUpdate=!0),M.map=d),b.meta.kind==="clothes"&&b.meta.tintable&&M.color.set(n.garmentColors?.[Xp(b.meta.id).slot]??b.meta.color??"#ffffff")}this.reshape()}}getConfig(){return this.config}async reloadTextures(){let e=this.config,t=this.pkg.manifest.textureSizes,n=this.version,[s,r,o,a]=await Promise.all([this.texture(`skins/${e.skin}`,t.skin2k),this.texture(`eyes/${e.eyes}`,t.eyes),this.skinPores(),this.texture("textures/skin-regions_r",512)]),c=await Promise.all([...this.proxies.values()].map(async l=>[l,l.meta.texture?await this.texture(Ec(l.meta.texture),l.meta.textureSize):null,l.meta.normalTexture&&this.normalMaps?await this.texture(Ec(l.meta.normalTexture),1024):null]));if(n===this.version){this.skinMat.map=s,!!this.skinMat.normalMap!=!!o&&(this.skinMat.needsUpdate=!0),this.skinMat.normalMap=o,this.skinMat.roughnessMap=a;for(let[l,h,f]of c)for(let u of[l.mesh.material,l.soft?.material].filter(Boolean)){let d=!!u.normalMap!=!!f;if(l.meta.tileable)for(let g of[h,f])g&&g.wrapS!==ti&&(g.wrapS=g.wrapT=ti,g.needsUpdate=!0);l.meta.kind==="eyes"?u.map=r:h&&(u.map=h),u.normalMap=f,d&&(u.needsUpdate=!0)}}}setExpression(e,t){let n=this.exprNames.findIndex(s=>s===e||this.alias(s)===e);if(!(n<0))for(let s of[this.body,...[...this.proxies.values()].map(r=>r.mesh)])s.morphTargetInfluences&&n<s.morphTargetInfluences.length&&(s.morphTargetInfluences[n]=t)}get expressionNames(){return this.exprNames.map(e=>this.alias(e))}setMood(e,t=1,n){let s=Yp(e,t,n);for(let r of this.expressionNames)this.setExpression(r,s[r]??0)}async skinPores(){if(!this.normalMaps)return null;let e=await this.texture("textures/skin-pores_n",256);return e.wrapS!==ti&&(e.wrapS=e.wrapT=ti,e.repeat.set(32,32),e.needsUpdate=!0),e}texture(e,t){return this.pkg.getTexture(e,this.textureSize,t).then(n=>(n.anisotropy!==this.anisotropy&&(n.anisotropy=this.anisotropy,n.needsUpdate=!0),n))}async loadProxy(e){let t=this.pkg.manifest.proxies.find(m=>`${m.kind}-${m.id}`===e);if(!t)return null;let n=this.pkg.proxyCache.get(e);n||(n=this.pkg.fetchBinary(`${this.pkg.baseUrl}/${t.file}`).then(zu),this.pkg.proxyCache.set(e,n));let[s,r,o]=await Promise.all([n,t.texture?this.texture(Ec(t.texture),t.textureSize):null,t.normalTexture&&this.normalMaps?this.texture(Ec(t.normalTexture),1024):null]),a=nm(s,"_JOINTS","_WEIGHTS"),c=Cc(s.attributes._REFS),l=Nr(s.attributes._REFW),h=Nr(s.attributes._OFFS),f={map:r,normalMap:o,metalness:0,roughness:t.roughness??(t.kind==="hair"?.55:.8),side:t.doubleSided?It:ei,vertexColors:!!a.getAttribute("color")},u=t.kind==="eyes"?new os({...f,roughness:.42,specularIntensity:.25,clearcoat:.6,clearcoatRoughness:.14}):new qt(f);if(t.kind==="eyes"&&(u.onBeforeCompile=jp),t.tileable)for(let m of[r,o])m&&m.wrapS!==ti&&(m.wrapS=m.wrapT=ti,m.needsUpdate=!0);let d;if(t.kind==="hair"){u.alphaTest=.5,u.alphaToCoverage=!0,u.side=It,im(u);let m=u.clone();im(m),m.alphaTest=.04,m.alphaToCoverage=!1,m.transparent=!0,m.depthWrite=!1,d=new mn(a,m),d.name=`${e}-tips`,d.userData.softPass=!0,d.frustumCulled=!1,d.renderOrder=3}else t.transparent&&(u.transparent=!0,u.depthWrite=!1);let g=new mn(a,u);g.name=e,g.frustumCulled=!1,g.renderOrder=t.transparent?2+t.zDepth/100:0,["eyebrows","eyelashes","teeth","tongue"].includes(t.kind)&&(this.attachMorphs(a,()=>0,{r:c,w:l}),g.updateMorphTargets(),g.morphTargetDictionary=this.body.morphTargetDictionary,g.morphTargetInfluences=[...this.body.morphTargetInfluences??[]]);let y=t.kind==="clothes"?c_(c,l,h):void 0;return y?.length&&(a.userData.normalSeams=y),{meta:t,mesh:g,soft:d,refs:c,refw:l,offs:h}}removeProxy(e){let t=this.proxies.get(e);t&&(this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose(),t.soft&&(this.group.remove(t.soft),t.soft.material.dispose()),this.proxies.delete(e))}reshape(){let e=em(this.pkg,this.config,this.positions);this.config.faceProfile==="yuna"&&Qp(this.pkg,e);let t=this.pkg.manifest,n=0;for(let v of t.groundVerts)n+=e[v*3+1];n/=t.groundVerts.length;for(let v=1;v<e.length;v+=3)e[v]-=n;let s=4121*3,r=e[s],o=e[s+1];for(let v of[4121,4120,4116,4117,4118,4119,10762,10763,10764]){let S=v*3,_=((e[S]-r)/.0055)**2+((e[S+1]-o)/.008)**2;e[S+2]-=.008*Math.exp(-_)}let a=this.body.geometry,c=a.getAttribute("position"),l=this.mh;for(let v=0;v<l.length;v++)c.setXYZ(v,e[l[v]*3],e[l[v]*3+1],e[l[v]*3+2]);c.needsUpdate=!0;let h=new Uint8Array(t.vertexCount);for(let v of this.proxies.values())v.meta.kind!=="clothes"&&v.meta.deleteVerts?.forEach(([S,_])=>h.fill(1,S,_+1));let f=this.baseIndex,u=[],d=new Float32Array(e.length);for(let v=0;v<f.length;v+=3){let S=l[f[v]],_=l[f[v+1]],E=l[f[v+2]];Lt.fromArray(e,S*3),bs.fromArray(e,_*3).sub(Lt),tm.fromArray(e,E*3).sub(Lt),bs.cross(tm);for(let A of[S,_,E])d[A*3]+=bs.x,d[A*3+1]+=bs.y,d[A*3+2]+=bs.z}let{indices:g,parents:y}=this.pelvicMesh;for(let v=0;v<y.length;v++){let S=y[v];!h[l[f[S]]]&&!h[l[f[S+1]]]&&!h[l[f[S+2]]]&&u.push(g[3*v],g[3*v+1],g[3*v+2])}a.setIndex(u);let m=a.getAttribute("normal"),p=this.config.detail.bustExpansion??0,b=d;if(p>0){b=d.slice();let v=[],S=[],_=e[8489*3+1];for(let A=0;A<e.length;A+=3)Math.abs(e[A+1]-_)<.17&&Math.abs(e[A])<.24&&e[A+2]>.06&&v.push(A);for(let A=0;A<f.length;A+=3){let P=l[f[A]]*3;if(Math.abs(e[P+1]-_)>.21||Math.abs(e[P])>.29||e[P+2]<.02)continue;let I=l[f[A+1]]*3,L=l[f[A+2]]*3;S.push(P,I,I,L,L,P)}let E=new Float32Array(e.length);for(let A of v)Lt.fromArray(b,A).normalize().toArray(b,A);for(let A=0;A<7;A++){E.fill(0);for(let P=0;P<S.length;P+=2){let I=S[P],L=S[P+1];for(let D=0;D<3;D++)E[I+D]+=b[L+D]}for(let P of v){let I=ci(p/.105)*ci((e[P+2]-.065)/.06);Lt.fromArray(b,P).lerp(bs.fromArray(E,P).normalize(),.62*I).normalize().toArray(b,P)}}}for(let v=0;v<l.length;v++)Lt.fromArray(b,l[v]*3).normalize(),m.setXYZ(v,Lt.x,Lt.y,Lt.z);this.pelvicMesh.fit(e,this.config.gender,e_[this.config.detail.papillaProfile]??Go.Flat),m.needsUpdate=!0,a.computeBoundingSphere();let M=this.config.detail.bustExpansion>0&&this.config.clothes.includes("female_casualsuit01")?em(this.pkg,{...this.config,detail:{...this.config.detail,breastSize:0,bustExpansion:0}}):null;for(let v of this.proxies.values()){let S=v.meta.scale.map(([D,U,z],G)=>Math.abs(e[D*3+G]-e[U*3+G])/z),_=v.mesh.geometry,E=_.getAttribute("position"),A=v.refs,P=v.refw,I=v.offs,L=M&&v.meta.id==="female_casualsuit01"?new Float32Array(E.count*3):null;_.userData.pattern=L;for(let D=0;D<E.count;D++){let U=A[D*3]*3,z=A[D*3+1]*3,G=A[D*3+2]*3,W=P[D*3],Z=P[D*3+1],oe=P[D*3+2];if(L&&M)for(let pe=0;pe<3;pe++)L[D*3+pe]=W*M[U+pe]+Z*M[z+pe]+oe*M[G+pe]+I[D*3+pe]*S[pe]-(pe===1?n:0);E.setXYZ(D,W*e[U]+Z*e[z]+oe*e[G]+I[D*3]*S[0],W*e[U+1]+Z*e[z+1]+oe*e[G+1]+I[D*3+1]*S[1],W*e[U+2]+Z*e[z+2]+oe*e[G+2]+I[D*3+2]*S[2])}if(v.meta.kind==="clothes"&&v.meta.deleteVerts?.length){let D=new Uint8Array(t.vertexCount);for(let[U,z]of v.meta.deleteVerts)D.fill(1,U,z+1);for(let U=0;U<E.count;U++){Lt.set(0,0,0);for(let z=0;z<3;z++){let G=U*3+z,W=A[G];D[W]&&Lt.addScaledVector(bs.fromArray(d,W*3).normalize(),P[G])}E.setXYZ(U,E.getX(U)+.012*Lt.x,E.getY(U)+.012*Lt.y,E.getZ(U)+.012*Lt.z)}}if(v.meta.kind==="hair"&&this.config.longBob){_.computeBoundingBox();let D=_.boundingBox,U=D.max.y,z=U-(U-D.min.y)*.48;for(let G=0;G<E.count;G++){let W=Math.max(0,z-E.getY(G));E.setY(G,E.getY(G)-.95*W)}}E.needsUpdate=!0,this.updateGarmentNormals(v.mesh),_.computeBoundingSphere()}let x=Array.from(this.proxies.values()).find(v=>v.meta.id==="shoes01");if(x){let v=x.mesh.geometry;v.computeBoundingBox();let S=v.boundingBox,_=S.max.y;for(let E of this.proxies.values())E===x||E.meta.kind!=="clothes"||(E.mesh.geometry.computeBoundingBox(),_=Math.min(_,E.mesh.geometry.boundingBox.min.y));if(_<S.max.y-.012){let E=v.getAttribute("position"),A=S.min.y+.32*(S.max.y-S.min.y),I=(Math.max(A+.008,_-.012)-A)/(S.max.y-A);for(let L=0;L<E.count;L++){let D=E.getY(L);D>A&&E.setY(L,A+(D-A)*I)}E.needsUpdate=!0,v.computeVertexNormals(),v.computeBoundingSphere()}}let T=(v,S)=>{S.set(0,0,0);for(let _ of v)S.x+=e[_*3],S.y+=e[_*3+1],S.z+=e[_*3+2];return S.divideScalar(v.length)},w=t.bones.map(v=>{let S=T(v.head,new F),_=T(v.tail,new F),E=new ct().setFromUnitVectors(new F(0,1,0),_.sub(S).normalize());return new qe().compose(S,E,new F(1,1,1))}),C=this.skeleton.bones;t.bones.forEach((v,S)=>{(v.parent<0?w[S].clone():w[v.parent].clone().invert().multiply(w[S])).decompose(C[S].position,C[S].quaternion,C[S].scale)}),this.group.updateMatrixWorld(!0),this.body.bind(this.skeleton);for(let v of this.proxies.values())v.mesh.bind(this.skeleton,this.body.bindMatrix),v.soft?.bind(this.skeleton,this.body.bindMatrix)}metrics(){let e=this.skeleton.bones.find(o=>/Head$/.test(o.name)),t=e?e.getWorldPosition(new F):new F(0,1.5,0),n=this.body.geometry,s=n.morphAttributes.position;s&&(n.morphAttributes.position=s.slice(0,this.legacyMorphs)),n.computeBoundingBox(),s&&(n.morphAttributes.position=s);let r=n.boundingBox;return{headY:t.y+.1,height:r.max.y}}dispose(){for(let e of[...this.proxies.keys()])this.removeProxy(e);this.body.geometry.dispose(),this.skinMat.dispose(),this.skeleton.dispose()}};var Xu={face:{reaction:"angry",pitch:288,breath:.19,length:.93,weight:1.16},scalp:{reaction:"startle",pitch:246,breath:.3,length:.76,weight:.94},neck:{reaction:"guard",pitch:274,breath:.37,length:1.04,weight:1.15},chest:{reaction:"guard",pitch:256,breath:.44,length:1.12,weight:1.06},abdomen:{reaction:"brace",pitch:189,breath:.56,length:1.21,weight:.94},back:{reaction:"startle",pitch:213,breath:.47,length:.81,weight:.82},hip:{reaction:"brace",pitch:208,breath:.26,length:1.01,weight:.82},glutes:{reaction:"smirk",pitch:229,breath:.24,length:.91,weight:.75},shoulder:{reaction:"startle",pitch:237,breath:.38,length:.74,weight:.78},upperArm:{reaction:"guard",pitch:225,breath:.31,length:.79,weight:.81},forearm:{reaction:"brace",pitch:216,breath:.29,length:.66,weight:.86},hand:{reaction:"startle",pitch:302,breath:.18,length:.62,weight:1.09},thigh:{reaction:"brace",pitch:203,breath:.43,length:1.02,weight:.89},lowerLeg:{reaction:"guard",pitch:253,breath:.32,length:.72,weight:1.02},foot:{reaction:"startle",pitch:316,breath:.16,length:.65,weight:1.14}};function Pc(i,e,t){let{height:n,headZ:s,chestZ:r,hipY:o,hipZ:a,neckY:c}=t,l=e.y-o;return/Head$/.test(i)?e.z>s&&e.y<n*.985?"face":"scalp":/Hand/.test(i)?"hand":/Foot|Toe/.test(i)?"foot":/ForeArm/.test(i)?"forearm":/Shoulder/.test(i)?"shoulder":/Arm/.test(i)?"upperArm":/Leg/.test(i)&&!/UpLeg/.test(i)?"lowerLeg":/Neck/.test(i)&&e.y>c-n*.03?"neck":l<n*.055&&l>-n*.074&&e.z<a-n*.025?"glutes":l<n*.055?l<-n*.027?"thigh":"hip":e.z<r?"back":e.y>n*.673?"chest":"abdomen"}function rm(i,e){let{mode:t,intensity:n,expression:s,carry:r}=i,o=s==="smirk"?.68:.72+1.92*n,a=Math.max(0,e);if(a>=o)return null;let c=Math.min(1,a/(t==="slap"?.045:.105)),l=c*Math.exp(-a*(t==="slap"?6:3.4)),h=c*(1-a/o)**1.55,f=(.43+.57*n)*(t==="press"?.42:1),u={squint:0,jaw:0,tension:0,brow:0,frown:0,smile:0,side:i.side};switch(s){case"angry":Object.assign(u,{squint:.6*l+.26*h,jaw:.4*l,tension:.43*h,brow:.98*h,frown:.69*h});break;case"smirk":Object.assign(u,{squint:.29*l,jaw:.2*l,smile:.73*h});break;case"startle":Object.assign(u,{squint:.5*l,jaw:1.23*l,tension:.16*h,brow:.17*h,frown:.11*h});break;case"guard":Object.assign(u,{squint:.51*h,jaw:.58*l,tension:.27*h,brow:.51*h,frown:.34*h});break;case"brace":Object.assign(u,{squint:.45*h,jaw:.37*l,tension:.82*h,brow:.22*h,frown:.29*h});break;case"pain":Object.assign(u,{squint:.84*h+.39*l,jaw:.9*l,tension:.68*h,brow:.79*h,frown:.91*h});break}let d=Xu[i.region];u.jaw*=.78+.36*d.pitch/270,u.brow*=.75+.26*d.weight,u.tension*=.71+.67*d.breath,u.frown*=.85+.24*d.weight;for(let g of["squint","jaw","tension","brow","frown","smile"])u[g]=ge.clamp(u[g]*f,0,1);return u.squint=Math.max((r??0)*(1-c),u.squint),u}var Yu=()=>({center:new at(0,0,0,0),visual:new at(0,0,0,0),load:0,pinch:0,wound:0,blood:0,wetAge:0,flow:new at(0,0,0,0),contact:null}),Ic=class{constructor(){this.sites=Array.from({length:8},Yu),this.texture={value:null},this.rows={value:0},this.count={value:0},this.allocate(this.sites.length),this.fatigue=new Map}allocate(e){this.texture.value?.dispose(),this.texture.value=new wn(new Float32Array(e*12),3,e,gn,Qt),this.texture.value.needsUpdate=!0,this.rows.value=e}upload(){this.sites.length>this.rows.value&&this.allocate(Math.max(this.sites.length,this.rows.value*2));let e=this.texture.value.image.data,t=0;for(let n of this.sites)n.visual.lengthSq()&&(n.center.toArray(e,t),n.visual.toArray(e,t+4),n.flow.toArray(e,t+8),t+=12);this.count.value=t/12,this.texture.value.needsUpdate=!0}dispose(){this.texture.value.dispose()}clear(){this.sites=Array.from({length:8},Yu),this.count.value=0,this.fatigue.clear()}release(e,t,n,s="abdomen",r=!1,o=null){let a={press:.03,slap:.053,pinch:.019}[t],c=p=>Math.hypot(e.x-p.center.x,e.y-p.center.y,e.z-p.center.z),l=r?null:this.sites.filter(p=>(p.load>.001||p.blood)&&c(p)<Math.min(a,p.center.w)*.65).sort((p,b)=>c(p)-c(b))[0];if(!r&&!l){for(let p of this.sites)!p.blood&&(!l||p.load<l.load)&&(l=p);l||(l=Yu(),this.sites.push(l)),l.center.set(e.x,e.y,e.z,a),l.load=l.pinch=0,l.visual.set(0,0,0,0)}let h=Math.sign(e.x),f=Xu[s],u=s+"/"+h,d=this.fatigue.get(u)??0,g=Math.min(2.3,d+n*f.weight*{press:.08,slap:.31,pinch:.26}[t]);this.fatigue.set(u,g);let y=Math.min(1,.23*n*f.weight+(l?.load??0)*.38+d*.46),m=g>.91||y>.72?"pain":f.reaction==="smirk"&&(t!=="slap"||g>.52)?"guard":f.reaction;if(l&&(l.load=Math.min(1.7,l.load+n*{press:.12,slap:.29,pinch:.22}[t]),t==="pinch")){l.pinch=Math.min(1.5,l.pinch+n*.27);let p=Math.max(0,Math.min(1,((o?.travel??0)-.012)/.045));p>0&&n>.9&&l.pinch>.65&&(l.wound=Math.min(1,l.wound+p*(n-.8)*.55),l.blood=Math.max(l.blood,.006),l.wetAge=0,l.contact=o)}return{mode:t,region:s,intensity:y,side:h,expression:m}}tick(e){let t=!1;for(let[n,s]of this.fatigue){let r=s*Math.exp(-e/39);r<.009?this.fatigue.delete(n):this.fatigue.set(n,r)}for(let n of this.sites){if(!n.load&&!n.pinch&&!n.blood&&!n.visual.x)continue;n.blood||(n.load*=Math.exp(-e/36),n.pinch*=Math.exp(-e/45),n.load<.003&&(n.load=0),n.pinch<.003&&(n.pinch=0));let s=n.visual.x+(Math.min(1,n.load)-n.visual.x)*(1-Math.exp(-e*2.8));if(n.wound){n.wetAge+=e,n.blood=Math.min(.12,n.blood+e*n.wound*.012*Math.exp(-n.wetAge/8));let{bone:a,inverse:c,normal:l}=n.contact;a.updateWorldMatrix(!0,!1);let h=new je().setFromMatrix4(new qe().multiplyMatrices(a.matrixWorld,c)),f=l.clone().applyMatrix3(h.clone().invert().transpose()).normalize(),u=new F(0,-1,0).addScaledVector(f,f.y),d=u.length();u.applyMatrix3(h.invert()).normalize();let g=Math.min(.035,Math.sqrt(n.blood)*.1)*d;n.flow.set(u.x,u.y,u.z,g),t=!0,n.wetAge>=16&&(n.wound=0,n.contact=null)}let r=s<.001?0:s,o=Math.min(1,Math.max(0,(n.pinch-.55)*1.6));(Math.abs(r-n.visual.x)>1e-6||o!==n.visual.z)&&(t=!0),n.visual.set(r,0,o,Math.min(1,n.blood/.035))}return t&&this.upload(),t}};function Ko(i,e){let t=e.LeftLeg,n=e.RightLeg,s=(r,o,a)=>ge.clamp((r.angles[o]-r.restAngles[o])/a,-.4,1);i.set(s(t,1,40),s(n,1,40),s(t,0,90),s(n,0,90))}function om(i,e,t={value:0}){i.uniforms.pelvicPose=e,i.uniforms.yunaPores=t,i.vertexShader=`attribute vec4 skinDetailCoord;
attribute vec3 papillaCoord;
varying vec4 skinDetail;
varying vec3 papillaSurface;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    skinDetail = skinDetailCoord;
    papillaSurface = papillaCoord;`),i.fragmentShader=`varying vec4 skinDetail;
varying vec3 papillaSurface;
uniform vec4 pelvicPose;
uniform float yunaPores;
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
      vec3 pelvicFootprint = fwidth(skinDetail.xyz);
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
      // Yuna: sparse pores of varied size instead of one per grain cell.
      float poreSize = 0.6 + 0.8 * fract(seed * 3.1);
      pore = mix(pore, (1.0-smoothstep(0.05*poreSize,0.22*poreSize,length(offset))) * grainAA
        * step(0.55, fract(seed * 13.7)), yunaPores);
      diffuseColor.rgb *= 1.0 - 0.047 * pore;
      float relief = -0.000025 * pore;
      vec2 papilla = papillaSurface.xy;
      float radius = length(papilla);
      float papillaDetail = papillaSurface.z * (1.0 - smoothstep(0.022, 0.036, radius));
      float areolaLighting = papillaSurface.z * (1.0-smoothstep(0.041,0.080,radius));
      vec2 ridge = papilla * 400.0;
      vec2 glandCell = floor(ridge);
      float fleck = formaSkinHash(vec3(glandCell, 0.8));
      vec2 bump = fract(ridge) - (0.24 + 0.52*vec2(fleck,fract(fleck*8.4)));
      float soft = 1.0 - smoothstep(0.33, 1.08, length(fwidth(ridge)));
      float glandRadius = mix(0.19,0.34,fract(fleck*17.2));
      float glands = papillaDetail * soft * (1.0-smoothstep(0.05,glandRadius,length(bump))) *
        smoothstep(0.71,0.96,fleck) * smoothstep(0.008,0.014,radius);
      float angle = atan(papilla.y, papilla.x + 0.000001);
      float fineFold = cos(15.0*angle + 0.7*sin(5.0*angle) + 510.0*radius);
      float foldAA = 1.0-smoothstep(0.0002,0.0012,length(fwidth(papilla)));
      float rimFold = papillaSurface.z * foldAA * fineFold *
        smoothstep(0.0015,0.0035,radius) * (1.0-smoothstep(0.006,0.011,radius));
      relief += 0.00013*glands + 0.000012*rimFold;
      roughnessFactor = mix(roughnessFactor,max(roughnessFactor,0.77),areolaLighting*0.72);
      roughnessFactor = mix(roughnessFactor, 0.72 - 0.09*glands, papillaDetail*0.48);
      #ifdef USE_MAP
        vec2 uvDx = dFdx(vMapUv), uvDy = dFdy(vMapUv);
        if (papillaSurface.z > 0.0) {
          // The atlas includes a fixed painted tip and its shadow. Sample
          // adjacent skin and rebuild the pigment over the selected geometry.
          // Select by anatomical side. The old UV-coordinate threshold
          // could cross the pigment mask and switch samples mid-breast.
          bool leftChart = touchPoint.x < 0.0;
          vec2 atlasCenter = vec2(leftChart ? 665.0 : 894.0, 613.0) / 2048.0;
          float side = leftChart ? -1.0 : 1.0;
          vec3 tone = 0.54 * textureGrad(map, atlasCenter + vec2(0.0, -0.032), uvDx, uvDy).rgb
                    + 0.46 * textureGrad(map, atlasCenter + vec2(0.032 * side, 0.004), uvDx, uvDy).rgb;
          float contour = length(papilla*vec2(1.0,1.10)) +
            0.0012 * sin(papilla.y*270.0) * cos(papilla.x*203.0);
          float variation = 0.045*sin(papilla.y*295.0+0.6*cos(papilla.x*341.0)) +
            0.027*sin(papilla.x*698.0-papilla.y*362.0)*soft;
          float pigment = (1.0-smoothstep(0.013,0.033,contour)) * (0.92 + variation);
          float central = 1.0-smoothstep(0.003,0.011,radius);
          vec3 color = mix(vec3(1.0),vec3(0.52,0.34,0.34),pigment);
          vec3 livePigment = tone * diffuse * color * (1.0 - 0.12*central + 0.035*rimFold);
          float replace = papillaSurface.z * (1.0-smoothstep(0.044,0.075,radius));
          diffuseColor.rgb = mix(diffuseColor.rgb, livePigment, replace);
          diffuseColor.rgb *= 1.0 - 0.040*pore + 0.055*glands;
        }
        if (skinDetail.w > 0.0) {
          // Both UV islands receive the same reconstruction through the
          // gluteal cleft, so no seam appears when the body is posed.
          vec3 surrounding = 0.5 * (textureGrad(map, vec2(.178,.495),uvDx,uvDy).rgb +
            textureGrad(map,vec2(.583,.495),uvDx,uvDy).rgb) * diffuse;
          float restore = smoothstep(.05,.72,skinDetail.w);
          diffuseColor.rgb = mix(diffuseColor.rgb,surrounding * vec3(.98,.93,.89),restore*.90);
        }
        if (fade > 0.0 && s > -0.31 && s < 1.34) {
          fade *= smoothstep(-0.31, -0.12, s) * (1.0 - smoothstep(1.14, 1.34, s));
          float contour = clamp(s, 0.0, 1.0) * PI;
          float side = abs(x + 0.018 * sin(s * 6.4));
          float inner = formaFold(vec2((side-(.10+.18*sin(contour)))/.14,(s-.50)/.35));
          float vestibule = formaFold(vec2(x/.29,(s-.53)/.33));
          float hood = formaFold(vec2(x/.17,(s-${Gs.hood})/.11));
          float urethra = formaFold(vec2(x/.055,(s-${Gs.meatus})/.040));
          float opening = formaFold(vec2(x/(.148+.017*hipPull),(s-${Gs.introitus})/.128));
          float foldAA = 1.0-smoothstep(.014,.057,length(pelvicFootprint.xy));
          float striae = cos(147.0*s+8.0*x+0.95*sin(28.0*s));
          relief += fade * foldAA * (.000073 * inner * striae + .000044 * hood * cos(22.0*x));
          // Replace baked hair only through the inner folds and vestibule.
          // Keep the original atlas on the mons and outer skin.
          float uncovered = (1.0-smoothstep(.36,.72,side)) *
            smoothstep(-.055,.14,s) * (1.0-smoothstep(.93,1.15,s));
          if (uncovered > 0.0) {
            vec3 bareSkin = 0.5 * (textureGrad(map,vec2(.315,.603),uvDx,uvDy).rgb +
              textureGrad(map,vec2(.445,.603),uvDx,uvDy).rgb) * diffuse;
            diffuseColor.rgb = mix(diffuseColor.rgb,bareSkin,uncovered);
          }
          float pigment = clamp(fade*(.43*inner+.47*vestibule+.12*hood),0.0,.84);
          diffuseColor.rgb *= mix(vec3(1.0),vec3(.89,.64,.63),pigment);
          diffuseColor.rgb *= 1.0 - fade*(.35*opening+.23*urethra-.022*foldAA*inner*striae);
          roughnessFactor = mix(roughnessFactor,.66,fade*vestibule*.34);
        }
        float rearY = skinDetail.z;
        if (abs(x) < 1.46 && abs(rearY) < 1.46) {
          vec2 crease = vec2(x,rearY*1.16);
          float r = length(crease);
          float angle = atan(crease.y, crease.x + 0.00001);
          float verge = formaFold(vec2((r-.251)/.19,0.0));
          float slit = formaFold(vec2((x-.018*sin(5.0*rearY))/(.117+.012*hipFlex),rearY/.256));
          float radial = cos(16.0*angle+.9*sin(5.0*angle)+3.8*r);
          float foldAA = 1.0-smoothstep(.022,.093,length(pelvicFootprint.xz));
          float local = 1.0-smoothstep(.53,1.36,r);
          diffuseColor.rgb *= mix(vec3(1.0),vec3(.78,.64,.60),local * (.39*verge+.24*slit));
          diffuseColor.rgb *= 1.0-local*(.37*slit-.021*foldAA*radial*verge);
          relief += local * .000059 * verge * radial * foldAA * smoothstep(.11,.18,r);
        }
      #endif
      roughnessFactor = mix(roughnessFactor, max(roughnessFactor, 0.74), skinZone);
      vec2 reliefGradient = vec2(dFdx(relief), dFdy(relief));
    `).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      float specularBlend = max(0.59 * skinZone, 0.44 * areolaLighting);
      material.specularColor *= 1.0 - specularBlend;
      material.specularColorBlended *= 1.0 - specularBlend;
      material.specularF90 *= 1.0 - max(0.62 * skinZone, 0.38 * areolaLighting);
    `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      normal = normalize(mix(normal, formaSkinNormal, 0.35 * areolaLighting + 0.20 * papillaDetail));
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
    `)}var am={face:[.007,.022,.003,.002,18,25],breast:[.016,.048,.01,.03,4.2,6.4],glutes:[.013,.037,.008,.012,7,12],calf:[.009,.03,.006,.008,10,15],thigh:[.011,.033,.007,.009,8,14],abdomen:[.013,.037,.008,.01,7,13],upperArm:[.009,.029,.006,.006,10,17],firm:[.005,.022,.003,.002,16,23]};function lm(i,e,t){let n=Pc(i,e,t),{height:s,calves:r,breasts:o}=t,a=o[e.x<0?0:1];if(/Spine/.test(i)&&a&&Math.abs(e.x)>.012*s&&e.z>a.z-.035*s&&e.distanceToSquared(a)<(.069*s)**2)return"breast";if(n==="lowerLeg"){let c=r[i.startsWith("Left")?"Left":"Right"],l=(c.knee.y-e.y)/(c.knee.y-c.ankle.y);if(l>.12&&l<.74&&e.z<ge.lerp(c.knee.z,c.ankle.z,l))return"calf"}return n}function cm(i,e,t){e.calves=Object.fromEntries(["Left","Right"].map(u=>{let{lower:d,end:g}=t[u+"Leg"];return[u,{knee:d.getWorldPosition(new F),ankle:g.getWorldPosition(new F)}]}));let{attributes:n,userData:s}=i.bodySurface.mesh.geometry,{position:r,skinIndex:o,skinWeight:a}=n;e.breasts=s.papillaCenters??[];let c=i.bones.map(u=>u.name.split(":").pop()),l=new Map,h=new F,f=(u,d)=>u+"/"+Math.sign(d.x);for(let u=0;u<r.count;u++){let d=0;for(let C=1;C<4;C++)a.getComponent(u,C)>a.getComponent(u,d)&&(d=C);let g=c[o.getComponent(u,d)];if(!/Spine|Hips|Leg/.test(g))continue;h.fromBufferAttribute(r,u);let y=lm(g,h,e),{height:m,chestZ:p,hipZ:b,calves:M}=e;if(y!=="breast"&&y!=="glutes"&&y!=="calf")continue;let x=M[h.x>=0?"Left":"Right"],T=(y==="breast"?h.z-p:y==="glutes"?b-h.z:ge.lerp(x.knee.z,x.ankle.z,(x.knee.y-h.y)/(x.knee.y-x.ankle.y))-h.z)/m,w=f(y,h);l.set(w,Math.max(l.get(w)??0,T))}return(u,d)=>{let g=lm(u,d,e),[y,m,p,b,M,x]=am[g]??am.firm,T={breast:.083,glutes:.073,calf:.035}[g],w=T?ge.clamp((l.get(f(g,d))??T)/T,.7,1.5):1,C=g==="breast"?e.breasts[d.x<0?0:1]:null;return{lift:y*Math.sqrt(w),width:m*Math.sqrt(w),depth:p*Math.sqrt(w),center:C,rebound:b*w,frequency:M/Math.sqrt(w),damping:x}}}var Lc=class{constructor(){this.waves=Array.from({length:4},()=>({center:new at,displacement:new at,age:1/0})),this.centers={value:this.waves.map(e=>e.center)},this.displacements={value:this.waves.map(e=>e.displacement)}}clear(){for(let e of this.waves)e.displacement.set(0,0,0,0),e.age=1/0}release(e,t,n,s,r,o,a,c){let l=this.waves.reduce((d,g)=>d.age>=g.age?d:g),h=t==="slap"&&s.center,f=s.width*(h?1.58:t==="slap"?2.05:1.35),u=h?s.center.clone().lerp(e,.26):e;l.center.set(u.x,u.y,u.z,f),l.axis=r.clone().multiplyScalar(-1).addScaledVector(o,t==="slap"?.38:.09).normalize(),l.amplitude=s.rebound*n*c*(t==="slap"?1:t==="press"?.27:.11),l.lifetime=h?.94:t==="pinch"?.24:.72,l.frequency=s.frequency,l.damping=s.damping*(t==="slap"?1:1.4),l.kind=Number(a)+2*+!!h,l.age=0,l.displacement.set(0,0,0,0)}tick(e){let t=!1;for(let n of this.waves){if(n.age>=n.lifetime||!Number.isFinite(n.age))continue;n.age+=e;let s=n.age*n.frequency*Math.PI*2,r=n.age<n.lifetime?n.amplitude*Math.sin(s)*Math.exp(-n.damping*n.age):0,o=n.kind>=2&&r!==0?-.32*n.amplitude*(1-Math.cos(s))*Math.exp(-n.damping*n.age):0;n.displacement.set(n.axis.x*r,n.axis.y*r+o,n.axis.z*r,n.kind),t=!0}return t}};var Bt=()=>new F,Qo=i=>i.getWorldPosition(Bt()),Zu=ge.clamp;function hm(i,e){let{a:t,b:n,c:s}=i.face,r=i.barycoord.toArray(),o=[t,n,s],a=i.object.geometry.attributes,c=Bt(),l=new Map;o.forEach((f,u)=>{c.addScaledVector(Bt().fromBufferAttribute(a.position,f),r[u]);for(let d=0;d<4;d++){let g=a.skinIndex.getComponent(f,d);l.set(g,(l.get(g)||0)+r[u]*a.skinWeight.getComponent(f,d))}});let h=[...l].sort((f,u)=>u[1]-f[1])[0][0];return{local:c,attrs:a,vertices:o,weights:r,name:e[h].name.split(":").pop()}}function h_(i,e,t,n,s,r,o,a,c){let l={value:Bt()},h={value:0},f=i.material,u={value:0},d={value:new Se(.036,.007)},g={value:0},y={value:Bt().set(0,0,1)},m={value:Bt().set(1,0,0)},p={value:Bt()};return!e&&!i.geometry.hasAttribute("touchAnchor")&&i.geometry.setAttribute("touchAnchor",i.geometry.attributes.position.clone()),f.customProgramCacheKey=()=>"forma-contact-"+(e?t.length:"skin-scatter"),f.onBeforeCompile=b=>{Object.assign(b.uniforms,{lipColor:o,lipOpacity:a,touchMarks:s.texture,touchRows:s.rows,touchCount:s.count,pinchGrip:u,pinchLift:g,contactNormal:y,contactTangent:m,pinchDrag:p,contactShape:d,waveCenters:r.centers,waveDisplacements:r.displacements,breathScale:n,contactCenter:l,contactPressure:h,boneLag:{value:t}}),b.vertexShader=`attribute vec3 breathField;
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
`+b.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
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
 transformed += breathField * breathScale + displacement;`),e&&(b.vertexShader=b.vertexShader.replace("#include <skinning_vertex>",`#include <skinning_vertex>
      vec3 lag = boneLag[int(skinIndex.x)] * skinWeight.x + boneLag[int(skinIndex.y)] * skinWeight.y
               + boneLag[int(skinIndex.z)] * skinWeight.z + boneLag[int(skinIndex.w)] * skinWeight.w;
      vec3 n = normalize(objectNormal);
      float ripple = sin(position.y*95.0 + position.x*30.0);
      transformed += (lag - n*dot(n,lag))*0.65 + n*(0.35+0.25*ripple)*length(lag);`));let M=`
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
      }`;b.fragmentShader=`varying float contactWeight;
`+(e?"":`uniform vec3 lipColor; uniform float lipOpacity; varying vec3 touchPoint; uniform sampler2D touchMarks; uniform float touchRows; uniform int touchCount;
`)+b.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+(e?"diffuseColor.rgb*=mix(vec3(1.),vec3(.93),contactWeight);":"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.66,.55),contactWeight*.16);"+M)),e||(om(b,c,f.userData.yunaSkin),Zp(b,f.userData.softIvory,f.userData.yunaSkin,f.userData.yunaDetail,f.userData.hairTint))},f.needsUpdate=!0,{center:l,pressure:h,pinch:u,contactShape:d,lift:g,normal:y,tangent:m,drag:p}}var Dc=class{constructor(e,t,n,s,r){Object.assign(this,{avatar:e,camera:t,canvas:n,controls:s,onGrab:r}),this.breath={value:0},this.simulation={value:0},this.bones=e.bones,this.named=Object.fromEntries(this.bones.map(c=>[c.name.split(":").pop(),c])),this.motion=this.bones.map(Bt),this.velocity=this.bones.map(Bt),this.previous=this.bones.map(Bt),this.surfaces=new WeakMap,this.touch=new Ic,this.tissue=new Lc,this.voice=new mc,this.pelvicPose={value:new at},this.lipColor={value:new He},this.lipOpacity={value:0},this.mode="pose",this.ray=new si,this.ready=!1,this.pointers=new Set,this.events=new AbortController;let o=(c,l)=>n.addEventListener(c,l,{capture:!0,signal:this.events.signal});o("pointerdown",c=>{if(this.replay||this.mode==="orbit"||this.blockPose?.())return;if(this.pointers.add(c.pointerId),this.grab){let b=this.grab.event;this.release(),this.replay=!0;try{n.dispatchEvent(new PointerEvent("pointerdown",b))}finally{this.replay=!1}return}if(!this.ready||this.pointers.size!==1||c.button!==0)return;this.pickRay(c);let l=["slap","pinch","press"].includes(this.mode),h=[];e.group.traverseVisible(b=>{!b.isMesh||b.userData.softPass||l&&/^(eyes|eyelashes|eyebrows|teeth|tongue)-/.test(b.name)||h.push(b)}),this.seat&&h.push(...this.seat.pickMeshes);let f=this.clothMesh?.();f&&h.push(f);let u=this.ray.intersectObjects(h,!1)[0];if(this.mode==="slap"&&f&&u?.object===f||(f&&u?.object===f&&(u=this.garmentHit(u)),!u||!u.object.isSkinnedMesh)||l&&!this.surfaces.has(u.object)&&!u.object.name.startsWith("clothes-"))return;let d=hm(u,this.bones),{name:g,local:y}=d;if(this.mode==="wrist"&&!/^(Left|Right)(Hand|ForeArm)/.test(g))return;let m=this.grab={id:c.pointerId,event:c,start:u.point,x:c.clientX,y:c.clientY,plane:new ln().setFromNormalAndCoplanarPoint(t.getWorldDirection(Bt()),u.point)},p=g.match(/^(Left|Right)/)?.[1];if(m.mode=this.mode,l){m.started=performance.now();let b=e.bodySurface.mesh,M=u.object===b?u:this.ray.intersectObject(b,!1)[0];if(M&&M.distance>=u.distance-.008&&M.distance<=u.distance+.12){let x=M===u?d:hm(M,this.bones),T=x.attrs.touchAnchor;m.anchor=Bt(),x.vertices.forEach((S,_)=>m.anchor.addScaledVector(Bt().fromBufferAttribute(T,S),x.weights[_])),m.region=Pc(x.name,x.local,this.touchLandmarks),m.tissue=this.tissueAt(x.name,x.local),m.skinPoint=x.local,m.covered=M!==u,m.force=c.pressure||.5;let w=this.bones.indexOf(this.named[x.name]),C=Bt();x.vertices.forEach((S,_)=>C.addScaledVector(Bt().fromBufferAttribute(x.attrs.normal,S),x.weights[_])),m.skinContact={bone:this.bones[w],inverse:b.skeleton.boneInverses[w].clone(),normal:C.normalize()};let v=new qe().multiplyMatrices(this.bones[w].matrixWorld,m.skinContact.inverse);m.toSkin=new je().setFromMatrix4(v.invert()),m.tangent=Bt(),this.gripDirection(m,Bt().setFromMatrixColumn(t.matrixWorld,0)),m.support=this.seat?.tissueSupport(m.region,M.point)??1}}else if(this.mode==="wrist"){let b=this.named[p+"Hand"],M=this.named[p+"HandMiddle1"].position.clone().normalize(),x=this.named[p+"HandIndex1"].position.clone().sub(this.named[p+"HandPinky1"].position);x.addScaledVector(M,-M.dot(x)).normalize(),m.wrist={hand:b,across:x,normal:M.clone().cross(x).normalize(),side:p,start:this.wrists[p].slice(),rest:this.rest[this.bones.indexOf(b)]}}else if(p&&/Arm|Hand|Leg|Foot|Toe|Shoulder/.test(g)){let b=/Arm|Hand|Shoulder/.test(g);m.limb=this.limbs[p+(b?"Arm":"Leg")],m.upperOnly=/Shoulder|UpLeg/.test(g)||g===p+"Arm",m.tip=Qo(m.upperOnly?m.limb.lower:m.limb.end)}else{m.joint=/Head|Neck/.test(g)?this.named.Neck:this.named.Spine;let b=m.joint===this.named.Neck,M=b?[this.named.Neck,this.named.Head]:[this.named.Spine,this.named.Spine1,this.named.Spine2],x=b?[.65,.35]:[.4,.35,.25],T=new ct,w=new ct;m.spine=M.map((C,v)=>{let S=this.rest[this.bones.indexOf(C)];return T.multiply(S),w.multiply(C.quaternion),{bone:C,rest:S,basis:T.clone(),fraction:x[v]}}),m.base=w.multiply(T.invert()).multiply(m.spine[0].rest)}this.contact=this.surfaces.get(u.object),this.contact&&(this.contact.center.value.copy(y),this.contact.pressure.value=this.contact.pinch.value=0,this.contact.drag.value.set(0,0,0),this.contact.contactShape.value.set(m.tissue?.width*1.2||.036,m.tissue?.depth||.006),this.contact.lift.value=(m.tissue?.lift??.006)*(m.support??1)*(m.covered?.55:1),m.skinContact&&(this.contact.normal.value.copy(m.skinContact.normal),this.contact.tangent.value.copy(m.tangent))),this.strength=.55+.45*(c.pressure||.5),s.enabled=!1,r(),n.setPointerCapture(c.pointerId),c.stopImmediatePropagation()}),o("pointermove",c=>{let l=this.grab;if(!l||l.id!==c.pointerId||(c.stopImmediatePropagation(),l.event=c,this.strength=.55+.45*(c.pressure||.5),Math.hypot(c.clientX-l.x,c.clientY-l.y)<2&&!l.moved))return;if(l.moved=!0,l.anchor&&["slap","pinch"].includes(l.mode)){this.pickRay(c);let u=this.ray.ray.intersectPlane(l.plane,Bt());if(u){let d=this.gripDirection(l,u.sub(l.start));l.mode==="pinch"&&this.contact&&(this.contact.tangent.value.copy(l.tangent),this.contact.drag.value.copy(d).multiplyScalar(.42).clampLength(0,l.tissue.lift*1.25*l.support))}}if(l.wrist){let u=l.wrist,d=200/Math.max(1,n.clientHeight),g=u.start[0]+(l.y-c.clientY)*d,y=u.start[1]+(c.clientX-l.x)*d,m=Math.max(1,Math.hypot(g/(g<0?54:60),y/(y<0?40:17))),p=[g/m,y/m],b=this.wrists[u.side],M=u.side==="Left"?1:-1,x=w=>{let C=this.wrists[u.side]=b.map((v,S)=>ge.lerp(v,p[S],w));u.hand.quaternion.copy(u.rest).multiply(new ct().setFromAxisAngle(u.across,M*ge.degToRad(C[0]))).multiply(new ct().setFromAxisAngle(u.normal,ge.degToRad(C[1])))},T=this.limbs[u.side+"Arm"];this.seat?Wo(x,()=>xs(T.chairSupports,[T]),5):x(1),this.poseRevision=(this.poseRevision||0)+1;return}if(l.mode!=="pose")return;this.pickRay(c);let h=this.ray.ray.intersectPlane(l.plane,Bt());if(!h)return;let f=h.sub(l.start);if(l.limb)Pp(l.limb,l.tip.clone().add(f),l.upperOnly);else{let u=t.getWorldDirection(Bt()).cross(f).negate().normalize();u.applyQuaternion(l.joint.parent.getWorldQuaternion(new ct).invert());let d=l.base.clone().premultiply(new ct().setFromAxisAngle(u,f.length()*2.2)),g=this.rest[this.bones.indexOf(l.joint)],y=g.clone().invert().multiply(d),m=new _n().setFromQuaternion(y,"YXZ"),p=l.joint===this.named.Neck?[.63,1.05,.48]:this.seat?[.3,.23,.19]:[.32,.29,.24],b=Math.max(1,Math.hypot(m.x/p[0],m.y/p[1],m.z/p[2]));m.set(m.x/b,m.y/b,m.z/b,"YXZ");let M=g.clone().multiply(new ct().setFromEuler(m)).multiply(g.clone().invert()),x=l.spine.map(({bone:w,rest:C,basis:v,fraction:S})=>{let _=new ct().slerp(M,S);return{bone:w,from:w.quaternion.clone(),to:C.clone().multiply(v.clone().invert()).multiply(_).multiply(v)}}),T=w=>x.forEach(({bone:C,from:v,to:S})=>C.quaternion.slerpQuaternions(v,S,w));if(this.seat){let w=Math.max(1,Math.ceil(Math.max(...x.map(({from:C,to:v})=>C.angleTo(v)))/.06));Wo(T,this.seat.measureUpperBody,w)}else T(1)}this.poseRevision=(this.poseRevision||0)+1});let a=c=>{if(this.pointers.delete(c.pointerId),this.grab?.id===c.pointerId){let l=this.grab;if(c.type==="pointerup"&&l.anchor){let h=Math.max(.035,(performance.now()-l.started)/1e3),f=Math.hypot(c.clientX-l.x,c.clientY-l.y)/Math.max(n.clientHeight,1),u=l.mode==="slap"?Zu(.46+.34*l.force+.62*f/h,.46,1.4):Zu(.44+.4*l.force+h*.35,.44,1.36);this.pickRay(c);let d=this.ray.ray.intersectPlane(l.plane,Bt()),g=d?this.gripDirection(l,d.sub(l.start)).length():0,y=this.touch.release(l.anchor,l.mode,u*(l.covered?.78:1),l.region,l.covered,{...l.skinContact,travel:g});this.tissue.release(l.skinPoint,l.mode,u,l.tissue,l.skinContact.normal,l.tangent,l.covered,l.support*(l.covered?.78:1)),this.reaction={...y,carry:this.faceSquint||0,start:performance.now()},this.voiceEnabled!==!1&&this.voice.play(y)}this.release(),c.stopImmediatePropagation()}};for(let c of["pointerup","pointercancel","lostpointercapture"])o(c,a)}pickRay(e){let t=this.canvas.getBoundingClientRect();this.ray.setFromCamera(new Se(2*(e.clientX-t.left)/t.width-1,1-2*(e.clientY-t.top)/t.height),this.camera)}gripDirection(e,t){let{normal:n}=e.skinContact,s=t.applyMatrix3(e.toSkin);return s.addScaledVector(n,-s.dot(n)),s.lengthSq()>1e-8?e.tangent.copy(s).normalize():e.tangent.lengthSq()||(e.tangent.set(0,1,0).cross(n).normalize(),e.tangent.lengthSq()||e.tangent.set(1,0,0)),s}release(){this.awake=!0,this.grab=null,this.controls.enabled=!0}dispose(){this.release(),this.events.abort(),this.voice.dispose(),this.touch.dispose()}suspend(){this.release(),this.ready=!1}refit(e){let t=this.rest;e||(this.clearTouch(),this.wrists={Left:[0,0],Right:[0,0]});let n=this.limbs;this.limbs={};let s=Qo(this.named.Hips);this.touchLandmarks={height:this.avatar.metrics().height,headZ:Qo(this.named.Head).z,hipY:s.y,hipZ:s.z,neckY:Qo(this.named.Neck).y,chestZ:Qo(this.named.Spine2).z};let r=Sp(this.avatar);for(let[o,a]of[["Left",1],["Right",-1]])for(let c of[!0,!1]){let l=o+(c?"Arm":"Leg"),h=(c?["Arm","ForeArm","Hand"]:["UpLeg","Leg","Foot"]).map(u=>this.named[o+u]),f=Cp(...h,c?this.named[o+"Shoulder"]:null,a);this.limbs[l]=f,f.obstacles=r,Yn(f,f.angles),f.restAngles=f.angles.slice(),e&&n&&(f.angles=n[l].angles.slice())}for(let o of Object.values(this.limbs))o.peers=Object.values(this.limbs).filter(a=>a!==o);this.tissueAt=cm(this.avatar,this.touchLandmarks,this.limbs),this.tissue.clear(),this.gaitLimbs=Object.values(this.limbs).map(o=>({limb:o,bones:[o.upper,o.lower,...o.shoulder?[o.shoulder]:[]].map(a=>({b:a,q:new ct}))})),this.rest=this.bones.map(o=>o.quaternion.clone()),e&&t&&this.pose&&this.bones.forEach((o,a)=>o.quaternion.multiply(this.pose[a])),this.avatar.group.updateMatrixWorld(!0),Ko(this.pelvicPose.value,this.limbs),this.bones.forEach((o,a)=>{o.getWorldPosition(this.previous[a]),this.motion[a].set(0,0,0),this.velocity[a].set(0,0,0)}),this.activeSurfaces=[];for(let o of this.avatar.group.children){o.boundingSphere=new pn(new F(0,1,0),3);let a=o.name.startsWith("clothes-")&&o.name!=="clothes-shoes01";!a&&o.name!=="body"||(this.surfaces.has(o)||this.surfaces.set(o,h_(o,a,this.motion,this.breath,this.touch,this.tissue,this.lipColor,this.lipOpacity,this.pelvicPose)),this.activeSurfaces.push(this.surfaces.get(o)))}this.ready=!0,this.awake=!0}previewWalk(e){for(let t of this.gaitLimbs){let{limb:n,bones:s}=t,r=n.arm;for(let{b:l,q:h}of s)h.copy(l.quaternion);t.angles=n.angles;let o=e+(n.side<0?Math.PI:0),a=Math.sin(o),c=Math.max(0,Math.cos(o));Yn(n,r?[-19*a,12,0,18-8*a]:[5+22*a,2,0,4+42*c*c])}this.avatar.group.updateMatrixWorld(!0),Ko(this.pelvicPose.value,this.limbs)}endWalkPreview(){for(let{limb:e,bones:t,angles:n}of this.gaitLimbs){e.angles=n;for(let{b:s,q:r}of t)s.quaternion.copy(r)}this.avatar.group.updateMatrixWorld(!0),Ko(this.pelvicPose.value,this.limbs)}previewSeat(e){if(!this.seat||this.grab)return!1;let t=this.named.Spine1,n=t.parent.getWorldQuaternion(new ct).invert(),s=Bt().set(1,0,0).applyQuaternion(n),r=Bt().set(0,0,1).applyQuaternion(n),o=t.quaternion.clone(),a=this.seat.measureUpperBody(),c=this.reaction?(performance.now()-this.reaction.start)/1e3:1/0,l=this.reaction?.mode==="slap"&&c<.55?this.reaction.intensity*Math.sin(Math.PI*Math.min(c/.55,1))*Math.exp(-c*3):0;return t.quaternion.premultiply(new ct().setFromAxisAngle(s,.008+.007*Math.sin(e*1.35)+.055*l)).premultiply(new ct().setFromAxisAngle(r,.009*Math.sin(e*.75)+.035*l*(this.reaction?.side??0))),vc(this.seat.measureUpperBody(),a)?(this.seatPreview={spine:t,original:o},!0):(t.quaternion.copy(o),this.avatar.group.updateMatrixWorld(!0),!1)}endSeatPreview(){let{spine:e,original:t}=this.seatPreview;e.quaternion.copy(t),this.seatPreview=null,this.avatar.group.updateMatrixWorld(!0)}capturePose(){this.rest&&(this.pose=this.bones.map((e,t)=>this.rest[t].clone().invert().multiply(e.quaternion)))}clearTouch(){this.touch.clear(),this.tissue.clear(),this.reaction=null,this.voice.pause();for(let e of this.activeSurfaces??[])e.pressure.value=e.pinch.value=0}reset(){this.poseRevision=(this.poseRevision||0)+1,this.release(),this.contact=null,this.clearTouch(),this.pose=null,this.wrists={Left:[0,0],Right:[0,0]};for(let e of Object.values(this.limbs??{}))e.angles=e.restAngles.slice();this.rest&&this.bones.forEach((e,t)=>e.quaternion.copy(this.rest[t])),this.awake=!0}tick(e,t=e){if(!this.ready)return!1;let n=this.touch.tick(t),s=this.tissue.tick(e);if(!this.grab&&!this.awake)return n||s;this.avatar.group.updateMatrixWorld(!0),Ko(this.pelvicPose.value,this.limbs),e=Zu(e,.001,.033);let r=!1,o=Bt();this.bones.forEach((a,c)=>{o.setFromMatrixPosition(a.matrixWorld);let l=this.motion[c],h=this.velocity[c];l.addScaledVector(this.previous[c].sub(o),.55).clampLength(0,.032),this.previous[c].copy(o),h.addScaledVector(l,-175*e).multiplyScalar(Math.exp(-13*e)),l.addScaledVector(h,e),l.lengthSq()+h.lengthSq()*.01>1e-9?r=!0:(l.set(0,0,0),h.set(0,0,0))});for(let a of this.activeSurfaces){let c=this.contact===a&&this.grab,l=c&&!["pinch","slap"].includes(c.mode)?this.strength*(c.support??1):0,h=c?.mode==="pinch"&&c.anchor?this.strength:0;for(let[f,u,d]of[[a.pressure,l,l?29:17],[a.pinch,h,h?23:20]])f.value+=(u-f.value)*(1-Math.exp(-t*d)),Math.abs(u-f.value)<.001?f.value=u:r=!0}return this.awake=r||!!this.grab,!0}};var ju={sundress:{name:"Marigold sundress",color:"#cd863b",hem:.37,flare:.055,pleat:.005},cocktail:{name:"Garnet cocktail dress",color:"#802d49",hem:.44,flare:.015,pleat:0},gown:{name:"Midnight gown",color:"#32496c",hem:.12,flare:.11,pleat:.009}},um=28;function fm(i,e){let{mesh:t,indices:n}=i.bodySurface,{position:s,skinIndex:r,skinWeight:o}=t.geometry.attributes,a=i.metrics().height,c=64,l=24,h=l+um,f=[],u=[],d=[],g=[],y=[],m=Array.from({length:s.count},(v,S)=>!/Arm|Hand|Shoulder/.test(i.bones[r.getX(S)].name)),p=[];for(let v=0;v<n.length;v+=3){let S=[n[v],n[v+1],n[v+2]];S.every(_=>m[_])&&p.push(S)}let b=Array.from({length:c},(v,S)=>2*Math.PI*S/c),M=b.map(Math.cos),x=b.map(Math.sin);for(let v=0;v<=h;v++){let S=v<l?ge.lerp(e.hem,.62,v/l):ge.lerp(.62,.765,(v-l)/(h-l)),_=(S-e.hem)/(.765-e.hem),E=a*S,A=a*.535,P=Math.max(A,E),I=[];for(let z of p)for(let G=0;G<3;G++){let W=z[G],Z=z[(G+1)%3],oe=s.getY(W),pe=s.getY(Z);if(oe>P==pe>P)continue;let Ae=(P-oe)/(pe-oe);I.push([ge.lerp(s.getX(W),s.getX(Z),Ae),ge.lerp(s.getZ(W),s.getZ(Z),Ae),Ae<.5?W:Z])}let L=(Math.max(...I.map(z=>z[1]))+Math.min(...I.map(z=>z[1])))/2,D=b.map((z,G)=>Math.max(...I.map(([W,Z])=>W*M[G]+(Z-L)*x[G]))),U=Math.max(0,(A-E)/(A-a*e.hem));for(let z=0;z<=c;z++){let G=z%c,W=b[G],Z=1/0;for(let j=0;j<c;j++){let he=M[j]*M[G]+x[j]*x[G];he>.001&&(Z=Math.min(Z,D[j]/he))}Z+=.012+U*(e.flare+e.pleat*Math.cos(12*W));let oe=Z*M[G],pe=L+Z*x[G];f.push(oe,E-.012*Math.pow(_,12)*Math.max(0,Math.sin(W))**6,pe),u.push(z/c,_);let Ae=0,Te=1/0;for(let[j,he,me]of I){let Ue=(j-oe)**2+(he-pe)**2;Ue<Te&&(Te=Ue,Ae=me)}for(let j=0;j<4;j++)g.push(r.getComponent(Ae,j)),y.push(o.getComponent(Ae,j));if(v&&z){let j=v*(c+1)+z,he=j-c-2;d.push(he,j-1,j,he,j,he+1)}}}let T=3*(c+1);for(let v=0;v<8;v++)for(let S=h-1;S>0;S--)for(let _=1;_<c/2;_++){let E=S*T+3*_+2,A=f[E+T-1]-f[E-1],P=f[E+T],I=f[E-T];f[E]=Math.max(f[E],P-.85*A,.5*f[E]+.25*(P+I))}let w=new wt;w.setAttribute("position",new Je(f,3)),w.setAttribute("uv",new Je(u,2)),w.setAttribute("skinIndex",new ii(g,4)),w.setAttribute("skinWeight",new Je(y,4)),w.setIndex(d),w.userData.normalSeams=Uint32Array.from({length:2*(h+1)},(v,S)=>Math.floor(S/2)*(c+1)+(S%2===0?c:0));let C=new mn(w,new qt({color:e.color,roughness:.76,side:It}));return C.name="clothes-dress",C.frustumCulled=!1,C.castShadow=C.receiveShadow=!0,C.bind(t.skeleton,t.bindMatrix),i.updateGarmentNormals(C),C}function dm(i,e){let{position:t}=i.geometry.attributes,n=t.array,s=i.geometry.userData.normalSeams.length/2,r=t.count/s,o=r-1,a=n.slice(),c=new Float32Array(3);for(let l=0;l<12;l++){a.set(n);for(let h=s-um;h<s;h++){for(let u=0;u<o;u++){let d=3*(h*r+u),g=u?d-3:d+3*(o-1),y=u===o-1?d-3*(o-1):d+3;for(let p=d;p<d+3;p++){let b=(a[g+p-d]+a[y+p-d])*.5,M=h===s-1?a[p]:(a[p-3*r]+a[p+3*r])*.5;n[p]=.2*a[p]+.4*(b+M)}let m=e.sample(n[d],n[d+1],n[d+2],c);if(m<.016){let p=Math.hypot(...c);if(p<.01)n.set(a.subarray(d,d+3),d);else for(let b=0;b<3;b++)n[d+b]+=(.016-m)*c[b]/p}}let f=3*h*r;n.copyWithin(f+3*o,f,f+3)}}}var pm={traditional:"Traditional sarees",modern:"Modern sarees",black:"Black sarees",lehenga:"Lehengas",kurti:"Kurtis & sets",dress:"One-piece dresses",original:"Original outfits"},$u={banarasi:{name:"Ruby Banarasi saree",group:"traditional",cut:"saree",fabric:"#a31f40",accent:"#edb96b",blouse:"#63152d",weave:"brocade",hem:.035,flare:.045,fold:.018,drape:.58,tailoring:{neck:"sweetheart",back:"round",sleeve:.63,closure:"front",weave:"brocade"}},kanjivaram:{name:"Emerald Kanjivaram saree",group:"traditional",cut:"saree",fabric:"#146b56",accent:"#eac779",blouse:"#8e2548",weave:"checks",hem:.037,flare:.057,fold:.016,drape:.62,tailoring:{neck:"round",back:"u",sleeve:.94,closure:"front",dori:!0,weave:"brocade"}},kasavu:{name:"Ivory Kerala kasavu saree",group:"traditional",cut:"saree",fabric:"#f1e4ca",accent:"#b3863d",blouse:"#7e2d34",weave:"plain",hem:.045,flare:.041,fold:.017,drape:.53,tailoring:{neck:"boat",back:"boat",sleeve:.84,closure:"back",weave:"plain"}},bandhani:{name:"Magenta Bandhani saree",group:"traditional",cut:"saree",fabric:"#a92f69",accent:"#ffe1a6",blouse:"#652358",weave:"bandhani",hem:.046,flare:.059,fold:.021,drape:.57,tailoring:{neck:"square",back:"u",sleeve:.38,closure:"front",dori:!0,weave:"bandhani"}},organza:{name:"Blush floral organza saree",group:"modern",cut:"saree",fabric:"#e1a5ad",accent:"#a04568",blouse:"#9e5369",weave:"floral",hem:.044,flare:.062,fold:.016,drape:.41,tailoring:{neck:"square",back:"square",sleeve:.58,puff:.024,closure:"back",weave:"floral"}},satin:{name:"Ink satin pre-draped saree",group:"modern",cut:"saree",fabric:"#26365c",accent:"#8fa4d1",blouse:"#243050",weave:"plain",hem:.063,flare:.028,fold:.008,drape:.3,asymmetry:.04,roughness:.34,tailoring:{neck:"v",back:"v",sleeve:0,closure:"back",weave:"plain"}},ruffle:{name:"Lilac ruffle saree",group:"modern",cut:"saree",fabric:"#a892cd",accent:"#ebd9fb",blouse:"#644885",weave:"plain",hem:.063,flare:.095,fold:.025,drape:.39,ruffle:!0,tailoring:{neck:"round",back:"u",sleeve:.4,puff:.021,closure:"front",dori:!0,weave:"plain"}},bridal:{name:"Maroon bridal lehenga",group:"lehenga",cut:"lehenga",fabric:"#7c2338",accent:"#f1b962",blouse:"#751d34",weave:"brocade",hem:.037,flare:.23,fold:.031,drape:.45},mirrorwork:{name:"Peacock mirror-work lehenga",group:"lehenga",cut:"lehenga",fabric:"#176d7e",accent:"#d3e9d8",blouse:"#144758",weave:"mirrors",hem:.071,flare:.166,fold:.026,drape:.34},floralLehenga:{name:"Peach floral lehenga",group:"lehenga",cut:"lehenga",fabric:"#e79d79",accent:"#a3415a",blouse:"#bd6170",weave:"floral",hem:.055,flare:.194,fold:.02},straightKurti:{name:"Indigo straight-cut kurti",group:"kurti",cut:"kurti",fabric:"#304d80",accent:"#f1ddc2",blouse:"#e7d9bd",weave:"checks",hem:.34,flare:.015,fold:.003,sleeve:.69,sideSlits:!0},anarkali:{name:"Wine Anarkali set",group:"kurti",cut:"kurti",fabric:"#8b345f",accent:"#edb77e",blouse:"#5c2548",weave:"brocade",hem:.17,flare:.14,fold:.019,sleeve:.88},chikankari:{name:"Mint chikankari kurti set",group:"kurti",cut:"kurti",fabric:"#9abeaa",accent:"#fbf6e7",blouse:"#ece6d9",weave:"floral",hem:.27,flare:.044,fold:.008,sleeve:.82,sideSlits:!0},sharara:{name:"Mustard kurti and sharara",group:"kurti",cut:"kurti",fabric:"#bb8229",accent:"#ffe0a4",blouse:"#a76b25",weave:"mirrors",hem:.395,flare:.042,fold:.01,sleeve:.43,trouserFlare:.057},wrapMidi:{name:"Terracotta wrap midi",group:"dress",cut:"wrap",fabric:"#b75946",accent:"#f5b38f",weave:"plain",hem:.25,flare:.062,fold:.013,asymmetry:.052,sleeve:.41},floralMaxi:{name:"Garden floral maxi",group:"dress",cut:"scoop",fabric:"#304d3f",accent:"#e7b0a5",weave:"floral",hem:.068,flare:.125,fold:.017,straps:.13},slipMidi:{name:"Champagne satin slip dress",group:"dress",cut:"scoop",fabric:"#c99a76",accent:"#f0ca9f",weave:"plain",hem:.24,flare:.036,fold:.004,straps:.055,roughness:.35},swingMini:{name:"Lilac fit-and-flare mini",group:"dress",cut:"scoop",fabric:"#8967ac",accent:"#dcc2e7",weave:"plain",hem:.447,flare:.101,fold:.019,straps:.24},eveningOneShoulder:{name:"Cobalt one-shoulder gown",group:"dress",cut:"oneShoulder",fabric:"#284ba0",accent:"#8babea",weave:"plain",hem:.043,flare:.108,fold:.012,straps:.29,asymmetry:.046,roughness:.47},blackGold:{name:"Black gold-border silk saree",group:"black",cut:"saree",fabric:"#171922",accent:"#d9ad5d",blouse:"#31202a",weave:"brocade",hem:.042,flare:.052,fold:.019,drape:.51,tailoring:{neck:"boat",back:"square",sleeve:.92,closure:"back",weave:"brocade"}},blackSequin:{name:"Black sequin saree",group:"black",cut:"saree",fabric:"#191826",accent:"#b2a4bd",blouse:"#252034",weave:"mirrors",hem:.052,flare:.036,fold:.012,drape:.35,roughness:.45,tailoring:{neck:"sweetheart",back:"u",sleeve:0,closure:"front",dori:!0,weave:"mirrors"}},blackFloral:{name:"Black floral organza saree",group:"black",cut:"saree",fabric:"#1e1d27",accent:"#d88d99",blouse:"#392337",weave:"floral",hem:.046,flare:.073,fold:.016,drape:.46,tailoring:{neck:"v",back:"v",sleeve:.52,puff:.026,closure:"back",weave:"floral"}}};var hi=256,Ju=["main","top","drape","trousers"],mm=[...Ju,"sleeve","cord","tassel"];function gm(i,e,t,n){let s=n?mm:Ju,r=n?hi*2:hi;return[(1.5+(r-3)*e)/r,(s.indexOf(i)+(1.5+(hi-3)*t)/hi)/s.length]}function vm(i){let e=i.tailoring?mm:Ju,t=i.tailoring?hi*2:hi,n=new Uint8Array(t*hi*e.length*4),s=new He(i.fabric),r=new He(i.accent),o=new He(i.blouse??i.fabric),a=new He,c=o.clone().lerp(r,.58);e.forEach((h,f)=>{let u=h==="top"||h==="sleeve",d=u||h==="trousers"?o:s,g=u&&i.tailoring?i.tailoring.weave:i.weave;for(let y=0;y<hi;y++)for(let m=0;m<t;m++){let p=(m+.5)/t,b=(y+.5)/hi,M=h==="drape"?Math.min(p,1-p,b,1-b):Math.min(b,1-b),x=h==="drape"||h==="main"&&(i.cut==="saree"||i.cut==="lehenga"||i.cut==="kurti"&&b<.5),T=x&&(M<.013||M>.026&&M<.058),w=x&&M>.066&&M<.087&&(m+y)%6<3,C=h==="drape"?4:12,v=h==="drape"?12:9,S=Math.floor(b*v)%2*.5,_=(p*C+S)%1-.5,E=b*v%1-.5,A=Math.hypot(_,E),P=Math.atan2(E,_),I=0;switch(g){case"brocade":I=A<.13+.1*Math.cos(P*4)?.84:0;break;case"checks":I=Math.abs(_)<.08||Math.abs(E)<.065?.36:0;break;case"bandhani":I=Math.abs(A-.17)<.065?.88:0;break;case"floral":I=A<.17+.1*Math.cos(P*5)?.7:0;break;case"mirrors":I=Math.abs(_)+Math.abs(E)<.22?.85:0;break}let L=T?.94:w?.65:I*(h==="trousers"?0:u&&i.tailoring?.55:1),D=.96+.045*((m+y)%2)+.018*Math.sin(m*1.7+y*.6);if(a.copy(d).lerp(r,L).multiplyScalar(D),u&&i.tailoring){let z=h==="sleeve"?1-b:Math.min(b,1-b),G=h==="sleeve"&&i.tailoring.sleeve>0;(z<.016||G&&z>.049&&z<.061)&&a.lerp(r,.75),G&&z>.017&&z<.049&&a.lerp(r,.3+I*.4),z>.02&&z<.029&&m%7<4&&a.lerp(c,.67),h==="top"&&u_(a,r,c,p,b,i.tailoring.closure)}h==="cord"&&a.copy(c).multiplyScalar(.78+.22*Math.cos(Math.PI*2*(4*p-12*b))),h==="tassel"&&a.copy(b<.3?r:c).multiplyScalar(.78+.21*Math.cos(Math.PI*2*(b<.3?8*b:17*p))),a.convertLinearToSRGB();let U=4*((f*hi+y)*t+m);n[U]=Math.min(255,a.r*255),n[U+1]=Math.min(255,a.g*255),n[U+2]=Math.min(255,a.b*255),n[U+3]=255}});let l=new wn(n,t,hi*e.length);return l.colorSpace=tn,l.magFilter=Pt,l.minFilter=Fn,l.generateMipmaps=!0,l.needsUpdate=!0,l}function u_(i,e,t,n,s,r){let o=n<.5,a=o?.25:.75,c=Math.abs(n-a),l=Math.abs(c-(.083-.024*Math.sin(Math.PI*s)+.037*s**3));if(l<.0028&&i.multiplyScalar(.76),l>.0028&&l<.005&&Math.floor(s*70)%3!==0&&i.lerp(t,.25),o!==(r==="front")||c>.016)return;let h=(n-a)*510;if(h>-6&&h<6&&i.multiplyScalar(.76+.2*(h+6)/12),h<-5&&Math.floor(s*70)%3!==0&&i.lerp(t,.52),s<.11||s>.9)return;let f=((s-.12)*5%1-.5)*45,u=Math.abs(Math.hypot((h+2)*.85,f)-2.3)<.72;(h>=-.3&&h<=4.5&&Math.abs(f-Math.max(0,h-2.5)*.86)<.65||u)&&i.lerp(e,f>=0?.55:.92)}var kc=Math.PI*2,{clamp:f_,lerp:d_,smoothstep:_s}=ge;function xm({grid:i,ring:e,avatar:t,names:n,height:s,points:r,triangles:o,normal:a,vertex:c,faces:l},h){let f=["Left","Right"].map(C=>{let v=t.bones[n.indexOf(C+"Arm")].getWorldPosition(new F),S=t.bones[n.indexOf(C+"ForeArm")].getWorldPosition(new F),_=S.clone().sub(v).normalize(),E=new F(0,0,1).addScaledVector(_,-_.z).normalize(),A=new F().crossVectors(_,E),P=h.sleeve?v.distanceTo(S)*h.sleeve:-.002;return{shoulder:v,axis:_,depth:E,across:A,reach:P}}),u=(f[0].shoulder.x-f[1].shoulder.x)*.5,d=(f[0].shoulder.z+f[1].shoulder.z)*.5,g=s*.652,y=h.closure==="front"?.25:.75,m=C=>{let v=f[C.x>=0?0:1],S=C.clone().sub(v.shoulder),_=S.dot(v.axis),E=C.x/u,A=(C.z-d)/.092,P=A>=0?h.neck:h.back,I=p_(P,Math.abs(E))*s,L=(Math.atan2(A,E)/kc+1)%1,D=(Math.atan2(S.dot(v.depth),S.dot(v.across))/kc+1)%1,U=_s(_,-.014,v.reach),z=Math.abs(v.shoulder.x)*(h.sleeve?1.03:.92);return{sleeveU:D,sleeveV:U,elbowDistance:_,around:L,v:f_((C.y-g)/(I-g),0,1),cuts:[C.y-g,I-C.y,Math.max(v.reach-_,z-Math.abs(C.x))]}},p=r.map((C,v)=>({point:C,nearest:v,info:m(C),n:new F().fromBufferAttribute(a,v)})),b=new Map;function M(C,v,S){let{point:_,n:E,info:A,nearest:P}=C,I=v?A.sleeveU:A.around,L=v?A.sleeveV:A.v,U=(C.key??String(P))+"/"+v+"/"+S;if(b.has(U))return b.get(U);let z=(h.puff??0)*Math.sin(Math.PI*A.sleeveV)*_s(A.elbowDistance,-.018,.025)*(1+.12*Math.cos(12*kc*A.sleeveU)),G=.0022*Math.exp(-(((A.around-y)/.014)**2)),W=_.clone().addScaledVector(E,.0085+z+G),Z=c(W,P,v?"sleeve":"top",S?1:I,L);return b.set(U,Z),Z}for(let C of o){let v=Array.from(C,A=>p[A]);if(v.every(A=>A.point.y<g||A.point.y>s*.857||A.info.elbowDistance>.32))continue;for(let A=0;A<3&&v.length;A++){let P=[];for(let I=0;I<v.length;I++){let L=v[I],D=v[(I+1)%v.length],U=L.info.cuts[A],z=D.info.cuts[A];if(U>=0&&P.push(L),U>0&&z<0||U<0&&z>0){let G=U/(U-z),W=L.point.clone().lerp(D.point,G),Z=[L.key??L.nearest,D.key??D.nearest].sort().join("-")+":"+A,oe=G<.5?L.nearest:D.nearest,pe=m(W);pe.cuts[A]=0,A===0&&(pe.v=0),A===1&&(pe.v=1),A===2&&(pe.sleeveV=1),P.push({point:W,n:L.n.clone().lerp(D.n,G).normalize(),info:pe,nearest:oe,key:Z})}}v=P}if(v.length<3)continue;let S=!!h.sleeve&&v.reduce((A,P)=>A+P.info.elbowDistance,0)/v.length>.035&&v.reduce((A,P)=>A+Math.abs(P.point.x),0)/v.length>u,_=v.some(A=>(S?A.info.sleeveU:A.info.around)>.82),E=v.map(A=>M(A,S,_&&(S?A.info.sleeveU:A.info.around)<.18));for(let A=2;A<E.length;A++)l.push(E[0],E[A-1],E[A])}if(!h.dori)return;let x=.752,T=([C,v,S])=>{let[_,E]=e(1.5*Math.PI+C,x-v,.02+S);return{point:_,nearest:E}};function w(C,v,S,_=!1){let E=C.map(T),A=new Dn(E.map(P=>P.point));i(S,16,8,(P,I)=>{let L=A.getPoint(I),D=A.getTangent(I),U=new F(0,0,-1),z=new F().crossVectors(D,U).normalize(),G=kc*P,W=_?v*(.32+.68*I)*(1+.06*Math.cos(6*G)):v,Z=E[Math.round(I*(E.length-1))].nearest;return L.addScaledVector(z,W*Math.cos(G)).addScaledVector(U,W*Math.sin(G)),[L,Z]})}w([[-.86,0,-.008],[-.54,.011,0],[0,.017,.005],[.54,.011,0],[.86,0,-.008]],.0017,"cord");for(let C of[-1,1]){w([[0,.017,.007],[C*.22,.002,.008],[C*.28,.012,.01],[C*.18,.027,.011],[0,.017,.009]],.00145,"cord");let v=C<0?.088:.075;w([[0,.017,.01],[C*.09,.039,.009],[C*.16,v,.007]],.0015,"cord"),w([[C*.16,v,.007],[C*.17,v+.008,.006],[C*.18,v+.016,.006]],.0048,"tassel",!0)}}function p_(i,e){let t,n;switch(i){case"boat":t=.799,n=_s(e,.28,.63);break;case"v":t=.721,n=Math.min(1,e/.58);break;case"u":t=.678,n=_s(e,.1,.64);break;case"square":t=.739,n=_s(e,.4,.59);break;case"sweetheart":t=.738,n=.27*_s(e,0,.27)+.73*_s(e,.35,.6);break;default:t=.755,n=_s(e,.08,.62);break}return d_(t,.855,n)}var Br=Math.PI*2,ym=Array.from({length:32},(i,e)=>{let t=Br*e/32;return[Math.cos(t),Math.sin(t)]}),Hi=ge.lerp,m_=new Set(["saree","lehenga"]);function _m(i,e){let{mesh:t,indices:n}=i.bodySurface,{position:s,normal:r,skinIndex:o,skinWeight:a}=t.geometry.attributes,c=i.metrics().height,l=i.bones.map(P=>P.name.split(":").at(-1)),h=Array.from({length:s.count},(P,I)=>new F().fromBufferAttribute(s,I)),f=h.map((P,I)=>l[o.getX(I)]),u=[];for(let P=0;P<n.length;P+=3)u.push(n.slice(P,P+3));let d=[],g=[],y=[],m=[],p=[];function b(P,I,L,D,U){let z=d.length/3;d.push(P.x,P.y,P.z),g.push(...gm(L,D,U,e.tailoring));for(let G=0;G<4;G++)m.push(o.getComponent(I,G)),p.push(a.getComponent(I,G));return z}function M(P,I,L,D,U=0){let z=d.length/3;for(let G=0;G<=I;G++)for(let W=0;W<=L;W++){let Z=W/L,oe=G/I,[pe,Ae]=D(Z,oe);if(b(pe,Ae,P,Z,Hi(U,1-U,oe)),G&&W){let Te=z+G*(L+1)+W,j=Te-L-2;y.push(j,Te-1,Te,j,Te,j+1)}}}let x=P=>bm(h,u,P,new F,new F(0,1,0),new F(1,0,0),new F(0,0,1)),T=x(P=>!/Arm|Hand|Shoulder/.test(f[P]));function w(P,I,L){let D=Math.min(.824,I),[U,z]=T(D*c,P,L);return U.y=I*c,[U,z]}let C=m_.has(e.cut),v=e.cut==="kurti",S=e.cut==="saree"?.597:.575;if(M("main",32,48,(P,I)=>{let L=Br*P,D=Math.max(0,Math.sin(L)),U=Math.abs(Math.cos(L)),z=C?S:Ku(e.cut,L),G=e.hem+(e.asymmetry??0)*D*(.5+.5*Math.cos(L)),W=e.sideSlits?U**30*.069*(1-I)**3:0,Z=Hi(G,z,I)+W,oe=Math.max(0,(.58-Z)/(.58-e.hem)),pe=Math.cos((e.cut==="saree"?16:12)*L),Ae=e.fold*pe*(e.cut==="saree"?.45+.55*D**8:1),Te=e.ruffle?.016*Math.cos(16*L+24*I)*(1-I)**2:0,[j,he]=w(L,Math.max(.53,Z),.014+oe*(e.flare*oe**.25+Ae+Te));return j.y=Z*c,[j,he]}),e.tailoring?xm({avatar:i,names:l,grid:M,ring:w,height:c,points:h,triangles:u,normal:r,vertex:b,faces:y},e.tailoring):C&&M("top",8,40,(P,I)=>{let L=Br*P,D=.655+.011*Math.max(0,Math.sin(L));return w(L,Hi(D,Ku("blouse",L),I),.013)}),C&&!e.tailoring||e.straps){let P=e.straps??.25;for(let I of e.cut==="oneShoulder"?[-1]:[-1,1])M("top",14,5,(L,D)=>{let U=(I>0?0:Math.PI)+(I>0?1:-1)*Hi(1.02,-1.03,D),z=Ku(C?"blouse":e.cut,U),G=Math.sin(Math.PI*D),W=Hi(z-.023,.828,G**.6);return w(U+(L-.5)*P*(1-.27*G),W,.021)})}if(e.drape){let P=e.cut==="saree"?[[.54,.585],[1.28,.637],[2,.739],[2.76,.82],[3.45,.82],[4.08,.655],[4.25,.405]]:[[.62,.573],[1.36,.628],[2.02,.733],[2.76,.82],[3.45,.82],[4.02,.678],[4.36,.479]],I=new wr(P.map(([L,D])=>new Se(L,D)));M("drape",30,14,(L,D)=>{let{x:U,y:z}=I.getPoint(D),G=I.getTangent(D).multiply(new Se(.14,c)).normalize(),W=e.drape*(.14+.05*D),Z=(L-.5)*W,oe=(.003+(e.ruffle?.012:.004)*(1-D))*Math.cos(Br*L*3),pe=Math.min(.837,z+G.x*Z/c),[Ae,Te]=w(U-G.y*Z/.14,Math.max(.56,pe),.035+oe+Math.max(0,.6-pe)*.39);return Ae.y=pe*c,[Ae,Te]})}if(e.sleeve)for(let P of["Left","Right"]){let I=i.bones[l.indexOf(P+"Arm")].getWorldPosition(new F),L=i.bones[l.indexOf(P+"ForeArm")].getWorldPosition(new F),D=new F().subVectors(L,I).normalize(),U=new F(0,0,1).addScaledVector(D,-D.z).normalize(),z=new F().crossVectors(D,U),G=bm(h,u,W=>f[W].startsWith(P)&&/Arm|Shoulder/.test(f[W]),I,D,z,U);M(v?"main":"top",12,24,(W,Z)=>G(Hi(.004,I.distanceTo(L)*e.sleeve,Z),Br*W,.013),.12)}if(v)for(let P of[-1,1]){let I=x(D=>P*h[D].x>0),L=e.trouserFlare?.086:.108;M("trousers",22,24,(D,U)=>I(Hi(L,.476,U)*c,Br*D,.011+(e.trouserFlare??0)*(1-U)**1.8))}let _=new wt;_.setAttribute("position",new Je(d,3)),_.setAttribute("uv",new Je(g,2)),_.setAttribute("skinIndex",new ii(m,4)),_.setAttribute("skinWeight",new Je(p,4)),_.setIndex(y),_.computeVertexNormals();let E=new qt({map:vm(e),roughness:e.roughness??.69,side:It}),A=new mn(_,E);return A.name="clothes-wardrobe",A.frustumCulled=!1,A.castShadow=A.receiveShadow=!0,A.bind(t.skeleton,t.bindMatrix),A}function Ku(i,e){let t=Math.max(0,Math.sin(e)),n=Math.abs(Math.cos(e));switch(i){case"kurti":return .757+.065*n**2-.036*t**12;case"wrap":return .755+.063*n**2-.051*t**4;case"scoop":return .774-.042*t**4;case"oneShoulder":return .769-.037*Math.cos(e);default:return .774-.027*t**3}}function bm(i,e,t,n,s,r,o){let a=i.map(f=>{let u=f.clone().sub(n);return[u.dot(r),u.dot(o),u.dot(s)]}),c=i.map((f,u)=>t(u)),l=new Map;for(let f of e)if(f.every(u=>c[u]))for(let u=0;u<3;u++){let d=Math.min(f[u],f[(u+1)%3]),g=Math.max(f[u],f[(u+1)%3]);l.set(d*i.length+g,[d,g])}let h=new Map;return(f,u,d)=>{let g=Math.round(f*400),y=h.get(g);if(!y){let E=g/400,A=[];for(let[L,D]of l.values()){let[U,z,G]=a[L],[W,Z,oe]=a[D];if(G>E==oe>E)continue;let pe=(E-G)/(oe-G);A.push([Hi(U,W,pe),Hi(z,Z,pe),pe<.5?L:D])}let P=[0,1].map(L=>(Math.min(...A.map(D=>D[L]))+Math.max(...A.map(D=>D[L])))*.5),I=ym.map(([L,D])=>Math.max(...A.map(([U,z])=>(U-P[0])*L+(z-P[1])*D)));y={contacts:A,center:P,hull:I},h.set(g,y)}let{contacts:m,center:p,hull:b}=y,M=Math.cos(u),x=Math.sin(u),T=1/0;ym.forEach(([E,A],P)=>{let I=E*M+A*x;I>.001&&(T=Math.min(T,b[P]/I))});let w=p[0]+T*M,C=p[1]+T*x,v,S=1/0;for(let[E,A,P]of m){let I=(E-w)**2+(A-C)**2;I<S&&(S=I,v=P)}return[n.clone().addScaledVector(s,f).addScaledVector(r,w+d*M).addScaledVector(o,C+d*x),v]}}var On={female:{name:"Female model",sex:"female",hair:"Side-swept wavy lob"},mira:{name:"Mira",sex:"female",height:.32,weight:.62,tone:6,outfit:4,hair:"French bob"},ada:{name:"Ada",sex:"female",height:.76,muscle:.73,tone:4,outfit:6,hair:"Long layers"}},ea=9;On.yuna={...On.female,name:"Yuna",tone:ea,hair:"Sleek Low Ponytail with Face-Framing Strands"};function wm(i,e,t){if(i!=="yuna"||t>=5)return e;let n={...e};return n.tone===7&&(n.tone=ea),n.hair===On.female.hair&&(n.hair=On.yuna.hair),n}var ef={female:"aura",mira:"ciciMedium",ada:"ciciMature",yuna:"aura"},tf={Brown:"#4e362c",Blonde:"#e5c388"},nf={"Face and neck":["cheekBones","jaw","eyeOpening","eyeFold","noseBridge","upperLip","cupidsBow","earLobe","neckWidth"],"Facial proportions":["browDepth","cheekVolume","chinWidth","chinHeight","chinProminence","foreheadSlope","eyeSize","eyeTilt","browHeight","noseDepth","noseTip","mouthWidth","mouthDepth","mouthCorners","lowerLip"],"Chest and back":["pectoral","dorsi","chest","hips"],"Arms and hands":["deltoid","upperArm","forearm","wrist","fingers"],"Legs and feet":["thigh","knee","calf","ankle","footWidth"]},Qu={female:{noseDepth:.16,mouthWidth:.18,mouthCorners:.19,eyeTilt:.09,cheekBones:.16,eyeFold:.12,upperLip:.09,earLobe:.12,pectoral:.08,dorsi:.12,forearm:.16,thigh:.17,calf:.19,fingers:.07},mira:{chinHeight:.19,eyeSize:.14,eyeTilt:.18,browHeight:.11,noseTip:-.21,mouthCorners:.12,jaw:-.13,cupidsBow:.22,upperLip:.17,hips:.16,deltoid:.09,calf:.12,footWidth:.1},ada:{jaw:.3,chinWidth:.22,mouthWidth:.32,upperLip:.24,lowerLip:.19,eyeFold:.17,cheekBones:.29,noseBridge:.19,earLobe:-.12,pectoral:.24,dorsi:.28,deltoid:.34,thigh:.27,calf:.26}};Qu.yuna={...Qu.female,jaw:-.3,chinWidth:-.25,chinHeight:.1,chinProminence:.15,cheekBones:.1,cheekVolume:.15,noseWidth:-.25,nostrils:-.15,noseTipWidth:-.2,noseBridge:-.1,noseDepth:.05,noseTip:.15,upperLip:.15,lowerLip:.1,cupidsBow:.3,mouthWidth:-.1,mouthCorners:.08,eyeSize:-.05,eyeOpening:-.1,eyeTilt:.12,eyeFold:0,earSize:-.15,earLobe:0};var g_={jaw:-.56,chinWidth:-.42,chinHeight:-.28,chinProminence:-.16,cheekVolume:.49,cheekBones:.2,browDepth:-.45,browHeight:.16,eyeOpening:.12,upperLip:.18,lowerLip:.17,cupidsBow:.12},v_=["earSize","earAngle","headOval","headHeart","foreheadSlope","browAngle","eyeSize","eyeSpacing","noseWidth","noseLength","noseTipWidth","nostrils","noseFlare","mouthHeight","faceFat","headRound","eyeHeight","noseHump","eyeBags","chinCleft"],x_=[...new Set([...Object.values(nf).flat(),...v_])];function sf(i,e){let t=i==="yuna"?{}:g_;return Object.fromEntries(x_.map(n=>[n,e.sculpt?.[n]??ge.clamp((Qu[i]?.[n]??0)+(t[n]??0),-1,1)]))}function Mm(i){let{mesh:e,indices:t}=i.bodySurface,n=i.bones.map(l=>/:Spine[12]?$/.test(l.name)),r=i.bones.find(l=>l.name.endsWith(":Spine2")).matrixWorld.elements,o;for(let l of i.group.children){if(l!==e&&!l.name.startsWith("clothes-"))continue;let{position:h,skinIndex:f,skinWeight:u}=l.geometry.attributes,d=l.geometry.getAttribute("breathField")??new pt(new Float32Array(h.count*3),3),g=d.array;for(let y=0;y<h.count;y++){let m=0;for(let p=0;p<4;p++)n[f.getComponent(y,p)]&&(m+=u.getComponent(y,p));g[3*y]=m*(h.getX(y)-r[12]),g[3*y+2]=m*(h.getZ(y)-r[14])}l.geometry.setAttribute("breathField",d),d.needsUpdate=!0,l===e&&(o=g)}let a=e.geometry.attributes.position,c=0;for(let l=0;l<t.length;l+=3){let h=t[l],f=t[l+1],u=t[l+2],d=a.getX(f)-a.getX(h),g=a.getY(f)-a.getY(h),y=a.getZ(f)-a.getZ(h),m=a.getX(u)-a.getX(h),p=a.getY(u)-a.getY(h),b=a.getZ(u)-a.getZ(h),M=o[3*h]+o[3*f]+o[3*u],x=o[3*h+2]+o[3*f+2]+o[3*u+2];c+=((g*b-y*p)*M+(d*p-g*m)*x)/6}if(!(c>0))throw new Error("Invalid thorax surface orientation or skin weights");return .001/c}function Sm(i,e){let t=i.geometry,n=t.index.array,s=t.attributes.uv,r=new Map,o=40,a=(m,p)=>m+","+p;for(let m=0;m<n.length;m+=3){let p=[n[m],n[m+1],n[m+2]],b=p.map(x=>s.getX(x)*o),M=p.map(x=>s.getY(x)*o);for(let x=Math.floor(Math.min(...b));x<=Math.floor(Math.max(...b));x++)for(let T=Math.floor(Math.min(...M));T<=Math.floor(Math.max(...M));T++){let w=a(x,T);r.has(w)||r.set(w,[]),r.get(w).push(m)}}let c=e.clone(),l=c.attributes,h=new pi,f=new F,u=new F,d=new F,g=new F;for(let m=0;m<l.position.count;m++){f.set(l.uv.getX(m),l.uv.getY(m),0);let p=Math.floor(f.x*o),b=Math.floor(f.y*o),M=[];for(let _=0;_<=3&&!M.length;_++)for(let E=p-_;E<=p+_;E++)for(let A=b-_;A<=b+_;A++)M.push(...r.get(a(E,A))??[]);if(!M.length)throw new Error("Edited garment has incompatible fabric coordinates");let x=1/0,T,w;for(let _ of M){let E=[n[_],n[_+1],n[_+2]];if([h.a,h.b,h.c].forEach((P,I)=>P.set(s.getX(E[I]),s.getY(E[I]),0)),h.getArea()<1e-12)continue;h.closestPointToPoint(f,u);let A=u.distanceToSquared(f);if(!(A>=x)&&(h.getBarycoord(u,d),x=A,T=E,w=d.toArray(),A<1e-14))break}if(!T)throw new Error("Edited garment has degenerate fabric coordinates");g.set(0,0,0);let C=new Map;T.forEach((_,E)=>{g.addScaledVector(u.fromBufferAttribute(t.attributes.position,_),w[E]);for(let A=0;A<4;A++){let P=t.attributes.skinIndex.getComponent(_,A);C.set(P,(C.get(P)??0)+w[E]*t.attributes.skinWeight.getComponent(_,A))}}),l.position.setXYZ(m,g.x,g.y,g.z);let v=[...C].sort((_,E)=>E[1]-_[1]).slice(0,4),S=v.reduce((_,[,E])=>_+E,0);for(let _=0;_<4;_++)l.skinIndex.setComponent(m,_,v[_]?.[0]??0),l.skinWeight.setComponent(m,_,(v[_]?.[1]??0)/S)}c.computeVertexNormals();let y=new mn(c,i.material);return y.name=i.name,y.bind(i.skeleton,i.bindMatrix),y.matrixWorld.copy(i.matrixWorld),y}function Am(i,e){return i.attributes.position.count===e.attributes.position.count&&i.index.count===e.index.count&&i.index.array.every((t,n)=>t===e.index.array[n])}var ta={denier:60,elasticity:.42,resistance:.72,stiffness:.36,damping:.32,friction:.55,density:180,wind:.8,direction:35,gravity:9.81},Or=1/60,Uc=class{constructor(e,t,n){this.field=n;let s=new Map,r=[],o=[];for(let a=0;a<e.length;a+=3){let c=[0,1,2].map(l=>Math.round(e[a+l]*1e5)).join("/");s.has(c)||(s.set(c,r.length/3),r.push(e[a],e[a+1],e[a+2])),o.push(s.get(c))}this.sourceVertex=new Uint32Array(r.length/3),o.forEach((a,c)=>{this.sourceVertex[a]=c}),this.initial=Float32Array.from(r),this.pattern=Uint32Array.from(t,a=>o[a]),this.settings={...ta},this.handles=new Map,this.history=[],this.gradient=new Float32Array(3),this.reset()}reset(){this.handles.clear(),this.history.length=0,this.rest=this.initial.slice(),this.pos=this.rest.slice(),this.prev=this.rest.slice(),this.origin=Uint32Array.from({length:this.rest.length/3},(r,o)=>o),this.faces=this.pattern.slice(),this.time=0,this.damage=0,this.cooldown=0,this.rebuild();let e=this.pos.length/3,t=Int32Array.from({length:e},(r,o)=>o),n=r=>{for(;t[r]!==r;)t[r]=t[t[r]],r=t[r];return r};for(let r=0;r<this.structural;r++)t[n(this.a[r])]=n(this.b[r]);let s=new Float32Array(e).fill(-1/0);for(let r=0;r<e;r++){let o=n(r);s[o]=Math.max(s[o],this.rest[3*r+1])}this.panel=t.map((r,o)=>n(o)),this.free=Float32Array.from(t,(r,o)=>this.rest[3*o+1]>s[n(o)]-.022?0:1),this.initialFree=this.free.slice(),this.updateSupport(),this.tension=0}rebuild(){let e=new Map,t=new Set,n=[],s=[],r=[],o=[],a=(c,l)=>{n.push(c),s.push(l),r.push(Math.max(1e-4,Math.hypot(...[0,1,2].map(h=>this.rest[3*c+h]-this.rest[3*l+h]))))};for(let c=0;c<this.faces.length;c+=3)for(let l=0;l<3;l++){let h=this.faces[c+l],f=this.faces[c+(l+1)%3],u=this.faces[c+(l+2)%3];if(h===f)continue;let d=Math.min(h,f)*this.rest.length+Math.max(h,f);if(e.has(d)){t.delete(d);let g=e.get(d);g!==u&&o.push(g,u)}else e.set(d,u),t.add(d),a(h,f)}this.structural=n.length,this.neighbors=Array.from({length:this.origin.length},()=>[]);for(let c=0;c<this.structural;c++)this.neighbors[n[c]].push(s[c]),this.neighbors[s[c]].push(n[c]);if(this.corners=Array.from({length:this.origin.length},()=>[]),this.faces.forEach((c,l)=>this.corners[c].push(l)),this.lips=[],!this.damage)this.originalBoundary=t;else for(let c=0;c<this.structural;c++){let l=n[c],h=s[c],f=this.origin[l],u=this.origin[h];t.has(Math.min(l,h)*this.rest.length+Math.max(l,h))&&!this.originalBoundary.has(Math.min(f,u)*this.initial.length+Math.max(f,u))&&this.lips.push(l,h)}for(let c=0;c<o.length;c+=2)a(o[c],o[c+1]);this.a=Uint32Array.from(n),this.b=Uint32Array.from(s),this.length=Float32Array.from(r),this.heat=new Float32Array(this.rest.length/3),this.clearance=this.heat.map((c,l)=>Math.min(0,this.field.sample(this.rest[3*l],this.rest[3*l+1],this.rest[3*l+2],this.gradient)-.002)),this.fitted=this.heat.map((c,l)=>{let h=l*3,f=this.field.sample(this.rest[h],this.rest[h+1],this.rest[h+2],this.gradient);return Math.max(0,Math.min(1,1-f/.035))}),this.contact=new Float32Array(this.heat.length),this.revision=(this.revision||0)+1}updateSupport(){this.attached=new Uint8Array(this.origin.length);let e=[];for(let o=0;o<this.free.length;o++)this.free[o]||(this.attached[o]=1,e.push(o));for(;e.length;)for(let o of this.neighbors[e.pop()])this.attached[o]||(this.attached[o]=1,e.push(o));let t=.095,n=new Float32Array(this.origin.length).fill(t),s=o=>{n[o]>0&&(n[o]=0,e.push(o))};for(let o of this.lips)s(o);for(let o=0;o<this.initialFree.length;o++)!this.initialFree[o]&&this.free[o]&&s(o);let r=this.rest;for(let o=0;o<e.length;o++){let a=e[o],c=3*a;for(let l of this.neighbors[a]){let h=3*l,f=n[a]+Math.hypot(r[c]-r[h],r[c+1]-r[h+1],r[c+2]-r[h+2]);f<n[l]-1e-6&&(n[l]=f,e.push(l))}}if(this.support=n.map((o,a)=>{let c=Math.min(1,o/t);return this.attached[a]*c*c*(3-2*c)}),this.contactEdges=[],this.damage)for(let o=0;o<this.structural;o++){let a=this.a[o],c=this.b[o];if(!this.attached[a]||n[a]>=t&&n[c]>=t)continue;let l=3*a,h=3*c,f=this.field.sample((r[l]+r[h])*.5,(r[l+1]+r[h+1])*.5,(r[l+2]+r[h+2])*.5,this.gradient);f>0&&this.contactEdges.push({i:o,clearance:Math.min(.008,f)})}}remember(){this.history.push(this.snapshot()),this.history.length>8&&this.history.shift()}releaseAttachment(e,t){let{face:n,weights:s,target:r,start:o}=e;if(!o||Math.hypot(...r.map((d,g)=>d-o[g]))<.12*t)return!1;let a=this.faces[3*n+s.indexOf(Math.max(...s))],c=[a],l=new Set(c),h=[],f=this.rest,u=3*a;for(;c.length;){let d=c.pop();this.free[d]||h.push(d);for(let g of this.neighbors[d]){if(l.has(g))continue;l.add(g);let y=3*g;Math.hypot(f[y]-f[u],f[y+1]-f[u+1],f[y+2]-f[u+2])<=.12&&c.push(g)}}if(!h.length)return!1;this.remember();for(let d of h)this.free[d]=1;return this.damage++,this.updateSupport(),!0}snapshot(){return{pos:this.pos.slice(),prev:this.prev.slice(),rest:this.rest.slice(),free:this.free.slice(),faces:this.faces.slice(),origin:this.origin.slice(),attached:this.attached.slice(),damage:this.damage}}undo(){return this.history.length?(this.handles.clear(),Object.assign(this,this.history.pop()),this.rebuild(),this.updateSupport(),this.cooldown=.35,this.tension=0,!0):!1}split(e,t){let n=3*e,s=3*t,r=this.rest,o=[],a=r[s]-r[n],c=r[s+1]-r[n+1],l=r[s+2]-r[n+2],h=this.corners[e];for(let d of h){let g=d%3,y=d-g,m=3*this.faces[y+(g+1)%3],p=3*this.faces[y+(g+2)%3];(r[m]+r[p]-2*r[n])*a+(r[m+1]+r[p+1]-2*r[n+1])*c+(r[m+2]+r[p+2]-2*r[n+2])*l>0&&o.push(d)}if(!o.length||o.length===h.length)return!1;this.remember();let f=this.free.length,u=new Uint32Array(f+1);u.set(this.origin),u[f]=this.origin[e],this.origin=u;for(let d of["rest","pos","prev","free"]){let g=this[d],y=d==="free"?1:3,m=new Float32Array(g.length+y);m.set(g),m.set(g.subarray(e*y,(e+1)*y),g.length),this[d]=m}this.free[f]=1;for(let d of o)this.faces[d]=f;return this.damage++,this.rebuild(),this.updateSupport(),!0}step(){let e=this.settings,t=Or,n=this.pos,s=this.prev,r=this.free.length;this.time+=t,this.cooldown-=t;let o=Math.exp(-t*(.7+8*e.damping)),a=e.direction*Math.PI/180,c=e.wind*e.wind*90/e.density,l=Math.cos(a)*c,h=Math.sin(a)*c,f=8e-4+e.denier*25e-6;for(let b=0;b<r;b++){if(!this.free[b]){for(let T=3*b;T<3*b+3;T++)n[T]+=(this.rest[T]-n[T])*.28,s[T]=n[T];continue}let M=b*3,x=.7+.3*Math.sin(this.time*2.3+5*n[M+1]+2*n[M]);for(let T=0;T<3;T++){let w=T===1?-e.gravity:T===0?l*x:h*x,C=n[M+T],v=this.support[b]*(this.rest[M+T]-C)*(100+220*e.resistance)*180/e.density;n[M+T]+=o*(C-s[M+T])+(w+v)*t*t,s[M+T]=C}}let u=.16+.81*e.resistance*(1-.65*e.elasticity),d=.002+.18*e.stiffness**2*(.6+e.denier/120),g=.36+.85*e.elasticity+.002*e.denier,y=this.cooldown<=0,m=[];this.heat.fill(0);let p=0;for(let b=0;b<3;b++){for(let M of this.handles.values()){let x=3*M.face,T=M.weights,w=3*this.faces[x],C=3*this.faces[x+1],v=3*this.faces[x+2],[S,_,E]=T,A=.74/(S*S+_*_+E*E);for(let P=0;P<3;P++){let I=(M.target[P]-S*n[w+P]-_*n[C+P]-E*n[v+P])*A;n[w+P]+=S*I,n[C+P]+=_*I,n[v+P]+=E*I}}for(let M=0;M<this.a.length;M++){let x=this.a[M],T=this.b[M],w=3*x,C=3*T,v=this.free[x],S=this.free[T],_=v+S;if(!_)continue;let E=n[C]-n[w],A=n[C+1]-n[w+1],P=n[C+2]-n[w+2],I=Math.sqrt(E*E+A*A+P*P);if(I<1e-7)continue;let L=M<this.structural;if(L&&b===0&&this.handles.size){let G=Math.max(0,(I-this.length[M])/(Math.max(.055,this.length[M])*g));p=Math.max(p,G),this.heat[x]=Math.max(this.heat[x],G),this.heat[T]=Math.max(this.heat[T],G),y&&G>1&&m.push({edge:M,load:G})}let D=(1-this.length[M]/I)*(L?u:d)/_,U=v*D,z=S*D;n[w]+=E*U,n[w+1]+=A*U,n[w+2]+=P*U,n[C]-=E*z,n[C+1]-=A*z,n[C+2]-=P*z}for(let M=0;M<r;M++){if(!this.free[M])continue;let x=M*3,T=this.gradient,w=this.field.sample(n[x],n[x+1],n[x+2],T);this.contact[M]=Math.max(0,1-Math.abs(w)/.045);let C=this.attached[M]?Math.min(.012,.9*(this.field.pitch??0)):0,v=f+Math.max(-.003,this.clearance[M])+C*(1-this.support[M]);if(w<v){let _=T[0]*T[0]+T[1]*T[1]+T[2]*T[2],E=Math.min(.012,(v-w)/Math.max(.25,_));for(let A=0;A<3;A++)n[x+A]+=T[A]*E,s[x+A]+=(n[x+A]-s[x+A])*e.friction*.24}if(this.support[M]&&!this.handles.size){let _=this.fitted[M]*.22*this.support[M];for(let E=x;E<x+3;E++)n[E]+=(this.rest[E]-n[E])*_}let S=this.seat;S&&n[x]>S.left&&n[x]<S.right&&n[x+2]>S.back&&n[x+2]<S.front&&n[x+1]<S.y+f&&s[x+1]>=S.y-.012&&(n[x+1]=s[x+1]=S.y+f),n[x+1]<f&&(n[x+1]=f,s[x+1]=f)}for(let{i:M,clearance:x}of this.contactEdges){let T=this.a[M],w=this.b[M],C=3*T,v=3*w,S=this.gradient,_=this.free[T]+this.free[w];if(!_)continue;let E=this.field.sample((n[C]+n[v])*.5,(n[C+1]+n[v+1])*.5,(n[C+2]+n[v+2])*.5,S),A=f+x-E;if(A<=0)continue;let P=2*Math.min(.009,A)/_/Math.max(.5,Math.hypot(S[0],S[1],S[2]));for(let I=0;I<3;I++){let L=S[I]*P;this.free[T]&&(n[C+I]+=L,s[C+I]+=L),this.free[w]&&(n[v+I]+=L,s[v+I]+=L)}}}for(let b=0;b<this.structural;b++){let M=this.a[b],x=this.b[b],T=3*M,w=3*x,C=Math.hypot(n[w]-n[T],n[w+1]-n[T+1],n[w+2]-n[T+2]),v=Math.max(0,(C-this.length[b])/(Math.max(.055,this.length[b])*g));this.heat[M]=Math.max(this.heat[M],v),this.heat[x]=Math.max(this.heat[x],v),p=Math.max(p,v),y&&v>1&&m.push({edge:b,load:v})}if(this.tension=p,y){for(let b of this.handles.values())if(this.releaseAttachment(b,g))return this.cooldown=.16,!0;m.sort((b,M)=>M.load-b.load);for(let{edge:b}of m){let M=this.a[b],x=this.b[b];if(this.free[M]&&this.split(M,x)||this.free[x]&&this.split(x,M))return this.cooldown=.16,!0}}return!1}};function rf(i){let e=new Float32Array(3*i.geometry.attributes.position.count),t=new F;for(let n=0;n<e.length;n+=3)i.getVertexPosition(n/3,t).applyMatrix4(i.matrixWorld).toArray(e,n);return e}var Fc=class{constructor(e,t,n){e.group.updateMatrixWorld(!0);let s=e.bodySurface;this.body=s.mesh,this.original=e.group.children.find(c=>c.name.startsWith("clothes-")&&c.name!=="clothes-shoes01"),this.target=this.original,n?.template&&!Am(this.original.geometry,n.template)&&(this.original=Sm(this.target,n.template)),n?.template?.dispose();let r=this.original.geometry;this.pattern=r.index.array,this.uv=r.attributes.uv;let o=rf(s.mesh);this.bodyIndices=s.indices;let a=new Oi(o,s.indices);this.cloth=n?.cloth??new Uc(rf(this.original),this.pattern,a),n&&(this.cloth.field=a,this.followPose()),this.conformBody(),this.cloth.rebuild(),this.cloth.updateSupport(),this.needsField=!1,this.material=this.original.material.clone(),this.material.vertexColors=!0,this.material.side=It,this.mesh=new ft(new wt,this.material),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.fray=new uo(new wt,new br({color:this.material.color,map:this.material.map,transparent:!0,opacity:.78,depthWrite:!1})),this.fray.frustumCulled=!1,this.mesh.add(this.fray),this.target.visible=!1,t.add(this.mesh),this.accumulator=0,this.paused=n?.paused??!1,this.ao=!0,this.sync()}conformBody(){let e=this.cloth,t=new Float32Array(3);for(let n of[e,...e.history])for(let s=0;s<n.origin.length;s++){if(!n.attached[s])continue;let r=3*s;for(let o of["rest","pos"]){let a=n[o];for(let c=0;c<12;c++){let l=e.field.sample(a[r],a[r+1],a[r+2],t);if(l>=.014)break;let h=Math.hypot(...t);if(h<.01)break;let f=Math.min(.025,(.014-l)/h);for(let u=0;u<3;u++){let d=t[u]*f/h;a[r+u]+=d,o==="pos"&&(n.prev[r+u]+=d)}}}}}garmentHit(e){let t=3*e.faceIndex,n=this.cloth;if(!n.attached[n.faces[t]])return null;let[s,r,o]=this.pattern.subarray(t,t+3);return{...e,object:this.original,face:{a:s,b:r,c:o}}}followPose(){let e=this.cloth,t=new F,n=new Float32Array(e.initial.length);for(let s=0;s<e.sourceVertex.length;s++){this.original.getVertexPosition(e.sourceVertex[s],t).applyMatrix4(this.original.matrixWorld);let r=3*s;n[r]=t.x-e.initial[r],n[r+1]=t.y-e.initial[r+1],n[r+2]=t.z-e.initial[r+2],t.toArray(e.initial,r)}for(let s of[e,...e.history])for(let r=0;r<s.origin.length;r++)if(s.attached[r])for(let o=0;o<3;o++){let a=3*r+o,c=n[3*s.origin[r]+o];s.pos[a]+=c,s.prev[a]+=c,s.rest[a]+=c}this.needsField=!0}refreshField(){this.needsField&&(this.cloth.field=new Oi(rf(this.body),this.bodyIndices),this.cloth.rebuild(),this.cloth.updateSupport(),this.needsField=!1)}topology(){let e=this.cloth,t=new Map,n=[],s=[],r=[];for(let f=0;f<e.faces.length;f++){let u=e.faces[f],d=this.pattern[f],g=u*this.uv.count+d;t.has(g)||(t.set(g,n.length),n.push(u),s.push(this.uv.getX(d),this.uv.getY(d))),r.push(t.get(g))}this.particles=Uint32Array.from(n),this.particleNormals=new Float32Array(e.pos.length);let o=new wt;for(let f of["position","color","normal"])o.setAttribute(f,new pt(new Float32Array(n.length*3),3).setUsage(ac));o.setAttribute("uv",new Je(s,2)),o.setIndex(r),this.mesh.geometry.dispose(),this.mesh.geometry=o,this.revision=e.revision,this.fray.geometry.dispose(),this.fray.geometry=new wt,this.threads=[];let a=[],c=new Set,l=e.origin.length,h=(f,u)=>Math.min(f,u)*l+Math.max(f,u);for(let f=0;f<e.lips.length;f+=2)c.add(h(e.lips[f],e.lips[f+1]));if(c.size)for(let f=0;f<e.faces.length;f++){let u=f-f%3+(f+1)%3,d=f-f%3+(f+2)%3,g=e.faces[f],y=e.faces[u];if(!c.has(h(g,y)))continue;let m=Math.hypot(...[0,1,2].map(x=>e.rest[g*3+x]-e.rest[y*3+x])),p=Math.min(32,Math.ceil(m/.0025)),b=g*16777619+y>>>0,M=()=>(b=Math.imul(b,1664525)+1013904223>>>0)/4294967296;for(let x=0;x<p;x++){let T=(x+M())/p;this.threads.push({a:r[f],b:r[u],opposite:r[d],t:T,length:8e-4+.0038*M(),lean:(M()-.5)*.004});let w=ge.lerp(s[2*r[f]],s[2*r[u]],T),C=ge.lerp(s[2*r[f]+1],s[2*r[u]+1],T);a.push(w,C,w,C)}}this.fray.geometry.setAttribute("uv",new Je(a,2)),this.fray.geometry.setAttribute("position",new Je(this.threads.length*6,3).setUsage(ac))}updateSurface(){let e=this.mesh.geometry,{position:t,normal:n}=e.attributes,s=this.particleNormals,r=this.cloth.faces,o=new F,a=new F,c=new F;s.fill(0);let l=e.index.array;for(let u=0;u<l.length;u+=3){o.fromBufferAttribute(t,l[u]),a.fromBufferAttribute(t,l[u+1]).sub(o),c.fromBufferAttribute(t,l[u+2]).sub(o).cross(a).negate();for(let d=u;d<u+3;d++){let g=r[d]*3;s[g]+=c.x,s[g+1]+=c.y,s[g+2]+=c.z}}for(let u=0;u<this.particles.length;u++)c.fromArray(s,this.particles[u]*3).normalize(),n.setXYZ(u,c.x,c.y,c.z);n.needsUpdate=!0,e.computeBoundingSphere();let h=this.fray.geometry.attributes.position,f=0;for(let u of this.threads)o.fromBufferAttribute(t,u.a),a.fromBufferAttribute(t,u.b).sub(o),o.addScaledVector(a,u.t),a.normalize(),c.fromBufferAttribute(t,u.opposite).sub(o),c.addScaledVector(a,-a.dot(c)).normalize(),h.setXYZ(f++,o.x,o.y,o.z),o.addScaledVector(c,-u.length).addScaledVector(a,u.lean),h.setXYZ(f++,o.x,o.y,o.z);h.needsUpdate=!0}sync(){let e=this.cloth;this.revision!==e.revision&&this.topology();let t=this.mesh.geometry,n=t.attributes.position,s=t.attributes.color,r=new Set(Array.from(e.handles.values(),o=>o.id));for(let o=0;o<this.particles.length;o++){let a=this.particles[o],c=a*3;n.setXYZ(o,e.pos[c],e.pos[c+1],e.pos[c+2]);let l=r.size?Math.min(1,e.heat[a]):0,h=this.ao?1-.16*e.contact[a]:1;r.has(a)?s.setXYZ(o,.3,1,.72):s.setXYZ(o,h*(1+.75*l),h*(1-.7*l),h*(1-.92*l))}n.needsUpdate=s.needsUpdate=!0,this.updateSurface()}previewWalk(e){if(!e&&!this.walkVisible)return;this.walkVisible=e;let t=this.cloth,n=new F;if(this.gaitDelta??=new Float32Array(t.initial.length),e)for(let r=0;r<t.sourceVertex.length;r++){this.original.getVertexPosition(t.sourceVertex[r],n).applyMatrix4(this.original.matrixWorld);let o=r*3;this.gaitDelta[o]=n.x-t.initial[o],this.gaitDelta[o+1]=n.y-t.initial[o+1],this.gaitDelta[o+2]=n.z-t.initial[o+2]}let s=this.mesh.geometry.attributes.position;for(let r=0;r<this.particles.length;r++){let o=this.particles[r],a=o*3,c=t.origin[o]*3,l=e&&t.attached[o];s.setXYZ(r,t.pos[a]+(l?this.gaitDelta[c]:0),t.pos[a+1]+(l?this.gaitDelta[c+1]:0),t.pos[a+2]+(l?this.gaitDelta[c+2]:0))}s.needsUpdate=!0,this.updateSurface()}tick(e,t){if(this.paused||(this.accumulator+=Math.min(e,2*Or),this.accumulator<Or))return!1;for(;this.accumulator>=Or;)this.accumulator-=Or,this.cloth.step()&&t();return this.sync(),!0}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.material.dispose(),this.fray.geometry.dispose(),this.fray.material.dispose(),this.target.visible=!0,this.cloth.handles.clear(),this.original!==this.target&&this.original.geometry.dispose()}};var gt=i=>document.getElementById(i),y_=[["denier","Yarn size",10,200,5," D"],["elasticity","Elasticity",0,1,.01,""],["resistance","Stretch resistance",0,1,.01,""],["stiffness","Bend stiffness",0,1,.01,""],["damping","Damping",0,1,.01,""],["friction","Contact friction",0,1,.01,""],["density","Areal density",50,400,5," g/m\xB2"],["wind","Wind speed",0,8,.1," m/s"],["direction","Wind direction",-180,180,5,"\xB0"],["gravity","Gravity",0,20,.1," m/s\xB2"]],Nc=class{constructor(e,t,n,s,r,o,a){Object.assign(this,{avatar:e,scene:t,camera:n,controls:s,canvas:r,refresh:o,resetCamera:a}),this.saved=new Map,this.settings={...ta},this.active=!1,this.ray=new si,this.orbit=new Set,this.events=new AbortController;let c=(l,h,f,u=!1)=>l.addEventListener(h,f,{capture:u,signal:this.events.signal});for(let[l,[h,f,u,d,g,y]]of y_.entries()){let m=document.createElement("label");m.className="lab-slider";let p=document.createElement("input"),b=document.createElement("output");p.type="range",Object.assign(p,{min:u,max:d,step:g,value:this.settings[h]});let M=()=>b.value=p.value+y;M(),p.oninput=()=>{this.settings[h]=Number(p.value),M()},m.append(f,b,p),gt(l<7?"materials":"weather").append(m),p.dataset.property=h}this.light=t.children.find(l=>l.isDirectionalLight),gt("light").oninput=l=>{this.light.intensity=+l.target.value,o()},gt("background").oninput=l=>{gt("stage").style.background=l.target.value,o()},gt("occlusion").onchange=l=>{this.session&&(this.session.ao=l.target.checked,this.session.sync(),o())},gt("sound").onchange=l=>{l.target.checked&&this.unlockAudio()},gt("pause").onclick=()=>this.pause(),gt("repair").onclick=()=>this.restore(!1),gt("lab-reset").onclick=()=>this.restore(!0),gt("undo").onclick=()=>this.undo(),gt("views").onchange=l=>{this.view(l.target.value)};for(let[l,h]of[["near",.8],["far",1.25]])gt(l).onclick=()=>this.zoom(h);c(r,"pointerdown",l=>this.down(l),!0),c(r,"pointermove",l=>this.move(l),!0);for(let l of["pointerup","pointercancel","lostpointercapture"])c(r,l,h=>{this.orbit.delete(h.pointerId),this.session?.cloth.handles.delete(h.pointerId)&&(h.stopImmediatePropagation(),this.refresh())},!0);c(r,"keydown",l=>this.key(l)),c(r,"keyup",l=>{l.code==="Space"&&this.session?.cloth.handles.delete("key")}),c(window,"blur",()=>this.release()),c(document,"visibilitychange",()=>{document.hidden&&this.release()}),this.customView=()=>{gt("views").value="custom"},s.addEventListener("start",this.customView)}attach(e,t){this.active=t,!this.session&&(t||this.saved.has(e))&&(this.session=new Fc(this.avatar,this.scene,this.saved.get(e)),this.saved.delete(e),this.keyId=e,this.session.cloth.settings=this.settings,this.session.ao=gt("occlusion").checked),this.status()}get pulling(){return this.active&&gt("fabric-tool").value==="pull"}get inspecting(){return this.active&&gt("fabric-tool").value==="inspect"}release(){if(this.session){let e=Array.from(this.session.cloth.handles.keys());this.session.cloth.handles.clear();for(let t of e)typeof t=="number"&&this.canvas.hasPointerCapture(t)&&this.canvas.releasePointerCapture(t)}this.orbit.clear()}detach(){if(this.release(),!this.session)return;let{cloth:e,paused:t}=this.session;this.saved.get(this.keyId)?.template?.dispose(),this.saved.set(this.keyId,{cloth:e,paused:t,template:this.session.original.geometry.clone()}),this.session.dispose(),e.field=null,this.session=null}dispose(){this.detach();for(let e of this.saved.values())e.template?.dispose();this.saved.clear(),this.events.abort(),this.controls.removeEventListener("start",this.customView),this.audio?.close().catch(()=>{})}restore(e){this.session&&(this.release(),this.session.cloth.reset(),this.session.conformBody(),this.session.cloth.rebuild(),e&&(Object.assign(this.settings,ta),gt("light").value=2.15,gt("light").oninput({target:gt("light")}),gt("background").value="#dedcd1",gt("stage").style.background="",gt("occlusion").checked=this.session.ao=!0,document.querySelectorAll("[data-property]").forEach(t=>{t.value=ta[t.dataset.property],t.oninput()}),this.session.paused=!1,this.resetCamera(),gt("views").value="front"),this.session.sync(),this.status(),this.refresh())}undo(){this.session?.cloth.history.length&&(this.release(),this.session.cloth.undo(),this.session.sync(),this.status(),this.refresh())}pause(){this.session&&(this.release(),this.session.paused=!this.session.paused,this.session.sync(),this.status(),this.refresh())}zoom(e){let t=this.camera.position.clone().sub(this.controls.target);t.setLength(ge.clamp(t.length()*e,this.controls.minDistance,this.controls.maxDistance)),this.camera.position.copy(this.controls.target).add(t),this.controls.update(),this.refresh()}view(e){if(e==="custom")return;let t=this.camera.position.distanceTo(this.controls.target),n={front:[0,0,1],back:[0,0,-1],side:[1,0,0]}[e];this.camera.position.copy(this.controls.target).addScaledVector(new F(...n),t),this.controls.update(),this.refresh()}point(e){let t=this.canvas.getBoundingClientRect();this.ray.setFromCamera(new Se((e.clientX-t.left)*2/t.width-1,1-(e.clientY-t.top)*2/t.height),this.camera)}hit(){let e=[this.session.mesh,...this.avatar.group.children.filter(t=>t.visible&&!t.userData.softPass)];return this.ray.intersectObjects(e,!1)[0]}pick(e){let t=this.session,n=t.cloth,s=this.hit();if(s?.object!==t.mesh)return!1;let r=[s.face.a,s.face.b,s.face.c].map(c=>t.particles[c]),o=s.barycoord.toArray(),a=r[o.indexOf(Math.max(...o))];return Array.from(n.handles.values()).some(c=>c.id===a)?!1:(n.handles.set(e,{id:a,face:s.faceIndex,weights:o,start:s.point.toArray(),target:s.point.toArray(),plane:new ln().setFromNormalAndCoplanarPoint(this.camera.getWorldDirection(new F),s.point)}),this.controls.autoRotate=!1,gt("spin").setAttribute("aria-pressed","false"),this.feedback("grab"),!0)}inspect(){let e=this.hit();if(!e)return!1;this.controls.autoRotate=!1,gt("spin").setAttribute("aria-pressed","false");let t=this.camera.position.clone().sub(this.controls.target).normalize();return this.controls.target.copy(e.point),this.camera.position.copy(e.point).addScaledVector(t,.24),this.controls.update(),gt("views").value="custom",this.refresh(),!0}down(e){if(!(!this.session||!this.pulling&&!this.inspecting)){if(this.canvas.focus({preventScroll:!0}),this.inspecting){e.isPrimary&&e.button===0&&(this.point(e),this.inspect()&&e.stopImmediatePropagation());return}if(!this.session.paused&&!this.orbit.size&&e.button===0&&!e.shiftKey&&!e.ctrlKey&&!e.altKey&&this.session.cloth.handles.size<3&&(this.point(e),this.pick(e.pointerId))){this.canvas.setPointerCapture(e.pointerId),e.stopImmediatePropagation();return}if(this.session.cloth.handles.size){e.stopImmediatePropagation();return}this.orbit.add(e.pointerId)}}move(e){let t=this.session?.cloth.handles.get(e.pointerId);if(!t)return;this.point(e);let n=this.ray.ray.intersectPlane(t.plane,new F);n&&n.toArray(t.target),e.stopImmediatePropagation()}key(e){if(this.inspecting&&this.session){e.code==="Space"?(e.preventDefault(),e.repeat||(this.ray.setFromCamera(new Se,this.camera),this.inspect())):e.key==="+"||e.key==="="?this.zoom(.86):e.key==="-"?this.zoom(1.16):e.key==="0"&&this.resetCamera();return}if(!this.pulling||!this.session)return;let t=this.session.cloth.handles.get("key");if(e.code==="Space")e.preventDefault(),!e.repeat&&!this.session.paused&&(this.ray.setFromCamera(new Se(0,0),this.camera),this.pick("key"));else if(e.key.startsWith("Arrow")){e.preventDefault();let n=+(e.key==="ArrowRight")-+(e.key==="ArrowLeft"),s=+(e.key==="ArrowUp")-+(e.key==="ArrowDown");if(t)new F(n*.018,s*.018,0).applyQuaternion(this.camera.quaternion).add(new F().fromArray(t.target)).toArray(t.target);else{let r=new yi().setFromVector3(this.camera.position.clone().sub(this.controls.target));r.theta+=n*.12,r.phi=ge.clamp(r.phi-s*.12,this.controls.minPolarAngle,this.controls.maxPolarAngle),this.camera.position.setFromSpherical(r).add(this.controls.target),this.controls.update(),gt("views").value="custom"}}else e.key==="+"||e.key==="="?this.zoom(.86):e.key==="-"?this.zoom(1.16):e.key==="0"?this.resetCamera():e.key.toLowerCase()==="p"&&!e.repeat?this.pause():e.key.toLowerCase()==="z"&&(e.ctrlKey||e.metaKey)&&(e.preventDefault(),this.undo())}unlockAudio(){try{this.audio??=new AudioContext,this.audio.resume().catch(()=>{})}catch{}}feedback(e){if(gt("haptics").checked&&navigator.vibrate&&navigator.vibrate(e==="tear"?[12,18,17]:6),!gt("sound").checked)return;(!this.audio||this.audio.state!=="running")&&this.unlockAudio();let t=this.audio;if(!t||t.state!=="running")return;let n=e==="tear"?.13:.05,s=t.createBuffer(1,Math.ceil(t.sampleRate*n),t.sampleRate),r=s.getChannelData(0),o=0;for(let c=0;c<r.length;c++)o=o*.65+(Math.random()-.5)*.35,r[c]=o*(1-c/r.length)**2*(e==="tear"?.48:.18);let a=t.createBufferSource();a.buffer=s,a.connect(t.destination),a.onended=()=>a.disconnect(),a.start()}status(){if(!this.session)return;let e=this.session.cloth,t=Math.min(100,Math.round(e.tension*100));gt("sim-state").textContent=this.session.paused?"Paused":"Live",gt("strain").textContent=t+"% tension",gt("meter").value=t,gt("damage").textContent=e.damage?e.damage+(e.damage===1?" tear":" tears"):"Intact",gt("pause").textContent=this.session.paused?"Resume":"Pause",gt("undo").disabled=!e.history.length}tick(e,t,n){if(!this.session||document.hidden||(this.poseRevision!==n.poseRevision&&(this.poseRevision=n.poseRevision,this.session.followPose(),this.session.sync(),this.refresh()),!this.active||n.grab||this.session.paused))return!1;this.session.refreshField();let s=this.session.tick(e,()=>this.feedback("tear"));if(t>=(this.nextStatus||0)){this.status(),this.nextStatus=t+120;let r=this.session.cloth;!this.session.paused&&r.handles.size&&r.tension>.4&&t>(this.nextSound||0)&&(this.feedback("stretch"),this.nextSound=t+350)}return s}};var Bc={"Soft Bob with Bangs":{part:-.09,lift:.115,fullness:.12,length:2.87,layers:.36,wave:.035,fringe:"wispy",blunt:!0,turn:.04,bangDensity:.74,tuck:!0},"Textured Short Korean Hair":{part:-.24,lift:.142,fullness:.14,length:2.24,layers:.38,wave:.084,fringe:"wispy",turn:-.085,bangDensity:.55,angle:.23,tuck:!0},"Medium-Length Layers with Bangs":{part:-.28,lift:.106,fullness:.156,length:3.88,layers:.62,wave:.06,fringe:"wispy",turn:.27,bangDensity:.57,sweep:.28,tuck:!0},"Long Layered Korean Hair":{part:-.045,lift:.172,fullness:.21,length:5.33,layers:1.32,wave:.14,fringe:"open",turn:.33,frame:.88,sweep:.18},"Side Braid with Soft Waves":{part:0,lift:.085,fullness:.08,fringe:"loose",tie:"low",braid:"side",tendril:.72},"Tousled Short Hair with Bangs":{part:-.1,lift:.192,fullness:.21,length:2.18,layers:.48,wave:.163,fringe:"wispy",turn:-.046,bangDensity:.47,sweep:.18,streak:.08},"Half-Up with Loose Curls":{part:.02,lift:.146,fullness:.13,length:5.57,layers:.64,wave:.136,fringe:"loose",half:!0,curl:.17,tendril:.62,onset:.21},"Long Layers with Curtain Bangs":{part:0,lift:.127,fullness:.16,length:6.28,layers:.88,wave:.116,fringe:"curtain",frame:.88,bangDensity:.55,turn:.17},"Sleek Layered Korean Hair":{part:-.035,lift:.078,fullness:.085,length:4.87,layers:1.08,wave:.016,fringe:"open",frame:1.23,sweep:.12,turn:.045},"Voluminous Curls with a Glossy Finish":{part:-.08,lift:.164,fullness:.3,length:5.25,layers:.65,wave:.15,fringe:"open",curl:.258,turns:1.67,onset:.24,gloss:1.65},"Messy Bun with Wispy Bangs":{part:-.06,lift:.127,fullness:.085,fringe:"wispy",tie:"high",bun:.64,bangDensity:.41,tendril:1.3,stray:1},"Classic Updo with Soft Curls":{part:.04,lift:.136,fullness:.115,fringe:"loose",tie:"low",bun:.65,tendril:1.08,stray:.32,ringlet:!0},"Sleek Short Bob":{part:-.45,lift:.118,fullness:.127,length:2.28,layers:.19,wave:.012,fringe:"parted",blunt:!0,turn:.255,tuck:!0,angle:.4,sweep:.42},"Soft Waves with a Middle Part":{part:0,lift:.141,fullness:.19,length:3.72,layers:.34,wave:.164,fringe:"open",curl:.118,turns:1.12,onset:.23},"Blunt Bob with Full Bangs":{part:-.015,lift:.092,fullness:.105,length:2.53,layers:.035,wave:.004,fringe:"blunt",blunt:!0,turn:.09,gloss:1.28},"Voluminous Curls with Side Part":{part:-.39,lift:.184,fullness:.245,length:3.44,layers:.46,wave:.162,fringe:"parted",curl:.198,turns:1.38,sweep:.32,onset:.16},"Sleek Long Hair with Subtle Layers":{part:.025,lift:.072,fullness:.1,length:6.64,layers:.29,wave:.012,fringe:"open",frame:.42,turn:.12,gloss:1.37},"Braided Crown with Loose Strands":{part:0,lift:.082,fullness:.063,fringe:"loose",tie:"low",braid:"crown",tendril:1.08},"Short Curly Bob with Bangs":{part:-.085,lift:.224,fullness:.31,length:2.34,layers:.36,wave:.12,fringe:"curly",curl:.18,turns:1.52},"High Ponytail with Sleek Finish":{part:0,lift:.062,fullness:.042,fringe:"loose",tie:"high",pony:6.67,tendril:.74,gloss:1.42},"Messy Updo with Wispy Layers":{part:.08,lift:.166,fullness:.118,fringe:"loose",tie:"high",bun:.73,tendril:1.47,stray:1.45},"Sleek Low Ponytail with Face-Framing Strands":{part:0,lift:.047,fullness:.051,fringe:"loose",tie:"low",partedPony:!0,pony:3.8,tendril:.82},"Long Waves with Curtain Bangs":{part:-.025,lift:.137,fullness:.204,length:5.59,layers:.84,wave:.153,fringe:"curtain",curl:.157,turns:1.58,bangDensity:.64,onset:.32,turn:.22},"Pixie Cut with Textured Layers":{part:-.32,lift:.181,fullness:.104,length:1.68,layers:.26,wave:.047,fringe:"crop",pixie:!0,sweep:.26},"Soft Bob with Subtle Waves":{part:-.18,lift:.149,fullness:.175,length:2.42,layers:.235,wave:.107,fringe:"parted",turn:.02,sweep:.17},"Glamorous Curls with Highlights":{part:-.26,lift:.16,fullness:.222,length:5.56,layers:.52,wave:.12,fringe:"parted",curl:.219,streak:.124,sweep:.27,onset:.19,turns:1.77},"Sleek Bob with Wispy Bangs":{part:-.04,lift:.084,fullness:.097,length:2.52,layers:.083,wave:.012,fringe:"wispy",blunt:!0,turn:.16,bangDensity:.52,tuck:!0,angle:.21},"Long Straight Hair with Soft Bangs":{part:.005,lift:.096,fullness:.11,length:6.44,layers:.36,wave:.014,fringe:"wispy",frame:.53,bangDensity:.54,turn:.08}};for(let i of Object.values(Bc))i.contoured=!0;var na={"French bob":{part:-.06,lift:.116,fullness:.16,length:2.02,layers:.15,wave:.065,blunt:!0,fringe:"blunt"},"Side-swept wavy lob":{part:-.41,lift:.153,fullness:.19,length:3.37,layers:.27,wave:.18,blunt:!0,tuck:!0,fringe:"swept"},"Long layers":{part:.025,lift:.088,fullness:.15,length:5.45,layers:.75,wave:.12,fringe:"curtain"},"Curly shag":{part:-.09,lift:.233,fullness:.29,length:3.24,layers:.81,wave:.09,curl:.2,fringe:"curly"},"High ponytail":{part:.035,lift:.088,fullness:.057,tie:"high",fringe:"wispy"},"Low bun":{part:.01,lift:.039,fullness:.042,tie:"low",fringe:"tendrils"},...Bc},b_={"French bob":["bob","Bob cut","Asymmetrical cut","Straight bangs","Baby bangs"],"Side-swept wavy lob":["lob","Long bob (Lob)","Side-parted hair","Wavy hair","Beach waves","Blowout","Feather cut","Side-swept bangs","Blunt cut"],"Curly shag":["Curly hair","Tight curls","Loose curls","Shag cut","Wolf cut","Choppy bangs","Floral curls"],"Long layers":["Straight hair","Middle-parted hair","Slicked-back hair","Butterfly cut","Layer cut","U-cut","V-cut","Step cut","Hime cut","Jellyfish cut","Octopus cut","Curtain bangs","Wispy bangs","Bottleneck bangs","Korean see-through bangs","Face-framing bangs","Puff hairstyle","Maang tikka hairstyle","Half-up half-down","Half-up braided hairstyle","Twisted half-up hairstyle","Waterfall braid"],"High ponytail":["Low ponytail","Side ponytail","Messy ponytail","Bubble ponytail","Sleek ponytail","Braided ponytail","Pigtails","Half ponytail","Classic braid","French braid","Dutch braid","Fishtail braid","Side braid","Double braids","Boxer braids","Box braids","Cornrows","Rope braid","Paranda braid","Traditional jada","Traditional single braid","Traditional double braids"],"Low bun":["Messy bun","High bun","Space buns","Braided bun","Top knot","Sleek bun","Ballet bun","French twist","Chignon bun","Half bun","Claw clip hairstyle","Crown braid","Gajra bun","Bridal bun"]},__=new Map(Object.entries(b_).flatMap(([i,e])=>e.map(t=>[t,i])));function Tm(i,e){return Object.hasOwn(na,i)?i:__.get(i)??e}function Em(i,e=1){let t=new Us({map:i,vertexColors:!0,alphaTest:.27,side:It});return t.onBeforeCompile=n=>{n.uniforms.hairGloss={value:e};let s=it.lights_lambert_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );",`vec3 dpdx = dFdx(-vViewPosition), dpdy = dFdy(-vViewPosition);
       vec3 longitudinal = dpdy*dFdx(vMapUv.x)-dpdx*dFdy(vMapUv.x);
       float norm2 = dot(longitudinal,longitudinal);
       vec3 tangent = longitudinal * inversesqrt(max(norm2,1e-24));
       vec3 h = directLight.direction + geometryViewDir;
       h *= inversesqrt(max(dot(h,h),1e-8));
       // Break up cross-lock highlights using the atlas fibre tone.
       float tilt = (texture2D(map,vMapUv).r-.63)*.17;
       float th = dot(tangent,h)+tilt*dot(geometryNormal,h);
       float fibre = step(1e-21,norm2);
       float primary = pow(max(0.0,1.0-th*th),21.0);
       float shifted = th - .15*dot(geometryNormal,h);
       float secondary = pow(max(0.0,1.0-shifted*shifted),12.0);
       float back = max(0.0,-dot(geometryNormal,directLight.direction));
       reflectedLight.directDiffuse += (irradiance + directLight.color*.18*back*fibre)
         * BRDF_Lambert(material.diffuseColor);
       reflectedLight.directDiffuse += directLight.color*hairGloss*fibre*(.35+.65*dotNL)
         * (vec3(.018,.015,.013)*primary + .13*material.diffuseColor*secondary);`);n.fragmentShader=`uniform float hairGloss;
`+n.fragmentShader.replace("#include <lights_lambert_pars_fragment>",s)},t.customProgramCacheKey=()=>"forma-fibre-lighting-v3",t}function Cm(){let s=new Uint8Array(131072),r=9731,o=()=>(r=1664525*r+1013904223>>>0)/4294967296;for(let c=0;c<4;c++)for(let l=0;l<98;l++){let h=o(),f=o()*6.28,u=.83+.17*o(),d=.42+.58*o(),g=.035*(o()-.5);for(let y=0;y<128;y++){let m=y/127;if(m>u)break;let p=(.5+(h-.5)*(.88-.18*m)+g*Math.sin(f+5*m))*64,b=Math.min(.88,(u-m)*48,.09+m*12);for(let M=-1;M<=1;M++){let x=Math.round(p)+M;if(x<0||x>=64)continue;let T=(y*256+c*64+x)*4,w=Math.max(0,Math.min(1,b+.45-Math.abs(x-p)));w*255<=s[T+3]||(s.fill(Math.round(255*d*(.76+.24*m)),T,T+3),s[T+3]=Math.round(255*w))}}}s.fill(255,0,4);let a=new wn(s,256,128);return a.generateMipmaps=!0,a.minFilter=Fn,a.magFilter=Pt,a.needsUpdate=!0,a}var vn=1/60,En=()=>new F,Rm=new WeakMap;function w_(i){let{mesh:e,indices:t}=i.bodySurface,n=e.geometry.attributes.position,s=Rm.get(e);if(s?.version===n.version)return s.field;let r=i.metrics().height-.78,o=[],a=[],c=new Map;for(let h=0;h<t.length;h+=3){let f=t[h],u=t[h+1],d=t[h+2];if(!(Math.max(n.getY(f),n.getY(u),n.getY(d))<r))for(let g of[f,u,d])c.has(g)||(c.set(g,o.length/3),o.push(n.getX(g),n.getY(g),n.getZ(g))),a.push(c.get(g))}let l=new Oi(new Float32Array(o),a,.008);return Rm.set(e,{version:n.version,field:l}),l}function M_(i){let{mesh:e}=i.bodySurface,t=En(),n=En(),s=En(),r=new Float32Array(3),o=w_(i),a=i.bones.map(h=>/Head$|Neck|Spine|Shoulder|Arm/.test(h.name)?{bone:h,bind:h.matrixWorld.clone(),toRest:new qe,fromRest:new qe,box:new Nt,inverse:h.matrixWorld.clone().invert(),center:En(),extent:En(),worldCenter:En(),radiusSquared:0}:null),c=i.group.children.filter(h=>h===e||h.isSkinnedMesh&&h.name.startsWith("clothes-"));for(let h of c){let f=h.geometry.attributes;for(let u=0;u<f.position.count;u++){let d=a[f.skinIndex.getX(u)];d&&d.box.expandByPoint(t.fromBufferAttribute(f.position,u).applyMatrix4(h.matrixWorld).applyMatrix4(d.inverse))}}let l=a.filter(h=>h&&!h.box.isEmpty());for(let h of l)h.box.getCenter(h.center),h.box.getSize(h.extent).multiplyScalar(.5).addScalar(.003),h.radiusSquared=Math.max(h.extent.x,h.extent.y,h.extent.z)**2;return{update(){for(let h of l)h.inverse.copy(h.bone.matrixWorld).invert(),h.toRest.multiplyMatrices(h.bind,h.inverse),h.fromRest.copy(h.toRest).invert(),h.worldCenter.copy(h.center).applyMatrix4(h.bone.matrixWorld)},skinContact(h,f){for(let u of l){if(h.distanceToSquared(u.worldCenter)>u.radiusSquared*1.4||(n.copy(h).applyMatrix4(u.inverse),t.copy(n).sub(u.center),Math.abs(t.x)>u.extent.x+.018||Math.abs(t.y)>u.extent.y+.018||Math.abs(t.z)>u.extent.z+.018))continue;n.copy(h).applyMatrix4(u.toRest);let d=o.sample(n.x,n.y,n.z,r);d>=f||(s.fromArray(r),!(s.lengthSq()<.01)&&(n.addScaledVector(s.normalize(),f-d),h.copy(n).applyMatrix4(u.fromRest)))}},project(h,f){for(let u of l){if(h.distanceToSquared(u.worldCenter)>u.radiusSquared)continue;n.copy(h).applyMatrix4(u.inverse).sub(u.center),s.copy(n).divide(u.extent);let d=s.lengthSq();d<1&&d>1e-10&&(h.copy(n).multiplyScalar(1/Math.sqrt(d)).add(u.center).applyMatrix4(u.bone.matrixWorld),f.lerp(h,.09))}}}}function Pm(i,e,t,n,s){let r=i.geometry.attributes.position,o=r.array.slice(),a=e.bodySurface.mesh,c=new qe,l=En(),h=En(),f=En(),u=t.length?M_(e):null,d=e.bones.filter(_=>/Head$|Neck|Spine|Shoulder|Arm/.test(_.name)),g=d.map(()=>new qe),y=s.curl||s.blunt?340:145,m=Float32Array.from({length:Math.max(0,...n.map(_=>_.count))},(_,E)=>Math.exp(-Math.floor(E/3)*.7));for(let _ of t){_.samples=[];for(let I=0;I<=_.steps;I+=3)_.samples.push(I);_.samples.at(-1)!==_.steps&&_.samples.push(_.steps),_.positions=_.samples.map(I=>_.centers[I].clone().applyMatrix4(i.matrixWorld)),_.old=_.positions.map(I=>I.clone()),_.lengths=_.positions.map((I,L)=>L?I.distanceTo(_.positions[L-1]):0);let E=0;for(let I=1;I<_.samples.length;I++){let L=ge.clamp((_.samples[I]-_.pin*_.steps)/(_.samples[I]-_.samples[I-1]),0,1);E+=L*_.lengths[I]}let A=1-ge.smoothstep(E,.045,.28),P=_.woven;_.recovery=y+A*215+(P?180:0),_.damping=Math.exp(-((s.curl?12:9)+3*A+(P?4:0))*vn),_.compliance=(P?35e-6:s.curl?8e-5:4e-4)/(vn*vn),_.bend=_.positions.map((I,L)=>L>1?I.distanceTo(_.positions[L-2]):0),_.stretchLambda=new Float64Array(_.samples.length),_.bendLambda=new Float64Array(_.samples.length),_.shift=_.samples.map(En)}let p=[];for(let _=1;_<t.length;_++){let E=t[_],A=t[_-1];if(A.samples.length===E.samples.length)for(let P=2;P<E.samples.length;P++){if(E.samples[P]<=E.steps*E.pin||A.samples[P]<=A.steps*A.pin)continue;let I=E.positions[P].distanceTo(A.positions[P]);I>.001&&I<.028&&p.push({a:E.positions[P],b:A.positions[P],distance:I})}}function b(_,E,A,P,I,L){let D=_.positions,U=A>=2&&_.samples[A]>_.pin*_.steps?1:0;h.subVectors(D[E],D[A]);let z=h.length();if(z<1e-8)return;let G=(-(z-P)-I*L[E])/(1+U+I);L[E]+=G,h.multiplyScalar(G/z),D[E].add(h),U&&D[A].sub(h)}let M=0,x=!0,T=0,w=En(),C=En(),v=En(),S=En();return(_,E=w)=>{i.updateWorldMatrix(!0,!1);let A=d.some((L,D)=>!L.matrixWorld.equals(g[D]));if(!x&&!A&&T>8&&E.equals(v))return!1;if(v.equals(E)||(T=0,v.copy(E)),x||A){d.forEach((L,D)=>g[D].copy(L.matrixWorld)),c.copy(i.matrixWorld).invert(),u?.update();for(let L of n){f.set(0,0,0),L.indices.forEach((D,U)=>f.addScaledVector(a.getVertexPosition(D,l),L.weights[U])),f.applyMatrix4(a.matrixWorld).applyMatrix4(c).sub(L.rest);for(let D=0;D<L.count;D++){let U=L.start+D;l.fromArray(o,3*U).addScaledVector(f,m[D]),r.setXYZ(U,l.x,l.y,l.z)}}if(x)for(let L of t)for(let D=0;D<L.samples.length;D++)L.positions[D].copy(L.centers[L.samples[D]]).applyMatrix4(i.matrixWorld),L.old[D].copy(L.positions[D]);T=0}M+=Math.min(_,4*vn);let P=0,I=!1;for(;M>=vn;){I=!0,M-=vn;for(let L of t){let D=L.positions;for(let U=0;U<D.length;U++){let z=L.samples[U];if(f.copy(L.centers[z]).applyMatrix4(i.matrixWorld),U<2||z<=L.pin*L.steps){D[U].copy(f),L.old[U].copy(f);continue}h.subVectors(D[U],L.old[U]).multiplyScalar(L.damping),C.copy(E).multiplyScalar(vn).sub(h),S.copy(C).multiplyScalar(Math.min(.4,2.5*C.length())),h.add(S.clampLength(0,24*vn*vn)),L.old[U].copy(D[U]),D[U].add(h).addScaledVector(f.sub(D[U]),L.recovery*vn*vn),D[U].y-=9.81*.16*vn*vn}L.stretchLambda.fill(0),L.bendLambda.fill(0);for(let U=0;U<4;U++)for(let z=2;z<D.length;z++)L.samples[z]<=L.pin*L.steps||(b(L,z,z-2,L.bend[z],L.compliance,L.bendLambda),b(L,z,z-1,L.lengths[z],1e-6/(vn*vn),L.stretchLambda),L.fringeContact||u.project(D[z],L.old[z]));for(let U=2;U<D.length;U++)P=Math.max(P,D[U].distanceToSquared(L.old[U]))}for(let L of p){h.subVectors(L.a,L.b);let D=h.length();if(D<1e-7)continue;let U=ge.clamp(D,L.distance*.66,L.distance*1.35);h.multiplyScalar((D-U)*.22/D),L.a.sub(h),L.b.add(h)}}if(I||A||x){for(let L of t){for(let D=0;D<L.samples.length;D++)L.shift[D].copy(L.positions[D]).applyMatrix4(c).sub(L.centers[L.samples[D]]);for(let D=1;D<=L.steps;D++){if(D<=L.pin*L.steps)continue;let U=Math.min(Math.floor(D/3),L.samples.length-2);h.lerpVectors(L.shift[U],L.shift[U+1],(D-L.samples[U])/(L.samples[U+1]-L.samples[U]));for(let z=0;z<3;z++){let G=L.start+D*3+z;l.fromArray(o,3*G).add(h).applyMatrix4(i.matrixWorld),u.skinContact(l,.002),l.applyMatrix4(c),r.setXYZ(G,l.x,l.y,l.z)}}}r.needsUpdate=!0,i.geometry.computeBoundingSphere()}return I&&(T=P<1e-10?T+1:0),x=!1,I||A}}var Dt=Math.PI*2,xe=Math.sin,mt=Math.cos,hn=ge.lerp,bt=(i,e,t)=>new F(i,e,t),Im=new WeakMap;function S_(i){let e=i.bodySurface.mesh,t=e.geometry.attributes.position,n=i.metrics().height,s=i.bones.find(w=>/Head$/.test(w.name)),r=new Nt,o=new F,a=n-s.getWorldPosition(o).y;for(let w=0;w<t.count;w++)o.fromBufferAttribute(t,w),o.y>n-a*.44&&o.y<n-a*.18&&r.expandByPoint(o);let c=(r.max.x-r.min.x)/2,l=r.getCenter(new F);l.y=n-c;let h=new Map,f=i.bodySurface.indices,u=c*.4;for(let w=0;w<f.length;w+=3){let C=f[w],v=f[w+1],S=f[w+2];if(Math.max(t.getY(C),t.getY(v),t.getY(S))<=n-a*.9)continue;let _=Math.floor((t.getX(C)+t.getX(v)+t.getX(S))/(3*u)),E=Math.floor((t.getZ(C)+t.getZ(v)+t.getZ(S))/(3*u)),A=_+1024*E;h.has(A)||h.set(A,{indices:[],bounds:new Nt});let P=h.get(A);P.indices.push(C,v,S),P.bounds.expandByPoint(o.fromBufferAttribute(t,C)),P.bounds.expandByPoint(o.fromBufferAttribute(t,v)),P.bounds.expandByPoint(o.fromBufferAttribute(t,S))}let d=new Fi({side:It}),g=Array.from(h.values(),w=>{let C=new wt;return C.setAttribute("position",t),C.setIndex(w.indices),C.boundingBox=w.bounds,C.boundingSphere=w.bounds.getBoundingSphere(new pn),new ft(C,d)}),y=new si,m=[],p=Im.get(t);p?.version!==t.version&&(p={version:t.version,radii:new Map},Im.set(t,p));let b=p.radii;function M(){return m.length=0,y.intersectObjects(g,!1,m)[0]}function x(w,C){let v=(w/Dt%1+1)%1*64,S=ge.clamp(C,0,2.55)*12;function _(I,L){I%=64;let D=I*32+L;if(b.has(D))return b.get(D);let U=bt(xe(I*Dt/64)*xe(L/12),mt(L/12),mt(I*Dt/64)*xe(L/12));y.set(l.clone().addScaledVector(U,c*3),U.clone().negate());let z=M(),G=z?z.point.distanceTo(l)/c:1;return b.set(D,G),G}let E=Math.floor(v),A=Math.floor(S),P=hn(hn(_(E,A),_(E+1,A),v-E),hn(_(E,A+1),_(E+1,A+1),v-E),S-A);return bt(xe(w)*xe(C),mt(C),mt(w)*xe(C)).multiplyScalar(P+.006)}function T(w){let C=w.clone().normalize();y.set(l.clone().addScaledVector(C,c*3),C.clone().negate());let v=M();if(!v)return null;let{a:S,b:_,c:E}=v.face;return{indices:[S,_,E],weights:v.barycoord.toArray(),rest:v.point.clone().sub(l).divideScalar(c)}}return{head:s,center:l,unit:c,surface:x,bind:T,dispose(){for(let w of g)w.geometry.dispose();d.dispose()}}}function A_(i){let e=new Mr({depthPacking:tu,map:i,alphaTest:.27,side:It});return e.onBeforeCompile=t=>{t.vertexShader=`attribute float castShade;
varying float vCastShade;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vCastShade=castShade;`),t.fragmentShader=`varying float vCastShade;
`+t.fragmentShader.replace("void main() {",`void main() {
if(vCastShade<.5)discard;`)},e.customProgramCacheKey=()=>"forma-fine-shadow",e}function T_(i,e,t,n,s,r){let o=i.bodySurface.mesh,a=o.geometry,c=a.attributes.position,l=a.getAttribute("hairCover");(!l||l.count!==c.count)&&(l=new Je(new Float32Array(c.count),1),a.setAttribute("hairCover",l));let h=new F,f=ge.smoothstep;for(let d=0;d<c.count;d++){h.fromBufferAttribute(c,d).sub(e).divideScalar(t);let g=h.length();if(g>2.1||h.y<-1.2){l.setX(d,0);continue}h.divideScalar(g);let y=Math.atan2(h.x,h.z),m=Math.acos(ge.clamp(h.y,-1,1)),p=n(y),b=1-f(m,p-.13,p+.01),M=(1-f(Math.abs(h.x-s(h.z)),.004,.03))*f(h.z,-.4,.05)*f(h.y,.3,.6);b*=1-.55*M,l.setX(d,b)}return l.needsUpdate=!0,o.material.userData.hairTint?.value.copy(r).multiplyScalar(.62),()=>{l.array.fill(0),l.needsUpdate=!0}}function E_(i,e,t){let n=new Float32Array(34).fill(1/0),s=i.bodySurface.mesh;for(let o of i.group.children){if(o!==s&&!(o.isSkinnedMesh&&o.name.startsWith("clothes-")))continue;let a=o.geometry.attributes.position;for(let c=0;c<a.count;c++){if(Math.abs(a.getX(c)-e.x)>1.42*t)continue;let l=Math.round(4*(e.y-a.getY(c))/t);l>=0&&l<n.length&&(n[l]=Math.min(n[l],(a.getZ(c)-e.z)/t))}}let r=n.map((o,a)=>{let c=Number.isFinite(o)?o:-1.45,l=Number.isFinite(n[a-1])?n[a-1]:c,h=Number.isFinite(n[a+1])?n[a+1]:c;return(l+2*c+h)/4});return o=>{let a=ge.clamp(-4*o,0,r.length-1);return hn(r[Math.floor(a)],r[Math.ceil(a)],a%1)}}function Lm(i,e,t){if(!Object.keys(e).length)return null;let n=i.bones.map(s=>[s.position.clone(),s.quaternion.clone(),s.scale.clone()]);try{return i.bodySurface.mesh.skeleton.pose(),i.group.updateMatrixWorld(!0),of(i,e,t)}finally{i.bones.forEach((s,r)=>{let[o,a,c]=n[r];s.position.copy(o),s.quaternion.copy(a),s.scale.copy(c)}),i.group.updateMatrixWorld(!0)}}function of(i,e,t,n){if(!e||e.proxy||!Object.keys(e).length)return null;let s=e.partedPony&&i.faceProfile==="yuna";s&&(e={...e,lift:.062,fullness:.032,part:.024,gloss:1.25,pony:3});let r=S_(i),{unit:o,center:a,head:c,surface:l}=r,h=[],f=[],u=[],d=[],g=[],y=[],m=[],p=[],b=new He(t);s&&b.multiplyScalar(1.12);let M=e.length>3.48?E_(i,a,o):null,x=B=>{let V=xe(B*78.233+1.24)*43758.5453;return V-Math.floor(V)},T=1;function w(B,V,X,J=b,ne=-1){let K=h.length/3;for(let Q=(B+1)*(V+1);Q>0;Q--)p.push(T);for(let Q=0;Q<=V;Q++)for(let ae=0;ae<=B;ae++){let[O,ke=1]=X(ae/B,Q/V);ne<0?d.push(.5/256,.5/128):d.push((ne+.015+.97*ae/B)/4,.005+.99*Q/V),h.push(O.x,O.y,O.z),f.push(J.r*ke,J.g*ke,J.b*ke);let we=K+Q*(B+1)+ae;ae&&Q&&u.push(we-B-2,we-1,we,we-B-2,we,we-B-1)}for(let Q=0;Q<V;Q+=2)for(let ae=0;ae<B;ae++){let O=K+Q*(B+1)+ae,ke=O+1,we=K+Math.min(V,Q+2)*(B+1)+ae;g.push(O,we,we+1,O,we+1,ke)}}let C=0;function v(B,V,{steps:X=24,tint:J=b,free:ne=!1,bind:K=!1,pin:Q=0,roll:ae=0,woven:O=!1,fringeContact:ke=!1,shadow:we=!0,solid:N=!1}={}){let R=C++,H=h.length/3;T=we?1:0;let q=Array.from({length:X+1},(ye,be)=>B(be/X)),ee=K&&r.bind(q[0]);if(ee){let ye=ee.rest.clone().sub(q[0]);for(let be=0;be<=X;be++)q[be].addScaledVector(ye,Math.exp(-be*.7));m.push({...ee,start:H,count:(X+1)*3})}let de=bt(),le=bt(),te=bt(),ce=bt();w(2,X,(ye,be)=>{let _e=Math.round(be*X),Me=q[_e];ye===0&&(de.subVectors(q[Math.min(X,_e+1)],q[Math.max(0,_e-1)]).normalize(),ce.set(Me.x,Math.max(0,Me.y)*.6,Me.z).normalize(),le.crossVectors(de,ce),le.lengthSq()<1e-6&&le.copy(te),le.normalize(),ae&&le.applyAxisAngle(de,ae),le.dot(te)<0&&le.negate(),te.copy(le));let We=V(be)*(ee?_(be*X,0,2.25):1),Ye=2*ye-1;return[Me.clone().addScaledVector(le,Ye*We).addScaledVector(ce,(1-Ye*Ye)*We*.21*Math.min(1,be*X)),(.73+.47*x(R))*(.68+.32*_(be,0,.23))]},J,N?-1:R%4),n?.({start:H,centers:q,unit:o,center:a,binding:ee,pin:Q,free:ne,widths:q.map((ye,be)=>V(be/X)*o*(ee?_(be,0,2.25):1))}),ne&&y.push({start:H,steps:X,centers:q,pin:Q,woven:O,fringeContact:ke}),T=1}function S(B,V,X,J,ne){w(10,8,(K,Q)=>[B.clone().add(bt(V*xe(Math.PI*Q)*xe(Dt*K),X*mt(Math.PI*Q),J*xe(Math.PI*Q)*mt(Dt*K))),1],ne)}let _=ge.smoothstep,E=B=>{let V=mt(B),X=xe(B)**2,J=.18*X+.16*Math.exp(-((V-.34)**2)/.026)+.25*_(-V,.08,.57)+.022*xe(9*B)+.013*xe(17*B);return Math.min(2.5,1.61-(s?.39:.29)*V+.49*Math.max(0,-V)**2+.24*X+.09*X*Math.max(0,V)+.08*Math.max(0,V)**2+J+(s?.3*Math.exp(-((V-.42)**2)/.02)+.22*Math.exp(-((V-.6)**2)/.03)+.22*_(-V,.15,.6):0))},A=(B,V)=>bt(xe(B)*xe(V),mt(V),mt(B)*xe(V)),P=B=>Math.acos(ge.clamp(B.y,-1,1)),I=B=>Math.atan2(B.x,B.z),L=B=>e.part*(.75+.25*B),D=e.fringe==="curly"||e.fringe==="blunt"?.3:e.tie==="high"?.39:1;function U(B,V,X=0){let J=A(B,V),ne=(1-_(Math.abs(J.x-L(J.z)),.006,.17))*_(J.z,-.62,-.09)*_(J.y,.19,.45)*D,K=e.part<-.1?.55+.45*_(J.x,e.part-.2,.63):.88+.12*J.z,Q=e.lift*(.25+.75*Math.max(0,J.y))*K,ae=(e.onset?0:e.curl||0)*(.25+.25*xe(10*B+5*V))*xe(V)**2,O=e.pixie?.089*xe(9*B+6*V)*xe(V)**2:0,ke=1-_(V,E(B)-.31,E(B)+.03),we=.007+Math.max(0,O+Q+e.fullness*.28*xe(V)**2+ae)*(1-.96*ne);return l(B,V).multiplyScalar(1+we*(e.tie?ke:1)+X)}function z(B,V,X){let J=A(B,e.contoured?Math.min(e.pixie?1.69:1.37+.074*xe(8*B)+.41*X,E(B)):E(B)),ne=.84*mt(B),K=xe(B)>=0?1:-1,Q=1-_(ne,-.77,-.23),ae=L(ne)+K*X*(1-.56*Q)+.14*Q*xe(13*B+18*X),ke=bt(ae,Math.sqrt(Math.max(.04,1-ne*ne-ae*ae)),ne).normalize().lerp(J,V).normalize();return U(I(ke),P(ke),.013*xe(Math.PI*V))}function G(B,V,X,J=0){let ne=Math.tan((E(B)+J)*.5),K=hn(ne*xe(B),X.x/(1+X.y),V),Q=hn(ne*mt(B),X.z/(1+X.y),V),ae=K*K+Q*Q,O=bt(2*K,1-ae,2*Q).divideScalar(1+ae);return U(I(O),P(O),.013*xe(Math.PI*V))}let W=e.half?bt(0,.04,-1).normalize():bt(e.braid==="side"?.57:0,e.tie==="low"?s?-.98:-.71:e.bun?1.18:.91,-.85).normalize(),Z=U(I(W),P(W)),oe=420;for(let B=0;B<oe;B++){let V=Dt*(B+.68*x(B+79))/oe-Math.PI,X=x(B+310),J=Math.sign(V),ne=.61*mt(V),K=X**2*.79,Q=E(V)-.055+.094*x(B+27)-(s?.03+.08*_(mt(V),.2,.8):0),ae=Math.tan(Q*.5),O=L(ne)*.55+J*(.004+.011*x(B+91)),ke=.87+.13*x(B+111);v(we=>{let N=hn(K,ke,we),R;if(e.tie)R=G(V,N,W,Q-E(V)).normalize();else{let de=hn(O,ae*xe(V),N),le=hn(ne,ae*mt(V),N);R=bt(2*de,1-de*de-le*le,2*le).normalize()}let H=P(R),q=I(R);return l(q,H).lerp(U(q,H),(.27+.43*X)*_(we,0,.36))},we=>(.091+.037*X)*xe(Math.PI*we**.69)**.53,{steps:14,bind:!0})}for(let B=0;B<300;B++){let V=Dt*(B+.79*x(B+822))/300-Math.PI,X=x(B+256),J=Math.min(2.54,E(V)+.15*X-.075),ne=(.04+.105*X)*xe(V);v(K=>{let Q=V+ne*K+.018*xe(Math.PI*K*2),ae=J-(.12+.21*x(B+31))*K;return l(Q,ae).multiplyScalar(1+(.012+.031*X)*xe(K*2.3))},K=>(s?.0011+.0026*X:.002+.008*X)*(1-K*K),{steps:8,bind:!0,shadow:!s})}let pe=e.tie?212:248;for(let B=0;B<pe;B++){let ye=function(fe){let ue=e.contoured?1.28*Math.abs(V)+O*.085:O*.3+B*.15,Ee=e.wave*xe((e.contoured&&le?9.6:6.1)*fe+ue)*_(fe,0,.27),Re=(e.onset?Math.abs(V)*5+.47*O:O)+fe*Dt*(e.turns??2.15+.48*x(ae)),ve=(e.curl||0)*(.68+.43*Q)*_(fe,e.onset||0,(e.onset||0)+.28)*(1-.2*fe),ze=.14*_(fe,0,.34)+e.fullness*xe(Math.PI*fe*.82)+Ee,Be=(e.turn??(e.blunt?.17:0))*fe**3,Ft=e.contoured&&!e.pixie?_(-mt(V),.15,.95):0,xt=(we.y-ee)*fe,bn=e.contoured?_(xt,1.32,3.34):_(fe,.045,.51),Vn=e.contoured?(.48+.39*Q)*bn+.59*_(xt,2.9,5):1.36*bn+.62*fe,jc=e.contoured?.35+.95*_(mt(V),-.85,.27):.82+.87*_(mt(V),-.72,.28),un=we.clone().add(bt(xe(V)*(ze-Be)+ke*(te?.28*fe:0)+ve*mt(Re),(ee-we.y)*fe,mt(V)*(ze*.64+Ee*.53-Be)+(te?Vn:0)-(ce?jc*bn:0)-.41*de*xe(fe*2.2)+ve*xe(Re)));if(e.contoured){if(un.z-=.18*R*_(xt,.1,1.28),un.y-=Ft*fe*(e.blunt?.035:.24),un.x+=ke*.11*xe(Math.PI*fe)*(1-R),!le){let Ms=e.pixie?.27:e.curl?.12:.18;un.x-=ke*Ms*fe**2,un.z+=Math.max(0,-mt(V))*Ms*fe**2}if(te&&(un.x-=ke*(.14+.45*R)*_(xt,1.58,4.18)),ce){let Ms=_(xt,1.8,4.6);un.x=hn(un.x,1.27*xe(V)+.52*Ee*ke+ve*mt(Re),Ms*.8);let Xr=_(xt,1.12,2.98),sa=M(un.y)-.088-.145*Q,ra=sa-.1+.8*ve*xe(Re)+.55*Ee;un.z=hn(un.z,Math.min(sa,ra),Xr)}return un}return we.clone().addScaledVector(N,(we.y-ee)*fe).lerp(un,_(fe,0,.22))},Y=function(fe){return fe<K-be?z(V,fe/K,X):fe>K+be?ye((fe-K)/(1-K)):tt.getPoint((fe-K+be)/(2*be))},V=(B+.22+.48*x(B))/pe*Dt-Math.PI,X=.009+.22*x(B+86)**2,J=(e.curl?.114:.097)+.027*x(B+42),ne=_(Math.abs(V),.52,e.contoured?.89:1.15);if(e.half&&B%3===0){v(fe=>G(V,fe,W),fe=>J*(.26+.74*xe(Math.PI*fe)),{steps:24,bind:!0});continue}if(e.tie||Math.abs(V)<.68){v(fe=>e.tie?G(V,fe,W,.085*x(B+29)-.071-(s?.06+.06*_(mt(V),.2,.8):0)):z(V,fe,X),fe=>J*(.23+.77*xe(Math.PI*fe*.86))*(1-.79*fe**5),{steps:20,bind:!0});continue}let K=(e.length>3.7?.31:.44)+.096*x(B+9),Q=.62*x(Math.floor(B/3)+7)+.38*x(B+7),ae=Math.floor(B/3),O=x(ae+153)*Dt,ke=Math.sign(V),we=z(V,1,X),N=we.clone().sub(z(V,.97,X)).normalize(),R=_(mt(V),-.13,.63),H=e.contoured&&e.length<2.6?.12:e.blunt?e.tuck?.19:.1:e.curl?.37:.63,q=e.pixie?.89*_(mt(V),-.96,-.03):0,ee=Math.min(we.y-.075,-e.length+e.layers*Q+R*(e.frame??H)+(e.angle||0)*(1-R)+q+.05*xe(4*V+O)),de=e.tuck&&ke<0?R:0,le=e.length>3.48,te=le&&Math.abs(V)<1.42,ce=le&&!te,be=.078,_e=z(V,1-be/K,X),Me=ye(be/(1-K)),We=z(V,1-(be+.01)/K,X),Ye=ye((be+.01)/(1-K)),tt=new _r(_e,_e.clone().addScaledVector(_e.clone().sub(We),2*be/.03),Me.clone().addScaledVector(Me.clone().sub(Ye),2*be/.03),Me);v(Y,fe=>J*ne*(.24+.76*_(fe,0,.43))*(1-(e.blunt?.29:.68)*fe**7),{steps:e.curl?42:28,bind:!0,free:!0,pin:K+.025,tint:e.streak&&x(ae+75)<.32?b.clone().lerp(new He(14261346),e.streak):b})}if(e.curl&&!e.onset)for(let B=0;B<96;B++){let V=Dt*(B+.42*x(B+19))/96-Math.PI,X=x(B+48),J=Dt*x(Math.floor(B/3)+57);v(ne=>{let K=z(V,ne*(.68+.32*X),.04+.24*X).normalize(),Q=xe(Math.PI*ne*.87);return U(I(K)+.11*Q*xe(11*ne+J),P(K)+.12*Q*mt(11*ne+J),.067*Q)},ne=>.079*(.21+.79*xe(Math.PI*ne))*(1-.7*ne**6),{steps:24,bind:!0})}for(let B=0;B<130;B++){let V=(B+.57*x(B))/130*Dt-Math.PI,X=x(B+374),J=.01+.15*X,ne=.49+.51*x(B+612);v(K=>{let Q=e.tie?G(V,K*ne,W,-.08):z(V,K*ne,J),ae=(.012+.038*X)*xe(Math.PI*K);return Q.multiplyScalar(1+ae)},K=>(45e-6+52e-6*X)*(1-K**4)/o,{steps:15,bind:!0})}if(s)for(let B of[-1,1]){for(let V=0;V<86;V++){let X=V/85,J=x(V+123),ne=.105+1.36*X,K=1.62+.51*X;v(Q=>{let ae=B*(.01+.045*J+2.52*Q),O=Math.min(E(ae)-.02-.075*_(mt(ae),.25,.85),hn(ne,K,_(Q,0,.72))+.188*X**4*xe(Math.PI*Q)+.1*_(Q,.68,1)),ke=(.04+.034*X+.022*J)*xe(Math.PI*Q)**.84;return U(ae,O,ke*(1-.68*_(Q,.39,.66)))},Q=>.075*(1-Q**4),{steps:26,bind:!0})}for(let V=0;V<48;V++){let X=x(V+901);v(J=>{let ne=B*(.045+.064*X+J*(1.51+.25*X)),K=Math.min(E(ne)-.008,1.37+.088*X+.67*_(J,.075,.92));return U(ne,K,(.082+.075*X)*xe(Math.PI*J))},J=>.012*(1-.96*J**3),{steps:22,bind:!0,shadow:!1})}for(let V=0;V<64;V++){let X=x(V+544),J=x(V+117)*1.6-.3,ne=new Dn([U(.065*B,.89+.28*X),U(.41*B,1.48+.1*X,.168),U(B*(.65+.11*X),1.77,.15),bt(B*(.78+.088*J),-.78,1.07+.091*X),bt(B*(.87+.067*J),-1.34,.87+.09*X),bt(B*(.6+.095*J),-2.04-.31*X,.98+.14*X)]);v(K=>ne.getPoint(K),K=>(.0045+.004*X)*(1-.9*K**2),{steps:30,bind:!0,free:!0,pin:.49,fringeContact:!0,shadow:!1,solid:!0,roll:B*(V%2?.63:-.8)})}}if(s){for(let B=0;B<320;B++){let V=x(B+1301),X=B%5<3?(x(B+1402)*2-1)*.62:(x(B+1402)*2-1)*2.05,J=(x(B+1705)-.5)*.9,ne=.0019+.0012*x(B+1806);if(Math.abs(X)<.62){let K=E(X)+.03-.06*x(B+1503),Q=.03+.09*V**1.6,ae=(.2+.4*x(B+1604))*Math.sign(X)*_(Math.abs(X),.15,.6);v(O=>{let ke=X+ae*Q*O+.05*J*xe(Math.PI*O);return l(ke,K+Q*O).multiplyScalar(1+.003+(.004+.008*V)*xe(Math.PI*O*.8))},O=>ne*(1-.85*O*O),{steps:7,bind:!0,shadow:!1,solid:!0})}else{let K=.015+.035*x(B+1503),Q=.05+.12*V**1.4;v(ae=>{let O=G(X,ae*Q,W,K*(1-ae)).normalize();return l(I(O)+.03*J*xe(Math.PI*ae),P(O)).multiplyScalar(1+.003+(.003+.007*V)*xe(Math.PI*ae))},ae=>ne*(1-.85*ae*ae),{steps:7,bind:!0,shadow:!1,solid:!0})}}for(let B=0;B<1100;B++){let V=(x(B+3101)*2-1)*Math.PI,J=-.035+.2*x(B+3202)**1.2,ne=.2+.32*x(B+3303),K=1-_(Math.abs(V),.25,1.1),Q=Math.sign(V)||1;v(ae=>{let O=G(V,ae*ne,W,-J),ke=O.length();O.divideScalar(ke);let we=I(O)+Q*K*.42*xe(Math.PI*ae*.5);return l(we,P(O)).multiplyScalar(Math.max(1.003,ke/l(we,P(O)).length()*1.004))},ae=>(B%4===0?.009+.008*x(B+3404):.0042+.0035*x(B+3404))*(1-.55*ae*ae)*(.35+.65*_(ae,0,.12)),{steps:8,bind:!0,shadow:!1,solid:!0,tint:b.clone().multiplyScalar(.82+.3*x(B+3505))})}for(let B=0;B<300;B++){let V=x(B+5101),X=(x(B+5202)*2-1)*1.25,J=.016-.1*V**.8,ne=.2+.2*x(B+5303);v(K=>{let Q=G(X,K*ne,W,J),ae=Q.length();Q.divideScalar(ae);let O=l(I(Q),P(Q)).length();return Q.multiplyScalar(Math.max(O*1.003,ae*1.002))},K=>(.012+.014*x(B+5404))*_(K,0,.35)*(1-.5*K*K)+.0012,{steps:10,bind:!0,shadow:B%3===0,tint:b.clone().multiplyScalar(.86+.24*x(B+5505))})}for(let B of[-1,1])for(let V=0;V<54;V++){let X=x(V+4101),J=B*(.72+.86*x(V+4202)),ne=-.025+.08*X;v(K=>{let Q=G(J,K*(.55+.25*x(V+4303)),W,-ne).normalize();return l(I(Q),P(Q)).multiplyScalar(1+.005+.016*_(K,.05,1))},K=>(.01+.012*x(V+4404))*(1-.6*K*K)*(.45+.55*_(K,0,.15)),{steps:10,bind:!0,shadow:V%2===0,tint:b.clone().multiplyScalar(.85+.25*x(V+4505))})}for(let B=0;B<34;B++){let V=x(B+2101),X=(x(B+2202)*2-1)*2.9,J=.35+1.05*x(B+2303),ne=.035+.11*V,K=(x(B+2404)-.5)*.8;v(Q=>U(X+K*Q,J+.55*Q,0).multiplyScalar(1+ne*_(Q,.22,1)+.02*xe(6*Q+V*9)),Q=>.0017*(1-.8*Q*Q),{steps:14,bind:!0,shadow:!1,solid:!0})}}let Ae=e.fringe;if(!s&&(e.tie||e.pixie))for(let B of[-1,1])for(let V=0;V<32;V++){let X=x(V+431),J=B*(1.02+.33*X),ne=E(J)-.28*x(V+481);v(K=>l(J+.064*B*K,ne+.34*K).multiplyScalar(1+.039*xe(2.4*K)),K=>.012*(1-.96*K**3),{steps:10,bind:!0})}if(e.pixie)for(let B=0;B<110;B++){let V=Dt*B/110,X=x(B+133);v(J=>U(V-.38*J,.26+.68*X+J*(.66+.14*X),(.09+.095*X)*xe(Math.PI*J)),J=>.088*(1-.96*J**3),{steps:16,bind:!0})}let Te=s?0:Math.round((e.bangDensity??1)*(Ae==="loose"?46:Ae==="tendrils"?52:Ae==="wispy"?152:72));for(let B=0;B<Te;B++){let ee=function(le){let te=hn(.39+.37*X+.24*ne,ke,le),ye=hn(ae,O,Ae==="parted"||Ae==="open"?_(le,.12,1):xe(le*Math.PI*.5))+(Ae==="wispy"?.062*xe(Q)*xe(Math.PI*le):0),be=Math.max(0,te-1.94),_e=U(ye,te-be,we*xe(Math.PI*.72*le)+.01+.031*_(te,1.35,1.88));be&&(_e.y-=be*1.43,_e.z+=be*(.048-.094*be),_e.x+=J*.038*be);let Me=H*_(le,.27,.88);return _e.x+=Me*xe(10*le+Q),_e.z+=Me*mt(10*le+Q),_e},V=(B+.07+.86*x(B+200))/Te*2-1,X=Math.abs(V),J=Math.sign(V),ne=x(B+141),K=Math.floor(B/3),Q=x(K+300)*Dt,ae=V*.76,O=V*.96,ke,we=.08,N=.049,R=0,H=0;switch(Ae){case"open":case"parted":case"loose":{let le=Ae==="loose",te=Ae==="parted";ae=e.part+J*(.045+.56*X),O=J*((le?.52:.36)+.56*X)+e.part*.26,ke=1.63+.28*X+.11*ne,we=te?.136:.082,N=le?.041:.072,R=(le?1.53:e.blunt?.29:.86)*(.62+.56*ne),e.ringlet&&(H=.044);break}case"crop":ae=-.27+.69*V,O=V*1.08+.21,ke=1.64+.27*X+.16*ne,we=.097,N=.063;break;case"blunt":ae=V*.67,ke=1.96+.115*X+.07*ne,we=.069,N=.069;break;case"swept":ae=-.46+V*.54,O=.38+V*.91,ke=1.55+.63*_(V,-.9,.93)+.072*ne,we=.109,N=.061,R=.56*_(V,.18,.98);break;case"curtain":ae=J*(.017+.61*X),O=J*(.082+.92*X+.04*ne),ke=1.67+.45*Math.sqrt(X)+.11*ne,R=.94*_(X,.22,.95),we=.068,N=.048;break;case"curly":ae=V*.83,ke=1.76+.24*X+.21*ne,we=.1,N=.086,H=.12,R=.08+.53*X;break;case"wispy":ke=1.8+.19*X+.19*ne,we=.057,N=.049,R=.59*_(X,.57,.98);break;case"tendrils":ae=J*(.09+.65*X),O=J*(.25+.68*X),ke=1.66+.44*X+.05*ne,R=.84*_(X,.16,.95),we=.052,N=.041;break}e.contoured&&(Ae==="loose"&&(O-=J*.08,R*=(e.tendril??1)*(.64+.27*ne),N*=.26,O+=.08*xe(Q)),Ae==="wispy"&&(N*=.22+.28*ne,O+=.034*xe(Q)+.026*xe(7*V)+.03*J*(1-X),ke+=.034*ne+.016,e.tendril&&(R+=e.tendril*_(X,.65,1))),Ae==="curtain"&&(O+=J*.14),e.sweep&&(ae-=e.sweep*(1-X),O+=e.sweep*(1-X)*(Ae==="parted"?.37:1)),(Ae==="parted"||Ae==="open")&&(O+=J*.098,R+=e.blunt?.46:.42,ke+=.12*(1-X),we+=.047*(1-X)));let q=R>0?e.ringlet?.55:.78:1,de=ee(1);v(le=>{if(le<=q)return ee(le/q);let te=(le-q)/(1-q);return e.ringlet?de.clone().add(bt(J*(.11*te+.094*xe(10*te)),-R*te,.09*xe(10*te))):de.clone().add(bt(J*(.105*te+.102*xe(te*4)+.07*xe(Q)*te),-R*te,-.09*te+.051*xe(5*te)))},le=>N*(.27+.73*_(le,0,.34))*(1-.93*le**6),{steps:24,bind:!0,free:R>.04,pin:q*.94,fringeContact:!0})}if(e.half){for(let B of[-1,1])for(let V=0;V<28;V++){let X=Dt*V/28;v(J=>{let ne=1.19+.33*J+.09*xe(X+10*J);return U(B*hn(1.18,Math.PI,J),ne,.13+.068*mt(X+10*J))},J=>.062*(.36+.64*xe(Math.PI*J)),{steps:32,bind:!0,roll:X})}for(let B=0;B<36;B++){let V=Dt*B/36;v(X=>Z.clone().add(bt((.09+.57*X)*mt(V+4*X)+.12*xe(14*X),-X*(e.length-.35-.74*x(B)),-.83*(1-Math.exp(-2.8*X))+.14*xe(V+14*X))),X=>.067*(1-.82*X**5),{steps:42,free:!0,pin:.11,roll:V})}}if(e.tie){let B=Z;if(e.braid){let V=function(ne,K,Q,ae){for(let O=0;O<24;O++){let ke=Dt*(O%3)/3,we=Dt*Math.floor(O/3)/8;v(N=>{let{p:R,x:H,z:q}=ne(N),ee=ke+K*Dt*N,de=Q*(ae?1-.59*N:1);return R.addScaledVector(H,de*(xe(ee)+.32*mt(we))).addScaledVector(q,de*(.49*xe(2*ee)+.32*xe(we)))},N=>Q*.47*(1-.58*N*(ae?1:0)),{steps:60,free:ae,pin:.12,roll:we,woven:!0})}},X=e.braid==="side";if(!X)for(let ne of[-1,1])V(K=>{let Q=ne*Math.PI*K,ae=hn(1.24,P(W),K**1.55);return{p:U(Q,ae,.145),x:A(Q,ae+Math.PI/2),z:A(Q,ae)}},3,.145,!1);let J=new Dn(X?[B,bt(1,-1.43,-.62),bt(1.06,-2.34,.58),bt(.93,-3.13,1.01),bt(.82,-4.75,1.43)]:[B,bt(0,-1.62,-1.22),bt(.03,-2.84,-1.66),bt(0,-4.86,-1.92)]);V(ne=>{let K=J.getTangentAt(ne),Q=bt(1,0,0).cross(K).normalize();return{p:J.getPointAt(ne),x:K.cross(Q).normalize(),z:Q}},X?2.55:3.65,X?.292:.194,!0)}else if(e.bun){let V=B.clone().addScaledVector(W,.061);for(let X=0;X<72;X++){let J=X*Dt/72,ne=X%7===0?e.stray:0;v(K=>{let Q=J+Dt*K,ae=xe(Math.PI*K),O=e.bun*ae*(.95+.23*xe(3*Q+J)+ne*.32);return V.clone().add(bt(O*mt(Q),O*xe(Q)-ne*.28*K+.16*xe(J)*ae,.17*(mt(Dt*K)-1)+.36*xe(2*Q+J)*ae))},K=>(ne?.019:.089)*(1-.79*K**6),{steps:32,roll:J,free:!!ne,pin:.56})}}else if(e.pony){let V=e.tie==="high";s?S(B,.095,.075,.085,new He(1906196)):S(B,.14,.095,.12,new He(3153956));let X=s?150:68;for(let J=0;J<X;J++){let ne=Dt*J/X,K=x(J+117);v(Q=>{let ae=s?(.06+(.2+.07*K)*_(Q,0,.28))*(1-.55*Q**4)*Math.sqrt(K)+.025*xe(5*Q+K*6)*Q:.085+(.405+.118*K)*_(Q,0,.26)*(1-.43*Q**3);return B.clone().add(bt(ae*mt(ne)+.089*xe(6*Q)*Q,(V?.49:.09)*xe(7*Q)*Math.exp(-3*Q)-(e.pony-.36*K)*Q**1.28,-(V?.94:s?.56:.49)*(1-Math.exp(-6*Q))+ae*xe(ne)))},Q=>(s?.044:.065)*(1-.86*Q**5),{steps:42,free:!0,pin:.1,roll:ne})}}else if(e.tie==="low"){let V=B.clone().add(bt(0,-.065,-.15));for(let X=0;X<47;X++){let J=X*Dt/47;v(ne=>{let K=.06+ne*(Math.PI-.12),Q=J+ne*Dt*.94;return V.clone().add(bt(.53*xe(K)*mt(Q),.35*mt(K),.38*xe(K)*xe(Q)))},ne=>.079*(.26+.74*xe(Math.PI*ne)),{steps:28})}}else{let V=new He(3614752);S(B,.142,.097,.133,V);for(let X=0;X<52;X++){let J=X*Dt/52,ne=x(X+110);v(K=>{let Q=(.074+.28*_(K,0,.27))*(1-.63*K),ae=.24*xe(K*5.4)*K;return B.clone().add(bt(Q*mt(J+.37*K)+ae,.39*xe(Math.PI*2.7*K)*Math.exp(-3*K)-(3.33+.44*ne)*K**1.22,-.69*(1-Math.exp(-7*K))+.19*K+Q*xe(J+.37*K)))},K=>.058*(.51+.49*xe(Math.PI*K))*(1-.82*K**3),{steps:32,free:!0,pin:.15,roll:X*2.4})}}}r.dispose();let j=new wt;j.setAttribute("position",new Je(h,3)),j.setAttribute("color",new Je(f,3)),j.setAttribute("uv",new Je(d,2)),j.setAttribute("castShade",new Je(p,1)),j.setIndex(u),j.computeVertexNormals();let he=j.index,me=he.array.slice(),Ue=!0,Pe=Cm(),Ce=Em(Pe,e.gloss),Ke=new ft(j,Ce);Ke.castShadow=!0,Ke.receiveShadow=!0,Ke.customDepthMaterial=A_(Pe);let Qe=s?T_(i,a,o,E,L,b):null;return Ke.position.copy(a),Ke.scale.setScalar(o),i.group.add(Ke),c.attach(Ke),Ke.name="Active scalp groom",{tick:Pm(Ke,i,y,m,e),setClose(B){if(Ue===B)return;Ue=B;let V=Ue?me:g;he.array.set(V),he.needsUpdate=!0,j.setDrawRange(0,V.length)},dispose(){Ke.removeFromParent(),j.dispose(),Ce.dispose(),Ke.customDepthMaterial.dispose(),Pe.dispose(),Qe?.()}}}var C_=1.376;function R_(i){let e=new xi(i,64,48);e.rotateX(Math.PI/2);let t=e.attributes.position,n=new F,s=.445,r=Math.asin(s),o=.65*i,a=i*Math.cos(r)-Math.sqrt(o*o-(i*s)**2);for(let c=0;c<t.count;c++){n.fromBufferAttribute(t,c).normalize();let l=n.z*a,h=l*l-(a*a-o*o),f=h>0?l+Math.sqrt(h):i,u=.02*i,d=Math.max(0,Math.min(1,.5+.5*(f-i)/u)),g=i*(1-d)+f*d+u*d*(1-d);t.setXYZ(c,n.x*g,n.y*g,n.z*g)}return e.computeVertexNormals(),{geo:e,zc:a,Rc:o,irisR:i*s,irisZ:i*Math.cos(r)-.025*i}}function P_(i,e,t){let n=new os({color:16777215,roughness:.32,metalness:0,specularIntensity:.55,clearcoat:1,clearcoatRoughness:.055});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,t,{eyeR:{value:e},corneaC:{value:i.zc},corneaR:{value:i.Rc},irisR:{value:i.irisR},irisZ:{value:i.irisZ}}),s.vertexShader=`uniform mat3 gazeRot;
varying vec3 vEyeLocal; varying vec3 vSocket; varying vec3 vViewLocal;
`+s.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal = gazeRot * normal;").replace("#include <begin_vertex>",`vec3 transformed = gazeRot * position;
        vEyeLocal = position; vSocket = transformed;
        vec3 eyeWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vViewLocal = transpose(gazeRot) * (transpose(mat3(modelMatrix)) * (cameraPosition - eyeWorld));`),s.fragmentShader=`uniform float eyeR, corneaC, corneaR, irisR, irisZ, pupil, eyeTime;
varying vec3 vEyeLocal; varying vec3 vSocket; varying vec3 vViewLocal;
float eyeHash(float n){ return fract(sin(n) * 43758.5453); }
float eyeNoise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  float a = eyeHash(i.x + i.y*57.0), b = eyeHash(i.x + 1.0 + i.y*57.0);
  float c = eyeHash(i.x + (i.y+1.0)*57.0), d = eyeHash(i.x + 1.0 + (i.y+1.0)*57.0);
  return mix(mix(a,b,f.x), mix(c,d,f.x), f.y);
}
vec3 irisColor(vec2 q, out float pupilMask){
  float rho = length(q) / irisR;
  float phi = atan(q.y, q.x);
  pupilMask = 1.0 - smoothstep(pupil - 0.025, pupil + 0.012, rho);
  // Radial stroma: fibres follow the radius with slow angular wander.
  float warp = 0.9 * eyeNoise(vec2(rho * 6.0, phi * 3.0));
  float fibre = 0.0;
  fibre += 0.50 * eyeNoise(vec2(phi * 38.0 + warp * 3.0, rho * 2.2));
  fibre += 0.30 * eyeNoise(vec2(phi * 85.0 + warp * 5.0, rho * 4.0 + 7.0));
  fibre += 0.20 * eyeNoise(vec2(phi * 170.0, rho * 9.0 + 3.0));
  float collarette = smoothstep(0.36, 0.44, rho) * (1.0 - smoothstep(0.47, 0.58, rho));
  collarette *= 0.7 + 0.6 * eyeNoise(vec2(phi * 12.0, 1.0));
  float crypt = smoothstep(0.68, 0.86, eyeNoise(vec2(phi * 14.0, rho * 7.0 + 11.0))) *
    smoothstep(0.42, 0.55, rho) * (1.0 - smoothstep(0.75, 0.85, rho));
  vec3 inner = vec3(0.072, 0.036, 0.016);
  vec3 outer = vec3(0.034, 0.018, 0.010);
  vec3 c = mix(inner, outer, smoothstep(0.42, 0.9, rho));
  c *= 0.62 + 0.75 * fibre;
  c = mix(c, vec3(0.115, 0.062, 0.026), 0.45 * collarette);
  c *= 1.0 - 0.45 * crypt;
  // Limbal ring and the dark pupillary ruff.
  c *= 1.0 - 0.62 * smoothstep(0.84, 0.99, rho);
  c *= 1.0 - 0.35 * smoothstep(pupil + 0.07, pupil + 0.01, rho);
  return mix(c, vec3(0.006, 0.005, 0.005), pupilMask);
}
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec3 eyeP = vEyeLocal;
      vec3 V = normalize(vViewLocal);
      float limbusR = length(eyeP.xy) / irisR;
      float irisPupil = 0.0;
      // Sclera: warm off-white, rosier and veined toward the canthi.
      float equator = 1.0 - eyeP.z / eyeR;
      vec3 sclera = vec3(0.66, 0.60, 0.545);
      float canthal = smoothstep(0.35, 0.95, abs(eyeP.x) / eyeR) * smoothstep(0.1, 0.6, equator);
      float vein = smoothstep(0.72, 0.95, eyeNoise(vec2(atan(eyeP.y, eyeP.x) * 18.0, equator * 9.0)));
      vein *= smoothstep(0.55, 0.95, eyeNoise(vec2(atan(eyeP.y, eyeP.x) * 3.0, equator * 2.0 + 5.0)));
      sclera = mix(sclera, vec3(0.66, 0.47, 0.42), 0.35 * canthal + 0.30 * vein * canthal);
      sclera *= 1.0 - 0.10 * smoothstep(0.8, 1.1, limbusR);   // limbal shading
      vec3 eyeAlbedo = sclera;
      if (eyeP.z > 0.0 && limbusR < 1.25) {
        // Refract the view ray at the cornea, then hit the iris plane.
        vec3 nC = normalize(eyeP - vec3(0.0, 0.0, corneaC));
        vec3 ray = refract(-V, nC, 1.0 / ${C_.toFixed(3)});
        float t = (irisZ - eyeP.z) / min(ray.z, -1e-3);
        vec2 hit = eyeP.xy + ray.xy * t;
        float rIris = length(hit) / irisR;
        vec3 iris = irisColor(hit, irisPupil);
        float inIris = 1.0 - smoothstep(0.97, 1.06, rIris);
        // The translucent limbus blends cornea into sclera over ~0.4 mm.
        float onCornea = 1.0 - smoothstep(0.98, 1.10, limbusR);
        eyeAlbedo = mix(sclera, iris, inIris * onCornea);
      }
      diffuseColor.rgb = eyeAlbedo;
      // Lid occlusion: upper lid shadow and canthal recess.
      float lidShade = 1.0 - 0.55 * smoothstep(0.05, 0.6, vSocket.y / eyeR);
      lidShade *= 1.0 - 0.30 * smoothstep(0.45, 0.95, abs(vSocket.x) / eyeR);
      lidShade *= 1.0 - 0.20 * smoothstep(-0.25, -0.75, vSocket.y / eyeR);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor = mix(0.32, 0.5, irisPupil);`).replace("#include <opaque_fragment>",`outgoingLight *= lidShade;
      #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"yuna-eye",n}var Oc=class{constructor(e){this.avatar=e,this.eyes=[],this.uniforms={pupil:{value:.3},eyeTime:{value:0}}}fit(){this.dispose();let e=this.avatar,t=e.bodySurface.mesh,n=e.group.children.find(l=>l.name==="eyes-high-poly");if(!n)return;n.visible=!1,this.proxy=n;let s=n.geometry.attributes.position,r=e.bones.find(l=>/Head$/.test(l.name)),o=t.skeleton.bones.indexOf(r),a=t.skeleton.boneInverses[o].clone().multiply(t.bindMatrix),c=new ct().setFromRotationMatrix(new qe().extractRotation(a));for(let l of[1,-1]){let h=new Nt,f=new F;for(let M=0;M<s.count;M++)Math.sign(s.getX(M))===l&&h.expandByPoint(f.fromBufferAttribute(s,M));let u=h.getCenter(new F),d=h.getSize(new F),g=(d.x+d.y+d.z)/6,y=R_(g),m={value:new je},p=P_(y,g,{...this.uniforms,gazeRot:m}),b=new ft(y.geo,p);b.name="yuna-eye-"+(l>0?"left":"right"),b.receiveShadow=!0,b.position.copy(u.applyMatrix4(a)),b.quaternion.copy(c),r.add(b),this.eyes.push({mesh:b,gaze:m,side:l,R:g,rest:b.position.clone()})}}setGaze(e,t,n,s){let r=new qe,o=new _n;for(let a of this.eyes){let[c,l]=a.side>0?[e,t]:[n,s];o.set(-l,c,0,"YXZ"),a.gaze.value.setFromMatrix4(r.makeRotationFromEuler(o))}}setClosure(e){let t=new F;for(let n of this.eyes)t.set(0,0,-.1*n.R*e).applyQuaternion(n.mesh.quaternion),n.mesh.position.copy(n.rest).add(t)}get centers(){return this.eyes.map(e=>e.mesh.getWorldPosition(new F))}dispose(){for(let{mesh:e}of this.eyes)e.removeFromParent(),e.geometry.dispose(),e.material.dispose();this.eyes=[],this.proxy&&(this.proxy.visible=!0),this.proxy=null}};var Wi=ge.degToRad,zc=ge.clamp,zr=ge.smoothstep;function I_(i,e){let t=1-Math.random(),n=Math.random();return i*Math.exp(e*Math.sqrt(-2*Math.log(t))*Math.cos(2*Math.PI*n))}function L_(i){let e=t=>{let n=Math.sin(t*127.1+i*311.7)*43758.5453;return n-Math.floor(n)};return t=>{let n=Math.floor(t),s=t-n,r=s*s*(3-2*s);return e(n)*(1-r)+e(n+1)*r}}var Vc=class{constructor(e,t){this.avatar=e,this.eyes=t,this.t=0,this.nextBlink=1.2,this.blinkStart=-1,this.doubleBlink=!1,this.gaze={yaw:0,pitch:0},this.from={yaw:0,pitch:0},this.to={yaw:0,pitch:0},this.saccadeStart=-1,this.saccadeDur=0,this.nextFixation=.8,this.nextMicro=.4,this.lookAwayUntil=0,this.noise=Array.from({length:8},(n,s)=>L_(s+1)),this.breath=0,this.lastWrite=-1,this.target=new F,this.values={}}set(e,t){return this.pinned&&e in this.pinned&&(t=this.pinned[e]),Math.abs((this.values[e]??-1)-t)<.002?!1:(this.values[e]=t,this.avatar.setExpression(e,t),!0)}saccade(e,t){let n=Math.hypot(e-this.gaze.yaw,t-this.gaze.pitch);this.from={...this.gaze},this.to={yaw:e,pitch:t},this.saccadeStart=this.t,this.saccadeDur=.021+.0022*n,n>6&&Math.random()<.55&&this.blinkStart<0&&(this.nextBlink=this.t)}tick(e,t,n){this.t+=e;let s=this.t,r=!1;this.hold&&(this.nextBlink=s+1,this.nextFixation=this.nextMicro=s+1,this.gaze={yaw:0,pitch:0},this.saccadeStart=-1),this.blinkStart<0&&s>=this.nextBlink&&(this.blinkStart=s);let o=0;if(this.blinkStart>=0){let m=s-this.blinkStart;o=m<.09?zr(m,0,.09):m<.12?1:1-zr(m,.12,.29),m>.29&&(this.blinkStart=-1,!this.doubleBlink&&Math.random()<.12?(this.doubleBlink=!0,this.nextBlink=s+.12):(this.doubleBlink=!1,this.nextBlink=s+zc(I_(3.6,.55),1.4,10)))}if(s>=this.nextFixation){if(s>this.lookAwayUntil&&Math.random()<.09){let m=Math.random()*Math.PI*2,p=4+6*Math.random();this.saccade(p*Math.cos(m),.6*p*Math.sin(m)-1.5),this.lookAwayUntil=s+.8+1.4*Math.random(),this.nextFixation=this.lookAwayUntil}else{let m=Math.random(),[p,b]=m<.38?[-1.8,0]:m<.76?[1.8,0]:[0,-4.2];this.saccade(p+.4*(Math.random()-.5),b+.4*(Math.random()-.5)),this.nextFixation=s+.6+2*Math.random()}this.nextMicro=s+.3+.6*Math.random()}else if(s>=this.nextMicro&&this.saccadeStart<0){let m=Math.random()*Math.PI*2,p=.1+.3*Math.random();this.saccade(this.to.yaw+p*Math.cos(m),this.to.pitch+p*Math.sin(m)),this.nextMicro=s+.5+.8*Math.random()}if(this.saccadeStart>=0){let m=zc((s-this.saccadeStart)/this.saccadeDur,0,1),p=m*m*(3-2*m);this.gaze.yaw=this.from.yaw+(this.to.yaw-this.from.yaw)*p,this.gaze.pitch=this.from.pitch+(this.to.pitch-this.from.pitch)*p,m>=1&&(this.saccadeStart=-1)}let a=.12,c=this.gaze.yaw+a*(this.noise[0](s*.7)-.5),l=zr(Math.max(o,this.pinned?.["eye-left-closure"]??0),.3,1),h=this.gaze.pitch+a*(this.noise[1](s*.7)-.5)+16*l;if(this.eyes?.eyes.length){t.getWorldPosition(this.target);let m=this.eyes.eyes.map(({mesh:T})=>{let w=T.worldToLocal(this.target.clone());return[Math.atan2(w.x,w.z),Math.atan2(w.y,Math.hypot(w.x,w.z))]}),p=(T,w)=>zc(T,-Wi(w),Wi(w)),[b,M]=this.eyes.eyes[0].side>0?m:[m[1],m[0]],x=[b[0],b[1],M[0],M[1]].map(T=>T.toFixed(4)).join()+c.toFixed(3)+h.toFixed(3);x!==this.gazeKey&&(this.gazeKey=x,this.eyes.setGaze(p(b[0]+Wi(c),28),p(b[1]+Wi(h),18+14*l),p(M[0]+Wi(c),28),p(M[1]+Wi(h),18+14*l)),r=!0),this.pitch=(b[1]+M[1])/2+Wi(h)}let f=zc(-((this.pitch??0)-Wi(16*l))/Wi(28),0,.45),u=Math.max(o,f,this.pinned?.["eye-left-closure"]??0);this.eyes?.eyes.length&&Math.abs((this.lastClosure??-1)-u)>.002&&(this.lastClosure=u,this.eyes.setClosure(zr(u,.4,1)),r=!0),r=this.set("eye-left-closure",u)|r,r=this.set("eye-right-closure",u)|r;let d=14/60+.01*(this.noise[2](s*.05)-.5);this.breathPhase=((this.breathPhase??0)+e*d)%1;let g=this.breathPhase,y=g<.4?zr(g,0,.4):1-zr(g,.4,1);if(this.breath=.45*y,n){let m=this.noise;r=this.set("mouth-corner-puller",.1+.05*m[3](s*.11))|r,r=this.set("eyebrows-left-inner-up",.05*m[4](s*.09))|r,r=this.set("eyebrows-right-inner-up",.045*m[4](s*.09+.3))|r,r=this.set("mouth-open",.018*m[6](s*.13))|r,!this.press&&Math.random()<e/25&&(this.press=s);let p=this.press?s-this.press:1;p>=.6&&(this.press=0),r=this.set("mouth-compression",this.press?.22*Math.sin(Math.PI*p/.6):0)|r}return{changed:!!r,breath:this.breath}}reset(){for(let e of Object.keys(this.values))this.avatar.setExpression(e,0);this.values={}}};var vt=i=>document.getElementById(i),Wr=[["Everyday","female_casualsuit01"],["Layers","female_casualsuit02"],["Evening","female_elegantsuit01"],["Sport","female_sportsuit01"]],D_=[["Lace ruffle dress","toigo_bodice_dress_with_lace_ruffle_skirt"],["Full-skirt camisole","toigo_camisole_dress_with_full_skirt"],["Cutout dress","toigo_cut_out_dress"],["Tiered dress","toigo_dress_with_tiered_skirt"],["Fluted halter gown","toigo_halter_dress_with_fluted_skirt"],["Keyhole dress","toigo_keyhole_neck_dress"]];Wr.push(...Object.entries(ju).map(([i,e])=>[e.name,i]),...D_);Wr.push(...Object.entries($u).map(([i,e])=>[e.name,i,e.group]));var k_=Object.fromEntries(jo.map(i=>[i.id,i.label])),ui,qc=0,Xc=!1,Vr,Si,Nm=[["Porcelain","caucasian","#ffffff","#eec6af"],["Peach","caucasian","#f2d5bf","#dbaa8c"],["Golden","asian","#ffffff","#d0a078"],["Bronze","asian","#d8b090","#ad7952"],["Umber","african","#ffffff","#895e48"],["Espresso","african","#b79785","#614338"],["Freckles","freckles","#ffffff","#e8b69e"],["Honey","honey","#ffffff","#ce976e"],["Warm umber","umberwarm","#ffffff","#a77562"],["Soft ivory","honey","#ffffff","#f5cebb"]],Dm={Lean:[.25,.36],Balanced:[.48,.5],Athletic:[.88,.46],Full:[.42,.82]},Bm={outfit:0,tone:7,muscle:.48,weight:.5,waist:.5,shoulders:.5,height:.5,...Dr},Hs=Object.fromEntries(Object.entries(On).map(([i,{name:e,sex:t,...n}])=>[i,{...Bm,hairColor:tf.Brown,...n}])),jn="female",zn="wardrobe",Xi,af,Ai;function Om(){en().walk==="sit"?Ai.sit(Oe):Ai.stand(Oe),Et?.session&&(Et.session.cloth.seat=Ai.seat)}function zm(i,e=!0){e&&(af?.(),af=Dp(et,i.styling));let t=Du[i.styling?.lipstick];Oe.lipColor.value.set(t??16777215),Oe.lipOpacity.value=t?.85:0,ht.shadowMap.needsUpdate=!0,Ot=!0}function Vm(){Xi&&(Xi.removeFromParent(),Xi.geometry.dispose(),Xi.material.map?.dispose(),Xi.material.dispose(),Xi=null)}try{let i=JSON.parse(localStorage.getItem("forma-v1"));if(i){Object.hasOwn(On,i.model)&&(jn=i.model);for(let e of Object.keys(On)){let t=i.profiles?.[e];t&&(Object.assign(Hs[e],wm(e,t,i.version??0)),(i.version??1)<3&&Number.isFinite(t.sculpt?.chest)&&(Hs[e].breastSize=ge.clamp(t.sculpt.chest,-1,1),Hs[e].sculpt={...t.sculpt,chest:.22*Hs[e].breastSize}))}}}catch{}for(let[i,e]of Object.entries(Hs))e.hair=Tm(e.hair,On[i].hair),bp(e),(!Number.isInteger(e.outfit)||!Wr[e.outfit])&&(e.outfit=On[i].outfit??Bm.outfit);var en=()=>Hs[jn],Oe,Gc,Et,et,$t,_t,ht,xn,Ti=!1,ia=!1,ws=!1,qr=!0,Ot=!0,qi,Yi=!1,lf="rest",cf=25,km=0,uf=0,Gr,Um=0;function Ws(i=!1){if(!Oe)return;let e=Yi&&!document.hidden&&Oe.ready&&!Ti;Oe.breath.value=0,Oe.simulation.value=e?1:0;for(let t of["eye-left-closure","eye-right-closure"])et.setExpression(t,0);Yc(en().expression),Ot=!0,!(!qi&&!Yi)&&(qi||(qi=new Worker("physiology-worker.js"),qi.onmessage=({data:t})=>{if(t.generation!==km||!Oe.simulation.value)return;(t.closure||Gr?.closure)&&(et.setExpression("eye-left-closure",t.closure),et.setExpression("eye-right-closure",t.closure)),Gr=t,Oe.breath.value=t.inspiredLitres*uf;let n=vt("physiology-output");n&&performance.now()-Um>=250&&(n.textContent=Gm(),Um=performance.now()),Ot=!0},qi.onerror=()=>{qi.terminate(),qi=null,Yi=!1,Gr=null,Ws(),Hr(),vt("status").textContent="Physiology worker unavailable. Fitting room controls are available."}),i&&(Gr=null),qi.postMessage({generation:++km,running:e,reset:i,workload:lf,roomC:cf,time:performance.timeOrigin+performance.now()}))}function Yc(i,e=0){let t=i==="laugh",n=.5+.5*Math.sin(e*15+Math.sin(e*3)),s=Oe?.reaction,r=0,o=0,a=0,c=0,l=0,h=0,f=0;if(s){let g=rm(s,(performance.now()-s.start)/1e3);g?{squint:r,jaw:o,tension:a,brow:c,frown:l,smile:h,side:f}=g:Oe.reaction=null}let u=Oe.grab;if(u?.anchor&&u.mode==="pinch"){let g=Math.min(1,(performance.now()-u.started)/650);r=Math.max(r,g*.48),a=Math.max(a,g*.55),c=Math.max(c,g*.29),l=Math.max(l,g*.21),f=Math.sign(u.anchor.x)}Oe.faceSquint=r;let d=1-Math.max(r,a,c,l);et.setExpression("eyebrows-left-down",c*(f<0?.59:1)),et.setExpression("eyebrows-right-down",c*(f>0?.59:1)),et.setExpression("mouth-depression",l),et.setExpression("mouth-corner-puller",Math.max(h,d*(t?.75+.2*n:i==="smile"?1:0))),et.setExpression("mouth-pursing",Math.max(a,i==="purse"?d:0)),et.setExpression("mouth-open",Math.max(o,t?d*(.18+.47*n):0));for(let[g,y]of[["eye-left-slit",1],["eye-right-slit",-1]])et.setExpression(g,Math.max(r*(f===-y?.72:1),t?d*(.24+.18*n):0))}function Gm(){if(!Gr)return"";let i=Gr;return Math.round(i.heartRate)+" beats/min, "+i.frequency.toFixed(1)+" breaths/min, "+i.ventilation.toFixed(1)+" L/min, "+i.energyKcal.toFixed(2)+" kcal used, "+Math.round(i.heatWatts)+" W heat production. "+i.coreC.toFixed(2)+" C core, "+i.skinC.toFixed(1)+" C skin, "+Math.round(i.sweatGramsPerHour)+" g/h sweat."}function U_(i){let e=document.createElement("details"),t=document.createElement("summary");t.textContent="Breathing and exercise",e.append(t);let n=document.createElement("label"),s=document.createElement("input");s.type="checkbox",s.checked=Yi,n.append(s," Simulate reference adult");let r=document.createElement("select");r.setAttribute("aria-label","Reference workload");for(let[c,l]of Object.entries({rest:"Rest",moderate:"40% peak oxygen uptake",vigorous:"60% peak oxygen uptake",high:"80% peak oxygen uptake"}))r.add(new Option(l,c));r.value=lf,r.disabled=!Yi;let o=document.createElement("p");o.id="physiology-output",o.textContent=Yi?Gm():"",s.onchange=()=>{Yi=s.checked,r.disabled=!Yi,o.textContent="",Ws(!0)},r.onchange=()=>{lf=r.value,Ws()};let a=document.createElement("select");a.setAttribute("aria-label","Room temperature");for(let c of[15,25,35])a.add(new Option(c+" C room",String(c)));a.value=String(cf),a.onchange=()=>{cf=Number(a.value),Yi&&Ws()},e.append(n,r,a,o),i.append(e)}function Hc(i,e,t,n){let s=document.createElement("button");return s.className=t,s.textContent=i,s.setAttribute("aria-pressed",String(e)),s.onclick=n,s}function yn(i,e=!0){let t=en().styling;Object.assign(en(),i),localStorage.setItem("forma-v1",JSON.stringify({version:5,model:jn,profiles:Hs})),e&&Hr();let n=Object.keys(i);if(n.length===1&&["expression","walk","voice"].includes(n[0])){if(n[0]==="voice"&&Oe?.voice.select(en().voice),n[0]==="walk"&&Oe?.ready&&!Ti){let s=Oe.named.Hips,r=s.position.y;Et.release(),Om();let o=(s.position.y-r)*(ws?1:.47);_t.target.y+=o,$t.position.y+=o,_t.update()}et&&(Yc(en().expression),Ot=!0,ht.shadowMap.needsUpdate=!0);return}if(n.length===1&&n[0]==="styling"&&!Ti&&!qr){let s=Object.keys(bc).some(r=>r!=="lipstick"&&t?.[r]!==i.styling[r]);zm(en(),s);return}if(!Ti&&!qr&&n.length&&n.every(s=>s==="hair"||s==="hairColor")){let s=++qc;ui?.dispose(),ui=null,ht.shadowMap.needsUpdate=!0,Ot=!0;let{hair:r,hairColor:o}=en();requestAnimationFrame(()=>{if(!(s!==qc||Xc)){try{ui=Lm(et,na[r],o)}catch(a){Zc(a)}ht.shadowMap.needsUpdate=!0,Ot=!0}});return}Hm(n.length===1&&["bustShape","cupLabel","nippleType"].includes(n[0]))}var Fm=new Map,Wc="";function Hr(){vt("model").value=jn,document.querySelectorAll("[data-tab]").forEach(h=>h.setAttribute("aria-pressed",h.dataset.tab===zn));let i=vt("options"),e=en();i.dataset.view&&Fm.set(i.dataset.view,{top:i.scrollTop,left:i.scrollLeft,expanded:[...i.querySelectorAll("details[open] summary")].map(h=>h.textContent)}),i.dataset.view=jn+"/"+zn,i.replaceChildren(),vt("look").textContent=Wr[e.outfit][0];let t=zn==="fabric";i.hidden=t,vt("fabric").hidden=!t,vt("rest").hidden=!1,vt("mode-label").textContent=t?"FABRIC LAB":"FITTING ROOM";let n=vt("interaction-mode");n.hidden=t;let s=vt("fabric-tool").value,r=t?s==="slap"?"slap":"pose":n.value;Oe&&(Oe.mode=r);let o={pose:"Drag the model to pose",orbit:"Drag up, down or sideways to orbit",wrist:"Drag a hand up or sideways to bend the wrist",slap:"Tap or swipe the skin to slap",press:"Hold the skin to press, then release",pinch:"Hold skin to pinch, drag to pull the fold, then release"},a={pull:"Drag the fabric to pull",inspect:"Tap the model or fabric for a close-up",slap:"Tap or swipe exposed skin"};if(vt("gesture").innerHTML=(t?a[s]??o[r]:o[r])+(r==="orbit"?"":"<br>Drag the background to orbit"),t)return;let c=document.createElement("div");if(i.append(c),c.className=zn==="wardrobe"?"cards":"row",zn==="wardrobe"){let u=function(){c.replaceChildren(),Wr.forEach(([y,m,p="original"],b)=>{if(Wc&&Wc!==p)return;let M=Hc(y,e.outfit===b,"card",()=>{yn({outfit:b}),i.querySelector('[aria-pressed="true"].card')?.focus({preventScroll:!0})}),x=new Image;x.alt="",x.loading="lazy",x.src="human/previews/clothes-"+m+".webp",M.prepend(x),c.append(M)})},h=document.createElement("div"),f=document.createElement("select");h.className="wardrobe-controls",f.setAttribute("aria-label","Outfit category"),f.add(new Option("All outfits",""));for(let[y,m]of Object.entries(pm))f.add(new Option(m,y));f.value=Wc,f.onchange=()=>{Wc=f.value,u(),i.scrollTop=0};let d=document.createElement("label"),g=document.createElement("input");g.type="checkbox",g.checked=e.shoes!==!1,g.onchange=()=>yn({shoes:g.checked},!1),d.append(g," Wear shoes"),d.className="footwear",h.append(f,d),i.prepend(h),u()}else if(zn==="motion"){for(let[y,m,p]of[["expression","Facial expression",[["neutral","Neutral"],["smile","Smile"],["laugh","Laugh"],["purse","Purse lips"]]],["voice","Voice",Object.entries(Eu).map(([b,M])=>[b,M.name])],["walk","Movement",[["stand","Stand"],["walk","Walk in place"],["sit","Sit on chair"]]]]){let b=document.createElement("label"),M=document.createElement("select");b.append(m,M),c.append(b),c.className="styling-options";for(let[x,T]of p)M.add(new Option(T,x));M.value=e[y]??(y==="voice"?ef[jn]:p[0][0]),M.onchange=()=>yn({[y]:M.value},!1)}let h=document.createElement("label"),f=document.createElement("input");f.type="checkbox",f.checked=Oe?.voiceEnabled!==!1,f.onchange=()=>{Oe.voiceEnabled=f.checked,f.checked||Oe.voice?.pause()},h.append("Touch voice",f),c.append(h);let u=document.createElement("details"),d=document.createElement("summary"),g=document.createElement("p");d.textContent="Voice credits",g.style.whiteSpace="pre-wrap",g.style.overflowWrap="anywhere",u.append(d,g),u.ontoggle=async()=>{if(!(!u.open||g.textContent))try{let y=await fetch("licenses/RecordedVoices.txt");if(!y.ok)throw new Error("Voice credits unavailable");g.textContent=await y.text()}catch{g.textContent="Voice credits are unavailable."}},i.append(u)}else if(zn==="styling"){c.className="styling-options";for(let[h,[f,...u]]of Object.entries(bc)){let d=document.createElement("label"),g=document.createElement("select");d.append(f,g),c.append(d),g.add(new Option("None",""));for(let y of u)g.add(new Option(y,y));g.value=e.styling?.[h]??"",g.onchange=()=>yn({styling:{...e.styling,[h]:g.value}},!1)}}else if(zn==="hair"){let h=document.createElement("select");h.setAttribute("aria-label","Hairstyle");let f=document.createElement("optgroup");f.label="Korean hairstyles";for(let y of Object.keys(na))(Object.hasOwn(Bc,y)?f:h).append(new Option(y,y));h.append(f),h.value=e.hair,h.onchange=()=>yn({hair:h.value}),c.append(h);let u=document.createElement("div");u.className="row";for(let[y,m]of Object.entries(tf)){let p=Hc(y,e.hairColor===m,"tone",()=>yn({hairColor:m}));p.style.setProperty("--swatch",m),p.prepend(document.createElement("i")),u.append(p)}let d=document.createElement("label"),g=document.createElement("input");g.type="color",g.value=e.hairColor,g.onchange=()=>yn({hairColor:g.value}),d.append("Hair color ",g),i.append(u,d)}else if(zn==="skin")Nm.forEach(([h,,,f],u)=>{let d=Hc(h,e.tone===u,"tone",()=>yn({tone:u}));d.style.setProperty("--swatch",f),d.prepend(document.createElement("i")),c.append(d)});else{for(let[f,[u,d]]of Object.entries(Dm))c.append(Hc(f,e.muscle===u&&e.weight===d,"pill",()=>yn({muscle:u,weight:d})));wp(i,e,yn);for(let[f,u]of Object.entries({muscle:"Muscle",weight:"Body mass",waist:"Waist",shoulders:"Shoulders",height:"Height"})){let d=document.createElement("label");d.className="slider",d.append(u);let g=document.createElement("input");g.type="range",g.min=0,g.max=100,g.value=Math.round(e[f]*100);let y=document.createElement("output");y.textContent=g.value,g.oninput=()=>{y.textContent=g.value,yn({[f]:g.value/100},!1),(f==="muscle"||f==="weight")&&c.querySelectorAll("button").forEach(m=>{let[p,b]=Dm[m.textContent];m.setAttribute("aria-pressed",e.muscle===p&&e.weight===b)})},d.append(g,y),i.append(d)}U_(i);let h=sf(jn,e);for(let[f,u]of Object.entries(nf)){let d=document.createElement("details"),g=document.createElement("summary");g.textContent=f,d.append(g);for(let y of u){let m=document.createElement("label"),p=document.createElement("input"),b=document.createElement("output");m.className="slider",p.type="range",p.min=-100,p.max=100,p.value=Math.round(h[y]*100),b.value=p.value,p.oninput=()=>{b.value=p.value,yn({sculpt:{...e.sculpt,[y]:Number(p.value)/100}},!1)},m.append(k_[y],p,b),d.append(m)}if(f==="Legs and feet"){let y=document.createElement("label"),m=document.createElement("input");m.type="checkbox",m.checked=e.shoes!==!1,m.onchange=()=>yn({shoes:m.checked},!1),y.append(m," Wear shoes"),d.append(y)}i.append(d)}}let l=Fm.get(i.dataset.view);for(let h of i.querySelectorAll("details"))h.open=l?.expanded.includes(h.querySelector("summary").textContent)??!1;i.scrollTop=l?.top??0,i.scrollLeft=l?.left??0}function hf(){if(!et||qr)return;let{height:i,headY:e}=et.metrics(),n=(ws?i*.32:i*1.23)/(2*Math.tan(ge.degToRad($t.fov/2)))/Math.min(1,$t.aspect*1.7);_t.target.set(0,ws?e-.09:(i+(Ai?.standing?Oe.named.Hips.position.y-Ai.standing.hipY:0))*.47,0),$t.position.copy(_t.target).add(new F(.12,.045,1).normalize().multiplyScalar(n)),_t.update(),Ot=!0}async function Hm(i=!1){if(qc++,ia=!0,!(!et||Ti)){Ti=!0;try{for(;ia;){ia=!1;let e={...en()},t=jn,n=On[t].sex,[,s,r]=Nm[e.tone];Oe.ready&&(Ai.stand(Oe),Oe.capturePose()),Oe.suspend(),Ws(t!==Gc),Et.detach(),Vm();let o=Wr[e.outfit][1],a=ju[o],c=$u[o],l=na[e.hair];if(Xc)return;if(ia)continue;i||(ui?.dispose(),ui=null),i=!1;let h=_p(e),f=t==="yuna"&&e.tone===ea;if(await et.setConfig({gender:0,softIvory:e.tone===ea&&!f,faceProfile:t==="yuna"?"yuna":null,hair:null,longBob:!1,hairColor:e.hairColor,skin:f?"yuna_female":"young_"+s+"_"+n,skinTint:f?"#ffffff":r,skinDetail:f?"textures/yuna-detail":null,clothes:[...a||c?[]:[o],...e.shoes===!1?[]:["shoes01"]],muscle:e.muscle,weight:e.weight,height:e.height,detail:{...sf(t,e),...h,waist:e.waist*2-1,shoulders:e.shoulders*2-1}}),Xc)return;if(ia)continue;(a||c)&&(Xi=c?_m(et,c):fm(et,a),et.group.add(Xi));let u=et.bodySurface.mesh,d=new Oi(u.geometry.attributes.position.array,et.bodySurface.indices,.008),g=new Float32Array(3);for(let y of et.group.children.filter(m=>m.name.startsWith("clothes-")&&m.name!=="clothes-shoes01")){let m=y.geometry.attributes.position;xp(et,y,h.bustExpansion);let p=et.relaxBustFabric(y),b=et.fitClothProfile(y),M=et.metrics().height,x=h.bustExpansion;for(let T=0;T<m.count;T++){let w=m.getX(T),C=m.getY(T),v=m.getZ(T),S=a||c?0:.065*x*Math.max(0,1-((Math.abs(w)/M-.09)/.05)**2-((C/M-.7)/.07)**2)*ge.smoothstep(v,0,.07),_=y.geometry.userData.topPanel?.[T]&&x>0?.008*ge.smoothstep(v,.055,.135)*Math.max(0,1-((Math.abs(w)/M-.057)/.055)**2-((C/M-.7)/.066)**2):0,E=y.geometry.userData.topPanel?.[T]?.012*(1-ge.smoothstep(C/M,.542,.583)):0;C-=E*1.2;let A=.014+E+S+_+(a?.008:.014)*(p?.[T]??0)+(b?.[T]??0);for(let P=0;P<12;P++){let I=d.sample(w,C,v,g),L=Math.hypot(...g);if(I>=A||L<.01)break;let D=Math.min(.025,(A-I)/L)/L;w+=g[0]*D,C+=g[1]*D,v+=g[2]*D}m.setXYZ(T,w,C,v)}a&&y===Xi&&dm(y,d),m.needsUpdate=!0,et.updateGarmentNormals(y)}ui??=of(et,l,e.hairColor),t==="yuna"?(Vr??=new Oc(et),Vr.fit(),Si??=new Vc(et,Vr)):(Vr?.dispose(),Si?.reset(),Si=null),zm(e),uf=Mm(et),Oe.refit(Gc===t),Oe.voice.select(e.voice??ef[t]),Om(),(qr||ws&&Gc!==t)&&(qr=!1,hf()),Gc=t,ht.shadowMap.needsUpdate=!0,Ot=!0,vt("status").textContent="",await new Promise(requestAnimationFrame)}Et.attach(jn+"/"+en().outfit,zn==="fabric"),Et.session&&(Et.session.cloth.seat=Ai.seat)}catch(e){Zc(e)}finally{Ti=!1,Ws()}}}function Zc(i){console.error(i),vt("status").textContent=/webgl|graphics context/i.test(String(i))?"The studio needs WebGL 2. Check graphics acceleration or update your browser or Android WebView. ":"The 3D view could not load. ";let e=document.createElement("button");e.textContent="Retry",e.onclick=()=>location.reload(),vt("status").append(e)}async function F_(){let i=vt("model");i.replaceChildren(...Object.entries(On).map(([_,E])=>new Option(E.name,_)));let e=new URLSearchParams(location.search).get("model");Object.hasOwn(On,e)&&(jn=e),i.onchange=_=>{history.replaceState(null,"",location.pathname),jn=_.target.value,yn({})},Hr();let t=document.querySelector(".drawer");function n(_){t.classList.toggle("folded",_),vt("collapse").textContent=_?"+":"\u2212",vt("collapse").setAttribute("aria-expanded",String(!_)),vt("collapse").setAttribute("aria-label",(_?"Expand":"Collapse")+" customization panel")}vt("collapse").onclick=()=>n(!t.classList.contains("folded")),document.querySelectorAll("[data-tab]").forEach(_=>_.onclick=()=>{n(!1),zn!==_.dataset.tab&&(zn=_.dataset.tab,Hr(),Et&&(Oe.release(),Et.release(),Ti||Et.attach(jn+"/"+en().outfit,zn==="fabric"),Et.session&&(Et.session.cloth.seat=Ai.seat),Ot=!0))});let s=vt("mount");ht=new uc({antialias:!0,alpha:!0,powerPreference:"high-performance"}),ht.toneMapping=Ro,ht.toneMappingExposure=.82,s.append(ht.domElement),ht.domElement.style.width="100%",ht.domElement.style.height="100%",ht.domElement.tabIndex=0,ht.domElement.setAttribute("aria-label","Interactive model viewport"),ht.domElement.addEventListener("webglcontextlost",_=>{_.preventDefault(),ht.setAnimationLoop(null),Zc(new Error("Graphics context lost"))}),ht.shadowMap.enabled=!0,ht.shadowMap.autoUpdate=!1,ht.shadowMap.type=Fs,xn=new ks,$t=new nn(29,1,.035,40);let r=new Ir(ht),o;try{let _=await new Mc().loadAsync("human/studio_small_08_1k.hdr");try{o=r.fromEquirectangular(_)}finally{_.dispose()}xn.environmentIntensity=.56}catch(_){console.warn("Using procedural room lighting",_);let E=new Sc;o=r.fromScene(E,.04),E.dispose(),xn.environmentIntensity=.32}finally{r.dispose()}xn.environment=o.texture;for(let[_,E,A]of[[16771795,2.15,[3.6,3.1,2.4]],[14543615,1.45,[-2,3,-2]]]){let P=new Eo(_,E);P.position.set(...A),xn.add(P),E>2&&(P.castShadow=!0,P.target.position.y=.85,xn.add(P.target),Object.assign(P.shadow.camera,{left:-1.25,right:1.25,top:1.25,bottom:-1.25,near:.1,far:8}),P.shadow.camera.updateProjectionMatrix(),P.shadow.mapSize.set(1536,1536),P.shadow.normalBias=.0016)}xn.add(new So(16775403,10919052,.36));let a=new ft(new mo(.68,.7,.035,96),new qt({color:12894125,roughness:.88}));a.position.y=-.0175,a.receiveShadow=!0,xn.add(a),_t=new wc($t,ht.domElement),_t.minDistance=.14,_t.maxDistance=8,_t.maxPolarAngle=Math.PI*.91,_t.minPolarAngle=Math.PI*.065,_t.autoRotateSpeed=1.3,_t.addEventListener("change",()=>Ot=!0),vt("spin").onclick=()=>{_t.autoRotate=!_t.autoRotate,vt("spin").setAttribute("aria-pressed",_t.autoRotate)};for(let[_,E]of[["tilt-up",-.29],["tilt-down",.29]])vt(_).onclick=()=>{let A=$t.position.clone().sub(_t.target),P=new yi().setFromVector3(A);P.phi=ge.clamp(P.phi+E,_t.minPolarAngle,_t.maxPolarAngle),$t.position.setFromSpherical(P).add(_t.target),_t.update()};vt("rest").onclick=()=>{Oe?.ready&&(en().walk!=="stand"&&yn({walk:"stand"}),Oe.reset(),Yc(en().expression),ht.shadowMap.needsUpdate=!0,Ot=!0)},vt("focus").onclick=()=>{ws=!ws,vt("focus").textContent=ws?"\u2299 Full body":"\u2299 Close-up",hf()},vt("reset").onclick=()=>{ws=!1,_t.autoRotate=!1,vt("spin").setAttribute("aria-pressed","false"),vt("focus").textContent="\u2299 Close-up",hf()};let c=0,l=0,h=0,f=null,u=!1,d=vt("render-quality"),g=ht.getContext(),y=Math.min(g.getParameter(g.MAX_RENDERBUFFER_SIZE),...g.getParameter(g.MAX_VIEWPORT_DIMS)),m={qhd:[2560,1440],uhd:[3840,2160]};function p(){let _=s.clientWidth,E=s.clientHeight;if(!_||!E)return;let A=Math.min(devicePixelRatio,1.8),P=m[d.value],I=P?Math.min(P[0]/Math.max(_,E),P[1]/Math.min(_,E),y/Math.max(_,E)):A;f=null,h=0,u=!1,ht.setDrawingBufferSize(_,E,I),$t.aspect=_/E,$t.updateProjectionMatrix(),Ot=!0}let b=new ResizeObserver(p);b.observe(s),d.onchange=p;let M=new F,x=performance.now()+4e3,T=0,w=0,C=0,v=matchMedia("(prefers-reduced-motion: reduce)");ht.setAnimationLoop(_=>{let E=(_-l)/1e3,A=Math.min(.05,E);l=_;let P=_t.autoRotate&&!!ui,I=Et?.active&&Et.session&&!Et.session.paused||Oe?.simulation.value,L=Oe?.ready&&!Ti&&!document.hidden;if(Si&&L&&!v.matches&&!Oe.simulation.value){if(w+=E,w>=1/30){let Pe=Oe.reaction,Ce=Oe.grab?.mode==="pinch"||Oe.faceSquint>0,Ke=(en().expression??"neutral")==="neutral"&&!Pe&&!Ce,{changed:Qe,breath:ut}=Si.tick(Math.min(w,.1),$t,Ke);w=0,Oe.breath.value=ut*uf,++C%6===0&&(ht.shadowMap.needsUpdate=!0),Ot=!0}}else if(L&&!Oe.simulation.value){let Pe=(_-x)/1e3,Ce=v.matches||Pe<0||Pe>.21?0:Pe<.075?ge.smoothstep(Pe,0,.075):1-ge.smoothstep(Pe,.075,.21);Pe>.21&&(x=_+2900+Math.random()*3600),Ce!==T&&(T=Ce,et.setExpression("eye-left-closure",T),et.setExpression("eye-right-closure",T),Ot=!0)}else T=0;let U=L&&en().walk==="walk"&&!Oe.grab&&!Et?.session?.cloth.handles.size,z=L&&Oe.seat&&!Oe.grab&&!Et?.session?.cloth.handles.size,G=L&&en().expression==="laugh",W=I||P||U||z||G;if(W&&f===null&&(f=ht.getPixelRatio()),!W&&f!==null&&(ht.setPixelRatio(f),f=null,u=!1,h=0,Ot=!0),W&&!document.hidden&&(h=E>.036?h+1:Math.max(0,h-2),h>=16)){let Pe=ht.getPixelRatio(),Ce=Math.min(1,f);P&&(u=!0),Pe>Ce&&ht.setPixelRatio(Math.max(Ce,Pe-.25)),h=0,Ot=!0}_t.update(A),a.visible=$t.position.y>=a.position.y;let Z=Oe?.tick(A,E);ui?.setClose(!u&&$t.position.distanceTo(_t.target)<1.65);let oe=Et?.tick(A,_,Oe),pe=Oe?.grab?.mode==="pinch"&&!!Oe.grab.anchor,Ae=L&&(!!Oe.reaction||pe||Oe.faceSquint>0);(G||Ae)&&Yc(en().expression,_*.001),U&&(c+=A*5.3,Oe.previewWalk(c));let Te=z&&Oe.previewSeat(_*.001);Et?.session?.previewWalk(U||Te);let j=Et?.settings.wind??0,he=ge.degToRad(Et?.settings.direction??0),me=j>1?1+.14*Math.sin(_*.0023)+.07*Math.sin(_*.0041):1;M.set(Math.cos(he),0,Math.sin(he)).multiplyScalar(j*me);let Ue=L&&ui?.tick(A,M);(U||Te||G||Ae||Z||Ue||oe||Oe?.simulation.value)&&(ht.shadowMap.needsUpdate=!0,Ot=!0),Ot&&!Ti&&!qr&&(ht.render(xn,$t),Ot=!1),U&&Oe.endWalkPreview(),Te&&Oe.endSeatPreview()});let S=await sm("human");et=new Rc(S),xn.add(et.group),Oe=new Dc(et,$t,ht.domElement,_t,()=>{_t.autoRotate=!1,vt("spin").setAttribute("aria-pressed","false")}),et.bodySurface.mesh.castShadow=!0,et.bodySurface.mesh.receiveShadow=!0,Et=new Nc(et,xn,$t,_t,ht.domElement,()=>{ht.shadowMap.needsUpdate=!0,Ot=!0},()=>vt("reset").click()),Oe.blockPose=()=>Et.pulling||Et.inspecting,Oe.clothMesh=()=>Et.session?.mesh,Oe.garmentHit=_=>Et.session.garmentHit(_),Ai=new yc(xn),vt("interaction-mode").onchange=()=>{Oe.release(),Hr()},vt("fabric-tool").onchange=()=>{Et.release(),Oe.release(),Hr()},document.addEventListener("visibilitychange",()=>Ws()),new URLSearchParams(location.search).has("capture")&&(window.formaCapture={avatar:et,camera:$t,controls:_t,renderer:ht,scene:xn,interaction:Oe,get hair(){return ui},view(_,E,A,P){let{headY:I}=et.metrics();_t.autoRotate=!1,_t.target.set(0,P??I-.09,0);let L=ge.degToRad(_),D=ge.degToRad(E);$t.position.set(Math.sin(L)*Math.cos(D),Math.sin(D),Math.cos(L)*Math.cos(D)).multiplyScalar(A).add(_t.target),_t.update(),ht.shadowMap.needsUpdate=!0,Ot=!0},expression(_,E){Si&&((Si.pinned??={})[_]=E),et.setExpression(_,E),Ot=!0},get eyes(){return Vr},get life(){return Si},holdLife(_){Si&&(Si.hold=_)},noseY(){let _=et.bodySurface.mesh.geometry.attributes.position,E=et.metrics().height,A=0,P=-1;for(let I=0;I<_.count;I++)Math.abs(_.getX(I))<.004&&_.getY(I)>E-.25&&_.getZ(I)>P&&(P=_.getZ(I),A=_.getY(I));return A},draw(){ht.render(xn,$t),Ot=!1}}),window.addEventListener("pagehide",_=>{if(!_.persisted){Xc=!0,qc++,qi?.terminate(),ht.setAnimationLoop(null),b.disconnect(),Et.dispose(),Ai.dispose(),Oe.dispose(),_t.dispose(),ui?.dispose(),Vr?.dispose(),af?.(),Vm(),et.dispose(),a.geometry.dispose(),a.material.dispose(),o.dispose();for(let E of S.textureCache.values())E.then(A=>A.dispose(),()=>{});xn.traverse(E=>E.shadow?.dispose()),ht.dispose()}}),await Hm()}F_().catch(Zc);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
