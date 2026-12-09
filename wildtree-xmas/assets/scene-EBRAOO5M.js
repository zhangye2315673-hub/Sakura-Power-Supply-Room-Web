import{a as ap,b as op,c as lp,d as ks,e as cp,f as Ia,g as hp,h as gr,k as up,l as La,m as gu,n as dp}from"./chunk-MMYBPS25.js";var ni={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},vi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qp=0,$u=1,Xp=2;var io=1,Yp=2,jr=3,ys=0,$t=1,bt=2,ii=0,_s=1,ju=2,Zu=3,Ku=4,Rn=5;var Vt=100,$p=101,jp=102,Zp=103,so=104,Bn=200,Gt=201,Kp=202,Jp=203,Xs=204,Pi=205,Qp=206,em=207,Ss=208,tm=209,nm=210,im=211,sm=212,rm=213,am=214,_l=0,Sl=1,Ml=2,Dr=3,wl=4,bl=5,El=6,Tl=7,Kl=0,om=1,lm=2,xi=0,Ju=1,Qu=2,ed=3,td=4,nd=5,id=6,sd=7;var rd=300,Ms=301,Ys=302,Jl=303,Ql=304,ro=306,mi=1e3,Yn=1001,Al=1002,je=1003,cm=1004;var ao=1005;var et=1006,ec=1007;var Ii=1008;var _n=1009,ad=1010,od=1011,Zr=1012,tc=1013,yi=1014,Cn=1015,ht=1016,nc=1017,ic=1018,Kr=1020,ld=35902,oo=35899,cd=1021,lo=1022,nn=1023,Ri=1026,ws=1027,Pn=1028,sc=1029,qt=1030,rc=1031;var ac=1033,co=33776,ho=33777,uo=33778,fo=33779,oc=35840,lc=35841,cc=35842,hc=35843,uc=36196,dc=37492,fc=37496,pc=37488,mc=37489,po=37490,gc=37491,vc=37808,xc=37809,yc=37810,_c=37811,Sc=37812,Mc=37813,wc=37814,bc=37815,Ec=37816,Tc=37817,Ac=37818,Rc=37819,Cc=37820,Pc=37821,Ic=36492,Lc=36494,Dc=36495,Fc=36283,Nc=36284,mo=36285,Uc=36286;var Ha=2300,Rl=2301,vl=2302,ku=2303,Hu=2400,zu=2401,Vu=2402;var hm=3200;var Oc=0,um=1,_i="",Xn="srgb",za="srgb-linear",Va="linear",_t="srgb";var xl=7680;var dm=519,fm=512,pm=513,mm=514,Bc=515,gm=516,vm=517,kc=518,xm=519,ym=35044,Si=35048;var $e="300 es",pi=2e3,Fr=2001;function qv(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Xv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _m(){let i=Nr("canvas");return i.style.display="block",i}var fp={},Ur=null;function hd(...i){let e="THREE."+i.shift();Ur?Ur("log",e,...i):console.log(e,...i)}function Sm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function He(...i){i=Sm(i);let e="THREE."+i.shift();if(Ur)Ur("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ve(...i){i=Sm(i);let e="THREE."+i.shift();if(Ur)Ur("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function qs(...i){let e=i.join(" ");e in fp||(fp[e]=!0,He(...i))}function Mm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var wm={[_l]:Sl,[Ml]:El,[wl]:Tl,[Dr]:bl,[Sl]:_l,[El]:Ml,[Tl]:wl,[bl]:Dr},gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pp=1234567,Ba=Math.PI/180,Or=180/Math.PI;function Jr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function ud(i,e){return(i%e+e)%e}function Yv(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function $v(i,e,t){return i!==e?(t-i)/(e-i):0}function ka(i,e,t){return(1-t)*i+t*e}function jv(i,e,t,n){return ka(i,e,1-Math.exp(-t*n))}function Zv(i,e=1){return e-Math.abs(ud(i,e*2)-e)}function Kv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Jv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Qv(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ex(i,e){return i+Math.random()*(e-i)}function tx(i){return i*(.5-Math.random())}function nx(i){i!==void 0&&(pp=i);let e=pp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ix(i){return i*Ba}function sx(i){return i*Or}function rx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ax(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ox(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function lx(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*d,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*d,o*c);break;case"ZXZ":i.set(l*d,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*u,o*c);break;default:He("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ir(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Dn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var at={DEG2RAD:Ba,RAD2DEG:Or,generateUUID:Jr,clamp:it,euclideanModulo:ud,mapLinear:Yv,inverseLerp:$v,lerp:ka,damp:jv,pingpong:Zv,smoothstep:Kv,smootherstep:Jv,randInt:Qv,randFloat:ex,randFloatSpread:tx,seededRandom:nx,degToRad:ix,radToDeg:sx,isPowerOfTwo:rx,ceilPowerOfTwo:ax,floorPowerOfTwo:ox,setQuaternionFromProperEuler:lx,normalize:Dn,denormalize:Ir},ee=class i{static{i.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(d!==v||l!==h||c!==p||u!==g){let f=l*h+c*p+u*g+d*v;f<0&&(h=-h,p=-p,g=-g,v=-v,f=-f);let m=1-o;if(f<.9995){let M=Math.acos(f),b=Math.sin(M);m=Math.sin(m*M)/b,o=Math.sin(o*M)/b,l=l*m+h*o,c=c*m+p*o,u=u*m+g*o,d=d*m+v*o}else{l=l*m+h*o,c=c*m+p*o,u=u*m+g*o,d=d*m+v*o;let M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*d+l*p-c*h,e[t+1]=l*g+u*h+c*d-o*p,e[t+2]=c*g+u*p+o*h-l*d,e[t+3]=u*g-o*d-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"YXZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"ZXY":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"ZYX":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"YZX":this._x=h*u*d+c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d-h*p*g;break;case"XZY":this._x=h*u*d-c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d+h*p*g;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{static{i.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vu.copy(this).projectOnVector(e),this.sub(vu)}reflect(e){return this.sub(vu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vu=new C,mp=new tn,We=class i{static{i.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],p=n[5],g=n[8],v=s[0],f=s[3],m=s[6],M=s[1],b=s[4],y=s[7],_=s[2],w=s[5],A=s[8];return r[0]=a*v+o*M+l*_,r[3]=a*f+o*b+l*w,r[6]=a*m+o*y+l*A,r[1]=c*v+u*M+d*_,r[4]=c*f+u*b+d*w,r[7]=c*m+u*y+d*A,r[2]=h*v+p*M+g*_,r[5]=h*f+p*b+g*w,r[8]=h*m+p*y+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,p=c*r-a*l,g=t*d+n*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(s*c-u*n)*v,e[2]=(o*n-s*a)*v,e[3]=h*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return qs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xu.makeScale(e,t)),this}rotate(e){return qs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xu.makeRotation(-e)),this}translate(e,t){return qs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xu=new We,gp=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vp=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cx(){let i={enabled:!0,workingColorSpace:za,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=Lr(s.r),s.g=Lr(s.g),s.b=Lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?Va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return qs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return qs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[za]:{primaries:e,whitePoint:n,transfer:Va,toXYZ:gp,fromXYZ:vp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xn},outputColorSpaceConfig:{drawingBufferColorSpace:Xn}},[Xn]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:gp,fromXYZ:vp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xn}}}),i}var rt=cx();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vr,Cl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vr===void 0&&(vr=Nr("canvas")),vr.width=e.width,vr.height=e.height;let s=vr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=vr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Nr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gi(t[n]/255)*255):t[n]=Gi(t[n]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hx=0,Br=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=Jr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yu(s[a].image)):r.push(yu(s[a]))}else r=yu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function yu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}var ux=0,_u=new C,vn=class i extends gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=et,a=Ii,o=nn,l=_n,c=i.DEFAULT_ANISOTROPY,u=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=Jr(),this.name="",this.source=new Br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(_u).x}get height(){return this.source.getSize(_u).y}get depth(){return this.source.getSize(_u).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mi:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case Al:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mi:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case Al:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=rd;vn.DEFAULT_ANISOTROPY=1;var Ke=class i{static{i.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],g=l[9],v=l[2],f=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(p+1)/2,_=(m+1)/2,w=(u+h)/4,A=(d+v)/4,x=(g+f)/4;return b>y&&b>_?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=A/n):y>_?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=x/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=A/r,s=x/r),this.set(n,s,r,t),this}let M=Math.sqrt((f-g)*(f-g)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(f-g)/M,this.y=(d-v)/M,this.z=(h-u)/M,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pl=class extends gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:et,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ke(0,0,e,t),this.scissorTest=!1,this.viewport=new Ke(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new vn(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:et,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Br(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oe=class extends Pl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ga=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Il=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ge=class i{static{i.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,u,d,h,p,g,v,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,p,g,v,f)}set(e,t,n,s,r,a,o,l,c,u,d,h,p,g,v,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=p,m[7]=g,m[11]=v,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/xr.setFromMatrixColumn(e,0).length(),r=1/xr.setFromMatrixColumn(e,1).length(),a=1/xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,p=a*d,g=o*u,v=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=h-v*c,t[9]=-o*l,t[2]=v-h*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,p=l*d,g=c*u,v=c*d;t[0]=h+v*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=v+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,p=l*d,g=c*u,v=c*d;t[0]=h-v*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=v-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,p=a*d,g=o*u,v=o*d;t[0]=l*u,t[4]=g*c-p,t[8]=h*c+v,t[1]=l*d,t[5]=v*c+h,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=v-h*d,t[8]=g*d+p,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*d+g,t[10]=h-v*d}else if(e.order==="XZY"){let h=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+v,t[5]=a*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*u,t[10]=v*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dx,e,fx)}lookAt(e,t,n){let s=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),hs.crossVectors(n,Wn),hs.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),hs.crossVectors(n,Wn)),hs.normalize(),$o.crossVectors(Wn,hs),s[0]=hs.x,s[4]=$o.x,s[8]=Wn.x,s[1]=hs.y,s[5]=$o.y,s[9]=Wn.y,s[2]=hs.z,s[6]=$o.z,s[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],p=n[13],g=n[2],v=n[6],f=n[10],m=n[14],M=n[3],b=n[7],y=n[11],_=n[15],w=s[0],A=s[4],x=s[8],T=s[12],P=s[1],R=s[5],D=s[9],N=s[13],L=s[2],O=s[6],F=s[10],U=s[14],z=s[3],G=s[7],X=s[11],Z=s[15];return r[0]=a*w+o*P+l*L+c*z,r[4]=a*A+o*R+l*O+c*G,r[8]=a*x+o*D+l*F+c*X,r[12]=a*T+o*N+l*U+c*Z,r[1]=u*w+d*P+h*L+p*z,r[5]=u*A+d*R+h*O+p*G,r[9]=u*x+d*D+h*F+p*X,r[13]=u*T+d*N+h*U+p*Z,r[2]=g*w+v*P+f*L+m*z,r[6]=g*A+v*R+f*O+m*G,r[10]=g*x+v*D+f*F+m*X,r[14]=g*T+v*N+f*U+m*Z,r[3]=M*w+b*P+y*L+_*z,r[7]=M*A+b*R+y*O+_*G,r[11]=M*x+b*D+y*F+_*X,r[15]=M*T+b*N+y*U+_*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],p=e[14],g=e[3],v=e[7],f=e[11],m=e[15],M=l*p-c*h,b=o*p-c*d,y=o*h-l*d,_=a*p-c*u,w=a*h-l*u,A=a*d-o*u;return t*(v*M-f*b+m*y)-n*(g*M-f*_+m*w)+s*(g*b-v*_+m*A)-r*(g*y-v*w+f*A)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],p=e[11],g=e[12],v=e[13],f=e[14],m=e[15],M=t*o-n*a,b=t*l-s*a,y=t*c-r*a,_=n*l-s*o,w=n*c-r*o,A=s*c-r*l,x=u*v-d*g,T=u*f-h*g,P=u*m-p*g,R=d*f-h*v,D=d*m-p*v,N=h*m-p*f,L=M*N-b*D+y*R+_*P-w*T+A*x;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/L;return e[0]=(o*N-l*D+c*R)*O,e[1]=(s*D-n*N-r*R)*O,e[2]=(v*A-f*w+m*_)*O,e[3]=(h*w-d*A-p*_)*O,e[4]=(l*P-a*N-c*T)*O,e[5]=(t*N-s*P+r*T)*O,e[6]=(f*y-g*A-m*b)*O,e[7]=(u*A-h*y+p*b)*O,e[8]=(a*D-o*P+c*x)*O,e[9]=(n*P-t*D-r*x)*O,e[10]=(g*w-v*y+m*M)*O,e[11]=(d*y-u*w-p*M)*O,e[12]=(o*T-a*R-l*x)*O,e[13]=(t*R-n*T+s*x)*O,e[14]=(v*b-g*_-f*M)*O,e[15]=(u*_-d*b+h*M)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,p=r*u,g=r*d,v=a*u,f=a*d,m=o*d,M=l*c,b=l*u,y=l*d,_=n.x,w=n.y,A=n.z;return s[0]=(1-(v+m))*_,s[1]=(p+y)*_,s[2]=(g-b)*_,s[3]=0,s[4]=(p-y)*w,s[5]=(1-(h+m))*w,s[6]=(f+M)*w,s[7]=0,s[8]=(g+b)*A,s[9]=(f-M)*A,s[10]=(1-(h+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=xr.set(s[0],s[1],s[2]).length(),o=xr.set(s[4],s[5],s[6]).length(),l=xr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ui.copy(this);let c=1/a,u=1/o,d=1/l;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=u,ui.elements[5]*=u,ui.elements[6]*=u,ui.elements[8]*=d,ui.elements[9]*=d,ui.elements[10]*=d,t.setFromRotationMatrix(ui),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=pi,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),p=(n+s)/(n-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===pi)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Fr)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=pi,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),p=-(n+s)/(n-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===pi)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Fr)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xr=new C,ui=new Ge,dx=new C(0,0,0),fx=new C(1,1,1),hs=new C,$o=new C,Wn=new C,xp=new Ge,yp=new tn,Wi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-it(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yp.setFromEuler(this),this.setFromQuaternion(yp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wi.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},px=0,_p=new C,yr=new tn,Bi=new Ge,jo=new C,Da=new C,mx=new C,gx=new tn,Sp=new C(1,0,0),Mp=new C(0,1,0),wp=new C(0,0,1),bp={type:"added"},vx={type:"removed"},_r={type:"childadded",child:null},Su={type:"childremoved",child:null},xn=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=Jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new Wi,n=new tn,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new We}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(Sp,e)}rotateY(e){return this.rotateOnAxis(Mp,e)}rotateZ(e){return this.rotateOnAxis(wp,e)}translateOnAxis(e,t){return _p.copy(e).applyQuaternion(this.quaternion),this.position.add(_p.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sp,e)}translateY(e){return this.translateOnAxis(Mp,e)}translateZ(e){return this.translateOnAxis(wp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?jo.copy(e):jo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Da,jo,this.up):Bi.lookAt(jo,Da,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(Bi),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bp),_r.child=e,this.dispatchEvent(_r),_r.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vx),Su.child=e,this.dispatchEvent(Su),Su.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bp),_r.child=e,this.dispatchEvent(_r),_r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,e,mx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,gx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};xn.DEFAULT_UP=new C(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ws=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},xx={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ws,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ws,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ws,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,n),m=this._getHandJoint(c,v);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ws;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},Zo={h:0,s:0,l:0};function Mu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=ud(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Mu(a,r,e+1/3),this.g=Mu(a,r,e),this.b=Mu(a,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=Xn){function n(r){r!==void 0&&parseFloat(r)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xn){let n=bm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xn){return rt.workingToColorSpace(An.copy(this),e),Math.round(it(An.r*255,0,255))*65536+Math.round(it(An.g*255,0,255))*256+Math.round(it(An.b*255,0,255))}getHexString(e=Xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(An.copy(this),t);let n=An.r,s=An.g,r=An.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=Xn){rt.workingToColorSpace(An.copy(this),e);let t=An.r,n=An.g,s=An.b;return e!==Xn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(us),this.setHSL(us.h+e,us.s+t,us.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(us),e.getHSL(Zo);let n=ka(us.h,Zo.h,t),s=ka(us.s,Zo.s,t),r=ka(us.l,Zo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new qe;qe.NAMES=bm;var Mt=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},di=new C,ki=new C,wu=new C,Hi=new C,Sr=new C,Mr=new C,Ep=new C,bu=new C,Eu=new C,Tu=new C,Au=new Ke,Ru=new Ke,Cu=new Ke,Ai=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),di.subVectors(e,t),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){di.subVectors(s,t),ki.subVectors(n,t),wu.subVectors(e,t);let a=di.dot(di),o=di.dot(ki),l=di.dot(wu),c=ki.dot(ki),u=ki.dot(wu),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,p=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(a,Hi.y),l.addScaledVector(o,Hi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Au.setScalar(0),Ru.setScalar(0),Cu.setScalar(0),Au.fromBufferAttribute(e,t),Ru.fromBufferAttribute(e,n),Cu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Au,r.x),a.addScaledVector(Ru,r.y),a.addScaledVector(Cu,r.z),a}static isFrontFacing(e,t,n,s){return di.subVectors(n,t),ki.subVectors(e,t),di.cross(ki).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),di.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Sr.subVectors(s,n),Mr.subVectors(r,n),bu.subVectors(e,n);let l=Sr.dot(bu),c=Mr.dot(bu);if(l<=0&&c<=0)return t.copy(n);Eu.subVectors(e,s);let u=Sr.dot(Eu),d=Mr.dot(Eu);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Sr,a);Tu.subVectors(e,r);let p=Sr.dot(Tu),g=Mr.dot(Tu);if(g>=0&&p<=g)return t.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Mr,o);let f=u*g-p*d;if(f<=0&&d-u>=0&&p-g>=0)return Ep.subVectors(r,s),o=(d-u)/(d-u+(p-g)),t.copy(s).addScaledVector(Ep,o);let m=1/(f+v+h);return a=v*m,o=h*m,t.copy(n).addScaledVector(Sr,a).addScaledVector(Mr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zt=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ko.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ko.copy(n.boundingBox)),Ko.applyMatrix4(e.matrixWorld),this.union(Ko)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fa),Jo.subVectors(this.max,Fa),wr.subVectors(e.a,Fa),br.subVectors(e.b,Fa),Er.subVectors(e.c,Fa),ds.subVectors(br,wr),fs.subVectors(Er,br),Hs.subVectors(wr,Er);let t=[0,-ds.z,ds.y,0,-fs.z,fs.y,0,-Hs.z,Hs.y,ds.z,0,-ds.x,fs.z,0,-fs.x,Hs.z,0,-Hs.x,-ds.y,ds.x,0,-fs.y,fs.x,0,-Hs.y,Hs.x,0];return!Pu(t,wr,br,Er,Jo)||(t=[1,0,0,0,1,0,0,0,1],!Pu(t,wr,br,Er,Jo))?!1:(Qo.crossVectors(ds,fs),t=[Qo.x,Qo.y,Qo.z],Pu(t,wr,br,Er,Jo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zi=[new C,new C,new C,new C,new C,new C,new C,new C],fi=new C,Ko=new zt,wr=new C,br=new C,Er=new C,ds=new C,fs=new C,Hs=new C,Fa=new C,Jo=new C,Qo=new C,zs=new C;function Pu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){zs.fromArray(i,r);let o=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),l=e.dot(zs),c=t.dot(zs),u=n.dot(zs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var en=new C,el=new ee,yx=0,ot=class extends gi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ym,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)el.fromBufferAttribute(this,t),el.applyMatrix3(e),this.setXY(t,el.x,el.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ir(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ir(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ir(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ir(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ir(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Dn(t,this.array),n=Dn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Dn(t,this.array),n=Dn(n,this.array),s=Dn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Dn(t,this.array),n=Dn(n,this.array),s=Dn(s,this.array),r=Dn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Wa=class extends ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var qa=class extends ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var St=class extends ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},_x=new zt,Na=new C,Iu=new C,yn=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_x.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Na.subVectors(e,this.center);let t=Na.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Na,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Iu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Na.copy(e.center).add(Iu)),this.expandByPoint(Na.copy(e.center).sub(Iu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Sx=0,ti=new Ge,Lu=new xn,Tr=new C,qn=new zt,Ua=new zt,pn=new C,Ct=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=Jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qv(e)?qa:Wa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,n){return ti.makeTranslation(e,t,n),this.applyMatrix4(ti),this}scale(e,t,n){return ti.makeScale(e,t,n),this.applyMatrix4(ti),this}lookAt(e){return Lu.lookAt(e),Lu.updateMatrix(),this.applyMatrix4(Lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ua.setFromBufferAttribute(o),this.morphTargetsRelative?(pn.addVectors(qn.min,Ua.min),qn.expandByPoint(pn),pn.addVectors(qn.max,Ua.max),qn.expandByPoint(pn)):(qn.expandByPoint(Ua.min),qn.expandByPoint(Ua.max))}qn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)pn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(pn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)pn.fromBufferAttribute(o,c),l&&(Tr.fromBufferAttribute(e,c),pn.add(Tr)),s=Math.max(s,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ot(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let x=0;x<n.count;x++)o[x]=new C,l[x]=new C;let c=new C,u=new C,d=new C,h=new ee,p=new ee,g=new ee,v=new C,f=new C;function m(x,T,P){c.fromBufferAttribute(n,x),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,P),h.fromBufferAttribute(r,x),p.fromBufferAttribute(r,T),g.fromBufferAttribute(r,P),u.sub(c),d.sub(c),p.sub(h),g.sub(h);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(R),f.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(R),o[x].add(v),o[T].add(v),o[P].add(v),l[x].add(f),l[T].add(f),l[P].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let x=0,T=M.length;x<T;++x){let P=M[x],R=P.start,D=P.count;for(let N=R,L=R+D;N<L;N+=3)m(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let b=new C,y=new C,_=new C,w=new C;function A(x){_.fromBufferAttribute(s,x),w.copy(_);let T=o[x];b.copy(T),b.sub(_.multiplyScalar(_.dot(T))).normalize(),y.crossVectors(w,T);let R=y.dot(l[x])<0?-1:1;a.setXYZW(x,b.x,b.y,b.z,R)}for(let x=0,T=M.length;x<T;++x){let P=M[x],R=P.start,D=P.count;for(let N=R,L=R+D;N<L;N+=3)A(e.getX(N+0)),A(e.getX(N+1)),A(e.getX(N+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new C,r=new C,a=new C,o=new C,l=new C,c=new C,u=new C,d=new C;if(e)for(let h=0,p=e.count;h<p;h+=3){let g=e.getX(h+0),v=e.getX(h+1),f=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,f),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,f),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),p=0,g=0;for(let v=0,f=l.length;v<f;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*u;for(let m=0;m<u;m++)h[g++]=c[p++]}return new ot(h,u,d)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],p=e(h,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Du=new C,Mx=new C,wx=new We,mn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Du.subVectors(n,t).cross(Mx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Du),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wx.getNormalMatrix(e),s=this.coplanarPoint(Du).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},bx=0,Ci=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=Jr(),this.name="",this.type="Material",this.blending=_s,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xs,this.blendDst=Pi,this.blendEquation=Vt,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xl,this.stencilZFail=xl,this.stencilZPass=xl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new mn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Vi=new C,Fu=new C,tl=new C,nl=new C,$n=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Fu.copy(e).add(t).multiplyScalar(.5),tl.copy(t).sub(e).normalize(),nl.copy(this.origin).sub(Fu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(tl),o=nl.dot(this.direction),l=-nl.dot(tl),c=nl.lengthSq(),u=Math.abs(1-a*a),d,h,p,g;if(u>0)if(d=a*l-o,h=a*o-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let v=1/u;d*=v,h*=v,p=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Fu).addScaledVector(tl,h),p}intersectSphere(e,t){if(e.radius<0)return null;Vi.subVectors(e.center,this.origin);let n=Vi.dot(this.direction),s=Vi.dot(Vi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,p=e.z-a.z,g=t.x-a.x,v=t.y-a.y,f=t.z-a.z,m=n.x-a.x,M=n.y-a.y,b=n.z-a.z,y=Math.abs(l),_=Math.abs(c),w=Math.abs(u),A,x,T,P,R,D,N,L,O,F,U,z;if(y>=_&&y>=w?(T=l,D=d,O=g,z=m,l>=0?(A=c,x=u,P=h,R=p,N=v,L=f,F=M,U=b):(A=u,x=c,P=p,R=h,N=f,L=v,F=b,U=M)):_>=w?(T=c,D=h,O=v,z=M,c>=0?(A=u,x=l,P=p,R=d,N=f,L=g,F=b,U=m):(A=l,x=u,P=d,R=p,N=g,L=f,F=m,U=b)):(T=u,D=p,O=f,z=b,u>=0?(A=l,x=c,P=d,R=h,N=g,L=v,F=m,U=M):(A=c,x=l,P=h,R=d,N=v,L=g,F=M,U=m)),T===0)return null;let G=A/T,X=x/T,Z=1/T,se=P-G*D,ae=R-X*D,Pe=N-G*O,ye=L-X*O,Fe=F-G*z,$=U-X*z,K=Fe*ye-$*Pe,ce=se*$-ae*Fe,Te=Pe*ae-ye*se;if(s){if(K<0||ce<0||Te<0)return null}else if((K<0||ce<0||Te<0)&&(K>0||ce>0||Te>0))return null;let re=K+ce+Te;if(re===0)return null;let ke=Z*(K*D+ce*O+Te*z);return(re>0?ke<0:ke>0)?null:this.at(ke/re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jn=class extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=Kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Tp=new Ge,Vs=new $n,il=new yn,Ap=new C,sl=new C,rl=new C,al=new C,Nu=new C,ol=new C,Rp=new C,ll=new C,we=class extends xn{constructor(e=new Ct,t=new jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ol.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(Nu.fromBufferAttribute(d,e),a?ol.addScaledVector(Nu,u):ol.addScaledVector(Nu.sub(t),u))}t.add(ol)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(r),Vs.copy(e.ray).recast(e.near),!(il.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(il,Ap)===null||Vs.origin.distanceToSquared(Ap)>(e.far-e.near)**2))&&(Tp.copy(r).invert(),Vs.copy(e.ray).applyMatrix4(Tp),!(n.boundingBox!==null&&Vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let f=h[g],m=a[f.materialIndex],M=Math.max(f.start,p.start),b=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let y=M,_=b;y<_;y+=3){let w=o.getX(y),A=o.getX(y+1),x=o.getX(y+2);s=cl(this,m,e,n,c,u,d,w,A,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let f=g,m=v;f<m;f+=3){let M=o.getX(f),b=o.getX(f+1),y=o.getX(f+2);s=cl(this,a,e,n,c,u,d,M,b,y),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let f=h[g],m=a[f.materialIndex],M=Math.max(f.start,p.start),b=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let y=M,_=b;y<_;y+=3){let w=y,A=y+1,x=y+2;s=cl(this,m,e,n,c,u,d,w,A,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let f=g,m=v;f<m;f+=3){let M=f,b=f+1,y=f+2;s=cl(this,a,e,n,c,u,d,M,b,y),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Ex(i,e,t,n,s,r,a,o){let l;if(e.side===$t?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ys,o),l===null)return null;ll.copy(o),ll.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ll);return c<t.near||c>t.far?null:{distance:c,point:ll.clone(),object:i}}function cl(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,sl),i.getVertexPosition(l,rl),i.getVertexPosition(c,al);let u=Ex(i,e,t,n,sl,rl,al,Rp);if(u){let d=new C;Ai.getBarycoord(Rp,sl,rl,al,d),s&&(u.uv=Ai.getInterpolatedAttribute(s,o,l,c,d,new ee)),r&&(u.uv1=Ai.getInterpolatedAttribute(r,o,l,c,d,new ee)),a&&(u.normal=Ai.getInterpolatedAttribute(a,o,l,c,d,new C),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new C,materialIndex:0};Ai.getNormal(sl,rl,al,h.normal),u.face=h,u.barycoord=d}return u}var Un=class extends vn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=je,u=je,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yt=class extends ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Gs=new yn,Tx=new ee(.5,.5),hl=new C,ms=class{constructor(e=new mn,t=new mn,n=new mn,s=new mn,r=new mn,a=new mn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],p=r[7],g=r[8],v=r[9],f=r[10],m=r[11],M=r[12],b=r[13],y=r[14],_=r[15];if(s[0].setComponents(c-a,p-u,m-g,_-M).normalize(),s[1].setComponents(c+a,p+u,m+g,_+M).normalize(),s[2].setComponents(c+o,p+d,m+v,_+b).normalize(),s[3].setComponents(c-o,p-d,m-v,_-b).normalize(),n)s[4].setComponents(l,h,f,y).normalize(),s[5].setComponents(c-l,p-h,m-f,_-y).normalize();else if(s[4].setComponents(c-l,p-h,m-f,_-y).normalize(),t===pi)s[5].setComponents(c+l,p+h,m+f,_+y).normalize();else if(t===Fr)s[5].setComponents(l,h,f,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(e){Gs.center.set(0,0,0);let t=Tx.distanceTo(e.center);return Gs.radius=.7071067811865476+t,Gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(hl.x=s.normal.x>0?e.max.x:e.min.x,hl.y=s.normal.y>0?e.max.y:e.min.y,hl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(hl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var zr=class extends Ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ll=new C,Dl=new C,Cp=new Ge,Oa=new $n,ul=new yn,Uu=new C,Pp=new C,Fl=class extends xn{constructor(e=new Ct,t=new zr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ll.fromBufferAttribute(t,s-1),Dl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ll.distanceTo(Dl);e.setAttribute("lineDistance",new St(n,1))}else He("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(s),ul.radius+=r,e.ray.intersectsSphere(ul)===!1)return;Cp.copy(s).invert(),Oa.copy(e.ray).applyMatrix4(Cp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let v=p,f=g-1;v<f;v+=c){let m=u.getX(v),M=u.getX(v+1),b=dl(this,e,Oa,l,m,M,v);b&&t.push(b)}if(this.isLineLoop){let v=u.getX(g-1),f=u.getX(p),m=dl(this,e,Oa,l,v,f,g-1);m&&t.push(m)}}else{let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=p,f=g-1;v<f;v+=c){let m=dl(this,e,Oa,l,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=dl(this,e,Oa,l,g-1,p,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function dl(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Ll.fromBufferAttribute(o,s),Dl.fromBufferAttribute(o,r),t.distanceSqToSegment(Ll,Dl,Uu,Pp)>n)return;Uu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Uu);if(!(c<e.near||c>e.far))return{distance:c,point:Pp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Ip=new C,Lp=new C,Xa=class extends Fl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ip.fromBufferAttribute(t,s),Lp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ip.distanceTo(Lp);e.setAttribute("lineDistance",new St(n,1))}else He("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Nl=class extends Ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Dp=new Ge,Gu=new $n,fl=new yn,pl=new C,Ya=class extends xn{constructor(e=new Ct,t=new Nl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(s),fl.radius+=r,e.ray.intersectsSphere(fl)===!1)return;Dp.copy(s).invert(),Gu.copy(e.ray).applyMatrix4(Dp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=h,v=p;g<v;g++){let f=c.getX(g);pl.fromBufferAttribute(d,f),Fp(pl,f,l,s,e,t,this)}}else{let h=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=h,v=p;g<v;g++)pl.fromBufferAttribute(d,g),Fp(pl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Fp(i,e,t,n,s,r,a){let o=Gu.distanceSqToPoint(i);if(o<t){let l=new C;Gu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var $a=class extends vn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=je,this.minFilter=je,this.generateMipmaps=!1,this.needsUpdate=!0}};var ja=class extends vn{constructor(e=[],t=Ms,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var On=class extends vn{constructor(e,t,n=yi,s,r,a,o=je,l=je,c,u=Ri,d=1){if(u!==Ri&&u!==ws)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ul=class extends On{constructor(e,t=yi,n=Ms,s,r,a=je,o=je,l,c=Ri){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Za=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Vr=class i extends Ct{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(d,2));function g(v,f,m,M,b,y,_,w,A,x,T){let P=y/A,R=_/x,D=y/2,N=_/2,L=w/2,O=A+1,F=x+1,U=0,z=0,G=new C;for(let X=0;X<F;X++){let Z=X*R-N;for(let se=0;se<O;se++){let ae=se*P-D;G[v]=ae*M,G[f]=Z*b,G[m]=L,c.push(G.x,G.y,G.z),G[v]=0,G[f]=0,G[m]=w>0?1:-1,u.push(G.x,G.y,G.z),d.push(se/A),d.push(1-X/x),U+=1}}for(let X=0;X<x;X++)for(let Z=0;Z<A;Z++){let se=h+Z+O*X,ae=h+Z+O*(X+1),Pe=h+(Z+1)+O*(X+1),ye=h+(Z+1)+O*X;l.push(se,ae,ye),l.push(ae,Pe,ye),z+=6}o.addGroup(p,z,T),p+=z,h+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var mt=class i extends Ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,p=[],g=[],v=[],f=[];for(let m=0;m<u;m++){let M=m*h-a;for(let b=0;b<c;b++){let y=b*d-r;g.push(y,-M,0),v.push(0,0,1),f.push(b/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let b=M+c*m,y=M+c*(m+1),_=M+1+c*(m+1),w=M+1+c*m;p.push(b,y,w),p.push(y,_,w)}this.setIndex(p),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(v,3)),this.setAttribute("uv",new St(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ka=class extends Ct{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new C,r=new C;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let d=l[c],h=d.start,p=d.count;for(let g=h,v=h+p;g<v;g+=3)for(let f=0;f<3;f++){let m=o.getX(g+f),M=o.getX(g+(f+1)%3);s.fromBufferAttribute(a,m),r.fromBufferAttribute(a,M),Np(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let u=3*o+c,d=3*o+(c+1)%3;s.fromBufferAttribute(a,u),r.fromBufferAttribute(a,d),Np(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new St(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Np(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(s)===!0?!1:(t.add(n),t.add(s),!0)}function $s(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Up(s))s.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Up(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function In(i){let e={};for(let t=0;t<i.length;t++){let n=$s(i[t]);for(let s in n)e[s]=n[s]}return e}function Up(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ax(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function dd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var Em={clone:$s,merge:In},Rx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rx,this.fragmentShader=Cx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=Ax(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new C().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m3":this.uniforms[n].value=new We().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ye=class extends Fn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Gr=class extends Ci{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oc,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=Kl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wr=class extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ol=class extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ar(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ou(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var gs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bl=class extends gs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hu,endingEnd:Hu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case zu:r=e,o=2*t-n;break;case Vu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zu:a=e,l=2*n-t;break;case Vu:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),v=g*g,f=v*g,m=-h*f+2*h*v-h*g,M=(1+h)*f+(-1.5-2*h)*v+(-.5+h)*g+1,b=(-1-p)*f+(1.5+p)*v+.5*g,y=p*f-p*v;for(let _=0;_!==o;++_)r[_]=m*a[u+_]+M*a[c+_]+b*a[l+_]+y*a[d+_];return r}},kl=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},Hl=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zl=class extends gs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(n-t)/(s-t),v=1-g;for(let f=0;f!==o;++f)r[f]=a[c+f]*v+a[l+f]*g;return r}let h=o*2,p=e-1;for(let g=0;g!==o;++g){let v=a[c+g],f=a[l+g],m=p*h+g*2,M=d[m],b=d[m+1],y=e*h+g*2,_=u[y],w=u[y+1],A=Ix(n,t,M,_,s);r[g]=Tm(A,v,b,w,f)}return r}};function Tm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Px(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ix(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Tm(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Px(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Zn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ar(t,this.TimeBufferType),this.values=Ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ar(e.times,Array),values:Ar(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ou(e.settings)&&(n.settings={inTangents:Ar(e.settings.inTangents,Array),outTangents:Ar(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ha:t=this.InterpolantFactoryMethodDiscrete;break;case Rl:t=this.InterpolantFactoryMethodLinear;break;case vl:t=this.InterpolantFactoryMethodSmooth;break;case ku:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return He("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ha;case this.InterpolantFactoryMethodLinear:return Rl;case this.InterpolantFactoryMethodSmooth:return vl;case this.InterpolantFactoryMethodBezier:return ku}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ou(this.settings)&&(Op(this.settings.inTangents,e),Op(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ve("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Xv(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,h=d-n,p=d+n;for(let g=0;g!==n;++g){let v=t[d+g];if(v!==t[h+g]||v!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let p=0;p!==n;++p)t[h+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ou(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Op(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Rl;var vs=class extends Zn{constructor(e,t,n){super(e,t,n)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Ha;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}};Vl.prototype.ValueTypeName="color";var Gl=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}};Gl.prototype.ValueTypeName="number";var Wl=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)tn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ja=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Wl(this.times,this.values,this.getValueSize(),e)}};Ja.prototype.ValueTypeName="quaternion";Ja.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Zn{constructor(e,t,n){super(e,t,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Ha;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}};ql.prototype.ValueTypeName="vector";var yl={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Bp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Bp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Bp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Xl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Am=new Xl,qr=class{constructor(e){this.manager=e!==void 0?e:Am,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};qr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rr=new WeakMap,Yl=class extends qr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=yl.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Rr.get(a);d===void 0&&(d=[],Rr.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Nr("img");function l(){u(),t&&t(this);let d=Rr.get(this)||[];for(let h=0;h<d.length;h++){let p=d[h];p.onLoad&&p.onLoad(this)}Rr.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),yl.remove(`image:${e}`);let h=Rr.get(this)||[];for(let p=0;p<h.length;p++){let g=h[p];g.onError&&g.onError(d)}Rr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),yl.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Qa=class extends qr{constructor(e){super(e)}load(e,t,n,s){let r=new vn,a=new Yl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},eo=class extends xn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Xr=class extends eo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Bu=new Ge,kp=new C,Hp=new C,$l=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;kp.setFromMatrixPosition(e.matrixWorld),t.position.copy(kp),Hp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Bu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Bu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Fr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Bu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ml=new C,gl=new tn,Ti=new C,to=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ml,gl,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ml,gl,Ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ml,gl,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ml,gl,Ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ps=new C,zp=new ee,Vp=new ee,gn=class extends to{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,zp,Vp),t.subVectors(Vp,zp)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ba*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var wt=class extends to{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wu=class extends $l{constructor(){super(new wt(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yr=class extends eo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new Wu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Kn=class extends Ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Cr=-90,Pr=1,jl=class extends xn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Cr,Pr,e,t);s.layers=this.layers,this.add(s);let r=new gn(Cr,Pr,e,t);r.layers=this.layers,this.add(r);let a=new gn(Cr,Pr,e,t);a.layers=this.layers,this.add(a);let o=new gn(Cr,Pr,e,t);o.layers=this.layers,this.add(o);let l=new gn(Cr,Pr,e,t);l.layers=this.layers,this.add(l);let c=new gn(Cr,Pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Zl=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var fd="\\[\\]\\.:\\/",Lx=new RegExp("["+fd+"]","g"),pd="[^"+fd+"]",Dx="[^"+fd.replace("\\.","")+"]",Fx=/((?:WC+[\/:])*)/.source.replace("WC",pd),Nx=/(WCOD+)?/.source.replace("WCOD",Dx),Ux=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pd),Ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pd),Bx=new RegExp("^"+Fx+Nx+Ux+Ox+"$"),kx=["material","materials","bones","map"],qu=class{constructor(e,t,n){let s=n||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lx,"")}static parseTrackName(e){let t=Bx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);kx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=qu;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var X1=new Float32Array(1);var Gp=new Ge,qi=class{constructor(e,t,n=0,s=1/0){this.ray=new $n(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ve("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Gp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gp),this}intersectObject(e,t=!0,n=[]){return Xu(e,this,n,t),n.sort(Wp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Xu(e[s],this,n,t);return n.sort(Wp),n}};function Wp(i,e){return i.distance-e.distance}function Xu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Xu(r[a],e,t,!0)}}var $r=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=it(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(it(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Yu=class i{static{i.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var no=class extends gi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function md(i,e,t,n){let s=Hx(n);switch(t){case cd:return i*e;case Pn:return i*e/s.components*s.byteLength;case sc:return i*e/s.components*s.byteLength;case qt:return i*e*2/s.components*s.byteLength;case rc:return i*e*2/s.components*s.byteLength;case lo:return i*e*3/s.components*s.byteLength;case nn:return i*e*4/s.components*s.byteLength;case ac:return i*e*4/s.components*s.byteLength;case co:case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lc:case hc:return Math.max(i,16)*Math.max(e,8)/4;case oc:case cc:return Math.max(i,8)*Math.max(e,8)/2;case uc:case dc:case pc:case mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fc:case po:case gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case yc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Cc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Pc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ic:case Lc:case Dc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Fc:case Nc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case mo:case Uc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hx(i){switch(i){case _n:case ad:return{byteLength:1,components:1};case Zr:case od:case ht:return{byteLength:2,components:1};case nc:case ic:return{byteLength:2,components:4};case yi:case tc:case Cn:return{byteLength:4,components:1};case ld:case oo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function jm(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Vx(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<d.length;p++){let g=d[h],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,d[h]=v)}d.length=h+1;for(let p=0,g=d.length;p<g;p++){let v=d[p];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Gx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wx=`#ifdef USE_ALPHAHASH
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
#endif`,qx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$x=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jx=`#ifdef USE_AOMAP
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
#endif`,Zx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kx=`#ifdef USE_BATCHING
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
#endif`,Jx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ey=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ty=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ny=`#ifdef USE_IRIDESCENCE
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
#endif`,iy=`#ifdef USE_BUMPMAP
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
#endif`,sy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ry=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ay=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,oy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ly=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,uy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dy=`#define PI 3.141592653589793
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
} // validated`,fy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,py=`vec3 transformedNormal = objectNormal;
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
#endif`,my=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yy="gl_FragColor = linearToOutputTexel( gl_FragColor );",_y=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sy=`#ifdef USE_ENVMAP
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
#endif`,My=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,wy=`#ifdef USE_ENVMAP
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
#endif`,by=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ey=`#ifdef USE_ENVMAP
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
#endif`,Ty=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ay=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ry=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Py=`#ifdef USE_GRADIENTMAP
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
}`,Iy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ly=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fy=`uniform bool receiveShadow;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#include <lightprobes_pars_fragment>`,Ny=`#ifdef USE_ENVMAP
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
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Uy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Oy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,By=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ky=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hy=`PhysicalMaterial material;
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
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,zy=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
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
}`,Vy=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
#endif`,Gy=`#if defined( RE_IndirectDiffuse )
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
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qy=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Xy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$y=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ky=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qy=`#if defined( USE_POINTS_UV )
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
#endif`,e_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r_=`#ifdef USE_MORPHTARGETS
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
#endif`,a_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,l_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,d_=`#ifdef USE_NORMALMAP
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
#endif`,f_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,x_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,__=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
#endif`,T_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,A_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,R_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,C_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P_=`#ifdef USE_SKINNING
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
#endif`,I_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L_=`#ifdef USE_SKINNING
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
#endif`,D_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O_=`#ifdef USE_TRANSMISSION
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
#endif`,B_=`#ifdef USE_TRANSMISSION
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
#endif`,k_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W_=`uniform sampler2D t2D;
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j_=`#include <common>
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
}`,Z_=`#if DEPTH_PACKING == 3200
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
}`,K_=`#define DISTANCE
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
}`,J_=`#define DISTANCE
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
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tS=`uniform float scale;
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
}`,nS=`uniform vec3 diffuse;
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
}`,iS=`#include <common>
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
}`,sS=`uniform vec3 diffuse;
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
}`,rS=`#define LAMBERT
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
}`,aS=`#define LAMBERT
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
}`,oS=`#define MATCAP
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
}`,lS=`#define MATCAP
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
}`,cS=`#define NORMAL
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
}`,hS=`#define NORMAL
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
}`,uS=`#define PHONG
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
}`,dS=`#define PHONG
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
}`,fS=`#define STANDARD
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
}`,pS=`#define STANDARD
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
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,mS=`#define TOON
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
}`,gS=`#define TOON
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
}`,vS=`uniform float size;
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
}`,xS=`uniform vec3 diffuse;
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
}`,yS=`#include <common>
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
}`,_S=`uniform vec3 color;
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
}`,SS=`uniform float rotation;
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
}`,MS=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Gx,alphahash_pars_fragment:Wx,alphamap_fragment:qx,alphamap_pars_fragment:Xx,alphatest_fragment:Yx,alphatest_pars_fragment:$x,aomap_fragment:jx,aomap_pars_fragment:Zx,batching_pars_vertex:Kx,batching_vertex:Jx,begin_vertex:Qx,beginnormal_vertex:ey,bsdfs:ty,iridescence_fragment:ny,bumpmap_pars_fragment:iy,clipping_planes_fragment:sy,clipping_planes_pars_fragment:ry,clipping_planes_pars_vertex:ay,clipping_planes_vertex:oy,color_fragment:ly,color_pars_fragment:cy,color_pars_vertex:hy,color_vertex:uy,common:dy,cube_uv_reflection_fragment:fy,defaultnormal_vertex:py,displacementmap_pars_vertex:my,displacementmap_vertex:gy,emissivemap_fragment:vy,emissivemap_pars_fragment:xy,colorspace_fragment:yy,colorspace_pars_fragment:_y,envmap_fragment:Sy,envmap_common_pars_fragment:My,envmap_pars_fragment:wy,envmap_pars_vertex:by,envmap_physical_pars_fragment:Ny,envmap_vertex:Ey,fog_vertex:Ty,fog_pars_vertex:Ay,fog_fragment:Ry,fog_pars_fragment:Cy,gradientmap_pars_fragment:Py,lightmap_pars_fragment:Iy,lights_lambert_fragment:Ly,lights_lambert_pars_fragment:Dy,lights_pars_begin:Fy,lights_toon_fragment:Uy,lights_toon_pars_fragment:Oy,lights_phong_fragment:By,lights_phong_pars_fragment:ky,lights_physical_fragment:Hy,lights_physical_pars_fragment:zy,lights_fragment_begin:Vy,lights_fragment_maps:Gy,lights_fragment_end:Wy,lightprobes_pars_fragment:qy,logdepthbuf_fragment:Xy,logdepthbuf_pars_fragment:Yy,logdepthbuf_pars_vertex:$y,logdepthbuf_vertex:jy,map_fragment:Zy,map_pars_fragment:Ky,map_particle_fragment:Jy,map_particle_pars_fragment:Qy,metalnessmap_fragment:e_,metalnessmap_pars_fragment:t_,morphinstance_vertex:n_,morphcolor_vertex:i_,morphnormal_vertex:s_,morphtarget_pars_vertex:r_,morphtarget_vertex:a_,normal_fragment_begin:o_,normal_fragment_maps:l_,normal_pars_fragment:c_,normal_pars_vertex:h_,normal_vertex:u_,normalmap_pars_fragment:d_,clearcoat_normal_fragment_begin:f_,clearcoat_normal_fragment_maps:p_,clearcoat_pars_fragment:m_,iridescence_pars_fragment:g_,opaque_fragment:v_,packing:x_,premultiplied_alpha_fragment:y_,project_vertex:__,dithering_fragment:S_,dithering_pars_fragment:M_,roughnessmap_fragment:w_,roughnessmap_pars_fragment:b_,shadowmap_pars_fragment:E_,shadowmap_pars_vertex:T_,shadowmap_vertex:A_,shadowmask_pars_fragment:R_,skinbase_vertex:C_,skinning_pars_vertex:P_,skinning_vertex:I_,skinnormal_vertex:L_,specularmap_fragment:D_,specularmap_pars_fragment:F_,tonemapping_fragment:N_,tonemapping_pars_fragment:U_,transmission_fragment:O_,transmission_pars_fragment:B_,uv_pars_fragment:k_,uv_pars_vertex:H_,uv_vertex:z_,worldpos_vertex:V_,background_vert:G_,background_frag:W_,backgroundCube_vert:q_,backgroundCube_frag:X_,cube_vert:Y_,cube_frag:$_,depth_vert:j_,depth_frag:Z_,distance_vert:K_,distance_frag:J_,equirect_vert:Q_,equirect_frag:eS,linedashed_vert:tS,linedashed_frag:nS,meshbasic_vert:iS,meshbasic_frag:sS,meshlambert_vert:rS,meshlambert_frag:aS,meshmatcap_vert:oS,meshmatcap_frag:lS,meshnormal_vert:cS,meshnormal_frag:hS,meshphong_vert:uS,meshphong_frag:dS,meshphysical_vert:fS,meshphysical_frag:pS,meshtoon_vert:mS,meshtoon_frag:gS,points_vert:vS,points_frag:xS,shadow_vert:yS,shadow_frag:_S,sprite_vert:SS,sprite_frag:MS},ve={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new C},probesMax:{value:new C},probesResolution:{value:new C}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Di={basic:{uniforms:In([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:In([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:In([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:In([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:In([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new qe(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:In([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:In([ve.points,ve.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:In([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:In([ve.common,ve.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:In([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:In([ve.sprite,ve.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:In([ve.common,ve.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:In([ve.lights,ve.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Di.physical={uniforms:In([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Hc={r:0,b:0,g:0},wS=new Ge,Zm=new We;Zm.set(-1,0,0,0,1,0,0,0,1);function bS(i,e,t,n,s,r){let a=new qe(0),o=s===!0?0:1,l,c,u=null,d=0,h=null;function p(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){let y=M.backgroundBlurriness>0;b=e.get(b,y)}return b}function g(M){let b=!1,y=p(M);y===null?f(a,o):y&&y.isColor&&(f(y,1),b=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(M,b){let y=p(b);y&&(y.isCubeTexture||y.mapping===ro)?(c===void 0&&(c=new we(new Vr(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:$s(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wS.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zm),c.material.toneMapped=rt.getTransfer(y.colorSpace)!==_t,(u!==y||d!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,h=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new we(new mt(2,2),new Fn({name:"BackgroundMaterial",uniforms:$s(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=rt.getTransfer(y.colorSpace)!==_t,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,h=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function f(M,b){M.getRGB(Hc,dd(i)),t.buffers.color.setClear(Hc.r,Hc.g,Hc.b,b,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),o=b,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,f(a,o)},render:g,addToRenderList:v,dispose:m}}function ES(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(R,D,N,L,O){let F=!1,U=d(R,L,N,D);r!==U&&(r=U,c(r.object)),F=p(R,L,N,O),F&&g(R,L,N,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,y(R,D,N,L),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function d(R,D,N,L){let O=L.wireframe===!0,F=n[D.id];F===void 0&&(F={},n[D.id]=F);let U=R.isInstancedMesh===!0?R.id:0,z=F[U];z===void 0&&(z={},F[U]=z);let G=z[N.id];G===void 0&&(G={},z[N.id]=G);let X=G[O];return X===void 0&&(X=h(l()),G[O]=X),X}function h(R){let D=[],N=[],L=[];for(let O=0;O<t;O++)D[O]=0,N[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:L,object:R,attributes:{},index:null}}function p(R,D,N,L){let O=r.attributes,F=D.attributes,U=0,z=N.getAttributes();for(let G in z)if(z[G].location>=0){let Z=O[G],se=F[G];if(se===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(se=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(se=R.instanceColor)),Z===void 0||Z.attribute!==se||se&&Z.data!==se.data)return!0;U++}return r.attributesNum!==U||r.index!==L}function g(R,D,N,L){let O={},F=D.attributes,U=0,z=N.getAttributes();for(let G in z)if(z[G].location>=0){let Z=F[G];Z===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(Z=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(Z=R.instanceColor));let se={};se.attribute=Z,Z&&Z.data&&(se.data=Z.data),O[G]=se,U++}r.attributes=O,r.attributesNum=U,r.index=L}function v(){let R=r.newAttributes;for(let D=0,N=R.length;D<N;D++)R[D]=0}function f(R){m(R,0)}function m(R,D){let N=r.newAttributes,L=r.enabledAttributes,O=r.attributeDivisors;N[R]=1,L[R]===0&&(i.enableVertexAttribArray(R),L[R]=1),O[R]!==D&&(i.vertexAttribDivisor(R,D),O[R]=D)}function M(){let R=r.newAttributes,D=r.enabledAttributes;for(let N=0,L=D.length;N<L;N++)D[N]!==R[N]&&(i.disableVertexAttribArray(N),D[N]=0)}function b(R,D,N,L,O,F,U){U===!0?i.vertexAttribIPointer(R,D,N,O,F):i.vertexAttribPointer(R,D,N,L,O,F)}function y(R,D,N,L){v();let O=L.attributes,F=N.getAttributes(),U=D.defaultAttributeValues;for(let z in F){let G=F[z];if(G.location>=0){let X=O[z];if(X===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&(X=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&(X=R.instanceColor)),X!==void 0){let Z=X.normalized,se=X.itemSize,ae=e.get(X);if(ae===void 0)continue;let Pe=ae.buffer,ye=ae.type,Fe=ae.bytesPerElement,$=ye===i.INT||ye===i.UNSIGNED_INT||X.gpuType===tc;if(X.isInterleavedBufferAttribute){let K=X.data,ce=K.stride,Te=X.offset;if(K.isInstancedInterleavedBuffer){for(let re=0;re<G.locationSize;re++)m(G.location+re,K.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let re=0;re<G.locationSize;re++)f(G.location+re);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let re=0;re<G.locationSize;re++)b(G.location+re,se/G.locationSize,ye,Z,ce*Fe,(Te+se/G.locationSize*re)*Fe,$)}else{if(X.isInstancedBufferAttribute){for(let K=0;K<G.locationSize;K++)m(G.location+K,X.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let K=0;K<G.locationSize;K++)f(G.location+K);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let K=0;K<G.locationSize;K++)b(G.location+K,se/G.locationSize,ye,Z,se*Fe,se/G.locationSize*K*Fe,$)}}else if(U!==void 0){let Z=U[z];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(G.location,Z);break;case 3:i.vertexAttrib3fv(G.location,Z);break;case 4:i.vertexAttrib4fv(G.location,Z);break;default:i.vertexAttrib1fv(G.location,Z)}}}}M()}function _(){T();for(let R in n){let D=n[R];for(let N in D){let L=D[N];for(let O in L){let F=L[O];for(let U in F)u(F[U].object),delete F[U];delete L[O]}}delete n[R]}}function w(R){if(n[R.id]===void 0)return;let D=n[R.id];for(let N in D){let L=D[N];for(let O in L){let F=L[O];for(let U in F)u(F[U].object),delete F[U];delete L[O]}}delete n[R.id]}function A(R){for(let D in n){let N=n[D];for(let L in N){let O=N[L];if(O[R.id]===void 0)continue;let F=O[R.id];for(let U in F)u(F[U].object),delete F[U];delete O[R.id]}}}function x(R){for(let D in n){let N=n[D],L=R.isInstancedMesh===!0?R.id:0,O=N[L];if(O!==void 0){for(let F in O){let U=O[F];for(let z in U)u(U[z].object),delete U[z];delete O[F]}delete N[L],Object.keys(N).length===0&&delete n[D]}}}function T(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:P,dispose:_,releaseStatesOfGeometry:w,releaseStatesOfObject:x,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:f,disableUnusedAttributes:M}}function TS(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function AS(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==nn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let x=A===ht&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==_n&&A!==Cn&&!x&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(He("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:y,maxSamples:_,samples:w}}function RS(i){let e=this,t=null,n=0,s=!1,r=!1,a=new mn,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||n!==0||s;return s=h,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){let g=d.clippingPlanes,v=d.clipIntersection,f=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!f)r?u(null):c();else{let M=r?0:n,b=M*4,y=m.clippingState||null;l.value=y,y=u(g,h,b,p);for(let _=0;_!==b;++_)y[_]=t[_];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,p,g){let v=d!==null?d.length:0,f=null;if(v!==0){if(f=l.value,g!==!0||f===null){let m=p+v*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(f===null||f.length<m)&&(f=new Float32Array(m));for(let b=0,y=p;b!==v;++b,y+=4)a.copy(d[b]).applyMatrix4(M,o),a.normal.toArray(f,y),f[y+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,f}}var ea=4,CS=6,PS=20,IS=256,go=new wt,Rm=new qe,gd=null,vd=0,xd=0,yd=!1,LS=new C,js=new C,Vc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=LS}=r;gd=this._renderer.getRenderTarget(),vd=this._renderer.getActiveCubeFace(),xd=this._renderer.getActiveMipmapLevel(),yd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Im(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(gd,vd,xd),this._renderer.xr.enabled=yd,e.scissorTest=!1,Qr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ms||e.mapping===Ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gd=this._renderer.getRenderTarget(),vd=this._renderer.getActiveCubeFace(),xd=this._renderer.getActiveMipmapLevel(),yd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:et,minFilter:et,generateMipmaps:!1,type:ht,format:nn,colorSpace:za,depthBuffer:!1},s=Cm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cm(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=DS(r)),this._blurMaterial=NS(r,e,t),this._ggxMaterial=FS(r,e,t)}return s}_compileMaterial(e){let t=new we(new Ct,e);this._renderer.compile(t,go)}_sceneToCubeUV(e,t,n,s,r){let l=new gn(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(Rm),d.toneMapping=xi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new we(new Vr,new jn({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,f=v.material,m=!1,M=e.background;M?M.isColor&&(f.color.copy(M),e.background=null,m=!0):(f.color.copy(Rm),m=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[b],r.y,r.z)):y===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[b]));let _=this._cubeSize;Qr(s,y*_,b>2?_:0,_,_),d.setRenderTarget(s),m&&d.render(v,l),d.render(e,l)}d.toneMapping=p,d.autoClear=h,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ms||e.mapping===Ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Im()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pm());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Qr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,go)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-u*u),h=c*1.25,p=d*h,{_lodMax:g}=this,v=this._sizeLods[n],f=3*v*(n>g-ea?n-g+ea:0),m=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=g-t,Qr(r,f,m,3*v,2*v),s.setRenderTarget(r),s.render(o,go),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,Qr(e,f,m,3*v,2*v),s.setRenderTarget(e),s.render(o,go)}_blur(e,t,n,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,a),this._blurPass(r,e,n,n,a)}_blurPass(e,t,n,s,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let u=this._sizeLods[s],d=3*u*(s>this._lodMax-ea?s-this._lodMax+ea:0),h=4*(this._cubeSize-u);Qr(t,d,h,3*u,2*u),a.setRenderTarget(t),a.render(l,go)}};function DS(i){let e=[],t=[],n=i,s=i-ea+1+CS;for(let r=0;r<s;r++){let a=Math.pow(2,n);e.push(a);let o=1/(a-2),l=-o,c=1+o,u=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,h=6,p=3,g=new Float32Array(p*h*d),v=new Float32Array(p*h*d);for(let m=0;m<d;m++){let M=m%3*2/3-1,b=m>2?0:-1,y=[M,b,0,M+2/3,b,0,M+2/3,b+1,0,M,b,0,M+2/3,b+1,0,M,b+1,0];g.set(y,p*h*m);for(let _=0;_<h;_++){let w=u[_*2]*2-1,A=u[_*2+1]*2-1;m===0?js.set(1,A,w):m===1?js.set(-w,1,-A):m===2?js.set(-w,A,1):m===3?js.set(-1,A,-w):m===4?js.set(-w,-1,A):js.set(w,A,-1),js.toArray(v,(m*h+_)*p)}}let f=new Ct;f.setAttribute("position",new ot(g,p)),f.setAttribute("outputDirection",new ot(v,p)),t.push(new we(f,null)),n>ea&&n--}return{lodMeshes:t,sizeLods:e}}function Cm(i,e,t){let n=new Oe(i,e,t);return n.texture.mapping=ro,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function FS(i,e,t){return new Fn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:IS,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:qc(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function NS(i,e,t){return new Fn({name:"SphericalGaussianBlur",defines:{SAMPLES:PS,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:qc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Pm(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qc(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Im(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function qc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Gc=class extends Oe{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ja(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vr(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:ii});r.uniforms.tEquirect.value=t;let a=new we(s,r),o=t.minFilter;return t.minFilter===Ii&&(t.minFilter=et),new jl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function US(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===Jl||p===Ql)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let v=new Gc(g.height);return v.fromEquirectangularTexture(i,h),e.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let p=h.mapping,g=p===Jl||p===Ql,v=p===Ms||p===Ys;if(g||v){let f=t.get(h),m=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Vc(i)),f=g?n.fromEquirectangular(h,f):n.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),f.texture;if(f!==void 0)return f.texture;{let M=h.image;return g&&M&&M.height>0||v&&M&&l(M)?(n===null&&(n=new Vc(i)),f=g?n.fromEquirectangular(h):n.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),h.addEventListener("dispose",u),f.texture):null}}}return h}function o(h,p){return p===Jl?h.mapping=Ms:p===Ql&&(h.mapping=Ys),h}function l(h){let p=0,g=6;for(let v=0;v<g;v++)h[v]!==void 0&&p++;return p===g}function c(h){let p=h.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function OS(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&qs("WebGLRenderer: "+n+" extension not supported."),s}}}function BS(i,e,t,n){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete s[h.id];let p=r.get(h);p&&(e.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let p in h)e.update(h[p],i.ARRAY_BUFFER)}function c(d){let h=[],p=d.index,g=d.attributes.position,v=0;if(g===void 0)return;if(p!==null){let M=p.array;v=p.version;for(let b=0,y=M.length;b<y;b+=3){let _=M[b+0],w=M[b+1],A=M[b+2];h.push(_,w,w,A,A,_)}}else{let M=g.array;v=g.version;for(let b=0,y=M.length/3-1;b<y;b+=3){let _=b+0,w=b+1,A=b+2;h.push(_,w,w,A,A,_)}}let f=new(g.count>=65535?qa:Wa)(h,1);f.version=v;let m=r.get(d);m&&e.remove(m),r.set(d,f)}function u(d){let h=r.get(d);if(h){let p=d.index;p!==null&&h.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function kS(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,d*a,p),t.update(h,n,p))}function u(d,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,p);let v=0;for(let f=0;f<p;f++)v+=h[f];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function HS(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function zS(i,e,t){let n=new WeakMap,s=new Ke;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let T=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let y=o.attributes.position.count*b,_=1;y>e.maxTextureSize&&(_=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*_*4*d),A=new Ga(w,y,_,d);A.type=Cn,A.needsUpdate=!0;let x=b*4;for(let P=0;P<d;P++){let R=f[P],D=m[P],N=M[P],L=y*_*4*P;for(let O=0;O<R.count;O++){let F=O*x;p===!0&&(s.fromBufferAttribute(R,O),w[L+F+0]=s.x,w[L+F+1]=s.y,w[L+F+2]=s.z,w[L+F+3]=0),g===!0&&(s.fromBufferAttribute(D,O),w[L+F+4]=s.x,w[L+F+5]=s.y,w[L+F+6]=s.z,w[L+F+7]=0),v===!0&&(s.fromBufferAttribute(N,O),w[L+F+8]=s.x,w[L+F+9]=s.y,w[L+F+10]=s.z,w[L+F+11]=N.itemSize===4?s.w:1)}}h={count:d,texture:A,size:new ee(y,_)},n.set(o,h),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function VS(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var GS={[Ju]:"LINEAR_TONE_MAPPING",[Qu]:"REINHARD_TONE_MAPPING",[ed]:"CINEON_TONE_MAPPING",[td]:"ACES_FILMIC_TONE_MAPPING",[id]:"AGX_TONE_MAPPING",[sd]:"NEUTRAL_TONE_MAPPING",[nd]:"CUSTOM_TONE_MAPPING"};function WS(i,e,t,n,s,r){let a=new Oe(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new Ct;c.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new St([0,2,0,0,2,0],2));let u=new Ye({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new we(c,u),h=new wt(-1,1,1,-1,0,1),p=null,g=null,v=!1,f,m=null,M=[],b=!1;this.setSize=function(y,_){a.setSize(y,_),o!==null&&o.setSize(y,_),l!==null&&l.setSize(y,_);for(let w=0;w<M.length;w++){let A=M[w];A.setSize&&A.setSize(y,_)}},this.setEffects=function(y){M=y,b=M.length>0&&M[0].isRenderPass===!0;let _=a.width,w=a.height;M.length>0&&o===null&&(o=new Oe(_,w,{type:ht,depthBuffer:!1,stencilBuffer:!1}),l=new Oe(_,w,{type:ht,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<M.length;A++){let x=M[A];x.setSize&&x.setSize(_,w)}},this.begin=function(y,_){if(v||y.toneMapping===xi&&M.length===0)return!1;if(m=_,_!==null){let w=_.width,A=_.height;(a.width!==w||a.height!==A)&&this.setSize(w,A)}return b===!1&&y.setRenderTarget(a),f=y.toneMapping,y.toneMapping=xi,!0},this.hasRenderPass=function(){return b},this.end=function(y,_){y.toneMapping=f,v=!0;let w=a,A=o;for(let x=0;x<M.length;x++){let T=M[x];T.enabled!==!1&&(T.render(y,A,w,_),T.needsSwap!==!1&&(w=A,A=A===o?l:o))}if(p!==y.outputColorSpace||g!==y.toneMapping){p=y.outputColorSpace,g=y.toneMapping,u.defines={},rt.getTransfer(p)===_t&&(u.defines.SRGB_TRANSFER="");let x=GS[g];x&&(u.defines[x]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=w.texture,y.setRenderTarget(m),y.render(d,h),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}var Km=new vn,Md=new On(1,1),Jm=new Ga,Qm=new Il,eg=new ja,Lm=[],Dm=[],Fm=new Float32Array(16),Nm=new Float32Array(9),Um=new Float32Array(4);function na(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Lm[s];if(r===void 0&&(r=new Float32Array(s),Lm[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xc(i,e){let t=Dm[e];t===void 0&&(t=new Int32Array(e),Dm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function qS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function XS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function YS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function $S(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function jS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;Um.set(n),i.uniformMatrix2fv(this.addr,!1,Um),on(t,n)}}function ZS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;Nm.set(n),i.uniformMatrix3fv(this.addr,!1,Nm),on(t,n)}}function KS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;Fm.set(n),i.uniformMatrix4fv(this.addr,!1,Fm),on(t,n)}}function JS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function QS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function eM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function tM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function nM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function iM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function sM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function rM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function aM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Md.compareFunction=t.isReversedDepthBuffer()?kc:Bc,r=Md):r=Km,t.setTexture2D(e||r,s)}function oM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Qm,s)}function lM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||eg,s)}function cM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Jm,s)}function hM(i){switch(i){case 5126:return qS;case 35664:return XS;case 35665:return YS;case 35666:return $S;case 35674:return jS;case 35675:return ZS;case 35676:return KS;case 5124:case 35670:return JS;case 35667:case 35671:return QS;case 35668:case 35672:return eM;case 35669:case 35673:return tM;case 5125:return nM;case 36294:return iM;case 36295:return sM;case 36296:return rM;case 35678:case 36198:case 36298:case 36306:case 35682:return aM;case 35679:case 36299:case 36307:return oM;case 35680:case 36300:case 36308:case 36293:return lM;case 36289:case 36303:case 36311:case 36292:return cM}}function uM(i,e){i.uniform1fv(this.addr,e)}function dM(i,e){let t=na(e,this.size,2);i.uniform2fv(this.addr,t)}function fM(i,e){let t=na(e,this.size,3);i.uniform3fv(this.addr,t)}function pM(i,e){let t=na(e,this.size,4);i.uniform4fv(this.addr,t)}function mM(i,e){let t=na(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function gM(i,e){let t=na(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function vM(i,e){let t=na(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function xM(i,e){i.uniform1iv(this.addr,e)}function yM(i,e){i.uniform2iv(this.addr,e)}function _M(i,e){i.uniform3iv(this.addr,e)}function SM(i,e){i.uniform4iv(this.addr,e)}function MM(i,e){i.uniform1uiv(this.addr,e)}function wM(i,e){i.uniform2uiv(this.addr,e)}function bM(i,e){i.uniform3uiv(this.addr,e)}function EM(i,e){i.uniform4uiv(this.addr,e)}function TM(i,e,t){let n=this.cache,s=e.length,r=Xc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Md:a=Km;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function AM(i,e,t){let n=this.cache,s=e.length,r=Xc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Qm,r[a])}function RM(i,e,t){let n=this.cache,s=e.length,r=Xc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||eg,r[a])}function CM(i,e,t){let n=this.cache,s=e.length,r=Xc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Jm,r[a])}function PM(i){switch(i){case 5126:return uM;case 35664:return dM;case 35665:return fM;case 35666:return pM;case 35674:return mM;case 35675:return gM;case 35676:return vM;case 5124:case 35670:return xM;case 35667:case 35671:return yM;case 35668:case 35672:return _M;case 35669:case 35673:return SM;case 5125:return MM;case 36294:return wM;case 36295:return bM;case 36296:return EM;case 35678:case 36198:case 36298:case 36306:case 35682:return TM;case 35679:case 36299:case 36307:return AM;case 35680:case 36300:case 36308:case 36293:return RM;case 36289:case 36303:case 36311:case 36292:return CM}}var wd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hM(t.type)}},bd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=PM(t.type)}},Ed=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},_d=/(\w+)(\])?(\[|\.)?/g;function Om(i,e){i.seq.push(e),i.map[e.id]=e}function IM(i,e,t){let n=i.name,s=n.length;for(_d.lastIndex=0;;){let r=_d.exec(n),a=_d.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Om(t,c===void 0?new wd(o,i,e):new bd(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Ed(o),Om(t,d)),t=d}}}var ta=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);IM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Bm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var LM=37297,DM=0;function FM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var km=new We;function NM(i){rt._getMatrix(km,rt.workingColorSpace,i);let e=`mat3( ${km.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case Va:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+FM(i.getShaderSource(e),o)}else return r}function UM(i,e){let t=NM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var OM={[Ju]:"Linear",[Qu]:"Reinhard",[ed]:"Cineon",[td]:"ACESFilmic",[id]:"AgX",[sd]:"Neutral",[nd]:"Custom"};function BM(i,e){let t=OM[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var zc=new C;function kM(){rt.getLuminanceCoefficients(zc);let i=zc.x.toFixed(4),e=zc.y.toFixed(4),t=zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function HM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function zM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function VM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function xo(i){return i!==""}function zm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var GM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Td(i){return i.replace(GM,qM)}var WM=new Map;function qM(i,e){let t=tt[e];if(t===void 0){let n=WM.get(e);if(n!==void 0)t=tt[n],He('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Td(t)}var XM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gm(i){return i.replace(XM,YM)}function YM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var $M={[io]:"SHADOWMAP_TYPE_PCF",[jr]:"SHADOWMAP_TYPE_VSM"};function jM(i){return $M[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ZM={[Ms]:"ENVMAP_TYPE_CUBE",[Ys]:"ENVMAP_TYPE_CUBE",[ro]:"ENVMAP_TYPE_CUBE_UV"};function KM(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":ZM[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var JM={[Ys]:"ENVMAP_MODE_REFRACTION"};function QM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":JM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ew={[Kl]:"ENVMAP_BLENDING_MULTIPLY",[om]:"ENVMAP_BLENDING_MIX",[lm]:"ENVMAP_BLENDING_ADD"};function tw(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ew[i.combine]||"ENVMAP_BLENDING_NONE"}function nw(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function iw(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=jM(t),c=KM(t),u=QM(t),d=tw(t),h=nw(t),p=HM(t),g=zM(r),v=s.createProgram(),f,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xo).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xo).join(`
`),m.length>0&&(m+=`
`)):(f=[Wm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),m=[Wm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?tt.tonemapping_pars_fragment:"",t.toneMapping!==xi?BM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,UM("linearToOutputTexel",t.outputColorSpace),kM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xo).join(`
`)),a=Td(a),a=zm(a,t),a=Vm(a,t),o=Td(o),o=zm(o,t),o=Vm(o,t),a=Gm(a),o=Gm(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",t.glslVersion===$e?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$e?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=M+f+a,y=M+m+o,_=Bm(s,s.VERTEX_SHADER,b),w=Bm(s,s.FRAGMENT_SHADER,y);s.attachShader(v,_),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(v)||"",N=s.getShaderInfoLog(_)||"",L=s.getShaderInfoLog(w)||"",O=D.trim(),F=N.trim(),U=L.trim(),z=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,_,w);else{let X=Hm(s,_,"vertex"),Z=Hm(s,w,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+X+`
`+Z)}else O!==""?He("WebGLProgram: Program Info Log:",O):(F===""||U==="")&&(G=!1);G&&(R.diagnostics={runnable:z,programLog:O,vertexShader:{log:F,prefix:f},fragmentShader:{log:U,prefix:m}})}s.deleteShader(_),s.deleteShader(w),x=new ta(s,v),T=VM(s,v)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(v,LM)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=DM++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=w,this}var sw=0,Ad=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Rd(e),t.set(e,n)),n}},Rd=class{constructor(e){this.id=sw++,this.code=e,this.usedTimes=0}};function rw(i){return i===qt||i===po||i===mo}function aw(i,e,t,n,s,r){let a=new kr,o=new Ad,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function v(x,T,P,R,D,N){let L=R.fog,O=D.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=e.get(x.envMap||F,U),G=z&&z.mapping===ro?z.image.height:null,X=p[x.type];x.precision!==null&&(h=n.getMaxPrecision(x.precision),h!==x.precision&&He("WebGLProgram.getParameters:",x.precision,"not supported, using",h,"instead."));let Z=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,se=Z!==void 0?Z.length:0,ae=0;O.morphAttributes.position!==void 0&&(ae=1),O.morphAttributes.normal!==void 0&&(ae=2),O.morphAttributes.color!==void 0&&(ae=3);let Pe,ye,Fe,$;if(X){let Nt=Di[X];Pe=Nt.vertexShader,ye=Nt.fragmentShader}else{Pe=x.vertexShader,ye=x.fragmentShader;let Nt=o.getVertexShaderStage(x),xt=o.getFragmentShaderStage(x);o.update(x,Nt,xt),Fe=Nt.id,$=xt.id}let K=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),Te=D.isInstancedMesh===!0,re=D.isBatchedMesh===!0,ke=!!x.map,gt=!!x.matcap,Xe=!!z,Je=!!x.aoMap,vt=!!x.lightMap,nt=!!x.bumpMap&&x.wireframe===!1,Dt=!!x.normalMap,Jt=!!x.displacementMap,rn=!!x.emissiveMap,Ft=!!x.metalnessMap,Wt=!!x.roughnessMap,H=x.anisotropy>0,fn=x.clearcoat>0,dt=x.dispersion>0,I=x.retroreflectivity>0,S=x.iridescence>0,V=x.sheen>0,Y=x.transmission>0,J=H&&!!x.anisotropyMap,oe=fn&&!!x.clearcoatMap,he=fn&&!!x.clearcoatNormalMap,Q=fn&&!!x.clearcoatRoughnessMap,ne=S&&!!x.iridescenceMap,de=S&&!!x.iridescenceThicknessMap,Ne=V&&!!x.sheenColorMap,ge=V&&!!x.sheenRoughnessMap,fe=!!x.specularMap,Ue=!!x.specularColorMap,ze=!!x.specularIntensityMap,Ze=Y&&!!x.transmissionMap,k=Y&&!!x.thicknessMap,pe=!!x.gradientMap,te=!!x.alphaMap,me=x.alphaTest>0,Me=!!x.alphaHash,ie=!!x.extensions,Be=xi;x.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Be=i.toneMapping);let Ie={shaderID:X,shaderType:x.type,shaderName:x.name,vertexShader:Pe,fragmentShader:ye,defines:x.defines,customVertexShaderID:Fe,customFragmentShaderID:$,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:h,batching:re,batchingColor:re&&D._colorsTexture!==null,instancing:Te,instancingColor:Te&&D.instanceColor!==null,instancingMorph:Te&&D.morphTexture!==null,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ke,matcap:gt,envMap:Xe,envMapMode:Xe&&z.mapping,envMapCubeUVHeight:G,aoMap:Je,lightMap:vt,bumpMap:nt,normalMap:Dt,displacementMap:Jt,emissiveMap:rn,normalMapObjectSpace:Dt&&x.normalMapType===um,normalMapTangentSpace:Dt&&x.normalMapType===Oc,packedNormalMap:Dt&&x.normalMapType===Oc&&rw(x.normalMap.format),metalnessMap:Ft,roughnessMap:Wt,anisotropy:H,anisotropyMap:J,clearcoat:fn,clearcoatMap:oe,clearcoatNormalMap:he,clearcoatRoughnessMap:Q,dispersion:dt,retroreflection:I,iridescence:S,iridescenceMap:ne,iridescenceThicknessMap:de,sheen:V,sheenColorMap:Ne,sheenRoughnessMap:ge,specularMap:fe,specularColorMap:Ue,specularIntensityMap:ze,transmission:Y,transmissionMap:Ze,thicknessMap:k,gradientMap:pe,opaque:x.transparent===!1&&x.blending===_s&&x.alphaToCoverage===!1,alphaMap:te,alphaTest:me,alphaHash:Me,combine:x.combine,mapUv:ke&&g(x.map.channel),aoMapUv:Je&&g(x.aoMap.channel),lightMapUv:vt&&g(x.lightMap.channel),bumpMapUv:nt&&g(x.bumpMap.channel),normalMapUv:Dt&&g(x.normalMap.channel),displacementMapUv:Jt&&g(x.displacementMap.channel),emissiveMapUv:rn&&g(x.emissiveMap.channel),metalnessMapUv:Ft&&g(x.metalnessMap.channel),roughnessMapUv:Wt&&g(x.roughnessMap.channel),anisotropyMapUv:J&&g(x.anisotropyMap.channel),clearcoatMapUv:oe&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:he&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:de&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:ge&&g(x.sheenRoughnessMap.channel),specularMapUv:fe&&g(x.specularMap.channel),specularColorMapUv:Ue&&g(x.specularColorMap.channel),specularIntensityMapUv:ze&&g(x.specularIntensityMap.channel),transmissionMapUv:Ze&&g(x.transmissionMap.channel),thicknessMapUv:k&&g(x.thicknessMap.channel),alphaMapUv:te&&g(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Dt||H),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!O.attributes.uv&&(ke||te),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&Dt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ce,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:ae,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:N.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Be,decodeVideoTexture:ke&&x.map.isVideoTexture===!0&&rt.getTransfer(x.map.colorSpace)===_t,decodeVideoTextureEmissive:rn&&x.emissiveMap.isVideoTexture===!0&&rt.getTransfer(x.emissiveMap.colorSpace)===_t,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===bt,flipSided:x.side===$t,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ie&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&x.extensions.multiDraw===!0||re)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function f(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)T.push(P),T.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(T,x),M(T,x),T.push(i.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function m(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapCubeUVHeight),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.morphAttributeCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function M(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function b(x){let T=p[x.type],P;if(T){let R=Di[T];P=Em.clone(R.uniforms)}else P=x.uniforms;return P}function y(x,T){let P=u.get(T);return P!==void 0?++P.usedTimes:(P=new iw(i,T,x,s),c.push(P),u.set(T,P)),P}function _(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function A(){o.dispose()}return{getParameters:v,getProgramCacheKey:f,getUniforms:b,acquireProgram:y,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:A}}function ow(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function lw(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function qm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,g,v,f,m){let M=i[e];return M===void 0?(M={id:h.id,object:h,geometry:p,material:g,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:f,group:m},i[e]=M):(M.id=h.id,M.object=h,M.geometry=p,M.material=g,M.materialVariant=a(h),M.groupOrder=v,M.renderOrder=h.renderOrder,M.z=f,M.group=m),e++,M}function l(h,p,g,v,f,m,M){M.reversedDepth===!0&&(f=-f);let b=o(h,p,g,v,f,m);g.transmission>0?n.push(b):g.transparent===!0?s.push(b):t.push(b)}function c(h,p,g,v,f,m){let M=o(h,p,g,v,f,m);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function u(h,p){t.length>1&&t.sort(h||lw),n.length>1&&n.sort(p||qm),s.length>1&&s.sort(p||qm)}function d(){for(let h=e,p=i.length;h<p;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function cw(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Xm,i.set(n,[a])):s>=r.length?(a=new Xm,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function hw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new qe};break;case"SpotLight":t={position:new C,direction:new C,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function uw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var dw=0;function fw(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function pw(i){let e=new hw,t=uw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);let s=new C,r=new Ge,a=new Ge;function o(c){let u=0,d=0,h=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let p=0,g=0,v=0,f=0,m=0,M=0,b=0,y=0,_=0,w=0,A=0,x=0,T=0,P=0;c.sort(fw);for(let D=0,N=c.length;D<N;D++){let L=c[D],O=L.color,F=L.intensity,U=L.distance,z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===qt?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=O.r*F,d+=O.g*F,h+=O.b*F;else if(L.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(L.sh.coefficients[G],F);P++}else if(L.isSunLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,Z=t.get(L);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[g]=Z,n.sunShadowMap[g]=z;let se=X.getViewportCount();for(let ae=0;ae<se;ae++)n.sunShadowMatrix[v+ae]=X.getMatrix(ae),n.sunShadowCascade[v+ae]=X._cascadeData[ae];v+=se,g++}n.sun[p]=G,p++}else if(L.isDirectionalLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,Z=t.get(L);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,n.directionalShadow[f]=Z,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=L.shadow.matrix,_++}n.directional[f]=G,f++}else if(L.isSpotLight){let G=e.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(O).multiplyScalar(F),G.distance=U,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,n.spot[M]=G;let X=L.shadow;if(L.map&&(n.spotLightMap[x]=L.map,x++,X.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[M]=X.matrix,L.castShadow){let Z=t.get(L);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,n.spotShadow[M]=Z,n.spotShadowMap[M]=z,A++}M++}else if(L.isRectAreaLight){let G=e.get(L);G.color.copy(O).multiplyScalar(F),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),n.rectArea[b]=G,b++}else if(L.isPointLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){let X=L.shadow,Z=t.get(L);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,Z.shadowCameraNear=X.camera.near,Z.shadowCameraFar=X.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=L.shadow.matrix,w++}n.point[m]=G,m++}else if(L.isHemisphereLight){let G=e.get(L);G.skyColor.copy(L.color).multiplyScalar(F),G.groundColor.copy(L.groundColor).multiplyScalar(F),n.hemi[y]=G,y++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let R=n.hash;(R.sunLength!==p||R.directionalLength!==f||R.pointLength!==m||R.spotLength!==M||R.rectAreaLength!==b||R.hemiLength!==y||R.numSunShadows!==g||R.numDirectionalShadows!==_||R.numPointShadows!==w||R.numSpotShadows!==A||R.numSpotMaps!==x||R.numLightProbes!==P)&&(n.sun.length=p,n.directional.length=f,n.spot.length=M,n.rectArea.length=b,n.point.length=m,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+x-T,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=P,R.sunLength=p,R.directionalLength=f,R.pointLength=m,R.spotLength=M,R.rectAreaLength=b,R.hemiLength=y,R.numSunShadows=g,R.numDirectionalShadows=_,R.numPointShadows=w,R.numSpotShadows=A,R.numSpotMaps=x,R.numLightProbes=P,n.version=dw++)}function l(c,u){let d=0,h=0,p=0,g=0,v=0,f=0,m=u.matrixWorldInverse;for(let M=0,b=c.length;M<b;M++){let y=c[M];if(y.isSunLight){let _=n.sun[d];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(y.isSpotLight){let _=n.spot[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let _=n.rectArea[v];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let _=n.point[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let _=n.hemi[f];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:n}}function Ym(i){let e=new pw(i),t=[],n=[],s=[];function r(h){d.camera=h,t.length=0,n.length=0,s.length=0}function a(h){t.push(h)}function o(h){n.push(h)}function l(h){s.push(h)}function c(){e.setup(t)}function u(h){e.setupView(t,h)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function mw(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ym(i),e.set(s,[o])):r>=a.length?(o=new Ym(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var gw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vw=`uniform sampler2D shadow_pass;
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
}`,xw=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],yw=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],$m=new Ge,vo=new C,Sd=new C;function _w(i,e,t){let n=new ms,s=new ee,r=new ee,a=new Ke,o=new Wr,l=new Ol,c={},u=t.maxTextureSize,d={[ys]:$t,[$t]:ys,[bt]:bt},h=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:gw,fragmentShader:vw}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ct;g.setAttribute("position",new ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new we(g,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=io;let m=this.type;this.render=function(w,A,x){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;this.type===Yp&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=io);let T=i.getRenderTarget(),P=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ii),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=m!==this.type;N&&A.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(O=>O.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,O=w.length;L<O;L++){let F=w[L],U=F.shadow;if(U===void 0){He("WebGLShadowMap:",F,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let z=U.getFrameExtents();s.multiply(z),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/z.x),s.x=r.x*z.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/z.y),s.y=r.y*z.y,U.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=G,U.map===null||N===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===jr){if(F.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Oe(s.x,s.y,{format:qt,type:ht,minFilter:et,magFilter:et,generateMipmaps:!1}),U.map.texture.name=F.name+".shadowMap",U.map.depthTexture=new On(s.x,s.y,Cn),U.map.depthTexture.name=F.name+".shadowMapDepth",U.map.depthTexture.format=Ri,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=je,U.map.depthTexture.magFilter=je}else F.isPointLight?(U.map=new Gc(s.x),U.map.depthTexture=new Ul(s.x,yi)):(U.map=new Oe(s.x,s.y),U.map.depthTexture=new On(s.x,s.y,yi)),U.map.depthTexture.name=F.name+".shadowMap",U.map.depthTexture.format=Ri,this.type===io?(U.map.depthTexture.compareFunction=G?kc:Bc,U.map.depthTexture.minFilter=et,U.map.depthTexture.magFilter=et):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=je,U.map.depthTexture.magFilter=je);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let X=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();F.isPointLight!==!0&&U.updateMatrices(F,x);for(let Z=0;Z<X;Z++){let se=U.getCamera(Z);if(F.isPointLight){let ae=U.camera,Pe=U.matrix,ye=F.distance||ae.far;ye!==ae.far&&(ae.far=ye,ae.updateProjectionMatrix()),vo.setFromMatrixPosition(F.matrixWorld),ae.position.copy(vo),Sd.copy(ae.position),Sd.add(xw[Z]),ae.up.copy(yw[Z]),ae.lookAt(Sd),ae.updateMatrixWorld(),Pe.makeTranslation(-vo.x,-vo.y,-vo.z),$m.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),U._frustum.setFromProjectionMatrix($m,ae.coordinateSystem,ae.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(U.map),i.clear());let ae=U.getViewport(Z);a.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),D.viewport(a)}n=U.getFrustum(Z),y(A,x,se,F,this.type)}U.isPointLightShadow!==!0&&this.type===jr&&M(U,x),U.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(T,P,R)};function M(w,A){let x=e.update(v);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Oe(s.x,s.y,{format:qt,type:ht}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,x,h,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,x,p,v,null)}function b(w,A,x,T){let P=null,R=x.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)P=R;else if(P=x.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let D=P.uuid,N=A.uuid,L=c[D];L===void 0&&(L={},c[D]=L);let O=L[N];O===void 0&&(O=P.clone(),L[N]=O,A.addEventListener("dispose",_)),P=O}if(P.visible=A.visible,P.wireframe=A.wireframe,T===jr?P.side=A.shadowSide!==null?A.shadowSide:A.side:P.side=A.shadowSide!==null?A.shadowSide:d[A.side],P.alphaMap=A.alphaMap,P.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,P.map=A.map,P.clipShadows=A.clipShadows,P.clippingPlanes=A.clippingPlanes,P.clipIntersection=A.clipIntersection,P.displacementMap=A.displacementMap,P.displacementScale=A.displacementScale,P.displacementBias=A.displacementBias,P.wireframeLinewidth=A.wireframeLinewidth,P.linewidth=A.linewidth,x.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let D=i.properties.get(P);D.light=x}return P}function y(w,A,x,T,P){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===jr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,w.matrixWorld);let N=e.update(w),L=w.material;if(Array.isArray(L)){let O=N.groups;for(let F=0,U=O.length;F<U;F++){let z=O[F],G=L[z.materialIndex];if(G&&G.visible){let X=b(w,G,T,P);w.onBeforeShadow(i,w,A,x,N,X,z),i.renderBufferDirect(x,null,N,X,w,z),w.onAfterShadow(i,w,A,x,N,X,z)}}}else if(L.visible){let O=b(w,L,T,P);w.onBeforeShadow(i,w,A,x,N,O,null),i.renderBufferDirect(x,null,N,O,w,null),w.onAfterShadow(i,w,A,x,N,O,null)}}let D=w.children;for(let N=0,L=D.length;N<L;N++)y(D[N],A,x,T,P)}function _(w){w.target.removeEventListener("dispose",_);for(let x in c){let T=c[x],P=w.target.uuid;P in T&&(T[P].dispose(),delete T[P])}}}function Sw(i,e){function t(){let k=!1,pe=new Ke,te=null,me=new Ke(0,0,0,0);return{setMask:function(Me){te!==Me&&!k&&(i.colorMask(Me,Me,Me,Me),te=Me)},setLocked:function(Me){k=Me},setClear:function(Me,ie,Be,Ie,Nt){Nt===!0&&(Me*=Ie,ie*=Ie,Be*=Ie),pe.set(Me,ie,Be,Ie),me.equals(pe)===!1&&(i.clearColor(Me,ie,Be,Ie),me.copy(pe))},reset:function(){k=!1,te=null,me.set(-1,0,0,0)}}}function n(){let k=!1,pe=!1,te=null,me=null,Me=null;return{setReversed:function(ie){if(pe!==ie){let Be=e.get("EXT_clip_control");ie?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),pe=ie;let Ie=Me;Me=null,this.setClear(Ie)}},getReversed:function(){return pe},setTest:function(ie){ie?K(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(ie){te!==ie&&!k&&(i.depthMask(ie),te=ie)},setFunc:function(ie){if(pe&&(ie=wm[ie]),me!==ie){switch(ie){case _l:i.depthFunc(i.NEVER);break;case Sl:i.depthFunc(i.ALWAYS);break;case Ml:i.depthFunc(i.LESS);break;case Dr:i.depthFunc(i.LEQUAL);break;case wl:i.depthFunc(i.EQUAL);break;case bl:i.depthFunc(i.GEQUAL);break;case El:i.depthFunc(i.GREATER);break;case Tl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=ie}},setLocked:function(ie){k=ie},setClear:function(ie){Me!==ie&&(Me=ie,pe&&(ie=1-ie),i.clearDepth(ie))},reset:function(){k=!1,te=null,me=null,Me=null,pe=!1}}}function s(){let k=!1,pe=null,te=null,me=null,Me=null,ie=null,Be=null,Ie=null,Nt=null;return{setTest:function(xt){k||(xt?K(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(xt){pe!==xt&&!k&&(i.stencilMask(xt),pe=xt)},setFunc:function(xt,hi,bi){(te!==xt||me!==hi||Me!==bi)&&(i.stencilFunc(xt,hi,bi),te=xt,me=hi,Me=bi)},setOp:function(xt,hi,bi){(ie!==xt||Be!==hi||Ie!==bi)&&(i.stencilOp(xt,hi,bi),ie=xt,Be=hi,Ie=bi)},setLocked:function(xt){k=xt},setClear:function(xt){Nt!==xt&&(i.clearStencil(xt),Nt=xt)},reset:function(){k=!1,pe=null,te=null,me=null,Me=null,ie=null,Be=null,Ie=null,Nt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},d={},h={},p=new WeakMap,g=[],v=null,f=!1,m=null,M=null,b=null,y=null,_=null,w=null,A=null,x=new qe(0,0,0),T=0,P=!1,R=null,D=null,N=null,L=null,O=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,z=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(G)[1]),U=z>=1):G.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),U=z>=2);let X=null,Z={},se=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),Pe=new Ke().fromArray(se),ye=new Ke().fromArray(ae);function Fe(k,pe,te,me){let Me=new Uint8Array(4),ie=i.createTexture();i.bindTexture(k,ie),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<te;Be++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(pe+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return ie}let $={};$[i.TEXTURE_2D]=Fe(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=Fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=Fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=Fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(i.DEPTH_TEST),a.setFunc(Dr),nt(!1),Dt($u),K(i.CULL_FACE),Je(ii);function K(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function ce(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function Te(k,pe){return h[k]!==pe?(i.bindFramebuffer(k,pe),h[k]=pe,k===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=pe),k===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function re(k,pe){let te=g,me=!1;if(k){te=p.get(pe),te===void 0&&(te=[],p.set(pe,te));let Me=k.textures;if(te.length!==Me.length||te[0]!==i.COLOR_ATTACHMENT0){for(let ie=0,Be=Me.length;ie<Be;ie++)te[ie]=i.COLOR_ATTACHMENT0+ie;te.length=Me.length,me=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,me=!0);me&&i.drawBuffers(te)}function ke(k){return v!==k?(i.useProgram(k),v=k,!0):!1}let gt={[Vt]:i.FUNC_ADD,[$p]:i.FUNC_SUBTRACT,[jp]:i.FUNC_REVERSE_SUBTRACT};gt[Zp]=i.MIN,gt[so]=i.MAX;let Xe={[Bn]:i.ZERO,[Gt]:i.ONE,[Kp]:i.SRC_COLOR,[Xs]:i.SRC_ALPHA,[nm]:i.SRC_ALPHA_SATURATE,[Ss]:i.DST_COLOR,[Qp]:i.DST_ALPHA,[Jp]:i.ONE_MINUS_SRC_COLOR,[Pi]:i.ONE_MINUS_SRC_ALPHA,[tm]:i.ONE_MINUS_DST_COLOR,[em]:i.ONE_MINUS_DST_ALPHA,[im]:i.CONSTANT_COLOR,[sm]:i.ONE_MINUS_CONSTANT_COLOR,[rm]:i.CONSTANT_ALPHA,[am]:i.ONE_MINUS_CONSTANT_ALPHA};function Je(k,pe,te,me,Me,ie,Be,Ie,Nt,xt){if(k===ii){f===!0&&(ce(i.BLEND),f=!1);return}if(f===!1&&(K(i.BLEND),f=!0),k!==Rn){if(k!==m||xt!==P){if((M!==Vt||_!==Vt)&&(i.blendEquation(i.FUNC_ADD),M=Vt,_=Vt),xt)switch(k){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ju:i.blendFunc(i.ONE,i.ONE);break;case Zu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ku:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",k);break}else switch(k){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ju:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zu:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ku:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",k);break}b=null,y=null,w=null,A=null,x.set(0,0,0),T=0,m=k,P=xt}return}Me=Me||pe,ie=ie||te,Be=Be||me,(pe!==M||Me!==_)&&(i.blendEquationSeparate(gt[pe],gt[Me]),M=pe,_=Me),(te!==b||me!==y||ie!==w||Be!==A)&&(i.blendFuncSeparate(Xe[te],Xe[me],Xe[ie],Xe[Be]),b=te,y=me,w=ie,A=Be),(Ie.equals(x)===!1||Nt!==T)&&(i.blendColor(Ie.r,Ie.g,Ie.b,Nt),x.copy(Ie),T=Nt),m=k,P=!1}function vt(k,pe){k.side===bt?ce(i.CULL_FACE):K(i.CULL_FACE);let te=k.side===$t;pe&&(te=!te),nt(te),k.blending===_s&&k.transparent===!1?Je(ii):Je(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let me=k.stencilWrite;o.setTest(me),me&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),rn(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(k){R!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),R=k)}function Dt(k){k!==qp?(K(i.CULL_FACE),k!==D&&(k===$u?i.cullFace(i.BACK):k===Xp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),D=k}function Jt(k){k!==N&&(U&&i.lineWidth(k),N=k)}function rn(k,pe,te){k?(K(i.POLYGON_OFFSET_FILL),(L!==pe||O!==te)&&(L=pe,O=te,a.getReversed()&&(pe=-pe),i.polygonOffset(pe,te))):ce(i.POLYGON_OFFSET_FILL)}function Ft(k){k?K(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function Wt(k){k===void 0&&(k=i.TEXTURE0+F-1),X!==k&&(i.activeTexture(k),X=k)}function H(k,pe,te){te===void 0&&(X===null?te=i.TEXTURE0+F-1:te=X);let me=Z[te];me===void 0&&(me={type:void 0,texture:void 0},Z[te]=me),(me.type!==k||me.texture!==pe)&&(X!==te&&(i.activeTexture(te),X=te),i.bindTexture(k,pe||$[k]),me.type=k,me.texture=pe)}function fn(){let k=Z[X];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function dt(){try{i.compressedTexImage2D(...arguments)}catch(k){Ve("WebGLState:",k)}}function I(){try{i.compressedTexImage3D(...arguments)}catch(k){Ve("WebGLState:",k)}}function S(){try{i.texSubImage2D(...arguments)}catch(k){Ve("WebGLState:",k)}}function V(){try{i.texSubImage3D(...arguments)}catch(k){Ve("WebGLState:",k)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(k){Ve("WebGLState:",k)}}function J(){try{i.compressedTexSubImage3D(...arguments)}catch(k){Ve("WebGLState:",k)}}function oe(){try{i.texStorage2D(...arguments)}catch(k){Ve("WebGLState:",k)}}function he(){try{i.texStorage3D(...arguments)}catch(k){Ve("WebGLState:",k)}}function Q(){try{i.texImage2D(...arguments)}catch(k){Ve("WebGLState:",k)}}function ne(){try{i.texImage3D(...arguments)}catch(k){Ve("WebGLState:",k)}}function de(k){return d[k]!==void 0?d[k]:i.getParameter(k)}function Ne(k,pe){d[k]!==pe&&(i.pixelStorei(k,pe),d[k]=pe)}function ge(k){Pe.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Pe.copy(k))}function fe(k){ye.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),ye.copy(k))}function Ue(k,pe){let te=c.get(pe);te===void 0&&(te=new WeakMap,c.set(pe,te));let me=te.get(k);me===void 0&&(me=i.getUniformBlockIndex(pe,k.name),te.set(k,me))}function ze(k,pe){let me=c.get(pe).get(k);l.get(pe)!==me&&(i.uniformBlockBinding(pe,me,k.__bindingPointIndex),l.set(pe,me))}function Ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},X=null,Z={},h={},p=new WeakMap,g=[],v=null,f=!1,m=null,M=null,b=null,y=null,_=null,w=null,A=null,x=new qe(0,0,0),T=0,P=!1,R=null,D=null,N=null,L=null,O=null,Pe.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:ce,bindFramebuffer:Te,drawBuffers:re,useProgram:ke,setBlending:Je,setMaterial:vt,setFlipSided:nt,setCullFace:Dt,setLineWidth:Jt,setPolygonOffset:rn,setScissorTest:Ft,activeTexture:Wt,bindTexture:H,unbindTexture:fn,compressedTexImage2D:dt,compressedTexImage3D:I,texImage2D:Q,texImage3D:ne,pixelStorei:Ne,getParameter:de,updateUBOMapping:Ue,uniformBlockBinding:ze,texStorage2D:oe,texStorage3D:he,texSubImage2D:S,texSubImage3D:V,compressedTexSubImage2D:Y,compressedTexSubImage3D:J,scissor:ge,viewport:fe,reset:Ze}}function Mw(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,u=new WeakMap,d=new Set,h,p=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(I,S){return g?new OffscreenCanvas(I,S):Nr("canvas")}function f(I,S,V){let Y=1,J=dt(I);if((J.width>V||J.height>V)&&(Y=V/Math.max(J.width,J.height)),Y<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let oe=Math.floor(Y*J.width),he=Math.floor(Y*J.height);h===void 0&&(h=v(oe,he));let Q=S?v(oe,he):h;return Q.width=oe,Q.height=he,Q.getContext("2d").drawImage(I,0,0,oe,he),He("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+oe+"x"+he+")."),Q}else return"data"in I&&He("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),I;return I}function m(I){return I.generateMipmaps}function M(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,S,V,Y,J,oe=!1){if(I!==null){if(i[I]!==void 0)return i[I];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let he;Y&&(he=e.get("EXT_texture_norm16"),he||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=S;if(S===i.RED&&(V===i.FLOAT&&(Q=i.R32F),V===i.HALF_FLOAT&&(Q=i.R16F),V===i.UNSIGNED_BYTE&&(Q=i.R8),V===i.UNSIGNED_SHORT&&he&&(Q=he.R16_EXT),V===i.SHORT&&he&&(Q=he.R16_SNORM_EXT)),S===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.R8UI),V===i.UNSIGNED_SHORT&&(Q=i.R16UI),V===i.UNSIGNED_INT&&(Q=i.R32UI),V===i.BYTE&&(Q=i.R8I),V===i.SHORT&&(Q=i.R16I),V===i.INT&&(Q=i.R32I)),S===i.RG&&(V===i.FLOAT&&(Q=i.RG32F),V===i.HALF_FLOAT&&(Q=i.RG16F),V===i.UNSIGNED_BYTE&&(Q=i.RG8),V===i.UNSIGNED_SHORT&&he&&(Q=he.RG16_EXT),V===i.SHORT&&he&&(Q=he.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RG8UI),V===i.UNSIGNED_SHORT&&(Q=i.RG16UI),V===i.UNSIGNED_INT&&(Q=i.RG32UI),V===i.BYTE&&(Q=i.RG8I),V===i.SHORT&&(Q=i.RG16I),V===i.INT&&(Q=i.RG32I)),S===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),V===i.UNSIGNED_INT&&(Q=i.RGB32UI),V===i.BYTE&&(Q=i.RGB8I),V===i.SHORT&&(Q=i.RGB16I),V===i.INT&&(Q=i.RGB32I)),S===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),V===i.UNSIGNED_INT&&(Q=i.RGBA32UI),V===i.BYTE&&(Q=i.RGBA8I),V===i.SHORT&&(Q=i.RGBA16I),V===i.INT&&(Q=i.RGBA32I)),S===i.RGB&&(V===i.UNSIGNED_SHORT&&he&&(Q=he.RGB16_EXT),V===i.SHORT&&he&&(Q=he.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),S===i.RGBA){let ne=oe?Va:rt.getTransfer(J);V===i.FLOAT&&(Q=i.RGBA32F),V===i.HALF_FLOAT&&(Q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Q=ne===_t?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&he&&(Q=he.RGBA16_EXT),V===i.SHORT&&he&&(Q=he.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function _(I,S){let V;return I?S===null||S===yi||S===Kr?V=i.DEPTH24_STENCIL8:S===Cn?V=i.DEPTH32F_STENCIL8:S===Zr&&(V=i.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===yi||S===Kr?V=i.DEPTH_COMPONENT24:S===Cn?V=i.DEPTH_COMPONENT32F:S===Zr&&(V=i.DEPTH_COMPONENT16),V}function w(I,S){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==je&&I.minFilter!==et?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function A(I){let S=I.target;S.removeEventListener("dispose",A),T(S),S.isVideoTexture&&u.delete(S),S.isHTMLTexture&&d.delete(S)}function x(I){let S=I.target;S.removeEventListener("dispose",x),R(S)}function T(I){let S=n.get(I);if(S.__webglInit===void 0)return;let V=I.source,Y=p.get(V);if(Y){let J=Y[S.__cacheKey];J.usedTimes--,J.usedTimes===0&&P(I),Object.keys(Y).length===0&&p.delete(V)}n.remove(I)}function P(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let V=I.source,Y=p.get(V);delete Y[S.__cacheKey],a.memory.textures--}function R(I){let S=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(S.__webglFramebuffer[Y]))for(let J=0;J<S.__webglFramebuffer[Y].length;J++)i.deleteFramebuffer(S.__webglFramebuffer[Y][J]);else i.deleteFramebuffer(S.__webglFramebuffer[Y]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Y])}else{if(Array.isArray(S.__webglFramebuffer))for(let Y=0;Y<S.__webglFramebuffer.length;Y++)i.deleteFramebuffer(S.__webglFramebuffer[Y]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Y=0;Y<S.__webglColorRenderbuffer.length;Y++)S.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Y]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let V=I.textures;for(let Y=0,J=V.length;Y<J;Y++){let oe=n.get(V[Y]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),a.memory.textures--),n.remove(V[Y])}n.remove(I)}let D=0;function N(){D=0}function L(){return D}function O(I){D=I}function F(){let I=D;return I>=s.maxTextures&&He("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,I}function U(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function z(I,S){let V=n.get(I);if(I.isVideoTexture&&H(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let Y=I.image;if(Y===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(V,I,S);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+S)}function G(I,S){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){ce(V,I,S);return}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+S)}function X(I,S){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){ce(V,I,S);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+S)}function Z(I,S){let V=n.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&V.__version!==I.version){Te(V,I,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+S)}let se={[mi]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[Al]:i.MIRRORED_REPEAT},ae={[je]:i.NEAREST,[cm]:i.NEAREST_MIPMAP_NEAREST,[ao]:i.NEAREST_MIPMAP_LINEAR,[et]:i.LINEAR,[ec]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},Pe={[fm]:i.NEVER,[xm]:i.ALWAYS,[pm]:i.LESS,[Bc]:i.LEQUAL,[mm]:i.EQUAL,[kc]:i.GEQUAL,[gm]:i.GREATER,[vm]:i.NOTEQUAL};function ye(I,S){if(S.type===Cn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===et||S.magFilter===ec||S.magFilter===ao||S.magFilter===Ii||S.minFilter===et||S.minFilter===ec||S.minFilter===ao||S.minFilter===Ii)&&He("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,se[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,se[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,se[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ae[S.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ae[S.minFilter]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Pe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===je||S.minFilter!==ao&&S.minFilter!==Ii||S.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Fe(I,S){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",A));let Y=S.source,J=p.get(Y);J===void 0&&(J={},p.set(Y,J));let oe=U(S);if(oe!==I.__cacheKey){J[oe]===void 0&&(J[oe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),J[oe].usedTimes++;let he=J[I.__cacheKey];he!==void 0&&(J[I.__cacheKey].usedTimes--,he.usedTimes===0&&P(S)),I.__cacheKey=oe,I.__webglTexture=J[oe].texture}return V}function $(I,S,V){return Math.floor(Math.floor(I/V)/S)}function K(I,S,V,Y){let oe=I.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,V,Y,S.data);else{oe.sort((Ne,ge)=>Ne.start-ge.start);let he=0;for(let Ne=1;Ne<oe.length;Ne++){let ge=oe[he],fe=oe[Ne],Ue=ge.start+ge.count,ze=$(fe.start,S.width,4),Ze=$(ge.start,S.width,4);fe.start<=Ue+1&&ze===Ze&&$(fe.start+fe.count-1,S.width,4)===ze?ge.count=Math.max(ge.count,fe.start+fe.count-ge.start):(++he,oe[he]=fe)}oe.length=he+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),ne=t.getParameter(i.UNPACK_SKIP_PIXELS),de=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Ne=0,ge=oe.length;Ne<ge;Ne++){let fe=oe[Ne],Ue=Math.floor(fe.start/4),ze=Math.ceil(fe.count/4),Ze=Ue%S.width,k=Math.floor(Ue/S.width),pe=ze,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ze),t.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,Ze,k,pe,te,V,Y,S.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,de)}}function ce(I,S,V){let Y=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Y=i.TEXTURE_3D);let J=Fe(I,S),oe=S.source;t.bindTexture(Y,I.__webglTexture,i.TEXTURE0+V);let he=n.get(oe);if(oe.version!==he.__version||J===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let te=rt.getPrimaries(rt.workingColorSpace),me=S.colorSpace===_i?null:rt.getPrimaries(S.colorSpace),Me=S.colorSpace===_i||te===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ne=f(S.image,!1,s.maxTextureSize);ne=fn(S,ne);let de=r.convert(S.format,S.colorSpace),Ne=r.convert(S.type),ge=y(S.internalFormat,de,Ne,S.normalized,S.colorSpace,S.isVideoTexture);ye(Y,S);let fe,Ue=S.mipmaps,ze=S.isVideoTexture!==!0,Ze=he.__version===void 0||J===!0,k=oe.dataReady,pe=w(S,ne);if(S.isDepthTexture)ge=_(S.format===ws,S.type),Ze&&(ze?t.texStorage2D(i.TEXTURE_2D,1,ge,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,ge,ne.width,ne.height,0,de,Ne,null));else if(S.isDataTexture)if(Ue.length>0){ze&&Ze&&t.texStorage2D(i.TEXTURE_2D,pe,ge,Ue[0].width,Ue[0].height);for(let te=0,me=Ue.length;te<me;te++)fe=Ue[te],ze?k&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,fe.width,fe.height,de,Ne,fe.data):t.texImage2D(i.TEXTURE_2D,te,ge,fe.width,fe.height,0,de,Ne,fe.data);S.generateMipmaps=!1}else ze?(Ze&&t.texStorage2D(i.TEXTURE_2D,pe,ge,ne.width,ne.height),k&&K(S,ne,de,Ne)):t.texImage2D(i.TEXTURE_2D,0,ge,ne.width,ne.height,0,de,Ne,ne.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ze&&Ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ge,Ue[0].width,Ue[0].height,ne.depth);for(let te=0,me=Ue.length;te<me;te++)if(fe=Ue[te],S.format!==nn)if(de!==null)if(ze){if(k)if(S.layerUpdates.size>0){let Me=md(fe.width,fe.height,S.format,S.type);for(let ie of S.layerUpdates){let Be=fe.data.subarray(ie*Me/fe.data.BYTES_PER_ELEMENT,(ie+1)*Me/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,ie,fe.width,fe.height,1,de,Be)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,fe.width,fe.height,ne.depth,de,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,ge,fe.width,fe.height,ne.depth,0,fe.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?k&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,fe.width,fe.height,ne.depth,de,Ne,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,ge,fe.width,fe.height,ne.depth,0,de,Ne,fe.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ze&&Ze&&t.texStorage2D(i.TEXTURE_2D,pe,ge,Ue[0].width,Ue[0].height);for(let te=0,me=Ue.length;te<me;te++)fe=Ue[te],S.format!==nn?de!==null?ze?k&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,fe.width,fe.height,de,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,te,ge,fe.width,fe.height,0,fe.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?k&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,fe.width,fe.height,de,Ne,fe.data):t.texImage2D(i.TEXTURE_2D,te,ge,fe.width,fe.height,0,de,Ne,fe.data)}else if(S.isDataArrayTexture)if(ze){if(Ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ge,ne.width,ne.height,ne.depth),k)if(S.layerUpdates.size>0){let te=md(ne.width,ne.height,S.format,S.type);for(let me of S.layerUpdates){let Me=ne.data.subarray(me*te/ne.data.BYTES_PER_ELEMENT,(me+1)*te/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,ne.width,ne.height,1,de,Ne,Me)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,de,Ne,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ge,ne.width,ne.height,ne.depth,0,de,Ne,ne.data);else if(S.isData3DTexture)ze?(Ze&&t.texStorage3D(i.TEXTURE_3D,pe,ge,ne.width,ne.height,ne.depth),k&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,de,Ne,ne.data)):t.texImage3D(i.TEXTURE_3D,0,ge,ne.width,ne.height,ne.depth,0,de,Ne,ne.data);else if(S.isFramebufferTexture){if(Ze)if(ze)t.texStorage2D(i.TEXTURE_2D,pe,ge,ne.width,ne.height);else{let te=ne.width,me=ne.height;for(let Me=0;Me<pe;Me++)t.texImage2D(i.TEXTURE_2D,Me,ge,te,me,0,de,Ne,null),te>>=1,me>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let te=i.canvas;if(te.hasAttribute("layoutsubtree")||te.setAttribute("layoutsubtree","true"),ne.parentNode!==te){te.appendChild(ne),d.add(S),te.onpaint=me=>{let Me=me.changedElements;for(let ie of d)Me.includes(ie.image)&&(ie.needsUpdate=!0)},te.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ne);else{let Me=i.RGBA,ie=i.RGBA,Be=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Me,ie,Be,ne)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ue.length>0){if(ze&&Ze){let te=dt(Ue[0]);t.texStorage2D(i.TEXTURE_2D,pe,ge,te.width,te.height)}for(let te=0,me=Ue.length;te<me;te++)fe=Ue[te],ze?k&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,de,Ne,fe):t.texImage2D(i.TEXTURE_2D,te,ge,de,Ne,fe);S.generateMipmaps=!1}else if(ze){if(Ze){let te=dt(ne);t.texStorage2D(i.TEXTURE_2D,pe,ge,te.width,te.height)}k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,Ne,ne)}else t.texImage2D(i.TEXTURE_2D,0,ge,de,Ne,ne);m(S)&&M(Y),he.__version=oe.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Te(I,S,V){if(S.image.length!==6)return;let Y=Fe(I,S),J=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+V);let oe=n.get(J);if(J.version!==oe.__version||Y===!0){t.activeTexture(i.TEXTURE0+V);let he=rt.getPrimaries(rt.workingColorSpace),Q=S.colorSpace===_i?null:rt.getPrimaries(S.colorSpace),ne=S.colorSpace===_i||he===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let de=S.isCompressedTexture||S.image[0].isCompressedTexture,Ne=S.image[0]&&S.image[0].isDataTexture,ge=[];for(let ie=0;ie<6;ie++)!de&&!Ne?ge[ie]=f(S.image[ie],!0,s.maxCubemapSize):ge[ie]=Ne?S.image[ie].image:S.image[ie],ge[ie]=fn(S,ge[ie]);let fe=ge[0],Ue=r.convert(S.format,S.colorSpace),ze=r.convert(S.type),Ze=y(S.internalFormat,Ue,ze,S.normalized,S.colorSpace),k=S.isVideoTexture!==!0,pe=oe.__version===void 0||Y===!0,te=J.dataReady,me=w(S,fe);ye(i.TEXTURE_CUBE_MAP,S);let Me;if(de){k&&pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Ze,fe.width,fe.height);for(let ie=0;ie<6;ie++){Me=ge[ie].mipmaps;for(let Be=0;Be<Me.length;Be++){let Ie=Me[Be];S.format!==nn?Ue!==null?k?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be,0,0,Ie.width,Ie.height,Ue,Ie.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be,Ze,Ie.width,Ie.height,0,Ie.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be,0,0,Ie.width,Ie.height,Ue,ze,Ie.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be,Ze,Ie.width,Ie.height,0,Ue,ze,Ie.data)}}}else{if(Me=S.mipmaps,k&&pe){Me.length>0&&me++;let ie=dt(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Ze,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(Ne){k?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ge[ie].width,ge[ie].height,Ue,ze,ge[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ze,ge[ie].width,ge[ie].height,0,Ue,ze,ge[ie].data);for(let Be=0;Be<Me.length;Be++){let Nt=Me[Be].image[ie].image;k?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be+1,0,0,Nt.width,Nt.height,Ue,ze,Nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be+1,Ze,Nt.width,Nt.height,0,Ue,ze,Nt.data)}}else{k?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ue,ze,ge[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ze,Ue,ze,ge[ie]);for(let Be=0;Be<Me.length;Be++){let Ie=Me[Be];k?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be+1,0,0,Ue,ze,Ie.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be+1,Ze,Ue,ze,Ie.image[ie])}}}m(S)&&M(i.TEXTURE_CUBE_MAP),oe.__version=J.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function re(I,S,V,Y,J,oe){let he=r.convert(V.format,V.colorSpace),Q=r.convert(V.type),ne=y(V.internalFormat,he,Q,V.normalized,V.colorSpace),de=n.get(S),Ne=n.get(V);if(Ne.__renderTarget=S,!de.__hasExternalTextures){let ge=Math.max(1,S.width>>oe),fe=Math.max(1,S.height>>oe);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,oe,ne,ge,fe,S.depth,0,he,Q,null):t.texImage2D(J,oe,ne,ge,fe,0,he,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Wt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,J,Ne.__webglTexture,0,Ft(S)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,J,Ne.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(I,S,V){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let Y=S.depthTexture,J=Y&&Y.isDepthTexture?Y.type:null,oe=_(S.stencilBuffer,J),he=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Wt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(S),oe,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(S),oe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,oe,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,I)}else{let Y=S.textures;for(let J=0;J<Y.length;J++){let oe=Y[J],he=r.convert(oe.format,oe.colorSpace),Q=r.convert(oe.type),ne=y(oe.internalFormat,he,Q,oe.normalized,oe.colorSpace);Wt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(S),ne,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(S),ne,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ne,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(I,S,V){let Y=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(S.depthTexture);if(J.__renderTarget=S,(!J.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Y){if(J.__webglInit===void 0&&(J.__webglInit=!0,S.depthTexture.addEventListener("dispose",A)),J.__webglTexture===void 0){J.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),ye(i.TEXTURE_CUBE_MAP,S.depthTexture);let de=r.convert(S.depthTexture.format),Ne=r.convert(S.depthTexture.type),ge;S.depthTexture.format===Ri?ge=i.DEPTH_COMPONENT24:S.depthTexture.format===ws&&(ge=i.DEPTH24_STENCIL8);for(let fe=0;fe<6;fe++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ge,S.width,S.height,0,de,Ne,null)}}else z(S.depthTexture,0);let oe=J.__webglTexture,he=Ft(S),Q=Y?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,ne=S.depthTexture.format===ws?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ri)Wt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,Q,oe,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,ne,Q,oe,0);else if(S.depthTexture.format===ws)Wt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,Q,oe,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,ne,Q,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xe(I){let S=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let Y=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Y){let J=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Y.removeEventListener("dispose",J)};Y.addEventListener("dispose",J),S.__depthDisposeCallback=J}S.__boundDepthTexture=Y}if(I.depthTexture&&!S.__autoAllocateDepthBuffer)if(V)for(let Y=0;Y<6;Y++)gt(S.__webglFramebuffer[Y],I,Y);else{let Y=I.texture.mipmaps;Y&&Y.length>0?gt(S.__webglFramebuffer[0],I,0):gt(S.__webglFramebuffer,I,0)}else if(V){S.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Y]),S.__webglDepthbuffer[Y]===void 0)S.__webglDepthbuffer[Y]=i.createRenderbuffer(),ke(S.__webglDepthbuffer[Y],I,!1);else{let J=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=S.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,oe)}}else{let Y=I.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ke(S.__webglDepthbuffer,I,!1);else{let J=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,oe)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(I,S,V){let Y=n.get(I);S!==void 0&&re(Y.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Xe(I)}function vt(I){let S=I.texture,V=n.get(I),Y=n.get(S);I.addEventListener("dispose",x);let J=I.textures,oe=I.isWebGLCubeRenderTarget===!0,he=J.length>1;if(he||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=S.version,a.memory.textures++),oe){V.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer[Q]=[];for(let ne=0;ne<S.mipmaps.length;ne++)V.__webglFramebuffer[Q][ne]=i.createFramebuffer()}else V.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer=[];for(let Q=0;Q<S.mipmaps.length;Q++)V.__webglFramebuffer[Q]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(he)for(let Q=0,ne=J.length;Q<ne;Q++){let de=n.get(J[Q]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Wt(I)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Q=0;Q<J.length;Q++){let ne=J[Q];V.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Q]);let de=r.convert(ne.format,ne.colorSpace),Ne=r.convert(ne.type),ge=y(ne.internalFormat,de,Ne,ne.normalized,ne.colorSpace,I.isXRRenderTarget===!0),fe=Ft(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,ge,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,V.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ke(V.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),ye(i.TEXTURE_CUBE_MAP,S);for(let Q=0;Q<6;Q++)if(S.mipmaps&&S.mipmaps.length>0)for(let ne=0;ne<S.mipmaps.length;ne++)re(V.__webglFramebuffer[Q][ne],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ne);else re(V.__webglFramebuffer[Q],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);m(S)&&M(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(he){for(let Q=0,ne=J.length;Q<ne;Q++){let de=J[Q],Ne=n.get(de),ge=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ge=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,Ne.__webglTexture),ye(ge,de),re(V.__webglFramebuffer,I,de,i.COLOR_ATTACHMENT0+Q,ge,0),m(de)&&M(ge)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,Y.__webglTexture),ye(Q,S),S.mipmaps&&S.mipmaps.length>0)for(let ne=0;ne<S.mipmaps.length;ne++)re(V.__webglFramebuffer[ne],I,S,i.COLOR_ATTACHMENT0,Q,ne);else re(V.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,Q,0);m(S)&&M(Q),t.unbindTexture()}I.depthBuffer&&Xe(I)}function nt(I){let S=I.textures;for(let V=0,Y=S.length;V<Y;V++){let J=S[V];if(m(J)){let oe=b(I),he=n.get(J).__webglTexture;t.bindTexture(oe,he),M(oe),t.unbindTexture()}}}let Dt=[],Jt=[];function rn(I){if(I.samples>0){if(Wt(I)===!1){let S=I.textures,V=I.width,Y=I.height,J=i.COLOR_BUFFER_BIT,oe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(I),Q=S.length>1;if(Q)for(let de=0;de<S.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer);let ne=I.texture.mipmaps;ne&&ne.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let de=0;de<S.length;de++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[de]);let Ne=n.get(S[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ne,0)}i.blitFramebuffer(0,0,V,Y,0,0,V,Y,J,i.NEAREST),l===!0&&(Dt.length=0,Jt.length=0,Dt.push(i.COLOR_ATTACHMENT0+de),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&(Dt.push(oe),Jt.push(oe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Jt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Dt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let de=0;de<S.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,he.__webglColorRenderbuffer[de]);let Ne=n.get(S[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,Ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ft(I){return Math.min(s.maxSamples,I.samples)}function Wt(I){let S=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function H(I){let S=a.render.frame;u.get(I)!==S&&(u.set(I,S),I.update())}function fn(I,S){let V=I.colorSpace,Y=I.format,J=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==za&&V!==_i&&(rt.getTransfer(V)===_t?(Y!==nn||J!==_n)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",V)),S}function dt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=N,this.getTextureUnits=L,this.setTextureUnits=O,this.setTexture2D=z,this.setTexture2DArray=G,this.setTexture3D=X,this.setTextureCube=Z,this.rebindTextures=Je,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=rn,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=re,this.useMultisampledRTT=Wt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function ww(i,e){function t(n,s=_i){let r,a=rt.getTransfer(s);if(n===_n)return i.UNSIGNED_BYTE;if(n===nc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ic)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ld)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===oo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ad)return i.BYTE;if(n===od)return i.SHORT;if(n===Zr)return i.UNSIGNED_SHORT;if(n===tc)return i.INT;if(n===yi)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===ht)return i.HALF_FLOAT;if(n===cd)return i.ALPHA;if(n===lo)return i.RGB;if(n===nn)return i.RGBA;if(n===Ri)return i.DEPTH_COMPONENT;if(n===ws)return i.DEPTH_STENCIL;if(n===Pn)return i.RED;if(n===sc)return i.RED_INTEGER;if(n===qt)return i.RG;if(n===rc)return i.RG_INTEGER;if(n===ac)return i.RGBA_INTEGER;if(n===co||n===ho||n===uo||n===fo)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oc||n===lc||n===cc||n===hc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uc||n===dc||n===fc||n===pc||n===mc||n===po||n===gc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===uc||n===dc)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===pc)return r.COMPRESSED_R11_EAC;if(n===mc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===po)return r.COMPRESSED_RG11_EAC;if(n===gc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===vc||n===xc||n===yc||n===_c||n===Sc||n===Mc||n===wc||n===bc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_c)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ec)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ac)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ic||n===Lc||n===Dc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ic)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fc||n===Nc||n===mo||n===Uc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var bw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ew=`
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

}`,Cd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Za(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Fn({vertexShader:bw,fragmentShader:Ew,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new we(new mt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pd=class extends gi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,g=null,v=typeof XRWebGLBinding<"u",f=new Cd,m={},M=t.getContextAttributes(),b=null,y=null,_=[],w=[],A=new ee,x=null,T=null,P=new gn;P.viewport=new Ke;let R=new gn;R.viewport=new Ke;let D=[P,R],N=new Zl,L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let K=_[$];return K===void 0&&(K=new Hr,_[$]=K),K.getTargetRaySpace()},this.getControllerGrip=function($){let K=_[$];return K===void 0&&(K=new Hr,_[$]=K),K.getGripSpace()},this.getHand=function($){let K=_[$];return K===void 0&&(K=new Hr,_[$]=K),K.getHandSpace()};function F($){let K=w.indexOf($.inputSource);if(K===-1)return;let ce=_[K];ce!==void 0&&(ce.update($.inputSource,$.frame,c||a),ce.dispatchEvent({type:$.type,data:$.inputSource}))}function U(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",z);for(let $=0;$<_.length;$++){let K=w[$];K!==null&&(w[$]=null,_[$].disconnect(K))}L=null,O=null,f.reset();for(let $ in m)delete m[$];if(e.setRenderTarget(b),p=null,h=null,d=null,s=null,y=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(A.width,A.height,!1),T!==null){let $=T.camera;$.fov=T.fov,$.zoom=T.zoom,$.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",U),s.addEventListener("inputsourceschange",z),M.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,Te=null,re=null;M.depth&&(re=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=M.stencil?ws:Ri,Te=M.stencil?Kr:yi);let ke={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ke),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Oe(h.textureWidth,h.textureHeight,{format:nn,type:_n,depthTexture:new On(h.textureWidth,h.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ce={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Oe(p.framebufferWidth,p.framebufferHeight,{format:nn,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Fe.setContext(s),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function z($){for(let K=0;K<$.removed.length;K++){let ce=$.removed[K],Te=w.indexOf(ce);Te>=0&&(w[Te]=null,_[Te].disconnect(ce))}for(let K=0;K<$.added.length;K++){let ce=$.added[K],Te=w.indexOf(ce);if(Te===-1){for(let ke=0;ke<_.length;ke++)if(ke>=w.length){w.push(ce),Te=ke;break}else if(w[ke]===null){w[ke]=ce,Te=ke;break}if(Te===-1)break}let re=_[Te];re&&re.connect(ce)}}let G=new C,X=new C;function Z($,K,ce){G.setFromMatrixPosition(K.matrixWorld),X.setFromMatrixPosition(ce.matrixWorld);let Te=G.distanceTo(X),re=K.projectionMatrix.elements,ke=ce.projectionMatrix.elements,gt=re[14]/(re[10]-1),Xe=re[14]/(re[10]+1),Je=(re[9]+1)/re[5],vt=(re[9]-1)/re[5],nt=(re[8]-1)/re[0],Dt=(ke[8]+1)/ke[0],Jt=gt*nt,rn=gt*Dt,Ft=Te/(-nt+Dt),Wt=Ft*-nt;if(K.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Wt),$.translateZ(Ft),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),re[10]===-1)$.projectionMatrix.copy(K.projectionMatrix),$.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let H=gt+Ft,fn=Xe+Ft,dt=Jt-Wt,I=rn+(Te-Wt),S=Je*Xe/fn*H,V=vt*Xe/fn*H;$.projectionMatrix.makePerspective(dt,I,S,V,H,fn),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function se($,K){K===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(K.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let K=$.near,ce=$.far;f.texture!==null&&(f.depthNear>0&&(K=f.depthNear),f.depthFar>0&&(ce=f.depthFar)),N.near=R.near=P.near=K,N.far=R.far=P.far=ce,(L!==N.near||O!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),L=N.near,O=N.far),N.layers.mask=$.layers.mask|6,P.layers.mask=N.layers.mask&-5,R.layers.mask=N.layers.mask&-3;let Te=$.parent,re=N.cameras;se(N,Te);for(let ke=0;ke<re.length;ke++)se(re[ke],Te);re.length===2?Z(N,P,R):N.projectionMatrix.copy(P.projectionMatrix),T===null&&$.isPerspectiveCamera&&(T={camera:$,fov:$.fov,zoom:$.zoom}),ae($,N,Te)};function ae($,K,ce){ce===null?$.matrix.copy(K.matrixWorld):($.matrix.copy(ce.matrixWorld),$.matrix.invert(),$.matrix.multiply(K.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(K.projectionMatrix),$.projectionMatrixInverse.copy(K.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Or*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function($){l=$,h!==null&&(h.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(N)},this.getCameraTexture=function($){return m[$]};let Pe=null;function ye($,K){if(u=K.getViewerPose(c||a),g=K,u!==null){let ce=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Te=!1;ce.length!==N.cameras.length&&(N.cameras.length=0,Te=!0);for(let Xe=0;Xe<ce.length;Xe++){let Je=ce[Xe],vt=null;if(p!==null)vt=p.getViewport(Je);else{let Dt=d.getViewSubImage(h,Je);vt=Dt.viewport,Xe===0&&(e.setRenderTargetTextures(y,Dt.colorTexture,Dt.depthStencilTexture),e.setRenderTarget(y))}let nt=D[Xe];nt===void 0&&(nt=new gn,nt.layers.enable(Xe),nt.viewport=new Ke,D[Xe]=nt),nt.matrix.fromArray(Je.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Je.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(vt.x,vt.y,vt.width,vt.height),Xe===0&&(N.matrix.copy(nt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Te===!0&&N.cameras.push(nt)}let re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let Xe=d.getDepthInformation(ce[0]);Xe&&Xe.isValid&&Xe.texture&&f.init(Xe,s.renderState)}if(re&&re.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let Xe=0;Xe<ce.length;Xe++){let Je=ce[Xe].camera;if(Je){let vt=m[Je];vt||(vt=new Za,m[Je]=vt);let nt=d.getCameraImage(Je);vt.sourceTexture=nt}}}}for(let ce=0;ce<_.length;ce++){let Te=w[ce],re=_[ce];Te!==null&&re!==void 0&&re.update(Te,K,c||a)}Pe&&Pe($,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let Fe=new jm;Fe.setAnimationLoop(ye),this.setAnimationLoop=function($){Pe=$},this.dispose=function(){}}},Tw=new Ge,tg=new We;tg.set(-1,0,0,0,1,0,0,0,1);function Aw(i,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,dd(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,M,b,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),d(f,m)):m.isMeshPhongMaterial?(r(f,m),u(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),h(f,m),m.isMeshPhysicalMaterial&&p(f,m,y)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),v(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,M,b):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===$t&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===$t&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let M=e.get(m),b=M.envMap,y=M.envMapRotation;b&&(f.envMap.value=b,f.envMapRotation.value.setFromMatrix4(Tw.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(tg),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,M,b){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*M,f.scale.value=b*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function u(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function d(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function h(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,M){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$t&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function v(f,m){let M=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rw(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let w=_.program;n.uniformBlockBinding(y,w)}function c(y,_){let w=s[y.id];w===void 0&&(f(y),w=u(y),s[y.id]=w,y.addEventListener("dispose",M));let A=_.program;n.updateUBOMapping(y,A);let x=e.render.frame;r[y.id]!==x&&(h(y),r[y.id]=x)}function u(y){let _=d();y.__bindingPointIndex=_;let w=i.createBuffer(),A=y.__size,x=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,A,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,w),w}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return Ve("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let _=s[y.id],w=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let x=0,T=w.length;x<T;x++){let P=w[x];if(Array.isArray(P))for(let R=0,D=P.length;R<D;R++)p(P[R],x,R,A);else p(P,x,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,_,w,A){if(v(y,_,w,A)===!0){let x=y.__offset,T=y.value;if(Array.isArray(T)){let P=0;for(let R=0;R<T.length;R++){let D=T[R],N=m(D);g(D,y.__data,P),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(P+=N.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(T,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,y.__data)}}function g(y,_,w){typeof y=="number"||typeof y=="boolean"?_[0]=y:y.isMatrix3?(_[0]=y.elements[0],_[1]=y.elements[1],_[2]=y.elements[2],_[3]=0,_[4]=y.elements[3],_[5]=y.elements[4],_[6]=y.elements[5],_[7]=0,_[8]=y.elements[6],_[9]=y.elements[7],_[10]=y.elements[8],_[11]=0):ArrayBuffer.isView(y)?_.set(new y.constructor(y.buffer,y.byteOffset,_.length)):y.toArray(_,w)}function v(y,_,w,A){let x=y.value,T=_+"_"+w;if(A[T]===void 0)return typeof x=="number"||typeof x=="boolean"?A[T]=x:ArrayBuffer.isView(x)?A[T]=x.slice():A[T]=x.clone(),!0;{let P=A[T];if(typeof x=="number"||typeof x=="boolean"){if(P!==x)return A[T]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(P.equals(x)===!1)return P.copy(x),!0}}return!1}function f(y){let _=y.uniforms,w=0,A=16;for(let T=0,P=_.length;T<P;T++){let R=Array.isArray(_[T])?_[T]:[_[T]];for(let D=0,N=R.length;D<N;D++){let L=R[D],O=Array.isArray(L.value)?L.value:[L.value];for(let F=0,U=O.length;F<U;F++){let z=O[F],G=m(z),X=w%A,Z=X%G.boundary,se=X+Z;w+=Z,se!==0&&A-se<G.storage&&(w+=A-se),L.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=w,w+=G.storage}}}let x=w%A;return x>0&&(w+=A-x),y.__size=w,y.__cache={},this}function m(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):He("WebGLRenderer: Unsupported uniform value type.",y),_}function M(y){let _=y.target;_.removeEventListener("dispose",M);let w=a.indexOf(_.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function b(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:b}}var Cw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function Pw(){return Li===null&&(Li=new Un(Cw,16,16,qt,ht),Li.name="DFG_LUT",Li.minFilter=et,Li.magFilter=et,Li.wrapS=Yn,Li.wrapT=Yn,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var Wc=class{constructor(e={}){let{canvas:t=_m(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:p=_n}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=p,f=new Set([ac,rc,sc]),m=new Set([_n,yi,Zr,Kr,nc,ic]),M=new Uint32Array(4),b=new Int32Array(4),y=new C,_=null,w=null,A=[],x=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,R=!1,D=null,N=null,L=null,O=null;this._outputColorSpace=Xn;let F=0,U=0,z=null,G=-1,X=null,Z=new Ke,se=new Ke,ae=null,Pe=new qe(0),ye=0,Fe=t.width,$=t.height,K=1,ce=null,Te=null,re=new Ke(0,0,Fe,$),ke=new Ke(0,0,Fe,$),gt=!1,Xe=new ms,Je=!1,vt=!1,nt=new Ge,Dt=new C,Jt=new Ke,rn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ft=!1;function Wt(){return z===null?K:1}let H=n;function fn(E,B){return t.getContext(E,B)}let dt,I,S,V,Y,J,oe,he,Q,ne,de,Ne,ge,fe,Ue,ze,Ze,k,pe,te,me,Me,ie;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",Nt,!1),t.addEventListener("webglcontextrestored",xt,!1),t.addEventListener("webglcontextcreationerror",hi,!1),H===null){let B="webgl2";if(H=fn(B,E),H===null)throw fn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(E){throw t.removeEventListener("webglcontextlost",Nt,!1),t.removeEventListener("webglcontextrestored",xt,!1),t.removeEventListener("webglcontextcreationerror",hi,!1),Ve("WebGLRenderer: "+E.message),E}function Be(){dt=new OS(H),dt.init(),me=new ww(H,dt),I=new AS(H,dt,e,me),S=new Sw(H,dt),I.reversedDepthBuffer&&h&&S.buffers.depth.setReversed(!0),N=H.createFramebuffer(),L=H.createFramebuffer(),O=H.createFramebuffer(),V=new HS(H),Y=new ow,J=new Mw(H,dt,S,Y,I,me,V),oe=new US(P),he=new Vx(H),Me=new ES(H,he),Q=new BS(H,he,V,Me),ne=new VS(H,Q,he,Me,V),k=new zS(H,I,J),Ue=new RS(Y),de=new aw(P,oe,dt,I,Me,Ue),Ne=new Aw(P,Y),ge=new cw,fe=new mw(dt),Ze=new bS(P,oe,S,ne,g,l),ze=new _w(P,ne,I),ie=new Rw(H,V,I,S),pe=new TS(H,dt,V),te=new kS(H,dt,V),V.programs=de.programs,P.capabilities=I,P.extensions=dt,P.properties=Y,P.renderLists=ge,P.shadowMap=ze,P.state=S,P.info=V}v!==_n&&(T=new WS(v,t.width,t.height,o,s,r));let Ie=new Pd(P,H);this.xr=Ie,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let E=dt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=dt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(E){E!==void 0&&(K=E,this.setSize(Fe,$,!1))},this.getSize=function(E){return E.set(Fe,$)},this.setSize=function(E,B,j=!0){if(Ie.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}Fe=E,$=B,t.width=Math.floor(E*K),t.height=Math.floor(B*K),j===!0&&(t.style.width=E+"px",t.style.height=B+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(Fe*K,$*K).floor()},this.setDrawingBufferSize=function(E,B,j){Fe=E,$=B,K=j,t.width=Math.floor(E*j),t.height=Math.floor(B*j),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(v===_n){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Z)},this.getViewport=function(E){return E.copy(re)},this.setViewport=function(E,B,j,W){E.isVector4?re.set(E.x,E.y,E.z,E.w):re.set(E,B,j,W),S.viewport(Z.copy(re).multiplyScalar(K).round())},this.getScissor=function(E){return E.copy(ke)},this.setScissor=function(E,B,j,W){E.isVector4?ke.set(E.x,E.y,E.z,E.w):ke.set(E,B,j,W),S.scissor(se.copy(ke).multiplyScalar(K).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(E){S.setScissorTest(gt=E)},this.setOpaqueSort=function(E){ce=E},this.setTransparentSort=function(E){Te=E},this.getClearColor=function(E){return E.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,j=!0){let W=0;if(E){let q=!1;if(z!==null){let _e=z.texture.format;q=f.has(_e)}if(q){let _e=z.texture.type,Ee=m.has(_e),xe=Ze.getClearColor(),Re=Ze.getClearAlpha(),De=xe.r,Qe=xe.g,st=xe.b;Ee?(M[0]=De,M[1]=Qe,M[2]=st,M[3]=Re,H.clearBufferuiv(H.COLOR,0,M)):(b[0]=De,b[1]=Qe,b[2]=st,b[3]=Re,H.clearBufferiv(H.COLOR,0,b))}else W|=H.COLOR_BUFFER_BIT}B&&(W|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(W|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&H.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),D=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Nt,!1),t.removeEventListener("webglcontextrestored",xt,!1),t.removeEventListener("webglcontextcreationerror",hi,!1),Ze.dispose(),ge.dispose(),fe.dispose(),Y.dispose(),oe.dispose(),ne.dispose(),Me.dispose(),ie.dispose(),de.dispose(),Ie.dispose(),Ie.removeEventListener("sessionstart",Kf),Ie.removeEventListener("sessionend",Jf),Bs.stop()};function Nt(E){E.preventDefault(),hd("WebGLRenderer: Context Lost."),R=!0}function xt(){hd("WebGLRenderer: Context Restored."),R=!1;let E=V.autoReset,B=ze.enabled,j=ze.autoUpdate,W=ze.needsUpdate,q=ze.type;Be(),V.autoReset=E,ze.enabled=B,ze.autoUpdate=j,ze.needsUpdate=W,ze.type=q}function hi(E){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function bi(E){let B=E.target;B.removeEventListener("dispose",bi),Bv(B)}function Bv(E){kv(E),Y.remove(E)}function kv(E){let B=Y.get(E).programs;B!==void 0&&(B.forEach(function(j){de.releaseProgram(j)}),E.isShaderMaterial&&de.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,j,W,q,_e){B===null&&(B=rn);let Ee=q.isMesh&&q.matrixWorld.determinantAffine()<0,xe=Vv(E,B,j,W,q);S.setMaterial(W,Ee);let Re=j.index,De=1;if(W.wireframe===!0){if(Re=Q.getWireframeAttribute(j),Re===void 0)return;De=2}let Qe=j.drawRange,st=j.attributes.position,Ce=Qe.start*De,yt=(Qe.start+Qe.count)*De;_e!==null&&(Ce=Math.max(Ce,_e.start*De),yt=Math.min(yt,(_e.start+_e.count)*De)),Re!==null?(Ce=Math.max(Ce,0),yt=Math.min(yt,Re.count)):st!=null&&(Ce=Math.max(Ce,0),yt=Math.min(yt,st.count));let Qt=yt-Ce;if(Qt<0||Qt===1/0)return;Me.setup(q,W,xe,j,Re);let kt,Pt=pe;if(Re!==null&&(kt=he.get(Re),Pt=te,Pt.setIndex(kt)),q.isMesh)W.wireframe===!0?(S.setLineWidth(W.wireframeLinewidth*Wt()),Pt.setMode(H.LINES)):Pt.setMode(H.TRIANGLES);else if(q.isLine){let En=W.linewidth;En===void 0&&(En=1),S.setLineWidth(En*Wt()),q.isLineSegments?Pt.setMode(H.LINES):q.isLineLoop?Pt.setMode(H.LINE_LOOP):Pt.setMode(H.LINE_STRIP)}else q.isPoints?Pt.setMode(H.POINTS):q.isSprite&&Pt.setMode(H.TRIANGLES);if(q.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))Pt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let En=q._multiDrawStarts,be=q._multiDrawCounts,Ln=q._multiDrawCount,ut=Re?he.get(Re).bytesPerElement:1,ei=Y.get(W).currentProgram.getUniforms();for(let Ei=0;Ei<Ln;Ei++)ei.setValue(H,"_gl_DrawID",Ei),Pt.render(En[Ei]/ut,be[Ei])}else if(q.isInstancedMesh)Pt.renderInstances(Ce,Qt,q.count);else if(j.isInstancedBufferGeometry){let En=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,be=Math.min(j.instanceCount,En);Pt.renderInstances(Ce,Qt,be)}else Pt.render(Ce,Qt)};function Zf(E,B,j,W){D!==null&&E.isNodeMaterial&&D.setObject(W,E),Je===!0&&Ue.setState(E,j,!1),E.transparent===!0&&E.side===bt&&E.forceSinglePass===!1?(E.side=$t,E.needsUpdate=!0,Yo(E,B,W),E.side=ys,E.needsUpdate=!0,Yo(E,B,W),E.side=bt):Yo(E,B,W)}this.compile=function(E,B,j=null){j===null&&(j=E),D!==null&&D.renderStart(E,B,j),w=fe.get(j),w.init(B),x.push(w),j.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),E!==j&&E.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),vt=this.localClippingEnabled,Je=Ue.init(this.clippingPlanes,vt),Je===!0&&Ue.setGlobalState(this.clippingPlanes,B),D!==null&&ze.render(w.state.shadowsArray,j,B);let W=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let _e=q.material;if(_e)if(Array.isArray(_e))for(let Ee=0;Ee<_e.length;Ee++){let xe=_e[Ee];Zf(xe,j,B,q),W.add(xe)}else Zf(_e,j,B,q),W.add(_e)}),w=x.pop(),D!==null&&D.renderEnd(),W},this.compileAsync=function(E,B,j=null){let W=this.compile(E,B,j);return new Promise(q=>{function _e(){if(W.forEach(function(Ee){let Re=Y.get(Ee).currentProgram;(Re===void 0||Re.isReady())&&W.delete(Ee)}),W.size===0){q(E);return}setTimeout(_e,10)}dt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let pu=null;function Hv(E){pu&&pu(E)}function Kf(){Bs.stop()}function Jf(){Bs.start()}let Bs=new jm;Bs.setAnimationLoop(Hv),typeof self<"u"&&Bs.setContext(self),this.setAnimationLoop=function(E){pu=E,Ie.setAnimationLoop(E),E===null?Bs.stop():Bs.start()},Ie.addEventListener("sessionstart",Kf),Ie.addEventListener("sessionend",Jf),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;D!==null&&D.renderStart(E,B);let j=Ie.enabled===!0&&Ie.isPresenting===!0,W=T!==null&&(z===null||j)&&T.begin(P,z);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Ie.enabled===!0&&Ie.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Ie.cameraAutoUpdate===!0&&Ie.updateCamera(B),B=Ie.getCamera()),E.isScene===!0&&E.onBeforeRender(P,E,B,z),w=fe.get(E,x.length),w.init(B),w.state.textureUnits=J.getTextureUnits(),x.push(w),nt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Xe.setFromProjectionMatrix(nt,pi,B.reversedDepth),vt=this.localClippingEnabled,Je=Ue.init(this.clippingPlanes,vt),_=ge.get(E,A.length),_.init(),A.push(_),Ie.enabled===!0&&Ie.isPresenting===!0){let Ee=P.xr.getDepthSensingMesh();Ee!==null&&mu(Ee,B,-1/0,P.sortObjects)}mu(E,B,0,P.sortObjects),_.finish(),D!==null&&D.updateLights(w.state.lightsArray),P.sortObjects===!0&&_.sort(ce,Te),Ft=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,Ft&&Ze.addToRenderList(_,E),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Je===!0&&Ue.beginShadows();let q=w.state.shadowsArray;if(ze.render(q,E,B),Je===!0&&Ue.endShadows(),(W&&T.hasRenderPass())===!1){let Ee=_.opaque,xe=_.transmissive;if(w.setupLights(),B.isArrayCamera){let Re=B.cameras;if(xe.length>0)for(let De=0,Qe=Re.length;De<Qe;De++){let st=Re[De];ep(Ee,xe,E,st)}Ft&&Ze.render(E);for(let De=0,Qe=Re.length;De<Qe;De++){let st=Re[De];Qf(_,E,st,st.viewport)}}else xe.length>0&&ep(Ee,xe,E,B),Ft&&Ze.render(E),Qf(_,E,B)}z!==null&&U===0&&(J.updateMultisampleRenderTarget(z),J.updateRenderTargetMipmap(z)),W&&T.end(P),E.isScene===!0&&E.onAfterRender(P,E,B),Me.resetDefaultState(),G=-1,X=null,x.pop(),x.length>0?(w=x[x.length-1],J.setTextureUnits(w.state.textureUnits),Je===!0&&Ue.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,A.pop(),A.length>0?_=A[A.length-1]:_=null,D!==null&&D.renderEnd()};function mu(E,B,j,W){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)j=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLightProbeGrid)w.pushLightProbeGrid(E);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||E.intersectsFrustum(Xe)){W&&Jt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(nt);let Ee=ne.update(E),xe=E.material;xe.visible&&_.push(E,Ee,xe,j,Jt.z,null,B)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||E.intersectsFrustum(Xe))){let Ee=ne.update(E),xe=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Jt.copy(E.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Jt.copy(Ee.boundingSphere.center)),Jt.applyMatrix4(E.matrixWorld).applyMatrix4(nt)),Array.isArray(xe)){let Re=Ee.groups;for(let De=0,Qe=Re.length;De<Qe;De++){let st=Re[De],Ce=xe[st.materialIndex];Ce&&Ce.visible&&_.push(E,Ee,Ce,j,Jt.z,st,B)}}else xe.visible&&_.push(E,Ee,xe,j,Jt.z,null,B)}}let _e=E.children;for(let Ee=0,xe=_e.length;Ee<xe;Ee++)mu(_e[Ee],B,j,W)}function Qf(E,B,j,W){let{opaque:q,transmissive:_e,transparent:Ee}=E;w.setupLightsView(j),Je===!0&&Ue.setGlobalState(P.clippingPlanes,j),W&&S.viewport(Z.copy(W)),q.length>0&&Xo(q,B,j),_e.length>0&&Xo(_e,B,j),Ee.length>0&&Xo(Ee,B,j),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function ep(E,B,j,W){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let Ce=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new Oe(1,1,{generateMipmaps:!0,type:Ce?ht:_n,minFilter:Ii,samples:Math.max(4,I.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let _e=w.state.transmissionRenderTarget[W.id],Ee=W.viewport||Z;_e.setSize(Ee.z*P.transmissionResolutionScale,Ee.w*P.transmissionResolutionScale);let xe=P.getRenderTarget(),Re=P.getActiveCubeFace(),De=P.getActiveMipmapLevel();P.setRenderTarget(_e),P.getClearColor(Pe),ye=P.getClearAlpha(),ye<1&&P.setClearColor(16777215,.5),P.clear(),Ft&&Ze.render(j);let Qe=P.toneMapping;P.toneMapping=xi;let st=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),Je===!0&&Ue.setGlobalState(P.clippingPlanes,W),Xo(E,j,W),J.updateMultisampleRenderTarget(_e),J.updateRenderTargetMipmap(_e),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let yt=0,Qt=B.length;yt<Qt;yt++){let kt=B[yt],{object:Pt,geometry:En,material:be,group:Ln}=kt;if(be.side===bt&&Pt.layers.test(W.layers)){let ut=be.side;be.side=$t,be.needsUpdate=!0,tp(Pt,j,W,En,be,Ln),be.side=ut,be.needsUpdate=!0,Ce=!0}}Ce===!0&&(J.updateMultisampleRenderTarget(_e),J.updateRenderTargetMipmap(_e))}P.setRenderTarget(xe,Re,De),P.setClearColor(Pe,ye),st!==void 0&&(W.viewport=st),P.toneMapping=Qe}function Xo(E,B,j){let W=B.isScene===!0?B.overrideMaterial:null;for(let q=0,_e=E.length;q<_e;q++){let Ee=E[q],{object:xe,geometry:Re,group:De}=Ee,Qe=Ee.material;Qe.allowOverride===!0&&W!==null&&(Qe=W),xe.layers.test(j.layers)&&tp(xe,B,j,Re,Qe,De)}}function tp(E,B,j,W,q,_e){D!==null&&q.isNodeMaterial&&D.setObject(E,q),E.onBeforeRender(P,B,j,W,q,_e),E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(P,B,j,W,E,_e),q.transparent===!0&&q.side===bt&&q.forceSinglePass===!1?(q.side=$t,q.needsUpdate=!0,P.renderBufferDirect(j,B,W,q,E,_e),q.side=ys,q.needsUpdate=!0,P.renderBufferDirect(j,B,W,q,E,_e),q.side=bt):P.renderBufferDirect(j,B,W,q,E,_e),E.onAfterRender(P,B,j,W,q,_e)}function Yo(E,B,j){B.isScene!==!0&&(B=rn);let W=Y.get(E),q=w.state.lights,_e=w.state.shadowsArray,Ee=q.state.version,xe=de.getParameters(E,q.state,_e,B,j,w.state.lightProbeGridArray),Re=de.getProgramCacheKey(xe),De=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;let Qe=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;W.envMap=oe.get(E.envMap||W.environment,Qe),W.envMapRotation=W.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,De===void 0&&(E.addEventListener("dispose",bi),De=new Map,W.programs=De);let st=De.get(Re);if(st!==void 0){if(W.currentProgram===st&&W.lightsStateVersion===Ee)return ip(E,xe),st}else xe.uniforms=de.getUniforms(E),D!==null&&E.isNodeMaterial&&D.build(E,j,xe),E.onBeforeCompile(xe,P),st=de.acquireProgram(xe,Re),De.set(Re,st),W.uniforms=xe.uniforms;let Ce=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ce.clippingPlanes=Ue.uniform),ip(E,xe),W.needsLights=Wv(E),W.lightsStateVersion=Ee,W.needsLights&&(Ce.ambientLightColor.value=q.state.ambient,Ce.lightProbe.value=q.state.probe,Ce.sunLights.value=q.state.sun,Ce.sunLightShadows.value=q.state.sunShadow,Ce.directionalLights.value=q.state.directional,Ce.directionalLightShadows.value=q.state.directionalShadow,Ce.spotLights.value=q.state.spot,Ce.spotLightShadows.value=q.state.spotShadow,Ce.rectAreaLights.value=q.state.rectArea,Ce.ltc_1.value=q.state.rectAreaLTC1,Ce.ltc_2.value=q.state.rectAreaLTC2,Ce.pointLights.value=q.state.point,Ce.pointLightShadows.value=q.state.pointShadow,Ce.hemisphereLights.value=q.state.hemi,Ce.sunShadowMatrix.value=q.state.sunShadowMatrix,Ce.sunShadowCascade.value=q.state.sunShadowCascade,Ce.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ce.spotLightMatrix.value=q.state.spotLightMatrix,Ce.spotLightMap.value=q.state.spotLightMap,Ce.pointShadowMatrix.value=q.state.pointShadowMatrix),W.lightProbeGrid=w.state.lightProbeGridArray.length>0,W.currentProgram=st,W.uniformsList=null,st}function np(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=ta.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function ip(E,B){let j=Y.get(E);j.outputColorSpace=B.outputColorSpace,j.batching=B.batching,j.batchingColor=B.batchingColor,j.instancing=B.instancing,j.instancingColor=B.instancingColor,j.instancingMorph=B.instancingMorph,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function zv(E,B){if(E.length===0)return null;if(E.length===1)return E[0].texture!==null?E[0]:null;y.setFromMatrixPosition(B.matrixWorld);for(let j=0,W=E.length;j<W;j++){let q=E[j];if(q.texture!==null&&q.boundingBox.containsPoint(y))return q}return null}function Vv(E,B,j,W,q){B.isScene!==!0&&(B=rn),J.resetTextureUnits();let _e=B.fog,Ee=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,xe=z===null?P.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:rt.workingColorSpace,Re=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,De=oe.get(W.envMap||Ee,Re),Qe=W.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,st=!!j.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ce=!!j.morphAttributes.position,yt=!!j.morphAttributes.normal,Qt=!!j.morphAttributes.color,kt=xi;W.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(kt=P.toneMapping);let Pt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,En=Pt!==void 0?Pt.length:0,be=Y.get(W),Ln=w.state.lights;if(Je===!0&&(vt===!0||E!==X)){let Ut=E===X&&W.id===G;Ue.setState(W,E,Ut)}let ut=!1;W.version===be.__version?(be.needsLights&&be.lightsStateVersion!==Ln.state.version||be.outputColorSpace!==xe||q.isBatchedMesh&&be.batching===!1||!q.isBatchedMesh&&be.batching===!0||q.isBatchedMesh&&be.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&be.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&be.instancing===!1||!q.isInstancedMesh&&be.instancing===!0||q.isSkinnedMesh&&be.skinning===!1||!q.isSkinnedMesh&&be.skinning===!0||q.isInstancedMesh&&be.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&be.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&be.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&be.instancingMorph===!1&&q.morphTexture!==null||be.envMap!==De||W.fog===!0&&be.fog!==_e||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==Ue.numPlanes||be.numIntersection!==Ue.numIntersection)||be.vertexAlphas!==Qe||be.vertexTangents!==st||be.morphTargets!==Ce||be.morphNormals!==yt||be.morphColors!==Qt||be.toneMapping!==kt||be.morphTargetsCount!==En||!!be.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(ut=!0):(ut=!0,be.__version=W.version);let ei=be.currentProgram;ut===!0&&(ei=Yo(W,B,q),D&&W.isNodeMaterial&&D.onUpdateProgram(W,ei,be));let Ei=!1,os=!1,pr=!1,Rt=ei.getUniforms(),Xt=be.uniforms;if(S.useProgram(ei.program)&&(Ei=!0,os=!0,pr=!0),W.id!==G&&(G=W.id,os=!0),be.needsLights){let Ut=zv(w.state.lightProbeGridArray,q);be.lightProbeGrid!==Ut&&(be.lightProbeGrid=Ut,os=!0)}if(Ei||X!==E){S.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Rt.setValue(H,"projectionMatrix",E.projectionMatrix),Rt.setValue(H,"viewMatrix",E.matrixWorldInverse);let cs=Rt.map.cameraPosition;cs!==void 0&&cs.setValue(H,Dt.setFromMatrixPosition(E.matrixWorld)),I.logarithmicDepthBuffer&&Rt.setValue(H,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Rt.setValue(H,"isOrthographic",E.isOrthographicCamera===!0),X!==E&&(X=E,os=!0,pr=!0)}if(be.needsLights&&(Ln.state.sunShadowMap.length>0&&Rt.setValue(H,"sunShadowMap",Ln.state.sunShadowMap,J),Ln.state.directionalShadowMap.length>0&&Rt.setValue(H,"directionalShadowMap",Ln.state.directionalShadowMap,J),Ln.state.spotShadowMap.length>0&&Rt.setValue(H,"spotShadowMap",Ln.state.spotShadowMap,J),Ln.state.pointShadowMap.length>0&&Rt.setValue(H,"pointShadowMap",Ln.state.pointShadowMap,J)),q.isSkinnedMesh){Rt.setOptional(H,q,"bindMatrix"),Rt.setOptional(H,q,"bindMatrixInverse");let Ut=q.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),Rt.setValue(H,"boneTexture",Ut.boneTexture,J))}q.isBatchedMesh&&(Rt.setOptional(H,q,"batchingTexture"),Rt.setValue(H,"batchingTexture",q._matricesTexture,J),Rt.setOptional(H,q,"batchingIdTexture"),Rt.setValue(H,"batchingIdTexture",q._indirectTexture,J),Rt.setOptional(H,q,"batchingColorTexture"),q._colorsTexture!==null&&Rt.setValue(H,"batchingColorTexture",q._colorsTexture,J));let ls=j.morphAttributes;if((ls.position!==void 0||ls.normal!==void 0||ls.color!==void 0)&&k.update(q,j,ei),(os||be.receiveShadow!==q.receiveShadow)&&(be.receiveShadow=q.receiveShadow,Rt.setValue(H,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(Xt.envMapIntensity.value=B.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=Pw()),os){if(Rt.setValue(H,"toneMappingExposure",P.toneMappingExposure),be.needsLights&&Gv(Xt,pr),_e&&W.fog===!0&&Ne.refreshFogUniforms(Xt,_e),Ne.refreshMaterialUniforms(Xt,W,K,$,w.state.transmissionRenderTarget[E.id]),be.needsLights&&be.lightProbeGrid){let Ut=be.lightProbeGrid;Xt.probesSH.value=Ut.texture,Xt.probesMin.value.copy(Ut.boundingBox.min),Xt.probesMax.value.copy(Ut.boundingBox.max),Xt.probesResolution.value.copy(Ut.resolution)}ta.upload(H,np(be),Xt,J)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ta.upload(H,np(be),Xt,J),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Rt.setValue(H,"center",q.center),Rt.setValue(H,"modelViewMatrix",q.modelViewMatrix),Rt.setValue(H,"normalMatrix",q.normalMatrix),Rt.setValue(H,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Ut=W.uniformsGroups;for(let cs=0,mr=Ut.length;cs<mr;cs++){let rp=Ut[cs];ie.update(rp,ei),ie.bind(rp,ei)}}return ei}function Gv(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function Wv(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(E,B,j){let W=Y.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Y.get(E.texture).__webglTexture=B,Y.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:j,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let j=Y.get(E);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,j=0){z=E,F=B,U=j;let W=null,q=!1,_e=!1;if(E){let xe=Y.get(E);if(xe.__useDefaultFramebuffer!==void 0){S.bindFramebuffer(H.FRAMEBUFFER,xe.__webglFramebuffer),Z.copy(E.viewport),se.copy(E.scissor),ae=E.scissorTest,S.viewport(Z),S.scissor(se),S.setScissorTest(ae),G=-1;return}else if(xe.__webglFramebuffer===void 0)J.setupRenderTarget(E);else if(xe.__hasExternalTextures)J.rebindTextures(E,Y.get(E.texture).__webglTexture,Y.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Qe=E.depthTexture;if(xe.__boundDepthTexture!==Qe){if(Qe!==null&&Y.has(Qe)&&(E.width!==Qe.image.width||E.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(E)}}let Re=E.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(_e=!0);let De=Y.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(De[B])?W=De[B][j]:W=De[B],q=!0):E.samples>0&&J.useMultisampledRTT(E)===!1?W=Y.get(E).__webglMultisampledFramebuffer:Array.isArray(De)?W=De[j]:W=De,Z.copy(E.viewport),se.copy(E.scissor),ae=E.scissorTest}else Z.copy(re).multiplyScalar(K).floor(),se.copy(ke).multiplyScalar(K).floor(),ae=gt;if(j!==0&&(W=N),S.bindFramebuffer(H.FRAMEBUFFER,W)&&S.drawBuffers(E,W),S.viewport(Z),S.scissor(se),S.setScissorTest(ae),q){let xe=Y.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+B,xe.__webglTexture,j)}else if(_e){let xe=B;for(let Re=0;Re<E.textures.length;Re++){let De=Y.get(E.textures[Re]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Re,De.__webglTexture,j,xe)}}else if(E!==null&&j!==0){let xe=Y.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,xe.__webglTexture,j)}G=-1};function sp(E){let B=Y.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=I.textureFormatReadable(E.format),B.__typeReadable=I.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,j,W,q,_e,Ee,xe=0){if(!(E&&E.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Y.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ee!==void 0&&(Re=Re[Ee]),Re){S.bindFramebuffer(H.FRAMEBUFFER,Re);try{let De=E.textures[xe],Qe=De.format,st=De.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+xe);let Ce=sp(De);if(Ce.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-W&&j>=0&&j<=E.height-q&&H.readPixels(B,j,W,q,me.convert(Qe),me.convert(st),_e)}finally{let De=z!==null?Y.get(z).__webglFramebuffer:null;S.bindFramebuffer(H.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(E,B,j,W,q,_e,Ee,xe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Y.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ee!==void 0&&(Re=Re[Ee]),Re)if(B>=0&&B<=E.width-W&&j>=0&&j<=E.height-q){S.bindFramebuffer(H.FRAMEBUFFER,Re);let De=E.textures[xe],Qe=De.format,st=De.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+xe);let Ce=sp(De);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,yt),H.bufferData(H.PIXEL_PACK_BUFFER,_e.byteLength,H.STREAM_READ),H.readPixels(B,j,W,q,me.convert(Qe),me.convert(st),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Qt=z!==null?Y.get(z).__webglFramebuffer:null;S.bindFramebuffer(H.FRAMEBUFFER,Qt);let kt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Mm(H,kt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,yt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,_e),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(yt),H.deleteSync(kt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,j=0){let W=Math.pow(2,-j),q=Math.floor(E.image.width*W),_e=Math.floor(E.image.height*W),Ee=B!==null?B.x:0,xe=B!==null?B.y:0;J.setTexture2D(E,0),H.copyTexSubImage2D(H.TEXTURE_2D,j,0,0,Ee,xe,q,_e),S.unbindTexture()},this.copyTextureToTexture=function(E,B,j=null,W=null,q=0,_e=0){let Ee,xe,Re,De,Qe,st,Ce,yt,Qt,kt=E.isCompressedTexture?E.mipmaps[_e]:E.image;if(j!==null)Ee=j.max.x-j.min.x,xe=j.max.y-j.min.y,Re=j.isBox3?j.max.z-j.min.z:1,De=j.min.x,Qe=j.min.y,st=j.isBox3?j.min.z:0;else{let Xt=Math.pow(2,-q);Ee=Math.floor(kt.width*Xt),xe=Math.floor(kt.height*Xt),E.isDataArrayTexture?Re=kt.depth:E.isData3DTexture?Re=Math.floor(kt.depth*Xt):Re=1,De=0,Qe=0,st=0}W!==null?(Ce=W.x,yt=W.y,Qt=W.z):(Ce=0,yt=0,Qt=0);let Pt=me.convert(B.format),En=me.convert(B.type),be;B.isData3DTexture?(J.setTexture3D(B,0),be=H.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(J.setTexture2DArray(B,0),be=H.TEXTURE_2D_ARRAY):(J.setTexture2D(B,0),be=H.TEXTURE_2D),S.activeTexture(H.TEXTURE0),S.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,B.flipY),S.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),S.pixelStorei(H.UNPACK_ALIGNMENT,B.unpackAlignment);let Ln=S.getParameter(H.UNPACK_ROW_LENGTH),ut=S.getParameter(H.UNPACK_IMAGE_HEIGHT),ei=S.getParameter(H.UNPACK_SKIP_PIXELS),Ei=S.getParameter(H.UNPACK_SKIP_ROWS),os=S.getParameter(H.UNPACK_SKIP_IMAGES);S.pixelStorei(H.UNPACK_ROW_LENGTH,kt.width),S.pixelStorei(H.UNPACK_IMAGE_HEIGHT,kt.height),S.pixelStorei(H.UNPACK_SKIP_PIXELS,De),S.pixelStorei(H.UNPACK_SKIP_ROWS,Qe),S.pixelStorei(H.UNPACK_SKIP_IMAGES,st);let pr=E.isDataArrayTexture||E.isData3DTexture,Rt=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let Xt=Y.get(E),ls=Y.get(B),Ut=Y.get(Xt.__renderTarget),cs=Y.get(ls.__renderTarget);S.bindFramebuffer(H.READ_FRAMEBUFFER,Ut.__webglFramebuffer),S.bindFramebuffer(H.DRAW_FRAMEBUFFER,cs.__webglFramebuffer);for(let mr=0;mr<Re;mr++)pr&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Y.get(E).__webglTexture,q,st+mr),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Y.get(B).__webglTexture,_e,Qt+mr)),H.blitFramebuffer(De,Qe,Ee,xe,Ce,yt,Ee,xe,H.DEPTH_BUFFER_BIT,H.NEAREST);S.bindFramebuffer(H.READ_FRAMEBUFFER,null),S.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||Y.has(E)){let Xt=Y.get(E),ls=Y.get(B);S.bindFramebuffer(H.READ_FRAMEBUFFER,L),S.bindFramebuffer(H.DRAW_FRAMEBUFFER,O);for(let Ut=0;Ut<Re;Ut++)pr?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xt.__webglTexture,q,st+Ut):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Xt.__webglTexture,q),Rt?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ls.__webglTexture,_e,Qt+Ut):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ls.__webglTexture,_e),q!==0?H.blitFramebuffer(De,Qe,Ee,xe,Ce,yt,Ee,xe,H.COLOR_BUFFER_BIT,H.NEAREST):Rt?H.copyTexSubImage3D(be,_e,Ce,yt,Qt+Ut,De,Qe,Ee,xe):H.copyTexSubImage2D(be,_e,Ce,yt,De,Qe,Ee,xe);S.bindFramebuffer(H.READ_FRAMEBUFFER,null),S.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Rt?E.isDataTexture||E.isData3DTexture?H.texSubImage3D(be,_e,Ce,yt,Qt,Ee,xe,Re,Pt,En,kt.data):B.isCompressedArrayTexture?H.compressedTexSubImage3D(be,_e,Ce,yt,Qt,Ee,xe,Re,Pt,kt.data):H.texSubImage3D(be,_e,Ce,yt,Qt,Ee,xe,Re,Pt,En,kt):E.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,_e,Ce,yt,Ee,xe,Pt,En,kt.data):E.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,_e,Ce,yt,kt.width,kt.height,Pt,kt.data):H.texSubImage2D(H.TEXTURE_2D,_e,Ce,yt,Ee,xe,Pt,En,kt);S.pixelStorei(H.UNPACK_ROW_LENGTH,Ln),S.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ut),S.pixelStorei(H.UNPACK_SKIP_PIXELS,ei),S.pixelStorei(H.UNPACK_SKIP_ROWS,Ei),S.pixelStorei(H.UNPACK_SKIP_IMAGES,os),_e===0&&B.generateMipmaps&&H.generateMipmap(be),S.unbindTexture()},this.initRenderTarget=function(E){Y.get(E).__webglFramebuffer===void 0&&J.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?J.setTextureCube(E,0):E.isData3DTexture?J.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?J.setTexture2DArray(E,0):J.setTexture2D(E,0),S.unbindTexture()},this.resetState=function(){F=0,U=0,z=null,S.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};function bs(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Zs(i,e){let t=Math.imul(i^2654435769,2246822507)^Math.imul(e+1663821227,3266489909);return t=Math.imul(t^t>>>16,2146121005),(t^t>>>15)>>>0}var Iw=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]];function Yc(i=1){let e=bs(i),t=Array.from({length:256},(o,l)=>l);for(let o=255;o>0;o--){let l=Math.floor(e()*(o+1));[t[o],t[l]]=[t[l],t[o]]}let n=new Uint8Array(512);for(let o=0;o<512;o++)n[o]=t[o&255];let s=o=>o*o*o*(o*(o*6-15)+10),r=(o,l,c)=>o+(l-o)*c,a=(o,l,c,u)=>{let d=Iw[o%12];return d[0]*l+d[1]*c+d[2]*u};return(o,l,c)=>{let u=Math.floor(o),d=Math.floor(l),h=Math.floor(c);o-=u,l-=d,c-=h;let p=u&255,g=d&255,v=h&255,f=s(o),m=s(l),M=s(c),b=n[p]+g,y=n[b]+v,_=n[b+1]+v,w=n[p+1]+g,A=n[w]+v,x=n[w+1]+v;return r(r(r(a(n[y],o,l,c),a(n[A],o-1,l,c),f),r(a(n[_],o,l-1,c),a(n[x],o-1,l-1,c),f),m),r(r(a(n[y+1],o,l,c-1),a(n[A+1],o-1,l,c-1),f),r(a(n[_+1],o,l-1,c-1),a(n[x+1],o-1,l-1,c-1),f),m),M)}}var ng=.5,Lw=.025,rg=12e5,ig=.5,Dw=.12,Fw=(i,e)=>`${Math.round(i[3*e]*1e4)},${Math.round(i[3*e+1]*1e4)},${Math.round(i[3*e+2]*1e4)}`;function Nw(i){let e=new Int32Array(i.length/3),t=new Map;for(let n=0;n<e.length;n++){let s=Fw(i,n);t.has(s)||t.set(s,t.size),e[n]=t.get(s)}return{ids:e,count:t.size}}function sg(i,e,{ids:t,count:n}){let s=new Float64Array(n*3);for(let a=0;a<e.length;a+=3){let[o,l,c]=[e[a],e[a+1],e[a+2]],u=[0,1,2].map(p=>i[3*l+p]-i[3*o+p]),d=[0,1,2].map(p=>i[3*c+p]-i[3*o+p]),h=[u[1]*d[2]-u[2]*d[1],u[2]*d[0]-u[0]*d[2],u[0]*d[1]-u[1]*d[0]];for(let p of[o,l,c])for(let g=0;g<3;g++)s[3*t[p]+g]+=h[g]}let r=new Float32Array(t.length*3);for(let a=0;a<t.length;a++){let o=t[a],l=Math.hypot(s[3*o],s[3*o+1],s[3*o+2])||1;for(let c=0;c<3;c++)r[3*a+c]=s[3*o+c]/l}return r}function $c(i,e,t=Dw,n=i){let r=new zt().setFromArray(i).getSize(new C).length()*t,a=r*r,[o,l]=Uw(i,e),c=o.length/3,u=new Map,d=v=>Math.floor(v/r),h=(v,f,m)=>((v+512)*1024+(f+512))*1024+(m+512);for(let v=0;v<c;v++){let f=h(d(o[3*v]),d(o[3*v+1]),d(o[3*v+2])),m=u.get(f);m||u.set(f,m=[]),m.push(v)}let p=new Float32Array(n.length),g=new Map;for(let v=0;v<n.length/3;v++){let f=n[3*v],m=n[3*v+1],M=n[3*v+2],b=`${f},${m},${M}`,y=g.get(b);if(y!==void 0){p.copyWithin(3*v,3*y,3*y+3);continue}g.set(b,v);let _=d(f),w=d(m),A=d(M),x=0,T=0,P=0;for(let D=-1;D<=1;D++)for(let N=-1;N<=1;N++)for(let L=-1;L<=1;L++){let O=u.get(h(_+D,w+N,A+L));if(O)for(let F=0;F<O.length;F++){let U=O[F],z=o[3*U]-f,G=o[3*U+1]-m,X=o[3*U+2]-M,Z=z*z+G*G+X*X;if(Z>=a)continue;let se=1-Math.sqrt(Z)/r;x+=l[3*U]*se,T+=l[3*U+1]*se,P+=l[3*U+2]*se}}let R=Math.hypot(x,T,P)||1;p[3*v]=x/R,p[3*v+1]=T/R,p[3*v+2]=P/R}return p}function Uw(i,e){let t=new Map,n=[],s=[];for(let r=0;r<i.length/3;r++){let a=`${i[3*r]},${i[3*r+1]},${i[3*r+2]}`,o=t.get(a);o===void 0&&(t.set(a,o=n.length/3),n.push(i[3*r],i[3*r+1],i[3*r+2]),s.push(0,0,0)),s[3*o]+=e[3*r],s[3*o+1]+=e[3*r+1],s[3*o+2]+=e[3*r+2]}return[Float64Array.from(n),Float64Array.from(s)]}function Ow(i,e,t){let n=Object.keys(i),s=Object.fromEntries(n.map(l=>[l,Array.from(i[l][0])])),r=s.position,a=t*t,o=Array.from(e);for(let l=0;l<8&&o.length/3<rg;l++){let c=new Map,u=(g,v)=>(r[3*g]-r[3*v])**2+(r[3*g+1]-r[3*v+1])**2+(r[3*g+2]-r[3*v+2])**2>a,d=(g,v)=>{let f=g<v?g*4294967296+v:v*4294967296+g,m=c.get(f);if(m!==void 0)return m;m=r.length/3;for(let M of n){let[b,y,_]=[s[M],i[M][1],i[M][2]],w=Array.from({length:y},(x,T)=>(b[y*g+T]+b[y*v+T])/2),A=_&&Math.hypot(...w)||1;for(let x of w)b.push(x/A)}return c.set(f,m),m},h=[],p=!1;for(let g=0;g<o.length;g+=3){let v=[o[g],o[g+1],o[g+2]],f=[u(v[0],v[1]),u(v[1],v[2]),u(v[2],v[0])],m=f[0]+f[1]+f[2];if(!m){h.push(...v);continue}if(p=!0,m===3){let[M,b,y]=[d(v[0],v[1]),d(v[1],v[2]),d(v[2],v[0])];h.push(v[0],M,y,M,v[1],b,y,b,v[2],M,b,y)}else if(m===1){let M=f.indexOf(!0),[b,y,_]=[v[M],v[(M+1)%3],v[(M+2)%3]],w=d(b,y);h.push(b,w,_,w,y,_)}else{let M=f.indexOf(!1),[b,y,_]=[v[(M+1)%3],v[(M+2)%3],v[M]],w=d(b,y),A=d(y,_);h.push(w,y,A,b,w,A,b,A,_)}}if(o=h,!p)break}return{attrs:Object.fromEntries(n.map(l=>[l,Float32Array.from(s[l])])),index:Uint32Array.from(o)}}function Bw(i,e,t,n){let s=new Float32Array(e.length/3),r=(c,u)=>Math.hypot(i[3*c]-i[3*u],i[3*c+1]-i[3*u+1],i[3*c+2]-i[3*u+2]);for(let c=0;c<s.length;c++){let[u,d,h]=[e[3*c],e[3*c+1],e[3*c+2]];s[c]=Math.max(r(u,d),r(d,h),r(h,u))}let a=c=>{let u=0;for(let d of s)u+=d>c?4**Math.min(8,Math.ceil(Math.log2(d/c))):1;return u};if(a(t)<=n)return t;let o=t,l=t*2;for(;a(l)>n&&l<1e3;)[o,l]=[l,l*2];for(let c=0;c<24;c++){let u=(o+l)/2;a(u)>n?o=u:l=u}return l}function Id(i,e,t,n=1,s=rg,r=null){let a=new Ct,{position:o,normal:l,paintUv:c,formNormal:u,index:d}=i;if(e>0){let h=Bw(o,d,Math.max((r??t)*ng,Lw),s);t=r??Math.max(t,h/ng),a.userData.marks=t;let p=Ow({position:[o,3],normal:[l,3,!0],paintUv:[c,2],formNormal:[u,3,!0]},d,h);({position:o,normal:l,paintUv:c,formNormal:u}=p.attrs),d=p.index;let g=Nw(o),v=sg(o,d,g),f=Yc(n),m=new Float32Array(o.length);for(let y=0;y<o.length/3;y++){let _=o[3*y]/t*ig,w=o[3*y+1]/t,A=o[3*y+2]/t*ig,x=(f(_,w,A)+.45*f(_*2+3.1,w*2+3.1,A*2+3.1))*1.6*e;for(let T=0;T<3;T++)m[3*y+T]=o[3*y+T]+v[3*y+T]*x}let M=sg(m,d,g),b=new Float32Array(l.length);for(let y=0;y<l.length/3;y++){let _=[0,1,2].map(A=>l[3*y+A]+M[3*y+A]-v[3*y+A]),w=Math.hypot(..._)||1;for(let A=0;A<3;A++)b[3*y+A]=_[A]/w}o=m,l=b}return a.setAttribute("position",new ot(o,3)),a.setAttribute("normal",new ot(l,3)),a.setAttribute("paintUv",new ot(c,2)),a.setAttribute("formNormal",new ot(u,3)),a.setIndex(new ot(d,1)),a.computeBoundingSphere(),a}var yo=4,kw=40,ag={tree:[2048,1024]};async function Hw(i){let e=await fetch(i);if(!e.ok)throw new Error(`${i}: ${e.status}`);let t=await e.arrayBuffer(),n=new DataView(t);if(n.getUint32(0,!0)!==1179937895)throw new Error(`${i}: not a binary glTF`);let s=n.getUint32(12,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,20,s))),a=20+s+8,{attributes:o,indices:l}=r.meshes[0].primitives[0],c=u=>{let d=r.accessors[u],h=r.bufferViews[d.bufferView],p={SCALAR:1,VEC2:2,VEC3:3,VEC4:4}[d.type],g={5126:Float32Array,5125:Uint32Array,5123:Uint16Array}[d.componentType];if(h.byteStride&&h.byteStride!==p*g.BYTES_PER_ELEMENT)throw new Error(`${i}: interleaved data`);return new g(t.slice(a+(h.byteOffset??0)+(d.byteOffset??0)),0,d.count*p)};return{position:c(o.POSITION),normal:c(o.NORMAL),uv:c(o.TEXCOORD_0),index:Uint32Array.from(c(l))}}async function og(i){let{position:e,normal:t,uv:n,index:s}=await Hw(i),r=new Map,a=new Int32Array(e.length/3);for(let f=0;f<a.length;f++){let m=`${Math.round(e[3*f]*1e5)},${Math.round(e[3*f+1]*1e5)},${Math.round(e[3*f+2]*1e5)}`;r.has(m)||r.set(m,r.size),a[f]=r.get(m)}let o=r.size,l=new Map,c=f=>s[f],u=f=>s[f-f%3+(f%3+1)%3];for(let f=0;f<s.length;f++)l.set(a[c(f)]*o+a[u(f)],f);let d=new Int32Array(s.length),h=new Uint8Array(s.length),p=(f,m)=>Math.abs(n[2*f]-n[2*m])<1e-6&&Math.abs(n[2*f+1]-n[2*m+1])<1e-6;for(let f=0;f<s.length;f++){let m=l.get(a[u(f)]*o+a[c(f)])??-1;d[f]=m,h[f]=m<0||!p(c(f),u(m))||!p(u(f),c(m))?1:0}let g=0,v=0;for(let f=0;f<s.length;f+=3){let[m,M,b]=[s[f],s[f+1],s[f+2]],y=(A,x)=>e[3*A+x],_=[0,1,2].map(A=>y(M,A)-y(m,A)),w=[0,1,2].map(A=>y(b,A)-y(m,A));g+=Math.hypot(_[1]*w[2]-_[2]*w[1],_[2]*w[0]-_[0]*w[2],_[0]*w[1]-_[1]*w[0])/2,v+=Math.abs((n[2*M]-n[2*m])*(n[2*b+1]-n[2*m+1])-(n[2*M+1]-n[2*m+1])*(n[2*b]-n[2*m]))/2}return{position:e,normal:t,uv:n,index:s,twin:d,edge:h,area:g,uvArea:v}}function zw({uv:i,index:e,twin:t,edge:n},s){let r=new Int32Array(s*s).fill(-1);for(let h=0;h<e.length;h+=3){let[p,g,v,f,m,M]=[0,1,2].flatMap(x=>[i[2*e[h+x]]*s,i[2*e[h+x]+1]*s]),b=(v-p)*(M-g)-(f-g)*(m-p);if(Math.abs(b)<1e-12)continue;let y=Math.max(0,Math.floor(Math.min(p,v,m))),_=Math.min(s-1,Math.ceil(Math.max(p,v,m))),w=Math.max(0,Math.floor(Math.min(g,f,M))),A=Math.min(s-1,Math.ceil(Math.max(g,f,M)));for(let x=w;x<=A;x++)for(let T=y;T<=_;T++){let P=T+.5,R=x+.5,D=((v-P)*(M-R)-(f-R)*(m-P))/b,N=((m-P)*(g-R)-(M-R)*(p-P))/b;D>=-1e-6&&N>=-1e-6&&1-D-N>=-1e-6&&(r[x*s+T]=h/3)}}let a=(h,p,g)=>{let v=-1,f=1/0;for(let m=Math.floor(p-g);m<=Math.floor(p+g);m++)for(let M=Math.floor(h-g);M<=Math.floor(h+g);M++){if(M<0||m<0||M>=s||m>=s||r[m*s+M]<0)continue;let b=(M+.5-h)**2+(m+.5-p)**2;b<f&&([v,f]=[m*s+M,b])}return v},o=(h,p)=>e[h-h%3+(h%3+p)%3],l=new Float32Array(s*s).fill((yo+.5)**2),c=new Int32Array(s*s).fill(-1);for(let h=0;h<e.length;h++){if(!n[h])continue;let[p,g,v]=[o(h,0),o(h,1),o(h,2)],f=i[2*p]*s,m=i[2*p+1]*s,M=i[2*g]*s,b=i[2*g+1]*s,y=M-f,_=b-m,w=Math.hypot(y,_);if(w<1e-9)continue;let A=y/w,x=_/w,T=-x,P=A;T*(i[2*v]*s-f)+P*(i[2*v+1]*s-m)>0&&([T,P]=[-T,-P]);let R=t[h],D=0,N=0,L=0,O=0,F=0,U=0,z=1;if(R>=0){let[ae,Pe,ye]=[o(R,1),o(R,0),o(R,2)];D=i[2*ae]*s,N=i[2*ae+1]*s;let Fe=i[2*Pe]*s-D,$=i[2*Pe+1]*s-N,K=Math.hypot(Fe,$);if(K<1e-9)continue;[L,O,z]=[Fe/K,$/K,K/w],[F,U]=[-O,L],F*(i[2*ye]*s-D)+U*(i[2*ye+1]*s-N)<0&&([F,U]=[-F,-U])}let G=Math.max(0,Math.floor(Math.min(f,M)-yo-1)),X=Math.min(s-1,Math.ceil(Math.max(f,M)+yo+1)),Z=Math.max(0,Math.floor(Math.min(m,b)-yo-1)),se=Math.min(s-1,Math.ceil(Math.max(m,b)+yo+1));for(let ae=Z;ae<=se;ae++)for(let Pe=G;Pe<=X;Pe++){let ye=ae*s+Pe;if(r[ye]>=0)continue;let Fe=Pe+.5-f,$=ae+.5-m,K=at.clamp((Fe*A+$*x)/w,0,1),ce=Fe-K*y,Te=$-K*_,re=ce*ce+Te*Te;if(re>=l[ye])continue;l[ye]=re;let ke=ce*A+Te*x,gt=Math.max(ce*T+Te*P,0),Xe=-1;if(R>=0){let Je=D+K*w*z*L+z*(ke*L+gt*F),vt=N+K*w*z*O+z*(ke*O+gt*U);Xe=a(Je,vt,1.5)}c[ye]=Xe>=0?Xe:a(f+K*y-T*.5,m+K*_-P*.5,1.5)}}let u=new Float32Array(s*s*2);for(let h=0;h<s*s;h++){let p=r[h]>=0?-1:c[h];u[2*h]=p<0?r[h]>=0?-1:-2:p%s,u[2*h+1]=p<0?0:Math.floor(p/s)}let d=new Un(u,s,s,qt,Cn);return d.minFilter=d.magFilter=je,d.needsUpdate=!0,d}function Vw(i,e){let t=new zt().setFromArray(i),n=t.getSize(new C),s=Math.max(n.x,n.y,n.z)/kw;t.expandByScalar(s*.01);let r=[0,1,2].map(f=>Math.max(1,Math.ceil((t.max.getComponent(f)-t.min.getComponent(f))/s))),a=e.length/3,o=new Float32Array(a*3),l=new Float32Array(a),c=new Int32Array(a*3),u=new Int32Array(a*3),d=new Int32Array(r[0]*r[1]*r[2]+1),h=(f,m)=>at.clamp(Math.floor((m-t.min.getComponent(f))/s),0,r[f]-1),p=(f,m)=>{for(let M=c[3*f+2];M<=u[3*f+2];M++)for(let b=c[3*f+1];b<=u[3*f+1];b++)for(let y=c[3*f];y<=u[3*f];y++)m((M*r[1]+b)*r[0]+y)};for(let f=0;f<a;f++){for(let m=0;m<3;m++){let M=[0,1,2].map(b=>i[3*e[3*f+b]+m]);o[3*f+m]=(M[0]+M[1]+M[2])/3,c[3*f+m]=h(m,Math.min(...M)),u[3*f+m]=h(m,Math.max(...M))}for(let m=0;m<3;m++){let M=3*e[3*f+m];l[f]=Math.max(l[f],Math.hypot(i[M]-o[3*f],i[M+1]-o[3*f+1],i[M+2]-o[3*f+2]))}p(f,m=>d[m+1]++)}for(let f=1;f<d.length;f++)d[f]+=d[f-1];let g=new Int32Array(d[d.length-1]),v=d.slice(0,-1);for(let f=0;f<a;f++)p(f,m=>{g[v[m]++]=f});return{box:t,cell:s,dims:r,start:d,items:g,centre:o,radius:l,stamp:new Uint32Array(a),tick:0}}function lg(i,e,t,n){let{box:s,cell:r,dims:a,start:o,items:l,centre:c,radius:u,stamp:d}=i,h=++i.tick,p=y=>[0,1].map(_=>at.clamp(Math.floor((e.getComponent(y)+(_?t:-t)-s.min.getComponent(y))/r),0,a[y]-1)),[[g,v],[f,m],[M,b]]=[0,1,2].map(p);for(let y=M;y<=b;y++)for(let _=f;_<=m;_++)for(let w=g;w<=v;w++){let A=(y*a[1]+_)*a[0]+w;for(let x=o[A];x<o[A+1];x++){let T=l[x];if(d[T]===h)continue;d[T]=h;let P=t+u[T];(c[3*T]-e.x)**2+(c[3*T+1]-e.y)**2+(c[3*T+2]-e.z)**2<=P*P&&n(T)}}}function cg(i,e,t,[n,s],r){let a=n*Math.sqrt(i.uvArea/i.area)/e,o=at.clamp(Math.round(n*t/a),s,n),l=i.position.map(b=>b*e),c=0;for(let b=1;b<l.length;b+=3)c=Math.max(c,l[b]);let u=$c(l,i.normal,r),d=new Ct;d.setAttribute("position",new ot(l,3)),d.setAttribute("normal",new ot(i.normal,3)),d.setAttribute("paintUv",new ot(i.uv,2)),d.setAttribute("formNormal",new ot(u,3)),d.setIndex(new ot(i.index,1)),d.computeBoundingSphere();let{index:h}=i,p=new Float64Array(h.length/3),g=0;for(let b=0;b<p.length;b++){let[y,_,w]=[h[3*b],h[3*b+1],h[3*b+2]],A=[0,1,2].map(T=>l[3*_+T]-l[3*y+T]),x=[0,1,2].map(T=>l[3*w+T]-l[3*y+T]);g+=Math.hypot(A[1]*x[2]-A[2]*x[1],A[2]*x[0]-A[0]*x[2],A[0]*x[1]-A[1]*x[0])/2,p[b]=g}let v=null,f=null,m=null,M={geometry:d,size:o,density:a*o/n,height:c,get grid(){return v??=Vw(l,h)},get redirect(){return f??=zw(i,o)},dabGeometry:(b,y)=>(m??=Ww(l,i.uv,h,M.grid))(b,y),arrays:{position:l,normal:i.normal,paintUv:i.uv,formNormal:u,index:h},area:g,areas:p,prepare(){M.grid,M.redirect},dispose(){d.dispose(),f?.dispose()}};return M}function hg({arrays:{position:i,normal:e,paintUv:t,index:n},area:s,areas:r},a){let o=a[0]*s,l=0,c=r.length-1;for(;l<c;){let f=l+c>>1;r[f]<o?l=f+1:c=f}let u=a[1],d=a[2];u+d>1&&([u,d]=[1-u,1-d]);let h=[1-u-d,u,d],p=[0,1,2].map(f=>n[3*l+f]),g=(f,m)=>Array.from({length:m},(M,b)=>h[0]*f[m*p[0]+b]+h[1]*f[m*p[1]+b]+h[2]*f[m*p[2]+b]),v=g(t,2);return{point:new C(...g(i,3)),normal:new C(...g(e,3)).normalize(),u:v[0],v:v[1]}}var Gw={a:new C,b:new C,c:new C,q:new C,tri:new Ai};function ug({arrays:{position:i,normal:e,index:t},grid:n},s,r){let{a,b:o,c:l,q:c,tri:u}=Gw,d=null,h=r*r;return lg(n,s,r,p=>{let[g,v,f]=[t[3*p],t[3*p+1],t[3*p+2]];a.fromArray(i,3*g),o.fromArray(i,3*v),l.fromArray(i,3*f),u.set(a,o,l).closestPointToPoint(s,c);let m=c.distanceToSquared(s);if(m>=h)return;let M=u.getBarycoord(c,new C);if(!M)return;h=m;let b=new C(M.x*e[3*g]+M.y*e[3*v]+M.z*e[3*f],M.x*e[3*g+1]+M.y*e[3*v+1]+M.z*e[3*f+1],M.x*e[3*g+2]+M.y*e[3*v+2]+M.z*e[3*f+2]).normalize();d={point:c.clone(),normal:b}}),d}function Ww(i,e,t,n){let s=new Ct,r=0,a=null,o=[["position",3],["paintUv",2],["aDab",4],["aAmount",1],["aInk",3]];return(l,c)=>{let u=[];for(let M of l)lg(n,M.point,M.rw*c,b=>u.push(b,M));let d=u.length/2*3;d>r&&(r=Math.max(d,r*2,3*1024),s.dispose(),a=o.map(([M,b])=>{let y=new ot(new Float32Array(r*b),b).setUsage(Si);return s.setAttribute(M,y),y}));let[h,p,g,v,f]=a.map(M=>M.array),m=0;for(let M=0;M<u.length;M+=2){let b=u[M],y=u[M+1];for(let _=0;_<3;_++,m++){let w=t[3*b+_];h.set(i.subarray(3*w,3*w+3),3*m),p.set(e.subarray(2*w,2*w+2),2*m),g[4*m]=y.point.x,g[4*m+1]=y.point.y,g[4*m+2]=y.point.z,g[4*m+3]=y.rw,v[m]=y.amount,y.ink?f.set(y.ink,3*m):f.fill(0,3*m,3*m+3)}}return a.forEach(M=>{M.clearUpdateRanges(),M.addUpdateRange(0,m*M.itemSize),M.needsUpdate=!0}),s.setDrawRange(0,m),s}}var v2=[new C,new C,new C],x2=new C,y2=new C,_2=new C;var Ks=`
precision highp float;
precision highp int;
in vec2 vUv;
out vec4 o;
`,Zc=`
precision highp float;
precision highp int;
in vec2 vUv;
layout(location = 0) out vec4 o;
layout(location = 1) out vec4 o2;
layout(location = 2) out vec4 o3;
`,Js=`
uniform float uSeed;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21) + uSeed * 0.1031); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 5; i++){ v += a * vnoise(p); p = p * 2.03 + 17.1; a *= .5; } return v / .96875; }
`,ft=`
precision highp float;
in vec3 position;
in vec2 uv;
out vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,Kc=Ks+`
uniform float uSeed, uCells;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21) + uSeed * 0.1031); p += dot(p, p + 45.32); return fract(p.x * p.y); }
// value noise that wraps every 'per' lattice cells, so the tile repeats seamlessly
float tnoise(vec2 p, vec2 per){
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  float a = hash(mod(i, per)),               b = hash(mod(i + vec2(1, 0), per));
  float c = hash(mod(i + vec2(0, 1), per)),  d = hash(mod(i + vec2(1, 1), per));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float tfbm(vec2 uv, vec2 per){
  float v = 0., a = .5;
  for (int i = 0; i < 5; i++){ v += a * tnoise(uv * per, per); per *= 2.; a *= .5; }
  return v / .96875;
}
// tileable cellular noise: distance to the nearest jittered feature point
float worley(vec2 uv, float per){
  vec2 p = uv * per, i = floor(p), f = fract(p);
  float d = 9.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++){
    vec2 g = vec2(x, y), c = mod(i + g, per);
    vec2 r = g + vec2(hash(c), hash(c + 17.31)) - f;
    d = min(d, dot(r, r));
  }
  return sqrt(d);
}
// cold-press watercolour paper: irregular rounded bumps of mixed size over a gentle undulation
float height(vec2 uv){
  float b1 = 1. - worley(uv, uCells);
  float b2 = 1. - worley(uv + .37, floor(uCells * 2.3 + .5));
  float h = b1 * b1 * .55 + b2 * b2 * .25 + tfbm(uv, vec2(uCells * 3.)) * .25;
  h += (tfbm(uv, vec2(6.)) - .5) * .25;
  return clamp(h, 0., 1.);
}
void main(){
  vec2 uv = vUv;
  float e = 1. / 1024.;
  float h = height(uv);
  float hx = height(uv + vec2(e, 0.)) - height(uv - vec2(e, 0.));
  float hy = height(uv + vec2(0., e)) - height(uv - vec2(0., e));
  vec3 n = normalize(vec3(-hx * 3., -hy * 3., 1.));
  vec3 L = normalize(vec3(-.55, .6, .6));                      // raking light from the top left
  float shade = clamp(.5 + (dot(n, L) - L.z) * 1.6, 0., 1.);
  float fibre = tfbm(uv, vec2(48., 14.));
  float absorb = .6 * tfbm(uv, vec2(22.)) + .4 * tfbm(uv, vec2(90.));
  o = vec4(fibre, h, shade, absorb);
}`,Jc=Ks+Js+`
uniform vec2 uExtent;
uniform float uScale;
float psi(vec2 p){ return fbm(p * uScale + 3.7); }
void main(){
  vec2 p = (vUv - .5) * uExtent;
  float e = .5 / (uScale * 32.);
  float dx = psi(p + vec2(e, 0)) - psi(p - vec2(e, 0));
  float dy = psi(p + vec2(0, e)) - psi(p - vec2(0, e));
  vec2 v = vec2(dy, -dx) / (2. * e * uScale);  // curl -> no divergence, so no projection needed
  o = vec4(v, 0., 1.);
}`,Qc=Zc+`
void main(){ o = vec4(0.); o2 = vec4(0.); o3 = vec4(0.); }`,eh=Zc+`
uniform sampler2D uState, uFixed, uSoft, uRedirect;
void main(){
  ivec2 q = ivec2(gl_FragCoord.xy);
  vec2 rd = texelFetch(uRedirect, q, 0).xy;
  if (rd.x > -.5) q = ivec2(rd);
  o = texelFetch(uState, q, 0); o2 = texelFetch(uFixed, q, 0); o3 = texelFetch(uSoft, q, 0);
}`,dg=`
const vec2 POISSON[12] = vec2[12](
  vec2(-0.326, -0.406), vec2(-0.840, -0.074), vec2(-0.696, 0.457), vec2(-0.203, 0.621),
  vec2(0.962, -0.195), vec2(0.473, -0.480), vec2(0.519, 0.767), vec2(0.185, -0.893),
  vec2(0.507, 0.064), vec2(0.896, 0.412), vec2(-0.322, -0.933), vec2(-0.792, -0.598));
`,ia=`
precision highp float;
uniform mat4 uModel;
in vec3 position, normal, formNormal;
in vec2 paintUv;
out vec3 vPos, vNormal, vForm;
out vec2 vPaint;
void main(){
  vPos = (uModel * vec4(position, 1.)).xyz;
  vNormal = mat3(uModel) * normal;
  vForm = mat3(uModel) * formNormal;
  vPaint = paintUv;
  gl_Position = vec4(paintUv * 2. - 1., 0., 1.);
}`,th=`
precision highp float;
in vec3 vPos, vNormal, vForm;
in vec2 vPaint;
out vec4 o;
uniform sampler2D uDepth;
uniform mat4 uMatrix;
uniform vec3 uDir;
uniform float uBias;
void main(){
  vec3 n = normalize(vForm);
  float c = dot(n, uDir);
  if (c <= 0.){ o = vec4(0.); return; }
  vec3 sc = (uMatrix * vec4(vPos + normalize(vNormal) * .03, 1.)).xyz * .5 + .5;
  float seen = 1.;
  if (all(greaterThan(sc, vec3(0.))) && all(lessThan(sc, vec3(1.)))) seen = step(sc.z - uBias, textureLod(uDepth, sc.xy, 0.).r);
  o = vec4(seen * c, c, 0., 0.);
}`,fg=`
precision highp float;
in vec3 vPos, vNormal, vForm;
in vec2 vPaint;
uniform sampler2D uShadowMap, uSky;
uniform mat4 uShadowMatrix;
uniform vec3 uSun;
uniform float uWrap, uShadowRadius, uShadowBias;
uniform float uForm, uSoft, uUneven, uBlotch, uSeed, uCastSoft;
`+dg+`
float shadowAt(vec3 p, vec3 n, float soft){
  vec3 sc = (uShadowMatrix * vec4(p + n * .01, 1.)).xyz * .5 + .5;
  if (any(lessThan(sc, vec3(0.))) || any(greaterThan(sc, vec3(1.)))) return 1.;
  float lit = 0.;
  for (int i = 0; i < 12; i++) lit += step(sc.z - uShadowBias, textureLod(uShadowMap, sc.xy + POISSON[i] * uShadowRadius * soft, 0.).r);
  return lit / 12.;
}
float hash3(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973) + uSeed * .1031); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float vnoise3(vec3 p){
  vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  float a = mix(mix(hash3(i), hash3(i + vec3(1, 0, 0)), f.x), mix(hash3(i + vec3(0, 1, 0)), hash3(i + vec3(1, 1, 0)), f.x), f.y);
  float b = mix(mix(hash3(i + vec3(0, 0, 1)), hash3(i + vec3(1, 0, 1)), f.x), mix(hash3(i + vec3(0, 1, 1)), hash3(i + vec3(1, 1, 1)), f.x), f.y);
  return mix(a, b, f.z);
}
float fbm3(vec3 p){ float v = 0., a = .5; for (int i = 0; i < 4; i++){ v += a * vnoise3(p); p = p * 2.03 + 17.1; a *= .5; } return v / .9375; }
float lambert(vec3 n){ return clamp((dot(n, uSun) + uWrap) / (1. + uWrap), 0., 1.); }
const float TURN = .3;
vec4 seeing(){
  vec3 n = normalize(vNormal), f = normalize(vForm);
  vec2 a = texture(uSky, vPaint).rg;
  float sky = a.y > 1e-4 ? clamp(a.x / a.y, 0., 1.) : 1.;
  float facet = lambert(n), form = lambert(f);
  return vec4(1. - facet * .5 / TURN, 1. - mix(facet, form, uForm) * .5 / TURN, smoothstep(.3, .8, 1. - sky), fbm3(vPos / uBlotch) - .5);
}
float value(float x, float blotch, float soft){ float w = .02 + .4 * soft; return smoothstep(.5 - w, .5 + w, x + blotch * uUneven); }
// the shade (as the base sees it, facet 0, or by every facet, facet 1) and the deep shade in the hollows
float shadeOf(vec4 s, float facet){ return value(mix(s.y, s.x, facet) + s.z * .5, s.w, uSoft); }
float deepOf(vec4 s){ return value(s.z + s.y * .1, s.w * 1.3, uSoft); }
float castOf(vec4 s){
  vec3 n = normalize(vNormal), f = normalize(vForm);
  float sun = mix(shadowAt(vPos, n, 2.), shadowAt(vPos, f, 4.), uForm);
  float lit = smoothstep(.5, 1., 1. - s.y);
  return value(1. - sun, s.w, uCastSoft) * lit;
}
`,nh=fg+`
layout(location = 0) out vec4 o;
uniform float uFloor, uFloorRadius;
uniform vec3 uShade, uDeep, uCast;   // the palette's colours as density (over the ink strength)
uniform float uShadeAmt, uDeepAmt, uTone, uSnow, uDrift, uFrontAmt, uCastAmt;
uniform float uCover, uSnowVary, uSizeVary, uStretch, uTurn, uSnowSoft, uRagged, uRaggedSize, uRim;
uniform vec2 uFront;
void main(){
  vec4 s = seeing();
  float shade = shadeOf(s, 0.), deep = deepOf(s) * shade;
  vec3 d = uShade * mix(uTone, uShadeAmt, shade) + uDeep * uDeepAmt * deep;
  if (uFloor > .5){
    vec2 across = vec2(uFront.y, -uFront.x);
    vec2 lx = cos(uTurn) * across + sin(uTurn) * uFront, ly = vec2(-lx.y, lx.x);
    vec2 q = vec2(dot(vPos.xz, lx) / uStretch, dot(vPos.xz, ly)) / uDrift;
    float a = sqrt(1. - uSizeVary), b = sqrt(uSizeVary * .6), c = sqrt(uSizeVary * .4);
    float drift = (fbm3(vec3(q, 7.3)) - .5) * a + (fbm3(vec3(q * .4, 19.1)) - .5) * b + (fbm3(vec3(q * 2.5, 31.7)) - .5) * c;
    float front = clamp(dot(vPos.xz, uFront) / (uFloorRadius * .6), 0., 1.) * (1. - smoothstep(uFloorRadius, uFloorRadius * 2., length(vPos.xz)));
    float fray = (fbm3(vPos / uRaggedSize + 3.1) - .5) * uRagged;
    float x = drift * 2.2 + front * uFrontAmt + (uCover - .5) * 2. + fray;
    float w = .02 + .4 * uSnowSoft;
    float snow = smoothstep(.5 - w, .5 + w, x);
    float rim = snow * (1. - smoothstep(.5 + w, .5 + w + .18, x));
    float vary = max(0., 1. + (fbm3(vec3(q * .6, 43.1)) - .5) * 3. * uSnowVary);
    d += uShade * uSnow * snow * vary * (1. + rim * uRim * 1.5) * (.5 + .5 * front * uFrontAmt);
  }
  float shadow = castOf(s);
  o = vec4(d + uCast * uCastAmt * shadow, .5 + .5 * max(shadeOf(s, 1.), shadow));
}`,ih=`
precision highp float;
uniform sampler2D uSrc;
out vec4 o;
void main(){
  ivec2 q = ivec2(gl_FragCoord.xy), last = textureSize(uSrc, 0) - 1;
  o = texelFetch(uSrc, q, 0);
  if (o.a > 0.) return;
  vec4 sum = vec4(0.);
  float n = 0.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++){
    vec4 v = texelFetch(uSrc, clamp(q + ivec2(x, y), ivec2(0), last), 0);
    if (v.a > 0.){ sum += v; n += 1.; }
  }
  if (n > 0.) o = sum / n;
}`,sh=fg+`
out vec4 o;
void main(){
  vec4 s = seeing();
  float shadow = castOf(s);
  o = vec4(max(shadeOf(s, 0.), shadow), max(shadeOf(s, 1.), shadow), s.z, 1.);
}`,_o=`
precision highp float;
in vec3 position;
in vec4 aDab;    // centre (uv), radius (uv), amount (ink) or water (stain)
in vec4 aRect;   // its chart: x0, y0, x1, y1 (uv)
in vec3 aInk;    // its ink (absorption * density)
uniform float uReach;   // the quad's half size, in radii
uniform vec2 uTexel;
out vec2 vUv;
out vec3 vD;
flat out vec4 vDab;
flat out vec4 vRect;
flat out vec3 vInk;
void main(){
  vec2 h = vec2(aDab.z * uReach) + 2. * uTexel;
  vUv = aDab.xy + position.xy * h;
  vD = vec3(vUv - aDab.xy, 0.);
  vDab = aDab;
  vRect = aRect;
  vInk = aInk;
  gl_Position = vec4(vUv * 2. - 1., 0., 1.);
}`,So=`
precision highp float;
in vec3 position;
in vec2 paintUv;
in vec4 aDab;      // centre, radius (m)
in float aAmount;  // ink, or water (stain)
in vec3 aInk;      // its ink (absorption * density)
out vec2 vUv;
out vec3 vD;
flat out vec4 vDab;
flat out vec4 vRect;
flat out vec3 vInk;
void main(){
  vUv = paintUv;
  vD = position - aDab.xyz;
  vDab = vec4(0., 0., aDab.w, aAmount);
  vRect = vec4(0., 0., 1., 1.);
  vInk = aInk;
  gl_Position = vec4(paintUv * 2. - 1., 0., 1.);
}`,pg=`
in vec3 vD;
flat in vec4 vDab;
flat in vec4 vRect;
`,Mo=Ks+Js+pg+`
uniform sampler2D uPaper;
uniform vec2 uPaperScale;
uniform vec2 uExtent;
uniform float uRagged;
void main(){
  if (any(lessThan(vUv, vRect.xy)) || any(greaterThan(vUv, vRect.zw))) discard;
  float g = exp(-dot(vD, vD) / (vDab.z * vDab.z));
  vec2 p = vUv * uExtent;
  vec4 paper = texture(uPaper, vUv * uPaperScale);
  float wob = (fbm(p * 6. + 3.7) - .5) * .7 + (paper.a * .6 + paper.g * .4 - .5) * .3;
  float cov = smoothstep(.1, .45, g + wob * uRagged);
  float load = mix(1., .5 + fbm(p * 5.5 + 11.3), .6);
  o = vec4(cov * load * vDab.w, 0., 0., 0.);
}`,wo=Zc+pg+`
flat in vec3 vInk;
uniform sampler2D uWash, uPaper;
uniform vec2 uPaperScale;
uniform float uWaterScale;  // water radius / ink radius
uniform float uStain, uStainWet, uWet, uRewet, uWetFull, uDryBrush, uLift, uSoften, uFlat, uBrush;
void main(){
  if (any(lessThan(vUv, vRect.xy)) || any(greaterThan(vUv, vRect.zw))) discard;
  float r2 = dot(vD, vD), r = vDab.z, rw = r * uWaterScale;
  vec4 paper = texture(uPaper, vUv * uPaperScale);
  // (the brush mark's: its line integral across the stroke is the same everywhere inside it)
  float q = sqrt(r2) / r * (1. + (paper.a * .6 + paper.g * .4 - .5) * .35);
  float body = (1. - smoothstep(.93, 1., q)) / (3.14159 * sqrt(max(1. - q * q, .04)));
  float gi = mix(exp(-r2 / (r * r)), body, uBrush);
  float edge = rw * (1.15 + (paper.a * .6 + paper.g * .4 - .5) * .5);
  float gw = mix(exp(-r2 / (rw * rw)), 1. - smoothstep(.9, 1., sqrt(r2) / edge), uFlat);
  float tooth = mix(1., smoothstep(.2, .62, paper.g * .7 + paper.a * .3), uDryBrush);
  float stainWater = texture(uWash, vUv).r;
  vec3 ink = vInk * vDab.w * gi * tooth;
  float stain = mix(uStain, uStainWet, clamp(stainWater / uWetFull, 0., 1.));
  o = vec4(ink * (1. - stain), gw * (uWet + uRewet * stainWater));
  o2 = vec4(ink * stain, gw * uLift);
  o3 = vec4(gw * uSoften * vDab.w, 0., 0., 0.);
}`,rh=Zc+`
uniform sampler2D uState, uFixed, uSoft, uFlow, uPaper, uRedirect;
uniform bool uCharts;
uniform vec2 uTexel, uPaperScale;
uniform float uDt, uFlowSpeed, uBleed, uReach, uFringe, uLevel, uDecay;
uniform float uAbsorb, uEdgeFlow, uWetFull, uLift, uLiftFade;
uniform float uSoftBleed, uSoftSpread, uSoftLift;
uniform float uFrontDry, uFrontSoft, uTide, uTideDry;
uniform vec3 uChroma;
const float DRY = .02;   // less water than this is dry paper
const vec2 AXIS[4] = vec2[4](vec2(1, 0), vec2(0, 1), vec2(-1, 0), vec2(0, -1));
// the heavy wash's ring: 8 taps 3 texels out (the most the tree's gutters allow)
const vec2 RING[8] = vec2[8](vec2(3, 0), vec2(2.121, 2.121), vec2(0, 3), vec2(-2.121, 2.121),
  vec2(-3, 0), vec2(-2.121, -2.121), vec2(0, -3), vec2(2.121, -2.121));
float wetness(float w){ return smoothstep(DRY, 2. * DRY, w); }
// uneven sizing: some spots drink fast, some resist -> ragged, branching edges
float sizing(vec4 paper){ return smoothstep(.44, .56, paper.a * .5 + paper.g * .5); }
// the water a wet texel needs to push on into the dry one at uv (soft: the heavy wash's softness)
float front(vec2 uv, float soft){
  return mix(uFrontDry, uFrontSoft, soft) * mix(1., .4 + 1.2 * sizing(texture(uPaper, uv * uPaperScale)), uFringe);
}
// The water texel i (ci, at uvi) gets from texel j at rate k, and the loose pigment it carries (at
// the concentration of the side it comes from). The same amount, the other way, when j works it
// out, so none is lost. Inside a wet area it flows freely; between a wet and a dry texel only where
// the wet one's water stands above the dry one's front.
vec4 seep(vec4 ci, vec2 uvi, vec4 cj, vec2 uvj, float soft, float k){
  bool di = ci.a < DRY, dj = cj.a < DRY;
  if (di && dj) return vec4(0.);
  if (di != dj && (di ? cj.a : ci.a) < front(di ? uvi : uvj, soft)) return vec4(0.);
  float dw = (cj.a - ci.a) * k;
  vec4 src = dw > 0. ? cj : ci;
  return vec4(src.rgb / max(src.a, DRY) * dw, dw);
}
void main(){
  if (uCharts){
    vec2 rd = texelFetch(uRedirect, ivec2(gl_FragCoord.xy), 0).xy;
    if (rd.x < -1.5){ o = vec4(0.); o2 = vec4(0.); o3 = vec4(0.); return; }
    if (rd.x > -.5){
      ivec2 q = ivec2(rd);
      o = texelFetch(uState, q, 0); o2 = texelFetch(uFixed, q, 0); o3 = texelFetch(uSoft, q, 0);
      return;
    }
  }
  vec4 paper = texture(uPaper, vUv * uPaperScale);
  vec4 cur = texture(uState, vUv);
  float w = cur.a;
  float soft = min(texture(uSoft, vUv).r, 1.);
  float rs[8];
  float ringSoft = 0.;
  for (int i = 0; i < 8; i++){
    rs[i] = min(texture(uSoft, vUv + RING[i] * uTexel).r, 1.);
    ringSoft += rs[i];
  }
  ringSoft *= .125;

  // ---- transport (pigment moves only where the paper is wet)
  // (the heavy wash's bleed is even, not frayed)
  float mob = clamp(smoothstep(DRY, uWetFull, w) * mix(1., .04 + sizing(paper) * 1.7, uFringe * (1. - soft)), 0., 1.);

  // neighbours along / across the local fibre direction: anisotropic, streaky diffusion, only
  // with the wet ones (no pigment runs out into dry paper, so it stays even up to the edge)
  float ang = paper.r * 12.566;
  vec2 fa = vec2(cos(ang), sin(ang));
  vec2 ta = fa * (uReach * 1.5) * uTexel;
  vec2 tb = vec2(-fa.y, fa.x) * (uReach * .7) * uTexel;
  vec4 a0 = texture(uState, vUv + ta), a1 = texture(uState, vUv - ta);
  vec4 b0 = texture(uState, vUv + tb), b1 = texture(uState, vUv - tb);
  vec4 wm = vec4(wetness(a0.a), wetness(a1.a), wetness(b0.a), wetness(b1.a));
  float wn = wm.x + wm.y + wm.z + wm.w;
  vec3 n = wn > .001 ? (a0.rgb * wm.x + a1.rgb * wm.y + b0.rgb * wm.z + b1.rgb * wm.w) / wn : cur.rgb;

  // flow = curl-noise tendrils + (with the tide line) water running toward drier paper, which
  // carries pigment to the edge of the wet area (not under the heavy wash)
  vec2 gw = fa * (a0.a - a1.a) / (uReach * 3.) + vec2(-fa.y, fa.x) * (b0.a - b1.a) / (uReach * 1.4);
  vec2 vel = texture(uFlow, vUv).xy * uFlowSpeed - gw * uEdgeFlow * uTide * (1. - soft);
  vec2 coord = vUv - uDt * vel * uTexel * mob;
  vec4 adv = texture(uState, coord);
  adv.rgb = mix(cur.rgb, adv.rgb, wetness(adv.a));   // (none from dry paper upstream)

  // per-channel bleed rate = chromatography: dyes separate into coloured halos
  vec3 amt = clamp(uBleed * mob * uChroma, 0., .92);
  vec4 res = vec4(mix(cur.rgb, mix(adv.rgb, n, amt), mob), w);

  // water evens out inside a wet area and pushes on past its edge where it stands high enough,
  // with its pigment
  for (int i = 0; i < 4; i++){
    vec2 uv = vUv + AXIS[i] * uTexel;
    vec4 c = texture(uState, uv);
    wn += wetness(c.a);
    res += seep(cur, vUv, c, uv, max(soft, min(texture(uSoft, uv).r, 1.)), uLevel);
  }

  // the heavy wash: its water and softness spread over the ring, past the brush, and the paint
  // evens out over it wherever it is wet, however thin the water (so it reaches the edge)
  float near = max(soft, ringSoft), softMob = smoothstep(DRY, uWetFull, w) * soft, even = wetness(w) * soft;
  float soft2 = soft;
  if (near > .001){
    vec3 ring = vec3(0.);
    float rn = 0.;
    for (int i = 0; i < 8; i++){
      vec2 uv = vUv + RING[i] * uTexel;
      vec4 c = texture(uState, uv);
      float m = wetness(c.a), s = max(soft, rs[i]);
      ring += c.rgb * m;
      rn += m;
      res += seep(cur, vUv, c, uv, s, uSoftSpread * s * .0625);
    }
    if (rn > .001) res.rgb = mix(res.rgb, ring / rn, clamp(uSoftBleed * even, 0., 1.));
    soft2 = mix(soft, ringSoft, uSoftSpread);
  }
  res = max(res, 0.);
  // the tide line: the edge of a wet area (dry paper round it, 1 to 3 texels out) dries faster,
  // but stays put, just wet, until the rest dries
  float edge = (1. - wn * .125) * step(DRY, w), w2 = res.a * uDecay;
  res.a = max(w2 * exp(-uDt * uTide * uTideDry * edge), min(w2, 2. * DRY));
  // (the softness goes as the paper dries)
  soft2 *= mix(exp(-uDt * 4.), 1., smoothstep(.02, .1, res.a));

  // wetting settled pigment (the wash brush's lift mark, the heavy wash) loosens some of it again
  vec4 fx = texture(uFixed, vUv);
  vec3 lifted = fx.rgb * (1. - exp(-uDt * (uLift * fx.a + uSoftLift * softMob)));
  fx.rgb -= lifted;
  res.rgb += lifted;
  fx.a *= exp(-uDt * uLiftFade);

  // loose pigment stains into the paper over time (slow while soaking wet, fast as it dries)
  float dryness = 1. - smoothstep(.02, uWetFull, w);
  float k = 1. - exp(-uDt * uAbsorb * (.06 + 1.5 * dryness * dryness));
  fx.rgb += res.rgb * k;
  res.rgb *= 1. - k;
  o = vec4(res.rgb, min(res.a, 1.5));
  o2 = fx;
  o3 = vec4(soft2, 0., 0., 0.);
}`,Es=`
uniform sampler2D uSheetPaper, uBase, uHigh;
uniform vec2 uScreen, uSheetScale, uBaseScale, uHighScale, uBaseStats;
uniform vec3 uPaperColor;
uniform float uBaseOpacity, uHighOpacity, uRelief;
uniform sampler2D uPencil;   // the pencil underdrawing (pencil.js): rgb = its graphite as density, over INK
uniform vec3 uPencilAbs;     // INK, to multiply it back
// the paper under the paint at px (the picture's px); baseLum: the photo's brightness there (its
// valleys take the pigment)
vec3 sheetAt(vec2 px, out float baseLum){
  vec2 suv = px / uScreen;
  vec4 paper = texture(uSheetPaper, suv * uSheetScale);
  vec3 base = texture(uBase, suv * uBaseScale).rgb;
  baseLum = dot(base, vec3(.299, .587, .114));
  vec3 pap = uPaperColor * (1. + (paper.b - .5) * uRelief);
  pap = mix(pap, base, uBaseOpacity);
  // highlight texture, screened onto the paper under the paint: light catching the tops of the
  // bumps, covered where the pigment is dense
  float hi = texture(uHigh, suv * uHighScale).r * uHighOpacity;
  // the pencil on the paper, under the paint: its graphite catches on the tops of the photo's
  // bumps and skips its valleys
  float tooth = clamp(.6 + (baseLum - uBaseStats.x) / uBaseStats.y * .25, .2, 1.);
  // (the pencil's target: the canvas's full size, drawn into as far as the picture is: screen.js)
  return (1. - (1. - pap) * (1. - hi)) * exp(-uPencilAbs * texture(uPencil, px / vec2(textureSize(uPencil, 0))).rgb * tooth);
}
`,sa=Es+`
vec3 sheet(out float baseLum){ return sheetAt(gl_FragCoord.xy, baseLum); }
`,mg=Ks+sa+`
void main(){ float l; o = vec4(sheet(l), 1.); }`,ah=`
precision highp float;
uniform mat4 modelMatrix, viewMatrix, projectionMatrix;
in vec3 position, normal, formNormal;
in vec2 paintUv;
out vec2 vPaint;
out vec3 vNormal, vForm;
out vec3 vWorld;
void main(){
  vec4 w = modelMatrix * vec4(position, 1.);
  vWorld = w.xyz;
  vNormal = mat3(modelMatrix) * normal;
  vForm = mat3(modelMatrix) * formNormal;
  vPaint = paintUv;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,oh=`
precision highp float;
in vec2 vPaint;
in vec3 vNormal, vForm;
in vec3 vWorld;
layout(location = 0) out vec4 o;
layout(location = 1) out vec4 oId;
`+sa+`
uniform float uBigLight, uOutAbs, uMeltId;
uniform sampler2D uPaper, uShadowMap;
// The generated painting (uGen: 1 once there is one): its soft shades and cast shadows for the sun
// as it is now (uLight: rgb, density; a, how much in shade by every facet, lightFS), and its
// strokes painted as in light and as in shade (two surfaces, as the hand's), mixed by that.
uniform sampler2D uLight, uLitState, uLitFixed, uShadedState, uShadedFixed;
uniform float uGen, uLitLive, uShadedLive;
uniform mat4 uShadowMatrix;
uniform vec2 uTexel, uPaperScale;
uniform float uInkStrength, uEdge, uGrain, uDryShift;
uniform vec3 uSun, uShadeAbs;   // where the light comes from; the shadow glaze as density (the model's palette's cast shadow)
uniform float uWrap, uHighlight, uShadowRadius, uShadowBias, uFloor, uFloorEdge, uFloorFade;
uniform float uSaturation, uDarkest;
// (dry, the settled pigment is with the rest in st and fx holds none: not read)

// How much of the floor shows over the bare sheet (its alpha): all of it up to uFloorFade of
// uFloorEdge m from the middle, fading out to none at uFloorEdge, in a circle.
float floorShows(){ return 1. - smoothstep(uFloorFade, 1., length(vWorld.xz) / uFloorEdge); }

// A surface's pigment (rgb, density) and water (a) at uv: live, its loose and settled pigment; dry,
// all of it in st
vec4 paintIn(sampler2D st, sampler2D fx, float live, vec2 uv){
  vec4 s = texture(st, uv);
  // (dry: its pigment alone, no water; its texture may have no alpha, surface.js dryOptions)
  if (live > .5) s.rgb += texture(fx, uv).rgb;
  else s.a = 0.;
  return s;
}
// All the model's pigment at uv (rgb) and its water (a): the generated painting's (its light, and
// its strokes as in light and as in shade, mixed by how much the point is in shade now)
vec4 pigment(vec2 uv){
  vec4 p = vec4(0.);
  if (uGen > .5){
    vec4 l = texture(uLight, uv);
    vec4 g = mix(paintIn(uLitState, uLitFixed, uLitLive, uv), paintIn(uShadedState, uShadedFixed, uShadedLive, uv), clamp(l.a * 2. - 1., 0., 1.));
    p = vec4(l.rgb + g.rgb, g.a);
  }
  return p;
}
float ink(vec2 uv){ vec3 d = pigment(uv).rgb; return d.x + d.y + d.z; }

// The model's pigment added to dens; and to look, with its edges pooled darker and, while it is
// wet, reading darker
void layer(inout vec3 dens, inout vec3 look){
  if (uGen < .5) return;
  vec4 s = pigment(vPaint);
  vec3 d = s.rgb;
  // edge darkening from the pigment gradient (sampled 1.5 texels out: a soft pooled rim)
  vec2 e = uTexel * 1.5;
  float l = ink(vPaint - vec2(e.x, 0.)), r = ink(vPaint + vec2(e.x, 0.));
  float b = ink(vPaint - vec2(0., e.y)), t = ink(vPaint + vec2(0., e.y));
  float edge = length(vec2(r - l, t - b)) * .5;
  dens += d;
  // wet pigment reads darker; watercolour dries lighter
  look += d * (1. + edge * uEdge) * (1. + smoothstep(.02, .6, s.a) * uDryShift);
}

`+dg+`

// The share of the sun the tree leaves at p: 12 taps round it in its shadow map. A fixed kernel
// (no per-pixel rotation): rotated noise would crawl as the camera moves.
float sunShadow(vec3 p, vec3 n){
  vec3 sc = (uShadowMatrix * vec4(p + n * .01, 1.)).xyz * .5 + .5;
  if (any(lessThan(sc, vec3(0.))) || any(greaterThan(sc, vec3(1.)))) return 1.;
  float lit = 0.;
  for (int i = 0; i < 12; i++) lit += step(sc.z - uShadowBias, textureLod(uShadowMap, sc.xy + POISSON[i] * uShadowRadius, 0.).r);
  return lit / 12.;
}

void main(){
  float baseLum;
  vec3 pap = vec3(1.);
  // (drawn for flat.js to melt, uOutAbs, it is laid on the sheet there: here only how bright the
  // paper photo is, which the grain goes by, as sheet finds it)
  if (uOutAbs > .5) baseLum = dot(texture(uBase, gl_FragCoord.xy / uScreen * uBaseScale).rgb, vec3(.299, .587, .114));
  else pap = sheet(baseLum);
  vec3 nrm = uBigLight > .5 ? normalize(vForm) : normalize(vNormal) * (gl_FrontFacing ? 1. : -1.);
  // (a face turned away from the sun is dark whatever stands between them: no need to look)
  float facing = clamp((dot(nrm, uSun) + uWrap) / (1. + uWrap), 0., 1.);
  float light = facing > 0. ? facing * sunShadow(vWorld, nrm) : 0.;
  vec4 paper = texture(uPaper, vPaint * uPaperScale);
  // the photo's valleys take over by its opacity as the surface pigment settles into
  float height = mix(paper.g, clamp(.5 + (baseLum - uBaseStats.x) / uBaseStats.y * .18, 0., 1.), uBaseOpacity);

  vec3 dens = vec3(0.), look = vec3(0.);
  layer(dens, look);
  float thin = 1. - uHighlight * light * light;
  float c = (dens.x + dens.y + dens.z) * thin * (1. / 3.);
  vec3 absb = look * thin * uInkStrength;
  absb *= 1. + (.5 - height) * 1.2 * uGrain * clamp(c * 2., 0., 1.);

  // the shadow glaze, only in real shade
  float lit = smoothstep(.1, .5, light);
  absb += uShadeAbs * (1. - lit);

  // the tone: grey (the density that gives the same brightness), the darks rolled off toward
  // uDarkest at the same hue
  float grey = -log(max(dot(vec3(.299, .587, .114), exp(-absb)), 1e-4));
  absb = max(mix(vec3(grey), absb, uSaturation), 0.);
  absb *= uDarkest * (1. - exp(-grey / uDarkest)) / max(grey, 1e-4);
  // (what it absorbs, for flat.js to melt)
  if (uOutAbs > .5){ o = vec4(absb, 1.); oId = vec4(uMeltId, 0., 0., 1.); return; }
  o = vec4(pap * exp(-absb), uFloor > .5 ? floorShows() : 1.);
}`,lh=`
precision highp float;
uniform mat4 modelMatrix, viewMatrix, projectionMatrix;
uniform vec3 uMiddle;
in vec3 position;
out float vDepth;
flat out vec3 vMid;
flat out vec2 vProj;
void main(){
  vec4 v = viewMatrix * modelMatrix * vec4(position, 1.);
  vDepth = -v.z;
  vMid = (viewMatrix * modelMatrix * vec4(uMiddle, 1.)).xyz;
  vProj = vec2(projectionMatrix[0][0], projectionMatrix[1][1]);
  gl_Position = projectionMatrix * v;
}`,ch=`
precision highp float;
in float vDepth;
flat in vec3 vMid;
flat in vec2 vProj;
out vec4 o;
uniform float uGrain, uArea, uChunk;
uniform vec3 uOffset;
uniform vec2 uBuffer;
float hash3(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float noise3(vec3 p){
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  vec2 e = vec2(1., 0.);
  return mix(mix(mix(hash3(i), hash3(i + e.xyy), f.x), mix(hash3(i + e.yxy), hash3(i + e.xxy), f.x), f.y),
             mix(mix(hash3(i + e.yyx), hash3(i + e.xyx), f.x), mix(hash3(i + e.yxx), hash3(i + e.xxx), f.x), f.y), f.z);
}
void main(){
  vec2 ndc = gl_FragCoord.xy / uBuffer * 2. - 1.;
  vec2 plane = ndc / vProj * -vMid.z - vMid.xy;
  vec3 at = vec3(plane * uGrain, 0.) + uOffset;
  float chunk = uChunk > 0. ? noise3(vec3(plane * uChunk, 0.) + uOffset.zxy + 7.3) : 0.;
  o = vec4(vDepth, noise3(at), uArea + chunk * .5, noise3(at * 2.7 + 5.1));
}`,jc="60000.",hh=Ks+`
uniform sampler2D uMask;
uniform vec2 uBuffer;   // the mask's part drawn into (device px)
void main(){
  ivec2 t = ivec2(gl_FragCoord.xy);
  vec2 middle = (vec2(t) + .5) * 2., best = vec2(${jc});
  float most = 1e10;
  for (int i = 0; i < 4; i++){
    ivec2 q = t * 2 + ivec2(i % 2, i / 2);
    if (any(greaterThanEqual(q, ivec2(uBuffer))) || texelFetch(uMask, q, 0).r > 0.) continue;
    vec2 off = vec2(q) + .5 - middle;
    float d = dot(off, off);
    if (d < most){ most = d; best = off; }
  }
  o = vec4(best, 0., 1.);
}`,uh=Ks+`
uniform sampler2D uSrc;
uniform vec2 uSize;   // (its part drawn into, texels)
uniform float uStep;
void main(){
  ivec2 p = ivec2(gl_FragCoord.xy), size = ivec2(uSize);
  // (a texel with a bare pixel of its own has the nearest there can be: nothing to look round for.
  // That is every texel but the models' insides, most of the screen.)
  vec2 own = texelFetch(uSrc, p, 0).xy;
  if (max(abs(own.x), abs(own.y)) < 1.){ o = vec4(own, 0., 1.); return; }
  vec2 best = vec2(${jc});
  float most = 1e10;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++){
    ivec2 at = p + ivec2(x, y) * int(uStep);
    if (any(lessThan(at, ivec2(0))) || any(greaterThanEqual(at, size))) continue;
    vec2 off = texelFetch(uSrc, at, 0).xy;
    if (off.x >= ${jc} * .5) continue;
    off += vec2(at - p) * 2.;
    float d = dot(off, off);
    if (d < most){ most = d; best = off; }
  }
  o = vec4(best, 0., 1.);
}`,gg=`
const vec2 RING16[16] = vec2[16](vec2(1, 0), vec2(.924, .383), vec2(.707, .707), vec2(.383, .924),
  vec2(0, 1), vec2(-.383, .924), vec2(-.707, .707), vec2(-.924, .383), vec2(-1, 0), vec2(-.924, -.383),
  vec2(-.707, -.707), vec2(-.383, -.924), vec2(0, -1), vec2(.383, -.924), vec2(.707, -.707), vec2(.924, -.383));
uniform sampler2D uMask;
uniform vec2 uBuffer;
float bare(vec2 p){ return step(texelFetch(uMask, ivec2(clamp(p, vec2(0.), uBuffer - 1.)), 0).r, 0.); }
float around(vec2 p, float r, out vec2 way){
  float f = 0.;
  way = vec2(0.);
  for (int i = 0; i < 16; i++){
    float e = bare(p + RING16[i] * r);
    f += e;
    way += RING16[i] * e;
  }
  return f / 16.;
}
`,dh=Ks+sa+gg+`
uniform sampler2D uBehind, uEdge;
uniform vec4 uThinArea[4];
uniform float uThinChunk[4];
uniform float uPxPerM;
float ridge(float n){ return 1. - abs(n * 2. - 1.); }
void main(){
  vec4 m = texelFetch(uMask, ivec2(gl_FragCoord.xy), 0);
  // (b: the area plus 1, and half the chunk noise past its point)
  int area = int(m.b) - 1;
  if (m.r <= 0. || area < 0) discard;
  vec4 a = uThinArea[min(area, 3)];
  float uThin = a.x, uRough = a.z, uCrisp = a.w;
  if (uThin <= 0. || a.y <= 0.) discard;
  // (the way to the edge from this pixel: uEdge is half the mask across, its way from its texel's middle)
  ivec2 et = ivec2(gl_FragCoord.xy) / 2;
  vec2 off = texelFetch(uEdge, et, 0).xy;
  if (off.x >= ${jc} * .5) discard;
  off += (vec2(et) + .5) * 2. - gl_FragCoord.xy;
  float d = length(off), depth = a.y * uPxPerM / m.r;
  if (d > depth + 3.) discard;
  // (the tooth's noise: on the model just inside the edge, toward here)
  vec4 e = texelFetch(uMask, ivec2(clamp(gl_FragCoord.xy + off - off / max(d, 1e-3) * 1.5, vec2(0.), uBuffer - 1.)), 0);
  if (e.r <= 0.) e = m;
  float spike = pow(ridge(e.g) * .7 + ridge(e.a) * .3, 2.5);
  float reach = depth * mix(1., spike, uRough);
  // (in chunks: how much of it, by a chunk's size here, device px; the chunk at the edge)
  float chunks = smoothstep(2., 6., uThinChunk[min(area, 3)] * uPxPerM / m.r);
  reach *= mix(1., smoothstep(.45, .55, fract(e.b) * 2.), chunks);
  float l;
  sheet(l);
  float paper = (l - uBaseStats.x) / uBaseStats.y;
  float soft = max(mix(reach, 1., uCrisp), 1.);
  float t = uThin * (1. - smoothstep(reach - soft, reach, d - paper * 1.5 * (1. - chunks)));
  if (t <= 0.) discard;
  o = vec4(texelFetch(uBehind, ivec2(gl_FragCoord.xy), 0).rgb, t);
}`,fh=`
precision highp float;
uniform mat4 modelMatrix, viewMatrix, projectionMatrix;
uniform sampler2D uPaint, uSky;
uniform float uPxPerM, uWidth, uLength, uPigment, uHue;
uniform bool uHidden;   // (Quality: a stroke wholly behind the mask left out here)
in vec3 position;
in vec3 aPoint, aForm, aReach;
in float aFar;
in vec2 aPaint;
in vec4 aSeed;
out vec2 vAt;
out float vDepth;
flat out vec3 vInk;
flat out vec4 vSeed;
flat out float vAspect;
const vec2 FAR = vec2(.6, .85);   // (outline.js SHOWS_FROM: FAR.x)
const int INK = 9;
const float HIDDEN = 1.2;   // (outlineStrokeFS COVER.y: this far behind the mask it is covered)
`+gg+Es+`
vec2 onScreen(vec3 v){ vec4 c = projectionMatrix * vec4(v, 1.); return (c.xy / c.w * .5 + .5) * uBuffer; }
void main(){
  gl_Position = vec4(2., 2., 2., 1.);
  vec2 open = textureLod(uSky, aPaint, 0.).rg;
  float sky = open.y > 1e-4 ? clamp(open.x / open.y, 0., 1.) : 1.;
  float weight = smoothstep(FAR.x, FAR.y, aFar) * smoothstep(.45, .7, sky);
  if (weight <= 0.) return;
  // its line on the model: across its clump's normal and round the model (level), turned a little
  // round that normal, either way along
  vec3 normal = normalize(aForm), line = cross(normal, cross(vec3(0., 1., 0.), aReach));
  line = dot(line, line) > 1e-6 ? normalize(line) : vec3(0., 1., 0.);
  float turn = (aSeed.z - .5) * .5;
  line = (line * cos(turn) + cross(normal, line) * sin(turn)) * (aSeed.w < .5 ? -1. : 1.);
  float reach = uLength * (.6 + .8 * aSeed.y) * .5;
  mat4 mv = viewMatrix * modelMatrix;
  vec3 mid = (mv * vec4(aPoint, 1.)).xyz, from = (mv * vec4(aPoint - line * reach, 1.)).xyz, to = (mv * vec4(aPoint + line * reach, 1.)).xyz;
  float depth = -mid.z;
  if (min(-from.z, -to.z) < .05) return;
  vec2 s = onScreen(mid), a = onScreen(from), b = onScreen(to), centre = (a + b) * .5;
  float w = uWidth * uPxPerM / depth * (.75 + .5 * aSeed.x);
  vec2 along = b - a;
  float len = length(along);
  along = len > 1e-3 ? along / len : vec2(1., 0.);
  len = max(len, w);
  if (any(lessThan(centre, vec2(-len))) || any(greaterThan(centre, uBuffer + len))) return;
  // (hidden: the mask in front of it by HIDDEN or more at 5 points along it and 3 across, where
  // its quad is: then each of its pixels would be covered, and none worked out)
  if (uHidden){
    vec2 side = vec2(-along.y, along.x) * w * .6;
    bool shows = false;
    for (int i = 0; i < 15; i++){
      float t = float(i % 5) * .25;
      vec2 q = mix(a, b, t) + side * float(i / 5 - 1);
      float front = texelFetch(uMask, ivec2(clamp(q, vec2(0.), uBuffer - 1.)), 0).r;
      if (front <= 0. || mix(-from.z, -to.z, t) - front < HIDDEN){
        shows = true;
        break;
      }
    }
    if (!shows) return;
  }
  // out from the model's middle, on the screen
  vec2 away = onScreen(mid + normalize(mat3(mv) * aReach) * .05) - s;
  away = length(away) > 1e-4 ? normalize(away) : vec2(0., 1.);
  // its colour: the painting's at it and a little inside the edge, each of INK taps counting as
  // much as the model is round it (3 \xD7 3 of the mask 2 px apart), and it as strong as about one tap
  // of the model there is: so a tap stepping onto or off a part never makes it jump
  vec3 ink = vec3(0.);
  float n = 0.;
  for (int i = 0; i < INK; i++){
    vec2 q = s - away * w * 1.4 * float(i) / float(INK - 1);
    float on = 0.;
    for (int j = 0; j < 9; j++) on += (1. - bare(q + vec2(j % 3 - 1, j / 3 - 1) * 2.)) / 9.;
    // (the canvas as painted over the bare sheet there, as density)
    float lum;
    vec2 uv = q / vec2(textureSize(uPaint, 0));   // (made at the full size: screen.js)
    ink += on * max(-log(max(textureLod(uPaint, uv, 0.).rgb, 1e-3) / max(sheetAt(q, lum), 1e-3)), 0.);
    n += on;
  }
  if (n < .01) return;
  weight *= smoothstep(0., 1., n);
  vec4 r = fract(aSeed.yzwx * vec4(7.31, 13.7, 5.17, 11.3) + aSeed.zwxy);
  vec3 hue = max(1. + uHue * (r.xyz - .5) * 1.5, 0.);
  hue /= max((hue.x + hue.y + hue.z) / 3., 1e-3);
  vInk = ink / n * hue * uPigment * weight * (.85 + .3 * r.w);
  // the quad: along its line, with room for its ragged edge
  vec2 across = vec2(-along.y, along.x);
  vec2 p = centre + along * position.x * len * .5 + across * position.y * w * .5 * 1.3;
  vAt = vec2(position.x, position.y * 1.3);
  vDepth = position.x < 0. ? -from.z : -to.z;
  vSeed = aSeed;
  vAspect = len / w;
  gl_Position = vec4(p / uBuffer * 2. - 1., 0., 1.);
}`,ph=`
precision highp float;
in vec2 vAt;
in float vDepth;
flat in vec3 vInk;
flat in vec4 vSeed;
flat in float vAspect;
out vec4 o;
`+sa+Js+`
uniform sampler2D uMask;
uniform float uDry;
const vec2 COVER = vec2(.3, 1.2);
void main(){
  float cover = 0.;
  for (int i = 0; i < 9; i++){
    ivec2 at = clamp(ivec2(gl_FragCoord.xy) + ivec2(i % 3 - 1, i / 3 - 1) * 2, ivec2(0), ivec2(uScreen) - 1);
    float front = texelFetch(uMask, at, 0).r;
    cover += front > 0. ? smoothstep(COVER.x, COVER.y, vDepth - front) / 9. : 0.;
  }
  if (cover >= 1.) discard;
  float a = vAt.x, b = abs(vAt.y);
  float hw = sqrt(clamp((a + 1.) / .12, 0., 1.)) * (.85 + .15 * smoothstep(-1., -.5, a)) * (1. - .45 * smoothstep(.2, 1., a));
  float l;
  sheet(l);
  float tooth = clamp((l - uBaseStats.x) / uBaseStats.y, -3., 3.);
  float wave = (vnoise(vec2(a * vAspect * 1.2, vSeed.x * 97.)) - .5) * .3;
  float edge = 1. - smoothstep(hw - .05, hw + .02, b + wave - tooth * .04);
  float dry = uDry * 1.3 * smoothstep(0., 1., a);
  float streak = vnoise(vec2(a * 1.5 + vSeed.y * 31., vAt.y * 6. + vSeed.z * 17.));
  float keep = smoothstep(dry - .1, dry + .1, streak * .6 + clamp(.5 + tooth * .2, 0., 1.) * .4 + .1);
  keep *= 1. - smoothstep(.7, .95, a + (streak - .5) * .5);
  float pool = 1. + .2 * smoothstep(.6, 1., b / max(hw, .01));
  float d = edge * keep * pool * (1. - .3 * smoothstep(-.2, 1., a)) * (1. - cover);
  if (d <= .002) discard;
  o = vec4(exp(-vInk * d), 1.);
}`;var Qs={tree:"assets/tree/tree-gX73dL-hN_.glb.js",manifest:"assets/paint/manifest-zQiJYRAk1K.json",paperBase:"assets/paper/paper-texture-base-xJ9Zr2sh7E.webp.js",paperHigh:"assets/paper/paper-texture-highlights-8TjhDCXuF9.webp.js"};var b2=["paint","surface","shaders","floor","model","rough","patches","noise","settings","baked","scene/models","scene/painting","scene/sun"].map(i=>`src/${i}.js`).concat("assets/tree/tree.glb");async function xg(){let i=new URLSearchParams(location.search);if(i.has("live")||i.has("bake"))return null;try{let e=await fetch(Qs.manifest,{cache:"default"});return e.ok?await e.json():null}catch{return null}}async function yg(i){let e=await fetch(new URL(i.file,new URL(Qs.manifest,location.href)));if(!e.ok)throw new Error(`${i.file}: ${e.status}`);return new Blob([await e.arrayBuffer()],{type:"image/webp"})}var _g=i=>createImageBitmap(i,{colorSpaceConversion:"none",premultiplyAlpha:"none",imageOrientation:"none"}),qw=new wt(-1,1,1,-1,0,1),Ld=new we(new mt(2,2));Ld.frustumCulled=!1;var mh=new Ye({glslVersion:$e,vertexShader:ft,depthTest:!1,depthWrite:!1,uniforms:{uImage:{value:null},uMax:{value:new C}},fragmentShader:`
precision highp float;
uniform sampler2D uImage;
uniform vec3 uMax;
out vec4 o;
void main(){
  vec3 v = texelFetch(uImage, ivec2(gl_FragCoord.xy), 0).rgb;
  o = vec4(uMax * v * v, 0.);
}`}),Sg=()=>[mh];function Dd(i,e,t,n){let s=new vn(e);Object.assign(s,{flipY:!1,generateMipmaps:!1,minFilter:je,magFilter:je,colorSpace:_i,needsUpdate:!0}),mh.uniforms.uImage.value=s,mh.uniforms.uMax.value.fromArray(t),Ld.material=mh,i.setRenderTarget(n),i.render(Ld,qw),i.setRenderTarget(null),s.dispose(),e.close?.()}var E2=new Ye({glslVersion:$e,vertexShader:ft,depthTest:!1,depthWrite:!1,uniforms:{uSrc:{value:null}},fragmentShader:`
precision highp float;
uniform sampler2D uSrc;
out vec4 o;
void main(){ o = texelFetch(uSrc, ivec2(gl_FragCoord.xy), 0); }`});var bo=4,Xw=[["position",3],["paintUv",2],["aDab",4],["aAmount",1],["aInk",3]];function Mg(i,e=null){let t=new Ct,n=0,s=null,r=bo+1,a=new Float32Array(r*r*3),o=new Float32Array(r*r*2),l=new C,c=new ee,u=[];for(let d=0;d<bo;d++)for(let h=0;h<bo;h++){let p=d*r+h;u.push(p,p+1,p+r+1,p,p+r+1,p+r)}return(d,h)=>{let p=d.length*u.length;p>n&&(n=Math.max(p,n*2,6144),t.dispose(),s=Xw.map(([y,_])=>{let w=new ot(new Float32Array(n*_),_).setUsage(Si);return t.setAttribute(y,w),w}));let[g,v,f,m,M]=s.map(y=>y.array),b=0;for(let y of d){let _=e?Math.max(y.rw,e(y.point)):y.rw,w=_===y.rw?y:{...y,rw:_,amount:y.amount*(y.rw/_)**2},A=w.rw*h;for(let x=0;x<r;x++)for(let T=0;T<r;T++){let P=x*r+T;i(w,(T/bo*2-1)*A,(x/bo*2-1)*A,l,c),a[3*P]=l.x,a[3*P+1]=l.y,a[3*P+2]=l.z,o[2*P]=c.x,o[2*P+1]=c.y}for(let x of u)g[3*b]=a[3*x],g[3*b+1]=a[3*x+1],g[3*b+2]=a[3*x+2],v[2*b]=o[2*x],v[2*b+1]=o[2*x+1],f[4*b]=w.point.x,f[4*b+1]=w.point.y,f[4*b+2]=w.point.z,f[4*b+3]=w.rw,m[b]=w.amount,w.ink?M.set(w.ink,3*b):M.fill(0,3*b,3*b+3),b++}return s.forEach(y=>{y.clearUpdateRanges(),y.addUpdateRange(0,b*y.itemSize),y.needsUpdate=!0}),t.setDrawRange(0,b),t}}var ra=8.5,aa=8,Yw=128,gh=64,$w=.6;function vh(i=1){let e=Yw*i,t=Math.round(2*ra*e),n=e/t,s=(r,a,o=new ee)=>o.set(.5+r*n,.5-a*n);return{texels:t,density:e,uv:s,geometry(){let r=ra/Math.cos(Math.PI/gh),a=new ee,o=[0,0,0],l=[.5,.5],c=[];for(let p=0;p<gh;p++){let g=2*Math.PI*p/gh,v=r*Math.cos(g),f=r*Math.sin(g);o.push(v,0,f),s(v,f,a),l.push(a.x,a.y),c.push(0,1+(p+1)%gh,1+p)}let u=o.length/3,d=new Float32Array(u*3);for(let p=0;p<u;p++)d[3*p+1]=1;let h=new Ct;return h.setIndex(c),h.setAttribute("position",new St(o,3)),h.setAttribute("normal",new ot(d,3)),h.setAttribute("formNormal",new ot(d,3)),h.setAttribute("paintUv",new St(l,2)),h.setAttribute("uv",h.attributes.paintUv),h.computeBoundingSphere(),h},dabs:{dabGeometry:Mg((r,a,o,l,c)=>{l.set(r.point.x+a,0,r.point.z+o),s(l.x,l.z,c)},()=>$w/e)}}}var wg=new URLSearchParams(location.search).get("tier"),jw=wg?wg==="phone":matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<700,kn=jw?{name:"phone",floorDetail:.5,pixels:22e5,shadow:1024,level:0,probe:!1}:{name:"full",floorDetail:1,pixels:32e5,shadow:2048,level:0,probe:!0};var Zw=vh(kn.floorDetail).texels,bg=i=>new Qa().loadAsync(i).then(e=>(e.wrapS=e.wrapT=mi,e)),Eg=xg(),Eo={tree:og(Qs.tree),photos:Promise.all([bg(Qs.paperBase),bg(Qs.paperHigh)]),manifest:Eg,pictures:Eg.then(i=>new Map((i?.layers??[]).filter(e=>e.model!=="Floor"||e.size[0]===Zw).map(e=>[e.id,yg(e).catch(()=>null)])))};var Kw={display:[[ah,oh],[lh,ch],[ft,hh],[ft,uh],[ft,dh],[fh,ph],[ft,Kc],[ia,nh],[ft,ih]],brush:[[ft,Jc],[ft,Qc],[ft,eh],[_o,Mo],[So,Mo],[_o,wo],[So,wo],[ft,rh]],painter:[[ia,th],[ia,sh]]};function xh(i,e,t,n=[]){let s=new Mt,r=new mt(1,1),a=[...Kw[t].map(([o,l])=>new Ye({glslVersion:$e,vertexShader:o,fragmentShader:l})),...n];for(let o of a)s.add(Object.assign(new we(r,o),{frustumCulled:!1}));return i.compileAsync(s,e)}var Mi=1024,Tg=1200,la=1/60,jt={stain:.51,stainWet:.03,absorb:.2,wetFull:.46,reach:2,flowSpeed:28,flowScale:3.2,edgeFlow:70,chroma:.14,level:.125,frontDry:.9,frontSoft:.35,tideDry:10,liftFade:3,relief:.03,speed:1.15},wh=new wt(-1,1,1,-1,0,1),Nd=new we(new mt(2,2));Nd.frustumCulled=!1;var er=(i,e,t={})=>new Ye({glslVersion:$e,vertexShader:ft,fragmentShader:i,uniforms:e,depthTest:!1,depthWrite:!1,...t});function Ts(i,e,t){Nd.material=e,i.setRenderTarget(t),i.render(Nd,wh)}var Ud={blending:Rn,blendEquation:Vt,blendEquationAlpha:so,blendSrc:Gt,blendDst:Gt,blendSrcAlpha:Gt,blendDstAlpha:Gt},Jw={...Ud,blendEquation:so},Od=null;function ca(){return Od??=new Oe(Mi,Mi,{wrapS:mi,wrapT:mi,depthBuffer:!1,minFilter:Ii,magFilter:et,generateMipmaps:!0}),Od.texture}var Fd=er(Kc,{uSeed:{value:1},uCells:{value:0}});function Pg(i,e){e!==Fd.uniforms.uCells.value&&(Fd.uniforms.uCells.value=e,ca(),Ts(i,Fd,Od))}var To=512,nr=new Kn;{let i=new mt(2,2);nr.index=i.index,nr.setAttribute("position",i.attributes.position)}var Bd=new Yt(new Float32Array(To*4),4).setUsage(Si),kd=new Yt(new Float32Array(To*4),4).setUsage(Si),Hd=new Yt(new Float32Array(To*3),3).setUsage(Si);nr.setAttribute("aDab",Bd);nr.setAttribute("aRect",kd);nr.setAttribute("aInk",Hd);var zd=new we(nr);zd.frustumCulled=!1;var yh=new we;yh.frustumCulled=!1;var Qw=[0,0,0];function Ag(i,e,t,n,s){if(s){yh.geometry=s.dabGeometry(n,e.uniforms.uReach.value),yh.material=e,i.setRenderTarget(t),i.render(yh,wh);return}for(let r=0;r<n.length;r+=To){let a=n.slice(r,r+To);a.forEach(({u:o,v:l,r:c,amount:u,rect:d,ink:h},p)=>{Bd.array.set([o,l,c,u],p*4),kd.array.set(d,p*4),Hd.array.set(h??Qw,p*3)}),Bd.needsUpdate=kd.needsUpdate=Hd.needsUpdate=!0,nr.instanceCount=a.length,zd.material=e,i.setRenderTarget(t),i.render(zd,wh)}}var _h=new we;_h.frustumCulled=!1;var Rg=er(eh,{uState:{value:null},uFixed:{value:null},uSoft:{value:null},uRedirect:{value:null}}),Cg=null,eb=(i,e)=>(Cg??=i.extensions.has("EXT_color_buffer_float"),Cg?{type:oo,format:lo,depthBuffer:!1,generateMipmaps:!1,minFilter:et,magFilter:et,wrapS:e?mi:Yn}:bh(1,nn,e)),bh=(i,e=nn,t=!1)=>({type:ht,format:e,count:i,depthBuffer:!1,generateMipmaps:!1,minFilter:et,magFilter:et,wrapS:t?mi:Yn});function tb(i,e,t){let n=new Oe(i,e,bh(3,nn,t));return n.textures[2].format=Pn,n}var Sh=er(`
precision highp float;
uniform sampler2D uState, uFixed;
out vec4 o;
void main(){
  ivec2 q = ivec2(gl_FragCoord.xy);
  o = vec4(texelFetch(uState, q, 0).rgb + texelFetch(uFixed, q, 0).rgb, 0.);
}`,{uState:{value:null},uFixed:{value:null}}),Vd=er(`
precision highp float;
uniform sampler2D uDry;
layout(location = 0) out vec4 o;
layout(location = 1) out vec4 o2;
layout(location = 2) out vec4 o3;
void main(){
  o = vec4(0.);
  o2 = vec4(texelFetch(uDry, ivec2(gl_FragCoord.xy), 0).rgb, 0.);
  o3 = vec4(0.);
}`,{uDry:{value:null}}),Ig=()=>[Sh,Vd],Hn=new Un(new Uint8Array(4),1,1);Hn.needsUpdate=!0;var Gd=2e3,tr=new Map,Wd=0;function qd(i,e){return tr.get(i)?.pop()?.target??e()}function oa(i,e){e&&(tr.has(i)||tr.set(i,[]),tr.get(i).push({target:e,at:performance.now()}),clearTimeout(Wd),Wd=setTimeout(Lg,Gd+50))}function Lg(){let i=performance.now();for(let[e,t]of tr){for(let n=t.length-1;n>=0;n--)i-t[n].at<Gd||(t[n].target.dispose(),t.splice(n,1));t.length||tr.delete(e)}tr.size&&(Wd=setTimeout(Lg,Gd))}var Xd=(i,e,t,n)=>`${i} ${e}x${t}${n?" wrap":""}`,Dg=(i,e,t)=>qd(Xd("state",i,e,t),()=>tb(i,e,t)),Mh=new Map;function nb(i,e,t){let n=`${i}x${e}${t?" wrap":""}`;Mh.has(n)||Mh.set(n,{key:n,w:i,h:e,wrap:t,target:Dg(i,e,t),users:0});let s=Mh.get(n);return s.users++,s}var Eh=class{constructor(e,t,n=null,s=1,r=null,a=!1){let[o,l]=Array.isArray(t)?t:[t,t];this.renderer=e,this.size=t,this.dims=[o,l],this.wrap=a,this.mesh=r,this.end=0,this.seed=s,this.state=null,this.spare=null,this.dry=null,this.wash=null,this.washed=!1,this.flow=null,this.redirectFrom=n}get redirect(){return typeof this.redirectFrom=="function"?this.redirectFrom():this.redirectFrom}prepare(){if(this.flow)return;let[e,t]=this.dims,n=this.renderer,s=this.seed,r=this.mesh,a=this.redirect;this.flow=new Oe(256,256,bh(1,qt));let o=ca(),l=new ee(1/e,1/t),c=new ee(e/Mi,t/Mi),u=new ee(e/Tg,t/Tg),d=er(Jc,{uSeed:{value:s},uExtent:{value:u},uScale:{value:jt.flowScale}});Ts(n,d,this.flow),d.dispose(),this.sim=er(rh,{uState:{value:null},uFixed:{value:null},uSoft:{value:null},uFlow:{value:this.flow.texture},uPaper:{value:o},uRedirect:{value:a},uCharts:{value:!!a},uTexel:{value:l},uPaperScale:{value:c},uDt:{value:la},uFlowSpeed:{value:jt.flowSpeed},uBleed:{value:0},uReach:{value:jt.reach},uFringe:{value:0},uLevel:{value:jt.level},uDecay:{value:1},uAbsorb:{value:jt.absorb},uEdgeFlow:{value:jt.edgeFlow},uWetFull:{value:jt.wetFull},uFrontDry:{value:jt.frontDry},uFrontSoft:{value:jt.frontSoft},uTide:{value:0},uTideDry:{value:jt.tideDry},uLift:{value:1},uLiftFade:{value:jt.liftFade},uSoftBleed:{value:0},uSoftSpread:{value:0},uSoftLift:{value:0},uChroma:{value:new C(1+.85*jt.chroma,1+.15*jt.chroma,Math.max(.25,1-.65*jt.chroma))}});let h=(p,g,v)=>new Ye({glslVersion:$e,vertexShader:r?So:_o,fragmentShader:p,side:bt,depthTest:!1,depthWrite:!1,...v,uniforms:{uReach:{value:3},uTexel:{value:l},uPaper:{value:o},uPaperScale:{value:c},...g}});this.stainMat=h(Mo,{uSeed:{value:s},uExtent:{value:u},uRagged:{value:.8}},Jw),this.splatMat=h(wo,{uWash:{value:null},uInk:{value:new C},uWaterScale:{value:3},uStain:{value:0},uStainWet:{value:0},uWet:{value:0},uRewet:{value:0},uWetFull:{value:jt.wetFull},uDryBrush:{value:0},uLift:{value:0},uSoften:{value:0},uFlat:{value:0},uBrush:{value:0}},Ud),this.clearMat=er(Qc,{})}get live(){return!!this.state}get empty(){return!this.state&&!this.dry}textures(){return this.state?[this.state.textures[0],this.state.textures[1]]:[this.dry?.texture??Hn,Hn]}hydrate(){if(this.state)return;this.prepare();let[e,t]=this.dims,n=this.renderer;this.state=Dg(e,t,this.wrap),this.spare=nb(e,t,this.wrap),this.dry?(Vd.uniforms.uDry.value=this.dry.texture,Ts(n,Vd,this.state),oa(this.key("dry"),this.dry),this.dry=null):Ts(n,this.clearMat,this.state),n.setClearColor(0,0),this.wash||(this.wash=qd(this.key("wash"),()=>new Oe(e,t,bh(1,Pn,this.wrap))),n.setRenderTarget(this.wash),n.clear(!0,!1,!1)),this.splatMat.uniforms.uWash.value=this.wash.texture}key(e){return Xd(e,...this.dims,this.wrap)}takeDry(){let[e,t]=this.dims;return qd(this.key("dry"),()=>new Oe(e,t,eb(this.renderer,this.wrap)))}compact(){this.state&&(this.dry=this.takeDry(),Sh.uniforms.uState.value=this.state.textures[0],Sh.uniforms.uFixed.value=this.state.textures[1],Ts(this.renderer,Sh,this.dry),this.release())}release(){if(oa(this.key("state"),this.state),this.state=null,this.spare&&--this.spare.users===0){let{w:e,h:t,wrap:n}=this.spare;oa(Xd("state",e,t,n),this.spare.target),Mh.delete(this.spare.key)}this.spare=null,this.washed||(oa(this.key("wash"),this.wash),this.wash=null)}loadDry(e){this.clear(),this.dry=this.takeDry(),e(this.dry)}clear(){this.release(),oa(this.key("dry"),this.dry),this.dry=null,oa(this.key("wash"),this.wash),this.wash=null,this.washed=!1,this.end=0}wipe(){let e=this.renderer;Ts(e,this.clearMat,this.state),e.setClearColor(0,0),e.setRenderTarget(this.wash),e.clear(!0,!1,!1),this.washed=!1,this.end=0}lay(e,t,n=!1){!n&&this.state?this.wipe():n||this.clear(),this.hydrate(),_h.geometry=e,_h.material=t;let s={blending:t.blending};n&&Object.assign(t,Ud),this.renderer.setRenderTarget(this.state),this.renderer.render(_h,wh),n&&(t.blending=s.blending);let r=this.redirect;if(!r)return;let a=Rg.uniforms;a.uState.value=this.state.textures[0],a.uFixed.value=this.state.textures[1],a.uSoft.value=this.state.textures[2],a.uRedirect.value=r,Ts(this.renderer,Rg,this.spare.target),[this.state,this.spare.target]=[this.spare.target,this.state]}splat(e,t){this.hydrate();let n=this.splatMat.uniforms;n.uWaterScale.value=t.waterScale,n.uReach.value=t.waterScale*3;for(let s of["stain","stainWet","wet","rewet","lift","soften","dryBrush","flat"])n[`u${s[0].toUpperCase()}${s.slice(1)}`].value=t[s];n.uBrush.value=t.brush??0,Ag(this.renderer,this.splatMat,this.state,t.ink?e.map(s=>s.ink?s:{...s,ink:t.ink}):e,this.mesh)}stain(e){this.hydrate(),this.washed=!0,this.stainMat.uniforms.uReach.value=2.6,Ag(this.renderer,this.stainMat,this.wash,e,this.mesh)}step({bleed:e,decay:t,fringe:n,tide:s}){this.hydrate();let r=this.sim.uniforms;r.uState.value=this.state.textures[0],r.uFixed.value=this.state.textures[1],r.uSoft.value=this.state.textures[2],r.uBleed.value=e,r.uDecay.value=t,r.uFringe.value=n,r.uTide.value=s,Ts(this.renderer,this.sim,this.spare.target),[this.state,this.spare.target]=[this.spare.target,this.state]}dispose(){if(this.clear(),!!this.flow){this.flow.dispose();for(let e of[this.sim,this.stainMat,this.splatMat,this.clearMat])e.dispose()}}};var Xi=new C;function Ao(i,e,t,n,s=0){let r=i.geometry;r.boundingBox||r.computeBoundingBox();let{min:a,max:o}=r.boundingBox,l=1/0,c=1/0,u=-1/0,d=-1/0;for(let f=0;f<8;f++){if(Xi.set(f&1?o.x:a.x,f&2?o.y:a.y,f&4?o.z:a.z).applyMatrix4(i.matrixWorld).applyMatrix4(e.matrixWorldInverse),Xi.z>-e.near)return[0,0,t,n];Xi.applyMatrix4(e.projectionMatrix),l=Math.min(l,Xi.x),u=Math.max(u,Xi.x),c=Math.min(c,Xi.y),d=Math.max(d,Xi.y)}let h=Math.max(0,Math.floor((l*.5+.5)*t-s)),p=Math.min(t,Math.ceil((u*.5+.5)*t+s)),g=Math.max(0,Math.floor((c*.5+.5)*n-s)),v=Math.min(n,Math.ceil((d*.5+.5)*n+s));return p>h&&v>g?[h,g,p-h,v-g]:null}var H2=new C,z2=new Ge,V2=new C;function Fg(i,e){let t=i.geometry;if(t.boundingBox||t.computeBoundingBox(),t.boundingBox.isEmpty())return 1/0;let{min:n,max:s}=t.boundingBox,r=1/0;for(let a=0;a<8;a++)Xi.set(a&1?s.x:n.x,a&2?s.y:n.y,a&4?s.z:n.z).applyMatrix4(i.matrixWorld).applyMatrix4(e.matrixWorldInverse),r=Math.min(r,-Xi.z);return Math.max(r,e.near)}var Yi=([i,e,t,n],s)=>{let r=Math.floor(i*s),a=Math.floor(e*s);return[r,a,Math.ceil((i+t)*s)-r,Math.ceil((e+n)*s)-a]};function Th(i,e){if(!e||i.length!==e.length)return!1;for(let t=0;t<i.length;t++)if(i[t]!==e[t])return!1;return!0}var It={size:new ee(1,1),full:new ee(1,1),target:null};function Jn(i,e=1){let t=Math.max(1,Math.ceil(It.full.x/e)),n=Math.max(1,Math.ceil(It.full.y/e));(i.width!==t||i.height!==n)&&i.setSize(t,n);let s=Math.min(t,Math.max(1,Math.ceil(It.size.x/e))),r=Math.min(n,Math.max(1,Math.ceil(It.size.y/e)));return i.viewport.set(0,0,s,r),As(i),[s,r]}function As(i){let e=i.viewport;i.scissor.set(0,0,e.z,e.w),i.scissorTest=e.z<i.width||e.w<i.height}function Yd(i,e){let t=It.full.x,n=It.full.y;if(!e||e.userData.made!==`${t}\xD7${n}`)return e?.dispose(),e=new $a(t,n),e.userData.made=`${t}\xD7${n}`,i.copyFramebufferToTexture(e),e;let s=e.image;return s.width=Math.min(t,It.size.x),s.height=Math.min(n,It.size.y),i.copyFramebufferToTexture(e),s.width=t,s.height=n,e}var ir=127.5,ib=new wt(-1,1,1,-1,0,1),Ah=new we(new mt(2,2),new Ye({glslVersion:$e,vertexShader:ft,depthTest:!1,depthWrite:!1,uniforms:{uSrc:{value:null}},fragmentShader:`
precision highp float;
uniform sampler2D uSrc;
out vec4 o;
void main(){ o = vec4(texelFetch(uSrc, ivec2(gl_FragCoord.xy), 0).r); }`}));Ah.frustumCulled=!1;var Ro=new Oe(1,1,{depthBuffer:!1,generateMipmaps:!1}),Ng=()=>[Ah.material];function Ug(i,e,t){let n=Math.max(1,...t.map(l=>l.slot[0]+l.slot[2])),s=Math.max(1,...t.map(l=>l.slot[1]+l.slot[3]));(Ro.width!==n||Ro.height!==s)&&Ro.setSize(n,s),Ah.material.uniforms.uSrc.value=e,i.setRenderTarget(Ro),i.render(Ah,ib);let r=new Uint8Array(n*s*4);i.readRenderTargetPixels(Ro,0,0,n,s,r);let a=new Float32Array(n*s).fill(1);for(let l of t)sb(r,n,l,a);let o=new Un(a,n,s,Pn,Cn);return o.needsUpdate=!0,o}function sb(i,e,{slot:[t,n,s,r],reach:a},o){let l=(b,y)=>i[4*((n+y)*e+t+b)],c=new Map,u=(b,y)=>{(c.get(b)??c.set(b,[]).get(b)).push(y),(c.get(y)??c.set(y,[]).get(y)).push(b)},d=(b,y)=>(y*s+b)*2,h=(b,y)=>(y*s+b)*2+1;for(let b=0;b<r-1;b++)for(let y=0;y<s-1;y++){let _=l(y,b),w=l(y+1,b),A=l(y+1,b+1),x=l(y,b+1),T=_>ir|(w>ir)<<1|(A>ir)<<2|(x>ir)<<3;if(T===0||T===15)continue;let P=d(y,b),R=h(y+1,b),D=d(y,b+1),N=h(y,b),L=(_+w+A+x)/4>ir;switch(T){case 1:case 14:u(N,P);break;case 2:case 13:u(P,R);break;case 3:case 12:u(N,R);break;case 4:case 11:u(R,D);break;case 6:case 9:u(P,D);break;case 7:case 8:u(N,D);break;case 5:L?(u(P,R),u(D,N)):(u(N,P),u(R,D));break;case 10:L?(u(N,P),u(R,D)):(u(P,R),u(D,N));break;default:break}}let p=b=>{let y=b>>1,_=y%s,w=(y-_)/s;if(b&1){let T=l(_,w),P=l(_,w+1);return[_,w+(ir-T)/(P-T)]}let A=l(_,w),x=l(_+1,w);return[_+(ir-A)/(x-A),w]},g=new Set,v=[],f=b=>{let y=[b];g.add(b);for(let _=b;;){let w=c.get(_).find(A=>!g.has(A));if(w===void 0)break;y.push(w),g.add(w),_=w}return y};for(let[b,y]of c)y.length===1&&!g.has(b)&&v.push({keys:f(b),closed:!1});for(let b of c.keys())g.has(b)||v.push({keys:f(b),closed:!0});let m=new Float32Array(s*r).fill(1/0),M=Math.ceil(a);for(let{keys:b,closed:y}of v){if(b.length<3)continue;let _=b.map(p);if(y){let P=0;for(let D=0;D<_.length;D++){let[N,L]=_[D],[O,F]=_[(D+1)%_.length];P+=N*F-O*L}P>0&&_.reverse();let R=0;for(let D=1;D<_.length;D++)_[D][1]>_[R][1]&&(R=D);_=[..._.slice(R),..._.slice(0,R)]}let w=_.length,A=y?w:w-1,x=new Float32Array(A+1);for(let P=0;P<A;P++){let[R,D]=_[P],[N,L]=_[(P+1)%w];x[P+1]=x[P]+Math.hypot(N-R,L-D)}let T=x[A]||1;for(let P=0;P<A;P++){let[R,D]=_[P],[N,L]=_[(P+1)%w],O=x[P]/T,F=x[P+1]/T,U=N-R,z=L-D,G=U*U+z*z||1e-9,X=Math.max(0,Math.floor(Math.min(R,N)-M)),Z=Math.min(s-1,Math.ceil(Math.max(R,N)+M)),se=Math.max(0,Math.floor(Math.min(D,L)-M)),ae=Math.min(r-1,Math.ceil(Math.max(D,L)+M));for(let Pe=se;Pe<=ae;Pe++)for(let ye=X;ye<=Z;ye++){let Fe=Math.min(Math.max(((ye-R)*U+(Pe-D)*z)/G,0),1),$=R+Fe*U-ye,K=D+Fe*z-Pe,ce=$*$+K*K,Te=Pe*s+ye;ce<m[Te]&&(m[Te]=ce,o[(n+Pe)*e+t+ye]=O+Fe*(F-O))}}}}var rb=3,$i=4,Tt=8,Og=4096,Bg=new wt(-1,1,1,-1,0,1),kg=(i,e,t={})=>{let n=new we(new mt(2,2),new Ye({glslVersion:$e,vertexShader:ft,fragmentShader:i,uniforms:e,depthTest:!1,depthWrite:!1,...t}));return n.frustumCulled=!1,n},ha=i=>({value:Array.from({length:Tt},i)}),ab=`
precision highp float;
uniform mat4 modelMatrix, viewMatrix, projectionMatrix;
uniform vec4 uPlace;
in vec3 position;
void main(){
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.);
  gl_Position.xy = gl_Position.xy * uPlace.xy + uPlace.zw * gl_Position.w;
}`,ob=`
precision highp float;
uniform vec4 uSlot;
out vec4 o;
void main(){
  if (any(lessThan(gl_FragCoord.xy, uSlot.xy)) || any(greaterThanEqual(gl_FragCoord.xy, uSlot.zw))) discard;
  o = vec4(1.);
}`,lb=`
precision highp float;
precision highp int;
uniform sampler2D uSrc;
uniform vec2 uStep;
uniform float uMode;
uniform vec4 uSlot[${Tt}], uBounds[${Tt}];
uniform float uReach[${Tt}];
uniform int uTaps[${Tt}], uCount;   // (taps each way, about one a texel, at most 12)
out vec4 o;
void main(){
  int j = -1;
  for (int i = 0; i < ${Tt}; i++){
    if (i >= uCount) break;
    if (all(greaterThanEqual(gl_FragCoord.xy, uSlot[i].xy)) && all(lessThan(gl_FragCoord.xy, uSlot[i].zw))) j = i;
  }
  if (j < 0){ o = vec4(0.); return; }
  vec2 uv = gl_FragCoord.xy / vec2(textureSize(uSrc, 0));
  vec4 b = uBounds[j];
  // (growing, a texel that is all silhouette stays so, and shrinking, one with none of it: no need
  // to look round it; that is most of a slot, the silhouette's inside or what lies round it)
  float here = textureLod(uSrc, clamp(uv, b.xy, b.zw), 0.).r;
  if (uMode > 1.5 ? here <= 0. : uMode > .5 && here >= 1.){ o = vec4(here); return; }
  int taps = uTaps[j];
  float reach = uReach[j], h = reach / float(taps), sigma = reach / 3., sum = 0., weight = 0., most = 0., least = 1.;
  for (int i = -taps; i <= taps; i++){
    float x = float(i) * h, w = exp(-x * x / (2. * sigma * sigma));
    float v = textureLod(uSrc, clamp(uv + uStep * x, b.xy, b.zw), 0.).r;
    sum += w * v;
    weight += w;
    most = max(most, v);
    least = min(least, v);
  }
  o = vec4(uMode > 1.5 ? least : uMode > .5 ? most : sum / weight);
}`,cb=`
precision highp float;
precision highp int;
uniform sampler2D uShape;
uniform vec2 uScreen;
uniform int uCount;
uniform vec4 uLine[${Tt}], uView[${Tt}], uBounds[${Tt}];
uniform vec2 uCentre[${Tt}];
uniform float uMetre[${Tt}], uSigma[${Tt}], uWidth[${Tt}], uWobble[${Tt}], uDrift[${Tt}], uPressure[${Tt}], uSeed[${Tt}];
uniform vec3 uInk[${Tt}];   // the line's colour as density, times its darkness, over INK (pencil.js)
uniform float uDrawn;         // how much of each line is drawn, 0..1 (1: all of it; the opening, drawon.js)
uniform sampler2D uOrder;     // where along its line each texel of the atlas lies, 0..1 (drawon.js)
out vec4 o;
#define TIP .025              // (the pen's tip: how much of a line fades in as it is drawn)
float hash(vec2 p, float seed){ p = fract(p * vec2(123.34, 456.21) + seed * 0.1031); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p, float seed){
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i, seed), hash(i + vec2(1, 0), seed), f.x), mix(hash(i + vec2(0, 1), seed), hash(i + vec2(1, 1), seed), f.x), f.y);
}
vec2 drift(vec2 q, float seed){ return vec2(vnoise(q, seed), vnoise(q + 31.7, seed)) * 2. - 1.; }
// (s: where on the screen, 0..1 across it)
float shape(int j, vec2 s){
  vec4 v = uView[j], b = uBounds[j];
  return texture(uShape, clamp((v.xy + s * v.zw) / vec2(textureSize(uShape, 0)), b.xy, b.zw)).r;
}
// How much of the line at s is drawn yet: its place along the line, from the four texels round it
// (only the nearest one's where they differ much: where the line's end meets its start, or two
// parts of it pass close), against uDrawn.
float drawnAt(int j, vec2 s){
  vec4 v = uView[j];
  vec2 atlas = vec2(textureSize(uShape, 0));
  vec2 p = clamp(v.xy + s * v.zw, uBounds[j].xy * atlas, uBounds[j].zw * atlas) - .5;
  ivec2 i = ivec2(floor(p)), most = textureSize(uOrder, 0) - 1;
  vec2 f = fract(p);
  float a = texelFetch(uOrder, clamp(i, ivec2(0), most), 0).r;
  float b = texelFetch(uOrder, clamp(i + ivec2(1, 0), ivec2(0), most), 0).r;
  float c = texelFetch(uOrder, clamp(i + ivec2(0, 1), ivec2(0), most), 0).r;
  float d = texelFetch(uOrder, clamp(i + ivec2(1, 1), ivec2(0), most), 0).r;
  float t = max(max(a, b), max(c, d)) - min(min(a, b), min(c, d)) > .1
    ? (f.y < .5 ? (f.x < .5 ? a : b) : (f.x < .5 ? c : d))
    : mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  float front = uDrawn * (1. + TIP);
  return 1. - smoothstep(front - TIP, front, t);
}
void main(){
  vec4 sum = vec4(0.);
  for (int j = 0; j < ${Tt}; j++){
    if (j >= uCount) break;
    vec4 r = uLine[j];
    if (any(lessThan(gl_FragCoord.xy, r.xy)) || any(greaterThanEqual(gl_FragCoord.xy, r.zw))) continue;
    float seed = uSeed[j], metre = uMetre[j];
    // (well inside or outside its shape, further than the drift and the line reach: no line here,
    // only its shape hiding the lines behind it)
    float here = shape(j, gl_FragCoord.xy / uScreen);
    if ((here < .005 || here > .995) && uWobble[j] / metre + uWidth[j] + 2. < 2.5 * uSigma[j]){
      if (here > .5) sum = vec4(0., 0., 0., 1.);
      continue;
    }
    vec2 q = (gl_FragCoord.xy - uCentre[j]) * metre / uDrift[j];
    vec2 move = drift(q, seed) + .35 * drift(q * 2.7 + 9.2, seed);
    vec2 s = (gl_FragCoord.xy + move * uWobble[j] / metre) / uScreen;
    // how far the edge is (device px, + inside): the shape there over its slope, across a texel
    vec2 h = 1. / uView[j].zw, workPx = uScreen * h;
    float b = shape(j, s);
    vec2 g = vec2(shape(j, s + vec2(h.x, 0.)) - shape(j, s - vec2(h.x, 0.)), shape(j, s + vec2(0., h.y)) - shape(j, s - vec2(0., h.y))) / (2. * workPx);
    float slope = length(g), d = (b - .5) / max(slope, 1e-6);
    float press = mix(1., smoothstep(.2, .8, vnoise(q * 1.3 + 57.1, seed)), uPressure[j]);
    float hw = uWidth[j] * .5 * (.7 + .3 * press);
    float line = (1. - smoothstep(hw * .35, hw + 1., abs(d))) * press;
    // (only on a real edge, not where the blur leaves a flat half between two parts)
    line *= smoothstep(.15, .4, slope * uSigma[j] * 2.5066);
    // (the opening: as much of it as is drawn yet)
    if (uDrawn < 1.) line *= drawnAt(j, s);
    vec4 c = vec4(line * uInk[j], max(line, smoothstep(-1., 1., d)));
    sum = c + sum * (1. - c.a);
  }
  o = sum;
}`,Rh=class{constructor(e){this.renderer=e;let t={format:Pn,depthBuffer:!1,generateMipmaps:!1};this.mask=new Oe(1,1,{...t,samples:4}),this.blurs=[new Oe(1,1,{...t,type:ht}),new Oe(1,1,{...t,type:ht})],this.target=new Oe(1,1,{depthBuffer:!1}),this.texture=this.target.texture,this.flats=new Mt,this.flats.matrixWorldAutoUpdate=!1,this.flatMeshes=[],this.probe=new we,this.probe.matrixAutoUpdate=!1,this.spread=kg(lb,{uSrc:{value:null},uStep:{value:new ee},uMode:{value:0},uCount:{value:0},uSlot:ha(()=>new Ke),uBounds:ha(()=>new Ke),uReach:{value:new Float32Array(Tt)},uTaps:{value:new Int32Array(Tt)}}),this.line=kg(cb,{uShape:{value:this.blurs[1].texture},uScreen:{value:new ee},uCount:{value:0},uLine:ha(()=>new Ke),uView:ha(()=>new Ke),uBounds:this.spread.material.uniforms.uBounds,uCentre:ha(()=>new ee),uMetre:{value:new Float32Array(Tt)},uSigma:{value:new Float32Array(Tt)},uWidth:{value:new Float32Array(Tt)},uWobble:{value:new Float32Array(Tt)},uDrift:{value:new Float32Array(Tt)},uPressure:{value:new Float32Array(Tt)},uSeed:{value:new Float32Array(Tt)},uInk:ha(()=>new C),uDrawn:{value:1},uOrder:{value:null}}),this.key="",this.drawn=1,this.shown=1,this.shapes=[],this.serial=0,this.ordered=-1,this.lines=null}warm(e){let t=new Mt,n=new mt(1,1),s=this.flatMaterial();for(let r of[this.spread.material,this.line.material,s,...Ng()])t.add(Object.assign(new we(n,r),{frustumCulled:!1}));return this.renderer.compileAsync(t,e)}flatMaterial(){return new Ye({glslVersion:$e,vertexShader:ab,fragmentShader:ob,side:bt,depthTest:!1,depthWrite:!1,uniforms:{uPlace:{value:new Ke},uSlot:{value:new Ke}}})}draw(e,t,n,s){let r=this.renderer,a=r.domElement;t.updateMatrixWorld();let o=It.size,l=Math.ceil(a.clientWidth||innerWidth),c=Math.ceil(a.clientHeight||innerHeight),u=[...t.matrixWorld.elements,...t.projectionMatrix.elements,o.x,o.y,l,c,...e.flatMap(F=>{let U=n(F);return[F.model.geometry.id,...F.mesh.matrixWorld.elements,U.pencilStrength,U.pencilColor,U.pencilSimplify,U.pencilWidth,U.pencilWobble,U.pencilDrift,U.pencilPressure]})];if(Th(u,this.key)){this.drawn!==this.shown&&this.drawLines();return}this.key=u,this.shapes=[],this.serial++,this.lines=null,Jn(this.target),r.setRenderTarget(this.target),r.clear();let d=t.getWorldDirection(new C),h=e.filter(F=>n(F).pencilStrength>0).map(F=>{let U=F.model.geometry;U.boundingSphere||U.computeBoundingSphere();let z=U.boundingSphere.center.clone().applyMatrix4(F.mesh.matrixWorld);return{m:F,centre:z,depth:z.clone().sub(t.position).dot(d)}});for(let F of h){let U=F.m.over&&h.find(z=>z.m===F.m.over);U&&(F.order=U.depth-1e-4)}let p=h.filter(F=>F.depth>t.near).sort((F,U)=>(U.order??U.depth)-(F.order??F.depth)).slice(0,Tt),g=2*Math.tan(at.degToRad(t.fov)/2)/c,v=1,f=[];for(let F=0;F<8;F++){f=[];for(let Z of p){let se=n(Z.m),ae=Z.depth*g,Pe=se.pencilSimplify/100/ae,ye=Math.max(1,Pe/rb)*v,Fe=Z.centre.clone().project(t),$=(Fe.x*.5+.5)*l/ye,K=(Fe.y*.5+.5)*c/ye,ce=Math.ceil($)-$,Te=Math.ceil(K)-K,re=l/ye,ke=c/ye,gt=Math.max(1,Math.ceil(re+ce)),Xe=Math.max(1,Math.ceil(ke+Te));this.probe.geometry=Z.m.model.geometry,this.probe.matrixWorld.copy(Z.m.mesh.matrixWorld);let Je=Ao(this.probe,t,l,c,Pe+se.pencilWobble/100/ae+se.pencilWidth+4);if(!Je)continue;let[vt,nt,Dt,Jt]=Je,rn=8*Pe,[Ft,Wt,H,fn]=Yi([vt-rn+ce*ye,nt-rn+Te*ye,Dt+2*rn,Jt+2*rn],1/ye),dt=Math.max(0,Ft),I=Math.max(0,Wt);f.push({...Z,P:se,metre:ae,simplify:Pe,k:ye,w:gt,h:Xe,fx:ce,fy:Te,vw:re,vh:ke,mid:Fe,lineRect:Je,work:[dt,I,Math.min(gt,Ft+H)-dt,Math.min(Xe,Wt+fn)-I]})}let U=Math.max(1024,l),z=0,G=0,X=0;for(let Z of[...f].sort((se,ae)=>ae.work[3]-se.work[3])){let[,,se,ae]=Z.work;z+se>U&&(z=0,G+=X,X=0),Z.slot=[z,G,se,ae],z+=se,X=Math.max(X,ae)}if(this.needed=[U,G+X],G+X<=Og)break;v*=1.25}if(!f.length)return;let[m,M]=this.needed;if(this.mask.width<m||this.mask.height<M){let F=Math.max(m,this.mask.width),U=Math.min(Og,Math.max(Math.ceil(M*1.25),this.mask.height));for(let z of[this.mask,...this.blurs])z.setSize(F,U)}let b=new ee(this.mask.width,this.mask.height),y=this.spread.material.uniforms,_=this.line.material.uniforms,w=o.y/c;this.flats.clear(),f.forEach((F,U)=>{let[z,G,X,Z]=F.slot,[se,ae]=F.work,Pe=z-se,ye=G-ae,Fe=Pe+F.fx,$=ye+F.fy,K=this.flatMeshes[U]??=Object.assign(new we(void 0,this.flatMaterial()),{matrixAutoUpdate:!1,frustumCulled:!1});K.geometry=F.m.model.geometry,K.matrixWorld.copy(F.m.mesh.matrixWorld);let ce=K.material.uniforms;ce.uPlace.value.set(F.vw/b.x,F.vh/b.y,(2*Fe+F.vw)/b.x-1,(2*$+F.vh)/b.y-1),ce.uSlot.value.set(z,G,z+X,G+Z),this.flats.add(K),y.uSlot.value[U].set(z,G,z+X,G+Z),y.uBounds.value[U].set((Math.max(Pe,z)+.5)/b.x,(Math.max(ye,G)+.5)/b.y,(Math.min(Pe+F.w,z+X)-.5)/b.x,(Math.min(ye+F.h,G+Z)-.5)/b.y);let Te=F.mid,re=F.P,[ke,gt,Xe,Je]=Yi(F.lineRect,w);_.uLine.value[U].set(ke,gt,ke+Xe,gt+Je),_.uView.value[U].set(Fe,$,F.vw,F.vh),_.uCentre.value[U].set((Te.x*.5+.5)*o.x,(Te.y*.5+.5)*o.y),_.uMetre.value[U]=F.metre/w,_.uSigma.value[U]=F.simplify/2*w,_.uWidth.value[U]=re.pencilWidth*w,_.uWobble.value[U]=re.pencilWobble/100,_.uDrift.value[U]=re.pencilDrift,_.uPressure.value[U]=re.pencilPressure,_.uSeed.value[U]=F.m.seed,_.uInk.value[U].fromArray(s(re.pencilColor)).multiplyScalar(re.pencilStrength/$i),this.shapes.push({slot:F.slot,reach:(1.91*re.pencilWobble/100/F.metre+re.pencilWidth/2+2)/F.k+2})}),y.uCount.value=_.uCount.value=f.length;let A=[0,0,this.needed[0],this.needed[1]],x=F=>{F.viewport.set(0,0,F.width,F.height),F.scissor.set(...A),F.scissorTest=!0};x(this.mask);let T=r.getClearColor(new qe),P=r.getClearAlpha();r.setClearColor(0,0),r.setRenderTarget(this.mask),r.clear(),r.render(this.flats,t),r.setClearColor(T,P);let[R,D]=this.blurs;for(let F of this.blurs)x(F);[1,1,2,2,0,0].forEach((F,U)=>{y.uSrc.value=(U?U%2?R:D:this.mask).texture,y.uStep.value.set(U%2?0:1/b.x,U%2?1/b.y:0),y.uMode.value=F,f.forEach((z,G)=>{let X=z.simplify/z.k*(F?1:1.5);y.uReach.value[G]=X,y.uTaps.value[G]=Math.min(12,Math.max(1,Math.ceil(X-.001)))}),r.setRenderTarget(U%2?D:R),r.render(this.spread,Bg)}),_.uScreen.value.copy(o);let N=f.map(F=>Yi(F.lineRect,w)),L=Math.min(...N.map(F=>F[0])),O=Math.min(...N.map(F=>F[1]));this.lines=[L,O,Math.max(...N.map(F=>F[0]+F[2]))-L,Math.max(...N.map(F=>F[1]+F[3]))-O],this.drawLines()}drawLines(){let e=this.renderer,t=this.line.material.uniforms;this.shown=this.drawn,this.lines&&(this.drawn<1&&this.ordered!==this.serial&&(t.uOrder.value?.dispose(),t.uOrder.value=Ug(e,this.blurs[1].texture,this.shapes),this.ordered=this.serial),t.uDrawn.value=this.drawn,this.target.scissor.set(...this.lines),this.target.scissorTest=!0,e.setRenderTarget(this.target),e.render(this.line,Bg),As(this.target))}};var Se={...op,...ap},Co=new URLSearchParams(location.search),ri=Co.has("bake"),Lt={dirty:!0,running:!1,touch:!0,wake:()=>{}},Ot=()=>{Lt.dirty=!0},sn=document.getElementById("stage"),Ae=(()=>{try{return new Wc({canvas:sn,antialias:!1,powerPreference:"high-performance"})}catch(i){throw Object.assign(new Error(`WebGL2 is not available: ${i.message}`),{code:"webgl2"})}})();Ae.autoClear=!1;var lt={max:1,draw:1},hb=(i,e)=>Math.max(1,Math.min(window.devicePixelRatio||1,2,Math.sqrt(kn.pixels/Math.max(i*e,1)))),Zi=new Oe(1,1,{minFilter:et,magFilter:et,generateMipmaps:!1,depthBuffer:!0,depthTexture:new On(1,1)});It.target=Zi;var Le=new gn(40,1,.05,200),ua={uDepth:{value:Zi.depthTexture},uPicture:{value:new ee(1,1)},uNearFar:{value:new ee(Le.near,Le.far)},uCanvas:{value:new ee(1,1)}},Hg=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)/255),da=i=>Hg(i).map(e=>-Math.log(Math.max(e,.01))),Ki=new Rh(Ae),ln={uSheetPaper:{value:ca()},uBase:{value:null},uHigh:{value:null},uScreen:{value:new ee(1,1)},uSheetScale:{value:new ee(1,1)},uBaseScale:{value:new ee(1,1)},uHighScale:{value:new ee(1,1)},uBaseStats:{value:new ee(.85,.035)},uPaperColor:{value:new C},uBaseOpacity:{value:0},uHighOpacity:{value:0},uRelief:{value:jt.relief},uPencil:{value:Ki.texture},uPencilAbs:{value:new C($i,$i,$i)}},ub=.2,ji={uInkStrength:{value:0},uEdge:{value:0},uGrain:{value:0},uDryShift:{value:ub},uSaturation:{value:1},uDarkest:{value:1}},Sn={uSun:{value:new C},uWrap:{value:0},uHighlight:{value:0},uShadowMap:{value:null},uShadowMatrix:{value:new Ge},uShadowRadius:{value:0},uShadowBias:{value:0}},si={from:3.5,to:ra},Po={uFloorEdge:{value:si.to},uFloorFade:{value:si.from/si.to}},db=128;function Ch(){ln.uPaperColor.value.fromArray(Hg(Se.paperColor)),ln.uBaseOpacity.value=Se.paperTexture,ln.uHighOpacity.value=Se.paperHighlights,ji.uInkStrength.value=Se.inkStrength,ji.uEdge.value=Se.edge,ji.uGrain.value=Se.grain,ji.uSaturation.value=Se.saturation,ji.uDarkest.value=-Math.log(Se.darkest),Sn.uWrap.value=Se.wrap,Sn.uHighlight.value=Se.highlight,Pg(Ae,Math.max(1,Math.round(Mi/(Se.paperBump/100*db)))),document.documentElement.style.setProperty("--paper",Se.paperColor),$d(),Ot()}function $d(){let i=sn.clientWidth||innerWidth,e=sn.clientHeight||innerHeight;ln.uScreen.value.copy(It.size),ln.uSheetScale.value.set(i*lt.max/Mi,e*lt.max/Mi);for(let[t,n]of[["uBaseScale",ln.uBase.value],["uHighScale",ln.uHigh.value]])n?.image&&ln[t].value.set(i/(n.image.width*Se.paperScale),e/(n.image.height*Se.paperScale))}function Ph(){let i=sn.clientWidth||innerWidth,e=sn.clientHeight||innerHeight,t=lt.max;return lt.max=hb(i,e),lt.draw=Math.min(lt.draw,lt.max),lt.max!==t&&lt.draw===t&&(lt.draw=lt.max),Ae.setPixelRatio(lt.max),Ae.setSize(i,e,!1),Ae.getDrawingBufferSize(It.full),jd(),Le.aspect=i/e,Le.updateProjectionMatrix(),Ot(),lt.max!==t}function jd(){let i=lt.draw/lt.max,{size:e,full:t}=It;e.set(Math.max(1,Math.round(t.x*i)),Math.max(1,Math.round(t.y*i))),Jn(Zi),ua.uPicture.value.set(e.x/(t.x*Zi.width),e.y/(t.y*Zi.height)),ua.uCanvas.value.copy(t),$d()}function zg([i,e]){ln.uBase.value=i,ln.uHigh.value=e,ln.uBaseStats.value.fromArray(fb(i.image)),$d()}function fb(i){let e=document.createElement("canvas");e.width=Math.min(i.naturalWidth||i.width,256),e.height=Math.min(i.naturalHeight||i.height,256);let t=e.getContext("2d",{willReadFrequently:!0});t.drawImage(i,0,0,e.width,e.height);let n=t.getImageData(0,0,e.width,e.height).data,s=0,r=0,a=n.length/4;for(let l=0;l<n.length;l+=4){let c=(.299*n[l]+.587*n[l+1]+.114*n[l+2])/255;s+=c,r+=c*c}let o=s/a;return[o,Math.max(Math.sqrt(Math.max(r/a-o*o,0)),.001)]}var sr=["High","Medium","Low"],Vg=new Set(["quality"]),pb=[{pencil:0,outline:0,ratio:1/0,lod:1},{pencil:0,outline:0,ratio:1.5,lod:1.6},{pencil:0,outline:0,ratio:1.25,lod:1.6}],Ih=["pencil","outline"],Ji={slow:2e3,good:15e3,trial:8e3,low:1e3,still:150,fade:300},fa={after:1500,frames:12,skip:2,within:15e3},Zd={fixed:3.1,per:.7},mb=[1,1.3,1/0],Lh=class{constructor(e,{onLevel:t=()=>{},forced:n=null,start:s=0,probe:r=!0}={}){this.P=e,this.onLevel=t,n&&(n==="Auto"||sr.includes(n))&&(e.quality=n),this.level=0,this.gone={pencil:0,outline:0},this.fadedAt=0,this.pending=null,this.trial=null,this.ceiling=0,this.slow=0,this.good=0,this.movedAt=-1/0,this.probe=null,this.readout=document.getElementById("ex-quality"),this.autoLevel=s,this.level=this.auto?this.autoLevel:Math.max(0,sr.indexOf(e.quality));for(let a of Ih)this.gone[a]=this.look[a];this.show(),r&&(this.probe={at:performance.now()+fa.after,until:performance.now()+fa.after+fa.within,times:[]})}get auto(){return this.P.quality==="Auto"}get look(){return pb[this.level]}get lod(){return this.look.lod}get ratio(){return this.look.ratio}get busy(){return this.pending!==null||!!this.probe||Ih.some(e=>this.gone[e]!==this.look[e])}set(){this.pending=this.trial=null,this.to(this.auto?this.autoLevel:sr.indexOf(this.P.quality),!1)}to(e,t){if(this.level=Math.max(0,Math.min(sr.length-1,e)),this.pending=null,!t)for(let n of Ih)this.gone[n]=this.look[n];this.fadedAt=performance.now(),this.slow=this.good=0,this.show(),this.onLevel()}pick(e,t){this.autoLevel=Math.max(0,Math.min(sr.length-1,e)),this.to(this.autoLevel,t)}own(e){let{pencil:t,outline:n}=this.gone;return!t&&!n?e:{...e,pencilStrength:e.pencilStrength*(1-t),outlineThin:e.outlineThin*(1-n),outlinePigment:e.outlinePigment*(1-n),outlineAmount:n>=1?0:e.outlineAmount}}tick(e,t){t?this.movedAt=e:this.pending!==null&&e-this.movedAt>Ji.still&&this.pick(this.pending,!0);let n=Math.max(0,e-this.fadedAt);this.fadedAt=Math.max(e,this.fadedAt);let s=!1;for(let r of Ih){let a=this.look[r],o=this.gone[r];o!==a&&(this.gone[r]=a>o?Math.min(a,o+n/Ji.fade):Math.max(a,o-n/Ji.fade),s=!0)}return s}moved({dt:e,late:t,lowest:n,full:s,ratio:r}){if(!this.auto)return;this.probe=null,e=Math.min(e,100),this.slow=t&&n?this.slow+e:Math.max(0,this.slow-e/2),this.good=t||!s?0:this.good+e;let a=this.trial;if(a&&this.pending!==null){this.slow>Ji.low&&(this.trial=this.pending=null);return}if(a){if(a.moved+=e,r<a.ratio-.001&&(a.low+=e),a.low>Ji.low||this.slow>Ji.low){this.ceiling=a.from,this.trial=null,this.pending=a.from;return}a.moved>Ji.trial&&(this.trial=null)}this.pending===null&&(this.slow>Ji.slow&&this.level<sr.length-1?(a&&(this.ceiling=a.from),this.trial=null,this.pending=this.level+1,this.slow=0):!this.trial&&this.good>Ji.good&&this.level>this.ceiling&&(this.trial={from:this.level,ratio:r,moved:0,low:0},this.pending=this.level-1,this.good=0))}probing(e){let t=this.probe;return!t||e<t.at?!1:e>t.until||!this.auto?(this.probe=null,!1):!0}probed(e,t,n,s=.75){let r=this.probe;if(!r||n||document.hidden||(r.times.push(e),r.times.length<fa.skip+fa.frames))return;this.probe=null;let a=r.times.slice(fa.skip).sort((h,p)=>h-p),o=a[a.length>>1],l=o*Zd.per*t**2/(Zd.fixed+Zd.per*t**2),u=(o-l+l*(s/t)**2)/(1e3/60),d=mb.findIndex(h=>u<=h);this.probeMs=o,this.auto?this.pick(d,!0):this.autoLevel=d}show(){this.readout&&(this.readout.textContent=sr[this.level])}};var qg=64,Gg=.085,Jd=new C(0,1,0),pa=new ee(.5,1).normalize(),gb=3,vb={baseShade:.9,baseForm:.75},Wg={far:.45,near:.5},xb=.6,Mn=new Lh(Se,{forced:Co.get("quality"),start:kn.level,probe:!ri});function Xg(i,e){let t=i.size,n=i.size;return new Ye({glslVersion:$e,vertexShader:ah,fragmentShader:oh,transparent:e,uniforms:{...ln,...ji,...Sn,...Po,uFloor:{value:e?1:0},uLight:{value:Hn},uLitState:{value:Hn},uLitFixed:{value:Hn},uShadedState:{value:Hn},uShadedFixed:{value:Hn},uGen:{value:0},uLitLive:{value:0},uShadedLive:{value:0},uPaper:{value:ca()},uBigLight:{value:0},uOutAbs:{value:0},uMeltId:{value:0},uShadeAbs:{value:new C},uTexel:{value:new ee(1/t,1/n)},uPaperScale:{value:new ee(t/Mi,n/Mi)}}})}var Io=vh(kn.floorDetail),wn={name:"Floor",part:"floor",size:Io.texels,seed:1,density:Io.density,dabs:Io.dabs,lit:null,shaded:null,light:null,sky:null};wn.mesh=new we(Io.geometry(),Xg(wn,!0));wn.paintOn={area:Math.PI*aa*aa,scale:1,sample(i){let e=aa*Math.sqrt(i()),t=2*Math.PI*i();i();let n=new C(e*Math.cos(t),0,e*Math.sin(t)),{x:s,y:r}=Io.uv(n.x,n.z);return{point:n,normal:Jd.clone(),u:s,v:r}},keep:i=>1-at.smoothstep(Math.hypot(i.x,i.z)/aa,.35,.95),flow(i){let e=Se.strokeRings,t=gb*(1-Math.min(e,1))/Math.max(e,.001),n=i.x+pa.x*t,s=i.z+pa.y*t,r=Math.hypot(n,s);return e<.001||r<.01?new C(-pa.y,0,pa.x):new C(-s/r,0,n/r)},snap:i=>Math.hypot(i.x,i.z)<Po.uFloorEdge.value?{point:i.setY(0),normal:Jd.clone()}:null,dab:(i,e,t,n)=>({point:i.clone(),rw:e,amount:t,ink:n})};var ue={name:"Trees",part:"tree",size:0,seed:2,mesh:null,model:null,density:qg,lit:null,shaded:null,light:null,sky:null,most:{near:4e4,far:8e3},far:null,pieces:[]},Bt={name:"tree-1",title:"Tree",kind:ue,mesh:new we,seed:ue.seed+10,get model(){return ue.model},get sky(){return ue.sky},get shape(){return ue.mesh.geometry}};Bt.mesh.name=Bt.name;ue.pieces.push(Bt);var Rs=ue.pieces;ue.paintOn={get area(){return ue.model.area},scale:1,sample:i=>hg(ue.model,[i(),i(),i()]),keep:()=>1,flow(i,e){let t=new C(i.x,0,i.z);return t.lengthSq()<1e-6&&t.set(1,0,0),t.normalize().setY(-xb).addScaledVector(e,-t.dot(e)),t.lengthSq()<.02&&t.crossVectors(e,Jd),t.lengthSq()<1e-6&&t.set(1,0,0),t.normalize()},snap:(i,e)=>ug(ue.model,i,e),dab:(i,e,t,n)=>({point:i.clone(),rw:e,amount:t,ink:n})};var zn=[ue,wn],Kd=[];function rr(){Kd.length=0;for(let i of zn)for(let e of[i.lit,i.shaded])e&&Kd.push(e);return Kd}function Dh(i){if(ue.mesh){ue.mesh.geometry!==ue.model.geometry&&ue.mesh.geometry.dispose(),ue.model.dispose(),ue.mesh.material.dispose();for(let e of[ue.lit,ue.shaded])e?.dispose();ue.lit=ue.shaded=null}ue.model=cg(i,Se.treeHeight,qg,ag.tree),Object.assign(ue,{density:ue.model.density,size:ue.model.size}),ue.mesh=new we(ue.model.geometry,Xg(ue,!1)),ue.mesh.material.uniforms.uBigLight.value=1;for(let e of Rs)Object.assign(e.mesh,{geometry:ue.mesh.geometry,material:ue.mesh.material});Lo.made="",Ot()}function Fh(i,e){let t=e?"shaded":"lit";return i[t]??=new Eh(Ae,i.size,()=>i.model?.redirect??null,i.seed,i.model??i.dabs??null,!1),Ot(),i[t]}function ma(i){let e=cp(i.part,Se);return i===wn&&Object.assign(e,vb),i===ue&&(e.baseForm=1),e}var Qd=new Map;function Nh(i){let e=i.kind??i,t=Qd.get(e);return t||Qd.set(e,t=Mn.own(ma(e))),t}var Do=()=>Qd.clear(),yb={light:"paletteLight",shade:"paletteShade",deep:"paletteDeep",cast:"paletteCast"},Uh=()=>Object.fromEntries(Object.entries(yb).map(([i,e])=>[i,da(Se[e]).map(t=>t/Se.inkStrength)])),Yg=i=>({tone:i===ue?Se.treeTone:0,floor:i===wn?aa:0,front:[pa.x,pa.y]});function $g(i){let e=i.mesh.material.uniforms;e.uShadeAbs.value.fromArray(da(Se.paletteCast)).multiplyScalar(Se.shadow),e.uGen.value=i.light?1:0,e.uLight.value=i.light?.texture??Hn;let{lit:t,shaded:n}=i;[e.uLitState.value,e.uLitFixed.value]=t?t.textures():[Hn,Hn],[e.uShadedState.value,e.uShadedFixed.value]=n?n.textures():[Hn,Hn],e.uLitLive.value=t?.live?1:0,e.uShadedLive.value=n?.live?1:0}var Lo={made:"",count:0},_b=()=>`${Se.treeDetail}:${Se[ks("tree","displace")]}`;function jg(){let i=[ue.mesh.geometry,ue.far],e=Se[ks("tree","displace")]/1e3;ue.mesh.geometry=Id(ue.model.arrays,e,Gg,ue.seed,Math.round(Se.treeDetail*1e3));let t=ue.most.far<ue.mesh.geometry.index.count/3?ue.most.far:0;ue.far=t?Id(ue.model.arrays,e,Gg,ue.seed,t,ue.mesh.geometry.userData.marks):null;for(let n of i)n&&n!==ue.model.geometry&&n.dispose();for(let n of Rs)n.mesh.geometry=ue.mesh.geometry;Lo.made=_b(),Lo.count++}function Zg(){let i=2*Math.tan(at.degToRad(Le.fov)/2);for(let e of Rs){let t=ue.model.height*e.mesh.scale.y/(e.mesh.position.distanceTo(Le.position)*i),n=e.mesh.geometry===ue.far?t<Wg.near*Mn.lod:t<Wg.far*Mn.lod;e.mesh.geometry=n&&ue.far?ue.far:ue.mesh.geometry}}var Kg={type:"change"},tf={type:"start"},Qg={type:"end"},Oh=new $n,Jg=new mn,Sb=Math.cos(70*at.DEG2RAD),cn=new C,Vn=2*Math.PI,At={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ef=1e-6,Bh=class extends no{constructor(e,t=null){super(e,t),this.state=At.NONE,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ni.ROTATE,MIDDLE:ni.DOLLY,RIGHT:ni.PAN},this.touches={ONE:vi.ROTATE,TWO:vi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new tn,this._lastTargetPosition=new C,this._quat=new tn().setFromUnitVectors(e.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $r,this._sphericalDelta=new $r,this._scale=1,this._panOffset=new C,this._rotateStart=new ee,this._rotateEnd=new ee,this._rotateDelta=new ee,this._panStart=new ee,this._panEnd=new ee,this._panDelta=new ee,this._dollyStart=new ee,this._dollyEnd=new ee,this._dollyDelta=new ee,this._dollyDirection=new C,this._mouse=new ee,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wb.bind(this),this._onPointerDown=Mb.bind(this),this._onPointerUp=bb.bind(this),this._onContextMenu=Ib.bind(this),this._onMouseWheel=Ab.bind(this),this._onKeyDown=Rb.bind(this),this._onTouchStart=Cb.bind(this),this._onTouchMove=Pb.bind(this),this._onMouseDown=Eb.bind(this),this._onMouseMove=Tb.bind(this),this._interceptControlDown=Lb.bind(this),this._interceptControlUp=Db.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=At.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let e=this.domElement.getRootNode();e.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),e.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Kg),this.update(),this.state=At.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;cn.copy(t).sub(this.target),cn.applyQuaternion(this._quat),this._spherical.setFromVector3(cn),this.autoRotate&&this.state===At.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Vn:n>Math.PI&&(n-=Vn),s<-Math.PI?s+=Vn:s>Math.PI&&(s-=Vn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(cn.setFromSpherical(this._spherical),cn.applyQuaternion(this._quatInverse),t.copy(this.target).add(cn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=cn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new C(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=cn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Oh.origin.copy(this.object.position),Oh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Oh.direction))<Sb?this.object.lookAt(this.target):(Jg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Oh.intersectPlane(Jg,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ef||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ef||this._lastTargetPosition.distanceToSquared(this.target)>ef?(this.dispatchEvent(Kg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Vn/60*this.autoRotateSpeed*e:Vn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){cn.setFromMatrixColumn(t,0),cn.multiplyScalar(-e),this._panOffset.add(cn)}_panUp(e,t){this.screenSpacePanning===!0?cn.setFromMatrixColumn(t,1):(cn.setFromMatrixColumn(t,0),cn.crossVectors(this.object.up,cn)),cn.multiplyScalar(e),this._panOffset.add(cn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;cn.copy(s).sub(this.target);let r=cn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ee,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Mb(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function wb(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function bb(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Qg),this.state=At.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Eb(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ni.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=At.DOLLY;break;case ni.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=At.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=At.ROTATE}break;case ni.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=At.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=At.PAN}break;default:this.state=At.NONE}this.state!==At.NONE&&this.dispatchEvent(tf)}function Tb(i){switch(this.state){case At.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case At.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case At.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Ab(i){this.enabled===!1||this.enableZoom===!1||this.state!==At.NONE||(i.preventDefault(),this.dispatchEvent(tf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Qg))}function Rb(i){this.enabled!==!1&&this._handleKeyDown(i)}function Cb(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case vi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=At.TOUCH_ROTATE;break;case vi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=At.TOUCH_PAN;break;default:this.state=At.NONE}break;case 2:switch(this.touches.TWO){case vi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=At.TOUCH_DOLLY_PAN;break;case vi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=At.TOUCH_DOLLY_ROTATE;break;default:this.state=At.NONE}break;default:this.state=At.NONE}this.state!==At.NONE&&this.dispatchEvent(tf)}function Pb(i){switch(this._trackPointer(i),this.state){case At.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case At.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case At.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case At.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=At.NONE}}function Ib(i){this.enabled!==!1&&i.preventDefault()}function Lb(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Db(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var e0=.1,Fb=.45,Nb=.0025,Ub=.75,Ob=520,Bb=324/16,ct=new Bh(Le,sn);ct.enableDamping=!0;ct.dampingFactor=.12;ct.enablePan=!1;ct.minDistance=4;ct.maxDistance=45;ct.maxPolarAngle=Math.PI/2-.02;ct.mouseButtons={LEFT:ni.ROTATE,MIDDLE:ni.DOLLY,RIGHT:ni.ROTATE};ct.touches={ONE:vi.ROTATE,TWO:vi.DOLLY_ROTATE};sn.style.cursor="";ct.addEventListener("change",Ot);function of(){Le.fov=at.radToDeg(2*Math.atan(Bb/2/Se.focalLength)),Le.updateProjectionMatrix(),Ot()}of();var ai={theta:0,phi:0};ct._rotateLeft=i=>{ai.theta-=i};ct._rotateUp=i=>{ai.phi-=i};var kb=ct._handleMouseWheel.bind(ct),Hb=ct._customWheelEvent.bind(ct);ct._customWheelEvent=i=>i;ct._handleMouseWheel=i=>{if(i.ctrlKey)return kb(Hb(i));let e=i.deltaMode===1?16:i.deltaMode===2?100:1;ai.theta+=(Math.abs(i.deltaX)>Math.abs(i.deltaY)?i.deltaX:i.deltaY)*e*Nb};var kh=new C(0,1,0),Fo=new C,nf=new C,sf=new C,rf=new tn;function af(i,e){rf.setFromAxisAngle(i,e),Le.position.sub(Fo).applyQuaternion(rf).add(Fo),ct.target.sub(Fo).applyQuaternion(rf).add(Fo)}function n0(){let i=!1;if(Math.abs(ai.theta)+Math.abs(ai.phi)>=1e-6){let t=ct.dampingFactor,n=ai.theta*t,s=ai.phi*t;ai.theta-=n,ai.phi-=s,Fo.set(0,ue.model.height*Fb,0),af(kh,n),sf.subVectors(Le.position,ct.target);let r=sf.angleTo(kh);s=at.clamp(s,.01-r,ct.maxPolarAngle-r),nf.crossVectors(kh,sf).normalize();let a=Le.position.y;af(nf,s),Le.position.y<e0&&Le.position.y<a&&(af(nf,-s),ai.phi=0),i=!0}ct.update()&&(i=!0);let e=Math.max(0,e0-Le.position.y,-ct.target.y);return e>0&&(Le.position.y+=e,ct.target.y+=e,i=!0),i}function lf({position:i,target:e}){ai.theta=ai.phi=0,ct._sphericalDelta.set(0,0,0),ct._scale=1,Le.position.fromArray(i),ct.target.fromArray(e),ct.update(),Ot()}var Hh=new C(.45,.5,.89).normalize(),zb=new C().crossVectors(Hh.clone().negate(),kh).normalize(),Vb=.4,Gb={wide:{aim:.36,far:2.15,side:0},tall:{aim:.44,far:3.25,side:0},short:{aim:.32,far:2.8,side:.5}},cf=(i,e)=>i/e<=Ub?"tall":e<=Ob&&i>e?"short":"wide",Cs=new gn,t0=new C;function hf(i,e){let t=Gb[cf(i,e)],n=Se.treeHeight,s=n*t.far,r=s*Math.tan(at.degToRad(Le.fov)/2)/Math.hypot(Hh.x,Hh.z),a=new C(0,n*t.aim,0).addScaledVector(zb,-n*t.side),o=a.clone().addScaledVector(Hh,s);Cs.fov=Le.fov,Cs.aspect=i/e,Cs.updateProjectionMatrix();let l=1-2*Vb;for(let c=0;c<4;c++){Cs.position.copy(o),Cs.lookAt(a),Cs.updateMatrixWorld();let u=(t0.set(0,n,0).project(Cs).y+t0.set(0,0,0).project(Cs).y)/2-l;a.y+=u*r,o.y+=u*r}return{position:o.toArray(),target:a.toArray()}}var No=64,zh=1024,Wb=.03,Fi=512,qb=4,hn={cover:1.2,land:.75,taper:.3,spacing:.4,busy:.3,reach:3,lit:.35,faint:.6,darker:.25,swirl:1.5,dabs:2e5},i0=[["uCover","floorCover"],["uSnowVary","floorSnowVary"],["uSizeVary","floorSizeVary"],["uStretch","floorStretch"],["uTurn","floorTurn",Math.PI/180],["uSnowSoft","floorSoft"],["uRagged","floorRagged"],["uRaggedSize","floorRaggedSize"],["uRim","floorRim"]],Vh=new wt(-1,1,1,-1,0,1),Gh=new Ge,Ni=new we;Ni.frustumCulled=!1;var ff=new we(new mt(2,2));ff.frustumCulled=!1;var Xb=Array.from({length:No},(i,e)=>{let t=1-(2*e+1)/No,n=Math.sqrt(1-t*t),s=e*Math.PI*(3-Math.sqrt(5));return new C(n*Math.cos(s),t,n*Math.sin(s))}),uf=(i,e,t={})=>new Ye({glslVersion:$e,vertexShader:ia,fragmentShader:i,uniforms:e,side:bt,depthTest:!1,depthWrite:!1,blending:ii,...t}),Yb=i=>Math.min(Math.max(i,0),1),df=(i,e,t)=>{let n=Yb((t-i)/(e-i));return n*n*(3-2*n)},s0=(i,e,t)=>i.map((n,s)=>n+(e[s]-n)*t),$b=(i,e,t)=>{let n=new C().crossVectors(e,i);return i.clone().multiplyScalar(Math.cos(t)).addScaledVector(n,Math.sin(t))},Wh=class{constructor(e,t){this.renderer=e;let n={uSun:t.uSun,uWrap:t.uWrap,uShadowMap:t.uShadowMap,uShadowMatrix:t.uShadowMatrix,uShadowRadius:t.uShadowRadius,uShadowBias:t.uShadowBias,uSky:{value:null},uForm:{value:0},uSoft:{value:0},uUneven:{value:0},uBlotch:{value:1},uSeed:{value:1},uCastSoft:{value:0},uFloor:{value:0},uFloorRadius:{value:1},uModel:{value:Gh}};this.see=n,this.lightMat=uf(nh,{...n,uShade:{value:new C},uDeep:{value:new C},uCast:{value:new C},uShadeAmt:{value:0},uDeepAmt:{value:0},uTone:{value:0},uCastAmt:{value:0},uSnow:{value:0},uDrift:{value:1},uFrontAmt:{value:0},uFront:{value:new ee(0,1)},...Object.fromEntries(i0.map(([s])=>[s,{value:0}]))}),this.spreadMat=new Ye({glslVersion:$e,vertexShader:ft,fragmentShader:ih,depthTest:!1,depthWrite:!1,uniforms:{uSrc:{value:null}}}),this.spares=new Map,this.infoMat=uf(sh,n),this.infoTarget=new Oe(Fi,Fi,{type:_n,depthBuffer:!1,generateMipmaps:!1,minFilter:je,magFilter:je}),this.depth=new Oe(zh,zh,{depthTexture:new On(zh,zh)}),this.depthCamera=new wt,this.depthScene=new Mt,this.depthScene.overrideMaterial=new jn({colorWrite:!1,side:$t}),this.occlusionMat=uf(th,{uDepth:{value:this.depth.depthTexture},uMatrix:{value:new Ge},uDir:{value:new C},uBias:{value:0},uModel:{value:Gh}},{blending:Rn,blendEquation:Vt,blendSrc:Gt,blendDst:Gt,blendEquationAlpha:Vt,blendSrcAlpha:Gt,blendDstAlpha:Gt})}sky(e,t){let n=new Mt;n.overrideMaterial=this.depthScene.overrideMaterial;let s=new zt;for(let{geometry:o,matrix:l}of t){let c=new we(o);c.matrixAutoUpdate=!1,c.matrix.copy(l),c.matrixWorld.copy(l),n.add(c),s.union(new zt().setFromBufferAttribute(o.attributes.position).applyMatrix4(l))}n.matrixWorldAutoUpdate=!1;let{renderer:r}=this;r.setClearColor(0,0);let a=e.map(o=>{let l=new Oe(o.size,o.size,{type:ht,format:qt,depthBuffer:!1,generateMipmaps:!1,minFilter:et,magFilter:et});return r.setRenderTarget(l),r.clear(!0,!1,!1),l});return{models:e,scene:n,targets:a,sphere:s.getBoundingSphere(new yn),next:0,done:!1}}occlusion(e,t=No){let{renderer:n,depthCamera:s}=this,{sphere:r}=e,a=r.radius*1.05,o=this.occlusionMat.uniforms;for(let l=Math.min(No,e.next+t);e.next<l;e.next++){let c=Xb[e.next];Object.assign(s,{left:-a,right:a,top:a,bottom:-a,near:.1,far:a*4}),s.position.copy(r.center).addScaledVector(c,a*2),s.up.set(...Math.abs(c.y)>.99?[1,0,0]:[0,1,0]),s.lookAt(r.center),s.updateMatrixWorld(),s.updateProjectionMatrix(),n.setRenderTarget(this.depth),n.clear(),n.render(e.scene,s),o.uMatrix.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),o.uDir.value.copy(c),o.uBias.value=Wb/(s.far-s.near),Ni.material=this.occlusionMat,e.models.forEach((u,d)=>{Ni.geometry=u.mesh.geometry,o.uModel.value=u.bakeMatrix??Gh,n.setRenderTarget(e.targets[d]),n.render(Ni,Vh)})}return e.next<No?!1:(e.models.forEach((l,c)=>{l.sky?.dispose(),l.sky=e.targets[c],l.skyBaked=!1}),e.scene.clear(),e.done=!0)}look(e,t,n){let s=this.see;s.uSky.value=e.sky.texture,s.uModel.value=e.bakeMatrix??Gh,s.uForm.value=t.baseForm,s.uSoft.value=t.baseSoft,s.uUneven.value=t.baseUneven,s.uBlotch.value=t.baseBlotch,s.uSeed.value=e.seed,s.uCastSoft.value=t.castSoft,s.uFloor.value=n?1:0,s.uFloorRadius.value=n||1}light(e,t,n,s,r){this.look(e,t,s.floor);let a=this.lightMat.uniforms;a.uShade.value.fromArray(n.shade),a.uDeep.value.fromArray(n.deep),a.uCast.value.fromArray(n.cast),a.uShadeAmt.value=t.baseShade,a.uDeepAmt.value=t.baseDeep,a.uCastAmt.value=t.castShadow,a.uTone.value=s.tone??0,a.uSnow.value=t.floorSnow,a.uDrift.value=t.floorDrift,a.uFrontAmt.value=t.floorFront;for(let[h,p,g=1]of i0)a[h].value=t[p]*g;s.front&&a.uFront.value.fromArray(s.front);let[o,l]=Array.isArray(e.size)?e.size:[e.size,e.size],c=()=>new Oe(o,l,{type:ht,format:nn,depthBuffer:!1,generateMipmaps:!1,minFilter:et,magFilter:et});(e.light?.width!==o||e.light?.height!==l)&&(e.light?.dispose(),e.light=c());let{renderer:u}=this;if(u.setRenderTarget(e.light),u.setClearColor(0,0),u.clear(!0,!1,!1),Ni.geometry=e.mesh.geometry,Ni.material=this.lightMat,u.render(Ni,Vh),!r)return;let d=this.spare(o,l,c);ff.material=this.spreadMat;for(let h=0;h<qb;h+=2)for(let[p,g]of[[e.light,d],[d,e.light]])this.spreadMat.uniforms.uSrc.value=p.texture,u.setRenderTarget(g),u.render(ff,Vh)}spare(e,t,n){let s=`${e}x${t}`;this.spares.has(s)||this.spares.set(s,{target:n(),timer:0});let r=this.spares.get(s);return clearTimeout(r.timer),r.timer=setTimeout(()=>{r.target.dispose(),this.spares.delete(s)},3e3),r.target}info(e,t,n=!1){this.look(e,t,0);let{renderer:s,infoTarget:r}=this;Ni.geometry=e.mesh.geometry,Ni.material=this.infoMat,s.setRenderTarget(r),s.setClearColor(0,0),s.clear(!0,!1,!1),s.render(Ni,Vh);let a=new Uint8Array(Fi*Fi*4);return n?s.readRenderTargetPixelsAsync(r,0,0,Fi,Fi,a).then(()=>({data:a,size:Fi})):(s.readRenderTargetPixels(r,0,0,Fi,Fi,a),{data:a,size:Fi})}strokeCount(e,t){let n=e.paintOn,s=t.strokeWidth/1e3*n.scale,r=s*t.strokeLength,a=Math.round(t.strokeAmount*hn.cover*n.area/(s*r));return Math.min(a,Math.floor(hn.dabs/(2*t.strokeLength/hn.spacing+1)))}strokes(e,t,n,s,r=0,a=this.strokeCount(e,n)){let o=e.paintOn,l=n.strokeWidth/1e3*o.scale,c=l*n.strokeLength,u=n.strokeRandom,d=Yc(e.seed*31+7),h=v=>d(v.x/hn.swirl,v.y/hn.swirl,v.z/hn.swirl)*2*Math.PI*n.strokeSwirl,p=[],g=[];for(let v=r;v<a;v++){let f=bs(Zs(e.seed,v)),m=o.sample(f),M=Zb(t,m.u,m.v);if(!M)continue;let b=Math.min(1,M.busy/hn.busy),y=se=>(1-n.strokeBusy*(1-b))*(hn.lit+(1-hn.lit)*Math.max(se,b))*o.keep(m.point),_=f(),w=_<y(0);if(_>=y(1))continue;let A=f()-.5,x=f()-.5,T=se=>{let ae=df(.1,.9,se+hn.darker+A*.6*u),Pe=df(.35,.75,M.hollow+x*.3*u)*ae,ye=n.strokePigment*(hn.faint+(1-hn.faint)*ae);return s0(s0(s.light,s.shade,ae),s.deep,Pe).map(Fe=>Fe*ye)},P=[w?T(0):null,T(1)],R=l/2*(1+(f()-.5)*.7*u),D=c*(1+(f()-.5)*u),N=(f()-.5)*1.2*u,L=1+(f()-.5)*.5*u,O=R*hn.spacing,F=Math.max(2,Math.ceil(D/O)),U=m.point.clone(),z=m.normal.clone(),G=(se,ae)=>$b(o.flow(se,ae),ae,N+h(se)),X=G(U,z),Z=0;for(let se=0;se<=F;se++){let ae=se<F?o.snap(U.clone().addScaledVector(X,O),O*3):null;for(;Z<se+1&&(ae||Z===se);){let ye=Z/F,Fe=Math.min(hn.land+(1-hn.land)*ye*10,1-(1-hn.taper)*df(.5,1,ye)),$=Z>se?U.clone().lerp(ae.point,Z-se):U,K=hn.spacing*L*(1-.35*ye);P[0]&&p.push(o.dab($,R*Fe,K,P[0])),g.push(o.dab($,R*Fe,K,P[1])),Z+=Fe}if(!ae)break;({point:U,normal:z}=ae);let Pe=G(U,z);if(Pe.dot(X)<0&&Pe.negate(),X.lerp(Pe,.5).addScaledVector(z,-X.dot(z)),X.lengthSq()<1e-6)break;X.normalize()}}return[p,g]}},jb=Array.from({length:8},(i,e)=>[Math.round(Math.cos(e*Math.PI/4)*hn.reach),Math.round(Math.sin(e*Math.PI/4)*hn.reach)]);function Zb({data:i,size:e},t,n){let s=Math.min(e-1,Math.max(0,Math.floor(t*e))),r=Math.min(e-1,Math.max(0,Math.floor(n*e))),a=(r*e+s)*4;if(i[a+3]<128)return null;let o=i[a]/255,l=i[a+1]/255,c=i[a+2]/255,u=Math.abs(l-o);for(let[d,h]of jb){let p=s+d,g=r+h;if(p<0||g<0||p>=e||g>=e)continue;let v=(g*e+p)*4;i[v+3]<128||(u=Math.max(u,Math.abs(i[v]/255-o),Math.abs(i[v+1]/255-l)*.5))}return{base:o,facet:l,hollow:c,busy:u}}var Kb=.04,Jb=.02,Qb=.08,Ui={az:Se.sunAzimuth,el:Se.sunElevation};function eE(i,e,t=new C){let n=at.degToRad(i),s=at.degToRad(e);return t.set(Math.cos(s)*Math.cos(n),Math.sin(s),Math.cos(s)*Math.sin(n))}function r0(){eE(Ui.az,Ui.el,Sn.uSun.value)}r0();var a0=()=>[((Se.sunAzimuth-Ui.az)%360+540)%360-180,Se.sunElevation-Ui.el],Xh=()=>a0().some(i=>i!==0);function o0(i){let[e,t]=a0();if(!e&&!t)return!1;let n=1-Math.exp(-i/Qb);return Math.abs(e)<.01&&Math.abs(t)<.01?Object.assign(Ui,{az:Se.sunAzimuth,el:Se.sunElevation}):Object.assign(Ui,{az:Ui.az+e*n,el:Ui.el+t*n}),r0(),!0}var qh=kn.shadow,oi={target:new Oe(qh,qh,{format:Pn,depthTexture:new On(qh,qh)}),camera:new wt,scene:new Mt,proxy:new we(void 0,new jn({colorWrite:!1,side:$t})),matrix:new Ge,drawn:""};oi.scene.add(oi.proxy);oi.proxy.frustumCulled=!1;Sn.uShadowMap.value=oi.target.depthTexture;Sn.uShadowMatrix.value=oi.matrix;var tE=new yn;function l0(i,e){let t=`${Ui.az}:${Ui.el}:${e}`;if(t===oi.drawn||!i)return;oi.drawn=t,oi.proxy.geometry=i,i.boundingBox||i.computeBoundingBox();let{center:n,radius:s}=i.boundingBox.getBoundingSphere(tE),r=s*1.05,a=oi.camera;Object.assign(a,{left:-r,right:r,top:r,bottom:-r,near:.1,far:s*3+ra}),a.position.copy(n).addScaledVector(Sn.uSun.value,s*2+.1),a.lookAt(n),a.updateMatrixWorld(),a.updateProjectionMatrix(),oi.matrix.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),Sn.uShadowBias.value=Jb/(a.far-a.near),Sn.uShadowRadius.value=Kb/(2*r);let o=Ae.getRenderTarget();Ae.setRenderTarget(oi.target),Ae.clear(),Ae.render(oi.scene,a),Ae.setRenderTarget(o)}var nE=new Ge,iE={tide:.25},ar={wet:.16,waterScale:1.4,batch:600,chunk:150,share:.45},sE=8,wi=new Wh(Ae,Sn),pt={shape:!0,sky:new Set,preview:new Set,full:new Set(zn)},$h=new Set,Ps=null,or=new Map,jh=0,ga=0,va=()=>l0(ue.mesh.geometry,Lo.count);function c0(){for(let i of zn)pt.preview.add(i)}var xa=()=>pt.shape||pt.sky.size>0||pt.preview.size>0||pt.full.size>0||!!Ps||or.size>0||Xh();function h0(){let i=!1;if(pt.shape){jg();for(let t of zn)$h.has(t)||pt.sky.add(t);$h.clear(),pt.shape=!1,i=!0}for(let t of[...pt.preview,...pt.full])!t.sky&&!Ps?.models.includes(t)&&pt.sky.add(t);if(pt.sky.size&&!Ps){let t=[...pt.sky];pt.sky.clear(),Ps={models:t,job:wi.sky(t,[{geometry:ue.mesh.geometry,matrix:nE}])}}if(Ps){if(!wi.occlusion(Ps.job,ri?void 0:sE))return i;for(let t of Ps.models)pt.full.add(t);if(Ps=null,!ri)return i}for(let t of pt.full)pt.preview.delete(t);if(!pt.preview.size&&!pt.full.size)return i;va();let e=Uh();for(let t of[...pt.preview,...pt.full])wi.light(t,ma(t),e,Yg(t),!!t.model);for(let t of pt.full){let n=ma(t),s=[Fh(t,0),Fh(t,1)];for(let a of s)a.clear();let r={surfaces:s,info:null,S:n,colours:e,k:0,count:wi.strokeCount(t,n),dabs:[[],[]]};ri?r.info=wi.info(t,n):wi.info(t,n,!0).then(a=>{r.info=a}),or.set(t,r)}return pt.preview.clear(),pt.full.clear(),!0}function u0(i){if(!or.size||i<=0)return!1;let e=performance.now()+i;for(let[t,n]of or)if(n.info){for(;performance.now()<e;){let[s,r]=n.dabs;if(Math.max(s.length,r.length)<ar.batch&&n.k<n.count){let a=Math.min(n.count,n.k+ar.chunk),[o,l]=wi.strokes(t,n.info,n.S,n.colours,n.k,a);n.dabs=[s.concat(o),r.concat(l)],n.k=a}else if(s.length||r.length){let a=s.length>=r.length?0:1;n.surfaces[a].splat(n.dabs[a].splice(0,ar.batch),{waterScale:ar.waterScale,stain:jt.stain,stainWet:jt.stainWet,wet:ar.wet,rewet:0,lift:0,soften:0,dryBrush:Se.dryBrush,flat:0,brush:1})}else break}if(n.k<n.count||n.dabs.some(s=>s.length))break;for(let s of n.surfaces)rE(s,ar.wet);or.delete(t)}return!0}var d0=ar.share;function rE(i,e){let t=e>.02?Se.dryTime*Math.log(e/.02):0;i.end=Math.max(i.end,jh+t+.25),i.touched=jh}var pf=new Set,Yh=[];function f0(i){if(!or.size&&!rr().some(n=>n.live))return ga=0,!1;pf.clear();for(let n of or.values())for(let s of n.surfaces)pf.add(s);Yh.length=0;for(let n of rr())pf.has(n)||(n.end>jh?Yh.push(n):n.live&&n.compact());if(!Yh.length)return ga=0,!1;ga+=i*jt.speed;let e={bleed:Se.bleed,decay:Math.exp(-la/Se.dryTime),fringe:Se.fringe,tide:iE.tide},t=0;for(;ga>=la&&t<4;t++){for(let n of Yh)n.step(e);jh+=la,ga-=la}return t===4&&(ga=0),t>0}async function mf(i,e){return i?(await Promise.all(i.layers.map(async t=>{let n=zn.find(a=>a.name===t.model),s=n&&await e.get(t.id),r=s&&await _g(s).catch(()=>null);if(r){if(r.width!==n.size||r.height!==n.size)return r.close?.();if(t.layer==="sky"){n.sky?.dispose(),n.sky=new Oe(n.size,n.size,{type:ht,format:qt,depthBuffer:!1,generateMipmaps:!1,minFilter:et,magFilter:et}),n.skyBaked=!0,Dd(Ae,r,t.max,n.sky);return}if(t.layer!=="lit"&&t.layer!=="shaded")return r.close?.();Fh(n,t.layer==="shaded"?1:0).loadDry(a=>Dd(Ae,r,t.max,a)),n.lit?.dry&&n.shaded?.dry&&(pt.full.delete(n),pt.preview.add(n),$h.add(n))}})),Ot(),zn.every(t=>$h.has(t))):!1}var Is=33,Bo=Math.ceil(Is/4),Oo={taps:32,reach:2.5},p0=[4,8],aE=12,vf=16,Uo=24,m0=4,oE=.03,lE=24,Ls=3,cE=new C(0,1,0),hE=new C,gf=new C,g0=new tn,v0=new C,x0=new C,ya=(i,e,t={})=>{let n=new we(new mt(2,2),new Ye({glslVersion:$e,vertexShader:ft,fragmentShader:i,uniforms:e,depthTest:!1,depthWrite:!1,...t}));return n.frustumCulled=!1,n},_a=new wt(-1,1,1,-1,0,1),li=i=>Array.from({length:i},(e,t)=>t),_0=i=>li(i).map(e=>`layout(location = ${e}) out vec4 o${e};`).join(`
`),Kh=(i,e)=>`uniform sampler2D ${li(e).map(t=>`${i}${t}`).join(", ")};`,S0=(i,e,t)=>li(e).reduceRight((n,s)=>s===e-1?`textureLod(${i}${s}, ${t}, 0.)`:`k == ${s} ? textureLod(${i}${s}, ${t}, 0.) : ${n}`,""),uE=i=>`
precision highp float;
uniform sampler2D uSrc, uIds;
uniform vec2 uSize;
uniform int uScale;
uniform float uIdOf[${i}];
${_0(i)}
void main(){
  vec2 base = floor(gl_FragCoord.xy) * float(uScale);
  int m = uScale / 2;
  vec4 sum[${i}];
  for (int k = 0; k < ${i}; k++) sum[k] = vec4(0.);
  for (int j = 0; j < 4; j++){
    if (j >= m) break;
    for (int i = 0; i < 4; i++){
      if (i >= m) break;
      vec2 uv = (base + vec2(2 * i + 1, 2 * j + 1)) / uSize;
      vec4 c = texture(uSrc, uv);
      if (c.a < 1e-4) continue;
      float id = texture(uIds, uv).r / c.a * ${vf}.;
      for (int k = 0; k < ${i}; k++) sum[k] += c * clamp(1. - abs(id - uIdOf[k]), 0., 1.);
    }
  }
  float count = float(m * m);
${li(i).map(e=>`  o${e} = sum[${e}] / count;`).join(`
`)}
}`,y0=i=>`
precision highp float;
${Kh("uSrc",i)}
uniform vec2 uStep[${i}];
uniform vec4 uRect[${i}];
uniform float uSigma[${i}];
uniform int uTaps[${i}];
${_0(i)}
vec4 blur(sampler2D src, vec2 uv, vec2 step, float sigma, int taps){
  vec4 sum = texture(src, uv);
  float w = 1.;
  for (int i = 1; i <= ${Oo.taps}; i++){
    if (i > taps) break;
    float k = exp(-float(i * i) / (2. * sigma * sigma));
    sum += (texture(src, uv + step * float(i)) + texture(src, uv - step * float(i))) * k;
    w += 2. * k;
  }
  return sum / w;
}
void main(){
  vec2 p = gl_FragCoord.xy, uv = p / vec2(textureSize(uSrc0, 0));
${li(i).map(e=>`  o${e} = all(greaterThanEqual(p, uRect[${e}].xy)) && all(lessThan(p, uRect[${e}].zw)) ? blur(uSrc${e}, uv, uStep[${e}], uSigma[${e}], uTaps[${e}]) : vec4(0.);`).join(`
`)}
}`,dE=i=>`
precision highp float;
${Kh("uSrc",i)}
uniform vec4 uRect[${i}];
out vec4 o;
void main(){
  int k = int(gl_FragCoord.x);
  vec4 r = uRect[k], sum = vec4(0.);
  vec2 size = vec2(textureSize(uSrc0, 0));
  for (int y = 0; y < ${Uo}; y++) for (int x = 0; x < ${Uo}; x++){
    vec2 uv = mix(r.xy, r.zw, (vec2(x, y) + .5) / ${Uo}.) / size;
    sum += ${S0("uSrc",i,"uv")};
  }
  o = sum / ${Uo*Uo}.;
}`,M0=i=>`
uniform vec3 uAxis[${i}], uRight[${i}], uToward[${i}];
uniform vec2 uRange[${i}];
uniform vec4 uProfile[${i*Bo}];
uniform vec3 uEye;
uniform mat4 uUnproject;
uniform float uStainSize;
float profile(int k, int i){ return uProfile[k * ${Bo} + i / 4][i % 4]; }
float radiusAt(int k, float y){
  float f = clamp((y - uRange[k].x) / uRange[k].y, 0., 1.) * ${Is-1}.;
  int i = min(int(f), ${Is-2});
  return mix(profile(k, i), profile(k, i + 1), f - float(i));
}
// the big shape's front behind a point of the screen (ndc: -1 to 1 across it): where the camera's
// ray crosses the plane through its axis facing the camera, brought forward onto the shape; across:
// how far from its axis that is across the view, deep: how far forward it was brought (both m: where
// deep is small against across, the shape turns away from the view)
vec3 bigShape(int k, vec2 ndc, out float across, out float deep){
  vec4 far = uUnproject * vec4(ndc, 1., 1.);
  vec3 d = far.xyz / far.w - uEye, axis = uAxis[k], toward = uToward[k];
  vec3 q = uEye + d * dot(axis - uEye, toward) / min(dot(d, toward), -1e-4);
  float x = dot(q - axis, uRight[k]), r = radiusAt(k, q.y);
  across = abs(x);
  deep = sqrt(max(r * r - x * x, 0.));
  return axis + uRight[k] * x + toward * deep + vec3(0., q.y, 0.);
}
float hash3(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973) + uSeed * .1031); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float vnoise3(vec3 p){
  vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  float a = mix(mix(hash3(i), hash3(i + vec3(1, 0, 0)), f.x), mix(hash3(i + vec3(0, 1, 0)), hash3(i + vec3(1, 1, 0)), f.x), f.y);
  float b = mix(mix(hash3(i + vec3(0, 0, 1)), hash3(i + vec3(1, 0, 1)), f.x), mix(hash3(i + vec3(0, 1, 1)), hash3(i + vec3(1, 1, 1)), f.x), f.y);
  return mix(a, b, f.z);
}
// a stain field 0..1, its blotches about p's unit across (three octaves), warped so they run organically
float soft3(vec3 p){ float v = 0., a = .5; for (int i = 0; i < 3; i++){ v += a * vnoise3(p); p = p * 2.03 + 17.1; a *= .5; } return v / .875; }
float stain(vec3 p){ return soft3(p + (vec3(soft3(p + 3.1), soft3(p + 7.7), soft3(p + 11.3)) - .5) * 1.6); }
// the stains and the flat shapes' edges there (q: on the big shape, in stain sizes)
vec2 stains(vec3 q){ return vec2(stain(q), soft3(q * .7 + 13.1)); }
`,fE=i=>`
precision highp float;
${Kh("uCover",i)}
uniform vec2 uSize, uPitch;
uniform float uGrid, uCoverScale, uSeed;
uniform vec4 uRect[${i}];
out vec4 o;
${M0(i)}
float cover(int k, ivec2 at){ return ${li(i).reduceRight((e,t)=>t===i-1?`texelFetch(uCover${t}, at, 0).a`:`k == ${t} ? texelFetch(uCover${t}, at, 0).a : ${e}`,"")}; }
void main(){
  o = vec4(0.);
  ivec2 slot = ivec2(gl_FragCoord.xy / uPitch);
  int k = slot.x + slot.y * ${Ls};
  if (slot.x >= ${Ls} || k >= ${i}) return;
  // (where in the slot: the picture's texel on the grid, from -1)
  vec2 p = gl_FragCoord.xy - vec2(slot) * uPitch - 1.;
  if (any(lessThan(p, uRect[k].xy)) || any(greaterThanEqual(p, uRect[k].zw))) return;
  ivec2 block = ivec2(floor(p * uGrid / uCoverScale)), top = textureSize(uCover0, 0) - 1;
  float a = 0.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) a += cover(k, clamp(block + ivec2(x, y), ivec2(0), top));
  if (a <= 0.) return;
  float across, deep;
  o = vec4(stains(bigShape(k, p * uGrid / uSize * 2. - 1., across, deep) / uStainSize), 0., 1.);
}`,pE=i=>`
precision highp float;
in vec2 vUv;
out vec4 o;
`+sa+Js+`
uniform sampler2D uCrisp, uIds, uMean;
${Kh("uSoft",i)}
uniform float uSoftScale;   // canvas px to a texel of uSoft, across
uniform float uIdOf[${i}];
uniform float uAmount, uContrast, uShapes, uStains, uGrain;   // (uSeed: NOISE's; uStainSize: BIG_SHAPE's)
// the stains on the coarse grid (stainFS: uField, a slot a tree uPitch texels apart, uGrid px a
// texel), and where a pixel works them out itself: where the big shape is less than uSteep[k]
// times as deep as it is across
uniform sampler2D uField;
uniform vec2 uPitch;
uniform float uGrid;
uniform float uSteep[${i}];
float grey(vec3 d){ return (d.x + d.y + d.z) * (1. / 3.); }
${M0(i)}
void main(){
  ivec2 px = ivec2(gl_FragCoord.xy);
  vec4 c = texelFetch(uCrisp, px, 0);
  if (c.a < .002) discard;
  // (its tree: the one of this batch whose id is nearest; none near, another batch's)
  float id = texelFetch(uIds, px, 0).r / c.a * ${vf}., near = 1e9;
  int k = 0;
  for (int j = 0; j < ${i}; j++){
    float a = abs(id - uIdOf[j]);
    if (a < near){ near = a; k = j; }
  }
  if (near > .75) discard;
  vec3 crisp = c.rgb / c.a;
  vec2 suv = gl_FragCoord.xy / (uSoftScale * vec2(textureSize(uSoft0, 0)));
  vec4 s = ${S0("uSoft",i,"suv")}, m = texelFetch(uMean, ivec2(k, 0), 0);
  vec3 soft = s.a > .002 ? s.rgb / s.a : crisp;
  float mean = max(grey(m.rgb / max(m.a, 1e-6)), 1e-3), g = max(grey(soft), 1e-4);
  float across, deep;
  vec3 q = bigShape(k, vUv * 2. - 1., across, deep) / uStainSize;
  vec2 fuv = (gl_FragCoord.xy / uGrid + 1. + vec2(k % ${Ls}, k / ${Ls}) * uPitch) / vec2(textureSize(uField, 0));
  vec2 st = deep < uSteep[k] * (across + 1e-6) ? stains(q) : textureLod(uField, fuv, 0.).rg;
  float n = st.x, edge = st.y;

  float v = mean + (g - mean) * (1. + 2. * uContrast);
  float f = v / (mean * .5) + (edge - .5) * 1.5, t = fract(f);
  v = mix(v, (floor(f) + smoothstep(.42, .58, t)) * mean * .5, uShapes);

  float baseLum;
  vec3 pap = sheet(baseLum);
  float valley = clamp((uBaseStats.x - baseLum) / uBaseStats.y, -2., 2.);
  float rim = exp(-pow((n - .5) / .04, 2.));
  v *= max(1. + uStains * ((.5 - n) * 1.2 + rim * .5), .2) * (1. + uGrain * valley * .12);
  vec3 melted = soft * max(v, 0.) / g;

  vec3 absb = max(mix(crisp, melted, uAmount), 0.);
  o = vec4(pap * exp(-absb), c.a);
}`,Zh=class{constructor(e,t,n){this.renderer=e,this.crisp=new Oe(1,1,{type:ht,count:2}),this.crisp.textures[1].format=Pn;let s=e.getContext(),r=this.batch=Math.max(1,Math.min(n,s.getParameter(s.MAX_DRAW_BUFFERS)??4)),a=c=>li(r).map(c);this.levels=new Map,this.means=new Oe(r,1,{type:ht,depthBuffer:!1,minFilter:je,magFilter:je}),this.down=ya(uE(r),{uSrc:{value:this.crisp.textures[0]},uIds:{value:this.crisp.textures[1]},uSize:{value:new ee},uScale:{value:4},uIdOf:{value:new Float32Array(r)}});let o=()=>({...Object.fromEntries(li(r).map(c=>[`uSrc${c}`,{value:null}])),uStep:{value:a(()=>new ee)},uRect:{value:a(()=>new Ke)},uSigma:{value:new Float32Array(r)},uTaps:{value:new Int32Array(r)}});this.across=ya(y0(r),o()),this.up=ya(y0(r),o()),this.mean=ya(dE(r),{...Object.fromEntries(li(r).map(c=>[`uSrc${c}`,{value:null}])),uRect:{value:a(()=>new Ke)}}),this.lay=ya(pE(r),{...t,uCrisp:{value:this.crisp.textures[0]},uIds:{value:this.crisp.textures[1]},uMean:{value:this.means.texture},...Object.fromEntries(li(r).map(c=>[`uSoft${c}`,{value:null}])),uSoftScale:{value:4},uIdOf:{value:new Float32Array(r)},uSeed:{value:2},uAmount:{value:0},uContrast:{value:0},uShapes:{value:0},uStains:{value:0},uStainSize:{value:1},uGrain:{value:0},uAxis:{value:a(()=>new C)},uRight:{value:a(()=>new C(1,0,0))},uToward:{value:a(()=>new C(0,0,1))},uRange:{value:a(()=>new ee(0,1))},uProfile:{value:li(r*Bo).map(()=>new Ke)},uEye:{value:new C},uUnproject:{value:new Ge}},{transparent:!0,blending:_s}),this.coarse=!0,this.field=new Oe(1,1,{type:ht,format:qt,depthBuffer:!1});let l=this.lay.material.uniforms;Object.assign(l,{uField:{value:this.field.texture},uPitch:{value:new ee(1,1)},uGrid:{value:m0},uSteep:{value:new Float32Array(r).fill(1e9)}}),this.stain=ya(fE(r),{...Object.fromEntries(li(r).map(c=>[`uCover${c}`,{value:null}])),uSize:{value:new ee(1,1)},uPitch:l.uPitch,uGrid:l.uGrid,uCoverScale:{value:4},uSeed:l.uSeed,uRect:{value:a(()=>new Ke)},uAxis:l.uAxis,uRight:l.uRight,uToward:l.uToward,uRange:l.uRange,uProfile:l.uProfile,uEye:l.uEye,uUnproject:l.uUnproject,uStainSize:l.uStainSize}),this.toward=new Map,this.shape={axis:new C,bottom:0,tall:1,profile:new Float32Array(Is)},this.hiders=new Mt,this.hiders.matrixWorldAutoUpdate=!1,this.hiding=new jn({colorWrite:!1,side:bt}),this.proxies=[],this.trees=[],this.idMaterials=[],this.idsOf=null,this.batches=this.ready=null}warm(e){let t=new Mt,n=new mt(1,1);for(let s of[this.down,this.across,this.mean,this.lay,this.stain])t.add(Object.assign(new we(n,s.material),{frustumCulled:!1}));return this.renderer.compileAsync(t,e)}level(e){let t=this.levels.get(e);if(!t){let n={type:ht,depthBuffer:!1,count:this.batch};t={d:e,down:new Oe(1,1,n),across:new Oe(1,1,n)},this.levels.set(e,t)}return[t.w,t.h]=Jn(t.down,e),Jn(t.across,e),t}fit(e){let t=new zt().setFromArray(e),n=this.shape,s=(t.min.x+t.max.x)/2,r=(t.min.z+t.max.z)/2,a=t.max.y-t.min.y;n.axis.set(s,0,r),n.bottom=t.min.y,n.tall=a;let o=new Float32Array(Is);for(let l=0;l<e.length;l+=3){let c=Math.round((e[l+1]-t.min.y)/a*(Is-1));o[c]=Math.max(o[c],Math.hypot(e[l]-s,e[l+2]-r))}for(let l=0;l<Is;l++)n.profile[l]=(o[Math.max(l-1,0)]+2*o[l]+o[Math.min(l+1,Is-1)])/4}crispen(e,t,n,s){let r=this.renderer,a=e[0]?.material;if(!a)return;if(this.idsOf!==a){for(let l of this.idMaterials)l?.dispose();this.idMaterials=[],this.idsOf=a}Jn(this.crisp),this.hiders.clear(),n.forEach((l,c)=>{let u=this.proxies[c]??=Object.assign(new we(void 0,this.hiding),{matrixAutoUpdate:!1,frustumCulled:!1});u.geometry=l.geometry,u.matrixWorld.copy(l.matrixWorld),this.hiders.add(u)}),e.forEach((l,c)=>{let u=t[c],d=this.idMaterials[u]??=new Ye({glslVersion:$e,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:a.side,uniforms:{...a.uniforms,uMeltId:{value:u/vf}}}),h=this.trees[c]??=Object.assign(new we,{matrixAutoUpdate:!1,frustumCulled:!1,renderOrder:1});h.geometry=l.geometry,h.material=d,h.matrixWorld.copy(l.matrixWorld),this.hiders.add(h)});let o=a.uniforms;o.uOutAbs.value=1,r.setRenderTarget(this.crisp),r.setClearColor(0,0),r.clear(),r.render(this.hiders,s),o.uOutAbs.value=0}melt(e,t,n,s){this.batches=[];for(let r=0;r<e.length;r+=this.batch)this.batches.push([e.slice(r,r+this.batch),t.slice(r,r+this.batch)]);this.ready=this.batches.length?this.meltBatch(...this.batches[0],n,s):null}layOn(e,t){if(this.batches){this.ready&&this.layBatch(this.ready);for(let n of this.batches.slice(1)){let s=this.meltBatch(...n,e,t);s&&this.layBatch(s)}this.batches=this.ready=null}}meltBatch(e,t,n,s){let r=this.renderer,a=It.size,o=this.batch,l=a.y/(2*Math.tan(at.degToRad(n.fov)/2));n.getWorldDirection(x0);let c=e.map((R,D)=>{let N=Ao(R,n,a.x,a.y,2);if(!N)return null;let L=R.geometry.boundingSphere.center.clone().applyMatrix4(R.matrixWorld),O=l/Math.max(L.sub(n.position).dot(x0),n.near);return{mesh:R,id:t[D],rect:N,metre:O,sigma:s.meltSize/100*O}}).filter(Boolean);if(!c.length)return null;let u=Math.min(...c.map(R=>p0.findLast(D=>D===p0[0]||R.sigma/D>=aE))),d=this.level(u),h=R=>{let D=Math.min(...R.map(L=>L[0])),N=Math.min(...R.map(L=>L[1]));return[D,N,Math.max(...R.map(L=>L[0]+L[2]))-D,Math.max(...R.map(L=>L[1]+L[3]))-N]},p=(R,[D,N,L,O])=>{R.scissor.set(D,N,L,O),R.scissorTest=!0},g=this.down.material.uniforms,v=this.across.material.uniforms,f=this.up.material.uniforms,m=this.mean.material.uniforms,M=this.lay.material.uniforms;for(let R=0;R<o;R++){let D=c[R];if(g.uIdOf.value[R]=M.uIdOf.value[R]=D?D.id:-9,!D){v.uRect.value[R].set(0,0,0,0),f.uRect.value[R].set(0,0,0,0);continue}let N=Math.max(D.sigma/u,.5),L=Math.max(1,N*Oo.reach/Oo.taps),O=Math.min(Oo.taps,Math.ceil(N*Oo.reach/L));D.wide=Ao(D.mesh,n,a.x,a.y,u*(O*L+1)+4);let[F,U,z,G]=Yi(D.rect,1/u),[X,Z,se,ae]=Yi(D.wide,1/u);for(let[re,ke,gt]of[[v,L/d.down.width,0],[f,0,L/d.down.height]])re.uStep.value[R].set(ke,gt),re.uSigma.value[R]=N/L,re.uTaps.value[R]=O;v.uRect.value[R].set(X,Z,X+se,Z+ae),f.uRect.value[R].set(F,U,F+z,U+G),m.uRect.value[R].set(F,U,Math.min(F+z,d.w),Math.min(U+G,d.h)),D.mesh.matrixWorld.decompose(gf,g0,v0);let Pe=v0.x,ye=this.shape,Fe=M.uAxis.value[R];Fe.copy(hE.copy(ye.axis).multiplyScalar(Pe).applyQuaternion(g0).add(gf)).setY(0),M.uRange.value[R].set(gf.y+ye.bottom*Pe,ye.tall*Pe);for(let re=0;re<Bo;re++){let ke=ye.profile;M.uProfile.value[R*Bo+re].set(ke[4*re]??0,ke[4*re+1]??0,ke[4*re+2]??0,ke[4*re+3]??0).multiplyScalar(Pe)}let $=n.position.x-Fe.x,K=n.position.z-Fe.z,ce=Math.hypot($,K),Te=this.toward.get(D.id)??new C(0,0,1);ce>.001&&Te.set($/ce,0,K/ce),this.toward.set(D.id,Te),M.uToward.value[R].copy(Te),M.uRight.value[R].crossVectors(cE,Te)}let b=Yi(h(c.map(R=>R.wide)),1/u),y=h(c.map(R=>R.rect));g.uSize.value.set(this.crisp.width,this.crisp.height),g.uScale.value=u,p(d.down,b),r.setRenderTarget(d.down),r.render(this.down,_a);let _=m0,w=this.stain.material.uniforms,A=s.meltStainSize/100,x=M.uPitch.value.set(Math.ceil(It.full.x/_)+2,Math.ceil(It.full.y/_)+2),T=s.meltStains>0||s.meltShapes>0,P=[];M.uEye.value.copy(n.position),M.uUnproject.value.multiplyMatrices(n.matrixWorld,n.projectionMatrixInverse),M.uStainSize.value=A;for(let R=0;R<o;R++){let D=c[R],N=D?_/D.metre:0,L=!T||this.coarse&&D&&A/N>=lE;if(M.uSteep.value[R]=T?L?N/(oE*A):1e9:0,w.uRect.value[R].set(0,0,0,0),!T||!L)continue;let[O,F,U,z]=Yi(D.rect,1/_);w.uRect.value[R].set(O-1,F-1,O+U+1,F+z+1),w[`uCover${R}`].value=d.down.textures[R],P.push([R%Ls*x.x+O,Math.floor(R/Ls)*x.y+F,U+2,z+2])}if(P.length){let R=Ls*x.x,D=Math.ceil(o/Ls)*x.y,N=this.field;(N.width!==R||N.height!==D)&&N.setSize(R,D),N.viewport.set(0,0,R,D),w.uSize.value.copy(a),w.uCoverScale.value=u;for(let L=0;L<o;L++)w[`uCover${L}`].value??=d.down.textures[L];p(this.field,h(P)),r.setRenderTarget(this.field),r.render(this.stain,_a),As(this.field)}for(let R=0;R<o;R++)v[`uSrc${R}`].value=d.down.textures[R],f[`uSrc${R}`].value=d.across.textures[R],m[`uSrc${R}`].value=d.down.textures[R],M[`uSoft${R}`].value=d.down.textures[R];return p(d.across,b),r.setRenderTarget(d.across),r.render(this.across,_a),As(d.across),r.setRenderTarget(d.down),r.render(this.up,_a),As(d.down),r.setRenderTarget(this.means),r.render(this.mean,_a),M.uSoftScale.value=u,M.uAmount.value=s.meltAmount,M.uContrast.value=s.meltContrast,M.uShapes.value=s.meltShapes,M.uStains.value=s.meltStains,M.uGrain.value=s.meltGrain,y}layBatch([e,t,n,s]){let r=this.renderer,a=It.target;a.scissor.set(e,t,n,s),a.scissorTest=!0,r.setRenderTarget(a),r.render(this.lay,_a),As(a),r.setRenderTarget(a)}};var mE=9,gE=3e5,vE=.04,Qi=28,xE=.25,yE=1024,Nn=32,xf=4,_E=.6,yf=new wt(-1,1,1,-1,0,1),_f=new WeakMap;function w0(i){if(_f.has(i))return _f.get(i);let e=i.attributes.position.array,t=i.index.array,n=new Float64Array(t.length/3),s=0;for(let a=0;a<n.length;a++){let[o,l,c]=[t[3*a],t[3*a+1],t[3*a+2]],u=[0,1,2].map(h=>e[3*l+h]-e[3*o+h]),d=[0,1,2].map(h=>e[3*c+h]-e[3*o+h]);s+=Math.hypot(u[1]*d[2]-u[2]*d[1],u[2]*d[0]-u[0]*d[2],u[0]*d[1]-u[1]*d[0])/2,n[a]=s}let r={sums:n,area:s};return _f.set(i,r),r}function SE(i,e,t){let n=i.attributes.position.array,s=i.index.array,{sums:r,area:a}=w0(i),o=(i.attributes.formNormal||i.attributes.normal).array,l=i.attributes.paintUv?.array,c=new Float32Array(e*3),u=new Float32Array(e*3),d=new Float32Array(e*2),h=new Float32Array(e*4),p=bs(Zs(t,31));for(let g=0;g<e;g++){let v=p()*a,f=0,m=r.length-1;for(;f<m;){let _=f+m>>1;r[_]<v?f=_+1:m=_}let M=p(),b=p();M+b>1&&([M,b]=[1-M,1-b]);let y=[1-M-b,M,b];for(let _=0;_<3;_++)c[3*g+_]=y[0]*n[3*s[3*f]+_]+y[1]*n[3*s[3*f+1]+_]+y[2]*n[3*s[3*f+2]+_],u[3*g+_]=y[0]*o[3*s[3*f]+_]+y[1]*o[3*s[3*f+1]+_]+y[2]*o[3*s[3*f+2]+_];for(let _=0;l&&_<2;_++)d[2*g+_]=y[0]*l[2*s[3*f]+_]+y[1]*l[2*s[3*f+1]+_]+y[2]*l[2*s[3*f+2]+_];for(let _=0;_<4;_++)h[4*g+_]=p()}return{point:c,form:u,paint:d,seeds:h}}function ME(i,e){let t=new zt().setFromArray(i),n=t.getCenter(new C),s=t.max.y-t.min.y||1,r=p=>Math.min(Qi-1,Math.max(0,Math.floor((p-t.min.y)/s*Qi))),a=(p,g)=>Math.floor((Math.atan2(g-n.z,p-n.x)/(2*Math.PI)+1)*Nn)%Nn,o=new Float32Array(Qi*Nn);for(let p=0;p<i.length/3;p++){let[g,v,f]=[i[3*p],i[3*p+1],i[3*p+2]],m=r(v)*Nn+a(g,f);o[m]=Math.max(o[m],Math.hypot(g-n.x,f-n.z))}let l=new Float32Array(Qi*Nn);for(let p=0;p<Qi;p++)for(let g=0;g<Nn;g++)for(let v=Math.max(0,p-1);v<=Math.min(Qi-1,p+1);v++)for(let f=-1;f<=1;f++)l[p*Nn+g]=Math.max(l[p*Nn+g],o[v*Nn+(g+f+Nn)%Nn]);let c=Array.from({length:Qi},(p,g)=>l.subarray(g*Nn,(g+1)*Nn).reduce((v,f)=>v+f)/Nn),u=c.map((p,g)=>{let v=Math.max(0,g-3),f=Math.min(Qi-1,g+3);return(c[f]-c[v])/((f-v)*s/Qi)}),d=new Float32Array(e.length),h=new Float32Array(e.length/3);for(let p=0;p<h.length;p++){let[g,v,f]=[e[3*p],e[3*p+1],e[3*p+2]],m=r(v),M=g-n.x,b=f-n.z,y=Math.hypot(M,b)||1e-6,_=Math.hypot(1,u[m]);d.set([M/y/_,-u[m]/_,b/y/_],3*p),h[p]=Math.min(1,y/Math.max(l[m*Nn+a(g,f)],.001))}return{faces:d,far:h}}var Jh=class{constructor(e,t){this.renderer=e,this.mask=new Oe(1,1,{type:ht,minFilter:je,magFilter:je});let n={type:ht,format:qt,minFilter:je,magFilter:je,depthBuffer:!1};this.edges=[new Oe(1,1,n),new Oe(1,1,n)],this.edge=this.edges[0],this.behind=null,this.paint=null;let s={uMask:{value:this.mask.texture},uBuffer:{value:new ee(1,1)},uPxPerM:{value:1}};this.shared=s,this.areas=[],this.thinAreas=Array.from({length:xf},()=>new Ke),this.thinChunks=new Array(xf).fill(0),this.thin=new we(new mt(2,2),new Ye({glslVersion:$e,vertexShader:ft,fragmentShader:dh,uniforms:{...t,...s,uBehind:{value:this.behind},uEdge:{value:this.edge.texture},uThinArea:{value:this.thinAreas},uThinChunk:{value:this.thinChunks}},depthTest:!1,depthWrite:!1,transparent:!0})),this.thin.frustumCulled=!1;let r=(a,o)=>new we(new mt(2,2),new Ye({glslVersion:$e,vertexShader:ft,fragmentShader:a,uniforms:o,depthTest:!1,depthWrite:!1}));this.seed=r(hh,{uMask:s.uMask,uBuffer:s.uBuffer}),this.step=r(uh,{uSrc:{value:null},uSize:{value:new ee},uStep:{value:1}}),this.reachKey=0,this.strokeUniforms={...t,...s,uPaint:{value:this.paint},uWidth:{value:.1},uLength:{value:.3},uPigment:{value:1},uHue:{value:0},uDry:{value:0},uSeed:{value:0},uHidden:{value:!0}},this.strokeOptions={glslVersion:$e,vertexShader:fh,fragmentShader:ph,depthTest:!1,depthWrite:!1,side:bt,blending:Rn,blendEquation:Vt,blendSrc:Ss,blendDst:Bn,blendEquationAlpha:Vt,blendSrcAlpha:Bn,blendDstAlpha:Gt},this.quad={position:new St([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3),index:[0,1,2,0,2,3]},this.maskScene=new Mt,this.strokeScene=new Mt,this.maskScene.matrixWorldAutoUpdate=this.strokeScene.matrixWorldAutoUpdate=!1,this.open=new Un(new Uint8Array(4),1,1),this.open.needsUpdate=!0,this.models=new Map,this.sphere=new yn,this.key="",this.on=!1}entry(e,t){let n=e.mesh.geometry,s=e.shape??n,r=this.models.get(e);r||(r={key:"",strokes:null,flat:new we(n,new Ye({glslVersion:$e,vertexShader:lh,fragmentShader:ch,uniforms:{uGrain:{value:1},uChunk:{value:0},uArea:{value:this.area(e)+1},uBuffer:this.shared.uBuffer,uMiddle:{value:new C},uOffset:{value:new C(...[3,5,7].map(u=>bs(Zs(e.seed??0,u))()*100))}},side:bt})),material:new Ye({...this.strokeOptions,uniforms:{...this.strokeUniforms,uSky:{value:this.open},uWidth:{value:.1},uLength:{value:.3},uPigment:{value:1},uHue:{value:0}}})},r.flat.matrixAutoUpdate=!1,r.flat.frustumCulled=!1,this.maskScene.add(r.flat),this.models.set(e,r)),r.flat.geometry=n,n.boundingBox||n.computeBoundingBox(),n.boundingBox.getCenter(r.flat.material.uniforms.uMiddle.value),r.flat.matrixWorld.copy(e.mesh.matrixWorld);let a=[s.id,t.outlineAmount,t.outlineWidth].join();if(a!==r.key){r.key=a,r.strokes&&(this.strokeScene.remove(r.strokes),r.strokes.geometry.dispose());let u=Math.min(gE,Math.round(w0(s).area*mE*t.outlineAmount/(t.outlineWidth/100))),d=SE(s,u,e.seed),h=ME(s.attributes.position.array,d.point),p=[];for(let x=0;x<u;x++)h.far[x]>=_E&&p.push(x);let g=p.length,v=(x,T)=>{let P=new Float32Array(g*T);return p.forEach((R,D)=>P.set(x.subarray(R*T,R*T+T),D*T)),P},f=v(d.point,3),m=v(d.form,3),M=v(d.paint,2),b=v(d.seeds,4),y=v(h.faces,3),_=v(h.far,1),w=e.model?.arrays&&$c(e.model.arrays.position,e.model.arrays.normal,vE,f);for(let x=0;w&&x<w.length;x+=3)(w[x]||w[x+1]||w[x+2])&&m.set(w.subarray(x,x+3),x);let A=new Kn;A.setAttribute("position",this.quad.position),A.setIndex(this.quad.index),A.setAttribute("aPoint",new Yt(f,3)),A.setAttribute("aForm",new Yt(m,3)),A.setAttribute("aReach",new Yt(y,3)),A.setAttribute("aFar",new Yt(_,1)),A.setAttribute("aPaint",new Yt(M,2)),A.setAttribute("aSeed",new Yt(b,4)),A.instanceCount=g,r.strokes=new we(A,r.material),r.strokes.matrixAutoUpdate=!1,r.strokes.frustumCulled=!1,this.strokeScene.add(r.strokes)}r.strokes.matrixWorld.copy(e.mesh.matrixWorld),r.strokes.visible=t.outlineAmount>0;let o=r.material.uniforms;o.uSky.value=e.sky?.texture??this.open,o.uWidth.value=t.outlineWidth/100,o.uLength.value=t.outlineLength/100,o.uPigment.value=t.outlinePigment,o.uHue.value=t.outlineHue,r.flat.material.uniforms.uGrain.value=100/t.outlineThinTooth;let l=t.outlineThinChunk||0;r.flat.material.uniforms.uChunk.value=l>0?100/l:0,this.thinChunks[this.area(e)]=l/100;let c=t.outlineThin>0?t.outlineThinDepth/100:0;return this.thinAreas[this.area(e)].set(t.outlineThin,c,t.outlineThinRough,t.outlineThinCrisp),r}area(e){let t=e.kind??e;return this.areas.includes(t)||this.areas.push(t),Math.min(this.areas.indexOf(t),xf-1)}prepare(e,t,n){let s=e.map(p=>[p,n(p)]);if(this.thinOn=s.some(([,p])=>p.outlineThin>0&&p.outlineThinDepth>0),this.strokesOn=s.some(([,p])=>p.outlineAmount>0),this.on=this.thinOn||this.strokesOn,!this.on)return;let r=this.renderer,a=It.size;t.updateMatrixWorld(),Jn(this.mask);for(let p of this.edges)this.step.material.uniforms.uSize.value.fromArray(Jn(p,2));for(let[p,g]of s)this.entry(p,g);let o=this.shared;o.uBuffer.value.copy(a),o.uPxPerM.value=a.y/(2*Math.tan(at.degToRad(t.fov)/2));let l=Math.max(xE,Math.min(...e.map(p=>Fg(p.mesh,t)))),u=Math.max(...this.thinAreas.map(p=>p.x>0?p.y:0))*o.uPxPerM.value/l,d=Math.min(yE,2**Math.ceil(Math.log2(Math.max(2,u+4)))),h=[...t.matrixWorld.elements,...t.projectionMatrix.elements,a.x,a.y,d,...s.flatMap(([p,g])=>[p.mesh.geometry.id,...p.mesh.matrixWorld.elements,g.outlineThinTooth,g.outlineThinChunk])];Th(h,this.key)||(this.key=h,r.setRenderTarget(this.mask),r.clear(),r.render(this.maskScene,t),u>0&&this.flood(d))}flood(e){let t=this.renderer,[n,s]=this.edges;t.setRenderTarget(n),t.render(this.seed,yf);for(let r=e/4;r>=1;r/=2)this.step.material.uniforms.uSrc.value=n.texture,this.step.material.uniforms.uStep.value=r,t.setRenderTarget(s),t.render(this.step,yf),[n,s]=[s,n];this.edge=n,this.thin.material.uniforms.uEdge.value=n.texture}keepPaper(){}keepBehind(){this.on&&(this.behind=this.thin.material.uniforms.uBehind.value=Yd(this.renderer,this.behind))}thinEdges(){if(!this.on)return;let e=this.renderer;this.strokesOn&&(this.paint=this.strokeUniforms.uPaint.value=Yd(e,this.paint)),this.thinOn&&e.render(this.thin,yf)}strokes(e,t){!this.on||!this.strokesOn||(this.strokeUniforms.uDry.value=t.dryBrush,this.strokeUniforms.uHidden.value=!!t.outlineHidden,this.renderer.render(this.strokeScene,e))}};var Sa={floor:2,tree:5},wE=`
precision highp float;
uniform mat4 modelMatrix, viewMatrix, projectionMatrix;
in vec3 position;
out vec3 vWorld;
void main(){ vec4 w = modelMatrix * vec4(position, 1.); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,bE=`
precision highp float;
uniform vec3 cameraPosition;
uniform float uId;
in vec3 vWorld;
out vec4 o;
#ifdef FLOOR
uniform float uFloorEdge, uFloorFade;
float floorShows(){ return 1. - smoothstep(uFloorFade, 1., length(vWorld.xz) / uFloorEdge); }
#endif
void main(){
#ifdef FLOOR
  if (floorShows() < .5) discard;
#endif
  o = vec4(uId, 1. / max(distance(vWorld, cameraPosition), .05), 0., 1.);
}`,Qh=class{constructor(e,t){this.renderer=e,this.clear=new qe,this.scene=new Mt,this.scene.matrixWorldAutoUpdate=!1,this.tracked=[],this.disc=t}track(e,t,{floor:n=!1}={}){let s=new Ye({glslVersion:$e,vertexShader:wE,fragmentShader:bE,side:bt,uniforms:{uId:{value:t},...n?this.disc:{}},defines:n?{FLOOR:""}:{}}),r=new we(e.geometry,s);r.matrixAutoUpdate=!1,r.frustumCulled=!1,this.scene.add(r),this.tracked.push({mesh:e,proxy:r})}materials(){return this.tracked.map(e=>e.proxy.material)}markInto(e,t){for(let a of this.tracked)a.proxy.geometry=a.mesh.geometry,a.proxy.matrixWorld.copy(a.mesh.matrixWorld),a.proxy.visible=a.mesh.visible;let n=this.renderer,s=n.getClearAlpha(),r=n.getRenderTarget();return n.getClearColor(this.clear),n.setRenderTarget(e),n.setClearColor(0,0),n.clear(),n.render(this.scene,t),n.setClearColor(this.clear,s),n.setRenderTarget(r),this}};var Sf=ks,C0=["paintedAmount","paintedEdges","paintedSettle","paintedPaper","paintedCoarse","paintedTurn",...Ia.flatMap(i=>hp.map(e=>Sf(i,e)))],EE={paintedAmount:0,paintedWidth:30,paintedLength:160,paintedAngle:0,paintedFollow:1},es=Ia.length+1,P0=es-1,cr=10,TE=8,ko=10,AE=1.25,RE=.05,CE=(i,e,t)=>{if(i>=1)return 1;if(i<=0)return 0;let n=(.8*e+1.5*t)/t;return 1-(1-i)**(1/n)},PE=1e3,IE=.03,LE=100,DE=.4,FE=.7,NE=100,b0=new URLSearchParams(location.search).has("bake"),ts=Sa,eu=`
precision highp float;
precision highp int;
in vec2 vUv;
out vec4 o;
uniform vec2 uView;    // the grid: the view in CSS px
uniform vec2 uPic;     // a CSS px to the picture's uv
uniform sampler2D uSrc, uIds;
vec3 pic(vec2 p){ return textureLod(uSrc, p * uPic, 0.).rgb; }
vec2 idAt(vec2 p){ return texelFetch(uIds, clamp(ivec2(p), ivec2(0), textureSize(uIds, 0) - 1), 0).rg; }
int layerOf(float id){ return id < ${ts.floor-.5} ? ${P0} : id < ${ts.tree-.5} ? 1 : 0; }
int layerAt(vec2 p){ return layerOf(idAt(p).r); }
`,I0=`
uniform sampler2D uDepth;
float qAt(vec2 p){ return texelFetch(uDepth, clamp(ivec2(p), ivec2(0), textureSize(uDepth, 0) - 1), 0).r; }
uniform vec2 uRay;
vec4 seen(vec2 p, float q){
  vec3 v = vec3((p / uView * 2. - 1.) * uRay, -1.);
  return vec4(normalize(v), q);
}
uniform mat3 uCamRot;
uniform vec3 uCamPos;
uniform vec4 uPiv[16];
uniform vec2 uTurnOf[16];
uniform float uPxAngle, uFloorFit;
uniform mat4 uVP;
float MODEL_NOW = 1.;
const float GPX = ${LE.toFixed(1)}, BACK_R = ${NE.toFixed(1)};
// a sheet through c facing the camera (stereographic about the way to c, so a round dab stays
// round anywhere on it), level: where d meets it, in m from c (plus turn: how far its strokes
// have slid round it), and m: how many m a radian of sight is there
vec2 sheetAt(vec3 d, vec3 c, vec2 turn, out float m){
  vec3 e = c - uCamPos;
  float rho = max(length(e), .1);
  vec3 f = e / rho, x = uCamRot[0], rt = normalize(x - f * dot(x, f)), up = cross(rt, f);
  m = 2. * rho / max(1. + dot(d, f), .05);
  return m * vec2(dot(d, rt), dot(d, up)) + turn;
}
void anchorsAt(vec2 p, float q, out vec4 a, out vec2 l, out vec2 w){
  float id = idAt(p).r;
  vec3 v = normalize(vec3((p / uView * 2. - 1.) * uRay, -1.)), d = uCamRot * v;
  // (the m a px is at a distance of 1 along its line of sight; s: that distance, as it counts)
  float px = uPxAngle * v.z * v.z, s;
  vec2 g;
  if (id > ${ts.tree-.5}){
    // the tree: a sheet through its middle
    int i = int(id + .5);
    MODEL_NOW = float(i);
    g = sheetAt(d, uPiv[i].xyz, uTurnOf[i], s);
  } else if (id > ${ts.floor-.5} && d.y < -1e-3){
    // the floor: the ground itself, its dabs as tall on the screen as uFloorFit says
    MODEL_NOW = ${ts.floor}.;
    float t = -uCamPos.y / d.y;
    g = uCamPos.xz + d.xz * t;
    s = t / pow(-d.y, uFloorFit);
  } else {
    // nothing drawn: the sphere round the middle, as its direction (Mercator)
    MODEL_NOW = 1.;
    float b = dot(uCamPos, d), t = -b + sqrt(max(b * b - dot(uCamPos, uCamPos) + BACK_R * BACK_R, 0.));
    vec3 n = normalize(uCamPos + d * t);
    float y = clamp(n.y, -.98, .98);
    g = BACK_R * vec2(atan(n.z, n.x), .5 * log((1. + y) / (1. - y)));
    s = t / max(length(n.xz), .2);
  }
  a = vec4(g * GPX, g * GPX);
  l = vec2(log2(GPX * s * px), 0.);
  w = vec2(1., 0.);
}
`,L0=`
float hash12(vec2 p){ vec3 p3 = fract(p.xyx * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2 hash22(vec2 p){ vec3 p3 = fract(p.xyx * vec3(.1031, .1030, .0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
uint rotl(uint x, int k){ return (x << uint(k)) | (x >> uint(32 - k)); }
uint bjfinal(uint a, uint b, uint c){
  c ^= b; c -= rotl(b, 14); a ^= c; a -= rotl(c, 11); b ^= a; b -= rotl(a, 25); c ^= b; c -= rotl(b, 16);
  a ^= c; a -= rotl(c, 4);  b ^= a; b -= rotl(a, 14); c ^= b; c -= rotl(b, 24); return c;
}
uint hashI(int x, int y){ uint s = 0xdeadbeefu + (2u << 2) + 13u; return bjfinal(s + uint(x), s + uint(y), s); }
float fade(float t){ return t * t * t * (t * (t * 6. - 15.) + 10.); }
float grad(uint h, float x, float y){ h &= 7u; float u = h < 4u ? x : y; float v = 2. * (h < 4u ? y : x);
  return ((h & 1u) != 0u ? -u : u) + ((h & 2u) != 0u ? -v : v); }
float n2(vec2 p){
  ivec2 i = ivec2(floor(p)); vec2 f = p - floor(p); vec2 u = vec2(fade(f.x), fade(f.y));
  float r = mix(mix(grad(hashI(i.x, i.y), f.x, f.y),          grad(hashI(i.x + 1, i.y), f.x - 1., f.y), u.x),
                mix(grad(hashI(i.x, i.y + 1), f.x, f.y - 1.), grad(hashI(i.x + 1, i.y + 1), f.x - 1., f.y - 1.), u.x), u.y);
  return .6616 * r;
}
`,UE=eu+`
void main(){
  vec2 P = vUv * uView;
  #define S(x, y) pic(P + vec2(x, y))
  vec3 gx = (S(1, -1) + 2. * S(1, 0) + S(1, 1) - S(-1, -1) - 2. * S(-1, 0) - S(-1, 1)) * .25;
  vec3 gy = (S(-1, 1) + 2. * S(0, 1) + S(1, 1) - S(-1, -1) - 2. * S(0, -1) - S(1, -1)) * .25;
  vec3 m = vec3(dot(gx, gx), dot(gy, gy), dot(gx, gy));
  float tr = m.x + m.y;
  o = vec4(m / (tr + .02), tr);
}`,E0=3,OE=18,BE=eu+`
void main(){
  vec2 P = vUv * uView, c = idAt(P);
  float sum = c.g, n = 1.;
  if (c.g > 0.){
    for (int i = 0; i < ${E0*8}; i++){
      float ring = float(i / 8 + 1) / ${E0.toFixed(1)}, an = float(i) * .7854 + ring * 1.3;
      vec2 id = idAt(P + ${OE.toFixed(1)} * ring * vec2(cos(an), sin(an)));
      if (abs(id.r - c.r) > .5 || id.g <= 0.) continue;
      sum += id.g;
      n += 1.;
    }
  }
  o = vec4(sum / n, 0., 0., 1.);
}`,kE=`
precision highp float;
in vec2 vUv;
out vec4 o;
uniform sampler2D uInput;
uniform vec2 uDir;
uniform int uTaps;
void main(){
  float s = float(uTaps) / 3.;
  vec4 acc = texture(uInput, vUv);
  float sum = 1.;
  for (int i = 1; i <= uTaps; i++){
    float w = exp(-.5 * float(i * i) / (s * s));
    acc += w * (textureLod(uInput, vUv + uDir * float(i), 0.) + textureLod(uInput, vUv - uDir * float(i), 0.));
    sum += 2. * w;
  }
  o = acc / sum;
}`,HE=eu+I0+L0+`
uniform sampler2D uNear, uFar;
uniform float uStep;
uniform float uAngle[${es}], uFollow[${es}];
void main(){
  vec2 P = vUv * uView;
  vec4 nr = texture(uNear, vUv), fr = texture(uFar, vUv);
  vec4 an; vec2 l, w;
  anchorsAt(P, qAt(P), an, l, w);
  // (on the model's grid at the two powers of two round its scale, blended: as big on the screen at
  // any distance, moving with the model; each model its own)
  float n0 = floor(l.x), t = l.x - n0, k = MODEL_NOW * 1.37;
  vec2 q0 = an.xy * exp2(-n0), q1 = q0 * .5;
  float tilt = mix(n2(q0 * .004 + ${(cr*1.9+23.1).toFixed(1)} + n0 * 3.7 + k), n2(q1 * .004 + ${(cr*1.9+23.1).toFixed(1)} + (n0 + 1.) * 3.7 + k), t);
  float turn = mix(n2(q0 / (uStep * 50.) + ${(cr*3.1+77.7).toFixed(1)} + n0 * 5.3 + k), n2(q1 / (uStep * 50.) + ${(cr*3.1+77.7).toFixed(1)} + (n0 + 1.) * 5.3 + k), t);
  float a = tilt * .35;
  vec2 b = vec2(-sin(a), cos(a));
  vec3 c = nr.xyz + fr.xyz * ${TE.toFixed(1)} + vec3(b.x * b.x, b.y * b.y, b.x * b.y) * .08;
  vec2 lv = -vec2(c.x - c.y, 2. * c.z);
  vec2 h = lv / max(length(lv), 1e-9);
  int L = layerAt(P);
  vec2 tt = vec2(cos(2. * uAngle[L]), sin(2. * uAngle[L])), m = mix(tt, h, uFollow[L]);
  h = dot(m, m) > 1e-6 ? normalize(m) : tt;
  float r = turn * .42;
  o = vec4(h.x * cos(r) - h.y * sin(r), h.x * sin(r) + h.y * cos(r), 0., 1.);
}`,T0=eu+I0+L0+Es+`
// (the paper texture, P.paintedPaper: the strokes' colours with the bare paper taken out of them,
// the sheet under each point (shaders.js SHEET_AT, without the pencil, which stays in the colour);
// post.js lays them back on the sheet, so the paper's grain shows through them as through paint)
uniform bool uPaper;
vec3 paperless(vec2 p, vec3 c){
  if (!uPaper) return c;
  float l;
  return c / max(sheetAt(p * uPic * vec2(textureSize(uSrc, 0)), l), vec3(.02));
}
uniform sampler2D uFlow, uPrev, uPrevIds;
uniform float uKeep;
uniform float uW[${es}], uStepOf[${es}], uDens[${es}], uSteps[${es}];
uniform mat4 uBack;
uniform bool uBackOn;
float W;
// (the dabs looked at next: their layer)
int CL;
// (and their model, MODEL_NOW where they were looked for: its own dabs; and the walk's model the
// step before, so a piece of the walk does not run from one model's grid into another's)
float GM = 1., PMODEL = 1.;
// (the model a point is, from its id, as anchorsAt counts it)
float modelOf(float id){ return id < .5 ? 1. : floor(id + .5); }
vec2 dirAt(vec2 P){ vec4 f = textureLod(uFlow, P / uView, 0.); float a = .5 * atan(f.y, f.x); return vec2(cos(a), sin(a)); }
float fall(float s){ return 1. - smoothstep(.55, 1., s); }
// The dabs: the model's grid at power n (cells W 2^n px), a round dab in each, a little off its
// middle, .8 to 1.3 of a cell across (so they overlap their neighbours), with a number of its own
// (num); round it a faint rim (RIM) half a cell wide, which only counts where no dab covers, so what
// gaps they leave are filled by the nearest. How much the one that covers most round a (px of the
// grid) covers there, of the 2x2 cells nearest it: only uDens (its layer's) of them are strokes,
// each a little stronger or weaker, less toward the end of the walk (fall); of a grid that has a
// share w of them, those of the lowest numbers, so as it fades in or out its dabs come and go one
// by one. Each one's number first: where that alone cannot beat the strongest dab so far (best),
// not its shape. c: its middle.
// It is looked for along a piece of the walk, from a0 to a1 (as far along the walk as s0 and s1),
// not at one point: the nearest the piece comes to it, and where it first comes into its solid
// part, each as strong as the walk is there (fall).
float best;
float dabOf(vec2 a0, vec2 a1, float n, float s0, float s1, float w, out vec2 c, out float num){
  float D = uDens[CL], cs = W * exp2(n), top = 0., f0 = fall(s0);
  vec2 q0 = a0 / cs, e = a1 / cs - q0, base = floor(q0 + .5 * e - .5);
  float ee = dot(e, e);
  c = vec2(0.);
  num = 0.;
  for (int j = 0; j < 4; j++){
    vec2 id = base + vec2(float(j & 1), float(j >> 1)), sd = id + vec2(n * 37.1 + GM * 13.37, GM * 7.71 - n * 19.3);
    float nm = hash12(sd + ${(cr*5.1+3.7).toFixed(1)}), strength = fract(nm / max(D, .001) * 7.31) * .45 + .55;
    float most = clamp((D * w - nm) / (.06 * D + 1e-4) + .5, 0., 1.) * strength;
    if (most * f0 <= max(best, top)) continue;
    vec2 m = id + hash22(sd + ${(cr*13.7).toFixed(1)}) * .4 + .3;
    vec2 g = q0 - m;
    float rad = hash12(sd + ${(cr*2.3+41.9).toFixed(1)}) * .25 + .4;
    // (tc: where the piece comes nearest; ti: where it first comes within its solid part, tc where
    // it never does)
    float tc = ee > 0. ? clamp(-dot(g, e) / ee, 0., 1.) : 0.;
    float h = rad - .06, cc = dot(g, g) - h * h, b = dot(g, e), disc = b * b - ee * cc;
    float ti = cc <= 0. ? 0. : disc >= 0. && ee > 0. ? clamp((-b - sqrt(disc)) / ee, 0., tc) : tc;
    float dc = length(g + e * tc), di = length(g + e * ti);
    float v = most * max(fall(mix(s0, s1, ti)) * (1. - smoothstep(rad - .06, rad + .04, di)),
      fall(mix(s0, s1, tc)) * max(1. - smoothstep(rad - .06, rad + .04, dc), ${RE} * (1. - smoothstep(rad, rad + .5, dc))));
    if (v > top){ top = v; c = m * cs; num = nm; }
  }
  return top;
}
float bright(float num){ return (fract(num * 13.7) - .5) * .07 + 1.; }
// (and the strongest's brightness, its middle on the screen and on its model's grid, its layer and
// its number)
float br, bn;
vec2 bc, bg;
int bl;
// the dabs along the walk from where it was (a0, as far along it as s0) to p (a, s1) against it:
// at the two powers round its scale at p (shared by how near it is to each), its middle taken back
// to the screen as the scale there says
void consider(vec2 p, vec4 a0, vec4 a, vec2 l, float s0, float s1){
  if (fall(s0) <= best) return;
  GM = MODEL_NOW;
  float lr = l.x, n0 = floor(lr), t = lr - n0;
  for (int k = 0; k < 2; k++){
    float wk = k == 0 ? 1. - t : t;
    if (wk <= 0.) continue;
    vec2 c;
    float num, cv = dabOf(a0.xy, a.xy, n0 + float(k), s0, s1, wk, c, num);
    if (cv <= best) continue;
    vec2 m = p + (c - a.xy) * exp2(-lr);
    // (on the floor its grid is squashed on the screen: its point on the ground, seen)
    if (GM > ${ts.floor-.5} && GM < ${ts.floor+.5}){
      vec4 h = uVP * vec4(c.x / GPX, 0., c.y / GPX, 1.);
      if (h.w > 1e-4) m = (h.xy / h.w * .5 + .5) * uView;
    }
    best = cv; br = bright(num); bc = m; bl = CL; bn = num; bg = c;
  }
}
// (the walk: where it was on its model's grid)
vec4 pa;
float pw;
// the walk on from where it was (as far along it as s0) to x (as far along it as s1), in layer M
void walkTo(vec2 x, int M, float s0, float s1){
  W = uW[M];
  CL = M;
  vec4 a; vec2 l, w;
  anchorsAt(x, 0., a, l, w);
  // (into another model: its grid is another, the piece starts here)
  if (MODEL_NOW != PMODEL){
    pw = 0.;
    PMODEL = MODEL_NOW;
  }
  consider(x, pw > 0. ? pa : a, a, l, s0, s1);
  pa = a;
  pw = w.x;
}
void main(){
  vec2 at = vUv * uView;
  vec3 c0 = paperless(at, pic(at));
  vec2 id0 = idAt(at);
  int L = layerOf(id0.r);
  vec4 now = vec4(c0, 0.);
  if (uDens[L] > 0.){
    W = uW[L];
    float stride = uStepOf[L];
    vec4 a; vec2 l, w;
    anchorsAt(at, 0., a, l, w);
    float M0 = MODEL_NOW;
    vec2 d0 = dirAt(at);
    // (each pixel starts its walk a little early or late, so the strokes' ends are ragged: wavy over
    // half a stroke's width)
    float n0 = floor(l.x), t = l.x - n0, k = M0 * 2.11;
    vec2 q0 = a.xy * exp2(-n0);
    float off = mix(n2(q0 / (.5 * W + 2.) + 41.3 + n0 * 9.1 + k), n2(q0 * .5 / (.5 * W + 2.) + 41.3 + (n0 + 1.) * 9.1 + k), t) * .15;
    best = 0.;
    br = 1.;
    bc = at;
    bl = L;
    CL = L;
    consider(at, a, a, l, 0., 0.);
    for (int s = 0; s < 2; s++){
      vec2 p = at, prev = s == 0 ? d0 : -d0;
      // (where the walk was on its model's grid, and that model)
      pa = a;
      pw = w.x;
      PMODEL = M0;
      float N = uSteps[L];
      for (int i = 1; i <= ${ko}; i++){
        if (float(i) > N) break;
        float s0 = float(i - 1) / N + off, s1 = s0 + 1. / N;
        // (no dab further on can beat the strongest so far: fall only goes down)
        if (fall(s0) <= best) break;
        vec2 x = dirAt(p);
        if (dot(x, prev) < 0.) x = -x;   // (a direction has no front and back: the one that goes on)
        vec2 from = p;
        p += x * stride;
        prev = x;
        vec2 id = idAt(p);
        if (layerOf(id.r) == L){
          // (into another model of the same layer on this step: up to its edge, to a 16th of a step,
          // in the one it was in, then on in the other's grid from there, as at a layer's edge)
          if (modelOf(id.r) != PMODEL){
            float tin = 0., tout = 1.;
            for (int b = 0; b < 4; b++){
              float tb = .5 * (tin + tout);
              if (modelOf(idAt(mix(from, p, tb)).r) == PMODEL) tin = tb; else tout = tb;
            }
            vec2 bi = mix(from, p, tin), bo = mix(from, p, tout), lo;
            if (tin > 0.) walkTo(bi, L, s0, mix(s0, s1, tin));
            vec2 wo;
            anchorsAt(bo, 0., pa, lo, wo);
            pw = wo.x;
            PMODEL = MODEL_NOW;
            walkTo(p, L, mix(s0, s1, tout), s1);
            continue;
          }
          walkTo(p, L, s0, s1);
          continue;
        }
        // (it runs into another layer on this step: where, to a 16th of a step, and up to there in
        // the one it was in, so a stroke ends at its layer's edge, not at the last step before it)
        float tin = 0., tout = 1.;
        for (int b = 0; b < 4; b++){
          float tb = .5 * (tin + tout);
          if (layerAt(mix(from, p, tb)) == L) tin = tb; else tout = tb;
        }
        vec2 bi = mix(from, p, tin);
        // (in pieces as short as the steps of a full walk, STEPS: with longer steps a narrow layer, a
        // gap between two others, would be walked through in one, and its strokes come out as the
        // dabs' square cells)
        float pieces = max(1., ceil(tin * ${ko.toFixed(1)} / N - 1e-3));
        for (float j = 1.; j <= ${ko.toFixed(1)}; j++){
          if (j > pieces) break;
          vec2 bj = mix(from, bi, j / pieces);
          walkTo(bj, L, mix(s0, s1, tin * (j - 1.) / pieces), mix(s0, s1, tin * j / pieces));
        }
        // (the stroke ends where its layer does)
        break;
      }
    }
#ifdef ORDER
    // (the opening's reveal, post.js: where this point's stroke is, from its middle on its model's
    // grid, in m: on the tree how high up it, from the tree's middle (uPiv, less how far its sheet has
    // slid up it); on the floor how far out from the tree; and its layer and number)
    if (best > 0.){
      vec2 g = bg / GPX;
      float place = bl == 0 ? g.y - uTurnOf[${ts.tree}].y : length(g - uPiv[${ts.tree}].xz);
      o = vec4(place, float(bl), bn, 1.);
      return;
    }
#endif
    // the strongest dab's colour: the average round its middle (a fifth of its width), of what is in
    // its own layer (a dab's middle can lie across its layer's edge), or of all of it where none is,
    // so a stroke is one flat colour of what it covers, not of a pencil line or a speck that happens
    // to be under its middle
    float rr = uW[bl] * .2, n = 0.;
    vec3 dab = vec3(0.), whole = vec3(0.);
    for (int i = 0; i < 9; i++){
      float d = rr * sqrt(float(i) / 8.), an = float(i) * 2.39996323;
      vec2 p = bc + d * vec2(cos(an), sin(an));
      vec3 x = paperless(p, pic(p));
      whole += x;
      if (layerOf(idAt(p).r) != bl) continue;
      dab += x;
      n += 1.;
    }
    dab = n > 0. ? dab / n : whole / 9.;
    // (it covers as far as any dab reaches it, so a stroke is whole to its ragged ends; where none
    // does, the picture's own colour, only for settling from)
    float won = smoothstep(.01, .04, best);
    now = vec4(best > 0. ? dab * br : c0, won);
  }
#ifdef ORDER
  // (no stroke here)
  o = vec4(-1.);
  return;
#endif
  // (what they were: where this point was then, moving with the scene; none if it was out of view,
  // and none if another model was there then: its strokes would stay behind as ghosts of it)
  vec2 was = vUv;
  float keep = uKeep;
  if (uBackOn && keep > 0.){
    vec4 c = uBack * seen(at, qAt(at));
    was = c.xy / max(c.w, 1e-6) * .5 + .5;
    if (c.w <= 1e-6 || any(lessThan(was, vec2(0.))) || any(greaterThan(was, vec2(1.)))) keep = 0.;
    else if (abs(textureLod(uPrevIds, was, 0.).r - id0.r) >= .5) keep = 0.;
  }
  o = keep > 0. ? mix(now, textureLod(uPrev, was, 0.), keep) : now;
}`,lr=new wt(-1,1,1,-1,0,1),Ma=(i,e)=>{let t=new we(new mt(2,2),new Ye({glslVersion:$e,vertexShader:ft,fragmentShader:i,uniforms:e,depthTest:!1,depthWrite:!1}));return t.frustumCulled=!1,t},A0=at.degToRad,R0=()=>({vp:new Ge,pos:new C,tan:1}),Ho=class{constructor(e,t={}){this.renderer=e;let n={type:ht,depthBuffer:!1,generateMipmaps:!1,minFilter:et,magFilter:et},s=(u=n)=>new Oe(1,1,u),r=()=>s({type:ht,format:qt,depthBuffer:!0,generateMipmaps:!1,minFilter:je,magFilter:je});this.idsPair=[r(),r()],this.ids=this.idsPair[0],this.tensor=s(),this.depth=s({type:ht,format:Pn,depthBuffer:!1,generateMipmaps:!1,minFilter:je,magFilter:je}),this.near=[s(),s()],this.far=[s(),s()],this.flow=s(),this.out=[s(),s()],this.texture=this.out[0].texture;let a={value:new ee(1,1)},o={value:new ee(1,1)},l={value:null};this.common={uView:a,uPic:o,uSrc:l,uIds:{value:this.ids.texture},uDepth:{value:this.depth.texture}};let c=()=>({value:new Float32Array(es)});this.fixed={uRay:{value:new ee(1,1)},uCamRot:{value:new We},uCamPos:{value:new C},uVP:{value:new Ge},uPiv:{value:Array.from({length:16},()=>new Ke)},uTurnOf:{value:Array.from({length:16},()=>new ee)},uPxAngle:{value:.001},uFloorFit:{value:FE}},this.turns=new Map,this.passes={tensor:Ma(UE,{...this.common}),depth:Ma(BE,{...this.common}),blur:Ma(kE,{uInput:{value:null},uDir:{value:new ee},uTaps:{value:5}}),flow:Ma(HE,{...this.common,...this.fixed,uNear:{value:this.near[1].texture},uFar:{value:this.far[1].texture},uStep:{value:1},uAngle:c(),uFollow:c()}),strokes:Ma(T0,{...this.common,...this.fixed,uFlow:{value:this.flow.texture},uW:c(),uStepOf:c(),uDens:c(),uSteps:c(),uPrev:{value:null},uKeep:{value:0},uPrevIds:{value:null},uBack:{value:new Ge},uBackOn:{value:!1},...t,uPaper:{value:!1}})},this.passes.order=Ma(`#define ORDER
${T0}`,this.passes.strokes.material.uniforms),this.ordered=s({type:ht,depthBuffer:!1,generateMipmaps:!1,minFilter:je,magFilter:je}),this.layers=null,this.tracked=null,this.drawn="",this.at=-1/0,this.off=0,this.seen=R0(),this.was=null}get settling(){return this.off>IE}static on(e){return e.paintedAmount>0&&Ia.some(t=>e[Sf(t,"paintedAmount")]>0)}materials(){return Object.values(this.passes).map(e=>e.material)}blur(e,t,n,s){let r=this.renderer,a=this.passes.blur.material.uniforms;a.uTaps.value=s,a.uInput.value=e.texture,a.uDir.value.set(1/n.width,0),r.setRenderTarget(t),r.render(this.passes.blur,lr),a.uInput.value=t.texture,a.uDir.value.set(0,1/n.height),r.setRenderTarget(n),r.render(this.passes.blur,lr)}place(e,t){let n=this.fixed,s=this.seen;n.uCamRot.value.setFromMatrix4(t.matrixWorld),n.uCamPos.value.copy(s.pos),n.uVP.value.copy(s.vp),n.uPxAngle.value=2*s.tan/this.common.uView.value.y;let r=this.tracked;if(!r)return;let a=this._box??=new zt,o=this._e??=new C,l=e.paintedTurn*DE;for(let{mesh:c,proxy:u}of r.tracked){let d=u.material.uniforms.uId.value;if(d<Sa.tree||!c.geometry)continue;let h=c.geometry;h.boundingBox||h.computeBoundingBox(),a.copy(h.boundingBox).applyMatrix4(c.matrixWorld);let p=.5*Math.max(a.max.x-a.min.x,a.max.z-a.min.z),g=n.uPiv.value[d].set((a.min.x+a.max.x)/2,a.min.y+.45*(a.max.y-a.min.y),(a.min.z+a.max.z)/2,p);o.copy(s.pos).sub(g);let v=Math.atan2(o.z,o.x),f=Math.atan2(o.y,Math.hypot(o.x,o.z)),m=this.turns.get(d);!m||b0?this.turns.set(d,m={phi:v,round:v}):(m.round+=v-m.phi-2*Math.PI*Math.round((v-m.phi)/(2*Math.PI)),m.phi=v),n.uTurnOf.value[d].set(-l*p*m.round,l*p*f)}}update(e,t,n,s,r,a,o,l=performance.now()){e.paintedCoarse&&(r*=AE);let c=Math.max(1,Math.round(s.x/r)),u=Math.max(1,Math.round(s.y/r)),d=Math.min(c,u)/PE,h=z=>[...Ia.map(G=>e[Sf(G,z)]),EE[z]],p=h("paintedWidth"),g=p.map(z=>Math.max(z*d,2)),v=h("paintedLength"),m=v.map(z=>Math.max(.5,z*d*.8)/2).map(z=>z/ko),M=h("paintedAmount"),b=h("paintedAngle"),y=h("paintedFollow"),_=[c,u,...g,...m,...M,...b,...y,e.paintedAmount,!!e.paintedPaper,e.paintedTurn].join(),w=o||_!==this.drawn;if(!w&&!this.settling)return;this.drawn=_;let A=this.renderer,x=this.common,T=!1;for(let[z,G]of[...this.idsPair.map(X=>[X,1]),[this.depth,1],[this.out[0],1],[this.out[1],1],[this.tensor,2],[this.near[0],2],[this.near[1],2],[this.flow,2],[this.far[0],4],[this.far[1],4]]){let X=Math.max(1,Math.round(c/G)),Z=Math.max(1,Math.round(u/G));(z.width!==X||z.height!==Z)&&(z.setSize(X,Z),T=!0)}let P=Math.max(l-this.at,0);this.at=l,x.uView.value.set(c,u),x.uPic.value.set(n.x*r,n.y*r),x.uSrc.value=t;let R=this.seen;R.vp.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),R.pos.setFromMatrixPosition(a.matrixWorld),R.tan=Math.tan(A0(a.fov)/2);let D=e.paintedSettle>0&&!T&&!b0?Math.exp(-P/e.paintedSettle):0;this.off=w?D:this.off*D;let N=this.passes.strokes.material.uniforms;this.fixed.uRay.value.set(R.tan*a.aspect,R.tan),N.uBackOn.value=!!this.was,N.uBack.value.multiplyMatrices((this.was??R).vp,a.matrixWorld),this.was??=R0(),this.was.vp.copy(R.vp),this.was.pos.copy(R.pos),this.was.tan=R.tan;let L=this.passes.flow.material.uniforms;for(let z=0;z<es;z++)L.uAngle.value[z]=A0(b[z]),L.uFollow.value[z]=Math.min(Math.max(y[z],0),1),N.uW.value[z]=g[z],N.uStepOf.value[z]=m[z],N.uSteps.value[z]=ko,N.uDens.value[z]=CE(Math.min(Math.max(e.paintedAmount*M[z],0),1),v[z],p[z]);L.uStep.value=(m[0]+m[1]+2*m[P0])/4,N.uPaper.value=!!e.paintedPaper&&!!N.uSheetPaper;let O=this.ids;w&&(this.ids=this.idsPair[this.ids===this.idsPair[0]?1:0],this.common.uIds.value=this.ids.texture,this.tracked=this.layers?.(this.ids,a)??this.tracked,A.setRenderTarget(this.depth),A.render(this.passes.depth,lr),A.setRenderTarget(this.tensor),A.render(this.passes.tensor,lr),this.blur(this.tensor,this.near[0],this.near[1],5),this.blur(this.near[1],this.far[0],this.far[1],11)),this.place(e,a),w&&(A.setRenderTarget(this.flow),A.render(this.passes.flow,lr));let[F,U]=this.out;N.uPrev.value=F.texture,N.uKeep.value=D,N.uPrevIds.value=O.texture,A.setRenderTarget(U),A.render(this.passes.strokes,lr),this.out=[U,F],this.texture=U.texture}order(){let e=this.renderer,t=this.ordered,{x:n,y:s}=this.common.uView.value;return(t.width!==n||t.height!==s)&&t.setSize(n,s),e.setRenderTarget(t),e.render(this.passes.order,lr),t.texture}};var D0=new Set(C0),zE=new wt(-1,1,1,-1,0,1),wa={spread:1.3,pop:.14,fill:.45,lag:.15,end:1.65},ns=i=>({value:i}),Mf={uLaid:ns(0),uTreeBase:ns(0),uTreeFrom:ns(0),uTreeTall:ns(1),uCenter:ns(new ee),uFloorTo:ns(1),uFoot:ns(new ee(.5,.2)),uAspect:ns(1),uViewToScene:ns(new Ge)},VE=`
precision highp float;
uniform sampler2D uSrc;
uniform vec2 uBuffer, uPicture;
uniform sampler2D uStrokes;
uniform sampler2D uBaubles;   // the baubles on the tree (baubles.js): premultiplied, the picture's size
uniform bool uHasBaubles;
uniform float uPainted, uPaintedEdges;
uniform bool uStrokesPaper;   // the strokes laid back on the paper (strokes.js paperless)
uniform bool uLaying;         // the opening's reveal (LAYING; where: layingAt)
uniform float uLaid, uTreeBase, uTreeFrom, uTreeTall, uFloorTo, uAspect;
uniform vec2 uFoot, uCenter;
uniform mat4 uViewToScene;
uniform sampler2D uDepth;     // the picture's depth (scene/stage.js overlaid)
uniform sampler2D uOrder;     // each point's stroke (strokes.js order), if there are strokes
uniform bool uHasOrder;
uniform vec3 uInk;            // the pencil's INK: the sheet here leaves the pencil out (uPencilAbs)
`+Es+`
out vec4 o;
const float SPREAD = ${wa.spread.toFixed(2)}, POP = ${wa.pop.toFixed(2)}, FILL = ${wa.fill.toFixed(2)}, LAG = ${wa.lag.toFixed(2)};
// (when a point's turn comes: by how far it is from the tree's foot, 0..1, and a number to shuffle by)
float startOf(float far, float num){ return SPREAD * (.75 * clamp(far, 0., 1.) + .25 * num); }
float onFloor(float out_){ return out_ / uFloorTo; }
// how far the point of the picture at canvas px at is from the tree's foot (0..1): on the tree how
// high up it, on the floor how far out from it, from the picture's depth; where the picture shows
// nothing (the bare sheet), how far from the foot on the view
float farAt(vec2 at){
  vec2 v = at / uBuffer;
  float z = texture(uDepth, at * uPicture).r;
  if (z >= .99999) return length((v - uFoot) * vec2(uAspect, 1.)) / .9;
  vec4 h = uViewToScene * vec4(v * 2. - 1., z * 2. - 1., 1.);
  vec3 p = h.xyz / h.w;
  return p.y > .1 ? (p.y - uTreeBase) / uTreeTall : onFloor(length(p.xz - uCenter));
}
// (its front a little ragged: a value noise some 30 px across)
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float ragged(vec2 at){
  vec2 q = at / 30., i = floor(q), f = fract(q);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y) - .5;
}
// how much of the finished painting is in at canvas px at, by now
float filled(vec2 at){
  float s = startOf(farAt(at) + ragged(at) * .08, 0.);
  return smoothstep(s, s + FILL, uLaid);
}
// how far the stroke at texel i of their order is set down (none where no stroke is): on the tree
// how high up it is (strokes.js counts from the tree's middle), on the floor how far out; LAG after
// the painting there
float downAt(ivec2 i){
  vec4 r = texelFetch(uOrder, clamp(i, ivec2(0), textureSize(uOrder, 0) - 1), 0);
  if (r.a < 0.) return 0.;
  float start = startOf(r.g < .5 ? (r.r - uTreeFrom) / uTreeTall : onFloor(r.r), r.b) + LAG;
  return smoothstep(start, start + POP, uLaid);
}
float down(vec2 at){
  // (each of the four texels round it, then shared out: so a stroke's edge against one not yet
  // down stays smooth)
  vec2 q = at / uBuffer * vec2(textureSize(uOrder, 0)) - .5, f = fract(q);
  ivec2 i = ivec2(floor(q));
  return mix(mix(downAt(i), downAt(i + ivec2(1, 0)), f.x), mix(downAt(i + ivec2(0, 1)), downAt(i + ivec2(1, 1)), f.x), f.y);
}
void main(){
  vec2 at = gl_FragCoord.xy;
  vec3 pic = texture(uSrc, at * uPicture).rgb, c = pic;
  // the painted strokes (strokes.js): its stroke's colour where one covers it (a), as far as the two
  // are alike (uPaintedEdges, giving way as the amount goes to 1: at 1 they paint over the outlines and
  // the pencil line too)
  vec4 stroke = vec4(0.);
  float w = 0.;
  if (uPainted > 0.){
    stroke = texture(uStrokes, at / uBuffer);
    // (the paper texture: on the sheet under this pixel, where the picture has it)
    if (uStrokesPaper){
      float l;
      stroke.rgb *= sheetAt(at * uPicture * vec2(textureSize(uSrc, 0)), l);
    }
    vec3 apart = stroke.rgb - pic;
    float edges = uPaintedEdges * (1. - min(uPainted, 1.));
    w = clamp(stroke.a * exp(-dot(apart, apart) * edges), 0., 1.);
    c = mix(pic, stroke.rgb, w);
  }
  // the opening's reveal (LAYING): the bare sheet with the pencil on it (as shaders.js sheetAt has
  // it), the finished painting coming in on it, and the flat strokes set down over it as they come,
  // at all they cover until the painting under them is in, then as far as they do in the end
  if (uLaying){
    float l;
    vec2 px = at * uPicture * vec2(textureSize(uSrc, 0));
    vec3 bare = sheetAt(px, l);
    float tooth = clamp(.6 + (l - uBaseStats.x) / uBaseStats.y * .25, .2, 1.);
    bare *= exp(-uInk * texture(uPencil, px / vec2(textureSize(uPencil, 0))).rgb * tooth);
    float f = filled(at), d = uHasOrder ? down(at) : 0.;
    c = mix(mix(bare, pic, f), stroke.rgb, d * mix(stroke.a, w, f));
  }
  // the baubles on the tree, over the painted strokes, which so never take their colours from them
  if (uHasBaubles){
    vec4 b = texture(uBaubles, at * uPicture);
    c = c * (1. - b.a) + b.rgb;
  }
  o = vec4(c, 1.);
}`,tu=class{constructor(e,t,n){this.renderer=e,this.buffer=new ee;let s=r=>({value:r});this.uniforms={uSrc:s(null),uPicture:t.uPicture,uBuffer:s(new ee(1,1)),uBaubles:s(null),uHasBaubles:s(!1),uStrokes:s(null),uPainted:s(0),uPaintedEdges:s(10),...n,uPencilAbs:s(new C(0,0,0)),uStrokesPaper:s(!1),uLaying:s(!1),uOrder:s(null),uHasOrder:s(!1),uDepth:t.uDepth,uInk:s(new C($i,$i,$i)),...Mf},this.order=null,this.strokes=new Ho(e,{...n,uPencilAbs:this.uniforms.uPencilAbs}),this.quad=new we(new mt(2,2),new Ye({glslVersion:$e,vertexShader:ft,fragmentShader:VE,uniforms:this.uniforms,depthTest:!1,depthWrite:!1})),this.quad.frustumCulled=!1,this.painted=!1}materials(){return[this.quad.material,...this.strokes.materials()]}draw(e,t,n,{camera:s,fresh:r=!0,baubles:a=null,now:o=performance.now(),bare:l=!1,laying:c=null}={}){let u=this.renderer,d=u.getDrawingBufferSize(this.buffer),h=this.uniforms,p=this.painted=!l&&Ho.on(e);p&&this.strokes.update(e,n.texture,h.uPicture.value,d,t,s,r,o),c===null?this.order=null:p&&!this.order&&(this.order=this.strokes.order()),h.uLaying.value=c!==null,h.uLaid.value=c??0,h.uOrder.value=this.order,h.uHasOrder.value=!!this.order,h.uStrokes.value=p?this.strokes.texture:null,h.uPainted.value=p?e.paintedAmount:0,h.uPaintedEdges.value=10*e.paintedEdges,h.uStrokesPaper.value=p&&!!e.paintedPaper,h.uSrc.value=n.texture,h.uBuffer.value.copy(d),h.uHasBaubles.value=!!a,h.uBaubles.value=a,u.setRenderTarget(null),u.render(this.quad,zE)}get settling(){return this.painted&&this.strokes.settling}};var B0=new Set(["snowfallAmount","snowfallSize","snowfallSizeVary","snowfallSpeed","snowfallFlutter","snowfallWind","snowfallWindDir","snowfallGust","snowfallFar","snowfallColor","snowfallOpacity","snowfallRagged","snowfallReach"]),nu={low:.4,high:2.4,turn:25},F0=16,GE=2,N0=15e4,U0=1.5,WE=3,wf=.25,qE=.75,O0=new URLSearchParams(location.search).has("bake"),XE=`
precision highp float;
uniform mat4 viewMatrix, projectionMatrix;
uniform vec3 uCamera, uDrift;
uniform vec2 uBuffer;
uniform float uTime, uReach, uTop, uSize, uSizeVary, uFlutter, uNear, uMinPx, uBegun, uCount;
in vec3 position;
in vec4 seed;
out vec2 vUv;
out vec3 vFlake;
out float vAlpha, vFar;
void main(){
  float r = seed.w, r2 = fract(seed.w * 7.31 + seed.y * 3.17);
  vec3 box = vec3(2. * uReach, uTop, 2. * uReach);
  float ph = r * 6.2831853, t = uTime;
  vec2 sway = vec2(sin(t * .7 + ph) + .35 * sin(t * 1.6 + ph * 1.7), cos(t * .6 + ph) + .35 * cos(t * 1.3 + ph * 1.3))
    * uFlutter * (.4 + .6 * r2);
  vec3 p = seed.xyz * box + vec3(uDrift.x * (.85 + .3 * r2) + sway.x, -uDrift.y * (.8 + .4 * r), uDrift.z * (.85 + .3 * r2) + sway.y);
  vec3 corner = vec3(uCamera.x - uReach, 0., uCamera.z - uReach);
  p = mod(p - corner, box) + corner;
  float a = 1. - smoothstep(.7 * uReach, uReach, length(p.xz - uCamera.xz));
  a *= clamp((uBegun - float(gl_InstanceID) / uCount) / ${wf.toFixed(3)}, 0., 1.);
  a *= (1. - smoothstep(uTop - 2., uTop, p.y)) * smoothstep(0., .05, p.y);
  vec4 view = viewMatrix * vec4(p, 1.);
  float z = -view.z;
  a *= smoothstep(.5 * uNear, uNear + 1e-3, z);
  // (how far back it is: from near the eye to most of the way to where the snow ends)
  vFar = smoothstep(uNear, .8 * uReach, z);
  float px = uSize * .01 * mix(1., .35 + 1.3 * r2, uSizeVary) * projectionMatrix[1][1] * .5 * uBuffer.y / max(z, 1e-3);
  a *= min(1., px * px / (uMinPx * uMinPx));
  px = max(px, uMinPx);
  float quad = px + 2.;
  vec4 clip = projectionMatrix * view;
  clip.xy += position.xy * quad / uBuffer * clip.w;
  gl_Position = a > .002 && z > 0. ? clip : vec4(2., 2., 2., 1.);
  vUv = position.xy * quad / px;
  vFlake = vec3(r, r2, px);
  vAlpha = a;
}`,YE=`
precision highp float;
precision highp sampler2D;
uniform float uOpacity, uRagged, uFar;
uniform vec3 uColor, uFarColor;
uniform sampler2D uDepth;
uniform vec2 uPicture, uNearFar;
in vec2 vUv;
in vec3 vFlake;
in float vAlpha, vFar;
out vec4 o;
float viewDepth(float z){ return uNearFar.x * uNearFar.y / (uNearFar.y - z * (uNearFar.y - uNearFar.x)); }
void main(){
  float rag = uRagged * smoothstep(3., 10., vFlake.z);
  float turn = vFlake.x * 6.2831853;
  vec2 q = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * vUv;
  q.x *= 1. + .4 * vFlake.y * rag;
  float r = length(q), a = atan(q.y, q.x), ph = vFlake.y * 43.;
  float wobble = .5 * sin(3. * a + ph) + .3 * sin(5. * a + ph * 1.7) + .2 * sin(11. * a + ph * 2.9);
  float edge = 1. - .2 * rag * (1. + wobble);
  float aa = max(fwidth(r), 1e-4);
  float alpha = 1. - smoothstep(edge - aa, edge + aa, r);
  alpha *= 1. - .3 * rag * (.5 + .5 * sin(q.x * 3.1 + ph) * sin(q.y * 2.7 - ph));
  alpha *= vAlpha * uOpacity;
  // (hidden behind what the picture shows in front of it: its kept depth, as distance along the view)
  if (viewDepth(gl_FragCoord.z) > viewDepth(textureLod(uDepth, gl_FragCoord.xy * uPicture, 0.).r) + .02) discard;
  if (alpha < .003) discard;
  // (further back, darker: toward a shade of the paper, by uFar)
  o = vec4(mix(uColor, uFarColor, uFar * vFar), alpha);
}`;function $E(i){return()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var iu=class{constructor(e,t){this.renderer=e,this.drift=new C,this.time=0,this.last=null,this.begun=0,this.was=!1;let n=s=>({value:s});this.uniforms={uCamera:n(new C),uDrift:n(this.drift),uBuffer:n(new ee(1,1)),uTime:n(0),uReach:n(25),uTop:n(F0),uSize:n(4),uSizeVary:n(.5),uFlutter:n(.3),uNear:n(1),uMinPx:n(U0),uBegun:n(1+wf),uCount:n(1),uOpacity:n(1),uRagged:n(.5),uColor:n(new C(1,1,1)),uFar:n(0),uFarColor:n(new C),uDepth:t.uDepth,uPicture:t.uPicture,uNearFar:t.uNearFar},this.geometry=new Kn,this.geometry.setAttribute("position",new ot(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),this.geometry.setIndex([0,1,2,0,2,3]),this.geometry.instanceCount=0,this.capacity=0,this.flakes=new we(this.geometry,new Ye({glslVersion:$e,vertexShader:XE,fragmentShader:YE,uniforms:this.uniforms,transparent:!0,depthTest:!1,depthWrite:!1,blending:Rn,blendEquation:Vt,blendSrc:Xs,blendDst:Pi,blendSrcAlpha:Bn,blendDstAlpha:Gt})),this.flakes.frustumCulled=!1}materials(){return[this.flakes.material]}falling(e){return e.snowfallAmount>0&&e.snowfallOpacity>0}draw(e,t,n,s,r){let a=O0||this.last===null?0:Math.min((n-this.last)/1e3,.1);this.last=n,this.time+=a;let o=e.snowfallGust>0?up(n/1e3):.3,l=e.snowfallGust,c=e.snowfallWind*(1+l*(nu.low-1+(nu.high-nu.low)*o)),u=at.degToRad(e.snowfallWindDir+l*nu.turn*Math.sin(n/1e3*.37)*(.5+o));this.drift.x+=Math.cos(u)*c*a,this.drift.z+=Math.sin(u)*c*a,this.drift.y+=e.snowfallSpeed*a,(this.time>1e4||Math.max(Math.abs(this.drift.x),this.drift.y,Math.abs(this.drift.z))>1e4)&&(this.time=0,this.drift.set(0,0,0));let d=this.falling(e);d&&!this.was&&(this.begun=0),this.was=d,this.begun=O0?1:Math.min(this.begun+a/WE,1);let h=e.snowfallReach,p=d?this.flakeCount(Math.round(e.snowfallAmount**2*GE*(2*h)**2*F0)):0;if(p<=0)return;let g=this.uniforms;g.uCount.value=p,g.uBegun.value=(1-(1-this.begun)**2)*(1+wf),this.colour!==e.snowfallColor&&(this.colour=e.snowfallColor,g.uColor.value.set(...[1,3,5].map(v=>parseInt(e.snowfallColor.slice(v,v+2),16)/255))),g.uCamera.value.copy(t.position),g.uBuffer.value.copy(s),g.uTime.value=this.time,g.uReach.value=h,g.uSize.value=e.snowfallSize,g.uSizeVary.value=e.snowfallSizeVary,g.uFlutter.value=e.snowfallFlutter,g.uNear.value=e.snowfallNear,g.uMinPx.value=U0*r,g.uOpacity.value=e.snowfallOpacity,g.uRagged.value=e.snowfallRagged,g.uFar.value=e.snowfallFar,this.paper!==e.paperColor&&(this.paper=e.paperColor,g.uFarColor.value.set(...[1,3,5].map(v=>parseInt(e.paperColor.slice(v,v+2),16)/255*qE))),this.renderer.render(this.flakes,t)}flakeCount(e){if(e=Math.min(e,N0),e<=0)return 0;if(e>this.capacity){this.capacity=Math.min(N0,Math.ceil(e*1.25/1024)*1024);let t=new Float32Array(this.capacity*4),n=$E(7);for(let s=0;s<t.length;s++)t[s]=n();this.geometry.dispose(),this.geometry.setAttribute("seed",new Yt(t,4))}return this.geometry.instanceCount=e}};var j0=new Set(["baubleOn","baubleSize","baublePigment","baubleHighlight","baubleShake","baubleSwing","baubleSettle","baubleString","baubleColor1","baubleColor2","baubleColor3","baubleColor4","baubleGlow"]),bf=700,k0=40,H0=.18,jE=.16,Ef=[.1,.7],ZE=1.6,KE=11,JE=3,z0=-.25,QE=.4,V0=8,e1=1,G0=9.81,t1=1/240,W0=2.5,q0=3,su=-.2,n1=.002,is={swing:.45,hard:4.5,back:.03,ease:.05,calm:2,jump:.6,spread:1,stagger:.3},X0=["baubleColor1","baubleColor2","baubleColor3","baubleColor4"],i1=i=>[1,3,5].map(e=>-Math.log(Math.max(parseInt(i.slice(e,e+2),16)/255,.01))),s1=`
precision highp float;
uniform mat4 viewMatrix, projectionMatrix;
uniform vec2 uBuf;
uniform float uPxPerM, uSize, uPigment, uGlow;
in vec3 position;
in vec3 aCentre, aInk;
in vec4 aSeed;
in vec3 aShow;
in vec3 aInk2, aKind;
flat out vec3 vInk2;
flat out vec3 vKind;
out vec2 vAt;
out float vDepth;
flat out vec3 vInk;
flat out vec4 vSeed;
flat out float vPx;
flat out float vFade;
const float BACK = 1.70158;
void main(){
  gl_Position = vec4(2., 2., 2., 1.);
  float t = aShow.x, g = aShow.z;
  if (t <= 0. || aShow.y <= 0. || g >= 1.) return;
  float u = t - 1.;
  float size = (1. + (BACK + 1.) * u * u * u + BACK * u * u) * (1. - ((BACK + 1.) * g * g * g - BACK * g * g));
  float r = uSize * .5 * (.85 + .3 * aSeed.x) * aKind.y;
  vec4 v = viewMatrix * vec4(aCentre, 1.);
  float depth = -v.z;
  if (depth < .1) return;
  vec4 c = projectionMatrix * v;
  vec2 s = (c.xy / c.w * .5 + .5) * uBuf;
  float px = r * uPxPerM / depth * size;
  if (px < .5) return;
  if (any(lessThan(s, vec2(-2. * px))) || any(greaterThan(s, uBuf + 2. * px))) return;
  // (room round the circle for its ragged edge, and for its halo when it glows)
  float reach = 1.35 + 7. * max(uGlow, aKind.z);
  vAt = position.xy * reach;
  vDepth = depth;
  vInk = aInk * uPigment * (.9 + .2 * aSeed.y);
  vInk2 = aInk2 * uPigment * (.9 + .2 * aSeed.y);
  vKind = aKind;
  vSeed = aSeed;
  vPx = px;
  vFade = aShow.y;
  gl_Position = vec4((s + position.xy * px * reach) / uBuf * 2. - 1., 0., 1.);
}`,r1=`
precision highp float;
in vec2 vAt;
in float vDepth;
flat in vec3 vInk;
flat in vec4 vSeed;
flat in float vPx;
flat in float vFade;
out vec4 o;
`+Es+Js+`
uniform sampler2D uMask;
uniform bool uCover;
flat in vec3 vInk2;
flat in vec3 vKind;
uniform float uTime;
float sdBox(vec2 p, vec2 b){vec2 d=abs(p)-b;return length(max(d,0.))+min(max(d.x,d.y),0.);}
float sdSeg(vec2 p, vec2 a, vec2 b, float r){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-r;}
float sdEll(vec2 p, vec2 r){return (length(p/r)-1.)*min(r.x,r.y);}
float sdStar5(vec2 p,float r,float rf){
  const vec2 k1 = vec2(0.809016994375, -0.587785252292);
  const vec2 k2 = vec2(-k1.x,k1.y);
  p.x = abs(p.x);
  p -= 2.0*max(dot(k1,p),0.0)*k1;
  p -= 2.0*max(dot(k2,p),0.0)*k2;
  p.x = abs(p.x);
  p.y -= r;
  vec2 ba = rf*vec2(-k1.y,k1.x) - vec2(0,1);
  float h = clamp( dot(p,ba)/dot(ba,ba), 0.0, r );
  return length(p-ba*h) * sign(p.y*ba.x-p.x*ba.y);
}
float sdTrap(vec2 p, float r1, float r2, float he){
  vec2 k1 = vec2(r2,he);
  vec2 k2 = vec2(r2-r1,2.0*he);
  p.x = abs(p.x);
  vec2 ca = vec2(p.x-min(p.x,(p.y<0.0)?r1:r2), abs(p.y)-he);
  vec2 cb = p - k1 + k2*clamp( dot(k1-p,k2)/dot(k2,k2), 0.0, 1.0 );
  float s = (cb.x<0.0 && ca.y<0.0) ? -1.0 : 1.0;
  return s*sqrt( min(dot(ca,ca),dot(cb,cb)) );
}
// (the ornament's outline: <0 inside, in units of its radius; m = where its second colour goes; v = its variant)
vec2 rot(vec2 p, float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c)*p;}
float shape(vec2 p, int k, int v, out float m){
  m = 0.;
  if (k == 0){
    float d = length(p) - .9;
    float cap = sdBox(p - vec2(0., .93), vec2(.2, .1)) - .03;
    if (v == 1) m = abs(p.y + .05) < .2 ? 1. : 0.;
    if (v == 2) m = length(fract(p * 2.6 + .5) - .5) < .2 ? 1. : 0.;
    if (v == 3) m = abs(p.y - .25 * sin(p.x * 9.)) < .14 ? 1. : 0.;
    if (v == 4) m = step(.5, fract(p.x * 1.8 + .25));
    if (cap < 0.) m = 2.;
    return min(d, cap);
  }
  if (k == 1){
    float d = v == 1 ? sdEll(p - vec2(0., -.05), vec2(.62, .9)) : v == 2 ? min(length(p - vec2(0., -.25)) - .62, sdTrap(p - vec2(0., .3), .5, .08, .42)) : length(p) - .9;
    float cap = sdBox(p - vec2(0., v == 2 ? .82 : .93), vec2(.16, .1)) - .03;
    m = cap < 0. ? 2. : 0.;
    return min(d, cap);
  }
  if (k == 2){
    float d = min(sdTrap(p - vec2(0., -.2), .82, .42, .5), length(p - vec2(0., .3)) - .45);
    d = min(d, sdBox(p - vec2(0., -.72), vec2(.88, .08)) - .05);
    d = min(d, length(p - vec2(0., .85)) - .13);
    if (v == 1) m = abs(p.y + .42) < .1 ? 2. : 0.;
    float cl = length(p - vec2(0., -.9)) - .16;
    if (cl < 0.) m = 2.;
    if (v == 2){ float bw = min(length(p - vec2(-.26, .9)) - .2, length(p - vec2(.26, .9)) - .2); if (bw < 0.) m = 1.; d = min(d, bw); }
    return min(d, cl);
  }
  if (k == 3){
    if (v == 1) p.x = -p.x;
    vec2 q = p - vec2(0., .5);
    float ring = abs(length(q) - .3) - .16;
    if (q.y < 0.) ring = 9.;
    float d = min(ring, sdSeg(p, vec2(.3, .5), vec2(.3, -.95), .16));
    d = min(d, sdSeg(p, vec2(-.3, .5), vec2(-.3, .32), .16));
    m = step(.5, fract((p.x + p.y) * (v == 2 ? 4. : 2.4)));
    return d;
  }
  if (k == 4){
    // gingerbread: 0 arms out, 1 waving, 2 hands on hips, 3 running, 4 girl in a skirt
    float d = length(p - vec2(0., .58)) - .32;
    d = min(d, sdBox(p - vec2(0., -.12), vec2(.22, .36)) - .14);
    vec2 la = vec2(-.68, .14), ra = vec2(.68, .14), ll = vec2(-.42, -.92), rl = vec2(.42, -.92);
    if (v == 1){ la = vec2(-.62, .62); ra = vec2(.68, .02); }
    if (v == 3){ la = vec2(-.6, .45); ra = vec2(.6, -.2); ll = vec2(-.62, -.72); rl = vec2(.25, -.98); }
    if (v == 2){
      d = min(d, sdSeg(p, vec2(-.2, .14), vec2(-.5, -.08), .14)); d = min(d, sdSeg(p, vec2(-.5, -.08), vec2(-.28, -.3), .13));
      d = min(d, sdSeg(p, vec2(.2, .14), vec2(.5, -.08), .14)); d = min(d, sdSeg(p, vec2(.5, -.08), vec2(.28, -.3), .13));
    } else {
      d = min(d, sdSeg(p, vec2(-.18, .14), la, .16));
      d = min(d, sdSeg(p, vec2(.18, .14), ra, .16));
    }
    if (v == 4) d = min(d, sdTrap(p - vec2(0., -.5), .62, .25, .28));
    d = min(d, sdSeg(p, vec2(-.14, -.45), ll, .16));
    d = min(d, sdSeg(p, vec2(.14, -.45), rl, .16));
    float ic = min(min(length(p - vec2(-.12, .62)), length(p - vec2(.12, .62))) - .06,
      min(length(p - vec2(0., .02)), length(p - vec2(0., -.26))) - .07);
    ic = min(ic, abs(length(p - vec2(0., .58)) - .2) - .025 + (p.y > .5 ? 9. : 0.));
    if (v == 4) ic = min(ic, abs(p.y + .62) - .04 + (abs(p.x) > .6 ? 9. : 0.));
    if (v == 1 || v == 3) ic = min(ic, sdBox(p - vec2(0., -.12), vec2(.25, .04)));
    m = ic < 0. ? 1. : 0.;
    return d;
  }
  if (k == 5){
    // gift: 0 square, 1 tall, 2 wide and low, 3 two stacked, 4 round hatbox
    vec2 b = v == 1 ? vec2(.5, .78) : v == 2 ? vec2(.85, .42) : vec2(.7, .64);
    vec2 c = vec2(0., v == 2 ? -.3 : -.18);
    float d = v == 4 ? sdEll(p - vec2(0., -.15), vec2(.72, .62)) : sdBox(p - c, b) - .04;
    float top = c.y + b.y;
    if (v == 3){ d = min(sdBox(p - vec2(0., -.45), vec2(.72, .42)), sdBox(p - vec2(.05, .25), vec2(.46, .3))) - .04; top = .55; }
    float bow = min(length(p - vec2(-.22, top + .2)) - .2, length(p - vec2(.22, top + .2)) - .2);
    float rib = (abs(p.x) < .1 || abs(p.y - c.y) < .1) ? 1. : 0.;
    if (v == 3) rib = (abs(p.x) < .1 || abs(p.y + .45) < .09 || abs(p.y - .25) < .08) ? 1. : 0.;
    if (v == 4) rib = abs(p.y - .1) < .1 ? 1. : 0.;
    if (v == 2) rib = abs(p.x - .35) < .1 || abs(p.y - c.y) < .09 ? 1. : 0.;
    m = (rib > 0. || bow < 0.) ? 1. : 0.;
    return min(d, bow);
  }
  if (k == 6){
    float a = mod(atan(p.y, p.x) + 3.14159265 / 6., 3.14159265 / 3.) - 3.14159265 / 6.;
    vec2 q = vec2(cos(a), abs(sin(a))) * length(p);
    float d = sdSeg(q, vec2(0.), vec2(.92, 0.), .085);
    if (v == 0){ d = min(d, sdSeg(q, vec2(.48, 0.), vec2(.7, .22), .065)); d = min(d, sdSeg(q, vec2(.25, 0.), vec2(.38, .14), .06)); }
    if (v == 1){ d = min(d, length(q - vec2(.92, 0.)) - .14); d = min(d, abs(length(p) - .38) - .06); }
    if (v == 2){ d = min(d, sdSeg(q, vec2(.6, 0.), vec2(.82, .3), .06)); d = min(d, sdSeg(q, vec2(.6, 0.), vec2(.4, .2), .06)); d = min(d, length(p) - .2); }
    return d;
  }
  if (k == 7){
    float d = sdEll(p - vec2(0., -.08), v == 1 ? vec2(.72, .7) : vec2(.6, .88));
    d = min(d, sdBox(p - vec2(0., v == 1 ? .66 : .86), vec2(.12, .1)));
    vec2 q = p * vec2(3.6, 3.2);
    q.x += mod(floor(q.y), 2.) * .5;
    m = smoothstep(.55, .75, length(fract(q) - vec2(.5, .25)));
    if (v == 2){ float sn = sdEll(p - vec2(0., .5), vec2(.5, .2)); if (sn < 0.) m = 2.; }
    return d;
  }
  if (k == 8){
    if (v == 1) return (length(p) - (.45 + .5 * pow(abs(cos(3. * atan(p.x, p.y))), 6.))) * .7;
    if (v == 2){ vec2 a = abs(p); return (pow(a.x, .5) + pow(a.y, .5) - 1.) * .5; }
    if (v == 3){ float d = sdStar5(p - vec2(0., -.06), .96, .46); m = sdStar5(p - vec2(0., -.06), .55, .46) < 0. ? 1. : 0.; return d; }
    return sdStar5(p - vec2(0., -.06), .96, .46);
  }
  if (k == 12) return sdStar5(p - vec2(0., -.06), .96, .46);
  if (k == 9){
    float d = min(sdEll(p - vec2(-.45, .18), vec2(.45, .3)), sdEll(p - vec2(.45, .18), vec2(.45, .3)));
    d = min(d, sdSeg(p, vec2(-.08, .05), vec2(v == 1 ? -.2 : -.38, -.85), .12));
    d = min(d, sdSeg(p, vec2(.08, .05), vec2(v == 1 ? .2 : .38, -.85), .12));
    float kn = length(p - vec2(0., .15)) - .17;
    m = kn < 0. ? 1. : 0.;
    if (v == 2 && kn >= 0.) m = step(.5, fract(p.x * 3.)) * step(.5, fract(p.y * 3.)) > 0. ? 1. : 0.;
    return min(d, kn);
  }
  if (k == 10){
    if (v == 1 || v == 3) p.x = -p.x;
    float d = sdBox(p - vec2(.12, .28), vec2(.3, .58)) - .05;
    d = min(d, sdSeg(p, vec2(.12, -.42), vec2(-.42, -.56), .3));
    m = p.y > .56 ? 1. : 0.;
    if (v >= 2 && p.y <= .56) m = fract(p.y * 3.) < .45 ? 1. : 0.;
    return d;
  }
  if (k == 11){
    float d = sdEll(p - vec2(0., -.12), vec2(.5, .8));
    float so = sdBox(p - vec2(0., .82), vec2(.22, .14));
    m = so < 0. ? 1. : 0.;
    return min(d, so);
  }
  if (k == 15){
    return length(p * vec2(.62, 1.55) + vec2(0., .25)) - .62;
  }
  if (k == 14){
    float w = .36 * clamp((p.y + .95) / 1.9, 0., 1.);
    m = p.y > .55 ? 1. : 0.;
    return max(abs(p.x) - w, abs(p.y) - .95) * .8;
  }
  if (k == 13){
    vec2 a = abs(p);
    return (pow(a.x, .5) + pow(a.y, .5) - 1.) * .5;
  }
  return length(p) - .9;
}

uniform vec2 uLight;
uniform float uHighlight, uGlow;
const vec2 COVER = vec2(.2, .8);
void main(){
  float cover = 0.;
  if (uCover) for (int i = 0; i < 9; i++){
    ivec2 at = clamp(ivec2(gl_FragCoord.xy) + ivec2(i % 3 - 1, i / 3 - 1) * 2, ivec2(0), ivec2(uScreen) - 1);
    float front = texelFetch(uMask, at, 0).r;
    cover += front > 0. ? smoothstep(COVER.x, COVER.y, vDepth - front) / 9. : 0.;
  }
  if (cover >= 1.) discard;
  float l;
  vec3 paper = sheetAt(gl_FragCoord.xy, l);
  float tooth = clamp((l - uBaseStats.x) / uBaseStats.y, -3., 3.);
  float soft = 1.2 / max(vPx, 1.);
  int kv = int(vKind.x + .5), kind = kv - (kv / 16) * 16, vari = kv / 16;
  float second;
  float tilt = kind == 12 || kind == 11 || kind == 13 || kind == 14 ? 0. : (vSeed.w - .5) * (kind == 0 || kind == 1 ? .3 : .7);
  float sd = shape(rot(vAt, tilt), kind, vari, second);
  float rr = 1. + sd * (kind <= 1 ? 1.05 : 1.9), turn = atan(vAt.y, vAt.x);
  float kglow = max(uGlow, vKind.z);
  // (its rim: wavering round it, the same at the seam)
  vec2 round_ = vec2(cos(turn), sin(turn)) * 1.3 + vSeed.zw * 40.;
  float wave = ((vnoise(round_) - .5) * .14 + (vnoise(round_ * 2.7) - .5) * .05) * (kind == 12 ? .35 : 1.);
  float inside = 1. - smoothstep(1. - soft, 1. + soft, rr - wave + tooth * .025);
  if (inside <= .002 && kglow <= 0.) discard;
  // (paler in the middle, pooled at the rim, a little more in the paper's valleys)
  float pool = .78 + .5 * smoothstep(.5, 1., rr + wave * .5);
  float gran = 1. + max(-tooth, 0.) * .06;
  // (the bare spot toward the sun, its own edge ragged too)
  vec2 h = vAt - uLight * .4;
  float hr = uHighlight * (.8 + .4 * vSeed.y) * (kind == 1 ? 2.2 : kind == 0 ? 1. : kind == 11 ? 1.4 : .45);
  float hw = (vnoise(h * 3. + vSeed.xy * 30.) - .5) * .12;
  float bare = 1. - smoothstep(hr - soft, hr + soft, length(h * vec2(1., 1.15)) + hw + tooth * .02);
  vec3 ink = second > 1.5 ? vec3(.5, .55, .75) * .6 : mix(vInk, vInk2, second);
  vec3 col = paper * exp(-ink * pool * gran * (1. - bare));
  // (glowing, at night: lit from inside, its colour as on white paper, paler and brighter, whatever
  // the paper; and a soft halo of its light round it)
  vec3 lit = min(exp(-ink * pool * 1.1 * (1. - .7 * bare)) * 1.2, vec3(1.));
  col = mix(col, lit, kglow);
  float tw = kind == 13 ? .35 + .65 * pow(.5 + .5 * sin(uTime * 2.3 + vSeed.z * 60.), 3.) : 1.;
  float a = inside * (1. - cover) * vFade * tw;
  // (its halo: a bright one close round it, and a faint, wide one that lights the branches round
  // it, the more where the tree is there (the mask, where it is read); fading out before its quad's edge)
  float out_ = max(rr - 1., 0.), reach = 1.35 + 7. * kglow;
  float tree = uCover && texelFetch(uMask, ivec2(gl_FragCoord.xy), 0).r > 0. ? 1. : .55;
  float halo = kglow * tw * (.5 * exp(-1.6 * out_) + .3 * tree * exp(-.5 * out_)) * (1. - smoothstep(.55 * reach, reach, rr))
    * (1. - inside) * (1. - cover) * vFade;
  o = vec4(col * a + min(exp(-ink * .8) * 1.15, vec3(1.)) * halo, a + halo);
}`,Tf=new C;function Y0(i){return Tf.setFromMatrixColumn(i.matrixWorld,0),Math.atan2(-Tf.z,Tf.x)}var a1=at.smoothstep,hr=0,Af=1,$0=2,ru=window.__BaubleCls=class{constructor({renderer:e,sheet:t,outline:n,light:s}){this.renderer=e,this.outline=n,this.light=s,this.shown=!0,this.target=new Oe(1,1,{depthBuffer:!1,generateMipmaps:!1}),this.drawn=!1,this.uniforms={...t,uMask:n.shared.uMask,uCover:{value:!1},uBuf:{value:new ee(1,1)},uPxPerM:{value:1},uSize:{value:.2},uPigment:{value:1},uHighlight:{value:.3},uGlow:{value:0},uLight:{value:new ee(-.6,.8)},uTime:{value:0}},this.material=new Ye({glslVersion:$e,vertexShader:s1,fragmentShader:r1,uniforms:this.uniforms,depthTest:!1,depthWrite:!1,side:bt,blending:Rn,blendEquation:Vt,blendSrc:Gt,blendDst:Pi,blendEquationAlpha:Vt,blendSrcAlpha:Gt,blendDstAlpha:Pi}),this.quad={position:new St([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3),index:[0,1,2,0,2,3]},this.scene=new Mt,this.scene.matrixWorldAutoUpdate=!1,this.trees=new Map,this.clock=0,this.changing=!1,this.resting=!1,this.rand=bs(Zs(7,73)),this.raycaster=new qi,this.ray=new $n,this.ahead=new C,this.ndc=new ee,this.at=new C,this.w=new C,this.v=new C,this.clear=new qe,this.clicks=[],this.shake={yaw:null,speed:0,dir:0,run:0,back:0,peak:0,still:0,count:0},this.listen(e.domElement)}listen(e){let t={move:8,time:500},n=new Map;e.addEventListener("pointerdown",s=>{s.button===0&&n.set(s.pointerId,{x:s.clientX,y:s.clientY,t:s.timeStamp,alone:n.size===0})},{passive:!0}),e.addEventListener("pointerup",s=>{let r=n.get(s.pointerId);if(n.delete(s.pointerId),!r||!r.alone||n.size||s.timeStamp-r.t>t.time||Math.hypot(s.clientX-r.x,s.clientY-r.y)>t.move)return;let a=e.getBoundingClientRect();this.clicks.push([(s.clientX-a.left)/a.width*2-1,1-(s.clientY-a.top)/a.height*2])},{passive:!0}),e.addEventListener("pointercancel",s=>n.delete(s.pointerId),{passive:!0})}get layer(){return this.shown&&this.drawn?this.target.texture:null}entry(e){let t=this.trees.get(e);if(t?.model===e.model)return t;t&&(this.scene.remove(t.mesh),t.mesh.geometry.dispose());let n=new Kn,s=bf+k0;n.setAttribute("position",this.quad.position),n.setIndex(this.quad.index);for(let[a,o]of[["aCentre",3],["aShow",3],["aInk",3],["aSeed",4],["aInk2",3],["aKind",3]])n.setAttribute(a,new Yt(new Float32Array(s*o),o).setUsage(Si));n.instanceCount=0;let r=new we(n,this.material);return r.matrixAutoUpdate=!1,r.frustumCulled=!1,r.visible=!1,this.scene.add(r),t={model:e.model,mesh:r,list:[]},this.trees.set(e,t),t}hang(e,t,n,s,r){return window.__xmasHang?window.__xmasHang(this,e,t,n,s,r):this.hang0(e,t,n,s,r)}hang0(e,t,n,s,r){this.raycaster.setFromCamera(this.ndc.fromArray(n),s);let a=this.raycaster.intersectObject(t.mesh,!1)[0];if(!a)return!1;let o=t.mesh.worldToLocal(this.outside(t,a,s,n,r.baubleSize/100/2)),l=new C(o.x,0,o.z);l.lengthSq()<1e-6&&a.face&&l.set(a.face.normal.x,0,a.face.normal.z),l.lengthSq()<1e-6&&l.set(1,0,0),l.normalize();let c=this.rand,u=e.list.filter(g=>g.state===hr),d=u.map(g=>[g.point.distanceTo(o),g.colour]).sort((g,v)=>g[0]-v[0]).slice(0,4),h=X0.map((g,v)=>d.filter(([,f])=>f===v).length+c()*.5),p=h.indexOf(Math.min(...h));if(u.length>=bf&&this.letGo(u[0],0),e.list.length>=bf+k0){let g=e.list.findIndex(v=>v.state!==hr);if(g<0)return!1;e.list.splice(g,1)}return e.list.push({state:hr,point:o,out:l,colour:p,seed:[c(),c(),c(),c()],hold:c(),born:this.clock,going:-1,pops:0,gone:0,d:new C,vel:new C,hook:new C,hookV:new C,fresh:!0,nudge:!0,F:new C,U:new C,fell:0,lie:new C}),gu.hang(n[0],e.list[e.list.length-1].seed[2]),this.calm(),gr("hang"),!0}calm(){let e=this.shake;e.count=e.run=e.back=e.peak=e.dir=0}outside(e,t,n,s,r){let a=n.getWorldDirection(this.ahead),o=n.position,l=v=>this.v.subVectors(v,o).dot(a),c=this.ray.copy(this.raycaster.ray),u=l(t.point),d=r*e1/(u*Math.tan(at.degToRad(n.fov)/2)),h=e.mesh,p=h.geometry,g=e.kind?.far;g&&(h.geometry=g);try{for(let v=0;v<V0;v++){let f=2*Math.PI*v/V0;this.raycaster.setFromCamera(this.ndc.set(s[0]+Math.cos(f)*d/n.aspect,s[1]+Math.sin(f)*d),n);let m=this.raycaster.intersectObject(h,!1)[0];m&&(u=Math.min(u,l(m.point)))}}finally{h.geometry=p}return c.at(u/Math.max(c.direction.dot(a),.001),new C)}mk(o,l){let c=this.rand;return{state:hr,point:o,out:l,colour:0,seed:[c(),c(),c(),c()],hold:c(),born:this.clock,going:-1,pops:0,gone:0,d:new C,vel:new C,hook:new C,hookV:new C,fresh:!0,nudge:!0,F:new C,U:new C,fell:0,lie:new C}}V3(x,y,z){return new C(x,y,z)}letGo(e,t){e.going<0&&(e.going=this.clock+t)}radius(e,t){return t.baubleSize/100*.5*(.85+.3*e.seed[0])*(e.sc??1)}hookAt(e,t,n,s,r){return r.copy(e.point).addScaledVector(e.out,n*QE).setY(e.point.y+s).applyMatrix4(t.mesh.matrixWorld)}centreOf(e,t,n,s,r,a,o,l){if(e.state===$0)return l.copy(e.lie);if(e.state===Af)return l.set(a+e.F.x*s+e.F.z*r,e.F.y,o-e.F.x*r+e.F.z*s);let c=this.radius(e,n);this.hookAt(e,t,c,c+n.baubleString/100,l);let{x:u,y:d,z:h}=e.d;return l.set(l.x+u*s+h*r,l.y+d,l.z-u*r+h*s)}shaken(e,t){let n=this.shake,s=n.yaw===null?0:e-n.yaw;n.yaw=e,s=Math.atan2(Math.sin(s),Math.cos(s)),Math.abs(s)>is.jump&&(s=0),n.speed+=(s/t-n.speed)*(1-Math.exp(-t/is.ease));let r=Math.sign(s);return n.still=r?0:n.still+t,n.still>is.calm&&(n.dir=n.run=n.back=n.peak=0),r&&r===n.dir?(n.run+=Math.abs(s),n.back=0,n.peak=Math.max(n.peak,Math.abs(n.speed))):r&&(n.back+=Math.abs(s),(n.back>=is.back||!n.dir)&&(n.run>=is.swing&&n.peak>=is.hard&&n.count++,n.dir=r,n.run=n.back,n.back=0,n.peak=Math.abs(n.speed))),n.count=Math.max(0,n.count-t/is.calm),n.count}update(e,t,n,s,r=!0){if(this.clock+=t,!e.baubleOn||!this.shown)return this.clicks.length=0,this.shake.yaw=null,this.rest(!e.baubleOn),this.changing=!1;if(r||(this.clicks.length=0),t<=0)return!1;this.resting=!1,n.updateMatrixWorld();let a=Y0(n),o=Math.cos(a),l=Math.sin(a),c=this.shaken(a,t),u=!1;for(let d of s){if(!d.mesh.visible||!(d.shape??d.mesh.geometry)?.index)continue;let h=this.entry(d);window.__xmasTick&&window.__xmasTick(this,h,d,n,e);for(let p of this.clicks)this.hang(h,d,p,n,e);this.move(h,d,e,t,o,l,c)&&(u=!0)}return this.clicks.length=0,[...this.trees.values()].some(d=>d.list.some(h=>h.state===hr&&h.going<0))||this.calm(),this.changing=u}move(e,t,n,s,r,a,o){let l=t.mesh.matrixWorld.elements,c=l[12],u=l[14],d=Math.min(Math.ceil(s/t1),60),h=s/d,p=Math.exp(-h*6/Math.max(n.baubleSettle,.05)),g=!1;for(let v of e.list)if(this.clock-v.born<H0&&(g=!0),v.state===hr)!v.fixed&&this.swing(v,t,n,s,d,h,p,r,a,c,u)&&(g=!0),o>=n.baubleShake+is.spread*v.hold&&!v.fixed&&(this.letGo(v,is.stagger*v.seed[1]),gr("shake")),v.going>=0&&this.clock>=v.going&&(v.state=Af,v.F.copy(v.hook).add(v.d),v.U.copy(v.hookV).add(v.vel),v.U.length()>q0&&v.U.setLength(q0),v.fell=0);else if(v.state===Af){g=!0,v.U.y-=G0*s,v.F.addScaledVector(v.U,s),v.fell+=s;let f=this.radius(v,n);(v.F.y<=f||v.fell>ZE||!Number.isFinite(v.F.x+v.F.y+v.F.z))&&(v.F.y<=f&&Number.isFinite(v.U.y)&&gu.play(-v.U.y/KE,v.F.x/JE,v.seed[2]),v.F.y=Math.max(v.F.y,f),Number.isFinite(v.F.x+v.F.y+v.F.z)||v.F.set(0,f,0),this.centreOf(v,t,n,r,a,c,u,v.lie),v.state=$0,v.pops=this.clock+Ef[0]+(Ef[1]-Ef[0])*v.seed[3])}else g=!0,v.gone=Math.max(0,Math.min((this.clock-v.pops)/jE,1));return e.list.some(v=>v.gone>=1)&&(e.list=e.list.filter(v=>v.gone<1)),g}swing(e,t,n,s,r,a,o,l,c,u,d){let h=this.radius(e,n),p=h+n.baubleString/100,g=n.baubleSwing,v=this.hookAt(e,t,h,p,this.at),f=v.x-u,m=v.z-d,M=f*l-m*c,b=v.y,y=f*c+m*l;if(!Number.isFinite(M+b+y))return e.fresh=!0,!1;let{d:_,vel:w,hook:A,hookV:x}=e;if(e.fresh){if(_.set(0,-p,0),w.set(0,0,0),x.set(0,0,0),e.nudge){let F=2*Math.PI*e.seed[2];w.set(Math.cos(F),0,Math.sin(F)).multiplyScalar(.25),e.nudge=!1}}else{let F=(M-A.x)/s,U=(b-A.y)/s,z=(y-A.z)/s;w.x-=g*(F-x.x),w.y-=g*(U-x.y),w.z-=g*(z-x.z),x.set(F,U,z),w.length()>W0&&w.setLength(W0)}A.set(M,b,y);let T=Math.sqrt(1-su*su),{x:P,y:R,z:D}=_,{x:N,y:L,z:O}=w;for(let F=0;F<r;F++){L-=G0*a,N*=o,L*=o,O*=o,P+=N*a,R+=L*a,D+=O*a;let U=Math.hypot(P,R,D)||1,z=P/U,G=R/U,X=D/U;if(G>su){let se=T/(Math.hypot(z,X)||1);z*=se,X*=se,G=su}P=z*p,R=G*p,D=X*p;let Z=N*z+L*G+O*X;N-=Z*z,L-=Z*G,O-=Z*X}return e.fresh=!Number.isFinite(P+R+D+N+L+O),e.fresh?!1:(_.set(P,R,D),w.set(N,L,O),Math.hypot(N,L,O)>n1)}rest(e){if(!(this.resting&&!e)){this.resting=!0;for(let t of this.trees.values()){t.list=e?[]:t.list.filter(n=>n.state===hr);for(let n of t.list)n.fresh=!0,n.going=-1}this.calm()}}get lit(){return this.shown&&(this.changing||!!window.__xmasTwinkle)}set(e,t){t==="baubleOn"&&!e.baubleOn&&this.rest(!0)}draw(e,t){let n=!1;if(t.baubleOn&&this.shown){let d=Y0(e),h=Math.cos(d),p=Math.sin(d),g=e.position,v=!!this.outline.on;for(let[f,m]of this.trees){let M=m.list.length;if(m.mesh.visible=M>0&&f.mesh.visible,!m.mesh.visible)continue;let b=f.mesh.matrixWorld.elements,y=b[12],_=b[14],w=m.mesh.geometry.attributes,A=X0.map(x=>i1(t[x]));m.list.forEach((x,T)=>{let P=this.centreOf(x,f,t,h,p,y,_,this.at);P.toArray(w.aCentre.array,3*T);(x.wc||(x.wc=new C)).copy(P);let R=1;if(!v&&x.state===hr){let D=this.w.copy(x.out).transformDirection(f.mesh.matrixWorld),N=this.v.subVectors(g,P);R=a1((D.x*N.x+D.z*N.z)/((Math.hypot(D.x,D.z)||1)*(N.length()||1)),z0-.1,z0+.1)}w.aShow.array[3*T]=Math.min((this.clock-x.born)/H0,1),w.aShow.array[3*T+1]=R,w.aShow.array[3*T+2]=x.gone,w.aInk.array.set(x.ink??A[x.colour],3*T),w.aInk2.array.set(x.ink2??x.ink??A[x.colour],3*T),w.aKind.array[3*T]=x.kind??0,w.aKind.array[3*T+1]=x.sc??1,w.aKind.array[3*T+2]=x.glow??0,w.aSeed.array.set(x.seed,4*T)});for(let x of["aCentre","aShow","aInk","aSeed","aInk2","aKind"])w[x].needsUpdate=!0;m.mesh.geometry.instanceCount=M,n=!0}}if(this.drawn=n,!n)return;let s=this.renderer,r=s.getRenderTarget(),a=this.uniforms,o=It.size;a.uBuf.value.copy(o),a.uPxPerM.value=o.y/(2*Math.tan(at.degToRad(e.fov)/2)),a.uCover.value=!!this.outline.on,a.uSize.value=t.baubleSize/100,a.uPigment.value=t.baublePigment,a.uHighlight.value=t.baubleHighlight,a.uGlow.value=t.baubleGlow,a.uTime.value=performance.now()/1e3%1e3;let l=this.v.copy(this.light.uSun.value).transformDirection(e.matrixWorldInverse);Math.hypot(l.x,l.y)>.05?a.uLight.value.set(l.x,l.y).normalize():a.uLight.value.set(-.6,.8),Jn(this.target);let c=s.getClearColor(this.clear),u=s.getClearAlpha();s.setRenderTarget(this.target),s.setClearColor(0,0),s.clear(!0,!1,!1),s.render(this.scene,e),s.setClearColor(c,u),s.setRenderTarget(r)}};var o1=new URLSearchParams(location.search).has("bake"),l1=.05,c1=.8,h1=10,u1=new C(0,.45,0),au=class{constructor({canvas:e,camera:t}){this.canvas=e,this.camera=t,this.hoverless=matchMedia?.("(hover: none)").matches??!1,this.raw={x:0,y:0,in:!1,touch:!1,down:!1,buttons:0},this.px=new ee,this.from=new ee,this.ndc=new ee,this.ray=new $n,this.raycaster=new qi,this.world=new C,this.aim=new C,this.before=new C,this.forward=new C,this.velocity=new C,this.speed=0,this.over=!1,this.entered=!1,this.held=!1,this.dragging=!1,this.touch=!1,this.started=!1;let n=e,s=this.raw,r=o=>{let l=n.getBoundingClientRect();s.x=o.clientX-l.left,s.y=o.clientY-l.top,s.buttons=o.buttons};n.addEventListener("pointermove",o=>{o.pointerType==="touch"&&!s.down||(r(o),s.in=!0,s.touch=o.pointerType==="touch")},{passive:!0}),n.addEventListener("pointerdown",o=>{r(o),o.pointerType==="touch"&&(s.down=s.in=s.touch=!0)},{passive:!0});let a=o=>{s.buttons=o.buttons??0,o.pointerType==="touch"&&(s.down=s.in=!1)};n.addEventListener("pointerup",a,{passive:!0}),n.addEventListener("pointercancel",a,{passive:!0}),n.addEventListener("pointerleave",o=>{o.pointerType!=="touch"&&(s.in=!1)},{passive:!0}),addEventListener("blur",()=>{s.in=s.down=!1})}update(e,t=!0){let n=this.raw,s=this.over;this.over=t&&!o1&&n.in,this.touch=n.touch,this.held=this.over&&!n.touch&&(n.buttons&1)!==0,this.entered=this.over&&!s,this.from.copy(this.px),this.over&&this.px.set(n.x,n.y),(this.entered||!this.started)&&this.from.copy(this.px),this.started||=this.over;let r=this.from.distanceTo(this.px);this.speed+=(r/Math.max(e,.001)-this.speed)*(1-Math.exp(-e/.08)),this.over||(this.speed*=Math.exp(-e/.08));let a=this.canvas.clientWidth||1,o=this.canvas.clientHeight||1;this.ndc.set(this.px.x/a*2-1,1-this.px.y/o*2),this.raycaster.setFromCamera(this.ndc,this.camera),this.ray.copy(this.raycaster.ray);let l=!this.over&&(this.hoverless||this.started&&this.touch);if(this.over?this.ray.at(h1/Math.max(this.ray.direction.dot(this.camera.getWorldDirection(this.forward)),.05),this.aim):l&&this.aim.copy(u1),this.before.copy(this.world),this.over||l){let c=this.entered||!this.started&&!l?1:1-Math.exp(-e/(this.over?l1:c1));this.world.lerp(this.aim,c)}return this.velocity.subVectors(this.world,this.before).divideScalar(Math.max(e,.001)),r>.01||this.entered}};var ba=512,Z0=1.5,K0=3,d1=.8,Ea=9.81,Q0=`
uniform float uTime, uFall, uLife, uScale;   // (uScale: how many times bigger than SIZE)
uniform vec2 uAir;   // how fast the air takes its throw (1/s), how much it flutters
uniform vec2 uDrop;  // a stream's drop of pee: how high over the snow it is gone, over how much above that it fades (m)
in vec4 aStart;   // where it started (m), when (s, its own clock)
in vec4 aThrow;   // how it was thrown (m/s), seed (2 more for a drop of pee: flightPee; 4 more for
                  // one of a stream, gone just above the snow)
float flightPee = 0., flightStream = 0.;
bool flight(out vec3 p, out float size, out float a, out float r){
  float age = uTime - aStart.w;
  flightPee = step(2., aThrow.w);
  float streamed = flightStream = step(4., aThrow.w);
  r = fract(aThrow.w);
  if (flightPee > 0.) {
    // (a drop of pee: no air to speak of, an arc under gravity; a splash gone once it is back on the
    // snow, a stream's drop gone just above it)
    p = aStart.xyz + aThrow.xyz * age - vec3(0., ${(Ea/2).toFixed(3)} * age * age, 0.);
    float low = streamed * uDrop.x, fade = mix(.012, max(uDrop.y, .001), streamed);
    a = smoothstep(0., .01, age) * smoothstep(low, low + fade, p.y);
    size = ${(K0/100).toFixed(3)} * uScale * (.36 + .08 * fract(r * 7.31));
    return age >= 0. && age < uLife && a > .002;
  }
  vec3 vt = vec3(0., -uFall * (.8 + .4 * r), 0.);
  p = aStart.xyz + vt * age + (aThrow.xyz - vt) * (1. - exp(-uAir.x * age)) / uAir.x;
  float ph = r * 6.2831853;
  p.xz += .05 * uScale * uAir.y * vec2(sin(age * 3.1 + ph), cos(age * 2.7 + ph)) * min(age, 1.);
  a = smoothstep(0., .04, age) * (1. - smoothstep(uLife * .75, uLife, age)) * smoothstep(0., .04 * uScale, p.y);
  size = ${(K0/100).toFixed(3)} * uScale * (.25 + .75 * fract(r * 7.31) * fract(r * 3.17));
  return age >= 0. && age < uLife && a > .002;
}`,f1=`
precision highp float;
uniform mat4 viewMatrix, projectionMatrix;
uniform vec3 uSun;
uniform vec2 uShadow;   // (how much wider than its flake, how dark)
uniform float uPeeShadow;   // (a stream of pee's drops' shadows: how strong, of a flake's)
in vec3 position;
`+Q0+`
out vec2 vUv;
out float vAlpha, vSeed, vSoft;
void main(){
  vec3 p;
  float size, a, r;
  bool shows = flight(p, size, a, r);
  // (a stream of pee's drops: as strong as uPeeShadow says, and going as the drop does, so nothing
  // gathers under where the stream lands)
  a *= mix(1., uPeeShadow, flightStream);
  shows = shows && a > .002;
  vec3 sun = normalize(vec3(uSun.x, max(uSun.y, .05), uSun.z));
  vec3 s = p - sun * (p.y / sun.y);
  float wide = size * (uShadow.x + p.y * .25 / uScale);
  vec2 along = length(sun.xz) > 1e-4 ? normalize(sun.xz) : vec2(1., 0.);
  vec2 q = along * position.x * min(1. / sun.y, 4.) + vec2(-along.y, along.x) * position.y;
  vec3 w = s + vec3(q.x, 0., q.y) * wide * 1.5;
  vSoft = clamp(p.y / (1.5 * uScale), 0., 1.);
  // (and soft, so a row of them is a faint trace on the snow, not a dotted line)
  vSoft = mix(vSoft, 1., .6 * flightStream);
  vUv = position.xy * 1.5;
  vSeed = r;
  vAlpha = a * exp(-p.y / (${d1.toFixed(2)} * uScale));
  gl_Position = shows && vAlpha > .004 ? projectionMatrix * viewMatrix * vec4(w, 1.) : vec4(2., 2., 2., 1.);
}`,p1=`
precision highp float;
precision highp sampler2D;
uniform sampler2D uDepth;
uniform vec2 uPicture, uNearFar;
uniform vec3 uShadeAbs;
uniform vec2 uShadow;
in vec2 vUv;
in float vAlpha, vSeed, vSoft;
out vec4 o;
float viewDepth(float z){ return uNearFar.x * uNearFar.y / (uNearFar.y - z * (uNearFar.y - uNearFar.x)); }
void main(){
  // (one flat value in a ragged oval; its own turn and wobble)
  float turn = vSeed * 6.2831853 + 1.3, ph = fract(vSeed * 5.17) * 43.;
  vec2 q = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * vUv;
  q.x *= 1.2 + .3 * fract(vSeed * 3.71);
  float r = length(q), a = atan(q.y, q.x);
  float edge = .68 * (1. - .12 * (.5 * sin(3. * a + ph) + .3 * sin(5. * a + ph * 1.7) + .2 * sin(9. * a + ph * 2.3)));
  float aa = max(fwidth(r), 1e-4);
  // (cast from higher up: its edge softer, so it is fainter and wider)
  float pen = vSoft * .45;
  float k = (1. - smoothstep(edge - aa - pen, edge + aa + pen, r)) * vAlpha * uShadow.y;
  if (k < .003) discard;
  float at = viewDepth(gl_FragCoord.z), there = viewDepth(textureLod(uDepth, gl_FragCoord.xy * uPicture, 0.).r);
  if (at > there + max(.03, there * .01)) discard;
  o = vec4(exp(-uShadeAbs * k), 1.);
}`,m1=`
precision highp float;
uniform mat4 viewMatrix, projectionMatrix;
uniform vec2 uBuffer;
uniform float uMinPx;
in vec3 position;
`+Q0+`
out vec2 vUv;
out vec3 vFlake;   // its two seeds, how many px across it is
out float vAlpha, vPee;
void main(){
  vec3 p;
  float size, a, r;
  bool shows = flight(p, size, a, r);
  vec4 view = viewMatrix * vec4(p, 1.);
  float z = -view.z;
  float px = size * projectionMatrix[1][1] * .5 * uBuffer.y / max(z, 1e-3);
  a *= min(1., px * px / (uMinPx * uMinPx));
  px = max(px, uMinPx);
  float quad = px + 2.;
  vec4 clip = projectionMatrix * view;
  clip.xy += position.xy * quad / uBuffer * clip.w;
  gl_Position = shows && a > .002 && z > 0. ? clip : vec4(2., 2., 2., 1.);
  vUv = position.xy * quad / px;
  vFlake = vec3(r, fract(r * 7.31 + .37), px);
  vPee = flightPee;
  vAlpha = a;
}`,g1=`
precision highp float;
precision highp sampler2D;
uniform float uFlakeOpacity, uRagged, uPeeOpacity;
uniform vec3 uColor, uPee;
uniform sampler2D uDepth;
uniform vec2 uPicture, uNearFar;
in vec2 vUv;
in vec3 vFlake;
in float vAlpha, vPee;
out vec4 o;
float viewDepth(float z){ return uNearFar.x * uNearFar.y / (uNearFar.y - z * (uNearFar.y - uNearFar.x)); }
void main(){
  float rag = uRagged * smoothstep(3., 10., vFlake.z);
  float turn = vFlake.x * 6.2831853;
  vec2 q = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * vUv;
  q.x *= 1. + .4 * vFlake.y * rag;
  float r = length(q), a = atan(q.y, q.x), ph = vFlake.y * 43.;
  float wobble = .5 * sin(3. * a + ph) + .3 * sin(5. * a + ph * 1.7) + .2 * sin(11. * a + ph * 2.9);
  float edge = 1. - .2 * rag * (1. + wobble);
  float aa = max(fwidth(r), 1e-4);
  float alpha = 1. - smoothstep(edge - aa, edge + aa, r);
  alpha *= 1. - .3 * rag * (.5 + .5 * sin(q.x * 3.1 + ph) * sin(q.y * 2.7 - ph));
  alpha *= vAlpha * uFlakeOpacity * mix(1., uPeeOpacity, vPee);
  if (viewDepth(gl_FragCoord.z) > viewDepth(textureLod(uDepth, gl_FragCoord.xy * uPicture, 0.).r) + .02) discard;
  if (alpha < .003) discard;
  o = vec4(mix(uColor, uPee, vPee), alpha);
}`,J0=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)/255),ou=class{constructor(e,t,n,{scale:s,shadow:r,air:a}){this.renderer=e,this.scale=s,this.air=a,this.time=0,this.next=0,this.lastAt=-1e9;let o=c=>({value:c});this.uniforms={uBuffer:o(new ee(1,1)),uTime:o(0),uScale:o(s),uMinPx:o(Z0),uFall:o(a.fall),uLife:o(a.life),uAir:o(new ee(a.drag,a.flutter)),uSun:n.uSun,uShadeAbs:o(new C),uShadow:o(new ee(r.wide,r.strength)),uFlakeOpacity:o(1),uRagged:o(.5),uColor:o(new C(1,1,1)),uPee:o(new C(1,1,0)),uPeeOpacity:o(1),uDrop:o(new ee(.06,.1)),uPeeShadow:o(1),uDepth:t.uDepth,uPicture:t.uPicture,uNearFar:t.uNearFar},this.start=new Float32Array(ba*4).fill(-1e6),this.thrown=new Float32Array(ba*4),this.geometry=new Kn,this.geometry.setAttribute("position",new ot(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),this.geometry.setIndex([0,1,2,0,2,3]),this.geometry.setAttribute("aStart",new Yt(this.start,4)),this.geometry.setAttribute("aThrow",new Yt(this.thrown,4)),this.geometry.instanceCount=ba;let l=(c,u,d)=>new Ye({glslVersion:$e,vertexShader:c,fragmentShader:u,uniforms:this.uniforms,transparent:!0,depthTest:!1,depthWrite:!1,blending:Rn,blendEquation:Vt,...d});this.shadows=new we(this.geometry,l(f1,p1,{side:bt,blendSrc:Ss,blendDst:Bn,blendSrcAlpha:Bn,blendDstAlpha:Gt})),this.flakes=new we(this.geometry,l(m1,g1,{blendSrc:Xs,blendDst:Pi,blendSrcAlpha:Bn,blendDstAlpha:Gt})),this.shadows.frustumCulled=this.flakes.frustumCulled=!1}materials(){return[this.shadows.material,this.flakes.material]}get live(){return this.time-this.lastAt<this.air.life}update(e,t){this.time+=e,t&&(this.uniforms.uDrop.value.set(t.knockPeeGone,t.knockPeeFade),this.uniforms.uPeeShadow.value=t.knockPeeShadow)}throw(e,t,n,s,r){let a=this.scale,o=this.start,l=this.thrown,c=()=>(Math.random()*2-1)*a;for(let u=0;u<s;u++){let d=4*this.next;this.next=(this.next+1)%ba;let h=Math.random(),p=.2+.7*Math.random();o[d]=e.x+(t.x-e.x)*h+.03*c(),o[d+1]=e.y+(t.y-e.y)*h+.01*a,o[d+2]=e.z+(t.z-e.z)*h+.03*c(),o[d+3]=this.time+.06*Math.random(),l[d]=n.x*p+.25*c()+.3*r.x,l[d+1]=n.y*p+(.3+.4*Math.random())*a+.2*r.y,l[d+2]=n.z*p+.25*c()+.3*r.z,l[d+3]=Math.random()}this.lastAt=this.time,this.geometry.attributes.aStart.needsUpdate=!0,this.geometry.attributes.aThrow.needsUpdate=!0}stream(e,t,n,s,r){let a=this.start,o=this.thrown;for(let l=0;l<n;l++){let c=4*this.next;this.next=(this.next+1)%ba,a[c]=e.x,a[c+1]=e.y,a[c+2]=e.z,a[c+3]=this.time-r*(n-1-l)/n,o[c]=(t.x-e.x)/s,o[c+1]=(t.y-e.y)/s+.5*Ea*s,o[c+2]=(t.z-e.z)/s,o[c+3]=Math.random()+4}n<=0||(this.lastAt=this.time,this.geometry.attributes.aStart.needsUpdate=!0,this.geometry.attributes.aThrow.needsUpdate=!0)}dropGone(e,t,n,s){let r=(t.y-e.y)/n+.5*Ea*n,a=e.y-t.y-s;return a<=0?n:(r+Math.sqrt(r*r+2*Ea*a))/Ea}pour(e,t,n,s,r=0){let a=this.start,o=this.thrown;for(let l=0;l<n;l++){let c=4*this.next;this.next=(this.next+1)%ba;let u=s*(.92+.16*Math.random()),d=Math.random()*2*Math.PI,h=r*Math.sqrt(Math.random());a[c]=e.x,a[c+1]=e.y,a[c+2]=e.z,a[c+3]=this.time+.017*Math.random(),o[c]=(t.x+Math.cos(d)*h-e.x)/u,o[c+1]=(t.y-e.y)/u+.5*Ea*u,o[c+2]=(t.z+Math.sin(d)*h-e.z)/u,o[c+3]=Math.random()+2}this.lastAt=this.time,this.geometry.attributes.aStart.needsUpdate=!0,this.geometry.attributes.aThrow.needsUpdate=!0}prepare(e,t,n){let s=this.uniforms;s.uTime.value=this.time,s.uBuffer.value.copy(t),s.uMinPx.value=Z0*n,s.uFlakeOpacity.value=e.snowfallOpacity,s.uRagged.value=e.snowfallRagged,this.colours!==e.snowfallColor+e.paletteShade&&(this.colours=e.snowfallColor+e.paletteShade,s.uColor.value.fromArray(J0(e.snowfallColor)),s.uShadeAbs.value.fromArray(J0(e.paletteShade).map(r=>-Math.log(Math.max(r,.01)))))}drawShadows(e,t,n,s){this.live&&(this.prepare(e,n,s),this.renderer.render(this.shadows,t))}drawFlakes(e,t,n,s){this.live&&(this.prepare(e,n,s),this.renderer.render(this.flakes,t))}};var sv=new Set(["knockOn","knockAmount","knockRegrow","knockPee","knockPeeLasts","knockPeeStream","knockPeeSplash","knockPeeShadow","knockPeeHeight","knockPeeAhead","knockPeeTurn","knockPeeFlight","knockPeeGone","knockPeeFade","knockPeeThin","knockPeeColor","knockPeeStrength","knockPeeDrop","knockPeePaler","knockPeeBloodAt","knockPeeBlood","knockPeeBloodDrop"]),Oi=3,Rf=.004,Ds={speed:150,radius:.16,gap:1.2,flakes:100,most:20,size:3.2,shade:.8},ev={ink:[.3,1.8],wide:[.35,1.5]},tv=[.38,.24],v1=[1.3,.47],x1=1.6,y1=.16,_1={wide:1.1,strength:.3},Cf={up:4.6,on:1.4,push:4},S1={drag:1.8,fall:5.5,flutter:0,life:2.2},un=.01,Pf=.12,M1="0.2",If=2.4,w1=.6,nv=1.4,iv=100,b1=i=>i*i*(3-2*i),lu=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)/255),E1=`
float hash3(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float noise3(vec3 p){
  vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  vec2 e = vec2(1., 0.);
  return mix(mix(mix(hash3(i), hash3(i + e.xyy), f.x), mix(hash3(i + e.yxy), hash3(i + e.xxy), f.x), f.y),
             mix(mix(hash3(i + e.yyx), hash3(i + e.xyx), f.x), mix(hash3(i + e.yxx), hash3(i + e.xxx), f.x), f.y), f.z);
}
`,T1=`
precision highp float;
uniform mat4 modelMatrix, viewMatrix, projectionMatrix;
in vec3 position;
out vec3 vOwn;
void main(){
  vOwn = position;
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.);
}`,A1=`
precision highp float;
precision highp sampler2D;
in vec3 vOwn;
out vec4 o;
uniform sampler2D uTrail, uTint, uDepth;
uniform vec4 uTrailBox;   // the grid's corner (x, z, its own space) and 1 over its size
uniform vec2 uPicture, uNearFar;
uniform vec3 uShade, uPee, uBlood;
uniform float uTrailTexel, uSaturation, uDarkest;
`+E1+`
// the trail's grid read smoothly (a cubic B-spline from four of its texels' blends), so its edge
// is a smooth line, not the grid's steps
vec4 smoothAt(sampler2D tex, vec2 xz){
  vec2 n = vec2(textureSize(tex, 0));
  vec2 g = (xz - uTrailBox.xy) * uTrailBox.zw * n - .5, i = floor(g), f = g - i;
  vec2 w0 = (1. - f) * (1. - f) * (1. - f) / 6., w1 = (4. - 6. * f * f + 3. * f * f * f) / 6.;
  vec2 w3 = f * f * f / 6., w2 = 1. - w0 - w1 - w3;
  vec2 s0 = w0 + w1, s1 = w2 + w3;
  vec2 c0 = (i - .5 + w1 / s0) / n, c1 = (i + 1.5 + w3 / s1) / n;
  return mix(mix(textureLod(tex, vec2(c0.x, c0.y), 0.), textureLod(tex, vec2(c1.x, c0.y), 0.), s1.x),
             mix(textureLod(tex, vec2(c0.x, c1.y), 0.), textureLod(tex, vec2(c1.x, c1.y), 0.), s1.x), s1.y);
}
vec4 trailAt(vec2 xz){ return smoothAt(uTrail, xz); }
// how much shade, as density (and how much of it is pee, trailPee; the pee's look there, trailTint:
// how much blood, how strong)
float trailPee = 0.;
vec2 trailTint = vec2(0., 1.);
float trailShade(){
  vec2 xz = vOwn.xz;
  vec4 here = trailAt(xz);
  trailPee = here.a;
  if (trailPee > 0.) trailTint = smoothAt(uTint, xz).rg;
  // (no wash here, or all grown back: nothing, as below, without the rest of the work)
  if (here.g <= 0. || here.b <= 0.) return 0.;
  float e = uTrailTexel, v = here.r, fresh = here.g;
  vec2 g = vec2(trailAt(xz + vec2(e, 0.)).r - v, trailAt(xz + vec2(0., e)).r - v) / e;
  // (how far inside its edge, in m, roughly: below 0 inside; in lobes a few cm long)
  float d = (${M1} - v) / max(length(g), 4.);
  d += .03 * (noise3(vOwn * 6.) - .5) + .012 * (noise3(vOwn * 17. + 3.) - .5) + .004 * (noise3(vOwn * 45. + 9.) - .5);
  float soft = .004 + .008 * (1. - fresh);
  float body = 1. - smoothstep(-soft, soft * .4, d);
  if (body <= 0.) return 0.;
  float dried = (1. - smoothstep(0., .007 + .5 * soft, -d)) * smoothstep(.3, .9, fresh);
  float over = smoothstep(.52, .6, noise3(vOwn * 5. + 21.) + .15 * (noise3(vOwn * 19. + 4.) - .5));
  float dens = .3 * (.85 + .3 * noise3(vOwn * 7. + 11.)) + .14 * over + .2 * dried;
  return dens * here.b * ${If.toFixed(2)} * smoothstep(0., .6, fresh) * body;
}
float viewDepth(float z){ return uNearFar.x * uNearFar.y / (uNearFar.y - z * (uNearFar.y - uNearFar.x)); }
void main(){
  float dens = trailShade();
  if (dens < .002) discard;
  float at = viewDepth(gl_FragCoord.z), there = viewDepth(textureLod(uDepth, gl_FragCoord.xy * uPicture, 0.).r);
  if (at > there + max(.03, there * .01)) discard;
  vec3 absb = mix(uShade, mix(uPee, uBlood, trailTint.r) * trailTint.g, trailPee) * dens;
  float grey = -log(max(dot(vec3(.299, .587, .114), exp(-absb)), 1e-4));
  absb = max(mix(vec3(grey), absb, uSaturation), 0.);
  absb *= uDarkest * (1. - exp(-grey / uDarkest)) / max(grey, 1e-4);
  o = vec4(exp(-absb), 1.);
}`,cu=class{constructor({renderer:e,camera:t,canvas:n,seen:s,light:r,look:a,radius:o,shows:l,blocked:c}){Object.assign(this,{renderer:e,shows:l,blocked:c}),this.cursor=new au({canvas:n,camera:t}),this.puffs=new ou(e,s,r,{scale:Ds.size,shadow:_1,air:S1});let u=o/Oi,d=-u-Pf,h=-u-Pf,p=Math.ceil((2*u+2*Pf)/un)+1,g=p,v=p*g,f=()=>{let w=new Uint8Array(4*v),A=new Un(w,p,g,nn,_n);return Object.assign(A,{minFilter:et,magFilter:et,needsUpdate:!0}),[w,A]},[m,M]=f(),[b,y]=f();this.trail={x0:d,z0:h,nx:p,nz:g,r:u,gone:new Float32Array(v),fresh:new Float32Array(v),ink:new Float32Array(v),pee:new Float32Array(v),blood:new Float32Array(v),strength:new Float32Array(v),tintBytes:b,tint:y,stroke:new Int32Array(v),base:new Float32Array(v),at:new Float64Array(v),rowFresh:new Uint8Array(g),rowGone:new Uint8Array(g),row:0,bytes:m,texture:M,live:!1,drawnAt:0,box:null,sends:[]},this.clock=0,this.regrow=1;let _=new Ct;_.setAttribute("position",new St([-u,0,-u,-u,0,u,u,0,u,u,0,-u],3)),_.setIndex([0,1,2,0,2,3]),this.glaze=new we(_,new Ye({glslVersion:$e,vertexShader:T1,fragmentShader:A1,uniforms:{uSaturation:a.uSaturation,uDarkest:a.uDarkest,uShade:{value:new C},uPee:{value:new C},uBlood:{value:new C},uTint:{value:y},uTrail:{value:M},uTrailTexel:{value:un},uTrailBox:{value:new Ke(d-un/2,h-un/2,1/(p*un),1/(g*un))},uDepth:s.uDepth,uPicture:s.uPicture,uNearFar:s.uNearFar},transparent:!0,depthTest:!1,depthWrite:!1,blending:Rn,blendEquation:Vt,blendSrc:Ss,blendDst:Bn,blendSrcAlpha:Bn,blendDstAlpha:Gt})),this.glaze.matrixAutoUpdate=!1,this.glaze.matrix.makeScale(Oi,Oi,Oi).setPosition(0,Rf,0),this.glaze.matrixWorld.copy(this.glaze.matrix),this.glaze.frustumCulled=!1,this.plane=new mn(new C(0,1,0),-Rf),this.hit=new C,this.spout=new mn(new C(0,1,0),-1),this.source=new C,this.way=new C,this.push=new C,this.ends=[0,1].map(()=>({own:new C,world:new C})),this.end=0,this.brushed=!1,this.owed=0,this.drops=0,this.landing=[],this.splashes=0,this.stroke={id:0,ink:1,wide:1,along:0,phase:0,stretch:1}}materials(){return[this.glaze.material,...this.puffs.materials()]}set(e,t){t==="knockOn"&&!e.knockOn&&this.clear(),t==="knockPee"&&e.knockPee&&La.fill()}update(e,t,n,s=!0){if(t=Math.max(t,0),this.clock+=t,this.regrow=Math.max(e.knockRegrow,.1),this.cursor.update(t,s&&e.knockOn),!e.knockOn&&!this.puffs.live&&!this.trail.live&&!this.landing.length)return!1;this.shadeOf!==e.paletteShade&&(this.shadeOf=e.paletteShade,this.glaze.material.uniforms.uShade.value.fromArray(lu(e.paletteShade).map(u=>-Math.log(Math.max(u,.01))*Ds.shade)));let r=this.peeLook(e),a=[e.knockPeeColor,e.knockPeeBlood,e.knockPeeStrength,e.knockPeeDrop,e.knockPeeBloodDrop,r.blood,r.strength].join();if(this.peeOf!==a){this.peeOf=a;let u=p=>lu(p).map(g=>-Math.log(Math.max(g,.01))*Ds.shade*e.knockPeeStrength);this.glaze.material.uniforms.uPee.value.fromArray(u(e.knockPeeColor)),this.glaze.material.uniforms.uBlood.value.fromArray(u(e.knockPeeBlood));let d=lu(e.knockPeeDrop),h=lu(e.knockPeeBloodDrop);this.puffs.uniforms.uPee.value.fromArray(d.map((p,g)=>p+(h[g]-p)*r.blood)),this.puffs.uniforms.uPeeOpacity.value=r.strength}this.puffs.update(t,e);let o=e.knockOn&&this.knock(e,t),l=this.land(e),c=this.growBack(t,n);return this.send(),o||l||c||this.puffs.live||this.landing.length>0}peeLook(e){let t=Math.max(La.round,1);return t>=e.knockPeeBloodAt?{blood:1,strength:1}:{blood:0,strength:e.knockPeePaler**(t-1)}}land(e){let t=this.landing,n=!1;for(;t.length&&t[0].at<=this.clock;){let s=t.shift();this.brush(s.from,s.to,s.radius,s.ink,s.stroke,1,s.look),this.splashes+=e.knockPeeSplash;let r=Math.floor(this.splashes);this.splashes-=r,r>0&&this.puffs.pour(s.where,s.where,r,.2,.08),n=!0}return n}get drawsUnder(){return this.puffs.live||this.trail.live}draw(e,t,n,s){this.trail.live&&this.renderer.render(this.glaze,t),this.puffs.drawShadows(e,t,n,s),this.puffs.drawFlakes(e,t,n,s)}lands(e,t){if(this.spout.constant=-t.knockPeeHeight,!e.intersectPlane(this.spout,this.source))return null;let n=Math.atan2(e.direction.z,e.direction.x)+at.degToRad(t.knockPeeTurn);return this.hit.set(this.source.x+Math.cos(n)*t.knockPeeAhead,Rf,this.source.z+Math.sin(n)*t.knockPeeAhead)}knock(e,t=0){let n=this.cursor,s=this.trail,r=null,a=e.knockPee&&La.level>0;n.over&&!n.held&&!n.dragging&&(a||n.speed>=Ds.speed)&&!this.blocked(n.ray)&&(r=a?this.lands(n.ray,e):n.ray.intersectPlane(this.plane,this.hit),r&&Math.max(Math.abs(r.x),Math.abs(r.z))>s.r*Oi&&(r=null));let o=r?this.shows(r):0;if(o<.12)return this.brushed=!1,!1;let l=this.ends[this.end],c=this.ends[this.end^=1];c.world.copy(r),c.own.set(r.x/Oi,0,r.z/Oi),r=c.world;let u=c.own,d=this.brushed&&l.world.distanceTo(r)<Ds.gap,h=d?l:c;this.brushed=!0;let p=this.stroke,g=([_,w])=>_+(w-_)*Math.random();d||Object.assign(p,{id:p.id+1,ink:g(ev.ink),wide:g(ev.wide),along:0,phase:Math.random()*6.28,stretch:x1**(Math.random()*2-1)}),p.along+=h.world.distanceTo(r);let v=(_,w)=>Math.sin(p.along/(v1[_]*p.stretch)*6.283+p.phase*(1+_)+w),f=_=>Math.max(.2,1+tv[0]*v(0,_)+tv[1]*v(1,_*1.7));if(!a&&Math.sin(p.along/(2.3*p.stretch)*6.283+p.phase*2.7)>Math.cos(Math.PI*y1))return!1;let m=Ds.radius*p.wide*f(0)/Oi*(a?e.knockPeeThin:1),M=p.ink*f(2.1)*o;if(a){gr("pee"),La.drain(t/Math.max(e.knockPeeLasts,.1)),dp.flow(),this.drops+=e.knockPeeStream*t;let _=Math.floor(this.drops);return this.drops-=_,this.puffs.stream(this.source,r,_,e.knockPeeFlight,t),this.landing.push({at:this.clock+this.puffs.dropGone(this.source,r,e.knockPeeFlight,e.knockPeeGone),from:h.own.clone(),to:u.clone(),where:r.clone(),radius:m,ink:M,stroke:p.id,look:this.peeLook(e)}),!0}let b=this.brush(h.own,u,m,M,p.id)*Oi*Oi;if(b<=0)return!1;gr("snow"),this.owed+=b*Ds.flakes*e.knockAmount*o;let y=Math.min(Math.floor(this.owed),Ds.most);if(this.owed-=Math.floor(this.owed),y>0){let _=this.way.subVectors(r,h.world).setY(0);_.lengthSq()>1e-8&&_.normalize().multiplyScalar(Cf.on),_.y=Cf.up,this.puffs.throw(h.world,r,_,y,this.push.copy(n.velocity).setY(0).clampLength(0,Cf.push))}return!0}brush(e,t,n,s,r,a=0,o=null){let l=this.trail,{x0:c,z0:u,nx:d,nz:h,gone:p,fresh:g}=l,v=n*nv,f=Math.max(0,Math.floor((Math.min(e.x,t.x)-v-c)/un)),m=Math.min(d-1,Math.ceil((Math.max(e.x,t.x)+v-c)/un)),M=Math.max(0,Math.floor((Math.min(e.z,t.z)-v-u)/un)),b=Math.min(h-1,Math.ceil((Math.max(e.z,t.z)+v-u)/un));if(f>m||M>b)return 0;let y=t.x-e.x,_=t.z-e.z,w=y*y+_*_,A=0;for(let T=M;T<=b;T++){for(let P=f;P<=m;P++){let R=c+P*un-e.x,D=u+T*un-e.z,N=w>0?Math.min(Math.max((R*y+D*_)/w,0),1):0,L=Math.hypot(R-N*y,D-N*_)/n;if(L>=nv)continue;let O=T*d+P;if(this.grow(O),L>=1){g[O]<=0&&(l.ink[O]=s,l.pee[O]=a,o&&(l.blood[O]=o.blood,l.strength[O]=o.strength));continue}let F=1-b1(Math.max(0,(L-.35)/.65));if(l.pee[O]=g[O]>0?l.pee[O]+(a-l.pee[O])*F:a,o){let U=g[O]>0?F:1;l.blood[O]+=(o.blood-l.blood[O])*U,l.strength[O]+=(o.strength-l.strength[O])*U}this.inked(O,F,s,r),g[O]=1,F>p[O]&&(A+=F-p[O],p[O]=F),l.rowFresh[T]=l.rowGone[T]=1}for(let P=T*d+f,R=T*d+m;P<=R;P++)this.toBytes(P)}l.sends.push([f,m,M,b]);let x=l.box;return l.box=x?[Math.min(x[0],f),Math.max(x[1],m),Math.min(x[2],M),Math.max(x[3],b)]:[f,m,M,b],(!x||l.box.some((T,P)=>T!==x[P]))&&this.fitGlaze(),A>0&&(l.live=!0),A*un*un}grow(e){let t=this.trail,n=t.fresh[e];if(n>0){let s=(this.clock-t.at[e])/this.regrow;t.fresh[e]=Math.max(0,n-s),t.gone[e]=Math.max(0,t.gone[e]-s),t.fresh[e]<=0&&(t.stroke[e]=0)}t.at[e]=this.clock}toBytes(e){let t=this.trail;t.bytes[4*e]=Math.round(t.gone[e]*255),t.bytes[4*e+1]=Math.round(t.fresh[e]*255),t.bytes[4*e+2]=Math.round(Math.min(t.ink[e]/If,1)*255),t.bytes[4*e+3]=Math.round(t.pee[e]*255),t.tintBytes[4*e]=Math.round(t.blood[e]*255),t.tintBytes[4*e+1]=Math.round(Math.min(t.strength[e],1)*255)}fitGlaze(){let e=this.trail,[t,n,s,r]=e.box,a=3*un,o=this.glaze.geometry.attributes.position,l=e.x0+t*un-a,c=e.x0+n*un+a,u=e.z0+s*un-a,d=e.z0+r*un+a;o.array.set([l,0,u,l,0,d,c,0,d,c,0,u]),o.needsUpdate=!0}inked(e,t,n,s){let r=this.trail;r.stroke[e]!==s&&(r.base[e]=r.fresh[e]>0?r.ink[e]:0,r.stroke[e]=s,r.base[e]<=0&&(r.ink[e]=0));let a=r.base[e]>0?Math.min(If,r.base[e]+w1*n*t):n;r.ink[e]=Math.max(r.ink[e],a)}growBack(e,t){let n=this.trail;if(!n.box)return!1;let[s,r,a,o]=n.box,l=o-a+1,c=n.nx,u=Math.min(l,Math.ceil(l*e*1e3/iv)),d=Math.min(Math.max(n.row,a),o),h=d;for(let f=0;f<u;f++){if(n.rowFresh[d]){let m=0,M=0;for(let b=d*c+s,y=d*c+r;b<=y;b++)n.fresh[b]<=0||(this.grow(b),this.toBytes(b),n.fresh[b]>0&&(m=1),n.gone[b]>0&&(M=1));n.rowFresh[d]=m,n.rowGone[d]=M}d===o&&f<u-1&&(n.sends.push([s,r,h,o]),h=a),d=d===o?a:d+1}u>0&&n.sends.push([s,r,h,d===a?o:d-1]),n.row=d;let p=!1,g=!1;for(let f=a;f<=o;f++)p||=n.rowGone[f]===1,g||=n.rowFresh[f]===1;let v=n.live;return n.live=p,g||(n.box=null),p&&t-n.drawnAt<iv?!1:(n.drawnAt=t,p||v)}send(){let e=this.trail,t=this.renderer;if(!e.sends.length)return;let n=t.getContext(),s=t.state;for(let[r,a]of[[e.texture,e.bytes],[e.tint,e.tintBytes]]){let o=t.properties.get(r);if(!o.__webglTexture||o.__version!==r.version){t.initTexture(r);continue}s.bindTexture(n.TEXTURE_2D,o.__webglTexture),s.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(n.UNPACK_ALIGNMENT,4),s.pixelStorei(n.UNPACK_ROW_LENGTH,e.nx);for(let[l,c,u,d]of e.sends)s.pixelStorei(n.UNPACK_SKIP_PIXELS,l),s.pixelStorei(n.UNPACK_SKIP_ROWS,u),s.texSubImage2D(n.TEXTURE_2D,0,l,u,c-l+1,d-u+1,n.RGBA,n.UNSIGNED_BYTE,a);s.pixelStorei(n.UNPACK_ROW_LENGTH,0),s.pixelStorei(n.UNPACK_SKIP_PIXELS,0),s.pixelStorei(n.UNPACK_SKIP_ROWS,0)}e.sends.length=0}clear(){let e=this.trail;for(let t of[e.gone,e.fresh,e.ink,e.pee,e.blood,e.strength,e.base,e.at])t.fill(0);for(let t of[e.stroke,e.rowFresh,e.rowGone,e.bytes,e.tintBytes])t.fill(0);e.texture.needsUpdate=e.tint.needsUpdate=!0,e.live=!1,e.box=null,e.sends.length=0,this.brushed=!1,this.landing.length=0}};var Zt={levels:[.75,1,1.25,1.5,1.75,2],budget:1e3/60,slow:1.25,late:3,window:8,still:0,gap:300,up:2e3,ceiling:1e4,least:.75},rv=Number(Co.get("moving"))||0,le={on:!0,moving:1/0,wasMoving:!1,last:0,slow:0,goodSince:0,changed:0,ceiling:1/0,ceilingAt:0,movedAt:0,gap:0,check:null,floor:0,floorAt:0,recent:[],gaps:[],refresh:1e3/60,relaxed:!1},Gn=()=>{let i=Math.min(lt.max,Mn.ratio);if(i>=lt.max)return lt.max;let e=i;for(let t of Zt.levels)t<=i+.001&&(e=t);return e},hu=()=>le.relaxed?Math.max(1e3/60,le.refresh):le.refresh,zo=[];function ov(i,e=!1){if(!(i>2&&i<100)||(le.gaps.push(i),le.gaps.length>90&&le.gaps.shift(),e&&(zo.push(i),zo.length>30&&zo.shift()),le.gaps.length<30))return;let t=s=>[...s].sort((r,a)=>r-a)[Math.floor(s.length*.2)],n=zo.length>=10?Math.max(1e3/60,t(zo)):1e3/60;le.refresh=Math.min(1e3/30,n,Math.max(1e3/144,t(le.gaps)))}function ss(i,e=performance.now()){i=Math.min(i,Gn()),!(Math.abs(lt.draw-i)<.001)&&(lt.draw=i,jd(),Ot(),le.changed=e)}var av=i=>Zt.levels.filter(e=>e<=Math.min(i,Gn())+.001).pop()??Zt.levels[0],ur=()=>Zt.levels.find(i=>i>=Zt.least*Gn()-.001)??Gn();function lv(i,e,t=!0){if(le.on){if(e&&!t){le.movedAt=i,le.wasMoving||(ss(Math.max(ur(),Math.min(le.moving,Gn())),i),le.slow=0,le.gap=0,le.check=null,le.recent.length=0),le.goodSince=i,le.last=0,le.wasMoving=!0;return}if(e){if(le.movedAt=i,rv)ss(Math.min(rv,Gn()),i);else if(!le.wasMoving)ss(Math.max(ur(),Math.min(le.moving,Gn())),i),le.last=0,le.slow=0,le.gap=0,le.check=null,le.goodSince=i,le.recent.length=0;else if(le.last){let n=i-le.last,s=lt.draw;le.gap=le.gap?le.gap*.75+n*.25:n,le.recent.push(n>hu()*Zt.slow?1:0),le.recent.length>Zt.window&&le.recent.shift();let r=le.recent.reduce((l,c)=>l+c,0);le.check&&i-le.check.at>400&&(le.gap>le.check.before*.85&&(ss(le.check.from,i),le.floor=le.check.from,le.floorAt=i),le.check=null);let a=i-le.floorAt<Zt.ceiling?le.floor:0,o=hu();if(le.gap>o*Zt.slow&&r>=Zt.late){if(le.goodSince=i,++le.slow>=3&&i-le.changed>Zt.gap){let l=Math.min(av(s*Math.sqrt(o/le.gap)),Zt.levels[Math.max(0,Zt.levels.indexOf(av(s))-1)]),c=Math.max(ur(),a);if(!le.relaxed&&o<1e3/60-1&&l<ur()-.001){le.relaxed=!0,le.slow=0,le.last=i,le.wasMoving=e;return}s>c+.001&&(le.ceiling=s,le.ceilingAt=i,le.check={at:i,before:le.gap,from:s},ss(Math.max(c,l),i)),le.slow=0}}else{le.slow=0,i-le.ceilingAt>Zt.ceiling&&(le.ceiling=1/0);let l=Zt.levels.find(c=>c>s+.001&&c<=Gn()+.001);l&&l<le.ceiling&&i-le.goodSince>Zt.up&&i-le.changed>Zt.gap&&(ss(l,i),le.goodSince=i)}}le.moving=lt.draw,le.last=i}le.wasMoving=e}}function cv(i){return!le.on||i-le.movedAt<=Zt.still||Math.abs(lt.draw-Gn())<.001?!1:(ss(Gn(),i),!0)}var hv=()=>new Promise(i=>requestAnimationFrame(i)),uv=(i,e,t)=>Math.min(t,Math.max(e,i)),Vo=new Mt,ci=new Yr(16774378,2.4);ci.castShadow=!0;ci.shadow.mapSize.set(kn.shadow,kn.shadow);ci.shadow.bias=-.001;ci.shadow.normalBias=.04;Vo.add(ci,ci.target,new Xr(14542591,10129288,1.4));var fv={value:new ee(si.from,si.to)},Ff=new Gr({transparent:!0});Ff.onBeforeCompile=i=>{i.uniforms.uDisc=fv,i.vertexShader=i.vertexShader.replace("void main() {",`varying vec2 vAt;
void main() {
  vAt = position.xz;`),i.fragmentShader=i.fragmentShader.replace("void main() {",`uniform vec2 uDisc;
varying vec2 vAt;
void main() {`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
  gl_FragColor.a *= 1.0 - smoothstep(uDisc.x, uDisc.y, length(vAt));`)};var Nf=new we(wn.mesh.geometry,Ff);Nf.receiveShadow=!0;Nf.renderOrder=-1;var Df=new Gr({transparent:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),rs=new we(void 0,Df);rs.castShadow=rs.receiveShadow=!0;rs.matrixAutoUpdate=!1;var dr=new Xa(new Ct,new zr({color:2375807,transparent:!0,opacity:.5}));dr.matrixAutoUpdate=!1;Vo.add(Nf,rs,dr);var Fs=new Ya(new Ct,new Fn({transparent:!0,depthWrite:!1,uniforms:{uAppear:{value:0},uGrow:{value:0},uDot:{value:6},uHeight:{value:1},uDisc:fv},vertexShader:`
    attribute vec3 aColor;
    attribute float aRadius, aAlong, aOrder;
    uniform float uAppear, uGrow, uDot, uHeight;
    uniform vec2 uDisc;
    varying vec3 vColor;
    varying float vAlpha;
    void main() {
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      // (a little toward the eye: the dabs lie on the surface, not in it)
      mv.xyz -= normalize(mv.xyz) * 0.07;
      gl_Position = projectionMatrix * mv;
      float a = clamp(uAppear * 1.7 - aOrder * 0.7, 0.0, 1.0);
      float g = min(a, clamp(uGrow * 1.6 - aOrder * 0.6, 0.0, 1.0));
      float world = aRadius * projectionMatrix[1][1] * uHeight / -mv.z;
      float size = world, show = step(aAlong, g * 1.001) * step(0.0005, g);
      if (aAlong <= 0.0) {
        size = mix(uDot * (0.4 + 0.6 * a), max(world, uDot * 0.5), smoothstep(0.0, 0.25, g));
        show = step(0.001, a);
      }
      gl_PointSize = size;
      // (a point alone a little deeper than its stroke, so the pale ones read on the sheet)
      vColor = aAlong <= 0.0 ? aColor * mix(0.72, 1.0, smoothstep(0.0, 0.3, g)) : aColor;
      // (fading out with the floor, in a circle)
      vAlpha = show * (1.0 - smoothstep(uDisc.x, uDisc.y, length(position.xz)));
      if (show <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    }`,fragmentShader:`
    varying vec3 vColor;
    varying float vAlpha;
    void main() {
      float d = length(gl_PointCoord - 0.5) * 2.0;
      float a = smoothstep(1.0, 0.72, d) * vAlpha;
      if (a <= 0.003) discard;
      gl_FragColor = vec4(vColor, a * 0.92);
    }`}));Fs.frustumCulled=!1;Fs.renderOrder=2;Fs.visible=!1;Vo.add(Fs);var Qn={mesh:[1,1,.6],wire:[.5,.5,.5],shadow:[1,1,.6],appear:[0,0,1.3],grow:[0,0,2.2]},dv=0,dn={on:!1,stats:{triangles:0,strokes:0,dabs:0},onGathered:()=>{},plant(){rs.geometry=ue.model.geometry,dr.geometry.dispose(),dr.geometry=new Ka(ue.model.geometry),dn.stats.triangles=ue.model.geometry.index.count/3},setOn(i){dn.on=i,Ot()},warm(){let i=Ae.shadowMap.enabled,e=Ae.getRenderTarget();Ae.shadowMap.enabled=!0;let t=[Ae.compileAsync(Vo,Le)],n=new Mt,s=new Yr,r=new Oe(1,1);return s.castShadow=!0,n.add(s,new Xr,new we(rs.geometry,new Wr({side:$t}))),Ae.setRenderTarget(r),t.push(Ae.compileAsync(n,Le).finally(()=>r.dispose())),Ae.setRenderTarget(e),Ae.shadowMap.enabled=i,Promise.all(t)},aim(i,e){dv=i;let t=i>=1&&Fs.visible;if(Qn.mesh[1]=t?.07:1,Qn.wire[1]=i===0?.5:t?0:.5,Qn.shadow[1]=t?.45:1,Qn.appear[1]=i>=1?1:0,Qn.grow[1]=i>=2?1:0,!e)for(let n of Object.values(Qn))n[0]=n[1];Ot()},update(i){let e=!1;for(let t of Object.values(Qn)){if(t[0]===t[1])continue;let n=t[1]-t[0],s=i/t[2];t[0]=Math.abs(n)<=s?t[1]:t[0]+Math.sign(n)*s,e=!0}return e},render(){Df.opacity=Qn.mesh[0],dr.material.opacity=Qn.wire[0],dr.visible=Qn.wire[0]>.004,Bt.mesh.updateMatrixWorld();for(let s of[rs,dr])s.matrix.copy(Bt.mesh.matrixWorld),s.matrixWorldNeedsUpdate=!0;ci.shadow.intensity=Qn.shadow[0];let i=Fs.material.uniforms,e=Ae.getDrawingBufferSize(R1);i.uAppear.value=Qn.appear[0],i.uGrow.value=Qn.grow[0],i.uHeight.value=e.y,i.uDot.value=6.5*Ae.getPixelRatio(),Ff.color.set(Se.paperColor),Df.color.set(Se.paletteShade),rs.updateMatrixWorld();let{center:t,radius:n}=C1.setFromObject(rs).getBoundingSphere(P1);ci.position.copy(t).addScaledVector(Sn.uSun.value,n*2+1),ci.target.position.copy(t),ci.target.updateMatrixWorld(),Object.assign(ci.shadow.camera,{left:-n,right:n,top:n,bottom:-n,near:.1,far:n*4+2}),ci.shadow.camera.updateProjectionMatrix(),Ae.shadowMap.enabled=!0,Ae.setRenderTarget(null),Ae.setClearColor(Se.paperColor,1),Ae.clear(),Ae.render(Vo,Le),Ae.setClearColor(0,0),Ae.shadowMap.enabled=!1},async gather(){let i=++Lf;for(;!ue.sky||!wn.sky;)await hv();if(i!==Lf)return;let e={strokes:0,dabs:0},t=new qe(Se.paperColor).toArray(),n=[],s=[],r=[],a=[],o=[],l=performance.now();for(let u of[ue,wn]){let d=ma(u);va();let h=wi.info(u,d),p=Uh(),g=wi.strokeCount(u,d),v=u.paintOn,f=[],m=Object.create(v);m.sample=w=>{let A=v.sample(w);return f.push(A),A},m.dab=(w,A,x,T)=>({point:w.clone(),rw:A,ink:T,stroke:f.length-1});let M=Object.create(u);M.paintOn=m;let b=u===ue?Bt.mesh.matrixWorld:null,y=({u:w,v:A})=>{let x=uv(Math.floor(w*h.size),0,h.size-1),T=uv(Math.floor(A*h.size),0,h.size-1);return h.data[(T*h.size+x)*4]/255},_=w=>{let A=new Map;for(let x of w)(A.get(x.stroke)??A.set(x.stroke,[]).get(x.stroke)).push(x);return A};for(let w=0;w<g;w+=40){let[A,x]=wi.strokes(M,h,d,p,w,Math.min(g,w+40)),T=_(A);for(let[P,R]of _(x)){let D=y(f[P])>.5?R:T.get(P);if(!D)continue;let N=Math.random();D.forEach((L,O)=>{let F=b?L.point.applyMatrix4(b):L.point;n.push(F.x,F.y,F.z),s.push(...L.ink.map((U,z)=>t[z]*Math.exp(-U*Se.inkStrength))),r.push(L.rw*1.2),a.push(O/Math.max(1,D.length-1)),o.push(N)}),e.strokes++,e.dabs+=D.length}if(performance.now()-l>7){if(await hv(),i!==Lf)return;va(),l=performance.now()}}}let c=Fs.geometry;c.setAttribute("position",new St(n,3)),c.setAttribute("aColor",new St(s,3)),c.setAttribute("aRadius",new St(r,1)),c.setAttribute("aAlong",new St(a,1)),c.setAttribute("aOrder",new St(o,1)),Fs.visible=!0,Object.assign(dn.stats,e),dn.aim(dv,!1),dn.onGathered()}},R1=new ee,C1=new zt,P1=new yn,Lf=0;var Uf={least:2,hurried:.35,wait:250},I1=i=>1-(1-i)*(1-i),Ta={at:1,goal:{from:0,to:0,since:0,ms:0},least:Uf.least,setsOff:0,waiting:[],start(){this.at=0,this.setsOff=performance.now()+Uf.wait,Ki.drawn=0},toward(i,e=.4){let t=performance.now(),n=this.allowed(t);Object.assign(this.goal,{from:n,to:Math.max(n,Math.min(i,1)),since:t,ms:e*1e3})},allowed(i){let e=this.goal,t=e.ms>0?Math.min(Math.max((i-e.since)/e.ms,0),1):1;return e.from+(e.to-e.from)*I1(t)},hurry(){this.least=Uf.hurried},move(i,e){if(this.at>=1)return!1;if(e<this.setsOff)return!0;let t=Math.min(this.allowed(e),this.at+i/this.least);if(t<=this.at)return!0;if(this.at=t>1-1e-4?1:t,Ki.drawn=this.at,Ot(),this.at>=1)for(let n of this.waiting.splice(0))n();return!0},drawn(){return this.at>=1?Promise.resolve():new Promise(i=>this.waiting.push(i))}};var Ns=new Zh(Ae,ln,1),Wo=new Jh(Ae,ln),Us=new ru({renderer:Ae,sheet:ln,outline:Wo,light:Sn}),Ca=new tu(Ae,ua,ln),Wf=new iu(Ae,ua),du=new Qh(Ae,Po);du.track(wn.mesh,Sa.floor,{floor:!0});du.track(Bt.mesh,Sa.tree);Ca.strokes.layers=(i,e)=>du.markInto(i,e);var Os=new cu({renderer:Ae,camera:Le,canvas:sn,seen:ua,light:Sn,look:ji,radius:si.to,shows:i=>1-at.smoothstep(Math.hypot(i.x,i.z),si.from,si.to),blocked:i=>!!Xf(i)}),qo=Os.cursor,pv=new wt(-1,1,1,-1,0,1),Pa=new we(new mt(2,2),new Ye({glslVersion:$e,vertexShader:ft,fragmentShader:mg,uniforms:ln,depthTest:!1,depthWrite:!1}));Pa.frustumCulled=!1;var Sv=new Mt;Sv.add(wn.mesh,Bt.mesh);var qf=new jn({colorWrite:!1,side:bt}),Mv=()=>[Pa.material,qf,...Ca.materials(),...du.materials(),...Wf.materials(),...Os.materials()],wv=()=>Promise.all([Ns.warm(Le),Ki.warm(Le)]);function bv(){let i=Ae.getRenderTarget(),e=new Oe(1,1),t=Bt.mesh.material;Bt.mesh.material=qf,Ae.setRenderTarget(e);let n=Ae.compileAsync(Bt.mesh,Le);return Ae.setRenderTarget(i),Bt.mesh.material=t,n.finally(()=>e.dispose())}var Kt={pencil:!1,waiting:!1,laying:null};function Ev(){let i=new Mt;for(let e of[Pa.material,Ca.quad.material])i.add(Object.assign(new we(Pa.geometry,e),{frustumCulled:!1}));return Promise.all([Ki.warm(Le),Ae.compileAsync(i,Le)])}var fr={hz:1.1,damping:.32,presence:.12,shakeHz:3.5,shakeFor:1.2},L1=matchMedia("(prefers-reduced-motion: reduce)"),Vf={x:0,z:0,vx:0,vz:0,push:0,dir:new ee,q:new tn,over:!1,shakeT:1/0,shake:new ee,still:!0},Of=new C,mv=new tn,D1=new C,uu=new C;Bt.mesh.updateMatrix=function(){mv.multiplyQuaternions(Vf.q,this.quaternion),this.matrix.compose(this.position,mv,this.scale),this.matrixWorldNeedsUpdate=!0};function Xf(i){let e=ue.model?.geometry;if(!e)return null;e.boundingBox||e.computeBoundingBox();let t=e.boundingBox,n=Math.max(t.max.x-t.min.x,t.max.z-t.min.z)/2,s=i.origin,r=i.direction,a=Math.hypot(r.x,r.z)||1,o=Bt.mesh,l=ue.model.height*o.scale.y,c=n*o.scale.x;for(let u=1;u<=12;u++){let d=u/13*l,h=Math.abs(r.y)>.001?(o.position.y+d-s.y)/r.y:-1;if(Math.abs(r.y)<.25&&(h=((o.position.x-s.x)*r.x+(o.position.z-s.z)*r.z)/(a*a)),h<=0)continue;i.at(h,uu);let p=uu.y-o.position.y;if(p<0||p>l)continue;let g=uu.x-o.position.x,v=uu.z-o.position.z,f=Math.hypot(g,v);if(f>c*(1-p/l)*1.05)continue;let m=f/Math.max(c,.001);return{t:h,dir:new ee(r.x/a*.7-g/Math.max(f,1e-6)*m,r.z/a*.7-v/Math.max(f,1e-6)*m).normalize()}}return null}function F1(i,e){let t=Math.PI/180,n=e?Se.treePush*t:0,s=e&&!L1.matches?Se.treeShake*t:0;if(!n&&!s&&Vf.still)return!1;let r=qo,a=(n||s)&&r.over&&!r.held&&!r.touch?Xf(r.ray):null;Of.setFromMatrixColumn(Le.matrixWorld,0).setY(0).normalize();let o=r.px.x-r.from.x,l=2*Math.PI*fr.hz,c=l*l,u=2*fr.damping*l,d=1-Math.exp(-i/fr.presence),h=Vf,p=!0,g=!!a;g&&h.dir.copy(a.dir),g&&!h.over&&s&&h.shakeT>=fr.shakeFor&&(h.shake.set(Of.x,Of.z).multiplyScalar(o<0?-s:s),h.shakeT=0),h.over=g,h.push+=((g?1:0)-h.push)*d;let v=h.dir.x*n*h.push,f=h.dir.y*n*h.push;h.vx+=(c*(v-h.x)-u*h.vx)*i,h.vz+=(c*(f-h.z)-u*h.vz)*i,h.x+=h.vx*i,h.z+=h.vz*i,Math.hypot(h.x,h.z)>1e-5||Math.abs(h.vx)+Math.abs(h.vz)>1e-5||h.push>.001?p=!1:h.x=h.z=h.vx=h.vz=0;let m=h.x,M=h.z;if(h.shakeT<fr.shakeFor){h.shakeT+=i;let _=Math.max(1-h.shakeT/fr.shakeFor,0),w=Math.sin(2*Math.PI*fr.shakeHz*h.shakeT)*_*_;m+=h.shake.x*w,M+=h.shake.y*w,p=!1}let b=Math.hypot(m,M);b<1e-7?h.q.identity():h.q.setFromAxisAngle(D1.set(M/b,0,-m/b),b);let y=!(p&&h.still);return h.still=p,y}var gv=new ms,N1=new Ge,U1=new yn,O1=new Uint8Array(4),vv=1e-5,B1=60,Bf=0,k1=()=>Math.max(1,Math.round(1e3/B1/le.refresh-.25));function xv(){if(Kt.pencil){Ki.draw(Rs,Le,Nh,da),Ae.setRenderTarget(Zi),Ae.clear(),Ae.render(Pa,pv);return}va(),Zg();for(let t of zn)$g(t);Ki.draw(Rs,Le,Nh,da),Wo.prepare(Rs,Le,Nh),gv.setFromProjectionMatrix(N1.multiplyMatrices(Le.projectionMatrix,Le.matrixWorldInverse));let i=gv.intersectsSphere(U1.copy(Bt.mesh.geometry.boundingSphere).applyMatrix4(Bt.mesh.matrixWorld))?[Bt.mesh]:[];Ns.crispen(i,i.map(()=>1),[],Le),Ns.melt(i,i.map(()=>1),Le,Se),Ae.setRenderTarget(Zi),Ae.clear(),Ae.render(Pa,pv),Bt.mesh.visible=!1,Ae.render(Sv,Le),Bt.mesh.visible=!0,Wo.keepBehind(),Ns.layOn(Le,Se),Wo.thinEdges(),Wo.strokes(Le,Se),Us.draw(Le,Se);let e=Bt.mesh.material;Bt.mesh.material=qf,Ae.render(Bt.mesh,Le),Bt.mesh.material=e}var as=new zt,kf=new C;function H1(){as.setFromObject(Bt.mesh);let i=Math.max(as.max.y-as.min.y,.001),e=(as.min.x+as.max.x)/2,t=(as.min.z+as.max.z)/2,n=Mf;n.uTreeBase.value=as.min.y,n.uTreeTall.value=i,n.uTreeFrom.value=-.45*i,n.uCenter.value.set(e,t),n.uFloorTo.value=si.to,kf.set(e,as.min.y,t).project(Le),n.uFoot.value.set(kf.x*.5+.5,kf.y*.5+.5),n.uAspect.value=(sn.clientWidth||1)/(sn.clientHeight||1),Le.updateMatrixWorld(),n.uViewToScene.value.multiplyMatrices(Le.matrixWorld,Le.projectionMatrixInverse)}function yv(i,e){let t=Kt.pencil,n=Kt.laying;n&&!n.at&&(n.at=i,H1());let s=n?(i-n.at)/1e3:null;Ca.draw(Se,lt.max,Zi,{camera:Le,fresh:e,baubles:t?null:Us.layer,now:i,bare:t,laying:s}),window.__giftDraw&&window.__giftDraw(Ae,Le,t),n&&s>=wa.end&&(Kt.laying=null,n.done()),!t&&(Os.drawsUnder&&Os.draw(Se,Le,It.full,lt.max),Wf.draw(Se,Le,i,It.full,lt.max))}var Aa=0,Go=!1,_v=!1;function Tv(i,e=!1){let t=Aa?i-Aa:0;ov(t,Go),Go=!0;let n=Aa?Math.min(t/1e3,.1):1/60;Aa=i;let s=Kt.pencil&&Ta.move(n,i),r=n0();o0(n)&&(c0(),r=!0);let a=Lt.touch&&!dn.on&&!ri&&!Kt.pencil&&!Kt.laying,o=Os.update(Se,n,i,a),l=!Kt.pencil&&Us.update(Se,n,Le,Rs,a),c=F1(n,a);(l||c)&&(r=!0),r&&(Lt.dirty=!0);let u=r||s||o||l||c||Us.lit||qo.over&&qo.speed>1;if(dn.on){let M=dn.update(n);return(Lt.dirty||M||e)&&(Lt.dirty=!1,Go=!1,dn.render()),u||M}if(Kt.waiting)return(Lt.dirty||e)&&(Lt.dirty=!1,Go=!1,xv(),yv(i,!0)),u;let d=!1,h=h0();h&&(Lt.dirty=d=!0),u0(ri?1/0:h?0:Math.max(4,d0*le.refresh))&&(Lt.dirty=d=!0),f0(n)&&(Lt.dirty=d=!0);let p=r&&!d&&_v&&le.wasMoving&&le.on;if(lv(i,r,!d),_v=r&&!d,cv(i)&&(Lt.dirty=!0),p){let M=i-le.floorAt<Zt.ceiling?le.floor:0;Mn.moved({dt:n*1e3,late:le.gap>hu()*Zt.slow,lowest:lt.draw<=Math.max(ur(),M)+.001,full:lt.draw>=Gn()-.001,ratio:lt.draw})}Mn.tick(i,r)&&(Do(),Lt.dirty=!0);let g=!r&&!Kt.pencil&&!Kt.laying&&Mn.probing(i),v=g?performance.now():0;g&&(Le.position.x+=vv=-vv,Lt.dirty=!0);let f=Lt.dirty;f&&(Lt.dirty=!1,Go=!1,xv()),Bf++;let m=!Kt.pencil&&Wf.falling(Se);if((f||e||window.__giftBusy||Ca.settling||o||Kt.laying||m&&Bf>=k1())&&(Bf=0,yv(i,f)),g){let M=Ae.getContext();M.readPixels(0,0,1,1,M.RGBA,M.UNSIGNED_BYTE,O1),Mn.probed(performance.now()-v,lt.draw,d,ur())}return u||d||m||!!window.__giftBusy||Ca.settling||!!Kt.laying||xa()||Xh()||Mn.busy||rr().some(M=>M.live)||Os.drawsUnder||Math.abs(lt.draw-Gn())>.001}var Gf=!1,Yf={frames:0};function z1(i){Gf=!1,Yf.frames++,Tv(i)?bn():Aa=0}function bn(){Gf||!Lt.running||(Gf=!0,requestAnimationFrame(z1))}Lt.wake=bn;for(let i of["pointermove","pointerdown","pointerup","pointerleave","wheel"])sn.addEventListener(i,bn,{passive:!0});var V1=new mn(new C(0,1,0),0),Hf=new C,zf=new qi,Ra=null;document.addEventListener("pointerdown",i=>{if(i.target!==sn||i.pointerType!=="touch")return;if(Ra!==null){ct.enabled=!0,Ra=null;return}let e=sn.getBoundingClientRect();zf.setFromCamera(new ee((i.clientX-e.left)/e.width*2-1,1-(i.clientY-e.top)/e.height*2),Le);let t=Se.knockOn&&Lt.touch&&!dn.on&&!!zf.ray.intersectPlane(V1,Hf)&&Math.hypot(Hf.x,Hf.z)<si.to*.85&&!Xf(zf.ray);qo.dragging=!t,t&&(ct.enabled=!1,Ra=i.pointerId)},!0);var Av=i=>{i.pointerType==="touch"&&(i.pointerId===Ra&&(Ra=null),Ra===null&&(ct.enabled=!0),qo.dragging=!1)};document.addEventListener("pointerup",Av,!0);document.addEventListener("pointercancel",Av,!0);document.addEventListener("visibilitychange",()=>{Aa=0,document.hidden||bn()});sn.addEventListener("webglcontextlost",()=>{Lt.running=!1});ct.addEventListener("start",bn);function Rv(i){Lt.dirty=!0,Tv(performance.now(),!0),i.drawImage(sn,0,0,i.canvas.width,i.canvas.height)}kn.probe||(Mn.probe=null);Mn.onLevel=()=>{Do(),ss(Gn()),Lt.dirty=!0,bn()};var Iv=["baseForm","baseUneven","baseBlotch","sunAzimuth","sunElevation","wrap","inkStrength"],Lv=new Set([...Iv,"shade","deep","baseShade","baseDeep","baseSoft","tone","snow"]),Dv=new Set([...Iv,"cast","castShadow","castSoft"]),G1=new Set([...Lv,...Dv,"light","strokeAmount","strokeBusy","strokeWidth","strokeLength","strokeSwirl","strokeRandom","strokeRings","strokePigment","dryBrush"]),W1=new Set(["displace","treeDetail"]),Cv=new Map(Object.entries({paletteLight:"light",paletteShade:"shade",paletteDeep:"deep",paletteCast:"cast"})),Pv=new Map(Object.entries(lp).flatMap(([i,e])=>e.map(t=>[ks(i,t),[i,t]])));function Fv(i){if(Pv.has(i)){let[e,t]=Pv.get(i);return[zn.filter(n=>n.part===e),t]}return Cv.has(i)?[zn,Cv.get(i)]:i==="treeTone"?[[ue],"tone"]:i==="floorCover"||i.startsWith("floorSnow")||["floorDrift","floorFront","floorSizeVary","floorStretch","floorTurn","floorSoft","floorRagged","floorRaggedSize","floorRim"].includes(i)?[[wn],"snow"]:i==="strokeRings"?[[wn],i]:[zn,i]}function $f(i){if(i==="treePush"||i==="treeShake"||i.startsWith("peeSound")||(Do(),Ot(),i==="sunAzimuth"||i==="sunElevation"))return;if(Vg.has(i))return Mn.set();if(j0.has(i))return Us.set(Se,i);if(sv.has(i))return Os.set(Se,i);if(D0.has(i)||B0.has(i)||i==="outlineHidden"||i.startsWith("melt")||/^tree(Pencil|Outline)/.test(i))return;Ch(),i==="focalLength"&&of();let[e,t]=Fv(i);if(Lv.has(t)||Dv.has(t))for(let n of e)pt.preview.add(n)}function Nv(i){if(i.startsWith("peeSound")||i==="sunAzimuth"||i==="sunElevation")return;let[e,t]=Fv(i);if(G1.has(t))for(let n of e)pt.full.add(n);if(W1.has(t)&&(pt.shape=!0),i==="treeHeight"&&ue.model.height!==Se.treeHeight){Dh(ue.source),Ns.fit(ue.model.arrays.position),dn.plant(),pt.shape=!0;for(let n of zn)pt.full.add(n)}Ot()}function Uv(i){for(let[e,t]of Object.entries(i))Se[e]!==t&&(Se[e]=t,$f(e))}var jf=.5,fu=null;async function MP(i=()=>{},{pencil:e=!1,onPencil:t=()=>{}}={}){let n=(c,u)=>{i(c,u),e&&Ta.toward((c-jf)/(1-jf),u)},s=[xh(Ae,Le,"display",[...Sg(),...Mv()]),wv(),xh(Ae,Le,"painter")];Ph(),new ResizeObserver(()=>{Ph(),bn()}).observe(sn);let r=()=>matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`).addEventListener("change",()=>{Ph(),bn(),r()},{once:!0});r(),n(.15),ue.source=await Eo.tree,n(.35),Dh(ue.source),s.push(bv()),Ns.fit(ue.model.arrays.position),dn.plant(),zg(await Eo.photos),n(jf),Ch(),lf(hf(innerWidth,innerHeight)),e&&(await Ev(),Object.assign(Kt,{pencil:!0,waiting:!0}),Ta.start(),Lt.running=!0,Ot(),bn(),await new Promise(c=>requestAnimationFrame(()=>requestAnimationFrame(c))),t());let a=await Eo.manifest,o=await Eo.pictures,l=await mf(a,o);for(l&&(fu={manifest:a,pictures:o}),n(.75,l?.4:6),ri||dn.gather(),l||s.push(xh(Ae,Le,"brush",Ig()),Promise.resolve().then(()=>ue.model.prepare())),Kt.waiting=!1,Lt.running=!0,bn(),await Promise.all(s),n(.9);xa()||!Ae.info.programs.every(c=>c.isReady());)await new Promise(c=>requestAnimationFrame(c));return e&&(Ta.toward(1,.4),bn()),e||Ov(),q1}var Ov=()=>{ri||setTimeout(()=>dn.warm(),1500)},q1={P:Se,camera:Le,controls:ct,canvas:sn,renderer:Ae,quality:Mn,plain:dn,baubles:Us,ratio:lt,set:Uv,changed:$f,finished:Nv,redraw:Ot,pending:xa,capture:Rv,reveal:()=>new Promise(i=>{Kt.pencil=!1,Kt.laying={at:0,done:i},Ot(),bn(),Ov()}),endReveal:()=>{let i=Kt.laying;i&&(Kt.laying=null,i.done(),Ot(),bn())},frame:()=>lf(hf(innerWidth,innerHeight)),classOf:()=>cf(innerWidth,innerHeight),gather:()=>dn.gather(),restoreBake:async(i=()=>!0)=>{if(!fu)return!1;for(;xa()||rr().some(e=>e.live);)if(await new Promise(e=>requestAnimationFrame(e)),!i())return!0;return i()&&(await mf(fu.manifest,fu.pictures),bn()),!0},touch:i=>{Lt.touch!==i&&(Lt.touch=i,bn())},wake:bn,frames:()=>Yf.frames};window.__T={Wc,Mt,we,Vr,mt,Gr,jn,Yr,Xr,vn,Ws,C,qe,Ct,ot};export{Ta as pen,q1 as scene,MP as start};
