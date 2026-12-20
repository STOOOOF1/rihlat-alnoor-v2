(()=>{var qd=0,qh=1,$d=2;var Ts=1,Yd=2,vr=3,is=0,ui=1,Ne=2,In=0,br=1,Be=2,$h=3,Yh=4,Zd=5;var As=100,jd=101,Jd=102,Kd=103,Qd=104,tf=200,ef=201,nf=202,sf=203,Zh=204,jh=205,rf=206,af=207,of=208,lf=209,cf=210,hf=211,uf=212,df=213,ff=214,Ho=0,Go=1,Vo=2,ir=3,Wo=4,Xo=5,qo=6,$o=7,Jh=0,pf=1,mf=2,dn=0,La=1,Da=2,Na=3,Rs=4,Ua=5,Fa=6,Oa=7;var Kh=300,Cs=301,Mr=302,Sl=303,wl=304,nr=1e3,ln=1001,Yo=1002,ni=1003,gf=1004;var za=1005;var ci=1006,El=1007;var Ln=1008;var xi=1009,Qh=1010,tu=1011,Sr=1012,Tl=1013,en=1014,$i=1015,Ze=1016,Al=1017,Rl=1018,Ps=1020,eu=35902,iu=35899,nu=1021,su=1022,nn=1023,Cn=1026,Dn=1027,wr=1028,Cl=1029,ns=1030,Pl=1031;var Il=1033,Ba=33776,ka=33777,Ha=33778,Ga=33779,Ll=35840,Dl=35841,Nl=35842,Ul=35843,Fl=36196,Ol=37492,zl=37496,Bl=37488,kl=37489,Va=37490,Hl=37491,Gl=37808,Vl=37809,Wl=37810,Xl=37811,ql=37812,$l=37813,Yl=37814,Zl=37815,jl=37816,Jl=37817,Kl=37818,Ql=37819,tc=37820,ec=37821,ic=36492,nc=36494,sc=36495,rc=36283,ac=36284,Wa=36285,oc=36286;var jr=2300,Zo=2301,Bo=2302,Nh=2303,Uh=2400,Fh=2401,Oh=2402;var xf=3200;var lc=0,yf=1,Nn="",$e="srgb",Jr="srgb-linear",Kr="linear",oe="srgb";var ko=7680;var _f=519,vf=512,bf=513,Mf=514,ru=515,Sf=516,wf=517,au=518,ou=519,lu=35044;var cu="300 es",qi=2e3,sr=2001;function cm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function hm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Qr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ef(){let s=Qr("canvas");return s.style.display="block",s}var sd={},rr=null;function ta(...s){let t="THREE."+s.shift();rr?rr("log",t,...s):console.log(t,...s)}function Tf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function zt(...s){s=Tf(s);let t="THREE."+s.shift();if(rr)rr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Vt(...s){s=Tf(s);let t="THREE."+s.shift();if(rr)rr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Xr(...s){let t=s.join(" ");t in sd||(sd[t]=!0,zt(...s))}function Af(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Rf={[Ho]:Ho,[Vo]:qo,[Wo]:Wo,[ir]:Xo,[Go]:Go,[qo]:Vo,[$o]:$o,[Xo]:ir},cn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},pi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rd=1234567,qr=Math.PI/180,ar=180/Math.PI;function Un(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pi[s&255]+pi[s>>8&255]+pi[s>>16&255]+pi[s>>24&255]+"-"+pi[t&255]+pi[t>>8&255]+"-"+pi[t>>16&15|64]+pi[t>>24&255]+"-"+pi[e&63|128]+pi[e>>8&255]+"-"+pi[e>>16&255]+pi[e>>24&255]+pi[i&255]+pi[i>>8&255]+pi[i>>16&255]+pi[i>>24&255]).toLowerCase()}function Jt(s,t,e){return Math.max(t,Math.min(e,s))}function hu(s,t){return(s%t+t)%t}function um(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function dm(s,t,e){return s!==t?(e-s)/(t-s):0}function $r(s,t,e){return(1-e)*s+e*t}function fm(s,t,e,i){return $r(s,t,1-Math.exp(-e*i))}function pm(s,t=1){return t-Math.abs(hu(s,t*2)-t)}function mm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function gm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function xm(s,t){return s+Math.floor(Math.random()*(t-s+1))}function ym(s,t){return s+Math.random()*(t-s)}function _m(s){return s*(.5-Math.random())}function vm(s){s!==void 0&&(rd=s);let t=rd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bm(s){return s*qr}function Mm(s){return s*ar}function Sm(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function wm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function uu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Em(s,t,e,i,n){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),m=a((i-t)/2);switch(n){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*m,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*m,o*c);break;case"ZYZ":s.set(l*m,l*f,o*h,o*c);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function cc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function du(s,t){if(t.constructor===Float32Array)return s;let e=cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function fu(s,t){if(t.constructor===Float32Array)return s;let e=cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var hc={DEG2RAD:qr,RAD2DEG:ar,generateUUID:Un,clamp:Jt,euclideanModulo:hu,mapLinear:um,inverseLerp:dm,lerp:$r,damp:fm,pingpong:pm,smoothstep:mm,smootherstep:gm,randInt:xm,randFloat:ym,randFloatSpread:_m,seededRandom:vm,degToRad:bm,radToDeg:Mm,isPowerOfTwo:Sm,ceilPowerOfTwo:wm,floorPowerOfTwo:uu,setQuaternionFromProperEuler:Em,normalize:fu,denormalize:du},_u=class _u{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_u.prototype.isVector2=!0;var at=_u,Ri=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==m){let p=l*d+c*f+h*m+u*x;p<0&&(d=-d,f=-f,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){let y=Math.acos(p),M=Math.sin(y);g=Math.sin(g*y)/M,o=Math.sin(o*y)/M,l=l*g+d*o,c=c*g+f*o,h=h*g+m*o,u=u*g+x*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+m*o,u=u*g+x*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-o*f,t[e+2]=c*m+h*f+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},vu=class vu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ad.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ad.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ch.copy(this).projectOnVector(t),this.sub(ch)}reflect(t){return this.sub(ch.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vu.prototype.isVector3=!0;var L=vu,ch=new L,ad=new Ri,bu=class bu{constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],x=n[0],p=n[3],g=n[6],y=n[1],M=n[4],v=n[7],T=n[2],S=n[5],_=n[8];return r[0]=a*x+o*y+l*T,r[3]=a*p+o*M+l*S,r[6]=a*g+o*v+l*_,r[1]=c*x+h*y+u*T,r[4]=c*p+h*M+u*S,r[7]=c*g+h*v+u*_,r[2]=d*x+f*y+m*T,r[5]=d*p+f*M+m*S,r[8]=d*g+f*v+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=e*u+i*d+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=d*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Xr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hh.makeScale(t,e)),this}rotate(t){return Xr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hh.makeRotation(-t)),this}translate(t,e){return Xr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};bu.prototype.isMatrix3=!0;var Wt=bu,hh=new Wt,od=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ld=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tm(){let s={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===oe&&(n.r=Rn(n.r),n.g=Rn(n.g),n.b=Rn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===oe&&(n.r=tr(n.r),n.g=tr(n.g),n.b=tr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Nn?Kr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Jr]:{primaries:t,whitePoint:i,transfer:Kr,toXYZ:od,fromXYZ:ld,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:i,transfer:oe,toXYZ:od,fromXYZ:ld,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),s}var Qt=Tm();function Rn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function tr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Fs,jo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Fs===void 0&&(Fs=Qr("canvas")),Fs.width=t.width,Fs.height=t.height;let n=Fs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Fs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Rn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Rn(e[i]/255)*255):e[i]=Rn(e[i]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Am=0,or=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Un(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(uh(n[a].image)):r.push(uh(n[a]))}else r=uh(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function uh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?jo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var Rm=0,dh=new L,Si=class s extends cn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=ln,n=ln,r=ci,a=Ln,o=nn,l=xi,c=s.DEFAULT_ANISOTROPY,h=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Un(),this.name="",this.source=new or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dh).x}get height(){return this.source.getSize(dh).y}get depth(){return this.source.getSize(dh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nr:t.x=t.x-Math.floor(t.x);break;case ln:t.x=t.x<0?0:1;break;case Yo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nr:t.y=t.y-Math.floor(t.y);break;case ln:t.y=t.y<0?0:1;break;case Yo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Si.DEFAULT_IMAGE=null;Si.DEFAULT_MAPPING=Kh;Si.DEFAULT_ANISOTROPY=1;var Mu=class Mu{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(f+1)/2,T=(g+1)/2,S=(h+d)/4,_=(u+x)/4,b=(m+p)/4;return M>v&&M>T?M<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(M),n=S/i,r=_/i):v>T?v<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(v),i=S/n,r=b/n):T<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(T),i=_/r,n=b/r),this.set(i,n,r,e),this}let y=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Mu.prototype.isVector4=!0;var xe=Mu,Jo=class extends cn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Si({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ci,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new or(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ze=class extends Jo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ea=class extends Si{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ni,this.minFilter=ni,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ko=class extends Si{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ni,this.minFilter=ni,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ml=class Ml{constructor(t,e,i,n,r,a,o,l,c,h,u,d,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,d,f,m,x,p)}set(t,e,i,n,r,a,o,l,c,h,u,d,f,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ml().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),a=1/Os.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d+x*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cm,t,Pm)}lookAt(t,e,i){let n=this.elements;return Ii.subVectors(t,e),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),qn.crossVectors(i,Ii),qn.lengthSq()===0&&(Math.abs(i.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),qn.crossVectors(i,Ii)),qn.normalize(),lo.crossVectors(Ii,qn),n[0]=qn.x,n[4]=lo.x,n[8]=Ii.x,n[1]=qn.y,n[5]=lo.y,n[9]=Ii.y,n[2]=qn.z,n[6]=lo.z,n[10]=Ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],x=i[6],p=i[10],g=i[14],y=i[3],M=i[7],v=i[11],T=i[15],S=n[0],_=n[4],b=n[8],P=n[12],A=n[1],C=n[5],N=n[9],D=n[13],R=n[2],U=n[6],O=n[10],B=n[14],V=n[3],G=n[7],J=n[11],k=n[15];return r[0]=a*S+o*A+l*R+c*V,r[4]=a*_+o*C+l*U+c*G,r[8]=a*b+o*N+l*O+c*J,r[12]=a*P+o*D+l*B+c*k,r[1]=h*S+u*A+d*R+f*V,r[5]=h*_+u*C+d*U+f*G,r[9]=h*b+u*N+d*O+f*J,r[13]=h*P+u*D+d*B+f*k,r[2]=m*S+x*A+p*R+g*V,r[6]=m*_+x*C+p*U+g*G,r[10]=m*b+x*N+p*O+g*J,r[14]=m*P+x*D+p*B+g*k,r[3]=y*S+M*A+v*R+T*V,r[7]=y*_+M*C+v*U+T*G,r[11]=y*b+M*N+v*O+T*J,r[15]=y*P+M*D+v*B+T*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],p=t[11],g=t[15],y=l*f-c*d,M=o*f-c*u,v=o*d-l*u,T=a*f-c*h,S=a*d-l*h,_=a*u-o*h;return e*(x*y-p*M+g*v)-i*(m*y-p*T+g*S)+n*(m*M-x*T+g*_)-r*(m*v-x*S+p*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],p=t[14],g=t[15],y=e*o-i*a,M=e*l-n*a,v=e*c-r*a,T=i*l-n*o,S=i*c-r*o,_=n*c-r*l,b=h*x-u*m,P=h*p-d*m,A=h*g-f*m,C=u*p-d*x,N=u*g-f*x,D=d*g-f*p,R=y*D-M*N+v*C+T*A-S*P+_*b;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/R;return t[0]=(o*D-l*N+c*C)*U,t[1]=(n*N-i*D-r*C)*U,t[2]=(x*_-p*S+g*T)*U,t[3]=(d*S-u*_-f*T)*U,t[4]=(l*A-a*D-c*P)*U,t[5]=(e*D-n*A+r*P)*U,t[6]=(p*v-m*_-g*M)*U,t[7]=(h*_-d*v+f*M)*U,t[8]=(a*N-o*A+c*b)*U,t[9]=(i*A-e*N-r*b)*U,t[10]=(m*S-x*v+g*y)*U,t[11]=(u*v-h*S-f*y)*U,t[12]=(o*P-a*C-l*b)*U,t[13]=(e*C-i*P+n*b)*U,t[14]=(x*M-m*T-p*y)*U,t[15]=(h*T-u*M+d*y)*U,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,x=a*h,p=a*u,g=o*u,y=l*c,M=l*h,v=l*u,T=i.x,S=i.y,_=i.z;return n[0]=(1-(x+g))*T,n[1]=(f+v)*T,n[2]=(m-M)*T,n[3]=0,n[4]=(f-v)*S,n[5]=(1-(d+g))*S,n[6]=(p+y)*S,n[7]=0,n[8]=(m+M)*_,n[9]=(p-y)*_,n[10]=(1-(d+x))*_,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Os.set(n[0],n[1],n[2]).length(),o=Os.set(n[4],n[5],n[6]).length(),l=Os.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Zi.copy(this);let c=1/a,h=1/o,u=1/l;return Zi.elements[0]*=c,Zi.elements[1]*=c,Zi.elements[2]*=c,Zi.elements[4]*=h,Zi.elements[5]*=h,Zi.elements[6]*=h,Zi.elements[8]*=u,Zi.elements[9]*=u,Zi.elements[10]*=u,e.setFromRotationMatrix(Zi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=qi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===qi)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===sr)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=qi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===qi)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===sr)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ml.prototype.isMatrix4=!0;var se=Ml,Os=new L,Zi=new se,Cm=new L(0,0,0),Pm=new L(1,1,1),qn=new L,lo=new L,Ii=new L,cd=new se,hd=new Ri,Di=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return cd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hd.setFromEuler(this),this.setFromQuaternion(hd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var ia=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Im=0,ud=new L,zs=new Ri,Mn=new se,co=new L,Nr=new L,Lm=new L,Dm=new Ri,dd=new L(1,0,0),fd=new L(0,1,0),pd=new L(0,0,1),md={type:"added"},Nm={type:"removed"},Bs={type:"childadded",child:null},fh={type:"childremoved",child:null},Ye=class s extends cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new Di,i=new Ri,n=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new se},normalMatrix:{value:new Wt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(dd,t)}rotateY(t){return this.rotateOnAxis(fd,t)}rotateZ(t){return this.rotateOnAxis(pd,t)}translateOnAxis(t,e){return ud.copy(t).applyQuaternion(this.quaternion),this.position.add(ud.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dd,t)}translateY(t){return this.translateOnAxis(fd,t)}translateZ(t){return this.translateOnAxis(pd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?co.copy(t):co.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(Nr,co,this.up):Mn.lookAt(co,Nr,this.up),this.quaternion.setFromRotationMatrix(Mn),n&&(Mn.extractRotation(n.matrixWorld),zs.setFromRotationMatrix(Mn),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(md),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nm),fh.child=t,this.dispatchEvent(fh),fh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(md),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,t,Lm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,Dm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ye.DEFAULT_UP=new L(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gt=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Um={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Um)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Gt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},ho={h:0,s:0,l:0};function ph(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var st=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Qt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Qt.workingColorSpace){if(t=hu(t,1),e=Jt(e,0,1),i=Jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ph(a,r,t+1/3),this.g=ph(a,r,t),this.b=ph(a,r,t-1/3)}return Qt.colorSpaceToWorking(this,n),this}setStyle(t,e=$e){function i(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let i=Cf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rn(t.r),this.g=Rn(t.g),this.b=Rn(t.b),this}copyLinearToSRGB(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return Qt.workingToColorSpace(mi.copy(this),t),Math.round(Jt(mi.r*255,0,255))*65536+Math.round(Jt(mi.g*255,0,255))*256+Math.round(Jt(mi.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(mi.copy(this),e);let i=mi.r,n=mi.g,r=mi.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(mi.copy(this),e),t.r=mi.r,t.g=mi.g,t.b=mi.b,t}getStyle(t=$e){Qt.workingToColorSpace(mi.copy(this),t);let e=mi.r,i=mi.g,n=mi.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL($n),this.setHSL($n.h+t,$n.s+e,$n.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL($n),t.getHSL(ho);let i=$r($n.h,ho.h,e),n=$r($n.s,ho.s,e),r=$r($n.l,ho.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mi=new st;st.NAMES=Cf;var na=class s{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new st(t),this.near=e,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},sa=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ji=new L,Sn=new L,mh=new L,wn=new L,ks=new L,Hs=new L,gd=new L,gh=new L,xh=new L,yh=new L,_h=new xe,vh=new xe,bh=new xe,An=class s{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),ji.subVectors(t,e),n.cross(ji);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){ji.subVectors(n,e),Sn.subVectors(i,e),mh.subVectors(t,e);let a=ji.dot(ji),o=ji.dot(Sn),l=ji.dot(mh),c=Sn.dot(Sn),h=Sn.dot(mh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wn.x),l.addScaledVector(a,wn.y),l.addScaledVector(o,wn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return _h.setScalar(0),vh.setScalar(0),bh.setScalar(0),_h.fromBufferAttribute(t,e),vh.fromBufferAttribute(t,i),bh.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(_h,r.x),a.addScaledVector(vh,r.y),a.addScaledVector(bh,r.z),a}static isFrontFacing(t,e,i,n){return ji.subVectors(i,e),Sn.subVectors(t,e),ji.cross(Sn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ji.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),ji.cross(Sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;ks.subVectors(n,i),Hs.subVectors(r,i),gh.subVectors(t,i);let l=ks.dot(gh),c=Hs.dot(gh);if(l<=0&&c<=0)return e.copy(i);xh.subVectors(t,n);let h=ks.dot(xh),u=Hs.dot(xh);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(ks,a);yh.subVectors(t,r);let f=ks.dot(yh),m=Hs.dot(yh);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Hs,o);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return gd.subVectors(r,n),o=(u-h)/(u-h+(f-m)),e.copy(n).addScaledVector(gd,o);let g=1/(p+x+d);return a=x*g,o=d*g,e.copy(i).addScaledVector(ks,a).addScaledVector(Hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ji.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ji.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ji.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ji):Ji.fromBufferAttribute(r,a),Ji.applyMatrix4(t.matrixWorld),this.expandByPoint(Ji);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),uo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),uo.copy(i.boundingBox)),uo.applyMatrix4(t.matrixWorld),this.union(uo)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ji),Ji.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ur),fo.subVectors(this.max,Ur),Gs.subVectors(t.a,Ur),Vs.subVectors(t.b,Ur),Ws.subVectors(t.c,Ur),Yn.subVectors(Vs,Gs),Zn.subVectors(Ws,Vs),gs.subVectors(Gs,Ws);let e=[0,-Yn.z,Yn.y,0,-Zn.z,Zn.y,0,-gs.z,gs.y,Yn.z,0,-Yn.x,Zn.z,0,-Zn.x,gs.z,0,-gs.x,-Yn.y,Yn.x,0,-Zn.y,Zn.x,0,-gs.y,gs.x,0];return!Mh(e,Gs,Vs,Ws,fo)||(e=[1,0,0,0,1,0,0,0,1],!Mh(e,Gs,Vs,Ws,fo))?!1:(po.crossVectors(Yn,Zn),e=[po.x,po.y,po.z],Mh(e,Gs,Vs,Ws,fo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ji).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ji).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},En=[new L,new L,new L,new L,new L,new L,new L,new L],Ji=new L,uo=new hn,Gs=new L,Vs=new L,Ws=new L,Yn=new L,Zn=new L,gs=new L,Ur=new L,fo=new L,po=new L,xs=new L;function Mh(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){xs.fromArray(s,r);let o=n.x*Math.abs(xs.x)+n.y*Math.abs(xs.y)+n.z*Math.abs(xs.z),l=t.dot(xs),c=e.dot(xs),h=i.dot(xs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ve=new L,mo=new at,Fm=0,Ee=class extends cn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=lu,this.updateRanges=[],this.gpuType=$i,this.version=0,this._normalizationScale=t!==void 0?cc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)mo.fromBufferAttribute(this,e),mo.applyMatrix3(t),this.setXY(e,mo.x,mo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):du(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fu(t,this.array)}};var ra=class extends Ee{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var aa=class extends Ee{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var kt=class extends Ee{constructor(t,e,i){super(new Float32Array(t),e,i)}},Om=new hn,Fr=new L,Sh=new L,un=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Om.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fr.subVectors(t,this.center);let e=Fr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Fr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fr.copy(t.center).add(Sh)),this.expandByPoint(Fr.copy(t.center).sub(Sh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zm=0,Xi=new se,wh=new Ye,Xs=new L,Li=new hn,Or=new hn,ii=new L,ce=class s extends cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cm(t)?aa:ra)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Wt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xi.makeRotationFromQuaternion(t),this.applyMatrix4(Xi),this}rotateX(t){return Xi.makeRotationX(t),this.applyMatrix4(Xi),this}rotateY(t){return Xi.makeRotationY(t),this.applyMatrix4(Xi),this}rotateZ(t){return Xi.makeRotationZ(t),this.applyMatrix4(Xi),this}translate(t,e,i){return Xi.makeTranslation(t,e,i),this.applyMatrix4(Xi),this}scale(t,e,i){return Xi.makeScale(t,e,i),this.applyMatrix4(Xi),this}lookAt(t){return wh.lookAt(t),wh.updateMatrix(),this.applyMatrix4(wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new kt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Li.setFromBufferAttribute(r),this.morphTargetsRelative?(ii.addVectors(this.boundingBox.min,Li.min),this.boundingBox.expandByPoint(ii),ii.addVectors(this.boundingBox.max,Li.max),this.boundingBox.expandByPoint(ii)):(this.boundingBox.expandByPoint(Li.min),this.boundingBox.expandByPoint(Li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(Li.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Or.setFromBufferAttribute(o),this.morphTargetsRelative?(ii.addVectors(Li.min,Or.min),Li.expandByPoint(ii),ii.addVectors(Li.max,Or.max),Li.expandByPoint(ii)):(Li.expandByPoint(Or.min),Li.expandByPoint(Or.max))}Li.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)ii.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(ii));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ii.fromBufferAttribute(o,c),l&&(Xs.fromBufferAttribute(t,c),ii.add(Xs)),n=Math.max(n,i.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ee(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new L,l[P]=new L;let h=new L,u=new L,d=new L,f=new at,m=new at,x=new at,p=new L,g=new L;function y(P,A,C){c[P]=c[A]=c[C]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,C),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,A),x.fromBufferAttribute(r,C),u.sub(h),d.sub(h),m.sub(f),x.sub(f);let N=1/(m.x*x.y-x.x*m.y);isFinite(N)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(N),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(N),o[P].add(p),o[A].add(p),o[C].add(p),l[P].add(g),l[A].add(g),l[C].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,A=M.length;P<A;++P){let C=M[P],N=C.start,D=C.count;for(let R=N,U=N+D;R<U;R+=3)y(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let v=new L,T=new L,S=new L,_=new L;function b(P){S.fromBufferAttribute(n,P),_.copy(S);let A=o[P];v.copy(A),v.sub(S.multiplyScalar(S.dot(A))).normalize(),T.crossVectors(_,A);let N=T.dot(l[P])<0?-1:1;a.setXYZW(P,v.x,v.y,v.z,N)}for(let P=0,A=i.count;P<A;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);n.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ii.fromBufferAttribute(t,e),ii.normalize(),t.setXYZ(e,ii.x,ii.y,ii.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new Ee(d,h,u)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},oa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=lu,this.updateRanges=[],this.version=0,this.uuid=Un()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=xd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=xd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function xd(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Un()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Mi=new L,cr=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?cc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Mi.fromBufferAttribute(this,e),Mi.applyMatrix4(t),this.setXYZ(e,Mi.x,Mi.y,Mi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Mi.fromBufferAttribute(this,e),Mi.applyNormalMatrix(t),this.setXYZ(e,Mi.x,Mi.y,Mi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Mi.fromBufferAttribute(this,e),Mi.transformDirection(t),this.setXYZ(e,Mi.x,Mi.y,Mi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ta("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ta("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):du(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fu(t,this.data.array)}},Eh=new L,Bm=new L,km=new Wt,Ki=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Eh.subVectors(i,e).cross(Bm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Eh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||km.getNormalMatrix(t),n=this.coplanarPoint(Eh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Hm=0,Qi=class extends cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Un(),this.name="",this.type="Material",this.blending=br,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zh,this.blendDst=jh,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ko,this.stencilZFail=ko,this.stencilZPass=ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new st().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ki().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new at().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ci=class extends Qi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qs,zr=new L,$s=new L,Ys=new L,Zs=new at,Br=new at,Pf=new se,go=new L,kr=new L,xo=new L,yd=new at,Th=new at,_d=new at,Ni=class extends Ye{constructor(t=new Ci){if(super(),this.isSprite=!0,this.type="Sprite",qs===void 0){qs=new ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new oa(e,5);qs.setIndex([0,1,2,0,2,3]),qs.setAttribute("position",new cr(i,3,0,!1)),qs.setAttribute("uv",new cr(i,2,3,!1))}this.geometry=qs,this.material=t,this.center=new at(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Vt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$s.setFromMatrixScale(this.matrixWorld),Pf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ys.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$s.multiplyScalar(-Ys.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let a=this.center;yo(go.set(-.5,-.5,0),Ys,a,$s,n,r),yo(kr.set(.5,-.5,0),Ys,a,$s,n,r),yo(xo.set(.5,.5,0),Ys,a,$s,n,r),yd.set(0,0),Th.set(1,0),_d.set(1,1);let o=t.ray.intersectTriangle(go,kr,xo,!1,zr);if(o===null&&(yo(kr.set(-.5,.5,0),Ys,a,$s,n,r),Th.set(0,1),o=t.ray.intersectTriangle(go,xo,kr,!1,zr),o===null))return;let l=t.ray.origin.distanceTo(zr);l<t.near||l>t.far||e.push({distance:l,point:zr.clone(),uv:An.getInterpolation(zr,go,kr,xo,yd,Th,_d,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function yo(s,t,e,i,n,r){Zs.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(Br.x=r*Zs.x-n*Zs.y,Br.y=n*Zs.x+r*Zs.y):Br.copy(Zs),s.copy(t),s.x+=Br.x,s.y+=Br.y,s.applyMatrix4(Pf)}var Tn=new L,Ah=new L,_o=new L,vo=new L,hr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Ah.copy(t).add(e).multiplyScalar(.5),_o.copy(e).sub(t).normalize(),vo.copy(this.origin).sub(Ah);let r=t.distanceTo(e)*.5,a=-this.direction.dot(_o),o=vo.dot(this.direction),l=-vo.dot(_o),c=vo.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Ah).addScaledVector(_o,d),f}intersectSphere(t,e){if(t.radius<0)return null;Tn.subVectors(t.center,this.origin);let i=Tn.dot(this.direction),n=Tn.dot(Tn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,m=e.x-a.x,x=e.y-a.y,p=e.z-a.z,g=i.x-a.x,y=i.y-a.y,M=i.z-a.z,v=Math.abs(l),T=Math.abs(c),S=Math.abs(h),_,b,P,A,C,N,D,R,U,O,B,V;if(v>=T&&v>=S?(P=l,N=u,U=m,V=g,l>=0?(_=c,b=h,A=d,C=f,D=x,R=p,O=y,B=M):(_=h,b=c,A=f,C=d,D=p,R=x,O=M,B=y)):T>=S?(P=c,N=d,U=x,V=y,c>=0?(_=h,b=l,A=f,C=u,D=p,R=m,O=M,B=g):(_=l,b=h,A=u,C=f,D=m,R=p,O=g,B=M)):(P=h,N=f,U=p,V=M,h>=0?(_=l,b=c,A=u,C=d,D=m,R=x,O=g,B=y):(_=c,b=l,A=d,C=u,D=x,R=m,O=y,B=g)),P===0)return null;let G=_/P,J=b/P,k=1/P,nt=A-G*N,Et=C-J*N,Z=D-G*U,mt=R-J*U,_t=O-G*V,Lt=B-J*V,St=_t*mt-Lt*Z,$t=nt*Lt-Et*_t,He=Z*Et-mt*nt;if(n){if(St<0||$t<0||He<0)return null}else if((St<0||$t<0||He<0)&&(St>0||$t>0||He>0))return null;let Ht=St+$t+He;if(Ht===0)return null;let he=k*(St*N+$t*U+He*V);return(Ht>0?he<0:he>0)?null:this.at(he/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Te=class extends Qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vd=new se,ys=new hr,bo=new un,bd=new L,Mo=new L,So=new L,wo=new L,Rh=new L,Eo=new L,Md=new L,To=new L,Ft=class extends Ye{constructor(t=new ce,e=new Te){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){Eo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Rh.fromBufferAttribute(u,t),a?Eo.addScaledVector(Rh,h):Eo.addScaledVector(Rh.sub(e),h))}e.add(Eo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),bo.copy(i.boundingSphere),bo.applyMatrix4(r),ys.copy(t.ray).recast(t.near),!(bo.containsPoint(ys.origin)===!1&&(ys.intersectSphere(bo,bd)===null||ys.origin.distanceToSquared(bd)>(t.far-t.near)**2))&&(vd.copy(r).invert(),ys.copy(t.ray).applyMatrix4(vd),!(i.boundingBox!==null&&ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ys)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=a[p.materialIndex],y=Math.max(p.start,f.start),M=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let v=y,T=M;v<T;v+=3){let S=o.getX(v),_=o.getX(v+1),b=o.getX(v+2);n=Ao(this,g,t,i,c,h,u,S,_,b),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let y=o.getX(p),M=o.getX(p+1),v=o.getX(p+2);n=Ao(this,a,t,i,c,h,u,y,M,v),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=a[p.materialIndex],y=Math.max(p.start,f.start),M=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=y,T=M;v<T;v+=3){let S=v,_=v+1,b=v+2;n=Ao(this,g,t,i,c,h,u,S,_,b),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let y=p,M=p+1,v=p+2;n=Ao(this,a,t,i,c,h,u,y,M,v),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function Gm(s,t,e,i,n,r,a,o){let l;if(t.side===ui?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===is,o),l===null)return null;To.copy(o),To.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(To);return c<e.near||c>e.far?null:{distance:c,point:To.clone(),object:s}}function Ao(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,Mo),s.getVertexPosition(l,So),s.getVertexPosition(c,wo);let h=Gm(s,t,e,i,Mo,So,wo,Md);if(h){let u=new L;An.getBarycoord(Md,Mo,So,wo,u),n&&(h.uv=An.getInterpolatedAttribute(n,o,l,c,u,new at)),r&&(h.uv1=An.getInterpolatedAttribute(r,o,l,c,u,new at)),a&&(h.normal=An.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};An.getNormal(Mo,So,wo,d.normal),h.face=d,h.barycoord=u}return h}var vs=class extends Si{constructor(t=null,e=1,i=1,n,r,a,o,l,c=ni,h=ni,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ur=class extends Ee{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},js=new se,Sd=new se,Ro=[],wd=new hn,Vm=new se,Hr=new Ft,Gr=new un,la=class extends Ft{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ur(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Vm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,js),wd.copy(t.boundingBox).applyMatrix4(js),this.boundingBox.union(wd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new un),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,js),Gr.copy(t.boundingSphere).applyMatrix4(js),this.boundingSphere.union(Gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(i),t.ray.intersectsSphere(Gr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,js),Sd.multiplyMatrices(i,js),Hr.matrixWorld=Sd,Hr.raycast(t,Ro);for(let a=0,o=Ro.length;a<o;a++){let l=Ro[a];l.instanceId=r,l.object=this,e.push(l)}Ro.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new vs(new Float32Array(n*this.count),n,this.count,wr,$i));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_s=new un,Wm=new at(.5,.5),Co=new L,Jn=class{constructor(t=new Ki,e=new Ki,i=new Ki,n=new Ki,r=new Ki,a=new Ki){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qi,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],p=r[10],g=r[11],y=r[12],M=r[13],v=r[14],T=r[15];if(n[0].setComponents(c-a,f-h,g-m,T-y).normalize(),n[1].setComponents(c+a,f+h,g+m,T+y).normalize(),n[2].setComponents(c+o,f+u,g+x,T+M).normalize(),n[3].setComponents(c-o,f-u,g-x,T-M).normalize(),i)n[4].setComponents(l,d,p,v).normalize(),n[5].setComponents(c-l,f-d,g-p,T-v).normalize();else if(n[4].setComponents(c-l,f-d,g-p,T-v).normalize(),e===qi)n[5].setComponents(c+l,f+d,g+p,T+v).normalize();else if(e===sr)n[5].setComponents(l,d,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);let e=Wm.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Co.x=n.normal.x>0?t.max.x:t.min.x,Co.y=n.normal.y>0?t.max.y:t.min.y,Co.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Co)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ed=new se,Qo=class s{constructor(){this.coordinateSystem=qi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Ed.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Jn),i[n].setFromProjectionMatrix(Ed,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Jn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var dr=class extends Qi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},tl=new L,el=new L,Td=new se,Vr=new hr,Po=new un,Ch=new L,Ad=new L,il=class extends Ye{constructor(t=new ce,e=new dr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)tl.fromBufferAttribute(e,n-1),el.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=tl.distanceTo(el);t.setAttribute("lineDistance",new kt(i,1))}else zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Po.copy(i.boundingSphere),Po.applyMatrix4(n),Po.radius+=r,t.ray.intersectsSphere(Po)===!1)return;Td.copy(n).invert(),Vr.copy(t.ray).applyMatrix4(Td);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=f,p=m-1;x<p;x+=c){let g=h.getX(x),y=h.getX(x+1),M=Io(this,t,Vr,l,g,y,x);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(m-1),p=h.getX(f),g=Io(this,t,Vr,l,x,p,m-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=f,p=m-1;x<p;x+=c){let g=Io(this,t,Vr,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Io(this,t,Vr,l,m-1,f,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Io(s,t,e,i,n,r,a){let o=s.geometry.attributes.position;if(tl.fromBufferAttribute(o,n),el.fromBufferAttribute(o,r),e.distanceSqToSegment(tl,el,Ch,Ad)>i)return;Ch.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Ch);if(!(c<t.near||c>t.far))return{distance:c,point:Ad.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Rd=new L,Cd=new L,ca=class extends il{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)Rd.fromBufferAttribute(e,n),Cd.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Rd.distanceTo(Cd);t.setAttribute("lineDistance",new kt(i,1))}else zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var nl=class extends Qi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Pd=new se,zh=new hr,Lo=new un,Do=new L,ha=class extends Ye{constructor(t=new ce,e=new nl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Lo.copy(i.boundingSphere),Lo.applyMatrix4(n),Lo.radius+=r,t.ray.intersectsSphere(Lo)===!1)return;Pd.copy(n).invert(),zh.copy(t.ray).applyMatrix4(Pd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,x=f;m<x;m++){let p=c.getX(m);Do.fromBufferAttribute(u,p),Id(Do,p,l,n,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,x=f;m<x;m++)Do.fromBufferAttribute(u,m),Id(Do,m,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Id(s,t,e,i,n,r,a){let o=zh.distanceSqToPoint(s);if(o<e){let l=new L;zh.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ua=class extends Si{constructor(t=[],e=Cs,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bs=class extends Si{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pn=class extends Si{constructor(t,e,i=en,n,r,a,o=ni,l=ni,c,h=Cn,u=1){if(h!==Cn&&h!==Dn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},da=class extends Pn{constructor(t,e=en,i=Cs,n,r,a=ni,o=ni,l,c=Cn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fa=class extends Si{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},de=class s extends ce{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,n,a,2),m("x","z","y",1,-1,t,i,-e,n,a,3),m("x","y","z",1,-1,t,e,i,n,r,4),m("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2));function m(x,p,g,y,M,v,T,S,_,b,P){let A=v/_,C=T/b,N=v/2,D=T/2,R=S/2,U=_+1,O=b+1,B=0,V=0,G=new L;for(let J=0;J<O;J++){let k=J*C-D;for(let nt=0;nt<U;nt++){let Et=nt*A-N;G[x]=Et*y,G[p]=k*M,G[g]=R,c.push(G.x,G.y,G.z),G[x]=0,G[p]=0,G[g]=S>0?1:-1,h.push(G.x,G.y,G.z),u.push(nt/_),u.push(1-J/b),B+=1}}for(let J=0;J<b;J++)for(let k=0;k<_;k++){let nt=d+k+U*J,Et=d+k+U*(J+1),Z=d+(k+1)+U*(J+1),mt=d+(k+1)+U*J;l.push(nt,Et,mt),l.push(Et,Z,mt),V+=6}o.addGroup(f,V,P),f+=V,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ms=class s extends ce{constructor(t=1,e=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,m=i*2+r,x=n+1,p=new L,g=new L;for(let y=0;y<=m;y++){let M=0,v=0,T=0,S=0;if(y<=i){let P=y/i,A=P*Math.PI/2;v=-h-t*Math.cos(A),T=t*Math.sin(A),S=-t*Math.cos(A),M=P*u}else if(y<=i+r){let P=(y-i)/r;v=-h+P*e,T=t,S=0,M=u+P*d}else{let P=(y-i-r)/i,A=P*Math.PI/2;v=h+t*Math.sin(A),T=t*Math.cos(A),S=t*Math.sin(A),M=u+d+P*u}let _=Math.max(0,Math.min(1,M/f)),b=0;y===0?b=.5/n:y===m&&(b=-.5/n);for(let P=0;P<=n;P++){let A=P/n,C=A*Math.PI*2,N=Math.sin(C),D=Math.cos(C);g.x=-T*D,g.y=v,g.z=T*N,o.push(g.x,g.y,g.z),p.set(-T*D,S,T*N),p.normalize(),l.push(p.x,p.y,p.z),c.push(A+b,_)}if(y>0){let P=(y-1)*x;for(let A=0;A<n;A++){let C=P+A,N=P+A+1,D=y*x+A,R=y*x+A+1;a.push(C,N,D),a.push(N,R,D)}}}this.setIndex(a),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(l,3)),this.setAttribute("uv",new kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},tn=class s extends ce{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new at;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(o,3)),this.setAttribute("uv",new kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},fe=class s extends ce{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],p=i/2,g=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(d,3)),this.setAttribute("uv",new kt(f,2));function y(){let v=new L,T=new L,S=0,_=(e-t)/i;for(let b=0;b<=r;b++){let P=[],A=b/r,C=A*(e-t)+t;for(let N=0;N<=n;N++){let D=N/n,R=D*l+o,U=Math.sin(R),O=Math.cos(R);T.x=C*U,T.y=-A*i+p,T.z=C*O,u.push(T.x,T.y,T.z),v.set(U,_,O).normalize(),d.push(v.x,v.y,v.z),f.push(D,1-A),P.push(m++)}x.push(P)}for(let b=0;b<n;b++)for(let P=0;P<r;P++){let A=x[P][b],C=x[P+1][b],N=x[P+1][b+1],D=x[P][b+1];(t>0||P!==0)&&(h.push(A,C,D),S+=3),(e>0||P!==r-1)&&(h.push(C,N,D),S+=3)}c.addGroup(g,S,0),g+=S}function M(v){let T=m,S=new at,_=new L,b=0,P=v===!0?t:e,A=v===!0?1:-1;for(let N=1;N<=n;N++)u.push(0,p*A,0),d.push(0,A,0),f.push(.5,.5),m++;let C=m;for(let N=0;N<=n;N++){let R=N/n*l+o,U=Math.cos(R),O=Math.sin(R);_.x=P*O,_.y=p*A,_.z=P*U,u.push(_.x,_.y,_.z),d.push(0,A,0),S.x=U*.5+.5,S.y=O*.5*A+.5,f.push(S.x,S.y),m++}for(let N=0;N<n;N++){let D=T+N,R=C+N;v===!0?h.push(R,R+1,D):h.push(R+1,R,D),b+=3}c.addGroup(g,b,v===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hi=class s extends fe{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pa=class s extends ce{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new kt(r,3)),this.setAttribute("normal",new kt(r.slice(),3)),this.setAttribute("uv",new kt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new L,v=new L,T=new L;for(let S=0;S<e.length;S+=3)f(e[S+0],M),f(e[S+1],v),f(e[S+2],T),l(M,v,T,y)}function l(y,M,v,T){let S=T+1,_=[];for(let b=0;b<=S;b++){_[b]=[];let P=y.clone().lerp(v,b/S),A=M.clone().lerp(v,b/S),C=S-b;for(let N=0;N<=C;N++)N===0&&b===S?_[b][N]=P:_[b][N]=P.clone().lerp(A,N/C)}for(let b=0;b<S;b++)for(let P=0;P<2*(S-b)-1;P++){let A=Math.floor(P/2);P%2===0?(d(_[b][A+1]),d(_[b+1][A]),d(_[b][A])):(d(_[b][A+1]),d(_[b+1][A+1]),d(_[b+1][A]))}}function c(y){let M=new L;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(y),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let y=new L;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let v=p(y)/2/Math.PI+.5,T=g(y)/Math.PI+.5;a.push(v,1-T)}m(),u()}function u(){for(let y=0;y<a.length;y+=6){let M=a[y+0],v=a[y+2],T=a[y+4],S=Math.max(M,v,T),_=Math.min(M,v,T);S>.9&&_<.1&&(M<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,M){let v=y*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function m(){let y=new L,M=new L,v=new L,T=new L,S=new at,_=new at,b=new at;for(let P=0,A=0;P<r.length;P+=9,A+=6){y.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),v.set(r[P+6],r[P+7],r[P+8]),S.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),b.set(a[A+4],a[A+5]),T.copy(y).add(M).add(v).divideScalar(3);let C=p(T);x(S,A+0,y,C),x(_,A+2,M,C),x(b,A+4,v,C)}}function x(y,M,v,T){T<0&&y.x===1&&(a[M]=y.x-1),v.x===0&&v.z===0&&(a[M]=T/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let h=i[n],d=i[n+1]-h,f=(a-h)/d;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new at:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new L,n=[],r=[],a=[],o=new L,l=new se;for(let f=0;f<=t;f++){let m=f/t;n[f]=this.getTangentAt(m,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Jt(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(Jt(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(n[m],f*m)),a[m].crossVectors(n[m],r[m])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},fr=class extends Ui{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new at){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},sl=class extends fr{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function pu(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,n(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}var Ld=new L,Dd=new L,Ph=new pu,Ih=new pu,Lh=new pu,pr=class extends Ui{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new L){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(Dd.subVectors(n[0],n[1]).add(n[0]),c=Dd);let u=n[o%r],d=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(Ld.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Ld),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),Ph.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,x,p),Ih.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,x,p),Lh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(Ph.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ih.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Lh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Ph.calc(l),Ih.calc(l),Lh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new L().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Nd(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function Xm(s,t){let e=1-s;return e*e*t}function qm(s,t){return 2*(1-s)*s*t}function $m(s,t){return s*s*t}function Yr(s,t,e,i){return Xm(s,t)+qm(s,e)+$m(s,i)}function Ym(s,t){let e=1-s;return e*e*e*t}function Zm(s,t){let e=1-s;return 3*e*e*s*t}function jm(s,t){return 3*(1-s)*s*s*t}function Jm(s,t){return s*s*s*t}function Zr(s,t,e,i,n){return Ym(s,t)+Zm(s,e)+jm(s,i)+Jm(s,n)}var ma=class extends Ui{constructor(t=new at,e=new at,i=new at,n=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new at){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Zr(t,n.x,r.x,a.x,o.x),Zr(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},rl=class extends Ui{constructor(t=new L,e=new L,i=new L,n=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new L){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Zr(t,n.x,r.x,a.x,o.x),Zr(t,n.y,r.y,a.y,o.y),Zr(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ga=class extends Ui{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},al=class extends Ui{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends Ui{constructor(t=new at,e=new at,i=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new at){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Yr(t,n.x,r.x,a.x),Yr(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ol=class extends Ui{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Yr(t,n.x,r.x,a.x),Yr(t,n.y,r.y,a.y),Yr(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends Ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Nd(o,l.x,c.x,h.x,u.x),Nd(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new at().fromArray(n))}return this}},Ud=Object.freeze({__proto__:null,ArcCurve:sl,CatmullRomCurve3:pr,CubicBezierCurve:ma,CubicBezierCurve3:rl,EllipseCurve:fr,LineCurve:ga,LineCurve3:al,QuadraticBezierCurve:xa,QuadraticBezierCurve3:ol,SplineCurve:ya}),ll=class extends Ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ud[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new Ud[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},_a=class extends ll{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ga(this.currentPoint.clone(),new at(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new xa(this.currentPoint.clone(),new at(t,e),new at(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){let o=new ma(this.currentPoint.clone(),new at(t,e),new at(i,n),new at(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ya(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){let c=new fr(t,e,i,n,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},mr=class extends _a{constructor(t){super(t),this.uuid=Un(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new _a().fromJSON(n))}return this}};function Km(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=If(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=n0(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let d=e;d<n;d+=e){let f=s[d],m=s[d+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return va(r,a,e,o,l,c,0),a}function If(s,t,e,i,n){let r;if(n===p0(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=Fd(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Fd(a/i|0,s[a],s[a+1],r);return r&&gr(r,r.next)&&(Ma(r),r=r.next),r}function Ss(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(gr(e,e.next)||Le(e.prev,e,e.next)===0)){if(Ma(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function va(s,t,e,i,n,r,a){if(!s)return;!a&&r&&l0(s,i,n,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?t0(s,i,n,r):Qm(s)){t.push(l.i,s.i,c.i),Ma(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=e0(Ss(s),t),va(s,t,e,i,n,r,2)):a===2&&i0(s,t,e,i,n,r):va(Ss(s),t,e,i,n,r,1);break}}}function Qm(s){let t=s.prev,e=s,i=s.next;if(Le(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(n,r,a),u=Math.min(o,l,c),d=Math.max(n,r,a),f=Math.max(o,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Wr(n,o,r,l,a,c,m.x,m.y)&&Le(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function t0(s,t,e,i){let n=s.prev,r=s,a=s.next;if(Le(n,r,a)>=0)return!1;let o=n.x,l=r.x,c=a.x,h=n.y,u=r.y,d=a.y,f=Math.min(o,l,c),m=Math.min(h,u,d),x=Math.max(o,l,c),p=Math.max(h,u,d),g=Bh(f,m,t,e,i),y=Bh(x,p,t,e,i),M=s.prevZ,v=s.nextZ;for(;M&&M.z>=g&&v&&v.z<=y;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=p&&M!==n&&M!==a&&Wr(o,h,l,u,c,d,M.x,M.y)&&Le(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=x&&v.y>=m&&v.y<=p&&v!==n&&v!==a&&Wr(o,h,l,u,c,d,v.x,v.y)&&Le(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=p&&M!==n&&M!==a&&Wr(o,h,l,u,c,d,M.x,M.y)&&Le(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=p&&v!==n&&v!==a&&Wr(o,h,l,u,c,d,v.x,v.y)&&Le(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function e0(s,t){let e=s;do{let i=e.prev,n=e.next.next;!gr(i,n)&&Df(i,e,e.next,n)&&ba(i,n)&&ba(n,i)&&(t.push(i.i,e.i,n.i),Ma(e),Ma(e.next),e=s=n),e=e.next}while(e!==s);return Ss(e)}function i0(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&u0(a,o)){let l=Nf(a,o);a=Ss(a,a.next),l=Ss(l,l.next),va(a,t,e,i,n,r,0),va(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function n0(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,c=If(s,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(h0(c))}n.sort(s0);for(let r=0;r<n.length;r++)e=r0(n[r],e);return e}function s0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function r0(s,t){let e=a0(s,t);if(!e)return t;let i=Nf(e,s);return Ss(i,i.next),Ss(e,e.next)}function a0(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(gr(s,e))return e;do{if(gr(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Lf(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);ba(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&o0(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function o0(s,t){return Le(s.prev,s,t.prev)<0&&Le(t.next,s,s.next)<0}function l0(s,t,e,i){let n=s;do n.z===0&&(n.z=Bh(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,c0(n)}function c0(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function Bh(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function h0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Lf(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function Wr(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&Lf(s,t,e,i,n,r,a,o)}function u0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!d0(s,t)&&(ba(s,t)&&ba(t,s)&&f0(s,t)&&(Le(s.prev,s,t.prev)||Le(s,t.prev,t))||gr(s,t)&&Le(s.prev,s,s.next)>0&&Le(t.prev,t,t.next)>0)}function Le(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function gr(s,t){return s.x===t.x&&s.y===t.y}function Df(s,t,e,i){let n=Uo(Le(s,t,e)),r=Uo(Le(s,t,i)),a=Uo(Le(e,i,s)),o=Uo(Le(e,i,t));return!!(n!==r&&a!==o||n===0&&No(s,e,t)||r===0&&No(s,i,t)||a===0&&No(e,s,i)||o===0&&No(e,t,i))}function No(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Uo(s){return s>0?1:s<0?-1:0}function d0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Df(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ba(s,t){return Le(s.prev,s,s.next)<0?Le(s,t,s.next)>=0&&Le(s,s.prev,t)>=0:Le(s,t,s.prev)<0||Le(s,s.next,t)<0}function f0(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function Nf(s,t){let e=kh(s.i,s.x,s.y),i=kh(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Fd(s,t,e,i){let n=kh(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Ma(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function kh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function p0(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}var Hh=class{static triangulate(t,e,i=2){return Km(t,e,i)}},er=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];Od(t),zd(i,t);let a=t.length;e.forEach(Od);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,zd(i,e[l]);let o=Hh.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Od(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function zd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var be=class s extends pa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Sa=class s extends ce{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Jt(n,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new L,d=new at,f=new L,m=new L,x=new L,p=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-p,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let y=0;y<=e;y++){let M=i+y*h*n,v=Math.sin(M),T=Math.cos(M);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*v,u.y=t[S].y,u.z=t[S].x*T,a.push(u.x,u.y,u.z),d.x=y/e,d.y=S/(t.length-1),o.push(d.x,d.y);let _=l[3*S+0]*v,b=l[3*S+1],P=l[3*S+0]*T;c.push(_,b,P)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){let v=M+y*t.length,T=v,S=v+t.length,_=v+t.length+1,b=v+1;r.push(T,S,b),r.push(_,b,S)}this.setIndex(r),this.setAttribute("position",new kt(a,3)),this.setAttribute("uv",new kt(o,2)),this.setAttribute("normal",new kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Kn=class s extends pa{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},wi=class s extends ce{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,f=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let y=g*d-a;for(let M=0;M<c;M++){let v=M*u-r;m.push(v,-y,0),x.push(0,0,1),p.push(M/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let M=y+c*g,v=y+c*(g+1),T=y+1+c*(g+1),S=y+1+c*g;f.push(M,v,S),f.push(v,T,S)}this.setIndex(f),this.setAttribute("position",new kt(m,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},ws=class s extends ce{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/n,f=new L,m=new at;for(let x=0;x<=n;x++){for(let p=0;p<=i;p++){let g=r+p/i*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<n;x++){let p=x*(i+1);for(let g=0;g<i;g++){let y=g+p,M=y,v=y+i+1,T=y+i+2,S=y+1;o.push(M,v,S),o.push(v,T,S)}}this.setIndex(o),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},wa=class s extends ce{constructor(t=new mr([new at(0,.5),new at(-.5,-.5),new at(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],n=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new kt(n,3)),this.setAttribute("normal",new kt(r,3)),this.setAttribute("uv",new kt(a,2));function c(h){let u=n.length/3,d=h.extractPoints(e),f=d.shape,m=d.holes;er.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,g=m.length;p<g;p++){let y=m[p];er.isClockWise(y)===!0&&(m[p]=y.reverse())}let x=er.triangulateShape(f,m);for(let p=0,g=m.length;p<g;p++){let y=m[p];f=f.concat(y)}for(let p=0,g=f.length;p<g;p++){let y=f[p];n.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let p=0,g=x.length;p<g;p++){let y=x[p],M=y[0]+u,v=y[1]+u,T=y[2]+u;i.push(M,v,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return m0(e,t)}static fromJSON(t,e){let i=[];for(let n=0,r=t.shapes.length;n<r;n++){let a=e[t.shapes[n]];i.push(a)}return new s(i,t.curveSegments)}};function m0(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,i=s.length;e<i;e++){let n=s[e];t.shapes.push(n.uuid)}else t.shapes.push(s.uuid);return t}var De=class s extends ce{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,d=new L,f=[],m=[],x=[],p=[];for(let g=0;g<=i;g++){let y=[],M=g/i,v=a+M*o,T=t*Math.cos(v),S=Math.sqrt(t*t-T*T),_=0;g===0&&a===0?_=.5/e:g===i&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let P=b/e,A=n+P*r;u.x=-S*Math.cos(A),u.y=T,u.z=S*Math.sin(A),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(P+_,1-M),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let M=h[g][y+1],v=h[g][y],T=h[g+1][y],S=h[g+1][y+1];(g!==0||a>0)&&f.push(M,v,S),(g!==i-1||l<Math.PI)&&f.push(v,T,S)}this.setIndex(f),this.setAttribute("position",new kt(m,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fi=class s extends ce{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],d=new L,f=new L,m=new L;for(let x=0;x<=i;x++){let p=a+x/i*o;for(let g=0;g<=n;g++){let y=g/n*r;f.x=(t+e*Math.cos(p))*Math.cos(y),f.y=(t+e*Math.cos(p))*Math.sin(y),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(g/n),u.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=n;p++){let g=(n+1)*x+p-1,y=(n+1)*(x-1)+p-1,M=(n+1)*(x-1)+p,v=(n+1)*x+p;l.push(g,y,v),l.push(y,M,v)}this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Is(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Bd(n))n.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Bd(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function yi(s){let t={};for(let e=0;e<s.length;e++){let i=Is(s[e]);for(let n in i)t[n]=i[n]}return t}function Bd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function g0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function mu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var Fn={clone:Is,merge:yi},x0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,y0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Me=class extends Qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=x0,this.fragmentShader=y0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=g0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new st().setHex(n.value);break;case"v2":this.uniforms[i].value=new at().fromArray(n.value);break;case"v3":this.uniforms[i].value=new L().fromArray(n.value);break;case"v4":this.uniforms[i].value=new xe().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Wt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new se().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},xr=class extends Me{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Kt=class extends Qi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lc,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var cl=class extends Qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hl=class extends Qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Js(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Fo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Qn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ul=class extends Qn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uh,endingEnd:Uh}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fh:r=t,o=2*e-i;break;case Oh:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Fh:a=t,l=2*i-e;break;case Oh:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-e)/(n-e),x=m*m,p=x*m,g=-d*p+2*d*x-d*m,y=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*m+1,M=(-1-f)*p+(1.5+f)*x+.5*m,v=f*p-f*x;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+y*a[c+T]+M*a[l+T]+v*a[u+T];return r}},dl=class extends Qn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},fl=class extends Qn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},pl=class extends Qn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(n-e),x=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*m;return r}let d=o*2,f=t-1;for(let m=0;m!==o;++m){let x=a[c+m],p=a[l+m],g=f*d+m*2,y=u[g],M=u[g+1],v=t*d+m*2,T=h[v],S=h[v+1],_=v0(i,e,y,T,n);r[m]=Uf(_,x,M,S,p)}return r}};function Uf(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function _0(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function v0(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Uf(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=_0(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Oi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Js(e,this.TimeBufferType),this.values=Js(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Js(t.times,Array),values:Js(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Fo(t.settings)&&(i.settings={inTangents:Js(t.settings.inTangents,Array),outTangents:Js(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new pl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case jr:e=this.InterpolantFactoryMethodDiscrete;break;case Zo:e=this.InterpolantFactoryMethodLinear;break;case Bo:e=this.InterpolantFactoryMethodSmooth;break;case Nh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Zo;case this.InterpolantFactoryMethodSmooth:return Bo;case this.InterpolantFactoryMethodBezier:return Nh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Fo(this.settings)&&(kd(this.settings.inTangents,t),kd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Fo(this.settings)&&(Hd(this.settings.inTangents,t),Hd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Vt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Vt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&hm(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Vt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Bo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Fo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function kd(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Hd(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Oi.prototype.ValueTypeName="";Oi.prototype.TimeBufferType=Float32Array;Oi.prototype.ValueBufferType=Float32Array;Oi.prototype.DefaultInterpolation=Zo;var ts=class extends Oi{constructor(t,e,i){super(t,e,i)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=jr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends Oi{constructor(t,e,i,n){super(t,e,i,n)}};ml.prototype.ValueTypeName="color";var gl=class extends Oi{constructor(t,e,i,n){super(t,e,i,n)}};gl.prototype.ValueTypeName="number";var xl=class extends Qn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ri.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ea=class extends Oi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new xl(this.times,this.values,this.getValueSize(),t)}};Ea.prototype.ValueTypeName="quaternion";Ea.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Oi{constructor(t,e,i){super(t,e,i)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=jr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends Oi{constructor(t,e,i,n){super(t,e,i,n)}};yl.prototype.ValueTypeName="vector";var _l=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ff=new _l,vl=class{constructor(t){this.manager=t!==void 0?t:Ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};vl.DEFAULT_MATERIAL_NAME="__DEFAULT";var yr=class extends Ye{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new st(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ta=class extends yr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Dh=new se,Gd=new L,Vd=new L,Aa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jn,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Gd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gd),Vd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Dh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Dh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===sr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Dh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Oo=new L,zo=new Ri,on=new L,Ra=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Oo,zo,on),on.x===1&&on.y===1&&on.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,zo,on.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Oo,zo,on),on.x===1&&on.y===1&&on.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,zo,on.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},jn=new L,Wd=new at,Xd=new at,gi=class extends Ra{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(jn.x,jn.y).multiplyScalar(-t/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(jn.x,jn.y).multiplyScalar(-t/jn.z)}getViewSize(t,e){return this.getViewBounds(t,Wd,Xd),e.subVectors(Xd,Wd)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Gh=class extends Aa{constructor(){super(new gi(90,1,.5,500)),this.isPointLightShadow=!0}},Ca=class extends yr{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Gh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Es=class extends Ra{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vh=class extends Aa{constructor(){super(new Es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pa=class extends yr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new Vh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ks=-90,Qs=1,_r=class extends Ye{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new gi(Ks,Qs,t,e);n.layers=this.layers,this.add(n);let r=new gi(Ks,Qs,t,e);r.layers=this.layers,this.add(r);let a=new gi(Ks,Qs,t,e);a.layers=this.layers,this.add(a);let o=new gi(Ks,Qs,t,e);o.layers=this.layers,this.add(o);let l=new gi(Ks,Qs,t,e);l.layers=this.layers,this.add(l);let c=new gi(Ks,Qs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===qi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},bl=class extends gi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ia=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=b0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function b0(){this._document.hidden===!1&&this.reset()}var gu="\\[\\]\\.:\\/",M0=new RegExp("["+gu+"]","g"),xu="[^"+gu+"]",S0="[^"+gu.replace("\\.","")+"]",w0=/((?:WC+[\/:])*)/.source.replace("WC",xu),E0=/(WCOD+)?/.source.replace("WCOD",S0),T0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xu),A0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xu),R0=new RegExp("^"+w0+E0+T0+A0+"$"),C0=["material","materials","bones","map"],Wh=class{constructor(t,e,i){let n=i||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ve=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(M0,"")}static parseTrackName(t){let e=R0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);C0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=Wh;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var o1=new Float32Array(1);var Su=class Su{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};Su.prototype.isMatrix2=!0;var Xh=Su;function yu(s,t,e,i){let n=P0(i);switch(e){case nu:return s*t;case wr:return s*t/n.components*n.byteLength;case Cl:return s*t/n.components*n.byteLength;case ns:return s*t*2/n.components*n.byteLength;case Pl:return s*t*2/n.components*n.byteLength;case su:return s*t*3/n.components*n.byteLength;case nn:return s*t*4/n.components*n.byteLength;case Il:return s*t*4/n.components*n.byteLength;case Ba:case ka:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ha:case Ga:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Dl:case Ul:return Math.max(s,16)*Math.max(t,8)/4;case Ll:case Nl:return Math.max(s,8)*Math.max(t,8)/2;case Fl:case Ol:case Bl:case kl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case zl:case Va:case Hl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ql:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case $l:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case jl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ql:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case tc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ec:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ic:case nc:case sc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case rc:case ac:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Wa:case oc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function P0(s){switch(s){case xi:case Qh:return{byteLength:1,components:1};case Sr:case tu:case Ze:return{byteLength:2,components:1};case Al:case Rl:return{byteLength:2,components:4};case en:case Tl:case $i:return{byteLength:4,components:1};case eu:case iu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function sp(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function U0(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var F0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,O0=`#ifdef USE_ALPHAHASH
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
#endif`,z0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,B0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,H0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,G0=`#ifdef USE_AOMAP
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
#endif`,V0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,W0=`#ifdef USE_BATCHING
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
#endif`,X0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Z0=`#ifdef USE_IRIDESCENCE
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
#endif`,j0=`#ifdef USE_BUMPMAP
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rg=`#define PI 3.141592653589793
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
} // validated`,ag=`vec3 transformedNormal = objectNormal;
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
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",dg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_g=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mg=`#ifdef USE_GRADIENTMAP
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
}`,Sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ag=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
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
				#ifdef ENVMAP_TYPE_PMREM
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
#endif`,Rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
#endif`,Dg=`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,Ng=`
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,Fg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Og=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
#endif`,zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xg=`#if defined( USE_POINTS_UV )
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
#endif`,qg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`#ifdef USE_MORPHTARGETS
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
#endif`,Kg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sx=`#ifdef USE_NORMALMAP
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
#endif`,rx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ax=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ox=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ux=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,px=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_x=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vx=`float getShadowMask() {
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
}`,bx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,Sx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wx=`#ifdef USE_SKINNING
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
#endif`,Ex=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ax=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cx=`#ifdef USE_TRANSMISSION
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
#endif`,Px=`#ifdef USE_TRANSMISSION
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Nx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ux=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fx=`uniform sampler2D t2D;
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`#include <common>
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
}`,Gx=`#if DEPTH_PACKING == 3200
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
}`,Vx=`#define DISTANCE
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
}`,Wx=`#define DISTANCE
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
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$x=`uniform float scale;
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
}`,Yx=`uniform vec3 diffuse;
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
}`,Zx=`#include <common>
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
}`,jx=`uniform vec3 diffuse;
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
}`,Jx=`#define LAMBERT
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
}`,Kx=`#define LAMBERT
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
}`,Qx=`#define MATCAP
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
}`,ty=`#define MATCAP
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
}`,ey=`#define NORMAL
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
}`,iy=`#define NORMAL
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
}`,ny=`#define PHONG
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
}`,sy=`#define PHONG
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
}`,ry=`#define STANDARD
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
}`,ay=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`,oy=`#define TOON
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
}`,ly=`#define TOON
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
}`,cy=`uniform float size;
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
}`,hy=`uniform vec3 diffuse;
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
}`,uy=`#include <common>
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
}`,dy=`uniform vec3 color;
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
}`,fy=`uniform float rotation;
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
}`,py=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:F0,alphahash_pars_fragment:O0,alphamap_fragment:z0,alphamap_pars_fragment:B0,alphatest_fragment:k0,alphatest_pars_fragment:H0,aomap_fragment:G0,aomap_pars_fragment:V0,batching_pars_vertex:W0,batching_vertex:X0,begin_vertex:q0,beginnormal_vertex:$0,bsdfs:Y0,iridescence_fragment:Z0,bumpmap_pars_fragment:j0,clipping_planes_fragment:J0,clipping_planes_pars_fragment:K0,clipping_planes_pars_vertex:Q0,clipping_planes_vertex:tg,color_fragment:eg,color_pars_fragment:ig,color_pars_vertex:ng,color_vertex:sg,common:rg,defaultnormal_vertex:ag,displacementmap_pars_vertex:og,displacementmap_vertex:lg,emissivemap_fragment:cg,emissivemap_pars_fragment:hg,colorspace_fragment:ug,colorspace_pars_fragment:dg,envmap_fragment:fg,envmap_common_pars_fragment:pg,envmap_pars_fragment:mg,envmap_pars_vertex:gg,envmap_physical_pars_fragment:Ag,envmap_vertex:xg,fog_vertex:yg,fog_pars_vertex:_g,fog_fragment:vg,fog_pars_fragment:bg,gradientmap_pars_fragment:Mg,lightmap_pars_fragment:Sg,lights_lambert_fragment:wg,lights_lambert_pars_fragment:Eg,lights_pars_begin:Tg,lights_toon_fragment:Rg,lights_toon_pars_fragment:Cg,lights_phong_fragment:Pg,lights_phong_pars_fragment:Ig,lights_physical_fragment:Lg,lights_physical_pars_fragment:Dg,lights_fragment_begin:Ng,lights_fragment_maps:Ug,lights_fragment_end:Fg,lightprobes_pars_fragment:Og,logdepthbuf_fragment:zg,logdepthbuf_pars_fragment:Bg,logdepthbuf_pars_vertex:kg,logdepthbuf_vertex:Hg,map_fragment:Gg,map_pars_fragment:Vg,map_particle_fragment:Wg,map_particle_pars_fragment:Xg,metalnessmap_fragment:qg,metalnessmap_pars_fragment:$g,morphinstance_vertex:Yg,morphcolor_vertex:Zg,morphnormal_vertex:jg,morphtarget_pars_vertex:Jg,morphtarget_vertex:Kg,normal_fragment_begin:Qg,normal_fragment_maps:tx,normal_pars_fragment:ex,normal_pars_vertex:ix,normal_vertex:nx,normalmap_pars_fragment:sx,clearcoat_normal_fragment_begin:rx,clearcoat_normal_fragment_maps:ax,clearcoat_pars_fragment:ox,iridescence_pars_fragment:lx,opaque_fragment:cx,packing:hx,premultiplied_alpha_fragment:ux,project_vertex:dx,dithering_fragment:fx,dithering_pars_fragment:px,roughnessmap_fragment:mx,roughnessmap_pars_fragment:gx,shadowmap_pars_fragment:xx,shadowmap_pars_vertex:yx,shadowmap_vertex:_x,shadowmask_pars_fragment:vx,skinbase_vertex:bx,skinning_pars_vertex:Mx,skinning_vertex:Sx,skinnormal_vertex:wx,specularmap_fragment:Ex,specularmap_pars_fragment:Tx,tonemapping_fragment:Ax,tonemapping_pars_fragment:Rx,transmission_fragment:Cx,transmission_pars_fragment:Px,uv_pars_fragment:Ix,uv_pars_vertex:Lx,uv_vertex:Dx,worldpos_vertex:Nx,background_vert:Ux,background_frag:Fx,backgroundCube_vert:Ox,backgroundCube_frag:zx,cube_vert:Bx,cube_frag:kx,depth_vert:Hx,depth_frag:Gx,distance_vert:Vx,distance_frag:Wx,equirect_vert:Xx,equirect_frag:qx,linedashed_vert:$x,linedashed_frag:Yx,meshbasic_vert:Zx,meshbasic_frag:jx,meshlambert_vert:Jx,meshlambert_frag:Kx,meshmatcap_vert:Qx,meshmatcap_frag:ty,meshnormal_vert:ey,meshnormal_frag:iy,meshphong_vert:ny,meshphong_frag:sy,meshphysical_vert:ry,meshphysical_frag:ay,meshtoon_vert:oy,meshtoon_frag:ly,points_vert:cy,points_frag:hy,shadow_vert:uy,shadow_frag:dy,sprite_vert:fy,sprite_frag:py},bt={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},pn={basic:{uniforms:yi([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:yi([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new st(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:yi([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:yi([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:yi([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new st(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:yi([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:yi([bt.points,bt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:yi([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:yi([bt.common,bt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:yi([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:yi([bt.sprite,bt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:yi([bt.common,bt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:yi([bt.lights,bt.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};pn.physical={uniforms:yi([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var uc={r:0,b:0,g:0},my=new se,rp=new Wt;rp.set(-1,0,0,0,1,0,0,0,1);function gy(s,t,e,i,n,r){let a=new st(0),o=n===!0?0:1,l,c,h=null,u=0,d=null;function f(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let v=y.backgroundBlurriness>0;M=t.get(M,v)}return M}function m(y){let M=!1,v=f(y);v===null?p(a,o):v&&v.isColor&&(p(v,1),M=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(y,M){let v=f(M);v&&v.isCubeTexture?(c===void 0&&(c=new Ft(new de(1,1,1),new Me({name:"BackgroundCubeMaterial",uniforms:Is(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,S,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(my.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rp),c.material.toneMapped=Qt.getTransfer(v.colorSpace)!==oe,(h!==v||u!==v.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ft(new wi(2,2),new Me({name:"BackgroundMaterial",uniforms:Is(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(v.colorSpace)!==oe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,M){y.getRGB(uc,mu(s)),e.buffers.color.setClear(uc.r,uc.g,uc.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),o=M,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(a,o)},render:m,addToRenderList:x,dispose:g}}function xy(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(C,N,D,R,U){let O=!1,B=u(C,R,D,N);r!==B&&(r=B,c(r.object)),O=f(C,R,D,U),O&&m(C,R,D,U),U!==null&&t.update(U,s.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,v(C,N,D,R),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return s.createVertexArray()}function c(C){return s.bindVertexArray(C)}function h(C){return s.deleteVertexArray(C)}function u(C,N,D,R){let U=R.wireframe===!0,O=i[N.id];O===void 0&&(O={},i[N.id]=O);let B=C.isInstancedMesh===!0?C.id:0,V=O[B];V===void 0&&(V={},O[B]=V);let G=V[D.id];G===void 0&&(G={},V[D.id]=G);let J=G[U];return J===void 0&&(J=d(l()),G[U]=J),J}function d(C){let N=[],D=[],R=[];for(let U=0;U<e;U++)N[U]=0,D[U]=0,R[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:R,object:C,attributes:{},index:null}}function f(C,N,D,R){let U=r.attributes,O=N.attributes,B=0,V=D.getAttributes();for(let G in V)if(V[G].location>=0){let k=U[G],nt=O[G];if(nt===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(nt=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(nt=C.instanceColor)),k===void 0||k.attribute!==nt||nt&&k.data!==nt.data)return!0;B++}return r.attributesNum!==B||r.index!==R}function m(C,N,D,R){let U={},O=N.attributes,B=0,V=D.getAttributes();for(let G in V)if(V[G].location>=0){let k=O[G];k===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(k=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(k=C.instanceColor));let nt={};nt.attribute=k,k&&k.data&&(nt.data=k.data),U[G]=nt,B++}r.attributes=U,r.attributesNum=B,r.index=R}function x(){let C=r.newAttributes;for(let N=0,D=C.length;N<D;N++)C[N]=0}function p(C){g(C,0)}function g(C,N){let D=r.newAttributes,R=r.enabledAttributes,U=r.attributeDivisors;D[C]=1,R[C]===0&&(s.enableVertexAttribArray(C),R[C]=1),U[C]!==N&&(s.vertexAttribDivisor(C,N),U[C]=N)}function y(){let C=r.newAttributes,N=r.enabledAttributes;for(let D=0,R=N.length;D<R;D++)N[D]!==C[D]&&(s.disableVertexAttribArray(D),N[D]=0)}function M(C,N,D,R,U,O,B){B===!0?s.vertexAttribIPointer(C,N,D,U,O):s.vertexAttribPointer(C,N,D,R,U,O)}function v(C,N,D,R){x();let U=R.attributes,O=D.getAttributes(),B=N.defaultAttributeValues;for(let V in O){let G=O[V];if(G.location>=0){let J=U[V];if(J===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(J=C.instanceColor)),J!==void 0){let k=J.normalized,nt=J.itemSize,Et=t.get(J);if(Et===void 0)continue;let Z=Et.buffer,mt=Et.type,_t=Et.bytesPerElement,Lt=mt===s.INT||mt===s.UNSIGNED_INT||J.gpuType===Tl;if(J.isInterleavedBufferAttribute){let St=J.data,$t=St.isInterleavedBuffer===!0?St.stride:St.itemSize,He=J.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Ht=0;Ht<G.locationSize;Ht++)g(G.location+Ht,St.meshPerAttribute);C.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Ht=0;Ht<G.locationSize;Ht++)p(G.location+Ht);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Ht=0;Ht<G.locationSize;Ht++)M(G.location+Ht,nt/G.locationSize,mt,k,$t*_t,(He+nt/G.locationSize*Ht)*_t,Lt)}else{if(J.isInstancedBufferAttribute){for(let St=0;St<G.locationSize;St++)g(G.location+St,J.meshPerAttribute);C.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let St=0;St<G.locationSize;St++)p(G.location+St);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let St=0;St<G.locationSize;St++)M(G.location+St,nt/G.locationSize,mt,k,nt*_t,nt/G.locationSize*St*_t,Lt)}}else if(B!==void 0){let k=B[V];if(k!==void 0)switch(k.length){case 2:s.vertexAttrib2fv(G.location,k);break;case 3:s.vertexAttrib3fv(G.location,k);break;case 4:s.vertexAttrib4fv(G.location,k);break;default:s.vertexAttrib1fv(G.location,k)}}}}y()}function T(){P();for(let C in i){let N=i[C];for(let D in N){let R=N[D];for(let U in R){let O=R[U];for(let B in O)h(O[B].object),delete O[B];delete R[U]}}delete i[C]}}function S(C){if(i[C.id]===void 0)return;let N=i[C.id];for(let D in N){let R=N[D];for(let U in R){let O=R[U];for(let B in O)h(O[B].object),delete O[B];delete R[U]}}delete i[C.id]}function _(C){for(let N in i){let D=i[N];for(let R in D){let U=D[R];if(U[C.id]===void 0)continue;let O=U[C.id];for(let B in O)h(O[B].object),delete O[B];delete U[C.id]}}}function b(C){for(let N in i){let D=i[N],R=C.isInstancedMesh===!0?C.id:0,U=D[R];if(U!==void 0){for(let O in U){let B=U[O];for(let V in B)h(B[V].object),delete B[V];delete U[O]}delete D[R],Object.keys(D).length===0&&delete i[N]}}}function P(){A(),a=!0,r!==n&&(r=n,c(r.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function yy(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function _y(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(_){return!(_!==nn&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===Ze&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==xi&&_!==$i&&!b&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,maxSamples:T,samples:S}}function vy(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Ki,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=s.get(u);if(!n||m===null||m.length===0||r&&!p)r?h(null):c();else{let y=r?0:i,M=y*4,v=g.clippingState||null;l.value=v,v=h(m,d,M,f);for(let T=0;T!==M;++T)v[T]=e[T];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=f+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let M=0,v=f;M!==x;++M,v+=4)a.copy(u[M]).applyMatrix4(y,o),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var $a=class extends ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new ua(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new de(5,5,5),r=new Me({name:"CubemapFromEquirect",uniforms:Is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ui,blending:In});r.uniforms.tEquirect.value=e;let a=new Ft(n,r),o=e.minFilter;return e.minFilter===Ln&&(e.minFilter=ci),new _r(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Of=256,by=3,My=20,ap=256,op=16,Sy=3,wy=new L,Ey=new st,fc=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _r(1,10,null),this._boxMesh=new Ft(new de(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=wy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Ey));let p=new _r(i,n,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Of,uu(t))}_fromTexture(t,e){t.mapping===Cs||t.mapping===Mr?this._setSize(t.image.length===0?Of:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=zf(t,!1,!1),i=Math.log2(t)-by;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=zf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Cs||t.mapping===Mr?(this._cubemapMaterial===null&&(this._cubemapMaterial=kf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ty(),this._integrationMaterial=Ay());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/op);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-Sy)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ap*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ry());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function zf(s,t,e){return new $a(s,{minFilter:Ln,generateMipmaps:t,type:Ze,colorSpace:Jr,depthBuffer:e})}function Ya(s,t,e){return new Me({name:s,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:ui,blending:In,depthTest:!1,depthWrite:!1})}function Ty(){return Ya("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ap}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ay(){return Ya("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:op}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ry(){return Ya("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${My}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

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

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Bf(){return Ya("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function kf(){return Ya("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Cy(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Sl||f===wl)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new $a(m.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Sl||f===wl,x=f===Cs||f===Mr;if(m||x){let p=e.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new fc(s)),p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return m&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new fc(s)),p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===Sl?d.mapping=Cs:f===wl&&(d.mapping=Mr),d}function l(d){let f=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function Py(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Xr("WebGLRenderer: "+i+" extension not supported."),n}}}function Iy(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(m=>delete n[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete n[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)t.update(x[p],s.ARRAY_BUFFER)}function u(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let y=x!==null?x.array.length:p.array.length/3-1,M=p.count>=65535?aa:ra,v=new M(Math.ceil(y/3)*6,1),T=v.array;if(x!==null){let _=x.array;g=x.version;for(let b=0,P=0;b<y;b+=3){let A=_[b+0],C=_[b+1],N=_[b+2];T[P++]=A,T[P++]=C,T[P++]=C,T[P++]=N,T[P++]=N,T[P++]=A}}else{g=p.version;for(let _=0,b=0;_<y;_+=3){let P=_+0,A=_+1,C=_+2;T[b++]=P,T[b++]=A,T[b++]=A,T[b++]=C,T[b++]=C,T[b++]=P}}v.version=g;let S=r.get(m);S&&t.remove(S),r.set(m,v)}function d(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in n){let x=n[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Ly(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let p=0;p<f;p++)x+=d[p];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Dy(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Vt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Ny(s,t,e){let i=new WeakMap,n=new xe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let P=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let v=o.attributes.position.count*M,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*T*4*u),_=new ea(S,v,T,u);_.type=$i,_.needsUpdate=!0;let b=M*4;for(let A=0;A<u;A++){let C=p[A],N=g[A],D=y[A],R=v*T*4*A;for(let U=0;U<C.count;U++){let O=U*b;f===!0&&(n.fromBufferAttribute(C,U),S[R+O+0]=n.x,S[R+O+1]=n.y,S[R+O+2]=n.z,S[R+O+3]=0),m===!0&&(n.fromBufferAttribute(N,U),S[R+O+4]=n.x,S[R+O+5]=n.y,S[R+O+6]=n.z,S[R+O+7]=0),x===!0&&(n.fromBufferAttribute(D,U),S[R+O+8]=n.x,S[R+O+9]=n.y,S[R+O+10]=n.z,S[R+O+11]=D.itemSize===4?n.w:1)}}d={count:u,texture:_,size:new at(v,T)},i.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Uy(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Fy={[La]:"LINEAR_TONE_MAPPING",[Da]:"REINHARD_TONE_MAPPING",[Na]:"CINEON_TONE_MAPPING",[Rs]:"ACES_FILMIC_TONE_MAPPING",[Fa]:"AGX_TONE_MAPPING",[Oa]:"NEUTRAL_TONE_MAPPING",[Ua]:"CUSTOM_TONE_MAPPING"};function Oy(s,t,e,i,n,r){let a=new ze(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ce;h.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new kt([0,2,0,0,2,0],2));let u=new xr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ft(h,u),f=new Es(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,y=null,M=[],v=!1;this.setSize=function(T,S){a.setSize(T,S),o!==null&&o.setSize(T,S),l!==null&&l.setSize(T,S);for(let _=0;_<M.length;_++){let b=M[_];b.setSize&&b.setSize(T,S)}},this.setEffects=function(T){M=T,v=M.length>0&&M[0].isRenderPass===!0;let S=a.width,_=a.height;M.length>0&&o===null&&(o=new ze(S,_,{type:Ze,depthBuffer:!1,stencilBuffer:!1}),l=new ze(S,_,{type:Ze,depthBuffer:!1,stencilBuffer:!1}));let b=n===!0&&M.some(P=>P.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new Pn(S,_),r===!0&&(c.format=Dn,c.type=Ps)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let P=0;P<M.length;P++){let A=M[P];A.setSize&&A.setSize(S,_),b&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(T,S){if(p||T.toneMapping===dn&&M.length===0)return!1;if(y=S,S!==null){let _=S.width,b=S.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return v===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=dn,!0},this.hasRenderPass=function(){return v},this.end=function(T,S){T.toneMapping=g,p=!0;let _=a,b=o;for(let P=0;P<M.length;P++){let A=M[P];A.enabled!==!1&&(A.render(T,b,_,S),A.needsSwap!==!1&&(_=b,b=b===o?l:o))}if(m!==T.outputColorSpace||x!==T.toneMapping){m=T.outputColorSpace,x=T.toneMapping,u.defines={},Qt.getTransfer(m)===oe&&(u.defines.SRGB_TRANSFER="");let P=Fy[x];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(y),T.render(d,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var lp=new Si,cp=new Pn(1,1),hp=new da(1),up=new ea,dp=new Ko,fp=new ua,Hf=[],Gf=[],Vf=new Float32Array(16),Wf=new Float32Array(9),Xf=new Float32Array(4);function Tr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Hf[n];if(r===void 0&&(r=new Float32Array(n),Hf[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function je(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Je(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function mc(s,t){let e=Gf[t];e===void 0&&(e=new Int32Array(t),Gf[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function zy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function By(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;s.uniform2fv(this.addr,t),Je(e,t)}}function ky(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;s.uniform3fv(this.addr,t),Je(e,t)}}function Hy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;s.uniform4fv(this.addr,t),Je(e,t)}}function Gy(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(je(e,i))return;Xf.set(i),s.uniformMatrix2fv(this.addr,!1,Xf),Je(e,i)}}function Vy(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(je(e,i))return;Wf.set(i),s.uniformMatrix3fv(this.addr,!1,Wf),Je(e,i)}}function Wy(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(je(e,i))return;Vf.set(i),s.uniformMatrix4fv(this.addr,!1,Vf),Je(e,i)}}function Xy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function qy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;s.uniform2iv(this.addr,t),Je(e,t)}}function $y(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;s.uniform3iv(this.addr,t),Je(e,t)}}function Yy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;s.uniform4iv(this.addr,t),Je(e,t)}}function Zy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function jy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;s.uniform2uiv(this.addr,t),Je(e,t)}}function Jy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;s.uniform3uiv(this.addr,t),Je(e,t)}}function Ky(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;s.uniform4uiv(this.addr,t),Je(e,t)}}function gc(s){return s.version===0&&(s.compareFunction=ou,s.needsUpdate=!0),s}function Qy(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=gc(cp):r=lp,e.setTexture2D(t||r,n)}function t_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||dp,n)}function e_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=gc(hp):r=fp,e.setTextureCube(t||r,n)}function i_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||up,n)}function n_(s){switch(s){case 5126:return zy;case 35664:return By;case 35665:return ky;case 35666:return Hy;case 35674:return Gy;case 35675:return Vy;case 35676:return Wy;case 5124:case 35670:return Xy;case 35667:case 35671:return qy;case 35668:case 35672:return $y;case 35669:case 35673:return Yy;case 5125:return Zy;case 36294:return jy;case 36295:return Jy;case 36296:return Ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Qy;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return i_}}function s_(s,t){s.uniform1fv(this.addr,t)}function r_(s,t){let e=Tr(t,this.size,2);s.uniform2fv(this.addr,e)}function a_(s,t){let e=Tr(t,this.size,3);s.uniform3fv(this.addr,e)}function o_(s,t){let e=Tr(t,this.size,4);s.uniform4fv(this.addr,e)}function l_(s,t){let e=Tr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function c_(s,t){let e=Tr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function h_(s,t){let e=Tr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function u_(s,t){s.uniform1iv(this.addr,t)}function d_(s,t){s.uniform2iv(this.addr,t)}function f_(s,t){s.uniform3iv(this.addr,t)}function p_(s,t){s.uniform4iv(this.addr,t)}function m_(s,t){s.uniform1uiv(this.addr,t)}function g_(s,t){s.uniform2uiv(this.addr,t)}function x_(s,t){s.uniform3uiv(this.addr,t)}function y_(s,t){s.uniform4uiv(this.addr,t)}function __(s,t,e){let i=this.cache,n=t.length,r=mc(e,n);je(i,r)||(s.uniform1iv(this.addr,r),Je(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=gc(cp):a=lp;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function v_(s,t,e){let i=this.cache,n=t.length,r=mc(e,n);je(i,r)||(s.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||dp,r[a])}function b_(s,t,e){let i=this.cache,n=t.length,r=mc(e,n);je(i,r)||(s.uniform1iv(this.addr,r),Je(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=gc(hp):a=fp;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function M_(s,t,e){let i=this.cache,n=t.length,r=mc(e,n);je(i,r)||(s.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||up,r[a])}function S_(s){switch(s){case 5126:return s_;case 35664:return r_;case 35665:return a_;case 35666:return o_;case 35674:return l_;case 35675:return c_;case 35676:return h_;case 5124:case 35670:return u_;case 35667:case 35671:return d_;case 35668:case 35672:return f_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return x_;case 36296:return y_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return M_}}var Tu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=n_(e.type)}},Au=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=S_(e.type)}},Ru=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},wu=/(\w+)(\])?(\[|\.)?/g;function qf(s,t){s.seq.push(t),s.map[t.id]=t}function w_(s,t,e){let i=s.name,n=i.length;for(wu.lastIndex=0;;){let r=wu.exec(i),a=wu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){qf(e,c===void 0?new Tu(o,s,t):new Au(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Ru(o),qf(e,u)),e=u}}}var Er=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);w_(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function $f(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var E_=37297,T_=0;function A_(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Yf=new Wt;function R_(s){Qt._getMatrix(Yf,Qt.workingColorSpace,s);let t=`mat3( ${Yf.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(s)){case Kr:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Zf(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+A_(s.getShaderSource(t),o)}else return r}function C_(s,t){let e=R_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var P_={[La]:"Linear",[Da]:"Reinhard",[Na]:"Cineon",[Rs]:"ACESFilmic",[Fa]:"AgX",[Oa]:"Neutral",[Ua]:"Custom"};function I_(s,t){let e=P_[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var dc=new L;function L_(){Qt.getLuminanceCoefficients(dc);let s=dc.x.toFixed(4),t=dc.y.toFixed(4),e=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qa).join(`
`)}function N_(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function U_(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function qa(s){return s!==""}function jf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var F_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cu(s){return s.replace(F_,O_)}function O_(s,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Cu(e)}var z_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kf(s){return s.replace(z_,B_)}function B_(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Qf(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var k_={[Ts]:"SHADOWMAP_TYPE_PCF",[vr]:"SHADOWMAP_TYPE_VSM"};function H_(s){return k_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var G_={[Mr]:"ENVMAP_MODE_REFRACTION"};function V_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":G_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var W_={[Jh]:"ENVMAP_BLENDING_MULTIPLY",[pf]:"ENVMAP_BLENDING_MIX",[mf]:"ENVMAP_BLENDING_ADD"};function X_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":W_[s.combine]||"ENVMAP_BLENDING_NONE"}function q_(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=H_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=V_(e),u=X_(e),d=D_(e),f=N_(r),m=n.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(qa).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(qa).join(`
`),p.length>0&&(p+=`
`)):(x=[Qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qa).join(`
`),p=[Qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==dn?"#define TONE_MAPPING":"",e.toneMapping!==dn?jt.tonemapping_pars_fragment:"",e.toneMapping!==dn?I_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,C_("linearToOutputTexel",e.outputColorSpace),L_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qa).join(`
`)),a=Cu(a),a=jf(a,e),a=Jf(a,e),o=Cu(o),o=jf(o,e),o=Jf(o,e),a=Kf(a),o=Kf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+x+a,M=g+p+o,v=$f(n,n.VERTEX_SHADER,y),T=$f(n,n.FRAGMENT_SHADER,M);n.attachShader(m,v),n.attachShader(m,T),e.index0AttributeName!==void 0?n.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function S(A){if(s.debug.checkShaderErrors){let C=n.getProgramInfoLog(m)||"",N=n.getShaderInfoLog(v)||"",D=n.getShaderInfoLog(T)||"",R=C.trim(),U=N.trim(),O=D.trim(),B=!0,V=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,m,v,T);else{let G=Zf(n,v,"vertex"),J=Zf(n,T,"fragment");Vt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+R+`
`+G+`
`+J)}else R!==""?zt("WebGLProgram: Program Info Log:",R):(U===""||O==="")&&(V=!1);V&&(A.diagnostics={runnable:B,programLog:R,vertexShader:{log:U,prefix:x},fragmentShader:{log:O,prefix:p}})}n.deleteShader(v),n.deleteShader(T),_=new Er(n,m),b=U_(n,m)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=n.getProgramParameter(m,E_)),P},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=T_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=T,this}var $_=0,Pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Iu(t),e.set(t,i)),i}},Iu=class{constructor(t){this.id=$_++,this.code=t,this.usedTimes=0}};function Y_(s){return s===ns||s===Va||s===Wa}function Z_(s,t,e,i,n,r){let a=new ia,o=new Pu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,b,P,A,C,N){let D=A.fog,R=C.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=t.get(_.envMap||U,O),V=d[_.type],G=i.precision;_.precision!==null&&(G=i.getMaxPrecision(_.precision),G!==_.precision&&zt("WebGLProgram.getParameters:",_.precision,"not supported, using",G,"instead."));let J=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,k=J!==void 0?J.length:0,nt=0;R.morphAttributes.position!==void 0&&(nt=1),R.morphAttributes.normal!==void 0&&(nt=2),R.morphAttributes.color!==void 0&&(nt=3);let Et,Z,mt,_t;if(V){let vt=pn[V];Et=vt.vertexShader,Z=vt.fragmentShader}else{Et=_.vertexShader,Z=_.fragmentShader;let vt=o.getVertexShaderStage(_),ue=o.getFragmentShaderStage(_);o.update(_,vt,ue),mt=vt.id,_t=ue.id}let Lt=s.getRenderTarget(),St=s.state.buffers.depth.getReversed(),$t=C.isInstancedMesh===!0,He=C.isBatchedMesh===!0,Ht=!!_.map,he=!!_.matcap,pe=!!B,ee=pe&&B.isPMREMTexture===!0,oi=!!_.aoMap,Xe=!!_.lightMap,Ai=!!_.bumpMap&&_.wireframe===!1,Pe=!!_.normalMap,an=!!_.displacementMap,Qe=!!_.emissiveMap,Hi=!!_.metalnessMap,Gi=!!_.roughnessMap,Vi=_.anisotropy>0,H=_.clearcoat>0,Wi=_.diffuseRoughness>0,Se=_.dispersion>0,we=_.retroreflectivity>0,yt=_.iridescence>0,qe=_.sheen>0,Bt=_.transmission>0,Xt=Vi&&!!_.anisotropyMap,I=H&&!!_.clearcoatMap,w=H&&!!_.clearcoatNormalMap,X=H&&!!_.clearcoatRoughnessMap,ot=Wi&&!!_.diffuseRoughnessMap,et=yt&&!!_.iridescenceMap,ht=yt&&!!_.iridescenceThicknessMap,gt=qe&&!!_.sheenColorMap,K=qe&&!!_.sheenRoughnessMap,Q=!!_.specularMap,dt=!!_.specularColorMap,F=!!_.specularIntensityMap,tt=Bt&&!!_.transmissionMap,j=Bt&&!!_.thicknessMap,ft=!!_.gradientMap,ct=!!_.alphaMap,ut=_.alphaTest>0,Nt=!!_.alphaHash,Zt=!!_.extensions,lt=dn;_.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(lt=s.toneMapping);let Ot=ee?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Yt={shaderID:V,shaderType:_.type,shaderName:_.name,vertexShader:Et,fragmentShader:Z,defines:_.defines,customVertexShaderID:mt,customFragmentShaderID:_t,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:G,batching:He,batchingColor:He&&C._colorsTexture!==null,instancing:$t,instancingColor:$t&&C.instanceColor!==null,instancingMorph:$t&&C.morphTexture!==null,outputColorSpace:Lt===null?s.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ht,matcap:he,envMap:pe,envMapMode:pe&&B.mapping,envMapPMREM:ee,envMapMaxLod:ee?Ot.length-1:null,envMapSize:ee?Ot[0].width:null,aoMap:oi,lightMap:Xe,bumpMap:Ai,normalMap:Pe,displacementMap:an,emissiveMap:Qe,normalMapObjectSpace:Pe&&_.normalMapType===yf,normalMapTangentSpace:Pe&&_.normalMapType===lc,packedNormalMap:Pe&&_.normalMapType===lc&&Y_(_.normalMap.format),metalnessMap:Hi,roughnessMap:Gi,anisotropy:Vi,anisotropyMap:Xt,clearcoat:H,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:X,diffuseRoughness:Wi,diffuseRoughnessMap:ot,dispersion:Se,retroreflection:we,iridescence:yt,iridescenceMap:et,iridescenceThicknessMap:ht,sheen:qe,sheenColorMap:gt,sheenRoughnessMap:K,specularMap:Q,specularColorMap:dt,specularIntensityMap:F,transmission:Bt,transmissionMap:tt,thicknessMap:j,gradientMap:ft,opaque:_.transparent===!1&&_.blending===br&&_.alphaToCoverage===!1,alphaMap:ct,alphaTest:ut,alphaHash:Nt,combine:_.combine,mapUv:Ht&&f(_.map.channel),aoMapUv:oi&&f(_.aoMap.channel),lightMapUv:Xe&&f(_.lightMap.channel),bumpMapUv:Ai&&f(_.bumpMap.channel),normalMapUv:Pe&&f(_.normalMap.channel),displacementMapUv:an&&f(_.displacementMap.channel),emissiveMapUv:Qe&&f(_.emissiveMap.channel),metalnessMapUv:Hi&&f(_.metalnessMap.channel),roughnessMapUv:Gi&&f(_.roughnessMap.channel),anisotropyMapUv:Xt&&f(_.anisotropyMap.channel),clearcoatMapUv:I&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(_.sheenRoughnessMap.channel),specularMapUv:Q&&f(_.specularMap.channel),specularColorMapUv:dt&&f(_.specularColorMap.channel),specularIntensityMapUv:F&&f(_.specularIntensityMap.channel),transmissionMapUv:tt&&f(_.transmissionMap.channel),thicknessMapUv:j&&f(_.thicknessMap.channel),alphaMapUv:ct&&f(_.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Pe||Vi),vertexNormals:!!R.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!R.attributes.uv&&(Ht||ct),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||R.attributes.normal===void 0&&Pe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:nt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:N.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:lt,decodeVideoTexture:Ht&&_.map.isVideoTexture===!0&&Qt.getTransfer(_.map.colorSpace)===oe,decodeVideoTextureEmissive:Qe&&_.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(_.emissiveMap.colorSpace)===oe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ne,flipSided:_.side===ui,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Zt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&_.extensions.multiDraw===!0||He)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)b.push(P),b.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(p(b,_),g(b,_),b.push(s.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function p(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let b=d[_.type],P;if(b){let A=pn[b];P=Fn.clone(A.uniforms)}else P=_.uniforms;return P}function M(_,b){let P=h.get(b);return P!==void 0?++P.usedTimes:(P=new q_(s,b,_,n),c.push(P),h.set(b,P)),P}function v(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:y,acquireProgram:M,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:S}}function j_(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function J_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function tp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ep(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,x,p,g){let y=s[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:g},s[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=m,y.materialVariant=a(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=p,y.group=g),t++,y}function l(d,f,m,x,p,g,y){y.reversedDepth===!0&&(p=-p);let M=o(d,f,m,x,p,g);m.transmission>0?i.push(M):m.transparent===!0?n.push(M):e.push(M)}function c(d,f,m,x,p,g){let y=o(d,f,m,x,p,g);m.transmission>0?i.unshift(y):m.transparent===!0?n.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||J_),i.length>1&&i.sort(f||tp),n.length>1&&n.sort(f||tp)}function u(){for(let d=t,f=s.length;d<f;d++){let m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function K_(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new ep,s.set(i,[a])):n>=r.length?(a=new ep,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Q_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new st};break;case"SpotLight":e={position:new L,direction:new L,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new st,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new st,groundColor:new st};break;case"RectAreaLight":e={color:new st,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function tv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var ev=0;function iv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function nv(s){let t=new Q_,e=tv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let n=new L,r=new se,a=new se;function o(c){let h=0,u=0,d=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let f=0,m=0,x=0,p=0,g=0,y=0,M=0,v=0,T=0,S=0,_=0,b=0,P=0,A=0;c.sort(iv);for(let N=0,D=c.length;N<D;N++){let R=c[N],U=R.color,O=R.intensity,B=R.distance,V=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===ns?V=R.shadow.map.texture:V=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=U.r*O,u+=U.g*O,d+=U.b*O;else if(R.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(R.sh.coefficients[G],O);A++}else if(R.isSunLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let J=R.shadow,k=e.get(R);k.shadowIntensity=J.intensity,k.shadowBias=J.bias,k.shadowNormalBias=J.normalBias,k.shadowRadius=J.radius,k.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[m]=k,i.sunShadowMap[m]=V;let nt=J.getViewportCount();for(let Et=0;Et<nt;Et++)i.sunShadowMatrix[x+Et]=J.getMatrix(Et),i.sunShadowCascade[x+Et]=J._cascadeData[Et];x+=nt,m++}i.sun[f]=G,f++}else if(R.isDirectionalLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let J=R.shadow,k=e.get(R);k.shadowIntensity=J.intensity,k.shadowBias=J.bias,k.shadowNormalBias=J.normalBias,k.shadowRadius=J.radius,k.shadowMapSize=J.mapSize,i.directionalShadow[p]=k,i.directionalShadowMap[p]=V,i.directionalShadowMatrix[p]=R.shadow.matrix,T++}i.directional[p]=G,p++}else if(R.isSpotLight){let G=t.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(U).multiplyScalar(O),G.distance=B,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,i.spot[y]=G;let J=R.shadow;if(R.map&&(i.spotLightMap[b]=R.map,b++,J.updateMatrices(R),R.castShadow&&P++),i.spotLightMatrix[y]=J.matrix,R.castShadow){let k=e.get(R);k.shadowIntensity=J.intensity,k.shadowBias=J.bias,k.shadowNormalBias=J.normalBias,k.shadowRadius=J.radius,k.shadowMapSize=J.mapSize,i.spotShadow[y]=k,i.spotShadowMap[y]=V,_++}y++}else if(R.isRectAreaLight){let G=t.get(R);G.color.copy(U).multiplyScalar(O),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),i.rectArea[M]=G,M++}else if(R.isPointLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let J=R.shadow,k=e.get(R);k.shadowIntensity=J.intensity,k.shadowBias=J.bias,k.shadowNormalBias=J.normalBias,k.shadowRadius=J.radius,k.shadowMapSize=J.mapSize,k.shadowCameraNear=J.camera.near,k.shadowCameraFar=J.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=R.shadow.matrix,S++}i.point[g]=G,g++}else if(R.isHemisphereLight){let G=t.get(R);G.skyColor.copy(R.color).multiplyScalar(O),G.groundColor.copy(R.groundColor).multiplyScalar(O),i.hemi[v]=G,v++}}M>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.sunLength!==f||C.directionalLength!==p||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==M||C.hemiLength!==v||C.numSunShadows!==m||C.numDirectionalShadows!==T||C.numPointShadows!==S||C.numSpotShadows!==_||C.numSpotMaps!==b||C.numLightProbes!==A)&&(i.sun.length=f,i.directional.length=p,i.spot.length=y,i.rectArea.length=M,i.point.length=g,i.hemi.length=v,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-P,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=A,C.sunLength=f,C.directionalLength=p,C.pointLength=g,C.spotLength=y,C.rectAreaLength=M,C.hemiLength=v,C.numSunShadows=m,C.numDirectionalShadows=T,C.numPointShadows=S,C.numSpotShadows=_,C.numSpotMaps=b,C.numLightProbes=A,i.version=ev++)}function l(c,h){let u=0,d=0,f=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let v=c[y];if(v.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(g),d++}else if(v.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(g),m++}else if(v.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let T=i.hemi[p];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function ip(s){let t=new nv(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function sv(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new ip(s),t.set(n,[o])):r>=a.length?(o=new ip(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var rv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,av=`uniform sampler2D shadow_pass;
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
}`,ov=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],lv=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],np=new se,Xa=new L,Eu=new L;function cv(s,t,e){let i=new Jn,n=new at,r=new at,a=new xe,o=new cl,l=new hl,c={},h=e.maxTextureSize,u={[is]:ui,[ui]:is,[Ne]:Ne},d=new Me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:rv,fragmentShader:av}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new ce;m.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ft(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ts;let g=this.type;this.render=function(S,_,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Yd&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ts);let P=s.getRenderTarget(),A=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),N=s.state;N.setBlending(In),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=g!==this.type;D&&_.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(U=>U.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,U=S.length;R<U;R++){let O=S[R],B=O.shadow;if(B===void 0){zt("WebGLShadowMap:",O,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);let V=B.getFrameExtents();n.multiply(V),r.copy(B.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/V.x),n.x=r.x*V.x,B.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/V.y),n.y=r.y*V.y,B.mapSize.y=r.y));let G=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=G,B.map===null||D===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===vr){if(O.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new ze(n.x,n.y,{format:ns,type:Ze,minFilter:ci,magFilter:ci,generateMipmaps:!1}),B.map.texture.name=O.name+".shadowMap",B.map.depthTexture=new Pn(n.x,n.y,$i),B.map.depthTexture.name=O.name+".shadowMapDepth",B.map.depthTexture.format=Cn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ni,B.map.depthTexture.magFilter=ni}else O.isPointLight?(B.map=new $a(n.x),B.map.depthTexture=new da(n.x,en)):(B.map=new ze(n.x,n.y),B.map.depthTexture=new Pn(n.x,n.y,en)),B.map.depthTexture.name=O.name+".shadowMap",B.map.depthTexture.format=Cn,this.type===Ts?(B.map.depthTexture.compareFunction=G?au:ru,B.map.depthTexture.minFilter=ci,B.map.depthTexture.magFilter=ci):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ni,B.map.depthTexture.magFilter=ni);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==n.x||B.map.height!==n.y)&&B.map.setSize(n.x,n.y);let J=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();O.isPointLight!==!0&&B.updateMatrices(O,b);let k=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let nt=0;nt<J;nt++){let Et=B.getCamera(nt);if(O.isPointLight){let Z=B.camera,mt=B.matrix,_t=O.distance||Z.far;_t!==Z.far&&(Z.far=_t,Z.updateProjectionMatrix()),Xa.setFromMatrixPosition(O.matrixWorld),Z.position.copy(Xa),Eu.copy(Z.position),Eu.add(ov[nt]),Z.up.copy(lv[nt]),Z.lookAt(Eu),Z.updateMatrixWorld(),mt.makeTranslation(-Xa.x,-Xa.y,-Xa.z),np.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(np,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,nt),s.clear();else{nt===0&&(s.setRenderTarget(B.map),s.clear());let Z=B.getViewport(nt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),N.viewport(a)}i=B.getFrustum(nt),v(_,b,Et,O,k,this.type)}B.isPointLightShadow!==!0&&this.type===vr&&y(B,b),B.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(P,A,C)};function y(S,_){let b=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new ze(n.x,n.y,{format:ns,type:Ze}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(_,null,b,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(_,null,b,f,x,null)}function M(S,_,b,P){let A=null,C=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)A=C;else if(A=b.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let N=A.uuid,D=_.uuid,R=c[N];R===void 0&&(R={},c[N]=R);let U=R[D];U===void 0&&(U=A.clone(),R[D]=U,_.addEventListener("dispose",T)),A=U}if(A.visible=_.visible,A.wireframe=_.wireframe,P===vr?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:u[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=s.properties.get(A);N.light=b}return A}function v(S,_,b,P,A,C){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===vr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let R=t.update(S),U=S.material;if(Array.isArray(U)){let O=R.groups;for(let B=0,V=O.length;B<V;B++){let G=O[B],J=U[G.materialIndex];if(J&&J.visible){let k=M(S,J,P,C);S.onBeforeShadow(s,S,_,b,R,k,G),s.renderBufferDirect(b,null,R,k,S,G),S.onAfterShadow(s,S,_,b,R,k,G)}}}else if(U.visible){let O=M(S,U,P,C);S.onBeforeShadow(s,S,_,b,R,O,null),s.renderBufferDirect(b,null,R,O,S,null),S.onAfterShadow(s,S,_,b,R,O,null)}}let D=S.children;for(let R=0,U=D.length;R<U;R++)v(D[R],_,b,P,A,C)}function T(S){S.target.removeEventListener("dispose",T);for(let b in c){let P=c[b],A=S.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function hv(s,t){function e(){let F=!1,tt=new xe,j=null,ft=new xe(0,0,0,0);return{setMask:function(ct){j!==ct&&!F&&(s.colorMask(ct,ct,ct,ct),j=ct)},setLocked:function(ct){F=ct},setClear:function(ct,ut,Nt,Zt,lt){lt===!0&&(ct*=Zt,ut*=Zt,Nt*=Zt),tt.set(ct,ut,Nt,Zt),ft.equals(tt)===!1&&(s.clearColor(ct,ut,Nt,Zt),ft.copy(tt))},reset:function(){F=!1,j=null,ft.set(-1,0,0,0)}}}function i(){let F=!1,tt=!1,j=null,ft=null,ct=null;return{setReversed:function(ut){if(tt!==ut){let Nt=t.get("EXT_clip_control");ut?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),tt=ut;let Zt=ct;ct=null,this.setClear(Zt)}},getReversed:function(){return tt},setTest:function(ut){ut?St(s.DEPTH_TEST):$t(s.DEPTH_TEST)},setMask:function(ut){j!==ut&&!F&&(s.depthMask(ut),j=ut)},setFunc:function(ut){if(tt&&(ut=Rf[ut]),ft!==ut){switch(ut){case Ho:s.depthFunc(s.NEVER);break;case Go:s.depthFunc(s.ALWAYS);break;case Vo:s.depthFunc(s.LESS);break;case ir:s.depthFunc(s.LEQUAL);break;case Wo:s.depthFunc(s.EQUAL);break;case Xo:s.depthFunc(s.GEQUAL);break;case qo:s.depthFunc(s.GREATER);break;case $o:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ft=ut}},setLocked:function(ut){F=ut},setClear:function(ut){ct!==ut&&(ct=ut,tt&&(ut=1-ut),s.clearDepth(ut))},reset:function(){F=!1,j=null,ft=null,ct=null,tt=!1}}}function n(){let F=!1,tt=null,j=null,ft=null,ct=null,ut=null,Nt=null,Zt=null,lt=null;return{setTest:function(Ot){F||(Ot?St(s.STENCIL_TEST):$t(s.STENCIL_TEST))},setMask:function(Ot){tt!==Ot&&!F&&(s.stencilMask(Ot),tt=Ot)},setFunc:function(Ot,Yt,vt){(j!==Ot||ft!==Yt||ct!==vt)&&(s.stencilFunc(Ot,Yt,vt),j=Ot,ft=Yt,ct=vt)},setOp:function(Ot,Yt,vt){(ut!==Ot||Nt!==Yt||Zt!==vt)&&(s.stencilOp(Ot,Yt,vt),ut=Ot,Nt=Yt,Zt=vt)},setLocked:function(Ot){F=Ot},setClear:function(Ot){lt!==Ot&&(s.clearStencil(Ot),lt=Ot)},reset:function(){F=!1,tt=null,j=null,ft=null,ct=null,ut=null,Nt=null,Zt=null,lt=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],x=null,p=!1,g=null,y=null,M=null,v=null,T=null,S=null,_=null,b=new st(0,0,0),P=0,A=!1,C=null,N=null,D=null,R=null,U=null,O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,V=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=V>=2);let J=null,k={},nt=s.getParameter(s.SCISSOR_BOX),Et=s.getParameter(s.VIEWPORT),Z=new xe().fromArray(nt),mt=new xe().fromArray(Et);function _t(F,tt,j,ft){let ct=new Uint8Array(4),ut=s.createTexture();s.bindTexture(F,ut),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Nt=0;Nt<j;Nt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(tt,0,s.RGBA,1,1,ft,0,s.RGBA,s.UNSIGNED_BYTE,ct):s.texImage2D(tt+Nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ct);return ut}let Lt={};Lt[s.TEXTURE_2D]=_t(s.TEXTURE_2D,s.TEXTURE_2D,1),Lt[s.TEXTURE_CUBE_MAP]=_t(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[s.TEXTURE_2D_ARRAY]=_t(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Lt[s.TEXTURE_3D]=_t(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),St(s.DEPTH_TEST),a.setFunc(ir),Ai(!1),Pe(qh),St(s.CULL_FACE),oi(In);function St(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function $t(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function He(F,tt){return d[F]!==tt?(s.bindFramebuffer(F,tt),d[F]=tt,F===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=tt),F===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=tt),!0):!1}function Ht(F,tt){let j=m,ft=!1;if(F){j=f.get(tt),j===void 0&&(j=[],f.set(tt,j));let ct=F.textures;if(j.length!==ct.length||j[0]!==s.COLOR_ATTACHMENT0){for(let ut=0,Nt=ct.length;ut<Nt;ut++)j[ut]=s.COLOR_ATTACHMENT0+ut;j.length=ct.length,ft=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,ft=!0);ft&&s.drawBuffers(j)}function he(F){return x!==F?(s.useProgram(F),x=F,!0):!1}let pe={[As]:s.FUNC_ADD,[jd]:s.FUNC_SUBTRACT,[Jd]:s.FUNC_REVERSE_SUBTRACT};pe[Kd]=s.MIN,pe[Qd]=s.MAX;let ee={[tf]:s.ZERO,[ef]:s.ONE,[nf]:s.SRC_COLOR,[Zh]:s.SRC_ALPHA,[cf]:s.SRC_ALPHA_SATURATE,[of]:s.DST_COLOR,[rf]:s.DST_ALPHA,[sf]:s.ONE_MINUS_SRC_COLOR,[jh]:s.ONE_MINUS_SRC_ALPHA,[lf]:s.ONE_MINUS_DST_COLOR,[af]:s.ONE_MINUS_DST_ALPHA,[hf]:s.CONSTANT_COLOR,[uf]:s.ONE_MINUS_CONSTANT_COLOR,[df]:s.CONSTANT_ALPHA,[ff]:s.ONE_MINUS_CONSTANT_ALPHA};function oi(F,tt,j,ft,ct,ut,Nt,Zt,lt,Ot){if(F===In){p===!0&&($t(s.BLEND),p=!1);return}if(p===!1&&(St(s.BLEND),p=!0),F!==Zd){if(F!==g||Ot!==A){if((y!==As||T!==As)&&(s.blendEquation(s.FUNC_ADD),y=As,T=As),Ot)switch(F){case br:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Be:s.blendFunc(s.ONE,s.ONE);break;case $h:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Yh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Vt("WebGLState: Invalid blending: ",F);break}else switch(F){case br:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Be:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case $h:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yh:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",F);break}M=null,v=null,S=null,_=null,b.set(0,0,0),P=0,g=F,A=Ot}return}ct=ct||tt,ut=ut||j,Nt=Nt||ft,(tt!==y||ct!==T)&&(s.blendEquationSeparate(pe[tt],pe[ct]),y=tt,T=ct),(j!==M||ft!==v||ut!==S||Nt!==_)&&(s.blendFuncSeparate(ee[j],ee[ft],ee[ut],ee[Nt]),M=j,v=ft,S=ut,_=Nt),(Zt.equals(b)===!1||lt!==P)&&(s.blendColor(Zt.r,Zt.g,Zt.b,lt),b.copy(Zt),P=lt),g=F,A=!1}function Xe(F,tt){F.side===Ne?$t(s.CULL_FACE):St(s.CULL_FACE);let j=F.side===ui;tt&&(j=!j),Ai(j),F.blending===br&&F.transparent===!1?oi(In):oi(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let ft=F.stencilWrite;o.setTest(ft),ft&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Qe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?St(s.SAMPLE_ALPHA_TO_COVERAGE):$t(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ai(F){C!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),C=F)}function Pe(F){F!==qd?(St(s.CULL_FACE),F!==N&&(F===qh?s.cullFace(s.BACK):F===$d?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):$t(s.CULL_FACE),N=F}function an(F){F!==D&&(B&&s.lineWidth(F),D=F)}function Qe(F,tt,j){F?(St(s.POLYGON_OFFSET_FILL),(R!==tt||U!==j)&&(R=tt,U=j,a.getReversed()&&(tt=-tt,j=-j),s.polygonOffset(tt,j))):$t(s.POLYGON_OFFSET_FILL)}function Hi(F){F?St(s.SCISSOR_TEST):$t(s.SCISSOR_TEST)}function Gi(F){F===void 0&&(F=s.TEXTURE0+O-1),J!==F&&(s.activeTexture(F),J=F)}function Vi(F,tt,j){j===void 0&&(J===null?j=s.TEXTURE0+O-1:j=J);let ft=k[j];ft===void 0&&(ft={type:void 0,texture:void 0},k[j]=ft),(ft.type!==F||ft.texture!==tt)&&(J!==j&&(s.activeTexture(j),J=j),s.bindTexture(F,tt||Lt[F]),ft.type=F,ft.texture=tt)}function H(){let F=k[J];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Wi(){try{s.compressedTexImage2D(...arguments)}catch(F){Vt("WebGLState:",F)}}function Se(){try{s.compressedTexImage3D(...arguments)}catch(F){Vt("WebGLState:",F)}}function we(){try{s.texSubImage2D(...arguments)}catch(F){Vt("WebGLState:",F)}}function yt(){try{s.texSubImage3D(...arguments)}catch(F){Vt("WebGLState:",F)}}function qe(){try{s.compressedTexSubImage2D(...arguments)}catch(F){Vt("WebGLState:",F)}}function Bt(){try{s.compressedTexSubImage3D(...arguments)}catch(F){Vt("WebGLState:",F)}}function Xt(){try{s.texStorage2D(...arguments)}catch(F){Vt("WebGLState:",F)}}function I(){try{s.texStorage3D(...arguments)}catch(F){Vt("WebGLState:",F)}}function w(){try{s.texImage2D(...arguments)}catch(F){Vt("WebGLState:",F)}}function X(){try{s.texImage3D(...arguments)}catch(F){Vt("WebGLState:",F)}}function ot(F){return u[F]!==void 0?u[F]:s.getParameter(F)}function et(F,tt){u[F]!==tt&&(s.pixelStorei(F,tt),u[F]=tt)}function ht(F){Z.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),Z.copy(F))}function gt(F){mt.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),mt.copy(F))}function K(F,tt){let j=c.get(tt);j===void 0&&(j=new WeakMap,c.set(tt,j));let ft=j.get(F);ft===void 0&&(ft=s.getUniformBlockIndex(tt,F.name),s.uniformBlockBinding(tt,ft,ft),j.set(F,ft))}function Q(F,tt,j){let ct=c.get(tt).get(F);l[ct]!==j&&(s.bindBufferBase(s.UNIFORM_BUFFER,ct,j),l[ct]=j)}function dt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},J=null,k={},d={},l={},f=new WeakMap,m=[],x=null,p=!1,g=null,y=null,M=null,v=null,T=null,S=null,_=null,b=new st(0,0,0),P=0,A=!1,C=null,N=null,D=null,R=null,U=null,Z.set(0,0,s.canvas.width,s.canvas.height),mt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:St,disable:$t,bindFramebuffer:He,drawBuffers:Ht,useProgram:he,setBlending:oi,setMaterial:Xe,setFlipSided:Ai,setCullFace:Pe,setLineWidth:an,setPolygonOffset:Qe,setScissorTest:Hi,activeTexture:Gi,bindTexture:Vi,unbindTexture:H,compressedTexImage2D:Wi,compressedTexImage3D:Se,texImage2D:w,texImage3D:X,pixelStorei:et,getParameter:ot,updateUBOMapping:K,uniformBlockBinding:Q,texStorage2D:Xt,texStorage3D:I,texSubImage2D:we,texSubImage3D:yt,compressedTexSubImage2D:qe,compressedTexSubImage3D:Bt,scissor:ht,viewport:gt,reset:dt}}function uv(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,x=new FinalizationRegistry(I=>m.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return p?new OffscreenCanvas(I,w):Qr("canvas")}function y(I,w,X){let ot=1,et=Xt(I);if((et.width>X||et.height>X)&&(ot=X/Math.max(et.width,et.height)),ot<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ht=Math.floor(ot*et.width),gt=Math.floor(ot*et.height);d===void 0&&(d=g(ht,gt));let K=w?g(ht,gt):d;return K.width=ht,K.height=gt,K.getContext("2d").drawImage(I,0,0,ht,gt),zt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ht+"x"+gt+")."),K}else return"data"in I&&zt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),I;return I}function M(I){return I.generateMipmaps}function v(I){s.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(I,w,X,ot,et,ht=!1){if(I!==null){if(s[I]!==void 0)return s[I];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let gt;ot&&(gt=t.get("EXT_texture_norm16"),gt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=w;if(w===s.RED&&(X===s.FLOAT&&(K=s.R32F),X===s.HALF_FLOAT&&(K=s.R16F),X===s.UNSIGNED_BYTE&&(K=s.R8),X===s.UNSIGNED_SHORT&&gt&&(K=gt.R16_EXT),X===s.SHORT&&gt&&(K=gt.R16_SNORM_EXT)),w===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(K=s.R8UI),X===s.UNSIGNED_SHORT&&(K=s.R16UI),X===s.UNSIGNED_INT&&(K=s.R32UI),X===s.BYTE&&(K=s.R8I),X===s.SHORT&&(K=s.R16I),X===s.INT&&(K=s.R32I)),w===s.RG&&(X===s.FLOAT&&(K=s.RG32F),X===s.HALF_FLOAT&&(K=s.RG16F),X===s.UNSIGNED_BYTE&&(K=s.RG8),X===s.UNSIGNED_SHORT&&gt&&(K=gt.RG16_EXT),X===s.SHORT&&gt&&(K=gt.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(K=s.RG8UI),X===s.UNSIGNED_SHORT&&(K=s.RG16UI),X===s.UNSIGNED_INT&&(K=s.RG32UI),X===s.BYTE&&(K=s.RG8I),X===s.SHORT&&(K=s.RG16I),X===s.INT&&(K=s.RG32I)),w===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(K=s.RGB8UI),X===s.UNSIGNED_SHORT&&(K=s.RGB16UI),X===s.UNSIGNED_INT&&(K=s.RGB32UI),X===s.BYTE&&(K=s.RGB8I),X===s.SHORT&&(K=s.RGB16I),X===s.INT&&(K=s.RGB32I)),w===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),X===s.UNSIGNED_INT&&(K=s.RGBA32UI),X===s.BYTE&&(K=s.RGBA8I),X===s.SHORT&&(K=s.RGBA16I),X===s.INT&&(K=s.RGBA32I)),w===s.RGB&&(X===s.UNSIGNED_SHORT&&gt&&(K=gt.RGB16_EXT),X===s.SHORT&&gt&&(K=gt.RGB16_SNORM_EXT),X===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),w===s.RGBA){let Q=ht?Kr:Qt.getTransfer(et);X===s.FLOAT&&(K=s.RGBA32F),X===s.HALF_FLOAT&&(K=s.RGBA16F),X===s.UNSIGNED_BYTE&&(K=Q===oe?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT&&gt&&(K=gt.RGBA16_EXT),X===s.SHORT&&gt&&(K=gt.RGBA16_SNORM_EXT),X===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(I,w){let X;return I?w===null||w===en||w===Ps?X=s.DEPTH24_STENCIL8:w===$i?X=s.DEPTH32F_STENCIL8:w===Sr&&(X=s.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===en||w===Ps?X=s.DEPTH_COMPONENT24:w===$i?X=s.DEPTH_COMPONENT32F:w===Sr&&(X=s.DEPTH_COMPONENT16),X}function b(I,w){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==ni&&I.minFilter!==ci?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function P(I){let w=new WeakRef(I);i.get(I).__ref=w,m.add(w),x.register(I,w,w)}function A(I){let w=i.get(I).__ref;w!==void 0&&(m.delete(w),x.unregister(w))}function C(I){D(I.target)}function N(I){R(I.target)}function D(I){I.removeEventListener("dispose",C),A(I),O(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function R(I){I.removeEventListener("dispose",N),A(I),V(I)}function U(){for(let I of m){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?R(w):D(w))}m.clear(),u.clear()}function O(I){let w=i.get(I);if(w.__webglInit===void 0)return;let X=I.source,ot=f.get(X);if(ot){let et=ot[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&B(I),Object.keys(ot).length===0&&f.delete(X)}i.remove(I)}function B(I){let w=i.get(I);s.deleteTexture(w.__webglTexture);let X=I.source,ot=f.get(X);delete ot[w.__cacheKey],a.memory.textures--}function V(I){let w=i.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let X=I.depthTexture;if(X&&X.renderTarget===I&&D(X),I.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(w.__webglFramebuffer[et]))for(let ht=0;ht<w.__webglFramebuffer[et].length;ht++)s.deleteFramebuffer(w.__webglFramebuffer[et][ht]);else s.deleteFramebuffer(w.__webglFramebuffer[et]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[et])}else{if(Array.isArray(w.__webglFramebuffer))for(let et=0;et<w.__webglFramebuffer.length;et++)s.deleteFramebuffer(w.__webglFramebuffer[et]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let et=0;et<w.__webglColorRenderbuffer.length;et++)w.__webglColorRenderbuffer[et]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[et]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ot=I.textures;for(let et=0,ht=ot.length;et<ht;et++){let gt=i.get(ot[et]);gt.__webglTexture&&(s.deleteTexture(gt.__webglTexture),a.memory.textures--),i.remove(ot[et])}i.remove(I)}let G=0;function J(){G=0}function k(){return G}function nt(I){G=I}function Et(){let I=G;return I>=n.maxTextures&&zt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+n.maxTextures),G+=1,I}function Z(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function mt(I,w){let X=i.get(I);if(I.isVideoTexture&&qe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){let ot=I.image;if(ot===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Xe(X,I,w);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+w)}function _t(I,w){let X=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){Xe(X,I,w);return}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+w)}function Lt(I,w){let X=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){Xe(X,I,w);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+w)}function St(I,w){let X=i.get(I);if(I.version>0&&X.__version!==I.version){Ai(X,I,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+w)}let $t={[nr]:s.REPEAT,[ln]:s.CLAMP_TO_EDGE,[Yo]:s.MIRRORED_REPEAT},He={[ni]:s.NEAREST,[gf]:s.NEAREST_MIPMAP_NEAREST,[za]:s.NEAREST_MIPMAP_LINEAR,[ci]:s.LINEAR,[El]:s.LINEAR_MIPMAP_NEAREST,[Ln]:s.LINEAR_MIPMAP_LINEAR},Ht={[vf]:s.NEVER,[ou]:s.ALWAYS,[bf]:s.LESS,[ru]:s.LEQUAL,[Mf]:s.EQUAL,[au]:s.GEQUAL,[Sf]:s.GREATER,[wf]:s.NOTEQUAL};function he(I,w){if(w.type===$i&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===ci||w.magFilter===El||w.magFilter===za||w.magFilter===Ln||w.minFilter===ci||w.minFilter===El||w.minFilter===za||w.minFilter===Ln)&&zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,$t[w.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,$t[w.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,$t[w.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,He[w.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,He[w.minFilter]),w.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,Ht[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ni||w.minFilter!==za&&w.minFilter!==Ln||w.type===$i&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function pe(I,w){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",C),P(w));let ot=w.source,et=f.get(ot);et===void 0&&(et={},f.set(ot,et));let ht=Z(w);if(ht!==I.__cacheKey){et[ht]===void 0&&(et[ht]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),et[ht].usedTimes++;let gt=et[I.__cacheKey];gt!==void 0&&(et[I.__cacheKey].usedTimes--,gt.usedTimes===0&&B(w)),I.__cacheKey=ht,I.__webglTexture=et[ht].texture}return X}function ee(I,w,X){return Math.floor(Math.floor(I/X)/w)}function oi(I,w,X,ot){let ht=I.updateRanges;if(ht.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,X,ot,w.data);else{ht.sort((F,tt)=>F.start-tt.start);let gt=0;for(let F=1;F<ht.length;F++){let tt=ht[gt],j=ht[F],ft=tt.start+tt.count,ct=ee(j.start,w.width,4),ut=ee(tt.start,w.width,4);j.start<=ft+1&&ct===ut&&ee(j.start+j.count-1,w.width,4)===ct?tt.count=Math.max(tt.count,j.start+j.count-tt.start):(++gt,ht[gt]=j)}ht.length=gt+1;let K=e.getParameter(s.UNPACK_ROW_LENGTH),Q=e.getParameter(s.UNPACK_SKIP_PIXELS),dt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let F=0,tt=ht.length;F<tt;F++){let j=ht[F],ft=Math.floor(j.start/4),ct=Math.ceil(j.count/4),ut=ft%w.width,Nt=Math.floor(ft/w.width),Zt=ct,lt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(s.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(s.TEXTURE_2D,0,ut,Nt,Zt,lt,X,ot,w.data)}I.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,K),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(s.UNPACK_SKIP_ROWS,dt)}}function Xe(I,w,X){let ot=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ot=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ot=s.TEXTURE_3D);let et=pe(I,w),ht=w.source;e.bindTexture(ot,I.__webglTexture,s.TEXTURE0+X);let gt=i.get(ht);if(ht.version!==gt.__version||et===!0){if(e.activeTexture(s.TEXTURE0+X),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let lt=Qt.getPrimaries(Qt.workingColorSpace),Ot=w.colorSpace===Nn?null:Qt.getPrimaries(w.colorSpace),Yt=w.colorSpace===Nn||lt===Ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let Q=y(w.image,!1,n.maxTextureSize);Q=Bt(w,Q);let dt=r.convert(w.format,w.colorSpace),F=r.convert(w.type),tt=S(w.internalFormat,dt,F,w.normalized,w.colorSpace,w.isVideoTexture);he(ot,w);let j,ft=w.mipmaps,ct=w.isVideoTexture!==!0,ut=gt.__version===void 0||et===!0,Nt=ht.dataReady,Zt=b(w,Q);if(w.isDepthTexture)tt=_(w.format===Dn,w.type),ut&&(ct?e.texStorage2D(s.TEXTURE_2D,1,tt,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,tt,Q.width,Q.height,0,dt,F,null));else if(w.isDataTexture)if(ft.length>0){ct&&ut&&e.texStorage2D(s.TEXTURE_2D,Zt,tt,ft[0].width,ft[0].height);for(let lt=0,Ot=ft.length;lt<Ot;lt++)j=ft[lt],ct?Nt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,j.width,j.height,dt,F,j.data):e.texImage2D(s.TEXTURE_2D,lt,tt,j.width,j.height,0,dt,F,j.data);w.generateMipmaps=!1}else ct?(ut&&e.texStorage2D(s.TEXTURE_2D,Zt,tt,Q.width,Q.height),Nt&&oi(w,Q,dt,F)):e.texImage2D(s.TEXTURE_2D,0,tt,Q.width,Q.height,0,dt,F,Q.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ct&&ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,tt,ft[0].width,ft[0].height,Q.depth);for(let lt=0,Ot=ft.length;lt<Ot;lt++)if(j=ft[lt],w.format!==nn)if(dt!==null)if(ct){if(Nt)if(w.layerUpdates.size>0){let Yt=yu(j.width,j.height,w.format,w.type);for(let vt of w.layerUpdates){let ue=j.data.subarray(vt*Yt/j.data.BYTES_PER_ELEMENT,(vt+1)*Yt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,vt,j.width,j.height,1,dt,ue)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,j.width,j.height,Q.depth,dt,j.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,lt,tt,j.width,j.height,Q.depth,0,j.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?Nt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,j.width,j.height,Q.depth,dt,F,j.data):e.texImage3D(s.TEXTURE_2D_ARRAY,lt,tt,j.width,j.height,Q.depth,0,dt,F,j.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ct&&ut&&e.texStorage2D(s.TEXTURE_2D,Zt,tt,ft[0].width,ft[0].height);for(let lt=0,Ot=ft.length;lt<Ot;lt++)j=ft[lt],w.format!==nn?dt!==null?ct?Nt&&e.compressedTexSubImage2D(s.TEXTURE_2D,lt,0,0,j.width,j.height,dt,j.data):e.compressedTexImage2D(s.TEXTURE_2D,lt,tt,j.width,j.height,0,j.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?Nt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,j.width,j.height,dt,F,j.data):e.texImage2D(s.TEXTURE_2D,lt,tt,j.width,j.height,0,dt,F,j.data)}else if(w.isDataArrayTexture)if(ct){if(ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,tt,Q.width,Q.height,Q.depth),Nt)if(w.layerUpdates.size>0){let lt=yu(Q.width,Q.height,w.format,w.type);for(let Ot of w.layerUpdates){let Yt=Q.data.subarray(Ot*lt/Q.data.BYTES_PER_ELEMENT,(Ot+1)*lt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ot,Q.width,Q.height,1,dt,F,Yt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,dt,F,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,tt,Q.width,Q.height,Q.depth,0,dt,F,Q.data);else if(w.isData3DTexture)ct?(ut&&e.texStorage3D(s.TEXTURE_3D,Zt,tt,Q.width,Q.height,Q.depth),Nt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,dt,F,Q.data)):e.texImage3D(s.TEXTURE_3D,0,tt,Q.width,Q.height,Q.depth,0,dt,F,Q.data);else if(w.isFramebufferTexture){if(ut)if(ct)e.texStorage2D(s.TEXTURE_2D,Zt,tt,Q.width,Q.height);else{let lt=Q.width,Ot=Q.height;for(let Yt=0;Yt<Zt;Yt++)e.texImage2D(s.TEXTURE_2D,Yt,tt,lt,Ot,0,dt,F,null),lt>>=1,Ot>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in s){let lt=s.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),Q.parentNode!==lt){lt.appendChild(Q),u.add(w),lt.onpaint=Ot=>{let Yt=Ot.changedElements;for(let vt of u)Yt.includes(vt.image)&&(vt.needsUpdate=!0)},lt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Q);else{let Yt=s.RGBA,vt=s.RGBA,ue=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Yt,vt,ue,Q)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ft.length>0){if(ct&&ut){let lt=Xt(ft[0]);e.texStorage2D(s.TEXTURE_2D,Zt,tt,lt.width,lt.height)}for(let lt=0,Ot=ft.length;lt<Ot;lt++)j=ft[lt],ct?Nt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,dt,F,j):e.texImage2D(s.TEXTURE_2D,lt,tt,dt,F,j);w.generateMipmaps=!1}else if(ct){if(ut){let lt=Xt(Q);e.texStorage2D(s.TEXTURE_2D,Zt,tt,lt.width,lt.height)}Nt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt,F,Q)}else e.texImage2D(s.TEXTURE_2D,0,tt,dt,F,Q);M(w)&&w.mipmapsAutoUpdate===!0&&v(ot),gt.__version=ht.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Ai(I,w,X){if(w.image.length!==6)return;let ot=pe(I,w),et=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+X);let ht=i.get(et);if(et.version!==ht.__version||ot===!0){e.activeTexture(s.TEXTURE0+X);let gt=Qt.getPrimaries(Qt.workingColorSpace),K=w.colorSpace===Nn?null:Qt.getPrimaries(w.colorSpace),Q=w.colorSpace===Nn||gt===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let dt=w.isCompressedTexture||w.image[0].isCompressedTexture,F=w.image[0]&&w.image[0].isDataTexture,tt=[];for(let vt=0;vt<6;vt++)!dt&&!F?tt[vt]=y(w.image[vt],!0,n.maxCubemapSize):tt[vt]=F?w.image[vt].image:w.image[vt],tt[vt]=Bt(w,tt[vt]);let j=tt[0],ft=r.convert(w.format,w.colorSpace),ct=r.convert(w.type),ut=S(w.internalFormat,ft,ct,w.normalized,w.colorSpace),Nt=w.isVideoTexture!==!0,Zt=ht.__version===void 0||ot===!0,lt=et.dataReady,Ot=b(w,j);he(s.TEXTURE_CUBE_MAP,w);let Yt;if(w.isDepthTexture){if(ut=_(w.format===Dn,w.type),Zt)if(Nt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ut,j.width,j.height);else for(let vt=0;vt<6;vt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,j.width,j.height,0,ft,ct,null)}else if(dt){Nt&&Zt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ot,ut,j.width,j.height);for(let vt=0;vt<6;vt++){Yt=tt[vt].mipmaps;for(let ue=0;ue<Yt.length;ue++){let ti=Yt[ue];w.format!==nn?ft!==null?Nt?lt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ue,0,0,ti.width,ti.height,ft,ti.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ue,ut,ti.width,ti.height,0,ti.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ue,0,0,ti.width,ti.height,ft,ct,ti.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ue,ut,ti.width,ti.height,0,ft,ct,ti.data)}}}else{if(Yt=w.mipmaps,Nt&&Zt){Yt.length>0&&Ot++;let vt=Xt(tt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ot,ut,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(F){Nt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,tt[vt].width,tt[vt].height,ft,ct,tt[vt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,tt[vt].width,tt[vt].height,0,ft,ct,tt[vt].data);for(let ue=0;ue<Yt.length;ue++){let Wn=Yt[ue].image[vt].image;Nt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ue+1,0,0,Wn.width,Wn.height,ft,ct,Wn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ue+1,ut,Wn.width,Wn.height,0,ft,ct,Wn.data)}}else{Nt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ft,ct,tt[vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,ft,ct,tt[vt]);for(let ue=0;ue<Yt.length;ue++){let ti=Yt[ue];Nt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ue+1,0,0,ft,ct,ti.image[vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ue+1,ut,ft,ct,ti.image[vt])}}}M(w)&&w.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),ht.__version=et.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Pe(I,w,X,ot,et,ht){let gt=r.convert(X.format,X.colorSpace),K=r.convert(X.type),Q=S(X.internalFormat,gt,K,X.normalized,X.colorSpace),dt=i.get(w),F=i.get(X);if(F.__renderTarget=w,!dt.__hasExternalTextures){let tt=Math.max(1,w.width>>ht),j=Math.max(1,w.height>>ht);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,ht,Q,tt,j,w.depth,0,gt,K,null):e.texImage2D(et,ht,Q,tt,j,0,gt,K,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),yt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,et,F.__webglTexture,0,we(w)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ot,et,F.__webglTexture,ht),e.bindFramebuffer(s.FRAMEBUFFER,null)}function an(I,w,X){if(s.bindRenderbuffer(s.RENDERBUFFER,I),w.depthBuffer){let ot=w.depthTexture,et=ot&&ot.isDepthTexture?ot.type:null,ht=_(w.stencilBuffer,et),gt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;yt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,we(w),ht,w.width,w.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,we(w),ht,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,ht,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,gt,s.RENDERBUFFER,I)}else{let ot=w.textures;for(let et=0;et<ot.length;et++){let ht=ot[et],gt=r.convert(ht.format,ht.colorSpace),K=r.convert(ht.type),Q=S(ht.internalFormat,gt,K,ht.normalized,ht.colorSpace);yt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,we(w),Q,w.width,w.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,we(w),Q,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Q,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Qe(I,w,X){let ot=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(w.depthTexture);et.__renderTarget=w;let ht=ot?w.depthTexture.image[0]:w.depthTexture.image;(!et.__webglTexture||ht.width!==w.width||ht.height!==w.height)&&(ht.width=w.width,ht.height=w.height,w.depthTexture.needsUpdate=!0),ot?St(w.depthTexture,0):mt(w.depthTexture,0);let gt=et.__webglTexture,K=we(w),Q=ot?s.TEXTURE_CUBE_MAP_POSITIVE_X+X:s.TEXTURE_2D,dt=w.depthTexture.format===Dn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===Cn)yt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,Q,gt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,dt,Q,gt,0);else if(w.depthTexture.format===Dn)yt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,Q,gt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,dt,Q,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Hi(I){let w=i.get(I),X=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let ot=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ot){let et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ot.removeEventListener("dispose",et)};ot.addEventListener("dispose",et),w.__depthDisposeCallback=et}w.__boundDepthTexture=ot}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let ot=0;ot<6;ot++)Qe(w.__webglFramebuffer[ot],I,ot);else I.texture.mipmaps.length>0?Qe(w.__webglFramebuffer[0],I,0):Qe(w.__webglFramebuffer,I,0);else if(X){w.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[ot]),w.__webglDepthbuffer[ot]===void 0)w.__webglDepthbuffer[ot]=s.createRenderbuffer(),an(w.__webglDepthbuffer[ot],I,!1);else{let et=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=w.__webglDepthbuffer[ot];s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,ht)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),an(w.__webglDepthbuffer,I,!1);else{let et=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,ht)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Gi(I,w,X){let ot=i.get(I);w!==void 0&&Pe(ot.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&Hi(I)}function Vi(I){let w=I.texture,X=i.get(I),ot=i.get(w);I.addEventListener("dispose",N),P(I);let et=I.textures,ht=I.isWebGLCubeRenderTarget===!0,gt=et.length>1;if(gt||(ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture()),ot.__version=w.version,a.memory.textures++),ht){X.__webglFramebuffer=[];for(let K=0;K<6;K++)if(w.mipmaps.length>0){X.__webglFramebuffer[K]=[];for(let Q=0;Q<w.mipmaps.length;Q++)X.__webglFramebuffer[K][Q]=s.createFramebuffer()}else X.__webglFramebuffer[K]=s.createFramebuffer()}else{if(w.mipmaps.length>0){X.__webglFramebuffer=[];for(let K=0;K<w.mipmaps.length;K++)X.__webglFramebuffer[K]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(gt)for(let K=0,Q=et.length;K<Q;K++){let dt=i.get(et[K]);dt.__webglTexture===void 0&&(dt.__webglTexture=s.createTexture(),a.memory.textures++)}if(I.samples>0&&yt(I)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let K=0;K<et.length;K++){let Q=et[K];X.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[K]);let dt=r.convert(Q.format,Q.colorSpace),F=r.convert(Q.type),tt=S(Q.internalFormat,dt,F,Q.normalized,Q.colorSpace,I.isXRRenderTarget===!0),j=we(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,j,tt,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,X.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),an(X.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ht){e.bindTexture(s.TEXTURE_CUBE_MAP,ot.__webglTexture),he(s.TEXTURE_CUBE_MAP,w);for(let K=0;K<6;K++)if(w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)Pe(X.__webglFramebuffer[K][Q],I,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else Pe(X.__webglFramebuffer[K],I,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);M(w)?v(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let K=0,Q=et.length;K<Q;K++){let dt=et[K],F=i.get(dt),tt=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(tt=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(tt,F.__webglTexture),he(tt,dt),Pe(X.__webglFramebuffer,I,dt,s.COLOR_ATTACHMENT0+K,tt,0),M(dt)&&v(tt)}e.unbindTexture()}else{let K=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(K=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,ot.__webglTexture),he(K,w),w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)Pe(X.__webglFramebuffer[Q],I,w,s.COLOR_ATTACHMENT0,K,Q);else Pe(X.__webglFramebuffer,I,w,s.COLOR_ATTACHMENT0,K,0);M(w)?v(K):w.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Hi(I)}function H(I){let w=I.textures;for(let X=0,ot=w.length;X<ot;X++){let et=w[X];if(M(et)&&et.mipmapsAutoUpdate===!0){let ht=T(I),gt=i.get(et).__webglTexture;e.bindTexture(ht,gt),v(ht),e.unbindTexture()}}}let Wi=[];function Se(I){if(I.samples>0){if(yt(I)===!1){let w=I.textures,X=I.width,ot=I.height,et=s.COLOR_BUFFER_BIT,ht=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=i.get(I),K=w.length>1;if(K)for(let dt=0;dt<w.length;dt++)e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let dt=0;dt<w.length;dt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);let F=i.get(w[dt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,F,0)}s.blitFramebuffer(0,0,X,ot,0,0,X,ot,et,s.NEAREST),l===!0&&(Wi.length=0,Wi.push(s.COLOR_ATTACHMENT0+dt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Wi.push(ht),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Wi))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let dt=0;dt<w.length;dt++){e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);let F=i.get(w[dt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,F,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let w=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function we(I){return Math.min(n.maxSamples,I.samples)}function yt(I){let w=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function qe(I){let w=a.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function Bt(I,w){let X=I.colorSpace,ot=I.format,et=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==Jr&&X!==Nn&&(Qt.getTransfer(X)===oe?(ot!==nn||et!==xi)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",X)),w}function Xt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Et,this.resetTextureUnits=J,this.getTextureUnits=k,this.setTextureUnits=nt,this.setTexture2D=mt,this.setTexture2DArray=_t,this.setTexture3D=Lt,this.setTextureCube=St,this.rebindTextures=Gi,this.setupRenderTarget=Vi,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Hi,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=yt,this.dispose=U}function dv(s,t){function e(i,n=Nn){let r,a=Qt.getTransfer(n);if(i===xi)return s.UNSIGNED_BYTE;if(i===Al)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Rl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===eu)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===iu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qh)return s.BYTE;if(i===tu)return s.SHORT;if(i===Sr)return s.UNSIGNED_SHORT;if(i===Tl)return s.INT;if(i===en)return s.UNSIGNED_INT;if(i===$i)return s.FLOAT;if(i===Ze)return s.HALF_FLOAT;if(i===nu)return s.ALPHA;if(i===su)return s.RGB;if(i===nn)return s.RGBA;if(i===Cn)return s.DEPTH_COMPONENT;if(i===Dn)return s.DEPTH_STENCIL;if(i===wr)return s.RED;if(i===Cl)return s.RED_INTEGER;if(i===ns)return s.RG;if(i===Pl)return s.RG_INTEGER;if(i===Il)return s.RGBA_INTEGER;if(i===Ba||i===ka||i===Ha||i===Ga)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ll||i===Dl||i===Nl||i===Ul)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fl||i===Ol||i===zl||i===Bl||i===kl||i===Va||i===Hl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Fl||i===Ol)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===zl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bl)return r.COMPRESSED_R11_EAC;if(i===kl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Va)return r.COMPRESSED_RG11_EAC;if(i===Hl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Gl||i===Vl||i===Wl||i===Xl||i===ql||i===$l||i===Yl||i===Zl||i===jl||i===Jl||i===Kl||i===Ql||i===tc||i===ec)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Gl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ql)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$l)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ql)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ec)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ic||i===nc||i===sc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ic)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rc||i===ac||i===Wa||i===oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===rc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ps?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var fv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pv=`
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

}`,Lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new fa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Me({vertexShader:fv,fragmentShader:pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ft(new wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Du=class extends cn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",p=new Lu,g={},y=e.getContextAttributes(),M=null,v=null,T=[],S=[],_=new at,b=null,P=null,A=new gi;A.viewport=new xe;let C=new gi;C.viewport=new xe;let N=[A,C],D=new bl,R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let mt=T[Z];return mt===void 0&&(mt=new lr,T[Z]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(Z){let mt=T[Z];return mt===void 0&&(mt=new lr,T[Z]=mt),mt.getGripSpace()},this.getHand=function(Z){let mt=T[Z];return mt===void 0&&(mt=new lr,T[Z]=mt),mt.getHandSpace()};function O(Z){let mt=S.indexOf(Z.inputSource);if(mt===-1)return;let _t=T[mt];_t!==void 0&&(_t.update(Z.inputSource,Z.frame,c||a),_t.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){n.removeEventListener("select",O),n.removeEventListener("selectstart",O),n.removeEventListener("selectend",O),n.removeEventListener("squeeze",O),n.removeEventListener("squeezestart",O),n.removeEventListener("squeezeend",O),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",V);for(let Z=0;Z<T.length;Z++){let mt=S[Z];mt!==null&&(S[Z]=null,T[Z].disconnect(mt))}R=null,U=null,p.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(M),f=null,d=null,u=null,n=null,v=null,Et.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",O),n.addEventListener("selectstart",O),n.addEventListener("selectend",O),n.addEventListener("squeeze",O),n.addEventListener("squeezestart",O),n.addEventListener("squeezeend",O),n.addEventListener("end",B),n.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Lt=null,St=null;y.depth&&(St=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=y.stencil?Dn:Cn,Lt=y.stencil?Ps:en);let $t={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer($t),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new ze(d.textureWidth,d.textureHeight,{format:nn,type:xi,depthTexture:new Pn(d.textureWidth,d.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let _t={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,_t),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new ze(f.framebufferWidth,f.framebufferHeight,{format:nn,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Et.setContext(n),Et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function V(Z){for(let mt=0;mt<Z.removed.length;mt++){let _t=Z.removed[mt],Lt=S.indexOf(_t);Lt>=0&&(S[Lt]=null,T[Lt].disconnect(_t))}for(let mt=0;mt<Z.added.length;mt++){let _t=Z.added[mt],Lt=S.indexOf(_t);if(Lt===-1){for(let $t=0;$t<T.length;$t++)if($t>=S.length){S.push(_t),Lt=$t;break}else if(S[$t]===null){S[$t]=_t,Lt=$t;break}if(Lt===-1)break}let St=T[Lt];St&&St.connect(_t)}}function G(Z,mt){mt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(mt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let mt=Z.near,_t=Z.far;p.texture!==null&&(p.depthNear>0&&(mt=p.depthNear),p.depthFar>0&&(_t=p.depthFar)),D.near=C.near=A.near=mt,D.far=C.far=A.far=_t,(R!==D.near||U!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),R=D.near,U=D.far),D.layers.mask=Z.layers.mask|6,A.layers.mask=D.layers.mask&-5,C.layers.mask=D.layers.mask&-3;let Lt=Z.parent,St=D.cameras;G(D,Lt);for(let $t=0;$t<St.length;$t++)G(St[$t],Lt);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),J(Z,D,Lt)};function J(Z,mt,_t){_t===null?Z.matrix.copy(mt.matrixWorld):(Z.matrix.copy(_t.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(mt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(mt.projectionMatrix),Z.projectionMatrixInverse.copy(mt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ar*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(Z){return g[Z]};let k=null;function nt(Z,mt){if(h=mt.getViewerPose(c||a),m=mt,h!==null){let _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Lt=!1;_t.length!==D.cameras.length&&(D.cameras.length=0,Lt=!0);for(let Ht=0;Ht<_t.length;Ht++){let he=_t[Ht],pe=null;if(f!==null)pe=f.getViewport(he);else{let oi=u.getViewSubImage(d,he);pe=oi.viewport,Ht===0&&(t.setRenderTargetTextures(v,oi.colorTexture,oi.depthStencilTexture),t.setRenderTarget(v))}let ee=N[Ht];ee===void 0&&(ee=new gi,ee.layers.enable(Ht),ee.viewport=new xe,N[Ht]=ee),ee.matrix.fromArray(he.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(he.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(pe.x,pe.y,pe.width,pe.height),Ht===0&&(D.matrix.copy(ee.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Lt===!0&&D.cameras.push(ee)}let St=n.enabledFeatures;if(St&&St.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Ht=u.getDepthInformation(_t[0]);Ht&&Ht.isValid&&Ht.texture&&p.init(Ht,n.renderState)}if(St&&St.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Ht=0;Ht<_t.length;Ht++){let he=_t[Ht].camera;if(he){let pe=g[he];pe||(pe=new fa,g[he]=pe);let ee=u.getCameraImage(he);pe.sourceTexture=ee}}}}for(let _t=0;_t<T.length;_t++){let Lt=S[_t],St=T[_t];Lt!==null&&St!==void 0&&St.update(Lt,mt,c||a)}k&&k(Z,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),m=null}let Et=new sp;Et.setAnimationLoop(nt),this.setAnimationLoop=function(Z){k=Z},this.dispose=function(){}}},mv=new se,pp=new Wt;pp.set(-1,0,0,0,1,0,0,0,1);function gv(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,mu(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function n(p,g,y,M,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,v)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,y,M):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===ui&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===ui&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=t.get(g),M=y.envMap,v=y.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(mv.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(pp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,M){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=M*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ui&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let y=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function xv(s,t,e,i){let n={},r={};function a(y,M){let v=M.program;i.uniformBlockBinding(y,v,n[y.id])}function o(y,M){let v=n[y.id];v===void 0&&(m(y),v=l(y),n[y.id]=v,y.addEventListener("dispose",p));let T=M.program;i.updateUBOMapping(y,T);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let M=s.createBuffer(),v=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,v,T),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(y){let M=n[y.id],v=y.uniforms,T=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let S=0,_=v.length;S<_;S++){let b=v[S];if(Array.isArray(b))for(let P=0,A=b.length;P<A;P++)h(b[P],S,P,T);else h(b,S,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,M,v,T){if(d(y,M,v,T)===!0){let S=y.__offset,_=y.value;if(Array.isArray(_)){let b=0;for(let P=0;P<_.length;P++){let A=_[P],C=x(A,!0);u(A,y.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,y.__data)}}function u(y,M,v){typeof y=="number"||typeof y=="boolean"?M[v]=y:y.isMatrix3?(M[v]=y.elements[0],M[v+1]=y.elements[1],M[v+2]=y.elements[2],M[v+3]=0,M[v+4]=y.elements[3],M[v+5]=y.elements[4],M[v+6]=y.elements[5],M[v+7]=0,M[v+8]=y.elements[6],M[v+9]=y.elements[7],M[v+10]=y.elements[8],M[v+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-v),v):y.toArray(M,v)}function d(y,M,v,T){let S=y.value,_=M+"_"+v;if(Array.isArray(S)){T[_]===void 0&&(T[_]=[]);let b=T[_],P=!1;for(let A=0;A<S.length;A++)f(S[A],b,A)===!0&&(P=!0);return P}return f(S,T,_)}function f(y,M,v){if(M[v]===void 0)return typeof y=="number"||typeof y=="boolean"?M[v]=y:ArrayBuffer.isView(y)?M[v]=y.slice():M[v]=y.clone(),!0;{let T=M[v];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return M[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function m(y){let M=y.uniforms,v=0,T=16;for(let _=0,b=M.length;_<b;_++){let P=Array.isArray(M[_])?M[_]:[M[_]];for(let A=0,C=P.length;A<C;A++){let N=P[A],D=Array.isArray(N.value)?N.value:[N.value],R=Array.isArray(M[_])||Array.isArray(N.value),U=v;for(let B=0,V=D.length;B<V;B++){let G=D[B],J=x(G,R),k=v%T,nt=k%J.boundary,Et=k+nt;v+=nt,Et!==0&&T-Et<J.storage&&(v+=T-Et),B===0&&(U=v),v+=J.storage}let O=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new O((v-U)/Float32Array.BYTES_PER_ELEMENT),N.__offset=U}}let S=v%T;return S>0&&(v+=T-S),y.__size=v,y.__cache={},this}function x(y,M){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(y){let M=y.target;M.removeEventListener("dispose",p),s.deleteBuffer(n[M.id]),delete n[M.id],delete r[M.id]}function g(){for(let y in n)s.deleteBuffer(n[y]);n={},r={}}return{bind:a,update:o,dispose:g}}var yv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fn=null;function _v(){return fn===null&&(fn=new vs(yv,16,16,ns,Ze),fn.name="DFG_LUT",fn.minFilter=ci,fn.magFilter=ci,fn.wrapS=ln,fn.wrapT=ln,fn.generateMipmaps=!1,fn.needsUpdate=!0),fn}var pc=class{constructor(t={}){let{canvas:e=Ef(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=xi}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=f,p=new Set([Il,Pl,Cl]),g=new Set([xi,en,Sr,Ps,Al,Rl]),y=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},T=null,S=null,_=[],b=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,C=!1,N=null,D=null,R=null,U=null;this._outputColorSpace=$e;let O=0,B=0,V=null,G=-1,J=null,k=new xe,nt=new xe,Et=null,Z=new st(0),mt=0,_t=e.width,Lt=e.height,St=1,$t=null,He=null,Ht=new xe(0,0,_t,Lt),he=new xe(0,0,_t,Lt),pe=!1,ee=new Jn,oi=new Qo,Xe=!1,Ai=!1,Pe=new se,an=new L,Qe=new xe,Hi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Gi=!1;function Vi(){return V===null?St:1}let H=i;function Wi(E,z){return e.getContext(E,z)}let Se,we,yt,qe,Bt,Xt,I,w,X,ot,et,ht,gt,K,Q,dt,F,tt,j,ft,ct,ut,Nt;try{let E={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ot,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),H===null){let z="webgl2";if(H=Wi(z,E),H===null)throw Wi(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(E){throw e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Vt("WebGLRenderer: "+E.message),E}function Zt(){Se=new Py(H),Se.init(),ct=new dv(H,Se),we=new _y(H,Se,t,ct),yt=new hv(H,Se),we.reversedDepthBuffer&&d&&yt.buffers.depth.setReversed(!0),D=H.createFramebuffer(),R=H.createFramebuffer(),U=H.createFramebuffer(),qe=new Dy(H),Bt=new j_,Xt=new uv(H,Se,yt,Bt,we,ct,qe),I=new Cy(A),w=new U0(H),ut=new xy(H,w),X=new Iy(H,w,qe,ut),ot=new Uy(H,X,w,ut,qe),tt=new Ny(H,we,Xt),Q=new vy(Bt),et=new Z_(A,I,Se,we,ut,Q),ht=new gv(A,Bt),gt=new K_,K=new sv(Se),F=new gy(A,I,yt,ot,m,l),dt=new cv(A,ot,we),Nt=new xv(H,qe,we,yt),j=new yy(H,Se,qe),ft=new Ly(H,Se,qe),qe.programs=et.programs,A.capabilities=we,A.extensions=Se,A.properties=Bt,A.renderLists=gt,A.shadowMap=dt,A.state=yt,A.info=qe}x!==xi&&(P=new Oy(x,e.width,e.height,o,n,r));let lt=new Du(A,H);this.xr=lt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let E=Se.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Se.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(E){E!==void 0&&(St=E,this.setSize(_t,Lt,!1))},this.getSize=function(E){return E.set(_t,Lt)},this.setSize=function(E,z,Y=!0){if(lt.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=E,Lt=z,e.width=Math.floor(E*St),e.height=Math.floor(z*St),Y===!0&&(e.style.width=E+"px",e.style.height=z+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(_t*St,Lt*St).floor()},this.setDrawingBufferSize=function(E,z,Y){_t=E,Lt=z,St=Y,e.width=Math.floor(E*Y),e.height=Math.floor(z*Y),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(x===xi){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(k)},this.getViewport=function(E){return E.copy(Ht)},this.setViewport=function(E,z,Y,W){E.isVector4?Ht.set(E.x,E.y,E.z,E.w):Ht.set(E,z,Y,W),yt.viewport(k.copy(Ht).multiplyScalar(Vi()).round())},this.getScissor=function(E){return E.copy(he)},this.setScissor=function(E,z,Y,W){E.isVector4?he.set(E.x,E.y,E.z,E.w):he.set(E,z,Y,W),yt.scissor(nt.copy(he).multiplyScalar(Vi()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(E){yt.setScissorTest(pe=E)},this.setOpaqueSort=function(E){$t=E},this.setTransparentSort=function(E){He=E},this.getClearColor=function(E){return E.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,Y=!0){let W=0;if(E){let q=!1;if(V!==null){let xt=V.texture.format;q=p.has(xt)}if(q){let xt=V.texture.type,Rt=g.has(xt),pt=F.getClearColor(),wt=F.getClearAlpha(),Dt=pt.r,qt=pt.g,ie=pt.b;Rt?(y[0]=Dt,y[1]=qt,y[2]=ie,y[3]=wt,H.clearBufferuiv(H.COLOR,0,y)):(M[0]=Dt,M[1]=qt,M[2]=ie,M[3]=wt,H.clearBufferiv(H.COLOR,0,M))}else W|=H.COLOR_BUFFER_BIT}z&&(W|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&H.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),F.dispose(),gt.dispose(),K.dispose(),Xt.dispose(),Bt.dispose(),I.dispose(),ot.dispose(),X.dispose(),ut.dispose(),Nt.dispose(),et.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Yu),lt.removeEventListener("sessionend",Zu),fs.stop()};function Ot(E){E.preventDefault(),ta("WebGLRenderer: Context Lost."),C=!0}function Yt(){ta("WebGLRenderer: Context Restored."),C=!1;let E=qe.autoReset,z=dt.enabled,Y=dt.autoUpdate,W=dt.needsUpdate,q=dt.type;Zt(),qe.autoReset=E,dt.enabled=z,dt.autoUpdate=Y,dt.needsUpdate=W,dt.type=q}function vt(E){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ue(E){let z=E.target;z.removeEventListener("dispose",ue),ti(z)}function ti(E){Wn(E),Bt.remove(E)}function Wn(E){let z=Bt.get(E).programs;z!==void 0&&(z.forEach(function(Y){et.releaseProgram(Y)}),E.isShaderMaterial&&et.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,Y,W,q,xt){z===null&&(z=Hi);let Rt=q.isMesh&&q.matrixWorld.determinantAffine()<0,pt=am(E,z,Y,W,q);yt.setMaterial(W,Rt);let wt=Y.index,Dt=1;if(W.wireframe===!0){if(wt=X.getWireframeAttribute(Y),wt===void 0)return;Dt=2}let qt=Y.drawRange,ie=Y.attributes.position,Ct=qt.start*Dt,ne=(qt.start+qt.count)*Dt;xt!==null&&(Ct=Math.max(Ct,xt.start*Dt),ne=Math.min(ne,(xt.start+xt.count)*Dt)),wt!==null?(Ct=Math.max(Ct,0),ne=Math.min(ne,wt.count)):ie!=null&&(Ct=Math.max(Ct,0),ne=Math.min(ne,ie.count));let Ge=ne-Ct;if(Ge<0||Ge===1/0)return;ut.setup(q,W,pt,Y,wt);let ge,me=j;if(wt!==null&&(ge=w.get(wt),me=ft,me.setIndex(ge)),q.isMesh)W.wireframe===!0?(yt.setLineWidth(W.wireframeLinewidth*Vi()),me.setMode(H.LINES)):me.setMode(H.TRIANGLES);else if(q.isLine){let di=W.linewidth;di===void 0&&(di=1),yt.setLineWidth(di*Vi()),q.isLineSegments?me.setMode(H.LINES):q.isLineLoop?me.setMode(H.LINE_LOOP):me.setMode(H.LINE_STRIP)}else q.isPoints?me.setMode(H.POINTS):q.isSprite&&me.setMode(H.TRIANGLES);if(q.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))me.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let di=q._multiDrawStarts,Pt=q._multiDrawCounts,bi=q._multiDrawCount,le=wt?w.get(wt).bytesPerElement:1,ps=Bt.get(W).currentProgram.getUniforms();for(let fi=0;fi<bi;fi++)ps.setValue(H,"_gl_DrawID",fi),me.render(di[fi]/le,Pt[fi])}else if(q.isInstancedMesh)me.renderInstances(Ct,Ge,q.count);else if(Y.isInstancedBufferGeometry){let di=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Pt=Math.min(Y.instanceCount,di);me.renderInstances(Ct,Ge,Pt)}else me.render(Ct,Ge)};function $u(E,z,Y,W){N!==null&&E.isNodeMaterial&&N.setObject(W,E),Xe===!0&&Q.setState(E,Y,!1),E.transparent===!0&&E.side===Ne&&E.forceSinglePass===!1?(E.side=ui,E.needsUpdate=!0,Dr(E,z,W),E.side=is,E.needsUpdate=!0,Dr(E,z,W),E.side=Ne):Dr(E,z,W)}this.compile=function(E,z,Y=null){Y===null&&(Y=E),N!==null&&N.renderStart(E,z,Y),S=K.get(Y),S.init(z),b.push(S),Y.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),E!==Y&&E.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),Ai=this.localClippingEnabled,Xe=Q.init(this.clippingPlanes,Ai),Xe===!0&&Q.setGlobalState(this.clippingPlanes,z),N!==null&&dt.render(S.state.shadowsArray,Y,z);let W=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let xt=q.material;if(xt)if(Array.isArray(xt))for(let Rt=0;Rt<xt.length;Rt++){let pt=xt[Rt];$u(pt,Y,z,q),W.add(pt)}else $u(xt,Y,z,q),W.add(xt)}),S=b.pop(),N!==null&&N.renderEnd(),W},this.compileAsync=function(E,z,Y=null){let W=this.compile(E,z,Y);return new Promise(q=>{function xt(){if(W.forEach(function(Rt){let wt=Bt.get(Rt).currentProgram;(wt===void 0||wt.isReady())&&W.delete(Rt)}),W.size===0){q(E);return}setTimeout(xt,10)}Se.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let oh=null;function sm(E){oh&&oh(E)}function Yu(){fs.stop()}function Zu(){fs.start()}let fs=new sp;fs.setAnimationLoop(sm),typeof self<"u"&&fs.setContext(self),this.setAnimationLoop=function(E){oh=E,lt.setAnimationLoop(E),E===null?fs.stop():fs.start()},lt.addEventListener("sessionstart",Yu),lt.addEventListener("sessionend",Zu),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;N!==null&&N.renderStart(E,z);let Y=lt.enabled===!0&&lt.isPresenting===!0,W=P!==null&&(V===null||Y)&&P.begin(A,V);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(z),z=lt.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,z,V),S=K.get(E,b.length),S.init(z),S.state.textureUnits=Xt.getTextureUnits(),b.push(S),Pe.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?oi.setFromArrayCamera(z):ee.setFromProjectionMatrix(Pe,qi,z.reversedDepth),Ai=this.localClippingEnabled,Xe=Q.init(this.clippingPlanes,Ai),T=gt.get(E,_.length),T.init(),_.push(T),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Rt=A.xr.getDepthSensingMesh();Rt!==null&&lh(Rt,z,-1/0,A.sortObjects)}lh(E,z,0,A.sortObjects),T.finish(),N!==null&&N.updateLights(S.state.lightsArray),A.sortObjects===!0&&T.sort($t,He),Gi=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Gi&&F.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),Xe===!0&&Q.beginShadows();let q=S.state.shadowsArray;if(dt.render(q,E,z),Xe===!0&&Q.endShadows(),(W&&P.hasRenderPass())===!1){let Rt=T.opaque,pt=T.transmissive;if(S.setupLights(),z.isArrayCamera){let wt=z.cameras;if(pt.length>0)for(let Dt=0,qt=wt.length;Dt<qt;Dt++){let ie=wt[Dt];Ju(Rt,pt,E,ie)}Gi&&F.render(E);for(let Dt=0,qt=wt.length;Dt<qt;Dt++){let ie=wt[Dt];ju(T,E,ie,ie.viewport)}}else pt.length>0&&Ju(Rt,pt,E,z),Gi&&F.render(E),ju(T,E,z)}V!==null&&B===0&&(Xt.updateMultisampleRenderTarget(V),Xt.updateRenderTargetMipmap(V)),W&&P.end(A),E.isScene===!0&&E.onAfterRender(A,E,z),ut.resetDefaultState(),G=-1,J=null,b.pop(),b.length>0?(S=b[b.length-1],Xt.setTextureUnits(S.state.textureUnits),Xe===!0&&Q.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,N!==null&&N.renderEnd()};function lh(E,z,Y,W){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Rt=z.isArrayCamera?oi:ee;if(!E.frustumCulled||E.intersectsFrustum(Rt)){W&&Qe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Pe);let pt=ot.update(E),wt=E.material;wt.visible&&T.push(E,pt,wt,Y,Qe.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){let Rt=z.isArrayCamera?oi:ee;if(!E.frustumCulled||E.intersectsFrustum(Rt)){let pt=ot.update(E),wt=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Qe.copy(E.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Qe.copy(pt.boundingSphere.center)),Qe.applyMatrix4(E.matrixWorld).applyMatrix4(Pe)),Array.isArray(wt)){let Dt=pt.groups;for(let qt=0,ie=Dt.length;qt<ie;qt++){let Ct=Dt[qt],ne=wt[Ct.materialIndex];ne&&ne.visible&&T.push(E,pt,ne,Y,Qe.z,Ct,z)}}else wt.visible&&T.push(E,pt,wt,Y,Qe.z,null,z)}}}let xt=E.children;for(let Rt=0,pt=xt.length;Rt<pt;Rt++)lh(xt[Rt],z,Y,W)}function ju(E,z,Y,W){let{opaque:q,transmissive:xt,transparent:Rt}=E;S.setupLightsView(Y),Xe===!0&&Q.setGlobalState(A.clippingPlanes,Y),W&&yt.viewport(k.copy(W)),q.length>0&&ao(q,z,Y),xt.length>0&&ao(xt,z,Y),Rt.length>0&&ao(Rt,z,Y),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Ju(E,z,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let Ct=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new ze(1,1,{generateMipmaps:!0,type:Ct?Ze:xi,minFilter:Ln,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let xt=S.state.transmissionRenderTarget[W.id],Rt=W.viewport||k;xt.setSize(Rt.z*A.transmissionResolutionScale,Rt.w*A.transmissionResolutionScale);let pt=A.getRenderTarget(),wt=A.getActiveCubeFace(),Dt=A.getActiveMipmapLevel();A.setRenderTarget(xt),A.getClearColor(Z),mt=A.getClearAlpha(),mt<1&&A.setClearColor(16777215,.5),A.clear(),Gi&&F.render(Y);let qt=A.toneMapping;A.toneMapping=dn;let ie=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),Xe===!0&&Q.setGlobalState(A.clippingPlanes,W),ao(E,Y,W),Xt.updateMultisampleRenderTarget(xt),Xt.updateRenderTargetMipmap(xt),Se.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let ne=0,Ge=z.length;ne<Ge;ne++){let ge=z[ne],{object:me,geometry:di,material:Pt,group:bi}=ge;if(Pt.side===Ne&&me.layers.test(W.layers)){let le=Pt.side;Pt.side=ui,Pt.needsUpdate=!0,Ku(me,Y,W,di,Pt,bi),Pt.side=le,Pt.needsUpdate=!0,Ct=!0}}Ct===!0&&(Xt.updateMultisampleRenderTarget(xt),Xt.updateRenderTargetMipmap(xt))}A.setRenderTarget(pt,wt,Dt),A.setClearColor(Z,mt),ie!==void 0&&(W.viewport=ie),A.toneMapping=qt}function ao(E,z,Y){let W=z.isScene===!0?z.overrideMaterial:null;for(let q=0,xt=E.length;q<xt;q++){let Rt=E[q],{object:pt,geometry:wt,group:Dt}=Rt,qt=Rt.material;qt.allowOverride===!0&&W!==null&&(qt=W),pt.layers.test(Y.layers)&&Ku(pt,z,Y,wt,qt,Dt)}}function Ku(E,z,Y,W,q,xt){N!==null&&q.isNodeMaterial&&N.setObject(E,q),E.onBeforeRender(A,z,Y,W,q,xt),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(A,z,Y,W,E,xt),q.transparent===!0&&q.side===Ne&&q.forceSinglePass===!1?(q.side=ui,q.needsUpdate=!0,A.renderBufferDirect(Y,z,W,q,E,xt),q.side=is,q.needsUpdate=!0,A.renderBufferDirect(Y,z,W,q,E,xt),q.side=Ne):A.renderBufferDirect(Y,z,W,q,E,xt),E.onAfterRender(A,z,Y,W,q,xt)}function Qu(E){let z=0;for(let Y of E)Y.texture!==null&&z++;return z}function Dr(E,z,Y){z.isScene!==!0&&(z=Hi);let W=Bt.get(E),q=S.state.lights,xt=S.state.shadowsArray,Rt=q.state.version,pt=et.getParameters(E,q.state,xt,z,Y,S.state.lightProbeGridArray),wt=et.getProgramCacheKey(pt),Dt=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,W.fog=z.fog;let qt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;W.envMap=I.get(E.envMap||W.environment,qt),W.envMapRotation=W.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Dt===void 0&&(E.addEventListener("dispose",ue),Dt=new Map,W.programs=Dt,W.programVariants=new Map);let ie=Dt.get(wt);if(ie!==void 0){if(W.currentProgram===ie&&W.lightsStateVersion===Rt)return ed(E,pt),ie}else pt.uniforms=et.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,Y,pt),E.onBeforeCompile(pt,A),ie=et.acquireProgram(pt,wt),Dt.set(wt,ie),W.uniforms=pt.uniforms;let Ct=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ct.clippingPlanes=Q.uniform),ed(E,pt),W.needsLights=lm(E),W.lightsStateVersion=Rt,W.needsLights&&(Ct.ambientLightColor.value=q.state.ambient,Ct.lightProbe.value=q.state.probe,Ct.sunLights.value=q.state.sun,Ct.sunLightShadows.value=q.state.sunShadow,Ct.directionalLights.value=q.state.directional,Ct.directionalLightShadows.value=q.state.directionalShadow,Ct.spotLights.value=q.state.spot,Ct.spotLightShadows.value=q.state.spotShadow,Ct.rectAreaLights.value=q.state.rectArea,Ct.ltc_1.value=q.state.rectAreaLTC1,Ct.ltc_2.value=q.state.rectAreaLTC2,Ct.pointLights.value=q.state.point,Ct.pointLightShadows.value=q.state.pointShadow,Ct.hemisphereLights.value=q.state.hemi,Ct.sunShadowMatrix.value=q.state.sunShadowMatrix,Ct.sunShadowCascade.value=q.state.sunShadowCascade,Ct.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ct.spotLightMatrix.value=q.state.spotLightMatrix,Ct.spotLightMap.value=q.state.spotLightMap,Ct.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=Qu(S.state.lightProbeGridArray),W.currentProgram=ie,W.uniformsList=null,ie}function rm(E,z,Y,W,q){let xt=Bt.get(E),Rt=xt.currentProgram.id+","+W+","+q,pt=xt.programVariants.get(Rt);return pt===void 0?(pt=Dr(E,z,Y),xt.programVariants.set(Rt,pt)):(xt.currentProgram=pt,xt.uniformsList=null,xt.outputColorSpace=W,xt.toneMapping=q),pt}function td(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=Er.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function ed(E,z){let Y=Bt.get(E);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function am(E,z,Y,W,q){z.isScene!==!0&&(z=Hi),Xt.resetTextureUnits();let xt=z.fog,Rt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?z.environment:null,pt=V===null?A.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Qt.workingColorSpace,wt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Dt=I.get(W.envMap||Rt,wt),qt=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ie=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ct=!!Y.morphAttributes.position,ne=!!Y.morphAttributes.normal,Ge=!!Y.morphAttributes.color,ge=dn;W.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(ge=A.toneMapping);let me=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,di=me!==void 0?me.length:0,Pt=Bt.get(W),bi=S.state.lights;if(Xe===!0&&(Ai===!0||E!==J)){let Ie=E===J&&W.id===G;Q.setState(W,E,Ie)}let le=!1,ps=!1;W.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==bi.state.version||q.isBatchedMesh&&Pt.batching===!1||!q.isBatchedMesh&&Pt.batching===!0||q.isBatchedMesh&&Pt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Pt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Pt.instancing===!1||!q.isInstancedMesh&&Pt.instancing===!0||q.isSkinnedMesh&&Pt.skinning===!1||!q.isSkinnedMesh&&Pt.skinning===!0||q.isInstancedMesh&&Pt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Pt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Pt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Pt.instancingMorph===!1&&q.morphTexture!==null||Pt.envMap!==Dt||W.fog===!0&&Pt.fog!==xt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==Q.numPlanes||Pt.numIntersection!==Q.numIntersection)||Pt.vertexAlphas!==qt||Pt.vertexTangents!==ie||Pt.morphTargets!==Ct||Pt.morphNormals!==ne||Pt.morphColors!==Ge||Pt.morphTargetsCount!==di||Pt.numLightProbeGrids!==Qu(S.state.lightProbeGridArray)?le=!0:(Pt.outputColorSpace!==pt||Pt.toneMapping!==ge)&&(ps=!0):(le=!0,Pt.__version=W.version);let fi=Pt.currentProgram;(le===!0||ps===!0)&&(fi=ps===!0?rm(W,z,q,pt,ge):Dr(W,z,q),N&&W.isNodeMaterial&&N.onUpdateProgram(W,fi,Pt));let oo=!1,Xn=!1,ms=!1,ae=fi.getUniforms(),li=Pt.uniforms;if(yt.useProgram(fi.program)&&(oo=!0,Xn=!0,ms=!0),W.id!==G&&(G=W.id,Xn=!0),oo||J!==E){yt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ae.setValue(H,"projectionMatrix",E.projectionMatrix),ae.setValue(H,"viewMatrix",E.matrixWorldInverse);let ei=ae.map.cameraPosition;ei!==void 0&&ei.setValue(H,an.setFromMatrixPosition(E.matrixWorld)),we.logarithmicDepthBuffer&&ae.setValue(H,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ae.setValue(H,"isOrthographic",E.isOrthographicCamera===!0),J!==E&&(J=E,Xn=!0,ms=!0)}if(Pt.needsLights&&(bi.state.sunShadowMap.length>0&&ae.setValue(H,"sunShadowMap",bi.state.sunShadowMap,Xt),bi.state.directionalShadowMap.length>0&&ae.setValue(H,"directionalShadowMap",bi.state.directionalShadowMap,Xt),bi.state.spotShadowMap.length>0&&ae.setValue(H,"spotShadowMap",bi.state.spotShadowMap,Xt),bi.state.pointShadowMap.length>0&&ae.setValue(H,"pointShadowMap",bi.state.pointShadowMap,Xt)),q.isSkinnedMesh){ae.setOptional(H,q,"bindMatrix"),ae.setOptional(H,q,"bindMatrixInverse");let Ie=q.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),ae.setValue(H,"boneTexture",Ie.boneTexture,Xt))}q.isBatchedMesh&&(ae.setOptional(H,q,"batchingTexture"),ae.setValue(H,"batchingTexture",q._matricesTexture,Xt),ae.setOptional(H,q,"batchingIdTexture"),ae.setValue(H,"batchingIdTexture",q._indirectTexture,Xt),ae.setOptional(H,q,"batchingColorTexture"),q._colorsTexture!==null&&ae.setValue(H,"batchingColorTexture",q._colorsTexture,Xt));let Yi=Y.morphAttributes;if((Yi.position!==void 0||Yi.normal!==void 0||Yi.color!==void 0)&&tt.update(q,Y,fi),(Xn||Pt.receiveShadow!==q.receiveShadow)&&(Pt.receiveShadow=q.receiveShadow,ae.setValue(H,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&z.environment!==null&&(li.envMapIntensity.value=z.environmentIntensity),li.dfgLUT!==void 0&&(li.dfgLUT.value=_v()),Xn){if(ae.setValue(H,"toneMappingExposure",A.toneMappingExposure),Pt.needsLights&&om(li,ms),xt&&W.fog===!0&&ht.refreshFogUniforms(li,xt),ht.refreshMaterialUniforms(li,W,St,Lt,S.state.transmissionRenderTarget[E.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Ie=v,ei=0;for(let bn of S.state.lightProbeGridArray)bn.texture!==null&&(Ie.textures[ei]=bn.texture,Ie.min[ei]=bn.boundingBox.min,Ie.max[ei]=bn.boundingBox.max,Ie.resolution[ei]=bn.resolution,ei++);for(let bn in Ie)Ie[bn].length=ei;li.probesSH.value=Ie.textures,li.probesMin.value=Ie.min,li.probesMax.value=Ie.max,li.probesResolution.value=Ie.resolution}Er.upload(H,td(Pt),li,Xt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Er.upload(H,td(Pt),li,Xt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ae.setValue(H,"center",q.center),ae.setValue(H,"modelViewMatrix",q.modelViewMatrix),ae.setValue(H,"normalMatrix",q.normalMatrix),ae.setValue(H,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Ie=W.uniformsGroups;for(let ei=0,bn=Ie.length;ei<bn;ei++){let nd=Ie[ei];Nt.update(nd,fi),Nt.bind(nd,fi)}}return fi}function om(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function lm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(E,z,Y){let W=Bt.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Bt.get(E.texture).__webglTexture=z,Bt.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let Y=Bt.get(E);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,Y=0){V=E,O=z,B=Y;let W=null,q=!1,xt=!1;if(E){let pt=Bt.get(E);if(pt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(H.FRAMEBUFFER,pt.__webglFramebuffer),k.copy(E.viewport),nt.copy(E.scissor),Et=E.scissorTest,yt.viewport(k),yt.scissor(nt),yt.setScissorTest(Et),G=-1;return}else if(pt.__webglFramebuffer===void 0)Xt.setupRenderTarget(E);else if(pt.__hasExternalTextures)Xt.rebindTextures(E,Bt.get(E.texture).__webglTexture,Bt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let qt=E.depthTexture;if(pt.__boundDepthTexture!==qt){if(qt!==null&&Bt.has(qt)&&(E.width!==qt.image.width||E.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(E)}}let wt=E.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(xt=!0);let Dt=Bt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Dt[z])?W=Dt[z][Y]:W=Dt[z],q=!0):E.samples>0&&Xt.useMultisampledRTT(E)===!1?W=Bt.get(E).__webglMultisampledFramebuffer:Array.isArray(Dt)?W=Dt[Y]:W=Dt,k.copy(E.viewport),nt.copy(E.scissor),Et=E.scissorTest}else k.copy(Ht).multiplyScalar(St).floor(),nt.copy(he).multiplyScalar(St).floor(),Et=pe;if(Y!==0&&(W=D),yt.bindFramebuffer(H.FRAMEBUFFER,W)&&yt.drawBuffers(E,W),yt.viewport(k),yt.scissor(nt),yt.setScissorTest(Et),q){let pt=Bt.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+z,pt.__webglTexture,Y)}else if(xt){let pt=z;for(let wt=0;wt<E.textures.length;wt++){let Dt=Bt.get(E.textures[wt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+wt,Dt.__webglTexture,Y,pt)}}else if(E!==null&&Y!==0){let pt=Bt.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,pt.__webglTexture,Y)}G=-1};function id(E){let z=Bt.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=we.textureFormatReadable(E.format),z.__typeReadable=we.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,Y,W,q,xt,Rt,pt=0){if(!(E&&E.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(wt=wt[Rt],Array.isArray(wt)&&(wt=wt[0])),wt){yt.bindFramebuffer(H.FRAMEBUFFER,wt);try{let Dt=E.textures[pt],qt=Dt.format,ie=Dt.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+pt);let Ct=id(Dt);if(Ct.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-W&&Y>=0&&Y<=E.height-q&&H.readPixels(z,Y,W,q,ct.convert(qt),ct.convert(ie),xt)}finally{let Dt=V!==null?Bt.get(V).__webglFramebuffer:null;yt.bindFramebuffer(H.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(E,z,Y,W,q,xt,Rt,pt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(wt=wt[Rt],Array.isArray(wt)&&(wt=wt[0])),wt)if(z>=0&&z<=E.width-W&&Y>=0&&Y<=E.height-q){yt.bindFramebuffer(H.FRAMEBUFFER,wt);let Dt=E.textures[pt],qt=Dt.format,ie=Dt.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+pt);let Ct=id(Dt);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ne=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ne),H.bufferData(H.PIXEL_PACK_BUFFER,xt.byteLength,H.STREAM_READ),H.readPixels(z,Y,W,q,ct.convert(qt),ct.convert(ie),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Ge=V!==null?Bt.get(V).__webglFramebuffer:null;yt.bindFramebuffer(H.FRAMEBUFFER,Ge);let ge=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Af(H,ge,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ne),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,xt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ne),H.deleteSync(ge),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,Y=0){let W=Math.pow(2,-Y),q=Math.floor(E.image.width*W),xt=Math.floor(E.image.height*W),Rt=z!==null?z.x:0,pt=z!==null?z.y:0;Xt.setTexture2D(E,0),H.copyTexSubImage2D(H.TEXTURE_2D,Y,0,0,Rt,pt,q,xt),yt.unbindTexture()},this.copyTextureToTexture=function(E,z,Y=null,W=null,q=0,xt=0){let Rt,pt,wt,Dt,qt,ie,Ct,ne,Ge,ge=E.isCompressedTexture?E.mipmaps[xt]:E.image;if(Y!==null)Rt=Y.max.x-Y.min.x,pt=Y.max.y-Y.min.y,wt=Y.isBox3?Y.max.z-Y.min.z:1,Dt=Y.min.x,qt=Y.min.y,ie=Y.isBox3?Y.min.z:0;else{let ae=Math.pow(2,-q);Rt=Math.floor(ge.width*ae),pt=Math.floor(ge.height*ae),E.isDataArrayTexture?wt=ge.depth:E.isData3DTexture?wt=Math.floor(ge.depth*ae):wt=1,Dt=0,qt=0,ie=0}W!==null?(Ct=W.x,ne=W.y,Ge=W.z):(Ct=0,ne=0,Ge=0);let me=ct.convert(z.format),di=ct.convert(z.type),Pt;z.isData3DTexture?(Xt.setTexture3D(z,0),Pt=H.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Xt.setTexture2DArray(z,0),Pt=H.TEXTURE_2D_ARRAY):(Xt.setTexture2D(z,0),Pt=H.TEXTURE_2D),yt.activeTexture(H.TEXTURE0),yt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,z.flipY),yt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),yt.pixelStorei(H.UNPACK_ALIGNMENT,z.unpackAlignment);let bi=yt.getParameter(H.UNPACK_ROW_LENGTH),le=yt.getParameter(H.UNPACK_IMAGE_HEIGHT),ps=yt.getParameter(H.UNPACK_SKIP_PIXELS),fi=yt.getParameter(H.UNPACK_SKIP_ROWS),oo=yt.getParameter(H.UNPACK_SKIP_IMAGES);yt.pixelStorei(H.UNPACK_ROW_LENGTH,ge.width),yt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ge.height),yt.pixelStorei(H.UNPACK_SKIP_PIXELS,Dt),yt.pixelStorei(H.UNPACK_SKIP_ROWS,qt),yt.pixelStorei(H.UNPACK_SKIP_IMAGES,ie);let Xn=E.isDataArrayTexture||E.isData3DTexture,ms=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let ae=Bt.get(E),li=Bt.get(z),Yi=Bt.get(ae.__renderTarget),Ie=Bt.get(li.__renderTarget);yt.bindFramebuffer(H.READ_FRAMEBUFFER,Yi.__webglFramebuffer),yt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let ei=0;ei<wt;ei++)Xn&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Bt.get(E).__webglTexture,q,ie+ei),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Bt.get(z).__webglTexture,xt,Ge+ei)),H.blitFramebuffer(Dt,qt,Dt+Rt,qt+pt,Ct,ne,Ct+Rt,ne+pt,H.DEPTH_BUFFER_BIT,H.NEAREST);yt.bindFramebuffer(H.READ_FRAMEBUFFER,null),yt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||Bt.has(E)){let ae=Bt.get(E),li=Bt.get(z);yt.bindFramebuffer(H.READ_FRAMEBUFFER,R),yt.bindFramebuffer(H.DRAW_FRAMEBUFFER,U);for(let Yi=0;Yi<wt;Yi++)Xn?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ae.__webglTexture,q,ie+Yi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ae.__webglTexture,q),ms?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,li.__webglTexture,xt,Ge+Yi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,li.__webglTexture,xt),q!==0?H.blitFramebuffer(Dt,qt,Dt+Rt,qt+pt,Ct,ne,Ct+Rt,ne+pt,H.COLOR_BUFFER_BIT,H.NEAREST):ms?H.copyTexSubImage3D(Pt,xt,Ct,ne,Ge+Yi,Dt,qt,Rt,pt):H.copyTexSubImage2D(Pt,xt,Ct,ne,Dt,qt,Rt,pt);yt.bindFramebuffer(H.READ_FRAMEBUFFER,null),yt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ms?E.isDataTexture||E.isData3DTexture?H.texSubImage3D(Pt,xt,Ct,ne,Ge,Rt,pt,wt,me,di,ge.data):z.isCompressedArrayTexture?H.compressedTexSubImage3D(Pt,xt,Ct,ne,Ge,Rt,pt,wt,me,ge.data):H.texSubImage3D(Pt,xt,Ct,ne,Ge,Rt,pt,wt,me,di,ge):E.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,xt,Ct,ne,Rt,pt,me,di,ge.data):E.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,xt,Ct,ne,ge.width,ge.height,me,ge.data):H.texSubImage2D(H.TEXTURE_2D,xt,Ct,ne,Rt,pt,me,di,ge);yt.pixelStorei(H.UNPACK_ROW_LENGTH,bi),yt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,le),yt.pixelStorei(H.UNPACK_SKIP_PIXELS,ps),yt.pixelStorei(H.UNPACK_SKIP_ROWS,fi),yt.pixelStorei(H.UNPACK_SKIP_IMAGES,oo),xt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&H.generateMipmap(Pt),yt.unbindTexture()},this.initRenderTarget=function(E){Bt.get(E).__webglFramebuffer===void 0&&Xt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Xt.setTextureCube(E,0):E.isData3DTexture?Xt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Xt.setTexture2DArray(E,0):Xt.setTexture2D(E,0),yt.unbindTexture()},this.resetState=function(){O=0,B=0,V=null,yt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var Ar={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var zi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},vv=new Es(-1,1,1,-1,0,1),Nu=class extends ce{constructor(){super(),this.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new kt([0,2,0,0,2,0],2))}},bv=new Nu,ss=class{constructor(t){this._mesh=new Ft(bv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,vv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var xc=class extends zi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Me?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Fn.clone(t.uniforms),this.material=new Me({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ss(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Za=class extends zi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},yc=class extends zi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var _c=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new at);this._width=i.width,this._height=i.height,e=new ze(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ze}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xc(Ar),this.copyPass.material.blending=In,this.timer=new Ia}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Za!==void 0&&(a instanceof Za?i=!0:a instanceof yc&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new at);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var vc=class extends zi{constructor(t,e,i=null,n=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new st}render(t,e,i){let n=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=n}};var mp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new st(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Rr=class s extends zi{constructor(t,e=1,i,n){super(),this.strength=e,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new at(t.x,t.y):new at(256,256),this.clearColor=new st(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ze(r,a,{type:Ze,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new ze(r,a,{type:Ze,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new ze(r,a,{type:Ze,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=mp;this.highPassUniforms=Fn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Me({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new at(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Fn.clone(Ar.uniforms),this.blendMaterial=new Me({uniforms:this.copyUniforms,vertexShader:Ar.vertexShader,fragmentShader:Ar.fragmentShader,premultipliedAlpha:!0,blending:Be,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new st,this._oldClearAlpha=1,this._basic=new Te,this._fsQuad=new ss(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new at(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let n=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;n.push((a*o+(a+1)*l)/c),r.push(c)}return new Me({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new at(.5,.5)},direction:{value:new at(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:n},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Me({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Rr.BlurDirectionX=new at(1,0);Rr.BlurDirectionY=new at(0,1);var ja={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var bc=class extends zi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Fn.clone(ja.uniforms),this.material=new xr({name:ja.name,uniforms:this.uniforms,vertexShader:ja.vertexShader,fragmentShader:ja.fragmentShader}),this._fsQuad=new ss(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Qt.getTransfer(this._outputColorSpace)===oe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===La?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Da?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Na?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Rs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Fa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Oa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ua&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var{lerp:Ls}=hc,_i=[151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180];for(let s=0;s<256;s++)_i[256+s]=_i[s];function Uu(s){return s*s*s*(s*(s*6-15)+10)}function rs(s,t,e,i){let n=s&15,r=n<8?t:e,a=n<4?e:n==12||n==14?t:i;return((n&1)==0?r:-r)+((n&2)==0?a:-a)}var Mc=class{noise(t,e,i){let n=Math.floor(t),r=Math.floor(e),a=Math.floor(i),o=n&255,l=r&255,c=a&255;t-=n,e-=r,i-=a;let h=t-1,u=e-1,d=i-1,f=Uu(t),m=Uu(e),x=Uu(i),p=_i[o]+l,g=_i[p]+c,y=_i[p+1]+c,M=_i[o+1]+l,v=_i[M]+c,T=_i[M+1]+c;return Ls(Ls(Ls(rs(_i[g],t,e,i),rs(_i[v],h,e,i),f),Ls(rs(_i[y],t,u,i),rs(_i[T],h,u,i),f),m),Ls(Ls(rs(_i[g+1],t,e,d),rs(_i[v+1],h,e,d),f),Ls(rs(_i[y+1],t,u,d),rs(_i[T+1],h,u,d),f),m),x)}};function as(s){return function(){s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var re=(s,t,e)=>Math.min(e,Math.max(t,s)),ye=(s,t,e)=>s+(t-s)*e,We=(s,t,e)=>{let i=re((e-s)/(t-s),0,1);return i*i*(3-2*i)},Ue=(s,t,e,i)=>ye(s,t,1-Math.exp(-e*i));function Fu(s,t){return((t-s+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI}function gp(s,t,e){return s+Fu(s,t)*e}var Mv=new Mc;function Sv(s,t,e=0){return Mv.noise(s,e*17.13+3.7,t)}function On(s,t,e=4,i=0){let n=1,r=1,a=0,o=0;for(let l=0;l<e;l++)a+=n*Sv(s*r,t*r,i+l),o+=n,n*=.5,r*=2;return a/o}var wv="٠١٢٣٤٥٦٧٨٩",rt=s=>String(s).replace(/\d/g,t=>wv[t]);function Ae(s,t=Math.random){let e=s.slice();for(let i=e.length-1;i>0;i--){let n=Math.floor(t()*(i+1));[e[i],e[n]]=[e[n],e[i]]}return e}function Sc(s,t,e,i,n,r){let a=n-e,o=r-i,l=a*a+o*o,c=l?((s-e)*a+(t-i)*o)/l:0;return c=re(c,0,1),Math.hypot(s-(e+a*c),t-(i+o*c))}var Ev=[[0,397358,1452382,11123967,.6,6651844,3748947,.9,1121860,1,.24],[4.6,529722,1979240,11123967,.55,6651844,3748947,.9,1385806,1,.24],[5.5,1915512,15305308,16756858,.15,7571128,2894904,.9,8088192,.4,.42],[6,3828408,16757628,16757370,0,10137816,4866616,.95,13214862,.1,.6],[6.3,4554956,16763284,16761998,.7,11059428,5590080,1,13808796,0,.72],[7.4,4164576,16769720,16769200,2,12375807,7037520,1.05,14078660,0,.9],[9.5,2916326,12181759,16772820,2.7,13624575,8025184,1.1,12115190,0,1],[13,2586595,12904191,16775143,2.9,13953279,8288356,1.1,12574968,0,1],[16,3506652,13952754,16772556,2.7,13623542,8024156,1.05,13163754,0,.96],[17.3,4876968,16757611,16753246,1.6,12628160,6969928,1,14198148,0,.82],[18,3753866,15758922,16747088,0,9472180,3945528,.92,11563112,.15,.56],[18.5,1976934,12078930,11123967,.2,6449828,2368562,.9,5454940,.6,.36],[19.4,661048,2305122,11123967,.55,6651844,3748947,.9,1385806,1,.24],[24,397358,1452382,11123967,.6,6651844,3748947,.9,1121860,1,.24]],wc=Ev.map(s=>({t:s[0],zen:new st(s[1]),hor:new st(s[2]),sun:new st(s[3]),li:s[4],hs:new st(s[5]),hg:new st(s[6]),hi:s[7],fog:new st(s[8]),stars:s[9],day:s[10]})),xp=new st(9081244),Ec=1400,Tc=class{constructor(t){this.scene=t,this.time=9.2,this.speed=.02,this.overcast=0,this.rain=0,this._overT=0,this._rainT=0,this._anim=null,this.sunDir=new L(0,1,0),this.moonDir=new L(0,-1,0),this.lightDir=new L(0,1,0),this.night=0,this.U={uTime:{value:0},uSunDir:{value:this.sunDir},uMoonDir:{value:this.moonDir},uLightDir:{value:this.lightDir},uSunColor:{value:new st},uSunWarm:{value:new st(16769704)},uZenith:{value:new st},uHorizon:{value:new st},uFogColor:{value:new st},uFog:{value:new at(160,1e3)},uDay:{value:1},uStars:{value:0},uCloud:{value:.35},uOvercast:{value:0}};let e=new Ft(new De(1500,40,20),new Me({side:ui,depthWrite:!1,fog:!1,uniforms:this.U,vertexShader:`
          varying vec3 vDir;
          void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
          uniform vec3 uZenith, uHorizon, uSunDir, uMoonDir, uSunWarm;
          uniform float uTime, uStars, uCloud, uOvercast, uDay;
          varying vec3 vDir;
          float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
          float vnoise(vec2 p){
            vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
            return mix(mix(hash(i), hash(i+vec2(1.0,0.0)), f.x), mix(hash(i+vec2(0.0,1.0)), hash(i+vec2(1.0,1.0)), f.x), f.y);
          }
          float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++){ s += a * vnoise(p); p = p * 2.03 + 11.7; a *= 0.5; } return s; }
          float hash3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
          void main(){
            vec3 d = normalize(vDir);
            float h = clamp(d.y, 0.0, 1.0);
            vec3 col = mix(uHorizon, uZenith, pow(h, 0.33));
            col = mix(col, uHorizon * 0.8, smoothstep(0.0, 0.3, -d.y));
            vec3 grey = vec3(0.46, 0.49, 0.55) * (0.3 + 0.7 * uDay);
            col = mix(col, grey, uOvercast * 0.75);

            float sunVis = smoothstep(-0.12, 0.02, uSunDir.y) * (1.0 - uOvercast * 0.85);
            float sd = max(dot(d, uSunDir), 0.0);
            col += uSunWarm * (pow(sd, 6.0) * 0.16 + pow(sd, 70.0) * 0.4) * sunVis;
            col += uSunWarm * smoothstep(0.9990, 0.9996, sd) * 7.0 * sunVis;

            float moonVis = smoothstep(-0.05, 0.1, uMoonDir.y) * (1.0 - smoothstep(-0.1, 0.05, uSunDir.y)) * (1.0 - uOvercast * 0.8);
            float md = dot(d, uMoonDir);
            float disc = smoothstep(0.9980, 0.9986, md);
            vec3 off = normalize(uMoonDir + vec3(0.04, 0.022, 0.0));
            float cut = smoothstep(0.9976, 0.9985, dot(d, off));
            float cres = clamp(disc - cut, 0.0, 1.0);
            col += vec3(1.0, 0.96, 0.82) * cres * 4.0 * moonVis;
            col += vec3(0.55, 0.65, 1.0) * pow(max(md, 0.0), 80.0) * 0.3 * moonVis;

            if (uStars > 0.01 && d.y > -0.05) {
              vec3 p = d * 170.0; vec3 ip = floor(p); vec3 fp = fract(p) - 0.5;
              float hs = hash3(ip);
              float st = step(0.986, hs) * (1.0 - smoothstep(0.04, 0.42, length(fp)));
              float tw = 0.65 + 0.35 * sin(uTime * 2.5 + hs * 300.0);
              col += vec3(1.0, 0.97, 0.9) * st * tw * uStars * 2.4 * smoothstep(-0.05, 0.2, d.y) * (1.0 - uOvercast);
            }

            if (d.y > 0.0) {
              vec2 uv = d.xz / (d.y + 0.14);
              uv = uv * 0.55 + vec2(uTime * 0.006, uTime * 0.003);
              float n = fbm(uv * 2.1);
              float cov = mix(0.64, 0.28, clamp(uCloud + uOvercast * 0.8, 0.0, 1.0));
              float c = smoothstep(cov, cov + 0.13, n) * smoothstep(0.0, 0.12, d.y);
              // Cooler shaded cores and a sunlit edge on the cloud bank.
              float edge = 1.0 - smoothstep(cov + 0.06, cov + 0.19, n);
              vec3 lit = mix(uHorizon, vec3(1.0), 0.42) * (0.76 + edge * 0.37);
              lit = mix(uHorizon * 0.53, lit, smoothstep(0.27, 0.92, uDay));
              lit += edge * uSunWarm * 0.28 * sunVis;
              lit += uSunWarm * pow(sd, 4.0) * 0.5 * sunVis;
              lit = mix(lit, grey * 0.85, uOvercast);
              col = mix(col, lit, c * 0.92);
            }
            gl_FragColor = vec4(col, 1.0);
          }`}));e.frustumCulled=!1,e.renderOrder=-10,this.dome=e,t.add(e),this.sun=new Pa(16777215,3),this.sun.castShadow=!0;let i=this.sun.shadow;i.mapSize.set(2048,2048),i.camera.left=-75,i.camera.right=75,i.camera.top=75,i.camera.bottom=-75,i.camera.near=1,i.camera.far=520,i.bias=-18e-5,i.normalBias=.13,i.radius=2.2,t.add(this.sun,this.sun.target),this.hemi=new Ta(16777215,7829367,1),t.add(this.hemi),this.fog=new na(12377333,160,1e3),t.fog=this.fog;let n=new Float32Array(Ec*6);this._rainSeed=new Float32Array(Ec*3);for(let a=0;a<Ec;a++)this._rainSeed[a*3]=(Math.random()-.5)*70,this._rainSeed[a*3+1]=Math.random()*40,this._rainSeed[a*3+2]=(Math.random()-.5)*70;let r=new ce;r.setAttribute("position",new Ee(n,3)),this.rainMesh=new ca(r,new dr({color:12572415,transparent:!0,opacity:0,depthWrite:!1,fog:!1})),this.rainMesh.frustumCulled=!1,this.rainMesh.visible=!1,t.add(this.rainMesh),this._s={zen:new st,hor:new st,sun:new st,hs:new st,hg:new st,fog:new st,li:1,hi:1,stars:0,day:1}}sample(t){let e=0;for(;e<wc.length-2&&t>=wc[e+1].t;)e++;let i=wc[e],n=wc[e+1],r=re((t-i.t)/(n.t-i.t),0,1),a=this._s;return a.zen.lerpColors(i.zen,n.zen,r),a.hor.lerpColors(i.hor,n.hor,r),a.sun.lerpColors(i.sun,n.sun,r),a.hs.lerpColors(i.hs,n.hs,r),a.hg.lerpColors(i.hg,n.hg,r),a.fog.lerpColors(i.fog,n.fog,r),a.li=ye(i.li,n.li,r),a.hi=ye(i.hi,n.hi,r),a.stars=ye(i.stars,n.stars,r),a.day=ye(i.day,n.day,r),a}setTime(t){this.time=(t%24+24)%24,this._anim=null}animateTo(t,e=2.5){return new Promise(i=>{let n=((t-this.time)%24+24)%24;if(n<.01){i();return}this._anim&&this._anim.res(),this._anim={from:this.time,delta:n,dur:e,e:0,res:i}})}setWeather(t){this._overT=t==="rain"?1:t==="cloudy"?.55:0,this._rainT=t==="rain"?1:0}update(t,e,i){if(this.U.uTime.value+=t,this._anim){let l=this._anim;l.e+=t;let c=re(l.e/l.dur,0,1),h=c*c*(3-2*c);this.time=(l.from+l.delta*h)%24,c>=1&&(this._anim=null,l.res())}else if(this.speed){let l=this.time>19.4||this.time<4.8?3:1;this.time=(this.time+this.speed*l*t)%24}this.overcast=ye(this.overcast,this._overT,1-Math.exp(-.9*t)),this.rain=ye(this.rain,this._rainT,1-Math.exp(-.9*t));let n=this.sample(this.time),r=(this.time-6)/12*Math.PI;this.sunDir.set(Math.cos(r),Math.sin(r)*.9,Math.sin(r)*.38+.14).normalize(),this.moonDir.set(Math.cos(r+Math.PI)*.8,Math.sin(r+Math.PI)*.9,Math.sin(r+Math.PI)*.3-.3).normalize(),this.lightDir.copy(this.sunDir.y>0?this.sunDir:this.moonDir),this.lightDir.y<.16&&(this.lightDir.y=.16,this.lightDir.normalize()),this.night=1-We(.25,.7,n.day);let a=this.U,o=this.overcast;if(a.uZenith.value.copy(n.zen).multiplyScalar(.68),a.uHorizon.value.copy(n.hor),a.uSunColor.value.copy(n.sun).multiplyScalar(1-o*.8),a.uDay.value=n.day*(1-o*.25),a.uStars.value=n.stars,a.uOvercast.value=o,a.uFogColor.value.copy(n.fog).lerp(xp,o*.6).multiplyScalar(1-o*.15*(1-n.day)),a.uFog.value.set(ye(26,12,o),ye(475,245,o)),this.fog.color.copy(a.uFogColor.value),this.fog.near=a.uFog.value.x,this.fog.far=a.uFog.value.y,this.sun.color.copy(n.sun),this.sun.intensity=n.li*(1-o*.7),this.sun.position.copy(i).addScaledVector(this.lightDir,240),this.sun.target.position.copy(i),this.hemi.color.copy(n.hs).lerp(xp,o*.5),this.hemi.groundColor.copy(n.hg).multiplyScalar(1.28),this.hemi.intensity=n.hi*(1.4+.65*this.night)*(1-o*.12),this.dome.position.copy(e.position),this.rain>.02){this.rainMesh.visible=!0,this.rainMesh.material.opacity=.55*this.rain;let l=this.rainMesh.geometry.attributes.position.array,c=this._rainSeed,h=e.position.x,u=e.position.y,d=e.position.z,f=this.U.uTime.value;for(let m=0;m<Ec;m++){let x=h+c[m*3],p=d+c[m*3+2],g=u+22-(c[m*3+1]+f*34)%40,y=m*6;l[y]=x,l[y+1]=g,l[y+2]=p,l[y+3]=x+.12,l[y+4]=g-.9,l[y+5]=p}this.rainMesh.geometry.attributes.position.needsUpdate=!0}else this.rainMesh.visible=!1}};function _p(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new ce;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==s[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=yp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let m=yp(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function yp(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ee(a,e,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){let x=h.getComponent(d,m);o.setComponent(d+u,m,x)}}else a.set(h.array,l);l+=h.count*e}return n!==void 0&&(o.gpuType=n),o}var Ac=new se,Rc=new Ri,Cc=new Di,vp=new L,bp=new L,Pc=new st,Ou={value:0},Ut=class{constructor(){this.parts=[]}add(t,e,i=0,n=0,r=0,a=0,o=0,l=0,c=1,h=1,u=1){let d=t.index?t.toNonIndexed():t.clone();t.dispose(),Cc.set(a,o,l),Rc.setFromEuler(Cc),Ac.compose(vp.set(i,n,r),Rc,bp.set(c,h,u)),d.applyMatrix4(Ac),Pc.set(e);let f=d.attributes.position.count,m=new Float32Array(f*3);for(let x=0;x<f;x++)m[x*3]=Pc.r,m[x*3+1]=Pc.g,m[x*3+2]=Pc.b;d.setAttribute("color",new Ee(m,3));for(let x of Object.keys(d.attributes))x!=="position"&&x!=="normal"&&x!=="color"&&d.deleteAttribute(x);return d.attributes.normal||d.computeVertexNormals(),this.parts.push(d),this}box(t,e,i,n,r=0,a=0,o=0,l=0){return this.add(new de(t,e,i),n,r,a,o,0,l,0)}cyl(t,e,i,n,r=0,a=0,o=0,l=10,c=!1){return this.add(new fe(t,e,i,l,1,c),n,r,a,o)}sphere(t,e,i=0,n=0,r=0,a=1,o=1,l=1,c=12,h=8){return this.add(new De(t,c,h),e,i,n,r,0,0,0,a,o,l)}dome(t,e,i=0,n=0,r=0,a=1,o=18){return this.add(new De(t,o,9,0,Math.PI*2,0,Math.PI/2),e,i,n,r,0,0,0,1,a,1)}cone(t,e,i,n=0,r=0,a=0,o=10){return this.add(new hi(t,e,o),i,n,r,a)}torus(t,e,i,n=0,r=0,a=0,o=Math.PI/2,l=24,c=Math.PI*2,h=0,u=0){return this.add(new Fi(t,e,6,l,c),i,n,r,a,o,h,u)}archTop(t,e,i,n,r,a,o=0){let l=new fe(t/2,t/2,e,14,1,!1,0,Math.PI);return l.rotateX(Math.PI/2),l.rotateZ(Math.PI/2),this.add(l,i,n,r,a,0,o,0)}arch(t,e,i,n,r,a,o=0,l=.12){return this.add(new de(t,e,l),i,n,r+e/2,a,0,o,0),this.archTop(t,l,i,n,r+e,a,o)}merge(t,e=0,i=0,n=0,r=0,a=1){let o=t.clone();return Cc.set(0,r,0),Rc.setFromEuler(Cc),Ac.compose(vp.set(e,i,n),Rc,bp.set(a,a,a)),o.applyMatrix4(Ac),this.parts.push(o),this}get empty(){return this.parts.length===0}geometry(){let t=_p(this.parts,!1);return this.parts.forEach(e=>e.dispose()),this.parts=[],t.computeBoundingSphere(),t}mesh(t,e=!0){let i=new Ft(this.geometry(),t);return i.castShadow=e,i.receiveShadow=e,i}},te={flat:new Kt({vertexColors:!0,roughness:.92,metalness:0,flatShading:!0}),smooth:new Kt({vertexColors:!0,roughness:.7,metalness:0}),double:new Kt({vertexColors:!0,roughness:.9,flatShading:!0,side:Ne}),gold:new Kt({color:15251530,roughness:.35,metalness:.35,emissive:4862464,emissiveIntensity:.6})};function Ti(s=1){let t=new Te({vertexColors:!0,toneMapped:!1});return t.color.setScalar(s),t}function Ka(s,t=0,e=.02){return s.customProgramCacheKey=()=>`wind:${t}:${e}`,s.onBeforeCompile=i=>{i.uniforms.uWind=Ou,i.vertexShader=`uniform float uWind;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       #ifdef USE_INSTANCING
         float wph = instanceMatrix[3][0] * 0.21 + instanceMatrix[3][2] * 0.17;
       #else
         float wph = 0.0;
       #endif
       float wamt = max(position.y - ${t.toFixed(2)}, 0.0) * ${e.toFixed(4)};
       transformed.x += sin(uWind * 1.3 + wph + position.y * 0.35) * wamt;
       transformed.z += cos(uWind * 1.1 + wph * 1.3) * wamt * 0.7;`)},s}function zn(s,t,e,i={}){let n=document.createElement("canvas");n.width=s,n.height=t;let r=n.getContext("2d",{willReadFrequently:!0});e(r,s,t);let a=new bs(n);return a.colorSpace=$e,a.anisotropy=8,i.repeat&&(a.wrapS=a.wrapT=nr,a.repeat.set(i.repeat[0],i.repeat[1])),a}function Ja(s,t,e,i){s.beginPath();for(let n=0;n<16;n++){let r=n*Math.PI/8,a=n%2===0?i:i*.765,o=t+Math.cos(r)*a,l=e+Math.sin(r)*a;n===0?s.moveTo(o,l):s.lineTo(o,l)}s.closePath()}function zu(s="#efe6d0",t="#1f8a8a",e="#e2b04a",i="#b8944a",n=[6,6]){return zn(256,256,(r,a,o)=>{r.fillStyle=s,r.fillRect(0,0,a,o);let l=128;for(let c=-1;c<=2;c++)for(let h=-1;h<=2;h++){let u=h*l+l/2,d=c*l+l/2;Ja(r,u,d,44),r.fillStyle=(h+c)%2===0?t:e,r.fill(),r.lineWidth=3,r.strokeStyle=i,r.stroke(),Ja(r,u,d,20),r.fillStyle=s,r.fill(),r.stroke(),r.save(),r.translate(h*l,c*l),r.rotate(Math.PI/4),r.fillStyle=i,r.fillRect(-13,-13,26,26),r.fillStyle=s,r.fillRect(-7,-7,14,14),r.restore()}r.strokeStyle="rgba(120,90,40,.35)",r.lineWidth=2;for(let c=0;c<=2;c++)r.beginPath(),r.moveTo(c*l,0),r.lineTo(c*l,o),r.stroke(),r.beginPath(),r.moveTo(0,c*l),r.lineTo(a,c*l),r.stroke()},{repeat:n})}function Bu(s=[10,10]){return zn(256,256,(t,e,i)=>{t.fillStyle="#f1efe9",t.fillRect(0,0,e,i);for(let n=0;n<900;n++){let r=225+Math.random()*30;t.fillStyle=`rgba(${r},${r},${r-4},.5)`,t.fillRect(Math.random()*e,Math.random()*i,2+Math.random()*10,1+Math.random()*2)}t.strokeStyle="rgba(150,150,145,.6)",t.lineWidth=3,t.strokeRect(0,0,e,i),t.beginPath(),t.moveTo(e/2,0),t.lineTo(e/2,i),t.moveTo(0,i/2),t.lineTo(e,i/2),t.stroke()},{repeat:s})}function Mp(s=[160,160]){return zn(256,256,(t,e,i)=>{let n=t.createImageData(e,i);for(let r=0;r<e*i;r++){let a=205+Math.random()*50;n.data[r*4]=a,n.data[r*4+1]=a,n.data[r*4+2]=a,n.data[r*4+3]=255}t.putImageData(n,0,0);for(let r=0;r<260;r++){let a=Math.random()<.5?255:170;t.fillStyle=`rgba(${a},${a},${a},.22)`,t.beginPath(),t.arc(Math.random()*e,Math.random()*i,1+Math.random()*3.5,0,7),t.fill()}},{repeat:s})}function ku(s=!1){return zn(512,512,(t,e,i)=>{t.fillStyle="#0b0b0e",t.fillRect(0,0,e,i),t.strokeStyle="rgba(60,60,70,.35)",t.lineWidth=1;for(let a=0;a<e;a+=6)t.beginPath(),t.moveTo(a,0),t.lineTo(a,i),t.stroke();let n=i*.24,r=i*.13;t.fillStyle="#17130a",t.fillRect(0,n,e,r),t.fillStyle="#d9a93a",t.fillRect(0,n,e,5),t.fillRect(0,n+r-5,e,5),t.strokeStyle="#e8bd55",t.lineWidth=3;for(let a=0;a<4;a++){let o=a*(e/4)+14,l=e/4-28,c=n+14,h=r-28;t.beginPath(),t.roundRect(o,c,l,h,h/2),t.stroke(),t.fillStyle="#e8bd55";for(let u=0;u<5;u++)t.beginPath(),t.ellipse(o+l*(.14+u*.18),c+h/2,8,h*.28,u%2?.5:-.5,0,7),t.fill()}t.fillStyle="#c99a30";for(let a=0;a<4;a++){let o=(a+.5)*(e/4),l=n+r+44;t.save(),t.translate(o,l),t.rotate(Math.PI/4),t.fillRect(-15,-15,30,30),t.restore(),t.fillStyle="#0b0b0e",t.beginPath(),t.arc(o,l,8,0,7),t.fill(),t.fillStyle="#c99a30"}if(s){let a=e*.1,o=e*.2,l=i*.58,c=i*.27;t.fillStyle="#e2b246",t.fillRect(a-6,l-6,o+12,c+12),t.fillStyle="#f3d27a",t.fillRect(a,l,o,c),t.strokeStyle="#a97a1c",t.lineWidth=3,t.strokeRect(a+6,l+6,o/2-9,c-12),t.strokeRect(a+o/2+3,l+6,o/2-9,c-12);for(let h=0;h<4;h++)t.strokeRect(a+14,l+16+h*(c/4.4),o/2-25,c/6),t.strokeRect(a+o/2+11,l+16+h*(c/4.4),o/2-25,c/6)}})}function Sp(s="#8c1c2c",t="#e2b04a",e="#1c5a7a"){return zn(256,256,(i,n,r)=>{i.fillStyle=t,i.fillRect(0,0,n,r),i.fillStyle=e,i.fillRect(10,10,n-20,r-20),i.fillStyle=s,i.fillRect(24,24,n-48,r-48),i.strokeStyle=t,i.lineWidth=3,Ja(i,n/2,r/2,60),i.stroke(),Ja(i,n/2,r/2,30),i.fillStyle=t,i.fill();for(let[a,o]of[[60,60],[196,60],[60,196],[196,196]])Ja(i,a,o,18),i.fillStyle=e,i.fill(),i.stroke()})}var Ic=null;function mn(){return Ic||(Ic=zn(128,128,(s,t,e)=>{let i=s.createRadialGradient(t/2,e/2,0,t/2,e/2,t/2);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.25,"rgba(255,255,255,.55)"),i.addColorStop(.6,"rgba(255,255,255,.12)"),i.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=i,s.fillRect(0,0,t,e)}),Ic)}var Hu={value:0},Tv='"Cairo","Segoe UI",Tahoma,sans-serif',Av='"Amiri","Cairo","Segoe UI",serif';function Rv(s,t,e){let i=[];for(let n of String(t).split(`
`)){let r=n.split(" "),a="";for(let o of r){let l=a?a+" "+o:o;s.measureText(l).width>e&&a?(i.push(a),a=o):a=l}i.push(a)}return i}function Cv(s,t,e){let i=e.size||44,n=e.pad??20,r=`${e.weight||800} ${i}px ${e.quran?Av:Tv}`,a=s.getContext("2d",{willReadFrequently:!0});a.font=r;let o=Rv(a,t,e.maxWidth||680),l=0;for(let h of o)l=Math.max(l,a.measureText(h).width);let c=i*1.5;return s.width=Math.ceil(l+n*2+8),s.height=Math.ceil(o.length*c+n*2),a.font=r,a.direction="rtl",a.textAlign="center",a.textBaseline="middle",e.plain?(a.shadowColor=e.shadow||"rgba(0,0,0,.85)",a.shadowBlur=12):(a.fillStyle=e.bg||"rgba(8,20,48,.84)",a.beginPath(),a.roundRect(3,3,s.width-6,s.height-6,e.radius??26),a.fill(),a.lineWidth=4,a.strokeStyle=e.border||"#e9b949",a.stroke()),a.fillStyle=e.color||"#ffffff",o.forEach((h,u)=>a.fillText(h,s.width/2,n+c*(u+.5))),{w:s.width,h:s.height}}function Bi(s,t={}){let e=document.createElement("canvas"),i=new bs(e);i.colorSpace=$e;let n=new Ci({map:i,transparent:!0,depthWrite:!1,fog:!1}),r=new Ni(n);return r.setText=(a,o)=>{o&&Object.assign(t,o),r.userData.text=a;let{w:l,h:c}=Cv(e,a,t);i.dispose(),i.needsUpdate=!0;let h=(t.scale||1)/100;r.scale.set(l*h,c*h,1)},r.setText(s),r.renderOrder=20,r}var gn=3500,Lc=class{constructor(t){this.n=0,this.pos=new Float32Array(gn*3),this.col=new Float32Array(gn*3),this.siz=new Float32Array(gn),this.vel=new Float32Array(gn*3),this.base=new Float32Array(gn*3),this.life=new Float32Array(gn),this.max=new Float32Array(gn),this.grav=new Float32Array(gn),this.bsize=new Float32Array(gn);let e=new ce;e.setAttribute("position",new Ee(this.pos,3)),e.setAttribute("aColor",new Ee(this.col,3)),e.setAttribute("aSize",new Ee(this.siz,1)),this.scale={value:600};let i=new Me({transparent:!0,depthWrite:!1,blending:Be,uniforms:{uScale:this.scale},vertexShader:`
        attribute vec3 aColor; attribute float aSize; uniform float uScale; varying vec3 vC;
        void main(){ vC = aColor; vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * uScale / max(-mv.z, 0.1); gl_Position = projectionMatrix * mv; }`,fragmentShader:`
        varying vec3 vC;
        void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vC * a * 1.6, a); }`});this.points=new ha(e,i),this.points.frustumCulled=!1,this.points.renderOrder=30,e.setDrawRange(0,0),t.add(this.points),this._c=new st}emit(t,e,i,n,r,a,o,l=1,c=.3,h=0){if(this.n>=gn)return;let u=this.n++;this.pos[u*3]=t,this.pos[u*3+1]=e,this.pos[u*3+2]=i,this.vel[u*3]=n,this.vel[u*3+1]=r,this.vel[u*3+2]=a,this._c.set(o),this.base[u*3]=this._c.r,this.base[u*3+1]=this._c.g,this.base[u*3+2]=this._c.b,this.life[u]=l,this.max[u]=l,this.grav[u]=h,this.bsize[u]=c}burst(t,e,i=30,n=4,r=1,a=.35,o=4){for(let l=0;l<i;l++){let c=Math.random()*Math.PI*2,h=Math.acos(Math.random()*2-1),u=n*(.4+Math.random()*.8);this.emit(t.x,t.y,t.z,Math.sin(h)*Math.cos(c)*u,Math.abs(Math.cos(h))*u*1.1,Math.sin(h)*Math.sin(c)*u,e,r*(.6+Math.random()*.7),a*(.6+Math.random()*.8),o)}}fountain(t,e,i=120,n=14){for(let r=0;r<i;r++){let a=Math.random()*Math.PI*2,o=Math.random()*2.2;this.emit(t.x+Math.cos(a)*o,t.y+Math.random()*1.5,t.z+Math.sin(a)*o,Math.cos(a)*(1+Math.random()*2.5),n*(.5+Math.random()*.7),Math.sin(a)*(1+Math.random()*2.5),e[r%e.length],1.6+Math.random()*1.4,.35+Math.random()*.45,9)}}update(t){let e=0;for(;e<this.n;){if(this.life[e]-=t,this.life[e]<=0){let a=--this.n;if(e!==a){for(let o=0;o<3;o++)this.pos[e*3+o]=this.pos[a*3+o],this.vel[e*3+o]=this.vel[a*3+o],this.base[e*3+o]=this.base[a*3+o];this.life[e]=this.life[a],this.max[e]=this.max[a],this.grav[e]=this.grav[a],this.bsize[e]=this.bsize[a]}continue}this.vel[e*3+1]-=this.grav[e]*t,this.pos[e*3]+=this.vel[e*3]*t,this.pos[e*3+1]+=this.vel[e*3+1]*t,this.pos[e*3+2]+=this.vel[e*3+2]*t;let n=this.life[e]/this.max[e],r=Math.min(1,n*2.2);this.col[e*3]=this.base[e*3]*r,this.col[e*3+1]=this.base[e*3+1]*r,this.col[e*3+2]=this.base[e*3+2]*r,this.siz[e]=this.bsize[e]*(.5+.5*n),e++}let i=this.points.geometry;i.setDrawRange(0,this.n),i.attributes.position.needsUpdate=!0,i.attributes.aColor.needsUpdate=!0,i.attributes.aSize.needsUpdate=!0}};function Qa(s,t=70,e=1.1){let i=new fe(e*.55,e,t,16,1,!0);i.translate(0,t/2,0);let n=new Me({transparent:!0,depthWrite:!1,blending:Be,side:Ne,uniforms:{uColor:{value:new st(s)},uTime:Hu,uAlpha:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
      uniform vec3 uColor; uniform float uTime, uAlpha; varying vec2 vUv;
      void main(){
        float a = pow(1.0 - vUv.y, 1.7);
        a *= 0.6 + 0.22 * sin(vUv.y * 34.0 - uTime * 2.6);
        gl_FragColor = vec4(uColor * 1.5, a * uAlpha * 0.7);
      }`}),r=new Ft(i,n);return r.renderOrder=25,r}function Dc(s=16766042,t=2.4,e=40){let i=new Gt,n=new ws(t*.78,t,48);n.rotateX(-Math.PI/2);let r=new Te({color:s,transparent:!0,opacity:.9,blending:Be,depthWrite:!1,side:Ne,toneMapped:!1}),a=new Ft(n,r);a.position.y=.12;let o=new tn(t*.78,40);o.rotateX(-Math.PI/2);let l=new Ft(o,new Te({color:s,transparent:!0,opacity:.16,blending:Be,depthWrite:!1,toneMapped:!1}));l.position.y=.1;let c=Qa(s,e,t*.42),h=new Ft(new hi(.5,1.1,4),new Te({color:s,toneMapped:!1}));return h.rotation.x=Math.PI,i.add(a,l,c,h),i.userData.setColor=u=>{r.color.set(u),l.material.color.set(u),c.material.uniforms.uColor.value.set(u),h.material.color.set(u)},i.userData.update=u=>{let d=1+Math.sin(u*3)*.07;a.scale.set(d,1,d),h.position.y=3.6+Math.sin(u*2.4)*.35,h.rotation.y=u*1.5},i.userData.update(0),i}function Nc(s=16766042,t=.45,e=null,i={}){let n=new Gt,r=new st(s),a=new Ft(new be(t,2),new Te({color:r.clone().multiplyScalar(1.7),toneMapped:!1})),o=new Ni(new Ci({map:mn(),color:r,transparent:!0,blending:Be,depthWrite:!1,fog:!1}));if(o.scale.setScalar(t*6),n.add(a,o),n.userData.core=a,n.userData.halo=o,e){let l=Bi(e,{scale:.85,...i});l.position.y=t+.35+l.scale.y/2,n.add(l),n.userData.label=l}return n}var Pv=new Set(Object.values(te));function wp(s){s.traverse(t=>{if(t.userData.shared)return;t.geometry&&t.geometry.dispose();let e=t.material;e&&(Array.isArray(e)?e:[e]).forEach(i=>{Pv.has(i)||(i.map&&i.map.isCanvasTexture&&i.map!==mn()&&i.map.dispose(),i.dispose())})})}var it={plaza:{x:0,z:0,h:6,r:32},shahada:{x:10,z:-178,h:30,r:15},salah:{x:178,z:28,h:5,r:48},zakat:{x:96,z:152,h:4.5,r:44},sawm:{x:-76,z:160,h:3,r:44},pond:{x:-92,z:176,h:-1.4,r:7},hajj:{x:-195,z:-22,h:4.2,r:94},miqat:{x:-108,z:-36},kaaba:{x:-176,z:-40},safa:{x:-138,z:-8},marwa:{x:-138,z:-72},mina:{x:-214,z:28},jamarat:{x:-184,z:50},muzdalifah:{x:-246,z:14},arafat:{x:-258,z:-30},rahmah:{x:-272,z:-48,h:12,r:4},garden:{x:150,z:-112,h:7,r:46}},to=[{...it.plaza,blend:22},{x:it.shahada.x,z:it.shahada.z,h:it.shahada.h,r:it.shahada.r,blend:58},{...it.salah,blend:20},{...it.zakat,blend:20},{...it.sawm,blend:20},{...it.pond,blend:11},{...it.hajj,blend:26},{...it.rahmah,blend:17},{...it.garden,blend:20}],Ep=[{x:-118,z:-172,r:78,h:62},{x:-52,z:-222,r:52,h:38},{x:20,z:222,r:50,h:30},{x:-300,z:-92,r:40,h:34}],sn=s=>[it[s].x,it[s].z],Tp=[[[0,0],[4,-60],[14,-112],[10,-160]],[[0,0],[70,8],[130,22],[165,30]],[[0,0],[38,60],[72,112],[94,140]],[[0,0],[-30,62],[-58,118],[-70,146]],[[0,0],[-52,-14],sn("miqat"),[-152,-40],[-160,-40]],[[0,0],[58,-40],[112,-84],[140,-104]],[[165,30],[150,90],[110,136]],[[94,152],[10,172],[-60,160]],[[140,-104],[176,-40],[178,10]],[[-160,-40],[-150,-24],sn("safa")],[sn("marwa"),[-170,-84],[-200,-70],[-236,-40],sn("arafat")],[sn("marwa"),[-150,-40]],[sn("arafat"),[-256,-6],sn("muzdalifah")],[sn("muzdalifah"),[-232,30],sn("mina"),sn("jamarat")],[sn("jamarat"),[-160,20],[-150,-8]]],Fe={shahada:{x:10,z:-170},salah:{x:196,z:46},zakat:{x:96,z:150},sawm:{x:-66,z:148},hajj:{x:-100,z:-36}},Uc=["allah","malaika","kutub","rusul","akhirah","qadar"];Uc.forEach((s,t)=>{let e=t/6*Math.PI*2+Math.PI/6;Fe[s]={x:it.garden.x+Math.sin(e)*22,z:it.garden.z+Math.cos(e)*22,angle:e}});var Tt={id:"noor",title:"رحلة النور",subtitle:"أركان الإسلام وأركان الإيمان",menuTop:"بسم الله الرحمن الرحيم",menuSubtitle:"مغامرة ثلاثية الأبعاد لتعلّم أركان الإسلام وأركان الإيمان",islandName:"جزيرة الأركان",plazaName:"ساحة الأركان",companionName:"سِراج",companionHelp:"اتبع الفانوس «سِراج» والسهم الذهبي إلى عمود النور، ثم ابدأ التحدّي.",heroName:"بطل النور",saveKey:"rihlat-alnoor-v1",progressUnit:"أركان",progressGroups:[{kind:"islam",label:"الإسلام",heading:"أركان الإسلام الخمسة"},{kind:"iman",label:"الإيمان",heading:"أركان الإيمان الستة"}],plaza:{columnNames:["الشهادتان","الصلاة","الزكاة","الصوم","الحج"],lanternNames:["الإيمان بالله","الملائكة","الكتب","الرسل","اليوم الآخر","القدر"],steles:[`أركان الإسلام خمسة
«بُنِيَ الإسلامُ على خمس»`,`أركان الإيمان ستة
نتعلّمها في حديقة الإيمان`]},certificate:{title:"شهادة إتمام رحلة النور",body:"قد أتمّ بنجاحٍ تعلُّم <b>أركان الإسلام الخمسة</b> و<b>أركان الإيمان الستة</b>",closing:"نسأل الله أن ينفعه بما تعلّم، وأن يجعله من عباده الصالحين."},features:{recite:!0,landmarks:["monument","peak","mosque","market","oasis","garden","hajj","signs"]},palette:{structures:{GOLD:14856266,CREAM:15985366,CREAM2:15128762,STONE:14273972,STONE2:12891800,TEAL:2401178,WARM:16764794,WHITE:16052712,WOOD:9067059,DARK:3813162,RED:13194557,BLUE:3108789,GREEN:4168266},stageColors:[16766042,9425919,8380576,16753244,13213951,16748472],terrain:{sandWet:12166522,sand:15522214,grassA:10408552,grassB:3248746,dune:15190158,rock:10058090,rockHigh:14269348,path:14270348}},vegetation:{densityMul:1,flowerPalette:[16740259,16765773,16777215,12946431,16747100,8376831],plazaFlowers:[16737939,16759877,16776155,14255359],grassDark:5218114,grassLight:11855214,leafHue:[.18,.4]},character:{boyCloth:15920866,boyHead:16777215,girlCloth:12092630,girlHead:16643071,shoe:7031343,trim:14264634,doveNeck:3516315,doveRing:14264634},ui:{vars:{"--gold":"#e9b949","--gold2":"#fff1c1","--navy":"#0b1b3a","--navy2":"#132b57","--teal":"#19a59b","--txt":"#fff8e7"}}};var Ke={size:780,cx:-45,cz:0,seg:312},Oe=Ke.seg+1,xn=Ke.size/Ke.seg,Ds=Ke.cx-Ke.size/2,Ns=Ke.cz-Ke.size/2,ls=null;function Iv(s,t){let e=Math.hypot(s,t)/258,i=Math.hypot(s+195,t+25)/140,n=1+On(s*.012,t*.012,2,21)*.14,r=1-We(.7,1,e*n),a=1-We(.7,1,i*n);return Math.max(r,a)}function Lv(s,t){let e=Iv(s,t),i=On(s*.0062,t*.0062,4,1),n=2.6+Math.max(0,i+.12)*30+On(s*.03,t*.03,3,5)*2;for(let r of Ep){let a=Math.hypot(s-r.x,t-r.z)/r.r;if(a<1){let o=1-a*a;n+=r.h*o*o*(.82+.5*On(s*.045,t*.045,3,9))}}n=-9+(n+9)*We(0,1,e);for(let r of to){let a=Math.hypot(s-r.x,t-r.z),o=1-We(r.r,r.r+r.blend,a);o>0&&(n=ye(n,r.h,o))}return n}function Rp(){ls=new Float32Array(Oe*Oe);for(let s=0;s<Oe;s++)for(let t=0;t<Oe;t++)ls[s*Oe+t]=Lv(Ds+t*xn,Ns+s*xn)}function si(s,t){let e=(s-Ds)/xn,i=(t-Ns)/xn;if(e<0||i<0||e>=Oe-1||i>=Oe-1)return-9;let n=Math.floor(e),r=Math.floor(i),a=e-n,o=i-r,l=ls[r*Oe+n],c=ls[r*Oe+n+1],h=ls[(r+1)*Oe+n],u=ls[(r+1)*Oe+n+1];return ye(ye(l,c,a),ye(h,u,a),o)}function cs(s,t){let i=si(s+1.5,t)-si(s-1.5,t),n=si(s,t+1.5)-si(s,t-1.5);return Math.hypot(i,n)/(2*1.5)}function Bn(s,t){let e=1e9;for(let i of Tp)for(let n=0;n<i.length-1;n++){let r=Sc(s,t,i[n][0],i[n][1],i[n+1][0],i[n+1][1]);r<e&&(e=r)}return e}function hs(s,t){return 1-We(108,150,Math.hypot(s-it.hajj.x,t-it.hajj.z))}var os=Object.fromEntries(Object.entries(Tt.palette.terrain).map(([s,t])=>[s,new st(t)])),Ap=new st;function Cp(s,t,e,i,n){let r=On(s*.02,t*.02,2,7)*.9+.5;Ap.copy(os.grassA).lerp(os.grassB,re(r,0,1)),n.copy(Ap),n.lerp(os.dune,hs(s,t)),n.lerp(os.sand,1-We(1.3,2.9,e)),e<.6&&n.lerp(os.sandWet,1-We(-.8,.6,e)),n.lerp(os.rock,We(.5,.85,i));let a=Math.sin(e*1.65+r*6)*.5+.5;n.lerp(os.rockHigh,re(We(36,54,e)+.45*a*We(.5,.85,i),0,1));let o=Bn(s,t);return o<3.6&&e>.5&&n.lerp(os.path,(1-We(1.7,3.6,o))*.9),n.multiplyScalar(.94+.31*On(s*.12,t*.12,2,3)),n}function Pp(){let s=new wi(Ke.size,Ke.size,Ke.seg,Ke.seg);s.rotateX(-Math.PI/2),s.translate(Ke.cx,0,Ke.cz);let t=s.attributes.position;for(let o=0;o<t.count;o++){let l=Math.round((t.getX(o)-Ds)/xn),c=Math.round((t.getZ(o)-Ns)/xn);t.setY(o,ls[c*Oe+l])}s.computeVertexNormals();let e=s.attributes.normal,i=new Float32Array(t.count*3),n=new st;for(let o=0;o<t.count;o++){let l=Math.max(e.getY(o),.05),c=Math.sqrt(Math.max(0,1-l*l))/l;Cp(t.getX(o),t.getZ(o),t.getY(o),c,n),i[o*3]=n.r,i[o*3+1]=n.g,i[o*3+2]=n.b}s.setAttribute("color",new Ee(i,3));let r=new Kt({vertexColors:!0,roughness:1,metalness:0,map:Mp()}),a=new Ft(s,r);return a.receiveShadow=!0,a.name="terrain",a}function Fc(s,t,e){let i=s.geometry.attributes.color;for(let{x:n,z:r,s:a}of t){let o=(n-Ds)/xn,l=(r-Ns)/xn,c=e*a/xn;for(let h=Math.max(0,Math.ceil(l-c));h<=Math.min(Oe-1,l+c);h++)for(let u=Math.max(0,Math.ceil(o-c));u<=Math.min(Oe-1,o+c);u++){let d=h*Oe+u,f=1-We(0,c,Math.hypot(u-o,h-l));i.setXYZ(d,i.getX(d)*(1-.48*f),i.getY(d)*(1-.36*f),i.getZ(d)*(1-.19*f))}}}function Ip(s){let t=new Uint8Array(Oe*Oe);for(let a=0;a<Oe*Oe;a++)t[a]=re((ls[a]+10)/20,0,1)*255;let e=new vs(t,Oe,Oe,wr,xi);e.minFilter=e.magFilter=ci,e.needsUpdate=!0;let i=new Me({transparent:!0,depthWrite:!1,uniforms:{uTime:s.uTime,uDepth:{value:e},uMap:{value:new xe(Ds,Ns,xn,Oe)},uSunDir:s.uLightDir,uSunColor:s.uSunColor,uZenith:s.uZenith,uHorizon:s.uHorizon,uFogColor:s.uFogColor,uFog:s.uFog,uDay:s.uDay},vertexShader:`
      varying vec3 vWorld;
      void main(){
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      uniform float uTime; uniform sampler2D uDepth; uniform vec4 uMap;
      uniform vec3 uSunDir; uniform vec3 uSunColor; uniform vec3 uZenith; uniform vec3 uHorizon;
      uniform vec3 uFogColor; uniform vec2 uFog; uniform float uDay;
      varying vec3 vWorld;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
      float vnoise(vec2 p){
        vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1.0,0.0)), f.x), mix(hash(i+vec2(0.0,1.0)), hash(i+vec2(1.0,1.0)), f.x), f.y);
      }
      float waveH(vec2 p){
        float t = uTime;
        return vnoise(p*0.10 + vec2(t*0.22, t*0.15))*0.55
             + vnoise(p*0.27 - vec2(t*0.28, -t*0.20))*0.30
             + vnoise(p*0.80 + vec2(-t*0.50, t*0.40))*0.15;
      }
      void main(){
        vec2 p = vWorld.xz;
        vec2 uv = ((p - uMap.xy) / uMap.z + 0.5) / uMap.w;
        float th = texture2D(uDepth, uv).r * 20.0 - 10.0;
        if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) th = -10.0;
        float depth = max(-th, 0.0);
        float dcam = distance(cameraPosition, vWorld);
        float e = 0.7;
        float h0 = waveH(p);
        float hx = waveH(p + vec2(e, 0.0)) - h0;
        float hz = waveH(p + vec2(0.0, e)) - h0;
        float att = 1.0 - smoothstep(25.0, 190.0, dcam) * 0.86;
        vec3 N = normalize(vec3(-hx * 1.15 * att, 1.0, -hz * 1.15 * att));
        vec3 V = normalize(cameraPosition - vWorld);
        float fres = 0.045 + 0.72 * pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 4.0);
        vec3 R = reflect(-V, N); R.y = abs(R.y);
        vec3 sky = mix(uHorizon, uZenith, pow(clamp(R.y, 0.0, 1.0), 0.55));
        vec3 shallow = vec3(0.025, 0.76, 0.58);
        vec3 deep = vec3(0.005, 0.15, 0.31);
        vec3 body = mix(shallow, deep, smoothstep(0.0, 9.5, depth + h0 - 0.5)) * uDay * uDay;
        vec3 col = mix(body, sky, fres);
        float sp = pow(max(dot(R, uSunDir), 0.0), 220.0);
        col += uSunColor * sp * 2.5;
        float fn = vnoise(p * 0.9 + uTime * 0.3);
        float surge = depth + (fn - 0.5) * 0.52 + sin(uTime * 1.75 + h0 * 5.0) * 0.19;
        float foam = 1.0 - smoothstep(0.1, 0.57, surge);
        float band = smoothstep(0.78, 1.0, sin(depth * 5.0 + uTime * 1.6 + h0 * 7.0 + fn)) * (1.0 - smoothstep(0.5, 2.6, depth));
        float f = clamp(foam * 0.85 + band * 0.4, 0.0, 1.0);
        col = mix(col, vec3(0.84, 1.0, 1.0) * uDay * uDay, f);
        float alpha = max(mix(0.6, 0.96, smoothstep(0.0, 2.4, depth)), f);
        float fg = smoothstep(uFog.x, uFog.y, dcam);
        col = mix(col, uFogColor, fg);
        gl_FragColor = vec4(col, alpha);
      }`}),n=new wi(5e3,5e3,1,1);n.rotateX(-Math.PI/2);let r=new Ft(n,i);return r.position.set(Ke.cx,0,Ke.cz),r.renderOrder=2,r.name="water",r}function Lp(s=320){let t=document.createElement("canvas");t.width=t.height=s;let e=t.getContext("2d",{willReadFrequently:!0}),i=e.createImageData(s,s),n=new st;for(let r=0;r<s;r++)for(let a=0;a<s;a++){let o=Ds+(a+.5)/s*Ke.size,l=Ns+(r+.5)/s*Ke.size,c=si(o,l);if(c<0){let u=re(-c/8,0,1);n.setRGB(ye(.25,.05,u),ye(.72,.3,u),ye(.8,.55,u),$e)}else{Cp(o,l,c,cs(o,l),n);let u=re(1+(si(o-3,l-3)-si(o+3,l+3))*.05,.7,1.3);n.multiplyScalar(u)}n.convertLinearToSRGB();let h=(r*s+a)*4;i.data[h]=re(n.r,0,1)*255,i.data[h+1]=re(n.g,0,1)*255,i.data[h+2]=re(n.b,0,1)*255,i.data[h+3]=255}return e.putImageData(i,0,0),t}function Cr(s,t){return[(s-Ds)/Ke.size,(t-Ns)/Ke.size]}function Pr(s,t,e=0){for(let i of to)if(Math.hypot(s-i.x,t-i.z)<i.r+e)return i;return null}function Dp(s=3.5,t=.95,e=1.6){let n=[],r=(o,l)=>[s*o*Math.cos(o*.8),Math.sin(o*Math.PI*.5)*.9-o*o*e,l*t*.5*Math.sin(Math.PI*(.1+.9*o))];for(let o=0;o<5;o++){let l=o/5,c=(o+1)/5,h=r(l,-1),u=r(l,1),d=r(c,-1),f=r(c,1);n.push(...h,...u,...f,...h,...f,...d)}let a=new ce;return a.setAttribute("position",new kt(n,3)),a.computeVertexNormals(),a}function Dv(){let s=new Ut,t=6,e=6.6;for(let n=0;n<t;n++){let r=n/t,a=r*e+e/t/2,o=.31-r*.13;s.cyl(o-.02,o+.03,e/t+.06,n%2?9399880:8019003,Math.sin(r*1.3)*.5,a,0,7)}let i=Math.sin(1.3)*.5;for(let n=0;n<6;n++){let r=Dp(2.85,.85,.65);s.add(r,n%2?8764751:6990657,i,e,0,0,n*Math.PI/3,.39)}for(let n=0;n<9;n++){let r=Dp(3.2+n%3*.35,.95,1.4+n%2*.5);s.add(r,n%2?4168252:3114038,i,e,0,0,n/9*Math.PI*2+.2,0)}for(let n=0;n<4;n++)s.sphere(.2,11887901,i+Math.cos(n*1.6)*.3,e-.4,Math.sin(n*1.6)*.3,1,1.3,1,6,5);return s.geometry()}function Nv(){let s=new Ut;return s.cyl(.2,.34,2.8,7031343,0,1.4,0,7),s.add(new be(1.75,1),2528102,0,3.7,0),s.add(new be(1.25,1),5682524,1,3.2,.4),s.add(new be(1.3,1),2193239,-.9,3.3,-.5),s.add(new be(1.1,1),9490261,.1,4.8,.1),s.geometry()}function Uv(){let s=new Ut;return s.add(new be(.8,1),4890440,0,.5,0,0,0,0,1,.75,1),s.add(new be(.55,1),6469722,.55,.42,.2),s.add(new be(.5,1),3902016,-.5,.38,-.25),s.geometry()}function Fv(){let s=[],t=[],e=[],i=new st(Tt.vegetation.grassDark),n=new st(Tt.vegetation.grassLight);for(let a=0;a<5;a++){let o=a/5*Math.PI+.3,l=Math.cos(o),c=Math.sin(o),h=.055,u=.3+a%3*.1,d=.12,f=Math.cos(o*3.1)*.14,m=Math.sin(o*2.3)*.14,x=[f-l*h,0,m-c*h],p=[f+l*h,0,m+c*h],g=[f-c*d,u,m+l*d];s.push(...x,...p,...g,...p,...x,...g);for(let y=0;y<2;y++)t.push(i.r,i.g,i.b,i.r,i.g,i.b,n.r,n.g,n.b),e.push(0,1,0,0,1,0,0,1,0)}let r=new ce;return r.setAttribute("position",new kt(s,3)),r.setAttribute("color",new kt(t,3)),r.setAttribute("normal",new kt(e,3)),r}function Ov(){let s=new Ut;s.cyl(.016,.02,.35,7453014,0,.175,0,4,!0);for(let t=0;t<5;t++)s.add(new Kn(.09),16777215,Math.cos(t*1.257)*.085,.37,Math.sin(t*1.257)*.085,0,-t*1.257,.3,1,.46,.86);return s.add(new Kn(.064),16773536,0,.39,0),s.geometry()}var Np=new se,Up=new Ri,zv=new L,Bv=new L,Fp=new Di,eo=new st;function kn(s,t,e,i=!0){let n=new la(s,t,e.length);return e.forEach((r,a)=>{Fp.set(r.rx||0,r.ry||0,r.rz||0),Up.setFromEuler(Fp),Np.compose(zv.set(r.x,r.y,r.z),Up,Bv.set(r.sx??r.s??1,r.sy??r.s??1,r.sz??r.s??1)),n.setMatrixAt(a,Np),r.color!==void 0&&n.setColorAt(a,eo.set(r.color))}),n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0),n.castShadow=i,n.receiveShadow=!0,n.frustumCulled=!1,n}function Op(s,t=1){t*=Tt.vegetation.densityMul;let e=as(20241),i=new Gt;i.name="vegetation";let n=(S,_)=>S+e()*(_-S),r=()=>[n(-335,262),n(-262,262)],a=Ka(new Kt({vertexColors:!0,roughness:.9,flatShading:!0,side:Ne}),2.2,.03),o=Ka(new Kt({vertexColors:!0,roughness:.9,flatShading:!0}),2.4,.022),l=new Kt({color:16777215,roughness:.95,flatShading:!0}),c=Ka(new Kt({vertexColors:!0,roughness:1}),0,.22),h=Ka(new Kt({vertexColors:!0,roughness:.8}),0,.15),u=[],d=-66,f=148;for(let S=0;S<9e3&&u.length<300;S++){let[_,b]=r();if(S<500){let N=n(0,6.283),D=n(12,44);_=it.sawm.x+Math.cos(N)*D,b=it.sawm.z+Math.sin(N)*D}let P=si(_,b);if(P<1.5||P>16||cs(_,b)>.5||Bn(_,b)<4.5)continue;let A=Pr(_,b,4),C=P<5.5?.75:.1;hs(_,b)>.5&&(C=.12),A&&(A===to[4]?C=Math.hypot(_-d,b-f)>19&&Math.hypot(_-it.pond.x,b-it.pond.z)>10?1:0:A.x===it.hajj.x?C=Math.hypot(_-it.hajj.x,b-it.hajj.z)>100?.3:0:C=0),!(e()>C)&&(u.some(N=>Math.hypot(N.x-_,N.z-b)<3.2)||(u.push({x:_,y:P-.15,z:b,ry:n(0,6.283),s:n(.85,1.35),rz:n(-.06,.06)}),s.colliders.push({x:_,z:b,r:.45})))}i.add(kn(Dv(),a,u));let m=[];for(let S=0;S<12e3&&m.length<460*t;S++){let[_,b]=r(),P=si(_,b);if(P<4||P>40||cs(_,b)>.6||Bn(_,b)<5||hs(_,b)>.25)continue;let A=Pr(_,b,3);if(A){let N=Math.hypot(_-A.x,b-A.z);if(!(A.x===it.garden.x&&N>36)&&!(A.x===it.plaza.x&&A.z===it.plaza.z&&N>30))continue}if(On(_*.012,b*.012,2,33)<-.08||m.some(N=>Math.hypot(N.x-_,N.z-b)<3.6))continue;let C=n(.8,1.7);m.push({x:_,y:P-.1,z:b,ry:n(0,6.283),s:C,color:eo.setHSL(n(Tt.vegetation.leafHue[0],Tt.vegetation.leafHue[1]),.35,n(.72,.96)).getHex()}),s.colliders.push({x:_,z:b,r:.45*C})}i.add(kn(Nv(),o,m));let x=[];for(let S=0;S<6e3&&x.length<320*t;S++){let[_,b]=r(),P=si(_,b);if(P<2.6||P>34||cs(_,b)>.7||Bn(_,b)<3.5||Pr(_,b,1))continue;let A=hs(_,b)>.4;A&&e()>.25||x.push({x:_,y:P,z:b,ry:n(0,6.283),s:n(.7,1.5),color:A?14207120:eo.setHSL(n(Tt.vegetation.leafHue[0],Tt.vegetation.leafHue[1]),.35,n(.72,.96)).getHex()})}i.add(kn(Uv(),o,x)),Fc(s.terrain,u,3.2),Fc(s.terrain,m,3.8),Fc(s.terrain,x,2.6);let p=[];for(let S=0;S<6e3&&p.length<340;S++){let[_,b]=r(),P=si(_,b);if(P<.4||Bn(_,b)<4||Pr(_,b,2))continue;let A=cs(_,b);if(e()>.2+A+hs(_,b)*.3)continue;let C=n(.35,2.3),N=n(.5,.75);p.push({x:_,y:P+C*.15,z:b,rx:n(0,3),ry:n(0,6.283),rz:n(0,3),sx:C*n(.8,1.3),sy:C*n(.55,.9),sz:C*n(.8,1.3),color:eo.setRGB(N,N*.94,N*.86).getHex()}),C>1.2&&s.colliders.push({x:_,z:b,r:C*.8})}i.add(kn(new be(1,0),l,p));let g=[],y=Math.floor(16e3*t);for(let S=0;S<y*6&&g.length<y;S++){let[_,b]=r(),P=si(_,b);if(P<2.9||P>36||cs(_,b)>.6||hs(_,b)>.3||Bn(_,b)<3||Pr(_,b,-1))continue;let A=n(.55,1.1),C=n(.75,1.1);g.push({x:_,y:P-.03,z:b,ry:n(0,6.283),sx:A,sy:A*n(.8,1.4),sz:A,color:eo.setRGB(C,C,C*.9).getHex()})}let M=[],v=Tt.vegetation.flowerPalette,T=(S,_,b,P,A)=>{for(let C=0;C<P;C++){let N=n(0,6.283),D=Math.sqrt(e())*b,R=S+Math.cos(N)*D,U=_+Math.sin(N)*D;M.push({x:R,y:si(R,U),z:U,ry:n(0,6),s:n(.75,1.25),color:A??v[Math.floor(e()*v.length)]})}};for(let S=0,_=0;S<3e3&&_<90*t;S++){let[b,P]=r(),A=si(b,P);A<3||A>30||cs(b,P)>.5||hs(b,P)>.2||Pr(b,P,0)||(T(b,P,3.5,14,v[Math.floor(e()*v.length)]),_++)}for(let S=0;S<36;S++){let _=S/36*Math.PI*2;T(it.garden.x+Math.sin(_)*32.5,it.garden.z+Math.cos(_)*32.5,1.8,16,v[S%v.length])}for(let S=0;S<20;S++){let _=S/20*Math.PI*2;S!==0&&T(it.plaza.x+Math.sin(_)*28.5,it.plaza.z+Math.cos(_)*28.5,1.4,10,v[S*2%v.length])}for(let S of[-1,1])for(let _=0;_<34;_++)for(let b=0;b<6;b++){let P=S*(2.9+b*.28+n(-.09,.09)),A=22.38+_*.245+n(-.08,.08);if(g.push({x:P,y:it.plaza.h+.14,z:A,ry:n(0,6.28),s:n(.58,1.03),color:11200955}),e()<t+.1){let C=Tt.vegetation.plazaFlowers[Math.floor(_/5)%Tt.vegetation.plazaFlowers.length];M.push({x:P,y:it.plaza.h+.16,z:A,ry:n(0,6.28),s:n(.92,1.56),color:C})}}return i.add(kn(Fv(),c,g,!1)),i.add(kn(Ov(),h,M,!1)),i}var us=2*Math.PI,io="#107771",Ir="#12445a",yn="#eab453",Gu="#fff3cf";function ki(s,t,e,i,n,r=8,a=.64){s.beginPath();for(let o=0;o<r*2;o++){let l=o*Math.PI/r,c=i*(o%2?a:1);s.lineTo(t+Math.cos(l)*c,e+Math.sin(l)*c)}s.closePath(),s.fillStyle=n,s.fill()}function zp(){return zn(1536,1536,(s,t)=>{s.translate(t/2,t/2),s.scale(t/1e3,t/1e3);let e=(i,n,r)=>{s.beginPath(),s.arc(0,0,i,0,us),s.lineWidth=n,s.strokeStyle=r,s.stroke()};s.fillStyle="#f5ebd6",s.fillRect(-500,-500,1e3,1e3);for(let i=3;i<=10;i++){e(i*44,1.2,"#c7bda6");let n=i*6;for(let r=0;r<n;r++)s.rotate(us/n),s.fillStyle="#c7bda6",s.fillRect(0,i*44-44,1.2,44),(r+i)%3===0&&(ki(s,0,i*44,10,yn),ki(s,0,i*44,7,io))}for(let i of[189,467]){e(i,51,yn),e(i,43,Ir),e(i,34,io);let n=i===189?24:60;for(let r=0;r<n;r++)s.rotate(us/n),ki(s,0,i,22,Gu),ki(s,0,i,17,Ir),ki(s,0,i,10,yn),ki(s,24,i,7,yn,4)}for(let[i,n]of[[174,yn],[163,Ir],[146,io],[126,Gu],[102,yn],[92,Ir]])ki(s,0,0,i,n,16,.76);e(65,6,yn);for(let i=0;i<=5;i++){let n=i===5?0:335.195530726257,r=s.createRadialGradient(0,-n,28,0,-n,82);r.addColorStop(0,"rgba(56,33,20,.55)"),r.addColorStop(1,"rgba(56,33,20,0)"),s.fillStyle=r,s.fillRect(-82,-n-82,164,164),s.rotate(us/5)}})}function Oc(s,t,e,i,n,r=1){let a=zn(256,128,l=>{l.fillStyle=Ir,l.fillRect(0,0,256,128),l.fillStyle=io,l.fillRect(0,15,256,98);for(let c of[0,128,256])ki(l,c,64,68,yn),ki(l,c,64,58,Ir),ki(l,c,64,39,Gu),ki(l,c,64,29,io),ki(l,c,64,15,yn);for(let c of[64,192])ki(l,c,64,32,yn,4,.38)},{repeat:[n,1]}),o=new Ft(new fe(t,t,r,n*4,1,!0),new Kt({map:a,side:Ne,roughness:.52}));o.position.set(0,e,i),o.receiveShadow=!0,s.add(o)}function Vu(s,t,e,i,n,r,a,o){let l=new Fi(t,a,5,28,Math.PI);l.scale(1,e/t,1);for(let c=0;c<r/2;c++)s.add(l,o,0,i,n,0,c*us/r)}function Bp(s,t,e,i){let n=new Ut,r=new Te({map:mn(),color:16756296,blending:Be,transparent:!0,depthWrite:!1}),a=new Ci({map:r.map,color:16759380,blending:Be,transparent:!0,depthWrite:!1}),o=new wi(12,12).rotateX(-Math.PI/2);for(let c=0;c<5;c++){let h=us*(c+.5)/5,u=Math.sin(h)*12,d=-Math.cos(h)*12,f=i+10.6;e.cyl(.045,.045,2,7951401,u,f+1.5,d,6),e.cone(.61,.64,14986055,u,f+.87,d,8),e.cyl(.55,.15,.43,12879666,u,f-.76,d,8),e.sphere(.13,16764001,u,f-1.07,d,1,1.6,1,6,4),n.cyl(.46,.46,1.12,16764531,u,f,d,8);for(let p=0;p<8;p++)e.cyl(.04,.04,1.16,8672545,u+.46*Math.sin(p*us/8),f,d+.46*Math.cos(p*us/8),5);let m=new Ft(o,r);m.position.set(u,i+.032,d);let x=new Ni(a);x.scale.setScalar(5),x.position.set(u,f,d),t.add(m,x)}let l=n.mesh(Ti(),!1);s.night(l.material,.94,3.8),s.updaters.push(()=>{r.opacity=.32*s.sky.night,a.opacity=.42*s.sky.night,r.visible=a.visible=s.sky.night>.01}),t.add(l)}var $=Tt.palette.structures;function ri(s,t,e){return[s*Math.cos(e)+t*Math.sin(e),-s*Math.sin(e)+t*Math.cos(e)]}function Hn(s,t,e,i,n=1){s.cyl(.05*n,.07*n,1.2*n,$.GOLD,t,e+.6*n,i,6),s.sphere(.17*n,$.GOLD,t,e+.45*n,i,1,1,1,8,6),s.sphere(.11*n,$.GOLD,t,e+.82*n,i,1,1,1,8,6),s.torus(.3*n,.065*n,$.GOLD,t,e+1.45*n,i,0,14,Math.PI*1.4,0,Math.PI*.8)}function Bc(s,t,e,i,n,r=22,a=1,o=$.TEAL){s.box(2.6*a,4*a,2.6*a,$.STONE,e,i+2*a,n),s.cyl(1.05*a,1.22*a,r*.55,$.CREAM,e,i+4*a+r*.275,n,8);let l=i+4*a+r*.55;s.cyl(1.8*a,1.15*a,.7*a,$.STONE2,e,l+.35*a,n,8),s.torus(1.75*a,.09*a,$.GOLD,e,l+1.25*a,n,Math.PI/2,8),s.cyl(.8*a,.92*a,r*.25,$.CREAM,e,l+.7*a+r*.125,n,8),t.cyl(.86*a,.86*a,1*a,$.WARM,e,l+.7*a+r*.17,n,8);let c=l+.7*a+r*.25;s.cyl(1.25*a,.8*a,.5*a,$.STONE2,e,c+.25*a,n,8),s.cone(1*a,3.2*a,o,e,c+.5*a+1.6*a,n,8),Hn(s,e,c+3.5*a,n,.8*a)}function vi(s,t,e,i,n,r={}){let a=Bi(t,r);return a.position.set(e,i,n),s.add(a),a}function zc(s,t){let e=new Ni(new Ci({map:mn(),color:s,transparent:!0,blending:Be,depthWrite:!1,fog:!1}));return e.scale.setScalar(t),e}function kp(s){let t=it.plaza.h,e=new Gt;e.position.set(it.plaza.x,t,it.plaza.z);let i=new Ut,n=new Ut;i.cyl(21,21.4,.36,$.STONE,0,.18,0,96),i.cyl(19.5,19.8,.36,$.CREAM2,0,.54,0,96),i.cyl(18,18.3,.36,$.WHITE,0,.9,0,96),s.platforms.push({x:0,z:0,r:21.2,y:t+.36},{x:0,z:0,r:19.6,y:t+.72},{x:0,z:0,r:18.1,y:t+1.08});let r=1.08,a=new Ft(new tn(17.9,64).rotateX(-Math.PI/2),new Kt({map:zp(),roughness:.55}));a.position.y=r+.012,a.receiveShadow=!0,e.add(a);for(let[R,U]of[[21.12,.3],[19.6,.66],[18.1,1.02]])i.cyl(R,R+.16,.14,1600624,0,U-.07,0,96,!0),i.torus(R,.045,$.GOLD,0,U,0,Math.PI/2,96);for(let R=0;R<10;R++){let U=21.6+R*1.04;for(let O of[-1,1])i.box(1.84,.06,1,R%2?$.CREAM2:$.STONE,O*.94,0,U),i.box(.24,.08,1,2189416,O*2.02,0,U),i.box(.13,.09,1,$.GOLD,O*2.23,0,U);i.box(.27,.065,.27,2654072,0,0,U,Math.PI/4)}for(let R of[-1,1]){let U=R*3.6;i.box(1.96,.17,8.85,$.STONE2,U,.07,26.45),i.box(1.8,.08,8.65,3431992,U,.14,26.45);for(let O of[-.94,.94])i.box(.14,.15,8.85,$.CREAM2,U+O,.17,26.45)}let o=Tt.plaza.columnNames,l=[],c=12,h=new st(10794169),u=new st(16249832),d=new st(2058603),f=new st(15777103);for(let R=0;R<5;R++){let U=R/5*Math.PI*2,O=Math.sin(U)*c,B=-Math.cos(U)*c;i.box(2.5,.7,2.5,$.STONE,O,r+.35,B,-U),i.cyl(1.5,.95,1.1,$.STONE,O,r+11.75,B,12),i.box(2.8,.5,2.8,$.CREAM2,O,r+12.55,B,-U);for(let mt of[.8,10.95]){n.cyl(1.09,1.12,.36,1468014,O,r+mt,B,20);for(let _t of[-.18,.18])i.torus(1.1,.065,$.GOLD,O,r+mt+_t,B,Math.PI/2,24)}let V=new Kt({color:h.clone(),roughness:.6}),G=new Ft(new fe(.85,.97,10.5,32),V);G.position.set(O,r+5.95,B),G.castShadow=G.receiveShadow=!0;let J=new Kt({color:d.clone(),roughness:.4,metalness:.3,emissive:0});for(let[mt,_t]of[[1.7,1.02],[10.3,.93],[6,.97]]){let Lt=new Ft(new Fi(_t,.11,8,24).rotateX(Math.PI/2),J);Lt.position.set(O,r+mt,B),e.add(Lt)}let k=Bi(`${rt(R+1)} · ${o[R]}`,{scale:1.5,size:46});k.position.set(Math.sin(U)*(c+2.3),r+4.4,-Math.cos(U)*(c+2.3));let nt=Qa(16769162,120,1.3);nt.position.set(O,r+12.8,B),nt.visible=!1;let Et=new Ft(new be(.7,1),new Te({color:new st(2.4,1.8,.8),toneMapped:!1}));Et.position.set(O,r+13.6,B),Et.visible=!1;let Z=zc(16762726,6);Z.position.copy(Et.position),Z.visible=!1,e.add(G,k,nt,Et,Z),l.push({shaftMat:V,bandMat:J,label:k,beam:nt,flame:Et,fh:Z,k:0,target:0}),s.colliders.push({x:it.plaza.x+O,z:it.plaza.z+B,r:1.6})}i.cyl(13,13,1.4,$.CREAM2,0,r+13.58,0,96,!0),Oc(e,11,r+13.58,0,34,1.46);for(let R of[12.86,14.31]){i.add(new ws(10.92,13.08,96),$.CREAM,0,r+R,0,R<13?Math.PI/2:-Math.PI/2);for(let U of[11,13])i.torus(U,.12,$.GOLD,0,r+R,0,Math.PI/2,96)}Oc(e,13.04,r+13.58,0,40),Bp(s,e,i,r),i.cyl(1.5,1.9,.8,$.STONE,0,r+.4,0,8),i.cyl(1,1.25,.3,$.GOLD,0,r+.95,0,8),s.colliders.push({x:it.plaza.x,z:it.plaza.z,r:2.1});let m=new Ft(new Kn(.75,0),new Te({color:new st(1.5,1.2,.6),toneMapped:!1}));m.position.y=r+2.6;let x=zc(16765562,5);x.position.y=r+2.6,e.add(m,x);let p=new Kt({color:2071188,roughness:.42,metalness:.1,transparent:!0,opacity:.28,side:Ne,depthWrite:!1}),g=new Ft(new De(12.3,48,18,0,Math.PI*2,0,Math.PI/2),p);g.scale.y=.8,g.position.y=r+14.4,e.add(g);let y=new Ut;Vu(y,12.34,9.87,r+14.4,0,16,.085,$.GOLD),y.dome(.87,$.GOLD,0,r+24.12,0,.58);let M=te.gold.clone();M.emissiveIntensity=1.35,M.transparent=!0,e.add(y.mesh(M,!1));let v=new Ut;Hn(v,0,r+14.4+12.3*.8-.2,0,2.2);let T=v.mesh(te.gold,!1);T.visible=!1,e.add(T);let S=Qa(16773824,160,2.2);S.position.y=r+26,S.visible=!1,e.add(S);for(let[R,U]of[[-9,Tt.plaza.steles[0]],[9,Tt.plaza.steles[1]]])i.box(5.2,2.9,.6,$.CREAM2,R,1.45,26.5),i.box(5.6,.35,.9,$.GOLD,R,3.05,26.5),i.box(5.6,.4,.9,$.STONE2,R,.2,26.5),vi(e,U,R,1.75,26.9,{scale:.62,size:40,plain:!0,color:"#5a3d0c",shadow:"rgba(255,255,255,.5)"}),s.colliders.push({x:it.plaza.x+R,z:it.plaza.z+26.5,hw:2.8,hd:.5,rot:0});let _=Tt.plaza.lanternNames,b=[];for(let R=0;R<6;R++){let U=R/6*Math.PI*2+Math.PI/6,O=Math.sin(U)*25.5,B=-Math.cos(U)*25.5;i.cyl(.5,.55,.25,$.STONE2,O,.12,B,8),i.cyl(.13,.2,4.3,$.DARK,O,2.3,B,8),i.cyl(.36,.3,.1,$.GOLD,O,4.45,B,6),i.cone(.44,.55,$.GOLD,O,5.45,B,6);let V=new Te({color:new st(.16,.14,.12),toneMapped:!1}),G=new Ft(new fe(.3,.3,.7,6),V);G.position.set(O,4.85,B);let J=zc(16762726,4.5);J.position.set(O,4.85,B),J.visible=!1;let k=Bi(_[R],{scale:.95});k.position.set(O,6.6,B),k.material.opacity=.4,e.add(G,J,k),b.push({mat:V,hl:J,label:k,k:0,target:0}),s.colliders.push({x:it.plaza.x+O,z:it.plaza.z+B,r:.5})}e.add(i.mesh(te.flat),n.mesh(te.smooth)),s.scene.add(e);let P=new st(.16,.14,.12),A=new st(2.6,1.9,.9),C=new L,N=[...l,...b];return{group:e,allIslam:0,allDone:0,_ai:0,_ad:0,updateLabels(R,U){C.copy(R).sub(e.position);for(let{label:O,k:B}of N){let V=O.position.distanceTo(C);O.visible=U&&V<31,O.visible&&(O.material.opacity=(.78+.22*B)*(1-We(20,31,V)))}},setProgress(R,U){l.forEach((O,B)=>O.target=R[B]?1:0),b.forEach((O,B)=>O.target=U[B]?1:0),this.allIslam=R.every(Boolean)?1:0,this.allDone=this.allIslam&&U.every(Boolean)?1:0},update(R,U){for(let V of l){V.k=ye(V.k,V.target,1-Math.exp(-1.6*R)),V.shaftMat.color.lerpColors(h,u,V.k),V.bandMat.color.lerpColors(d,f,V.k),V.bandMat.emissive.setRGB(.5*V.k,.32*V.k,.05*V.k);let G=V.k>.03;V.beam.visible=V.flame.visible=V.fh.visible=G,G&&(V.beam.material.uniforms.uAlpha.value=V.k*.8,V.flame.scale.setScalar(V.k*(1+Math.sin(U*5+V.beam.position.x)*.08)),V.flame.rotation.y=U)}for(let V of b)V.k=ye(V.k,V.target,1-Math.exp(-1.6*R)),V.mat.color.lerpColors(P,A,V.k),V.hl.visible=V.k>.05,V.hl.material.opacity=V.k;this._ai=ye(this._ai,this.allIslam,1-Math.exp(-.8*R)),this._ad=ye(this._ad,this.allDone,1-Math.exp(-.8*R));let O=this._ai>.97;p.opacity=.28+.72*this._ai,M.opacity=.72+.28*this._ai,p.depthWrite!==O&&(p.depthWrite=O,p.transparent=!O,p.needsUpdate=!0),T.visible=this._ai>.5,S.visible=this._ad>.03,S.material.uniforms.uAlpha.value=this._ad,m.rotation.y=U*.8,m.position.y=r+2.6+Math.sin(U*1.4)*.18;let B=l.reduce((V,G)=>V+G.k,0)+b.reduce((V,G)=>V+G.k,0);m.scale.setScalar(.8+B*.08),x.scale.setScalar(4+B*.6)}}}function Hp(s){let{x:t,z:e,h:i}=it.shahada,n=new Gt,r=-8.5;n.position.set(t,i,e+r);let a=new Ut,o=new Ut;a.cyl(3.3,3.7,1.6,$.STONE,0,.8,0,8),a.cyl(1.75,2.5,13,$.CREAM,0,8.1,0,10),a.torus(2.42,.14,$.GOLD,0,2.6,0,Math.PI/2,10),a.torus(1.86,.14,$.GOLD,0,13.6,0,Math.PI/2,10),a.cyl(2.7,1.8,.6,$.STONE2,0,14.9,0,10),a.torus(2.6,.08,$.GOLD,0,16.1,0,Math.PI/2,10);for(let p=0;p<10;p++){let g=p/10*Math.PI*2;a.cyl(.05,.05,.9,$.GOLD,Math.cos(g)*2.6,15.65,Math.sin(g)*2.6,4)}for(let p=0;p<6;p++){let g=p/6*Math.PI*2;a.box(.14,2.5,.14,$.STONE2,Math.cos(g)*1.3,16.45,Math.sin(g)*1.3)}a.cyl(1.6,1.5,.3,$.STONE2,0,17.8,0,10),o.dome(1.75,$.TEAL,0,17.9,0,1.05,16),Hn(a,0,19.6,0,.9),a.arch(1.5,2.2,$.DARK,0,1.6,2.42);let l=new Te({color:new st(.3,.26,.2),toneMapped:!1}),c=new Ft(new fe(1.2,1.2,2.3,6),l);c.position.y=16.5;let h=zc(16769696,14);h.position.y=16.5,h.visible=!1;let u=Qa(16773296,140,1.5);u.position.y=20,u.visible=!1;let d=Bi(`لا إله إلا الله
محمد رسول الله`,{quran:!0,plain:!0,size:90,weight:700,color:"#ffe9a6",shadow:"rgba(255,170,40,.9)",scale:3.2});d.position.y=30,d.visible=!1;for(let p=0;p<14;p++){let g=p/14*Math.PI*2;Math.abs(g-Math.PI/2)<.5||a.box(2.6,.7,.7,$.STONE2,Math.cos(g)*13.5,.35,Math.sin(g)*13.5-r,-g+Math.PI/2)}vi(n,"قمة التوحيد",0,4.2,9.5-r-9.5+3.4,{scale:1.1}),n.add(a.mesh(te.flat),o.mesh(te.smooth),c,h,u,d),s.scene.add(n),s.colliders.push({x:t,z:e+r,r:3.9});let f={k:0,target:0},m=new st(.3,.26,.2),x=new st(3,2.4,1.3);return{group:n,towerPos:new L(t,i,e+r),setLit(p){f.target=p?1:0},update(p,g){f.k=ye(f.k,f.target,1-Math.exp(-1.2*p)),l.color.lerpColors(m,x,f.k);let y=f.k>.03;h.visible=u.visible=d.visible=y,h.material.opacity=f.k,u.material.uniforms.uAlpha.value=f.k,d.material.opacity=f.k,d.position.y=29+Math.sin(g*.8)*.5}}}function Gp(s){let{x:t,z:e,h:i}=it.salah,n=Math.atan2(-(it.kaaba.x-t),-(it.kaaba.z-e)),r=new Gt;r.position.set(t,i,e),r.rotation.y=n;let a=(y,M)=>{let[v,T]=ri(y,M,n);return{x:t+v,z:e+T}},o=new Ut,l=new Ut,c=new Ut,h=2792847;o.box(28,.5,18,$.STONE,0,.25,-10),o.box(26,9,16,$.CREAM,0,5,-10),o.box(26.6,.5,16.6,$.STONE2,0,9.6,-10);for(let y=0;y<13;y++)o.box(1,.7,.4,$.CREAM2,-12+y*2,10.2,-2);for(let y=0;y<8;y++)o.box(.4,.7,1,$.CREAM2,-13,10.2,-17+y*2),o.box(.4,.7,1,$.CREAM2,13,10.2,-17+y*2);l.cyl(6.2,6.4,1.9,$.CREAM,0,10.6,-10,24),o.torus(6.35,.16,$.GOLD,0,11.5,-10,Math.PI/2,24),l.dome(6.4,h,0,11.5,-10,1.02,48),Vu(l,6.42,6.55,11.5,-10,16,.065,$.GOLD),Oc(r,6.42,10.67,-10,20);for(let y of[1.1,8.45])o.box(26.16,.42,16.16,1537915,0,y,-10),o.box(26.2,.1,16.2,$.GOLD,0,y+.24,-10);Hn(o,0,17.9,-10,1.4);for(let[y,M]of[[-10.5,-4.5],[10.5,-4.5],[-10.5,-15.5],[10.5,-15.5]])l.cyl(1.9,1.9,.6,$.CREAM,y,10.1,M,14),l.dome(1.95,h,y,10.4,M,1,14),Hn(o,y,12.2,M,.5);o.box(7.2,10.8,1.3,$.CREAM2,0,5.4,-1.5),o.box(7.8,.5,1.6,$.GOLD,0,11,-1.5),o.arch(4.7,5.8,1270125,0,.5,-.86,0,.06),o.arch(4.1,5.6,$.GOLD,0,.5,-.86,0,.1);for(let y of[-1,1]){o.box(.28,10.3,.22,$.WHITE,3.1*y,5.4,-.8),o.box(2,.18,.23,$.GOLD,2.1*y,9.2,-.8),o.sphere(.11,$.GOLD,.24*y,2.68,-.65,1,1,1,8,6);for(let M of[1.63,3.74])o.box(1.21,1.73,.07,6505253,y*.81,M,-.706),o.box(1.05,1.57,.08,$.WOOD,y*.81,M,-.696)}for(let y of[0,Math.PI/4])o.add(new de(1.25,1.25,.2),$.TEAL,0,9.2,-.8,0,0,y);o.arch(3.6,5.4,2760728,0,.5,-.82,0,.1),o.box(3.2,4.4,.1,$.WOOD,0,2.7,-.76),o.box(.08,4.4,.12,6175518,0,2.7,-.74);for(let y of[-11,-8,-5,5,8,11])c.arch(1.5,2.6,$.WARM,y,2.4,-1.94);for(let y of[-5,-8.5,-12,-15.5])c.arch(1.5,2.6,$.WARM,13.04,2.4,y,Math.PI/2),c.arch(1.5,2.6,$.WARM,-13.04,2.4,y,-Math.PI/2);let u=(y,M,v)=>{o.arch(1.92,2.72,$.STONE2,y,2.22,M,v,.14),o.arch(1.71,2.64,1729129,y,2.32,M,v,.18);let[T,S]=ri(0,.15,v);o.box(.09,3.37,.09,$.WOOD,y+T,4.04,M+S,v),o.box(1.5,.09,.09,$.WOOD,y+T,4.91,M+S,v),o.box(2.1,.17,.45,$.CREAM2,y,2.21,M,v)};for(let y of[-11,-8,-5,5,8,11])u(y,-2,0);for(let y of[-5,-8.5,-12,-15.5])for(let M of[-1,1])u(M*13,y,M*Math.PI/2);l.cyl(1.8,1.8,6,$.CREAM2,0,3.5,-18,12),l.dome(1.8,h,0,6.5,-18,.8,12),Bc(o,c,-15.6,0,-3,22,1,h),Bc(o,c,15.6,0,-3,22,1,h);let d=new Ft(new wi(36,32).rotateX(-Math.PI/2),new Kt({map:zu("#f1e9d6","#2a9d8f","#e2b04a","#b8944a",[9,8]),roughness:.6}));d.position.set(0,.07,16),d.receiveShadow=!0,r.add(d);for(let y of[-18.4,18.4]){for(let M=0;M<6;M++){let v=2+M*5.6;o.cyl(.32,.38,3.4,$.CREAM,y,1.7,v,8),o.box(.9,.3,.9,$.STONE2,y,3.5,v),c.sphere(.3,$.WARM,y,4,v,1,1.2,1,8,6);let T=a(y,v);s.colliders.push({x:T.x,z:T.z,r:.5})}o.box(.5,.8,30,$.STONE,y,.4,16)}let f=-12.5,m=6.5;o.cyl(2.3,2.5,.75,$.STONE,f,.37,m,8),o.cyl(.3,.42,1.7,$.CREAM2,f,.85,m,8),o.cyl(1,.3,.3,$.CREAM2,f,1.8,m,10),l.dome(.35,$.GOLD,f,1.95,m,1,8);for(let y=0;y<8;y++){let M=y/8*Math.PI*2;o.box(.1,.18,.3,$.GOLD,f+Math.cos(M)*2.35,.62,m+Math.sin(M)*2.35,-M+Math.PI/2),o.cyl(.22,.25,.36,$.WOOD,f+Math.cos(M)*3.1,.18,m+Math.sin(M)*3.1,8)}let x=new Ft(new tn(2.1,24).rotateX(-Math.PI/2),new Kt({color:4571104,roughness:.12,metalness:.1,transparent:!0,opacity:.85}));x.position.set(f,.66,m),r.add(x),r.add(o.mesh(te.flat),l.mesh(te.smooth));let p=c.mesh(Ti(1),!1);s.night(p.material,.35,2.6),r.add(p),s.scene.add(r),s.colliders.push({...a(0,-10),hw:13.4,hd:8.4,rot:n},{...a(0,-1.5),hw:3.7,hd:.9,rot:n},{...a(0,-18.6),r:2}),s.colliders.push({...a(-15.6,-3),r:1.8},{...a(15.6,-3),r:1.8},{...a(f,m),r:2.75});for(let y of[-18.4,18.4])s.colliders.push({...a(y,16),hw:.3,hd:15,rot:n});let g=a(f,m);s.updaters.push((y,M)=>{if(s.near(g.x,g.z,70)&&Math.random()<.5){let v=Math.random()*6.28;s.particles.emit(g.x,i+2,g.z,Math.cos(v)*1.1,2.2+Math.random(),Math.sin(v)*1.1,10479359,.9,.16,7)}}),s.P.salah={court:a(0,17),fountain:a(f+4.2,m+1.5),fountainC:g,yaw:n,qibla:n+Math.PI,W:a},Fe.salah=a(0,27)}function kv(s,t){let e=new Ut;for(let[i,n]of[[-1.5,-.9],[1.5,-.9],[-1.5,1.1],[1.5,1.1]])e.cyl(.07,.07,2.7,$.WOOD,i,1.35,n,6);e.box(3.2,.9,1,10119740,0,.45,.3),e.box(3.35,.08,1.15,12159573,0,.94,.3);for(let i=0;i<6;i++)e.add(new de(.57,.06,2.5),i%2?16446432:s,-1.4+i*.56,2.72,.15,.16,0,0),e.box(.57,.32,.05,i%2?s:16446432,-1.4+i*.56,2.36,1.38);for(let i=0;i<3;i++){let n=-1+i;e.cyl(.36,.28,.25,13214315,n,1.1,.3,8);for(let r=0;r<6;r++)e.sphere(.12,t[i],n+Math.cos(r*1.05)*.18,1.27+r%2*.08,.3+Math.sin(r*1.05)*.18,1,1,1,6,5)}return e.sphere(.42,14272416,-2,.33,.9,1,.85,1,8,6),e.sphere(.36,13482124,2,.3,.7,1,.85,1,8,6),e.geometry()}function Hv(s,t,e,i,n){let r=new Ut;r.box(s,t,e,i,0,t/2,0),r.box(s+.35,.35,e+.35,$.STONE2,0,t+.17,0);for(let[a,o]of[[1,1],[1,-1],[-1,1],[-1,-1]])r.box(.55,.55,.55,i,a*(s/2-.2),t+.6,o*(e/2-.2));return r.arch(1.2,2.1,$.WOOD,0,0,e/2+.04),r.add(new de(1.9,.1,1),10177850,0,3,e/2+.45,.25,0,0),n&&r.dome(Math.min(s,e)*.3,16183264,0,t+.3,0,.9,12),r.geometry()}function Vp(s){let{x:t,z:e,h:i}=it.zakat,n=new Gt;n.position.set(t,i,e);let r=new Ut,a=new Ut,o=new Ut,l=[13194557,3116981,4168266,14259502,9064368,13193082],c=[[16751164,14240314,8046415],[7028509,15913308,15262416],[14240314,15913308,8046415],[16757066,9064234,13227610],[15262416,11887901,16751164],[8046415,14240314,15913308]];for(let y=0;y<6;y++){let M=(30+y*60)*Math.PI/180,v=Math.sin(M)*15.5,T=-Math.cos(M)*15.5,S=Math.atan2(-v,-T);r.merge(kv(l[y],c[y]),v,0,T,S),s.colliders.push({x:t+v,z:e+T,hw:1.8,hd:1.3,rot:S});let[_,b]=ri(1.6,1.4,S);o.sphere(.2,$.WARM,v+_,2.25,T+b,1,1.3,1,6,5);let[P,A]=ri(-1.6,1.4,S);o.sphere(.2,16751210,v+P,2.25,T+A,1,1.3,1,6,5)}r.cyl(1.35,1.45,.9,$.STONE2,0,.45,0,10),r.cyl(1.05,1.05,.05,3838136,0,.8,0,10),r.cyl(.09,.09,2.6,$.WOOD,-1.2,1.3,0,6),r.cyl(.09,.09,2.6,$.WOOD,1.2,1.3,0,6),r.add(new fe(.07,.07,2.6,6),$.WOOD,0,2.5,0,0,0,Math.PI/2),r.add(new hi(1.9,.9,4),10177850,0,3.05,0,0,Math.PI/4,0),s.colliders.push({x:t,z:e,r:1.7});let h=0,u=-27;r.box(9,5,7,$.CREAM,h,2.5,u),r.box(9.5,.4,7.5,$.STONE2,h,5.2,u),a.dome(2.4,3116981,h,5.4,u,.9,16),Hn(r,h,7.4,u,.6),r.arch(2,2.6,2760728,h,0,u+3.53),r.arch(2.4,2.8,$.GOLD,h,0,u+3.5,0,.06),o.arch(1.1,1.5,$.WARM,h-3,1.8,u+3.53),o.arch(1.1,1.5,$.WARM,h+3,1.8,u+3.53),vi(n,"بيت الزكاة",h,6.1,u+4.2,{scale:1.15}),s.colliders.push({x:t+h,z:e+u,hw:4.7,hd:3.7,rot:0});let d=0,f=-20.6;r.box(3,.85,1.1,$.WOOD,d,.42,f),r.box(3.2,.08,1.25,12159573,d,.88,f);for(let y=0;y<4;y++)r.sphere(.3,14272416,d-1.05+y*.7,1.16,f,1,1.05,1,8,6),r.torus(.12,.04,$.GOLD,d-1.05+y*.7,1.43,f,Math.PI/2,8);s.colliders.push({x:t+d,z:e+f,hw:1.6,hd:.65,rot:0});let m=[15259056,14468250,15786692,13940874,15126438,15718840,14271136],x=[58,100,142,182,222,262,300],p=[];x.forEach((y,M)=>{let v=y*Math.PI/180,T=33+M%2*2.5,S=Math.sin(v)*T,_=-Math.cos(v)*T,b=Math.atan2(-S,-_),P=6.5+M%3,A=4.2+M%2*1.2,C=5.5+(M+1)%2;r.merge(Hv(P,A,C,m[M],M%3===0),S,0,_,b);for(let R of[-P/4-.4,P/4+.4]){let[U,O]=ri(R,C/2+.05,b);o.add(new de(.95,1.15,.1),$.WARM,S+U,2.5,_+O,0,b,0)}s.colliders.push({x:t+S,z:e+_,hw:P/2+.2,hd:C/2+.2,rot:b});let[N,D]=ri(M%2?2.2:-2.2,C/2+2.4,b);p.push({x:t+S+N,z:e+_+D,yaw:b})});for(let y=0;y<5;y++){let M=y*1.26+.4;r.box(2.2,.04,1.4,[9182252,1858170,2976335,11035678,7023994][y],Math.cos(M)*8.5,.03,Math.sin(M)*8.5,M)}n.add(r.mesh(te.flat),a.mesh(te.smooth));let g=o.mesh(Ti(1),!1);s.night(g.material,.35,2.6),n.add(g),s.scene.add(n),s.P.zakat={center:{x:t,z:e},house:{x:t+h,z:e+u+6.5},table:{x:t+d,z:e+f+1.6},tableC:{x:t+d,z:e+f},npcSpots:p},Fe.zakat={x:t,z:e+8}}function Wp(s){let{x:t,z:e,h:i}=it.sawm,n=new Gt;n.position.set(0,i,0);let r=new Ut,a=new Ut,o=new Ut,l=Fe.sawm,c={x:-50,z:166};for(let[x,p,g]of[[-88,142,$.RED],[-70,127,3108789],[-45,143,4168266]]){r.cyl(3.6,3.6,1.7,g,x,.85,p,10);for(let T=0;T<10;T+=2){let S=T/10*Math.PI*2+.31;r.box(1.2,1.7,.08,15918796,x+Math.cos(S)*3.47,.85,p+Math.sin(S)*3.47,-S+Math.PI/2)}r.cone(4.1,3.2,15918796,x,3.3,p,10),r.sphere(.22,$.GOLD,x,5,p);let y=Math.atan2(l.x-x,l.z-p),[M,v]=ri(0,3.5,y);r.add(new de(1.5,1.6,.25),$.DARK,x+M,.8,p+v,0,y,0),s.colliders.push({x,z:p,r:3.9})}let h=[16757575,8380576,8374527,16748472,16769146,13213951];for(let x=0;x<10;x++){let p=x/10*Math.PI*2+.2,g=l.x+Math.cos(p)*18.5,y=l.z+Math.sin(p)*18.5;r.cyl(.07,.1,3.8,$.WOOD,g,1.9,y,6),r.add(new de(.9,.06,.06),$.WOOD,g,3.75,y,0,-p,0);let[M,v]=ri(.4,0,-p);r.cone(.17,.2,$.GOLD,g+M,3.52,y+v,6),a.cyl(.14,.1,.3,h[x%h.length],g+M,3.28,y+v,6),s.colliders.push({x:g,z:y,r:.3})}let u=new Ft(new wi(9,6.5).rotateX(-Math.PI/2),new Kt({map:Sp(),roughness:.95}));u.position.set(c.x,.06,c.z),u.receiveShadow=!0,n.add(u),r.box(2.6,.38,1.3,$.WOOD,c.x,.25,c.z),r.box(2.8,.06,1.45,12159573,c.x,.46,c.z),r.cyl(.36,.22,.16,15262416,c.x-.6,.57,c.z,10);for(let x=0;x<7;x++)r.sphere(.075,5911576,c.x-.6+Math.cos(x)*.16,.66+x%2*.05,c.z+Math.sin(x)*.16,1,.8,1.4,6,5);r.cyl(.11,.16,.42,9423080,c.x+.4,.7,c.z+.1,8),r.cyl(.05,.08,.14,9423080,c.x+.4,.97,c.z+.1,8);for(let[x,p]of[[.85,-.3],[.9,.35],[.1,-.4]])r.cyl(.07,.05,.13,15262416,c.x+x,.55,c.z+p,8);for(let[x,p,g]of[[-2.6,-1.6,13194557],[2.6,-1.6,3108789],[-2.6,1.6,4168266],[2.6,1.6,14259502],[0,2.3,9064368],[0,-2.3,13193082]])r.sphere(.5,g,c.x+x,.2,c.z+p,1,.4,1,10,6);s.colliders.push({x:c.x,z:c.z,hw:1.5,hd:.8,rot:0}),r.cyl(.1,.16,7,$.WOOD,c.x+7,3.5,c.z+3,6),o.torus(.9,.17,16769146,c.x+7,8,c.z+3,0,18,Math.PI*1.35,.4,Math.PI*.85),o.sphere(.2,16769146,c.x+7.25,8.1,c.z+3.1,1,1,1,6,5),s.colliders.push({x:c.x+7,z:c.z+3,r:.35});let d={x:c.x-7,z:c.z-1};for(let x=0;x<8;x++){let p=x/8*6.283;r.sphere(.24,9077368,d.x+Math.cos(p)*.75,.1,d.z+Math.sin(p)*.75,1,.7,1,6,5)}for(let x=0;x<3;x++)r.add(new fe(.09,.09,1.1,6),5913118,d.x,.25,d.z,Math.PI/2.4,x*2.1,0);s.colliders.push({x:d.x,z:d.z,r:.95});for(let x=0;x<46;x++){let p=x/46*6.283+Math.sin(x*3.3)*.2,g=9.6+Math.sin(x*7.1)*1.4,y=it.pond.x+Math.cos(p)*g,M=it.pond.z+Math.sin(p)*g,v=.9+x*37%10/12;r.cyl(.02,.04,v,6265404,y,s.heightAt(y,M)-i+v/2,M,4)}vi(n,"واحة رمضان",l.x+20,4.6,l.z-6,{scale:1.1}),r.cyl(.09,.12,3.6,$.WOOD,l.x+20,1.8,l.z-6,6),n.add(r.mesh(te.flat));let f=a.mesh(Ti(1),!1);s.night(f.material,.7,3),n.add(f);let m=o.mesh(Ti(1),!1);s.night(m.material,.8,2.6),n.add(m),s.scene.add(n),s.updaters.push(()=>{if(s.near(d.x,d.z,90))for(let x=0;x<2;x++)s.particles.emit(d.x+(Math.random()-.5)*.5,i+.3,d.z+(Math.random()-.5)*.5,(Math.random()-.5)*.5,1.6+Math.random()*1.6,(Math.random()-.5)*.5,Math.random()<.5?16747050:16760906,.7+Math.random()*.5,.42,-.6)}),s.P.sawm={arena:{x:l.x,z:l.z},majlis:{x:c.x,z:c.z+2.6},majlisC:c,fire:d}}var no=Tt.palette.stageColors;function Xp(s){let{x:t,z:e,h:i}=it.garden,n=new Gt;n.position.set(t,i,e);let r=new Ut,a=new Ut,o=new Ft(new tn(16.5,64).rotateX(-Math.PI/2),new Kt({map:zu("#f3ecd9","#3a7bd5","#e2b04a","#b8944a",[7,7]),roughness:.6}));o.position.y=.06,o.receiveShadow=!0,n.add(o),r.torus(16.7,.22,$.STONE2,0,.1,0,Math.PI/2,56);let l=["الإيمان بالله","الإيمان بالملائكة","الإيمان بالكتب","الإيمان بالرسل","الإيمان باليوم الآخر","الإيمان بالقدر"];Uc.forEach((d,f)=>{let m=Fe[d].angle,x=Math.sin(m)*27,p=Math.cos(m)*27,g=new Ut;g.box(1.2,5.6,1.2,$.CREAM,-2.7,2.8,0),g.box(1.2,5.6,1.2,$.CREAM,2.7,2.8,0),g.box(1.6,.5,1.6,$.STONE2,-2.7,.25,0),g.box(1.6,.5,1.6,$.STONE2,2.7,.25,0),g.box(1.5,.4,1.5,no[f],-2.7,5.8,0),g.box(1.5,.4,1.5,no[f],2.7,5.8,0),g.torus(2.7,.55,$.CREAM2,0,6,0,0,18,Math.PI),g.torus(2.7,.2,no[f],0,6,.5,0,18,Math.PI),g.torus(2.7,.2,no[f],0,6,-.5,0,18,Math.PI),r.merge(g.geometry(),x,0,p,m),a.sphere(.4,no[f],x,9.4,p,1,1,1,8,6),vi(n,`${rt(f+1)} · ${l[f]}`,x,11,p,{scale:1.15});for(let M of[-2.7,2.7]){let[v,T]=ri(M,0,m);s.colliders.push({x:t+x+v,z:e+p+T,r:.9})}let y=m+Math.PI/6;r.add(new de(3,.16,.8),$.WOOD,Math.sin(y)*23,.55,Math.cos(y)*23,0,y,0),r.add(new de(3,.5,.14),$.WOOD,Math.sin(y)*23.4,.9,Math.cos(y)*23.4,0,y,0);for(let M of[-1.2,1.2]){let[v,T]=ri(M,0,y);r.box(.14,.55,.7,$.DARK,Math.sin(y)*23+v,.27,Math.cos(y)*23+T,y)}s.colliders.push({x:t+Math.sin(y)*23,z:e+Math.cos(y)*23,hw:1.6,hd:.5,rot:y})});for(let d=0;d<12;d++){let f=d/12*Math.PI*2+.26,m=Math.sin(f)*31,x=Math.cos(f)*31;r.cyl(.09,.14,3.6,$.DARK,m,1.8,x,6),r.cone(.34,.32,$.DARK,m,4.2,x,6),a.sphere(.27,$.WARM,m,3.82,x,1,1.15,1,8,6),s.colliders.push({x:t+m,z:e+x,r:.3})}let c=Math.atan2(it.plaza.x-t,it.plaza.z-e),h=new Ut;for(let d=0;d<72;d++){let f=d/72*Math.PI*2,x=Math.abs((f-c+Math.PI*3)%(Math.PI*2)-Math.PI)<.2;for(let p of Uc)Math.abs((f-Fe[p].angle+Math.PI*3)%(Math.PI*2)-Math.PI)<.14&&(x=!0);x||(h.add(new de(3.3,1.15,1),d%2?4165443:4890444,Math.sin(f)*36.5,.55,Math.cos(f)*36.5,0,f,0),s.colliders.push({x:t+Math.sin(f)*36.5,z:e+Math.cos(f)*36.5,r:1.35}))}n.add(h.mesh(te.flat)),vi(n,"حديقة الإيمان",Math.sin(c)*40,4.4,Math.cos(c)*40,{scale:1.2}),r.cyl(.1,.13,3.4,$.WOOD,Math.sin(c)*40,1.7,Math.cos(c)*40,6),n.add(r.mesh(te.flat));let u=a.mesh(Ti(1),!1);s.night(u.material,.75,2.8),n.add(u),s.scene.add(n),s.P.garden={center:{x:t,z:e}}}function qp(s){let t=new Gt,e=new Ut,i=[["قمة التوحيد",it.shahada],["قرية المسجد",it.salah],["سوق الخير",it.zakat],["واحة رمضان",it.sawm],["وادي المناسك",it.miqat],["حديقة الإيمان",it.garden]];for(let[n,r]of i){let a=Math.atan2(r.x-it.plaza.x,r.z-it.plaza.z),o=it.plaza.x+Math.sin(a+.09)*37,l=it.plaza.z+Math.cos(a+.09)*37,c=s.heightAt(o,l);e.cyl(.09,.13,3.2,$.WOOD,o,c+1.6,l,6),vi(t,n,o,c+3.9,l,{scale:1}),s.colliders.push({x:o,z:l,r:.3})}t.add(e.mesh(te.flat)),s.scene.add(t)}function $p(s){let t=it.hajj.h,e=new Gt;e.position.y=t;let i=new Ut,n=new Ut,r=new Ut,a=new Ut,o=new Ut,l=it.kaaba,c=Math.PI/4,h=new Ft(new tn(22.5,72).rotateX(-Math.PI/2),new Kt({map:Bu([11,11]),roughness:.4}));h.position.set(l.x,.05,l.z),h.receiveShadow=!0,e.add(h),i.box(10,.5,10,14209732,l.x,.25,l.z,c);let u=new Kt({map:ku(!1),roughness:.85}),d=new Kt({map:ku(!0),roughness:.85}),f=new Kt({color:1710620,roughness:.9}),m=new Ft(new de(9,11,9),[d,u,f,f,u,u]);m.position.set(l.x,6,l.z),m.rotation.y=c,m.castShadow=m.receiveShadow=!0,e.add(m),s.colliders.push({x:l.x,z:l.z,hw:5.1,hd:5.1,rot:c});{let[D,R]=ri(0,-5,c);i.add(new de(.36,.22,1.3),$.GOLD,l.x+D,11.4,l.z+R,0,c,0)}n.sphere(.48,14342880,l.x+6.4,1.6,l.z,.5,1.3,1,12,10),n.sphere(.22,1052690,l.x+6.56,1.6,l.z,.5,1.2,1,10,8);for(let D=0;D<15;D++){let R=Math.PI*D/14,[U,O]=ri(4.5*Math.cos(R),-4.5-4.5*Math.sin(R),c);n.cyl(.62,.66,1.3,15987178,l.x+U,.65,l.z+O,10),s.colliders.push({x:l.x+U,z:l.z+O,r:.75}),(D===0||D===14)&&r.sphere(.2,$.WARM,l.x+U,1.55,l.z+O,1,1,1,8,6)}{let[D,R]=ri(10.4,1.4,c),U=l.x+D,O=l.z+R;i.cyl(.62,.7,.5,$.GOLD,U,.25,O,8),r.cyl(.46,.46,1.25,16769696,U,1.1,O,8);for(let B=0;B<8;B++){let V=B/8*6.283;i.box(.05,1.3,.05,$.GOLD,U+Math.cos(V)*.5,1.1,O+Math.sin(V)*.5)}n.dome(.6,$.GOLD,U,1.72,O,1.1,10),Hn(i,U,2.3,O,.3),s.colliders.push({x:U,z:O,r:.75})}i.box(15.5,.04,.5,2976335,l.x+6.5+7.75,.085,l.z);for(let D=0;D<36;D++){let R=D*10%90;if(R<12||R>78)continue;let U=D*10*Math.PI/180,O=l.x+Math.sin(U)*26.2,B=l.z-Math.cos(U)*26.2;n.cyl(.45,.52,5.3,$.WHITE,O,2.65,B,10),i.box(1.3,.36,1.3,$.STONE,O,5.45,B,-U),i.box(1.2,.3,1.2,$.STONE,O,.15,B,-U),r.sphere(.24,$.WARM,l.x+Math.sin(U)*25.3,4.7,l.z-Math.cos(U)*25.3,1,1.2,1,8,6),s.colliders.push({x:O,z:B,r:.62})}o.add(new Sa([[24.4,5.62],[27.9,5.62],[27.9,6.25],[24.4,6.25],[24.4,5.62]].map(D=>new at(D[0],D[1])),72),$.WHITE,l.x,0,l.z);for(let D of[45,135,225,315]){let R=D*Math.PI/180,U=l.x+Math.sin(R)*32,O=l.z-Math.cos(R)*32;Bc(i,r,U,0,O,30,1.15,$.GOLD),s.colliders.push({x:U,z:O,r:2})}let x=it.safa,p=it.marwa,g=new Ft(new wi(9.5,p.z-x.z<0?x.z-p.z:p.z-x.z).rotateX(-Math.PI/2),new Kt({map:Bu([2,14]),roughness:.4}));g.position.set(x.x,.05,(x.z+p.z)/2),g.receiveShadow=!0,e.add(g);let y=(D,R)=>{let U=as(Math.floor(D*7+R*13));for(let O=0;O<9;O++){let B=U()*6.283,V=O===0?0:1.2+U()*2.6,G=O===0?3.8:1.4+U()*1.6;i.add(new be(1,1),O%2?10128508:8746855,D+Math.cos(B)*V,G*.32,R+Math.sin(B)*V,U()*3,U()*3,0,G,G*.62,G)}s.colliders.push({x:D,z:R,r:4.5})};y(x.x,x.z+5.5),y(p.x,p.z-5.5),vi(e,"الصفا",x.x,6.6,x.z+5.5,{scale:1.5}),vi(e,"المروة",p.x,6.6,p.z-5.5,{scale:1.5});for(let D of[-30,-50])for(let R of[-5.1,5.1])i.cyl(.11,.13,3.3,$.WHITE,x.x+R,1.65,D,8),a.box(.3,1.5,.3,3530874,x.x+R,2.6,D),s.colliders.push({x:x.x+R,z:D,r:.3});let M=it.miqat;for(let D of[-5.6,5.6])i.box(2.3,9,2.3,$.CREAM2,M.x,4.5,M.z+D),i.box(2.7,.6,2.7,$.STONE,M.x,.3,M.z+D),Hn(i,M.x,11.1,M.z+D,.8),r.sphere(.3,$.WARM,M.x,5.2,M.z+D*.76,1,1.3,1,8,6),s.colliders.push({x:M.x,z:M.z+D,r:1.65});i.box(2.7,1.9,13.6,$.CREAM,M.x,9.95,M.z),i.box(3,.3,14,$.GOLD,M.x,11.05,M.z),i.torus(4.45,.42,$.GOLD,M.x,4.55,M.z,0,18,Math.PI,Math.PI/2),vi(e,"الميقات",M.x,13.4,M.z,{scale:1.7});let v=new Ut;v.box(4.2,2,4.2,16250350,0,1,0),v.add(new hi(3.25,1.7,4),16645368,0,2.85,0,0,Math.PI/4,0),v.box(1,1.5,.08,9080728,0,.75,2.12),v.sphere(.14,$.GOLD,0,3.75,0,1,1,1,6,5);let T=[];for(let D=0;D<6;D++)for(let R=0;R<4;R++){let U=it.mina.x+(D-2.5)*7.6,O=it.mina.z+(R-1.5)*7.6;T.push({x:U,y:0,z:O,ry:0}),s.colliders.push({x:U,z:O,hw:2.2,hd:2.2,rot:0})}e.add(kn(v.geometry(),te.flat,T)),vi(e,"مِنى",it.mina.x,7.2,it.mina.z,{scale:1.6});let S=[{x:it.jamarat.x,z:it.jamarat.z,n:"جمرة العقبة (الكبرى)"},{x:it.jamarat.x+12,z:it.jamarat.z+3,n:"الجمرة الوسطى"},{x:it.jamarat.x+24,z:it.jamarat.z+6,n:"الجمرة الصغرى"}];for(let D of S)i.cyl(4.3,4.3,.12,12103840,D.x,.06,D.z,22),i.torus(4.3,.4,$.STONE,D.x,.36,D.z,Math.PI/2,22),i.box(1.4,6.4,5.4,9405816,D.x,3.2,D.z),i.box(1.8,.4,5.8,8024164,D.x,6.6,D.z),vi(e,D.n,D.x,8.5,D.z,{scale:1.1}),s.colliders.push({x:D.x,z:D.z,r:4.75});let _=it.rahmah,b=_.h-t;i.box(1.3,5,1.3,$.WHITE,_.x,b+2.5,_.z),i.box(1.7,.4,1.7,$.STONE,_.x,b+.2,_.z),s.colliders.push({x:_.x,z:_.z,r:1});{let D=as(77);for(let R=0;R<26;R++){let U=D()*6.283,O=5+D()*13,B=_.x+Math.cos(U)*O,V=_.z+Math.sin(U)*O,G=.6+D()*1.3;i.add(new be(1,0),R%2?10128508:8746855,B,s.heightAt(B,V)-t+G*.2,V,D()*3,D()*3,0,G,G*.6,G)}}vi(e,"جبل الرحمة",_.x,b+7.4,_.z,{scale:1.3});let P={x:it.arafat.x+12,z:it.arafat.z+12};i.cyl(.12,.14,4.4,7829367,P.x-2,2.2,P.z,6),i.cyl(.12,.14,4.4,7829367,P.x+2,2.2,P.z,6),i.box(5.4,2,.2,15912762,P.x,4.6,P.z),vi(e,"عرفة",P.x,4.6,P.z+.3,{scale:1.5,plain:!0,color:"#1d1d1d",shadow:"rgba(255,255,255,.2)",size:60}),s.colliders.push({x:P.x-2,z:P.z,r:.3},{x:P.x+2,z:P.z,r:.3});let A=it.muzdalifah;i.cyl(.1,.13,3.6,$.WOOD,A.x+9,1.8,A.z-9,6),vi(e,"مزدلفة",A.x+9,4.6,A.z-9,{scale:1.4}),s.colliders.push({x:A.x+9,z:A.z-9,r:.3});{let D=as(4242),R=[],U=[l,x,p,M,it.mina,it.jamarat,it.arafat,A,_];for(let O=0;O<4e3&&R.length<150;O++){let B=D()*6.283,V=Math.sqrt(D())*100,G=it.hajj.x+Math.cos(B)*V,J=it.hajj.z+Math.sin(B)*V;if(U.some(Z=>Math.hypot(Z.x-G,Z.z-J)<30)||Bn(G,J)<6||Sc(G,J,x.x,x.z,p.x,p.z)<9)continue;let k=s.heightAt(G,J);if(k<1)continue;let nt=.3+D()*D()*2.2,Et=.55+D()*.2;R.push({x:G,y:k-t+nt*.15,z:J,rx:D()*3,ry:D()*6,sx:nt,sy:nt*.6,sz:nt*(.8+D()*.5),color:new st(Et,Et*.9,Et*.78).getHex()}),nt>1.3&&s.colliders.push({x:G,z:J,r:nt*.8})}for(let O=0;O<120;O++){let B=D()*6.283,V=Math.sqrt(D())*15,G=.06+D()*.1;R.push({x:A.x+Math.cos(B)*V,y:G*.3,z:A.z+Math.sin(B)*V,rx:D()*3,ry:D()*6,sx:G,sy:G*.7,sz:G,color:10129544})}e.add(kn(new be(1,0),new Kt({color:16777215,roughness:.95,flatShading:!0}),R))}e.add(i.mesh(te.flat),n.mesh(te.smooth),o.mesh(te.double));let C=r.mesh(Ti(1),!1);s.night(C.material,.4,2.8),e.add(C);let N=a.mesh(Ti(1),!1);s.night(N.material,1.3,2.8),e.add(N),s.scene.add(e),s.P.hajj={kaaba:l,tawafStart:{x:l.x+13,z:l.z},miqat:{x:M.x-5,z:M.z},safa:{x:x.x,z:x.z-1.5},marwa:{x:p.x,z:p.z+1.5},mina:{x:it.mina.x,z:it.mina.z},arafat:{x:it.arafat.x,z:it.arafat.z},muzdalifah:{x:A.x,z:A.z},jamarat:S[0],throwSpot:{x:S[0].x-11,z:S[0].z}},Fe.hajj={x:M.x+9,z:M.z}}var kc=class{constructor(t,e,i,n,r=()=>{}){this.scene=t,this.sky=e,this.particles=i,this.colliders=[],this.platforms=[],this.nightMats=[],this.updaters=[],this.P={},this.focus=new L,this.heightAt=si,Rp(),r(.2),this.terrain=Pp(),t.add(this.terrain),r(.4),this.water=Ip(e.U),t.add(this.water);let a={monument:()=>{this.monument=kp(this)},peak:()=>{this.peak=Hp(this)},mosque:()=>Gp(this),market:()=>Vp(this),oasis:()=>Wp(this),garden:()=>Xp(this),hajj:()=>$p(this),signs:()=>qp(this)};for(let o of Tt.features.landmarks)a[o]&&a[o]();r(.65),this.vegetation=Op(this,n.veg),t.add(this.vegetation),r(.85);for(let o of this.colliders)o.br=o.hw!==void 0?Math.hypot(o.hw,o.hd):o.r;this.mapCanvas=Lp(320),r(.95)}night(t,e,i){this.nightMats.push({mat:t,day:e,night:i})}near(t,e,i){return Math.abs(this.focus.x-t)<i&&Math.abs(this.focus.z-e)<i}groundAt(t,e){let i=si(t,e);for(let n of this.platforms)n.y>i&&Math.hypot(t-n.x,e-n.z)<n.r&&(i=n.y);return i}resolve(t,e,i,n=null){for(let r=0;r<2;r++){let a=n?[this.colliders,n]:[this.colliders];for(let o of a)for(let l of o){let c=t-l.x,h=e-l.z,u=(l.br??l.r??3)+i;if(!(c>u||c<-u||h>u||h<-u))if(l.hw===void 0){let d=Math.hypot(c,h),f=l.r+i;d<f&&d>1e-4&&(t=l.x+c/d*f,e=l.z+h/d*f)}else{let d=Math.cos(l.rot||0),f=Math.sin(l.rot||0),m=c*d-h*f,x=c*f+h*d,p=re(m,-l.hw,l.hw),g=re(x,-l.hd,l.hd),y=m-p,M=x-g,v=Math.hypot(y,M);if(v<i){if(v>1e-4)m=p+y/v*i,x=g+M/v*i;else{let T=l.hw-Math.abs(m),S=l.hd-Math.abs(x);T<S?m=Math.sign(m||1)*(l.hw+i):x=Math.sign(x||1)*(l.hd+i)}t=l.x+m*d+x*f,e=l.z-m*f+x*d}}}}return[t,e]}update(t,e){let i=this.sky.night;for(let n of this.nightMats)n.mat.color.setScalar(ye(n.day,n.night,i));for(let n of this.updaters)n(t,e);this.monument&&this.monument.update(t,e),this.peak&&this.peak.update(t,e)}};var Hc={fwd:["KeyW","ArrowUp"],back:["KeyS","ArrowDown"],left:["KeyA","ArrowLeft"],right:["KeyD","ArrowRight"]},Yp={jump:["Space"],interact:["KeyE","Enter","NumpadEnter"],map:["KeyM"],pause:["Escape","KeyP"],journal:["KeyJ"],fly:["KeyF"],descend:["KeyC"]},Gc=class{constructor(t){this.canvas=t,this.keys=new Set,this.pressed=new Set,this.virtual=new Set,this.held=new Set,this.padHeld=new Set,this.moveX=0,this.moveY=0,this.lookX=0,this.lookY=0,this.zoom=0,this.sprint=!1,this.sprintToggle=!1,this.lastLook=-10,this.time=0,this.isTouch=!1,this.joy={id:null,ox:0,oy:0,x:0,y:0},this.look={id:null,lx:0,ly:0},this.mouseDown=!1,this.onTouchMode=null,this.onJoy=null,window.addEventListener("keydown",i=>{let n=i.target&&i.target.tagName;n==="INPUT"||n==="TEXTAREA"||(this.keys.has(i.code)||this.pressed.add(i.code),this.keys.add(i.code),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(i.code)&&i.preventDefault())}),window.addEventListener("keyup",i=>this.keys.delete(i.code)),window.addEventListener("blur",()=>{this.keys.clear(),this.pressed.clear(),this.virtual.clear(),this.held.clear(),this.joy.id!==null&&this.onJoy?.(!1),this.joy.id=null,this.joy.x=0,this.joy.y=0,this.look.id=null,this.mouseDown=!1}),t.addEventListener("contextmenu",i=>i.preventDefault()),t.addEventListener("pointerdown",i=>{i.pointerType==="touch"?(this.isTouch||(this.isTouch=!0,this.onTouchMode&&this.onTouchMode()),i.clientX<window.innerWidth*.42&&this.joy.id===null?(this.joy.id=i.pointerId,this.joy.ox=i.clientX,this.joy.oy=i.clientY,this.joy.x=0,this.joy.y=0,this.onJoy&&this.onJoy(!0,i.clientX,i.clientY,0,0)):this.look.id===null&&(this.look.id=i.pointerId,this.look.lx=i.clientX,this.look.ly=i.clientY)):(this.mouseDown=!0,this.look.lx=i.clientX,this.look.ly=i.clientY);try{t.setPointerCapture(i.pointerId)}catch{}}),t.addEventListener("pointermove",i=>{if(i.pointerType==="touch")if(i.pointerId===this.joy.id){let n=re((i.clientX-this.joy.ox)/55,-1,1),r=re((this.joy.oy-i.clientY)/55,-1,1);this.joy.x=n,this.joy.y=r,this.onJoy&&this.onJoy(!0,this.joy.ox,this.joy.oy,n,r)}else i.pointerId===this.look.id&&(this.lookX+=(i.clientX-this.look.lx)*.006,this.lookY+=(i.clientY-this.look.ly)*.0045,this.look.lx=i.clientX,this.look.ly=i.clientY,this.lastLook=this.time);else this.mouseDown&&(this.lookX+=(i.clientX-this.look.lx)*.0048,this.lookY+=(i.clientY-this.look.ly)*.0036,this.look.lx=i.clientX,this.look.ly=i.clientY,this.lastLook=this.time)});let e=i=>{i.pointerId===this.joy.id&&(this.joy.id=null,this.joy.x=this.joy.y=0,this.onJoy&&this.onJoy(!1)),i.pointerId===this.look.id&&(this.look.id=null),i.pointerType!=="touch"&&(this.mouseDown=!1)};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),t.addEventListener("wheel",i=>{this.zoom+=Math.sign(i.deltaY),i.preventDefault()},{passive:!1})}press(t){this.virtual.add(t)}isHeld(t){return this.held.has(t)||this.padHeld.has(t)||Yp[t]?.some(e=>this.keys.has(e))}take(t){if(this.virtual.has(t))return!0;for(let e of Yp[t]||[])if(this.pressed.has(e))return!0;return!1}frame(t){this.time+=t;let e=this.keys,i=l=>l.some(c=>e.has(c)),n=(i(Hc.right)?1:0)-(i(Hc.left)?1:0),r=(i(Hc.fwd)?1:0)-(i(Hc.back)?1:0);n+=this.joy.x,r+=this.joy.y,this.sprint=e.has("ShiftLeft")||e.has("ShiftRight")||this.sprintToggle||Math.hypot(this.joy.x,this.joy.y)>.93;let a=navigator.getGamepads?navigator.getGamepads():[];this.padHeld.clear();for(let l of a){if(!l)continue;let c=f=>Math.abs(f)<.18?0:f;n+=c(l.axes[0]||0),r-=c(l.axes[1]||0);let h=c(l.axes[2]||0),u=c(l.axes[3]||0);(h||u)&&(this.lookX+=h*t*2.4,this.lookY+=u*t*1.6,this.lastLook=this.time);let d=f=>l.buttons[f]&&l.buttons[f].pressed;this._pad=this._pad||{};for(let[f,m]of[[0,"jump"],[2,"interact"],[1,"interact"],[9,"pause"],[3,"map"],[10,"fly"]])d(f)&&!this._pad[f]&&this.virtual.add(m),this._pad[f]=d(f);d(0)&&this.padHeld.add("jump"),d(4)&&this.padHeld.add("descend"),(d(7)||d(5))&&(this.sprint=!0);break}let o=Math.hypot(n,r);o>1&&(n/=o,r/=o),this.moveX=n,this.moveY=r}endFrame(){this.pressed.clear(),this.virtual.clear(),this.lookX=0,this.lookY=0,this.zoom=0}};var Vc=class{constructor(){this.ctx=null,this.enabled=!0,this.volume=.7,this._bird=2,this._cricket=0;let t=e=>(...i)=>{this.ctx&&this.enabled&&e(...i)};this.sfx={ui:t(()=>this.tone(540,.05,"triangle",.1)),collect:t(()=>{this.tone(820,.1,"sine",.16,1250),this.noise(.12,{freq:6500,q:2,vol:.05})}),correct:t(()=>{this.tone(620,.1,"sine",.16),this.tone(930,.18,"sine",.16,null,.09),this.noise(.25,{freq:7e3,q:1.5,vol:.04,delay:.08})}),wrong:t(()=>this.tone(210,.24,"triangle",.16,150)),step:t(e=>this.noise(.055,{freq:e?1400:380+Math.random()*240,q:.8,vol:e?.07:.05,type:e?"bandpass":"lowpass"})),jump:t(()=>this.tone(300,.14,"sine",.09,520)),land:t(()=>this.noise(.09,{freq:180,q:.7,vol:.14,type:"lowpass"})),whoosh:t(()=>this.noise(.6,{freq:500,q:1.2,vol:.09,sweep:2600})),throw:t(()=>this.noise(.22,{freq:900,q:1.4,vol:.09,sweep:2400})),hit:t(()=>{this.noise(.1,{freq:300,q:1,vol:.2,type:"lowpass"}),this.tone(140,.12,"sine",.14,90)}),win:t(()=>{for(let e=0;e<7;e++)this.noise(.22,{freq:3e3+e*900,q:6,vol:.06,delay:e*.09});this.tone(520,.14,"sine",.12),this.tone(780,.14,"sine",.12,null,.14),this.tone(1040,.3,"sine",.12,null,.28)}),pop:t(()=>this.tone(700,.06,"sine",.1,420)),tick:t(()=>this.tone(1e3,.03,"square",.03))}}init(){if(this.ctx){this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.enabled?this.volume:0,this.master.connect(this.ctx.destination);let e=this.ctx.sampleRate*2;this.nbuf=this.ctx.createBuffer(1,e,this.ctx.sampleRate);let i=this.nbuf.getChannelData(0);for(let n=0;n<e;n++)i[n]=Math.random()*2-1;this.wind=this._loop(320,.5,"lowpass"),this.sea=this._loop(520,.6,"lowpass"),this.rainN=this._loop(3200,.7,"bandpass")}_loop(t,e,i){let n=this.ctx.createBufferSource();n.buffer=this.nbuf,n.loop=!0;let r=this.ctx.createBiquadFilter();r.type=i,r.frequency.value=t,r.Q.value=e;let a=this.ctx.createGain();return a.gain.value=0,n.connect(r).connect(a).connect(this.master),n.start(),{g:a,f:r}}setEnabled(t){this.enabled=t,this.master&&this.master.gain.setTargetAtTime(t?this.volume:0,this.ctx.currentTime,.05)}tone(t,e,i="sine",n=.15,r=null,a=0){let o=this.ctx,l=o.currentTime+a,c=o.createOscillator(),h=o.createGain();c.type=i,c.frequency.setValueAtTime(t,l),r&&c.frequency.exponentialRampToValueAtTime(r,l+e),h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(n,l+.012),h.gain.exponentialRampToValueAtTime(1e-4,l+e),c.connect(h).connect(this.master),c.start(l),c.stop(l+e+.03)}noise(t,{freq:e=1e3,q:i=1,vol:n=.1,type:r="bandpass",delay:a=0,sweep:o=null}={}){let l=this.ctx,c=l.currentTime+a,h=l.createBufferSource();h.buffer=this.nbuf,h.loop=!0;let u=l.createBiquadFilter();u.type=r,u.frequency.setValueAtTime(e,c),u.Q.value=i,o&&u.frequency.exponentialRampToValueAtTime(o,c+t);let d=l.createGain();d.gain.setValueAtTime(1e-4,c),d.gain.exponentialRampToValueAtTime(n,c+.01),d.gain.exponentialRampToValueAtTime(1e-4,c+t),h.connect(u).connect(d).connect(this.master),h.start(c,Math.random()),h.stop(c+t+.03)}update(t,e){if(!this.ctx||!this.enabled)return;let i=this.ctx.currentTime;if(this.wind.g.gain.setTargetAtTime(.02+.015*Math.sin(i*.3)+e.high*.03,i,.5),this.sea.g.gain.setTargetAtTime(e.coast*(.05+.03*Math.sin(i*.7)),i,.4),this.rainN.g.gain.setTargetAtTime(e.rain*.09,i,.4),e.rain<.3){if(e.night<.5){if(this._bird-=t,this._bird<=0){this._bird=2.5+Math.random()*6;let n=2400+Math.random()*1600,r=2+Math.floor(Math.random()*3);for(let a=0;a<r;a++)this.tone(n+Math.random()*300,.07,"sine",.025,n*(1.15+Math.random()*.3),a*.11)}}else if(this._cricket-=t,this._cricket<=0){this._cricket=.9+Math.random()*1.6;for(let n=0;n<4;n++)this.tone(4300,.03,"sine",.012,null,n*.055)}}}};var Pi=(s,t=.85)=>new Kt({color:s,roughness:t}),ai=(s,t)=>{let e=new Ft(s,t);return e.castShadow=!0,e};function Lr(s={}){let t=s.kind||"boy",e=t==="girl"||t==="woman",i=s.scale||(t==="man"||t==="woman"?1.28:1),n=Pi(s.skin??14921859,.7),r=Pi(s.cloth??(e?Tt.character.girlCloth:Tt.character.boyCloth),.9),a=Pi(s.cloth2??(e?Tt.character.girlHead:Tt.character.boyHead),.9),o=Pi(3811872,.8),l=Pi(16514040,.95),c=Pi(s.shoe??Tt.character.shoe,.8),h=new Gt,u=new Gt;h.add(u);let d=ai(new fe(.17,.285,.8,14),r);d.position.y=.6;let f=ai(new De(.2,14,8),r);f.scale.set(1.14,.55,.86),f.position.y=.99;let m=ai(new fe(.07,.075,.1,8),n);m.position.y=1.06,u.add(d,f,m);let x=new Gt;x.position.y=1.25,u.add(x);let p=ai(new De(.2,18,14),n);x.add(p);let g=null,y=null;if(e){let A=ai(new De(.236,18,14),a);A.position.set(0,.012,-.04),A.scale.set(1,1.05,1.02),p.position.z=.04,p.scale.setScalar(.92);let C=ai(new fe(.15,.3,.42,14),a);C.position.y=1,u.add(C),x.add(A)}else{y=ai(new De(.207,16,10,0,Math.PI*2,0,Math.PI*.52),o),y.position.set(0,.008,-.014),g=new Gt;let A=ai(new fe(.16,.192,.11,16),a);A.position.y=.15;let C=ai(new fe(.195,.195,.028,16),Pi(s.trim??Tt.character.trim,.5));if(C.position.y=.105,g.add(A,C),x.add(y,g),t==="man"){let N=ai(new De(.13,10,8,0,Math.PI*2,Math.PI*.5,Math.PI*.5),o);N.position.set(0,-.06,.06),N.scale.set(1.1,.9,.9),x.add(N)}}let M=[],v=[];for(let A of[-1,1]){let C=new Gt;C.position.set(A*.238,.97,0),C.rotation.z=A*.12;let N=ai(new Ms(.056,.3,4,8),r);N.position.y=-.2;let D=ai(new De(.062,8,6),n);D.position.y=-.43,C.add(N,D),u.add(C),M.push(C),C.userData={side:A,arm:N};let R=new Gt;R.position.set(A*.095,.33,0);let U=ai(new Ms(.062,.15,4,8),e?r:l);U.position.y=-.13;let O=ai(new de(.115,.075,.22),c);O.position.set(0,-.29,.045),R.add(U,O),u.add(R),v.push(R)}let T=[];if(s.embroidered){let A=e?6633084:1206636,C=15118665,N=new Ut;N.cyl(.275,.283,.055,A,0,-.338,0,24,!0),N.cyl(.273,.275,.014,C,0,-.301,0,24,!0);let D=N.mesh(te.smooth,!1);d.add(D),T.push(D);for(let R of M){let U=new Ut;U.cyl(.06,.06,.049,A,0,-.341,0,12,!0),U.cyl(.061,.061,.014,C,0,-.31,0,12,!0);let O=U.mesh(te.smooth,!1);R.add(O),T.push(O)}}let S=new Gt;S.position.set(0,.8,.38),u.add(S);let _=Gv();_.group.visible=!1,h.add(_.group),h.scale.setScalar(i);let b={phase:0,amp:0,t:Math.random()*10,carry:null,outfit:"normal",air:0,dove:0,flap:0};return{group:h,kind:t,scale:i,headG:x,update(A,C=0,N=!0,D=null){b.t+=A;let R=C>.4;b.amp=Ue(b.amp,R?re(C/7,.45,1.3):0,10,A),R&&(b.phase+=A*(4.2+C*1.2)),b.air=Ue(b.air,N?0:1,12,A);let U=Math.sin(b.phase)*.8*b.amp;v[0].rotation.x=U*(1-b.air)+.5*b.air,v[1].rotation.x=-U*(1-b.air)-.35*b.air;for(let V of M){let G=V.userData.side,J=b.carry?-1.2:(G<0?-U:U)*.8*(1-b.air);V.rotation.x=Ue(V.rotation.x,J,16,A);let k=G*(.12+b.air*1+(b.carry?-.22:0));V.rotation.z=Ue(V.rotation.z,k,12,A)}u.position.y=Math.abs(Math.sin(b.phase))*.05*b.amp+Math.sin(b.t*2.1)*.006,u.rotation.x=.07*b.amp+(C>8.5?.09:0),x.rotation.y=R?0:Math.sin(b.t*.6)*.12,d.scale.x=d.scale.z=1+Math.sin(b.t*2.1)*.01;let O=D&&D.flying?1:0;b.dove=Ue(b.dove,O,4.2,A),Math.abs(b.dove-O)<.002&&(b.dove=O);let B=b.dove*b.dove*(3-2*b.dove);if(u.visible=B<.97,u.scale.setScalar(Math.max(.001,1-B*.94)),u.position.y+=B*.5,_.group.visible=B>.03,_.group.visible){let V=D&&D.climb||0,G=C>21&&V<.5;b.flap+=A*(G?4.5:10.5+re(C,0,30)*.28+Math.max(V,0)*.55),_.group.scale.setScalar(Math.max(.001,B)),_.group.position.y=.92-(1-B)*.4+Math.sin(b.flap)*(G?.012:.045),_.update(A,{phase:b.flap,speed:C,climb:V,glide:G,form:B,turn:D&&D.turn||0})}},resetForm(){b.dove=0,u.visible=!0,u.scale.setScalar(1),_.group.visible=!1},setOutfit(A){b.outfit=A;let C=A==="ihram";for(let N of T)N.visible=!C;e||(d.material=C?l:r,f.material=C?l:r,M.forEach(N=>N.userData.arm.material=C?l:r),g&&(g.visible=!C))},setCarry(A){b.carry&&S.remove(b.carry),b.carry=A||null,A&&(A.position.set(0,0,0),A.rotation.set(0,0,0),S.add(A))},get carrying(){return b.carry}}}function Gv(){let s=Pi(16777215,.62),t=Pi(15134198,.7),e=Pi(12044510,.72),i=new Kt({color:Tt.character.doveNeck,roughness:.32,metalness:.35,emissive:868154,emissiveIntensity:.55}),n=Pi(Tt.character.doveRing,.38),r=Pi(15178404,.55),a=Pi(2365974,.35),o=Pi(14251863,.7),l=(v,T,S,_,b=0,P=0,A=0)=>{let C=ai(new De(.5,20,14),v);return C.scale.set(T,S,_),C.position.set(b,P,A),C},c=new Gt,h=new Gt;c.add(h),h.add(l(s,.56,.52,1.02)),h.add(l(s,.5,.52,.62,0,-.05,.3)),h.add(l(i,.34,.42,.42,0,.14,.47));let u=ai(new Fi(.17,.02,10,28),n);u.position.set(0,.16,.5),u.rotation.x=1.15,h.add(u);let d=new Gt;d.position.set(0,.3,.62),h.add(d),d.add(l(s,.36,.37,.4));let f=l(t,.2,.1,.34,0,.13,-.1);f.rotation.x=-.5,d.add(f);let m=ai(new hi(.055,.24,12),r);m.rotation.x=Math.PI/2,m.position.set(0,-.02,.27),d.add(m);for(let v of[-1,1])d.add(l(a,.055,.055,.055,v*.135,.045,.13));let x=[];for(let v of[-1,1]){let T=new Gt;T.position.set(v*.2,.17,.1),T.add(l(s,.78,.1,.44,v*.34,0,0));for(let S=0;S<5;S++){let _=l(S<2?t:e,.92-S*.07,.055,.3-S*.018,v*(.62+S*.17),-.012*S,-.05-S*.085);_.rotation.y=v*(.1+S*.11),T.add(_)}h.add(T),x.push({pivot:T,side:v})}let p=new Gt;p.position.set(0,.03,-.44),h.add(p);for(let v=0;v<7;v++){let T=v-3,S=l(v%2?t:s,.13,.04,.62,T*.085,0,-.3);S.rotation.y=T*.17,p.add(S)}for(let v of[-1,1]){let T=ai(new Ms(.032,.12,4,8),o);T.position.set(v*.1,-.28,.02),T.rotation.x=1.25,h.add(T)}let g=new Ni(new Ci({map:mn(),color:16769696,transparent:!0,opacity:0,blending:Be,depthWrite:!1,fog:!1}));g.scale.setScalar(2.1),c.add(g);let y=0,M=0;return{group:c,update(v,{phase:T,speed:S,climb:_,glide:b,form:P,turn:A}){let C=b?.1:.62,N=.18+Math.sin(T)*C;for(let{pivot:D,side:R}of x)D.rotation.z=R*N,D.rotation.y=R*Math.cos(T)*(b?.02:.09);M=Ue(M,re(-_*.038,-.42,.34)+(b?.08:0),5,v),y=Ue(y,re(-A*.32,-.65,.65),4.5,v),h.rotation.x=M+Math.sin(T)*(b?.008:.03),h.rotation.z=y,d.position.z=.62+Math.sin(T*.5)*.015,d.rotation.x=-M*.55,p.rotation.x=.12+Math.sin(T-.7)*(b?.02:.09),p.rotation.y=y*.35,g.material.opacity=Math.sin(re(P,0,1)*Math.PI)*.6,g.scale.setScalar(1.7+P*.7)}}}function Zp(){let s=new Gt,t=new Ut;t.cyl(.05,.19,.16,14264634,0,.26,0,6),t.cyl(.2,.2,.03,12092970,0,.17,0,6),t.cyl(.2,.14,.05,12092970,0,-.17,0,6),t.cone(.09,.12,14264634,0,-.25,0,6),t.torus(.07,.014,14264634,0,.4,0,0,12);for(let o=0;o<6;o++){let l=o/6*Math.PI*2;t.box(.02,.32,.02,12092970,Math.cos(l)*.17,0,Math.sin(l)*.17)}let e=t.mesh(te.gold,!1),i=new Ut;i.cyl(.16,.16,.3,16766346,0,0,0,6);let n=i.mesh(Ti(2.2),!1),r=new Ni(new Ci({map:mn(),color:16762726,transparent:!0,blending:Be,depthWrite:!1,fog:!1}));r.scale.setScalar(1.7);let a=new Ca(16767392,0,16,1.6);return s.add(e,n,r,a),s.userData={glass:n,halo:r,light:a},s}var _n=new L,so=new L,Vv=110,Wv=1.3,Xv=26,Wc=class{constructor(t,e="boy"){this.game=t,this.pos=new L(0,0,30),this.vel=new L,this.yaw=Math.PI,this.onGround=!0,this.flying=!1,this.camYaw=0,this.camPitch=.14,this.camDist=7.5,this._distK=1,this.camTarget=new L,this.frozen=!1,this.speed=0,this.speedMul=1,this.stepT=0,this.visY=0,this.extraColliders=null,this.turnRate=0,this._camH=1.45,this.setKind(e)}setKind(t){this.char&&this.game.scene.remove(this.char.group),this.kind=t,this.char=Lr({kind:t,embroidered:!0}),this.game.scene.add(this.char.group)}teleport(t,e,i){this.flying=!1,this.char&&this.char.resetForm(),this.char.group.rotation.x=0;let n=this.game.world.groundAt(t,e);this.pos.set(t,n,e),this.vel.set(0,0,0),this.visY=n,this.onGround=!0,i!==void 0&&(this.yaw=i,this.camYaw=i+Math.PI),this.updateCamera(0,this.game.camera,!0),this.syncVisual(0)}setFlying(t){t!==this.flying&&(this.flying=t,this.onGround=!1,this.vel.y=t?6:0,t&&this.game.audio.sfx.jump())}update(t,e,i){let n=this.game.world,r=this.game.audio,a=this.pos,o=this.vel,l=0,c=0,h=!1,u=!1,d=0;i&&!this.frozen&&(l=e.moveX,c=e.moveY,h=e.take("jump"),u=e.sprint,this.flying&&(d=+!!e.isHeld("jump")-+!!e.isHeld("descend")),this.camYaw-=e.lookX,this.camPitch=re(this.camPitch+e.lookY,-.2,1.25),this.camDist=re(this.camDist+e.zoom*.9,3.5,17),e.time-e.lastLook>1&&Math.abs(l)>.1&&(this.camYaw-=l*1.15*t));let f=-Math.sin(this.camYaw),m=-Math.cos(this.camYaw),x=Math.cos(this.camYaw),p=-Math.sin(this.camYaw),g=f*c+x*l,y=m*c+p*l,M=Math.hypot(g,y),v=(this.flying?u?30:18:u?11.5:7.2)*this.speedMul,T=this.onGround?12:this.flying?9:4;o.x=Ue(o.x,g*v,T,t),o.z=Ue(o.z,y*v,T,t);let S=this.yaw;M>.05&&(this.yaw=gp(this.yaw,Math.atan2(g,y),1-Math.exp(-12*t)));let _=this.yaw-S;_>Math.PI?_-=Math.PI*2:_<-Math.PI&&(_+=Math.PI*2),this.turnRate=Ue(this.turnRate,t>0?_/t:0,6,t),h&&this.onGround&&(o.y=8.8,this.onGround=!1,r.sfx.jump());let b=a.x+o.x*t,P=a.z+o.z*t;(!this.flying||a.y<n.groundAt(b,P)+Xv)&&([b,P]=n.resolve(b,P,.38,this.extraColliders));let A=-.85;n.heightAt(b,P)<A&&(n.heightAt(b,a.z)>=A?P=a.z:n.heightAt(a.x,P)>=A?b=a.x:(b=a.x,P=a.z)),a.x=b,a.z=P;let C=n.groundAt(a.x,a.z);if(this.flying){let N=C+Wv,D=Math.max(N,Vv);o.y=Ue(o.y,d*10,10,t);let R=a.y+o.y*t;a.y=re(R,N,D),a.y!==R&&(o.y=0)}else this.onGround&&(a.y-C>.75?this.onGround=!1:(a.y=C,o.y=0));!this.onGround&&!this.flying&&(o.y-=25*t,a.y+=o.y*t,a.y<=C&&(a.y=C,o.y=0,this.onGround=!0,r.sfx.land())),this.speed=Math.hypot(o.x,o.z),this.onGround&&this.speed>1&&(this.stepT+=this.speed*t,this.stepT>2.3&&(this.stepT=0,r.sfx.step(n.heightAt(a.x,a.z)<.05))),this.syncVisual(t)}syncVisual(t){this.visY=this.onGround&&t>0?Ue(this.visY,this.pos.y,22,t):this.pos.y;let e=this.char.group;e.position.set(this.pos.x,this.visY,this.pos.z),e.rotation.y=this.yaw,e.rotation.x=Ue(e.rotation.x,0,10,t),this.char.update(t,this.speed,this.onGround,{flying:this.flying,climb:this.vel.y,turn:this.turnRate})}updateCamera(t,e,i=!1){let n=this.game.world;this._camH=Ue(this._camH,this.flying?1.05:1.45,4,Math.max(t,.016)),_n.set(this.pos.x,this.visY+this._camH*this.char.scale,this.pos.z),i?this.camTarget.copy(_n):this.camTarget.lerp(_n,1-Math.exp(-14*t));let r=Math.cos(this.camPitch);so.set(Math.sin(this.camYaw)*r,Math.sin(this.camPitch),Math.cos(this.camYaw)*r);let a=this.camDist+(this.flying?3:0),o=1;for(let c of[.3,.55,.8,1]){let h=this.camTarget.x+so.x*a*c,u=this.camTarget.z+so.z*a*c;if(this.camTarget.y+so.y*a*c<Math.max(n.groundAt(h,u),0)+.45){o=Math.max(.22,c-.25);break}}this._distK=i?o:Ue(this._distK,o,o<this._distK?14:3,t),_n.copy(this.camTarget).addScaledVector(so,a*this._distK);let l=Math.max(n.groundAt(_n.x,_n.z),0)+.6;_n.y<l&&(_n.y=l),i?e.position.copy(_n):e.position.lerp(_n,1-Math.exp(-12*t)),e.lookAt(this.camTarget)}};var _e=["shahada","salah","zakat","sawm","hajj","allah","malaika","kutub","rusul","akhirah","qadar"],Re={shahada:{kind:"islam",title:"الشهادتان",full:"الركن الأول: الشهادتان",place:"قمة التوحيد",icon:"☝️",thr:[1,4]},salah:{kind:"islam",title:"الصلاة",full:"الركن الثاني: إقام الصلاة",place:"قرية المسجد",icon:"🕌",thr:[2,5]},zakat:{kind:"islam",title:"الزكاة",full:"الركن الثالث: إيتاء الزكاة",place:"سوق الخير",icon:"🤲",thr:[1,4]},sawm:{kind:"islam",title:"الصوم",full:"الركن الرابع: صوم رمضان",place:"واحة رمضان",icon:"🌙",thr:[2,5]},hajj:{kind:"islam",title:"الحج",full:"الركن الخامس: حج البيت",place:"وادي المناسك",icon:"🕋",thr:[2,5]},allah:{kind:"iman",title:"الإيمان بالله",full:"الركن الأول: الإيمان بالله",place:"حديقة الإيمان",icon:"✨",thr:[2,5]},malaika:{kind:"iman",title:"الإيمان بالملائكة",full:"الركن الثاني: الإيمان بالملائكة",place:"حديقة الإيمان",icon:"💡",thr:[2,5]},kutub:{kind:"iman",title:"الإيمان بالكتب",full:"الركن الثالث: الإيمان بالكتب",place:"حديقة الإيمان",icon:"📖",thr:[2,5]},rusul:{kind:"iman",title:"الإيمان بالرسل",full:"الركن الرابع: الإيمان بالرسل",place:"حديقة الإيمان",icon:"🧭",thr:[2,5]},akhirah:{kind:"iman",title:"الإيمان باليوم الآخر",full:"الركن الخامس: الإيمان باليوم الآخر",place:"حديقة الإيمان",icon:"⚖️",thr:[2,5]},qadar:{kind:"iman",title:"الإيمان بالقدر",full:"الركن السادس: الإيمان بالقدر خيره وشره",place:"حديقة الإيمان",icon:"🌦️",thr:[1,4]}},Wu={shahada:["أول أركان الإسلام: شهادة أن لا إله إلا الله وأن محمدًا رسول الله.","معنى «لا إله إلا الله»: لا معبودَ بحقٍّ إلا الله.","نحبّ رسول الله ﷺ ونطيعه ونتّبع سنّته."],salah:["الصلوات المفروضة خمس: الفجر، الظهر، العصر، المغرب، العشاء.","ركعاتها بالترتيب: ٢، ٤، ٤، ٣، ٤.","نتوضأ قبل الصلاة ونستقبل القبلة.","نقرأ الفاتحة في القيام قبل الركوع."],zakat:["الزكاة حقٌّ في مال الغني يُعطى للفقراء والمحتاجين.","مقدارها ربع العُشر (٢٫٥٪) إذا بلغ المال النِّصاب ومرّ عليه عام.","الزكاة تطهّر المال وتنشر المحبة بين الناس."],sawm:["نصوم شهر رمضان من طلوع الفجر إلى غروب الشمس.","السَّحور بركة، ونفطر على تمرٍ وماء.","الصائم يحفظ لسانه ويُكثر من فعل الخير."],hajj:["الحج إلى بيت الله الحرام مرةً في العمر على من استطاع.","من مناسكه: الإحرام، الطواف، السعي، الوقوف بعرفة، المبيت بمزدلفة، رمي الجمرات.","قال النبي ﷺ: «الحجُّ عرفة»."],allah:["الله ربُّنا وخالقُنا ورازقُنا، وهو وحده المستحق للعبادة.","لله الأسماء الحسنى، منها: الخالق، الرزّاق، السميع، البصير، الرحيم، العليم.","نتفكّر في خلق الله فنزداد إيمانًا."],malaika:["الملائكة خلقٌ من نور، يطيعون الله ولا يعصونه.","جبريل موكَّل بالوحي، وميكائيل بالمطر، وإسرافيل بالنفخ في الصور.","الكرام الكاتبون يكتبون أعمالنا."],kutub:["أنزل الله كتبًا على رسله لهداية الناس.","التوراة على موسى، والزبور على داود، والإنجيل على عيسى، والقرآن على محمد، عليهم الصلاة والسلام.","القرآن آخر الكتب، وقد حفظه الله من التحريف."],rusul:["أرسل الله الرسل ليدعوا الناس إلى عبادته وحده.","أول الرسل نوح، وخاتمهم محمد، عليهم الصلاة والسلام.","نؤمن بجميع الرسل ونحبّهم."],akhirah:["يوم القيامة يبعث الله الناس ويحاسبهم على أعمالهم.","توزن الأعمال بالميزان.","جزاء المؤمنين الجنة برحمة الله."],qadar:["كل شيء بعلم الله وكتابته ومشيئته وخلقه.","نشكر الله على الخير ونصبر على ما نكره.","نأخذ بالأسباب ونتوكّل على الله."]},Mt={welcome:["السلام عليكم ورحمة الله وبركاته يا {name}! أنا «سِراج»، فانوسك المضيء ورفيقك في رحلة النور.","هذه «ساحة الأركان». قال النبي ﷺ:",{hadith:"بُنِيَ الإسلامُ على خمسٍ: شهادةِ أن لا إله إلا الله وأنَّ محمدًا رسولُ الله، وإقامِ الصلاة، وإيتاءِ الزكاة، والحجِّ، وصومِ رمضان",ref:"متفق عليه"},"انظر إلى الأعمدة الخمسة: إنها مطفأة! كلما تعلّمتَ ركنًا من أركان الإسلام أضاء عموده.","وبعدها نزور «حديقة الإيمان» لنتعلّم أركان الإيمان الستة ونضيء مصابيحها.","هيا بنا! اتبع نوري إلى «قمة التوحيد» في الشمال لنبدأ بالركن الأول."],controls:"تحرّك بالأسهم أو WASD • اركض بـ Shift • اقفز بالمسافة • اسحب الفأرة لتدير الكاميرا • اضغط E للتفاعل",controlsTouch:"حرّك العصا يسار الشاشة للمشي • اسحب يمين الشاشة لتدير الكاميرا • استخدم الأزرار للقفز والتفاعل",shahada:{intro:["هذه «قمة التوحيد». هنا نتعلّم الركن الأول من أركان الإسلام: الشهادتان.","نقول: «أشهدُ أنْ لا إلهَ إلا اللهُ، وأشهدُ أنَّ محمدًا رسولُ الله».","«لا إله إلا الله» معناها: لا معبودَ بحقٍّ إلا الله؛ فنحن لا نعبد إلا الله وحده لا شريك له.","«محمدٌ رسولُ الله» معناها: أنّ الله أرسله إلينا؛ فنحبّه ونطيعه ونصدّقه ونتّبع سنّته ﷺ.","اجمع أنوار الشهادة بالترتيب الصحيح لتضيء المنارة!"],parts:["أشهدُ","أنْ لا إلهَ إلا اللهُ","وأشهدُ","أنَّ محمدًا رسولُ اللهِ"],after:["ما شاء الله! أضاءت منارة التوحيد.",{ayah:"فَاعْلَمْ أَنَّهُ لَا إِلَٰهَ إِلَّا اللَّهُ",ref:"سورة محمد: ١٩"},"الشهادتان مفتاح الإسلام، وهما أعظم كلمتين يقولهما المسلم. والآن: اختبار قصير!"]},salah:{intro:["أهلًا بك في «قرية المسجد». هنا نتعلّم الركن الثاني: الصلاة.","الصلاة عمود الدين، وهي صلةٌ بين العبد وربّه، وأول ما يُحاسَب عليه العبد يوم القيامة.","فرض الله علينا خمس صلوات في اليوم والليلة: الفجر، والظهر، والعصر، والمغرب، والعشاء.","وقبل الصلاة نتوضأ، ثم نستقبل القبلة: الكعبة المشرّفة في مكة. هيا إلى نافورة الوضوء!"],wuduIntro:["الوضوء شرطٌ لصحة الصلاة. رتّب خطواته كما علّمنا رسول الله ﷺ."],wudu:[["غسل الوجه","غسل اليدين إلى المرفقين","مسح الرأس","غسل الرجلين إلى الكعبين"],["غسل الكفّين","المضمضة والاستنشاق","غسل الوجه","غسل اليدين إلى المرفقين","مسح الرأس مع الأذنين","غسل الرجلين إلى الكعبين"],["النيّة والتسمية","غسل الكفّين ثلاثًا","المضمضة والاستنشاق","غسل الوجه","غسل اليدين إلى المرفقين","مسح الرأس مع الأذنين","غسل الرجلين إلى الكعبين"]],afterReading:["بعد القراءة نركع، ثم نرفع من الركوع ونستقيم.","ثم نسجد، ونجلس بين السجدتين، ونسجد مرة ثانية. هكذا تتمّ ركعة واحدة.","نطمئنّ في الركوع والرفع منه والسجود والجلوس. وفي ختام الصلاة نجلس للتشهّد الأخير، ثم نسلّم."],timesIntro:["لكل صلاة وقتٌ محدَّد. راقب السماء جيدًا، ثم اركض إلى بوابة الصلاة التي حان وقتها!"],prayers:[{name:"الفجر",time:5.2,rak:2,clue:"طلع الفجر وظهر أول النور قبل شروق الشمس… أيُّ صلاةٍ حان وقتها؟"},{name:"الظهر",time:12.6,rak:4,clue:"الشمس تجاوزت وسط السماء وبدأت تميل… أيُّ صلاةٍ حان وقتها؟"},{name:"العصر",time:15.8,rak:4,clue:"طال ظلُّ الأشياء والشمس تتجه نحو الغروب… أيُّ صلاةٍ حان وقتها؟"},{name:"المغرب",time:18.25,rak:3,clue:"غربت الشمس تمامًا واحمرّ الأفق… أيُّ صلاةٍ حان وقتها؟"},{name:"العشاء",time:20.3,rak:4,clue:"غاب الشفق الأحمر وأظلم الليل وظهرت النجوم… أيُّ صلاةٍ حان وقتها؟"}],rakOpts:{2:["ركعتان","ثلاث ركعات","أربع ركعات"],3:["ثلاث ركعات","ركعتان","أربع ركعات"],4:["أربع ركعات","ركعتان","ثلاث ركعات"]},after:["بارك الله فيك! عرفتَ أوقات الصلوات الخمس وعدد ركعاتها.",{ayah:"إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا",ref:"سورة النساء: ١٠٣"},"حافظ على صلاتك في وقتها دائمًا. والآن: الاختبار!"]},zakat:{intro:["مرحبًا بك في «سوق الخير». هنا نتعلّم الركن الثالث: الزكاة.","الزكاة حقٌّ معلوم في مال الغني، يُعطى للفقراء والمحتاجين.","إذا بلغ المال النِّصاب ومرّ عليه عامٌ كامل، نُخرج منه ربع العُشر: أي من كل أربعين واحدًا (٢٫٥٪).","الزكاة تطهّر المال وتزيد البركة وتنشر المحبة بين الناس. هيا إلى «بيت الزكاة»!"],calcIntro:["لنحسب الزكاة أولًا. تذكّر: من كل أربعين نُخرج واحدًا."],calc:[[{q:"عند تاجرٍ ٤٠ دينارًا ذهبيًّا مرّ عليها عام. كم دينارًا يُخرج زكاةً؟",a:["دينار واحد","٤ دنانير","١٠ دنانير"],e:"من كل أربعين واحد: ٤٠ ÷ ٤٠ = ١."},{q:"وإذا كان عنده ٨٠ دينارًا مرّ عليها عام؟",a:["ديناران","٨ دنانير","دينار واحد"],e:"٨٠ ÷ ٤٠ = ٢."}],[{q:"عند تاجرٍ ٢٠٠ دينارٍ ذهبيٍّ مرّ عليها عام. كم يُخرج زكاةً (من كل ٤٠ واحد)؟",a:["٥ دنانير","٢٠ دينارًا","ديناران"],e:"٢٠٠ ÷ ٤٠ = ٥."},{q:"وإذا كان عنده ٤٠٠ دينار؟",a:["١٠ دنانير","٤٠ دينارًا","٤ دنانير"],e:"٤٠٠ ÷ ٤٠ = ١٠."}],[{q:"عند تاجرٍ ١٠٠٠ دينارٍ مرّ عليها عام. كم زكاتها (٢٫٥٪)؟",a:["٢٥ دينارًا","١٠٠ دينار","١٠ دنانير"],e:"١٠٠٠ ÷ ٤٠ = ٢٥."},{q:"وعند آخر ٦٠٠٠ دينار. كم زكاتها؟",a:["١٥٠ دينارًا","٦٠٠ دينار","٦٠ دينارًا"],e:"٦٠٠٠ ÷ ٤٠ = ١٥٠."}]],deliverIntro:["ممتاز! والآن نوصل الزكاة إلى مستحقّيها.","خذ كيسًا من الطاولة، واقرأ اللافتة فوق كل شخص، ثم أعطِ الزكاة لمن يستحقها فقط."],eligible:[{label:"فقير: لا يجد ما يكفيه",thanks:"جزاك الله خيرًا!"},{label:"مسكين: عنده قليل لا يكفي حاجته",thanks:"بارك الله فيك!"},{label:"ابن السبيل: مسافر انقطع ماله",thanks:"جزاك الله خيرًا!"},{label:"غارم: عليه دَين لا يستطيع سداده",thanks:"فرّج الله عنك كما فرّجت عني!"}],notEligible:[{label:"تاجر غنيّ عنده مال كثير",why:"الزكاة لا تُعطى للأغنياء."},{label:"قويٌّ له عمل وكسب يكفيه",why:"من عنده كسبٌ يكفيه لا يأخذ من الزكاة."},{label:"صاحب قصر وبساتين",why:"هذا غنيّ، والزكاة للفقراء والمحتاجين."}],after:["أحسنت! أوصلتَ الزكاة إلى مستحقّيها.",{ayah:"وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ",ref:"سورة البقرة: ٤٣"},"والآن: الاختبار!"]},sawm:{intro:["أهلًا بك في «واحة رمضان». هنا نتعلّم الركن الرابع: صوم رمضان.","رمضان هو الشهر التاسع من الشهور الهجرية، وفيه أُنزل القرآن.","نصوم من طلوع الفجر إلى غروب الشمس: نمتنع عن الأكل والشرب طاعةً لله.","تعال نعش يوم صائمٍ من أوله إلى آخره! اذهب إلى وسط الواحة."],suhoor:["الوقت الآن قبل الفجر: إنه وقت السَّحور!",{hadith:"تسحَّروا فإنَّ في السَّحور بركة",ref:"متفق عليه"},"اجمع طعام السحور قبل أن يطلع الفجر!"],fasting:["طلع الفجر! من الآن نُمسك عن الطعام والشراب حتى تغرب الشمس.","الصائم يملأ نهاره بالخير: اجمع الأعمال الصالحة، وابتعد عن الطعام والشراب!"],maghrib:["غربت الشمس! حان وقت الإفطار. اذهب إلى المائدة."],iftar:["من السنّة أن يفطر الصائم على رُطَبٍ أو تمر، فإن لم يجد فعلى ماء. ابدأ بالتمر!"],dua:["تقبّل الله صيامك! كان النبي ﷺ إذا أفطر قال:",{hadith:"ذهب الظمأ، وابتلَّت العروق، وثبت الأجرُ إن شاء الله",ref:"رواه أبو داود"},"وفي العشر الأواخر من رمضان ليلةُ القدر، وهي خيرٌ من ألف شهر. وبعد رمضان يأتي عيد الفطر. والآن: الاختبار!"],suhoorFoods:["🌴 تمر","💧 ماء","🍞 خبز","🥛 لبن","🍲 حساء"],dayFoods:["🍪 بسكويت","🧃 عصير","🍎 تفاح","🍬 حلوى","🥤 شراب","🍞 خبز"],deeds:["📖 قراءة القرآن","🤲 الدعاء","💝 الصدقة","🤝 مساعدة الناس","🕌 الصلاة","😊 الكلمة الطيبة","🏡 برّ الوالدين","🌿 ذكر الله"]},hajj:{intro:["هذا «وادي المناسك». هنا نتعلّم الركن الخامس: حجّ بيت الله الحرام.","الحج واجبٌ مرةً واحدة في العمر على من استطاع إليه سبيلًا، ويكون في شهر ذي الحجة في مكة المكرمة.","سنتعلّم المناسك خطوةً بخطوة. أولًا: نعبر «الميقات» لنُحرِم."],ihram:["الإحرام هو نيّة الدخول في النُّسُك. يلبس الرجل إزارًا ورداءً أبيضين، ولا يغطّي رأسه.","ثم نرفع أصواتنا بالتلبية:",{hadith:"لبَّيكَ اللهمَّ لبَّيك، لبَّيكَ لا شريكَ لكَ لبَّيك، إنَّ الحمدَ والنعمةَ لكَ والمُلك، لا شريكَ لك",ref:"متفق عليه"},"هيا إلى الكعبة المشرّفة! اذهب إلى خط البداية عند ركن الحجر الأسود."],tawaf:["هذه الكعبة المشرّفة، بيت الله الحرام، وقبلة المسلمين.","الطواف: ندور حول الكعبة سبعة أشواط، نبدأ من الحجر الأسود، ونجعل الكعبة عن يسارنا."],afterTawaf:["أتممتَ الطواف سبعة أشواط! والآن نذهب إلى الصفا لنبدأ السعي."],sai:["السعي: نمشي بين الصفا والمروة سبعة أشواط. نبدأ بالصفا وننتهي بالمروة.",{ayah:"إِنَّ الصَّفَا وَالْمَرْوَةَ مِن شَعَائِرِ اللَّهِ",ref:"سورة البقرة: ١٥٨"},"من الصفا إلى المروة شوط، ومن المروة إلى الصفا شوطٌ آخر."],afterSai:["أتممتَ السعي! في اليوم الثامن من ذي الحجة (يوم التروية) يذهب الحجاج إلى مِنى."],mina:["هذه مِنى، مدينة الخيام. يبيت الحجاج هنا ليلة التاسع، ثم يسيرون في الصباح إلى عرفة."],arafat:["هذا يوم عرفة: اليوم التاسع من ذي الحجة، وهو أعظم أيام الحج.",{hadith:"الحجُّ عرفة",ref:"رواه الترمذي والنسائي"},"يقف الحجاج هنا يدعون الله حتى تغرب الشمس. ابقَ في عرفة وادعُ الله!"],arafatDua:"لا إله إلا الله وحده لا شريك له، له الملك وله الحمد، وهو على كل شيء قدير",afterArafat:["غربت الشمس. الآن يسير الحجاج بسكينة إلى مزدلفة."],muzdalifah:["في مزدلفة يبيت الحجاج، ويلتقطون الحصى لرمي الجمرات. اجمع سبع حصيات!"],jamarat:["هذا يوم العيد: اليوم العاشر من ذي الحجة (يوم النحر).","نرمي جمرة العقبة بسبع حصيات صغيرة، ونكبّر مع كل حصاة: «الله أكبر»."],rest:["تقبّل الله! بعد الرمي يذبح الحاج الهَدي، ويحلق شعره أو يقصّره، ثم يطوف طواف الإفاضة.","وفي أيام التشريق يرمي الجمرات الثلاث، وقبل أن يغادر مكة يطوف طواف الوداع.",{hadith:"الحجُّ المبرور ليس له جزاءٌ إلا الجنة",ref:"متفق عليه"}],order:[null,["الإحرام من الميقات","الوقوف بعرفة","المبيت بمزدلفة","رمي جمرة العقبة يوم العيد"],["الإحرام من الميقات","طواف القدوم","الوقوف بعرفة","المبيت بمزدلفة","رمي جمرة العقبة","طواف الإفاضة"]]},allah:{intro:["أهلًا بك في «حديقة الإيمان»! أركان الإيمان ستة، كما في حديث جبريل عليه السلام:",{hadith:"أن تؤمنَ بالله، وملائكتِه، وكتبِه، ورسلِه، واليومِ الآخر، وتؤمنَ بالقدرِ خيرِه وشرِّه",ref:"رواه مسلم"},"الركن الأول: الإيمان بالله. نؤمن أن الله ربُّنا وخالقُنا ورازقُنا، وأنه وحده المستحق للعبادة، وله الأسماء الحسنى.","تعال نتأمل آيات الله في الكون! اذهب إلى دوائر التأمّل."],signs:[{key:"sun",title:"الشمس",lines:["انظر إلى الشمس وهي تشرق! من خلقها وسخّرها لنا؟ إنه الله.",{ayah:"وَهُوَ الَّذِي خَلَقَ اللَّيْلَ وَالنَّهَارَ وَالشَّمْسَ وَالْقَمَرَ",ref:"سورة الأنبياء: ٣٣"}],q:{q:"مَن خلق الشمس وجعلها تضيء لنا؟",a:["الله","الناس","لا أحد"],e:"الله خالق كل شيء."}},{key:"night",title:"الليل والنجوم",lines:["وهذا الليل بقمره ونجومه… جعله الله لنا راحةً وسكنًا.",{ayah:"وَجَعَلَ اللَّيْلَ سَكَنًا",ref:"سورة الأنعام: ٩٦"}],q:{q:"لماذا جعل الله الليل؟",a:["لنسكن ونرتاح فيه","بلا حكمة","ليخيفنا"],e:"جعل الله الليل سكنًا وراحة."}},{key:"rain",title:"المطر",lines:["انظر إلى المطر ينزل من السماء! به تحيا الأرض وينبت الزرع.",{ayah:"وَأَنزَلْنَا مِنَ السَّمَاءِ مَاءً طَهُورًا",ref:"سورة الفرقان: ٤٨"}],q:{q:"مَن يُنزّل المطر فيُحيي به الأرض؟",a:["الله","الغيوم وحدها","الرياح وحدها"],e:"الله هو الذي ينزّل الغيث."}},{key:"mountain",title:"الجبال",lines:["وهذه الجبال الشامخة جعلها الله تثبّت الأرض.",{ayah:"وَالْجِبَالَ أَوْتَادًا",ref:"سورة النبأ: ٧"}],q:{q:"ماذا نقول حين نرى عظمة خلق الله؟",a:["سبحان الله","لا نقول شيئًا","هذا شيء عاديّ"],e:"نسبّح الله ونعظّمه."}},{key:"sea",title:"البحر",lines:["وهذا البحر الواسع سخّره الله لنا: نأكل منه ونركب السفن.",{ayah:"وَهُوَ الَّذِي سَخَّرَ الْبَحْرَ",ref:"سورة النحل: ١٤"}],q:{q:"مَن سخّر لنا البحر؟",a:["الله","الصيادون","السفن"],e:"الله سخّر لنا البحر وما فيه."}},{key:"plants",title:"النبات والثمار",lines:["وانظر إلى الأزهار والأشجار! يسقيها الله بالماء فتخرج ثمارًا مختلفة الألوان.",{ayah:"وَجَعَلْنَا مِنَ الْمَاءِ كُلَّ شَيْءٍ حَيٍّ",ref:"سورة الأنبياء: ٣٠"}],q:{q:"مَن يُنبت الزرع ويُخرج الثمار؟",a:["الله","التراب وحده","المزارع وحده"],e:"المزارع يزرع، والله هو الذي يُنبت."}}],namesIntro:["سبحان الله! كل هذا خلقُ الله. ولله الأسماء الحسنى. صِل كل اسمٍ بمعناه."],names:[["الخالق","الذي خلق كل شيء"],["الرزّاق","الذي يرزق جميع خلقه"],["السميع","الذي يسمع كل شيء"],["البصير","الذي يرى كل شيء"],["الرحيم","الذي يرحم عباده"],["العليم","الذي يعلم كل شيء"]],after:[{ayah:"اللَّهُ خَالِقُ كُلِّ شَيْءٍ",ref:"سورة الزمر: ٦٢"},"والآن: الاختبار!"]},malaika:{intro:["الركن الثاني: الإيمان بالملائكة.","الملائكة خلقٌ من خلق الله، خلقهم من نور. هم عبادٌ مكرمون، يطيعون الله ولا يعصونه أبدًا.","نحن لا نراهم ولا نعرف صورهم، ولا يعلم عددهم إلا الله؛ لذلك نتعلّم أسماءهم وأعمالهم فقط.","لكل ملَكٍ عملٌ كلّفه الله به. اقرأ العمل، ثم اذهب إلى بوابة الاسم الصحيح!"],pairs:[{name:"جبريل عليه السلام",job:"ينزل بالوحي على الأنبياء",ask:"النزول بالوحي على الأنبياء"},{name:"ميكائيل عليه السلام",job:"موكَّل بالمطر والنبات",ask:"المطر والنبات"},{name:"الكرام الكاتبون",job:"يكتبون أعمال الإنسان",ask:"كتابة أعمال الإنسان"},{name:"إسرافيل عليه السلام",job:"موكَّل بالنفخ في الصُّور",ask:"النفخ في الصُّور يوم القيامة"},{name:"مالك عليه السلام",job:"خازن النار",ask:"خزانة النار"},{name:"ملَك الموت",job:"موكَّل بقبض الأرواح",ask:"قبض الأرواح"}],after:["أحسنت! المؤمن يحبّ الملائكة، ويستحي أن يعصي الله والكرام الكاتبون يكتبون عمله. والآن: الاختبار!"]},kutub:{intro:["الركن الثالث: الإيمان بالكتب.","أنزل الله كتبًا على رسله لهداية الناس: صحف إبراهيم، والتوراة على موسى، والزَّبور على داود، والإنجيل على عيسى، والقرآن على محمد، عليهم الصلاة والسلام.","والقرآن الكريم آخر الكتب، وقد حفظه الله من التحريف والتبديل.","احمل كل كتابٍ إلى المنصّة التي عليها اسم الرسول الذي أُنزل عليه."],books:[{name:"القرآن الكريم",to:"محمد ﷺ",color:2067034},{name:"التوراة",to:"موسى عليه السلام",color:3108789},{name:"الإنجيل",to:"عيسى عليه السلام",color:9064368},{name:"الزَّبور",to:"داود عليه السلام",color:13194557},{name:"الصُّحف",to:"إبراهيم عليه السلام",color:14259502}],after:[{ayah:"إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ",ref:"سورة الحجر: ٩"},"القرآن كلام الله، نقرؤه ونحفظه ونعمل به. والآن: الاختبار!"]},rusul:{intro:["الركن الرابع: الإيمان بالرسل.","أرسل الله رسلًا إلى الناس يدعونهم إلى عبادة الله وحده. أولهم نوح، وخاتمهم محمد، عليهم الصلاة والسلام.","نحن لا نرسم صور الأنبياء تعظيمًا لهم؛ لذلك سنتعرّف إليهم من قصصهم. استمع جيدًا!"],symbols:[{key:"ark",label:"السفينة",name:"نوح عليه السلام",story:"صنع السفينة بأمر الله، فنجّاه الله ومن آمن معه من الطوفان."},{key:"staff",label:"العصا",name:"موسى عليه السلام",story:"ضرب البحر بعصاه فانفلق بإذن الله، ونجا هو وقومه."},{key:"fire",label:"النار",name:"إبراهيم عليه السلام",story:"ألقاه قومه في النار، فجعلها الله بردًا وسلامًا عليه."},{key:"well",label:"البئر",name:"يوسف عليه السلام",story:"ألقاه إخوته في البئر وهو صغير، ثم نجّاه الله وجعله عزيزًا في مصر."},{key:"cave",label:"غار حراء",name:"محمد ﷺ",story:"خاتم الأنبياء؛ نزل عليه الوحي أول مرة وهو في غار حراء."},{key:"cradle",label:"المهد",name:"عيسى عليه السلام",story:"تكلّم في المهد وهو رضيع بإذن الله، وقال: إني عبدُ الله."},{key:"whale",label:"الحوت",name:"يونس عليه السلام",story:"التقمه الحوت، فسبّح الله في بطنه فنجّاه الله."}],challenge:["والآن دورك! سأذكر لك نبيًّا أو قصته، فاذهب إلى الرمز الذي يذكّرنا به."],after:[{ayah:"لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِ",ref:"سورة البقرة: ٢٨٥"},"نؤمن بجميع الأنبياء والرسل ونحبّهم، ونتّبع خاتمهم محمدًا ﷺ. والآن: الاختبار!"]},akhirah:{intro:["الركن الخامس: الإيمان باليوم الآخر، وهو يوم القيامة.","في ذلك اليوم يبعث الله الناس من قبورهم، ويحاسبهم على أعمالهم، وتوزن الأعمال بالميزان.",{ayah:"فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ ۝ وَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ",ref:"سورة الزلزلة: ٧-٨"},"فمن ثقُلت حسناته فاز بالجنة برحمة الله. هيا نملأ ميزاننا بالحسنات: التقط الأعمال الصالحة وتجنّب السيئات!"],good:["الصدق","برّ الوالدين","الصلاة","الصدقة","إطعام المسكين","الكلمة الطيبة","مساعدة المحتاج","قراءة القرآن","التبسّم","إماطة الأذى","الأمانة","ذكر الله","صلة الرحم","العفو"],bad:["الكذب","الغش","السخرية","الشتم","عقوق الوالدين","الغيبة","السرقة","الظلم","إيذاء الجار","الإسراف","الحسد","الكِبر"],after:["ما شاء الله! ثقُل ميزان الحسنات.",{hadith:"كلمتان خفيفتان على اللسان، ثقيلتان في الميزان، حبيبتان إلى الرحمن: سبحان الله وبحمده، سبحان الله العظيم",ref:"متفق عليه"},"والآن: الاختبار!"]},qadar:{intro:["الركن السادس: الإيمان بالقدر خيره وشرّه.","نؤمن أن الله يعلم كل شيء، وكتب كل شيء، ولا يحدث شيء إلا بمشيئته، وهو خالق كل شيء.",{hadith:"عجبًا لأمر المؤمن، إنَّ أمرَه كلَّه خير، وليس ذاك لأحدٍ إلا للمؤمن: إن أصابته سرّاءُ شكر فكان خيرًا له، وإن أصابته ضرّاءُ صبر فكان خيرًا له",ref:"رواه مسلم"},"والمؤمن يعمل ويجتهد ويأخذ بالأسباب، ثم يتوكّل على الله. سأعرض عليك مواقف، فاختر التصرّف الصحيح!"],scenes:[{text:"نجحتَ في الاختبار بتفوّق! ماذا تقول؟",weather:"clear",time:10,opts:[{label:"الحمد لله، هذا من فضل ربي",correct:!0},{label:"نجحتُ بذكائي وحدي",why:"النجاح من فضل الله أولًا، ثم باجتهادك."},{label:"أتفاخر على أصحابي",why:"المؤمن يشكر ولا يتكبّر."}]},{text:"هطل مطر غزير وأُلغيت الرحلة التي تنتظرها.",weather:"rain",time:14,opts:[{label:"قدَّر الله وما شاء فعل، لعلّه خير",correct:!0},{label:"أغضب وأتسخّط",why:"المؤمن يصبر ويرضى بما قدّر الله."},{label:"أقول: لو لم تمطر لكان أفضل",why:"لا نقول «لو»، بل: قدَّر الله وما شاء فعل."}]},{text:"عندك اختبار غدًا وتريد النجاح.",weather:"cloudy",time:16.5,opts:[{label:"أذاكر وأجتهد ثم أتوكّل على الله",correct:!0},{label:"لا أذاكر وأقول: المكتوب سيكون",why:"المؤمن يأخذ بالأسباب ثم يتوكّل على الله."},{label:"أذاكر ولا أدعو الله",why:"نجتهد وندعو الله معًا."}]},{text:"مرضتَ وشعرت بالتعب.",weather:"cloudy",time:18.3,opts:[{label:"أصبر وأدعو الله وآخذ الدواء",correct:!0},{label:"أترك الدواء وأشكو لكل الناس",why:"نتداوى ونصبر، والشفاء من الله."},{label:"أتسخّط وأقول: لماذا أنا؟",why:"المؤمن يصبر ويحتسب الأجر عند الله."}]},{text:"ضاعت لعبتك المفضّلة.",weather:"clear",time:20.5,opts:[{label:"إنا لله وإنا إليه راجعون، وأبحث عنها بهدوء",correct:!0},{label:"أصرخ وأكسر الأشياء",why:"الغضب لا يُرجع ما ضاع، والصبر خير."},{label:"أتّهم إخوتي بلا دليل",why:"لا نظلم أحدًا، ونصبر ونبحث."}]},{text:"رزقك الله درّاجةً جديدة جميلة.",weather:"clear",time:8.5,opts:[{label:"أشكر الله وأُشرك إخوتي في اللعب",correct:!0},{label:"أتكبّر بها على أصحابي",why:"النعمة تُشكَر ولا يُتكبَّر بها."},{label:"أنسى شكر الله",why:"نقول: الحمد لله على نعمه."}]}],after:[{hadith:"واعلم أنَّ ما أخطأك لم يكن ليصيبك، وما أصابك لم يكن ليخطئك",ref:"رواه أحمد"},"المؤمن مطمئنّ القلب؛ لأنه يعلم أنّ كل شيء بقدر الله وحكمته. والآن: الاختبار الأخير!"]},finale:["ما شاء الله تبارك الله يا {name}! أضأتَ أعمدة الإسلام الخمسة ومصابيح الإيمان الستة.","تعلّمتَ أركان الإسلام: الشهادتين، والصلاة، والزكاة، والصوم، والحج.","وأركان الإيمان: الإيمان بالله، وملائكته، وكتبه، ورسله، واليوم الآخر، والقدر خيره وشرّه.","العلم نورٌ يكتمل بالعمل. حافظ على صلاتك، وبرّ والديك، وكن قدوةً لأصحابك. بارك الله فيك!"]},qv={shahada:[{l:0,q:"ما الركن الأول من أركان الإسلام؟",a:["الشهادتان","الصلاة","الصوم"],e:"أول الأركان: شهادة أن لا إله إلا الله وأن محمدًا رسول الله."},{l:0,q:"مَن الذي نعبده وحده؟",a:["اللهُ وحده لا شريك له","الشمس والقمر","الأصنام"],e:"لا نعبد إلا الله وحده."},{l:0,q:"مَن خاتَم الأنبياء والمرسلين؟",a:["محمد ﷺ","نوح عليه السلام","إبراهيم عليه السلام"],e:"محمد ﷺ آخر الأنبياء والرسل."},{l:1,q:"ما معنى «لا إله إلا الله»؟",a:["لا معبودَ بحقٍّ إلا الله","الصلاة عمود الدين","الصوم في رمضان"],e:"معناها: لا يستحق العبادة إلا الله."},{l:1,q:"كم عدد أركان الإسلام؟",a:["خمسة","ستة","أربعة"],e:"بُني الإسلام على خمس."},{l:2,q:"ماذا تقتضي شهادة أنّ محمدًا رسول الله؟",a:["طاعته وتصديقه واجتناب ما نهى عنه","معرفة اسمه فقط","محبته دون طاعته"],e:"نطيعه فيما أمر، ونصدّقه فيما أخبر، ونجتنب ما نهى عنه."},{l:2,q:"في أيّ حديثٍ ذُكرت أركان الإسلام الخمسة؟",a:["«بُني الإسلام على خمس»","«إنما الأعمال بالنيات»","«الدين النصيحة»"],e:"حديث ابن عمر رضي الله عنهما، متفق عليه."}],salah:[{l:0,q:"كم صلاةً فرضها الله علينا في اليوم والليلة؟",a:["خمس صلوات","ثلاث صلوات","سبع صلوات"],e:"الفجر، الظهر، العصر، المغرب، العشاء."},{l:0,q:"إلى أين نتّجه في الصلاة؟",a:["إلى الكعبة في مكة","إلى الشمس","إلى أيّ جهة نريد"],e:"الكعبة المشرّفة قبلة المسلمين."},{l:0,q:"ماذا نفعل قبل الصلاة؟",a:["نتوضأ","نأكل","ننام"],e:"الوضوء شرطٌ لصحة الصلاة."},{l:0,q:"متى نقرأ الفاتحة في الركعة؟",a:["في القيام قبل الركوع","بين السجدتين","بعد التسليم"],e:"تأتي قراءة الفاتحة في القيام، ثم يأتي الركوع."},{l:1,q:"كم عدد ركعات صلاة المغرب؟",a:["ثلاث ركعات","ركعتان","أربع ركعات"],e:"المغرب ثلاث ركعات."},{l:1,q:"ما الصلاة التي نصلّيها قبل شروق الشمس؟",a:["الفجر","العصر","العشاء"],e:"صلاة الفجر ركعتان قبل الشروق."},{l:2,q:"كم مجموع ركعات الصلوات الخمس المفروضة في اليوم؟",a:["١٧ ركعة","١٥ ركعة","٢٠ ركعة"],e:"٢ + ٤ + ٤ + ٣ + ٤ = ١٧."},{l:2,q:"ما أول ما يُحاسَب عليه العبد يوم القيامة من عمله؟",a:["الصلاة","الصوم","الحج"],e:"أول ما يُحاسَب به العبد صلاتُه."}],zakat:[{l:0,q:"الزكاة هي الركن … من أركان الإسلام.",a:["الثالث","الأول","الخامس"],e:"الشهادتان، ثم الصلاة، ثم الزكاة."},{l:0,q:"لمن نعطي الزكاة؟",a:["للفقراء والمساكين والمحتاجين","للأغنياء","لأيّ أحدٍ نحبّه"],e:"الزكاة لمستحقّيها الذين ذكرهم الله."},{l:1,q:"كم نُخرج زكاةً من المال إذا بلغ النصاب ومرّ عليه عام؟",a:["ربع العُشر (٢٫٥٪)","نصف المال","المال كله"],e:"من كل أربعين واحد."},{l:1,q:"ما فائدة الزكاة؟",a:["تطهّر المال وتساعد المحتاجين","تُنقص المال بلا فائدة","للتفاخر بين الناس"],e:"الزكاة طهرةٌ وبركة وتراحم."},{l:2,q:"في أيّ سورةٍ ذُكرت مصارف الزكاة الثمانية؟",a:["سورة التوبة","سورة الفاتحة","سورة الإخلاص"],e:"في الآية ٦٠ من سورة التوبة."},{l:2,q:"مَن هو «ابن السبيل»؟",a:["المسافر الذي انقطع ماله","الغنيّ المسافر للنزهة","مَن يسكن بجوار الطريق"],e:"هو المسافر المنقطع عن بلده وماله."}],sawm:[{l:0,q:"في أيّ شهرٍ نصوم؟",a:["رمضان","شوال","رجب"],e:"صوم رمضان ركنٌ من أركان الإسلام."},{l:0,q:"متى يُفطر الصائم؟",a:["عند غروب الشمس","عند الظهر","عند منتصف الليل"],e:"نفطر إذا غربت الشمس."},{l:0,q:"ماذا نسمّي الأكل قبل الفجر في رمضان؟",a:["السَّحور","الإفطار","الغداء"],e:"السَّحور بركة."},{l:1,q:"متى يبدأ الصوم كل يوم؟",a:["من طلوع الفجر","من شروق الشمس","من الظهر"],e:"من طلوع الفجر إلى غروب الشمس."},{l:1,q:"على ماذا يُسنّ أن يُفطر الصائم؟",a:["على رُطَبٍ أو تمر، فإن لم يجد فماء","على الحلوى","على اللحم"],e:"هكذا كان يفطر النبي ﷺ."},{l:2,q:"مَن أكل أو شرب ناسيًا وهو صائم، فماذا يفعل؟",a:["يُتمّ صومه وصومه صحيح","يُفطر بقية اليوم","يصوم شهرًا آخر"],e:"قال ﷺ: «فليُتمَّ صومه، فإنما أطعمه الله وسقاه»."},{l:2,q:"ما الليلة التي هي خيرٌ من ألف شهر؟",a:["ليلة القدر","ليلة العيد","أول ليلة من رمضان"],e:"ليلة القدر في العشر الأواخر من رمضان."}],hajj:[{l:0,q:"أين يحجّ المسلمون؟",a:["في مكة المكرمة","في المدينة المنورة","في القدس"],e:"بيت الله الحرام في مكة."},{l:0,q:"كم شوطًا نطوف حول الكعبة؟",a:["سبعة أشواط","خمسة أشواط","ثلاثة أشواط"],e:"الطواف سبعة أشواط."},{l:0,q:"بين أيّ جبلين نسعى؟",a:["الصفا والمروة","أُحد وعرفة","النور وثور"],e:"السعي بين الصفا والمروة."},{l:1,q:"كم مرةً يجب الحج في العمر على المستطيع؟",a:["مرة واحدة","كل سنة","خمس مرات"],e:"الحج واجب مرة في العمر."},{l:1,q:"ما المنسك الذي قال فيه النبي ﷺ: «الحجُّ عرفة»؟",a:["الوقوف بعرفة","رمي الجمرات","المبيت بمِنى"],e:"الوقوف بعرفة أعظم أركان الحج."},{l:2,q:"في أيّ شهرٍ يكون الحج؟",a:["ذو الحجة","رمضان","محرَّم"],e:"مناسك الحج في شهر ذي الحجة."},{l:2,q:"بكم حصاةٍ تُرمى جمرة العقبة يوم العيد؟",a:["سبع حصيات","ثلاث حصيات","عشر حصيات"],e:"سبع حصيات، يكبّر مع كل حصاة."}],allah:[{l:0,q:"مَن خلقنا وخلق كل شيء؟",a:["الله","الناس","لا أحد"],e:"الله خالق كل شيء."},{l:0,q:"كم عدد أركان الإيمان؟",a:["ستة","خمسة","سبعة"],e:"أركان الإيمان ستة."},{l:0,q:"مَن الذي يرزقنا الطعام والماء؟",a:["الله الرزّاق","السوق","المطر وحده"],e:"الله هو الرزّاق."},{l:1,q:"ما اسم الله الذي يدلّ على أنه يرى كل شيء؟",a:["البصير","الرزّاق","الخالق"],e:"البصير: الذي يرى كل شيء."},{l:1,q:"ما اسم الله الذي يدلّ على أنه يسمع كل شيء؟",a:["السميع","الخالق","الرحيم"],e:"السميع: الذي يسمع كل شيء."},{l:2,q:"ما السورة التي تَعدِل ثلث القرآن؟",a:["سورة الإخلاص","سورة الفلق","سورة الكوثر"],e:"﴿قُلْ هُوَ اللَّهُ أَحَدٌ﴾ تعدل ثلث القرآن."},{l:2,q:"ما معنى توحيد الله؟",a:["إفراد الله بالعبادة فلا نعبد غيره","أن نعرف اسم الله فقط","أن نعبد الله وغيره"],e:"التوحيد: أن نعبد الله وحده لا شريك له."}],malaika:[{l:0,q:"من أيّ شيءٍ خلق الله الملائكة؟",a:["من نور","من نار","من طين"],e:"خُلقت الملائكة من نور."},{l:0,q:"هل تعصي الملائكةُ اللهَ؟",a:["لا، يطيعون الله دائمًا","نعم، أحيانًا"],e:"لا يعصون الله ما أمرهم."},{l:1,q:"مَن الملَك الذي نزل بالقرآن على النبي ﷺ؟",a:["جبريل عليه السلام","ميكائيل عليه السلام","إسرافيل عليه السلام"],e:"جبريل أمين الوحي."},{l:1,q:"ماذا يفعل الكرام الكاتبون؟",a:["يكتبون أعمالنا","يُنزلون المطر","ينفخون في الصور"],e:"يكتبون كل ما نعمل."},{l:2,q:"مَن الملَك الموكَّل بالنفخ في الصور؟",a:["إسرافيل عليه السلام","مالك عليه السلام","جبريل عليه السلام"],e:"إسرافيل موكَّل بالنفخ في الصور."},{l:2,q:"مَن خازن النار؟",a:["مالك عليه السلام","ميكائيل عليه السلام","إسرافيل عليه السلام"],e:"مالك خازن النار."}],kutub:[{l:0,q:"ما الكتاب الذي أنزله الله على نبيّنا محمد ﷺ؟",a:["القرآن الكريم","التوراة","الإنجيل"],e:"القرآن كلام الله المنزَّل على محمد ﷺ."},{l:0,q:"ما آخر الكتب المنزَّلة؟",a:["القرآن الكريم","الزَّبور","الإنجيل"],e:"القرآن آخر الكتب."},{l:1,q:"على مَن أُنزلت التوراة؟",a:["موسى عليه السلام","عيسى عليه السلام","داود عليه السلام"],e:"التوراة أُنزلت على موسى."},{l:1,q:"على مَن أُنزل الإنجيل؟",a:["عيسى عليه السلام","موسى عليه السلام","إبراهيم عليه السلام"],e:"الإنجيل أُنزل على عيسى."},{l:2,q:"ما الكتاب الذي أُنزل على داود عليه السلام؟",a:["الزَّبور","الصُّحف","التوراة"],e:"﴿وَآتَيْنَا دَاوُودَ زَبُورًا﴾."},{l:2,q:"كم عدد سور القرآن الكريم؟",a:["١١٤ سورة","١٠٠ سورة","٣٠ سورة"],e:"القرآن ١١٤ سورة في ٣٠ جزءًا."},{l:2,q:"ما الكتاب الذي تكفّل الله بحفظه من التحريف؟",a:["القرآن الكريم","التوراة","الإنجيل"],e:"﴿وَإِنَّا لَهُ لَحَافِظُونَ﴾."}],rusul:[{l:0,q:"مَن آخر الأنبياء والرسل؟",a:["محمد ﷺ","عيسى عليه السلام","موسى عليه السلام"],e:"محمد ﷺ خاتَم النبيّين."},{l:0,q:"إلى ماذا دعا جميع الرسل؟",a:["إلى عبادة الله وحده","إلى جمع المال","إلى اللهو واللعب"],e:"كل الرسل دعوا إلى التوحيد."},{l:1,q:"مَن النبيّ الذي صنع السفينة؟",a:["نوح عليه السلام","يوسف عليه السلام","يونس عليه السلام"],e:"نوح عليه السلام صنع السفينة بأمر الله."},{l:1,q:"مَن أول الرسل؟",a:["نوح عليه السلام","إبراهيم عليه السلام","موسى عليه السلام"],e:"نوح أول الرسل، وآدم أول الأنبياء."},{l:2,q:"مَن هم أولو العزم من الرسل؟",a:["نوح وإبراهيم وموسى وعيسى ومحمد","آدم ويوسف ويونس وداود وسليمان","هود وصالح ولوط وشعيب وأيوب"],e:"عليهم جميعًا الصلاة والسلام."},{l:2,q:"ما واجبنا نحو الرسل؟",a:["نؤمن بهم جميعًا ونحبّهم","نؤمن ببعضهم فقط","نعرف أسماءهم فقط"],e:"لا نفرّق بين أحدٍ من رسله."}],akhirah:[{l:0,q:"ما اليوم الذي يحاسب الله فيه الناس؟",a:["يوم القيامة","يوم الجمعة","يوم العيد"],e:"يوم القيامة هو اليوم الآخر."},{l:0,q:"ما جزاء المؤمنين الذين يعملون الصالحات؟",a:["الجنة","لا شيء"],e:"يدخلهم الله الجنة برحمته."},{l:1,q:"بماذا توزن الأعمال يوم القيامة؟",a:["بالميزان","بالكتاب","بالساعة"],e:"يضع الله الموازين القسط ليوم القيامة."},{l:1,q:"أيُّ هذه الأعمال يثقّل ميزان الحسنات؟",a:["برّ الوالدين","الكذب","الغش"],e:"برّ الوالدين من أحبّ الأعمال إلى الله."},{l:2,q:"ما معنى البعث؟",a:["إحياء الله الموتى يوم القيامة","النوم العميق","السفر البعيد"],e:"يبعث الله الناس من قبورهم للحساب."},{l:2,q:"ما الكلمتان الخفيفتان على اللسان الثقيلتان في الميزان؟",a:["سبحان الله وبحمده، سبحان الله العظيم","مرحبًا وأهلًا","نعم ولا"],e:"كما في الحديث المتفق عليه."}],qadar:[{l:0,q:"إذا أصابك خيرٌ فماذا تفعل؟",a:["أشكر الله","أتكبّر","لا أفعل شيئًا"],e:"الشكر يزيد النعم."},{l:0,q:"إذا أصابك ما تكره فماذا تفعل؟",a:["أصبر وأدعو الله","أغضب وأتسخّط"],e:"الصبر خيرٌ للمؤمن."},{l:1,q:"هل يعلم الله كل ما حدث وما سيحدث؟",a:["نعم، الله بكل شيء عليم","لا"],e:"علم الله محيطٌ بكل شيء."},{l:1,q:"ماذا يقول المؤمن إذا أصابه ما يكره؟",a:["قدَّر الله وما شاء فعل","لو أني فعلتُ كذا لكان كذا","هذا ظلم"],e:"كما علّمنا النبي ﷺ."},{l:2,q:"ما معنى الأخذ بالأسباب؟",a:["أن نعمل ونجتهد ثم نتوكّل على الله","أن نترك العمل وننتظر","أن نعتمد على أنفسنا فقط"],e:"نعمل ونتوكّل على الله."},{l:2,q:"ما مراتب الإيمان بالقدر؟",a:["العلم والكتابة والمشيئة والخلق","الصلاة والصوم والزكاة والحج","الصدق والأمانة والصبر والشكر"],e:"علم الله، وكتابته، ومشيئته، وخلقه."}]};function jp(s,t){let e=qv[s],i=[3,4,5][t],n=a=>Ae(e.filter(o=>o.l===a)),r=t===0?[...n(0),...n(1)]:t===1?[...n(1),...n(0),...n(2)]:[...n(2),...n(1),...n(0)];return Ae(r.slice(0,i))}var Gn=["«إنما الأعمال بالنيّات» — متفق عليه.","«الكلمة الطيبة صدقة» — متفق عليه.","«تبسُّمك في وجه أخيك لك صدقة» — رواه الترمذي.","«الطُّهور شطر الإيمان» — رواه مسلم.","«خيرُكم مَن تعلّم القرآن وعلّمه» — رواه البخاري.","«لا يؤمن أحدكم حتى يحبَّ لأخيه ما يحبُّ لنفسه» — متفق عليه.","«مَن سلك طريقًا يلتمس فيه علمًا سهّل الله له به طريقًا إلى الجنة» — رواه مسلم.","«المسلم مَن سلِم المسلمون من لسانه ويده» — متفق عليه.","«الدين النصيحة» — رواه مسلم.","«مِن حُسن إسلام المرء تركُه ما لا يعنيه» — رواه الترمذي.","«اتّقِ الله حيثما كنت، وأتبِع السيئةَ الحسنةَ تمحُها، وخالِق الناس بخُلقٍ حسن» — رواه الترمذي.","«الراحمون يرحمهم الرحمن» — رواه أبو داود والترمذي.","«وتُميط الأذى عن الطريق صدقة» — متفق عليه.","«أحبُّ الأعمال إلى الله أدومُها وإن قلّ» — متفق عليه.","«مَن لا يشكر الناس لا يشكر الله» — رواه أبو داود والترمذي.","القرآن الكريم ١١٤ سورة، أولها الفاتحة وآخرها الناس.","قبلة المسلمين: الكعبة المشرّفة في مكة المكرمة.","تحيّة الإسلام: السلام عليكم ورحمة الله وبركاته.","نقول «بسم الله» قبل الطعام، و«الحمد لله» بعده.","الشهور الهجرية اثنا عشر شهرًا، أولها محرَّم، وتاسعها رمضان، وآخرها ذو الحجة."];var Jp="./dist/recite/",$v=[[1,"الفاتحة"],[112,"الإخلاص"],[113,"الفلق"],[114,"الناس"]];function ro(s=()=>{},{prayer:t=!1}={}){let e=t,i=document.createElement("dialog");i.className="glass recite-dialog",i.setAttribute("aria-labelledby","recite-title"),i.innerHTML=`
    <header class="phead">
      <h2 class="ptitle" id="recite-title">${t?"القراءة في الصلاة":"ركن التسميع"}</h2>
      <button type="button" class="pclose" data-close aria-label="${t?"إغلاق تدريب الصلاة":"إغلاق ركن التسميع"}">✕</button>
    </header>
    <p data-instruction>${t?"بعد تكبيرة الإحرام نقرأ الفاتحة ونحن قائمون إن استطعنا. تدرّب على تسميعها هنا.":"اختر سورة وسمّعها من حفظك."}</p>
    <label class="recite-field">السورة
      <select autofocus>${$v.map(([k,nt])=>`<option value="${k}">${nt}</option>`).join("")}</select>
    </label>
    <details hidden>
      <summary>عرض نص السورة</summary>
      <p class="recite-text"></p>
    </details>
    <section class="recite-review" hidden aria-labelledby="recite-review-title">
      <h3 id="recite-review-title">الآيات المطلوب مراجعتها</h3>
      <p class="recite-text" data-review-text></p>
    </section>
    <label class="recite-field recite-level" hidden>مستوى صوت الميكروفون <meter min="0" max="1" value="0"></meter></label>
    <p class="recite-matched" hidden></p>
    <p class="recite-status" role="status"></p>
    <div class="btnrow">
      <button type="button" class="primary" data-load>تحميل محرك التسميع</button>
      <button type="button" class="primary" data-start hidden>ابدأ التسميع</button>
      <button type="button" class="primary" data-stop hidden>انتهيت</button>
      <button type="button" class="ghost" data-reset hidden>إعادة السورة من البداية</button>
      <button type="button" class="ghost" data-parent hidden>سمّعت لوالدي أو معلّمي</button>
      ${t?'<button type="button" class="ghost" data-continue>متابعة دون تسميع</button>':""}
    </div>
    <footer>يُحلَّل الصوت على جهازك دون حفظه أو إرساله. النتيجة تقريبية ولا تشمل التجويد. المحرّك <a href="https://tilawa.dev/" target="_blank" rel="noopener noreferrer">Tilawa</a>، والنموذج <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>. نص القرآن من <a href="https://tanzil.net/" target="_blank" rel="noopener noreferrer">مشروع تنزيل</a>.</footer>`;let n=i.querySelector("select"),r=i.querySelector("details"),a=i.querySelector(".recite-text"),o=i.querySelector('[role="status"]'),l=i.querySelector("[data-load]"),c=i.querySelector("[data-start]"),h=i.querySelector("[data-stop]"),u=i.querySelector("[data-parent]"),d=i.querySelector("[data-continue]"),f=i.querySelector("meter"),m=i.querySelector(".recite-matched"),x=i.querySelector(".recite-review"),p=x.querySelector("[data-review-text]"),g=i.querySelector("[data-reset]"),y=new AbortController,M=0,v,T,S,_;function b(k,nt){let Et=["loading","starting","listening","checking"].includes(k);n.disabled=e||Et,l.hidden=k!=="initial"&&k!=="loading",l.disabled=k==="loading",c.hidden=k!=="ready"||t&&!!S.passed,h.hidden=k!=="listening",u.hidden=k!=="ready"||!!S.passed||!S.parentOffered,f.parentElement.hidden=k!=="listening",k!=="listening"&&(m.hidden=!0),g.hidden=k!=="ready"||!!S.passed||!S.todo?.length,d&&(d.disabled=Et,d.textContent=e?S?.passed?"تابع إلى سورة قصيرة":"متابعة دون تسميع":S?.passed?"متابعة درس الصلاة":"متابعة الدرس دون تسميع"),o.textContent=nt}function P(){if(!T)return;let k=Number(n.value);S=new v.Challenge(k,T.counts(k)),r.open=!1,r.hidden=!1;let nt=T.words(k);a.textContent=nt.map((Et,Z)=>A(nt,Z+1)).join(" "),C(),c.textContent="ابدأ التسميع",b("ready","اضغط «ابدأ التسميع» ثم اسمح باستخدام الميكروفون.")}function A(k,nt){return`${k[nt-1].join(" ")} ﴿${rt(nt)}﴾`}function C(){let k=S.todo?.length&&!S.passed?S.next():null;if(x.hidden=!k,!k){p.textContent="";return}let nt=T.words(S.surah),Et=k.from===k.to?[k.to]:[k.from,k.to];p.textContent=Et.map(Z=>A(nt,Z)).join(" ")}async function N(){b("loading","جارٍ تحميل محرك التسميع…");try{let k=new URL(`${Jp}engine.js`,document.baseURI);if(!v&&M&&k.searchParams.set("retry",M),v??(v=await import(k.href)),y.signal.aborted)return;let nt=await v.createReciter(Jp,{signal:y.signal,onProgress:Et=>{i.open&&(o.textContent=Et<1?`تحميل النموذج ${rt(Math.round(Et*100))}٪`:"جارٍ تهيئة المحرك…")}});if(!i.open){await nt.dispose();return}T=nt,P(),c.focus()}catch(k){if(!i.open)return;console.error("Recitation engine failed to load",k),v||M++;let nt=v?k.message?.includes("onnxruntime")?"تعذّر تهيئة نموذج التعرّف في هذا المتصفح. جرّب فتح اللعبة في تبويب مستقل بمتصفح محدّث.":"تعذّر تحميل نموذج التعرّف. تحقّق من الاتصال ثم حاول مرة أخرى.":"تعذّر تنزيل ملفات المحرّك. تحقّق من الاتصال ثم حاول مرة أخرى.";b("initial",nt)}}function D(){let k=_;if(_=null,!!k){if(k.session?.dispose(),k.mic)return k.mic.stop().catch(console.error);k.prepared?.release()}}async function R(){if(_)return;S.passed&&P();let k={take:S.next(),samples:0,audibleSamples:0};_=k,f.value=0,m.hidden=!0,r.open=!1,b("starting","جارٍ تشغيل الميكروفون…");try{k.prepared=v.prepareMicrophone(),k.session=T.session(k.take,_t=>{if(_!==k||k.checking||!i.open||_t.type!=="position"||_t.state!=="locked")return;let Lt=_t.observed[0]?.word;Lt?.surah!==k.take.surah||Lt.ayah<k.take.from||Lt.ayah>k.take.to||Lt.ayah<=(k.lastAyah||0)||(k.lastAyah=Lt.ayah,m.textContent=`تعرّف المحرّك على قراءةٍ في الآية ${rt(Lt.ayah)}.`,m.hidden=!k.mic)});let nt=await T.listen(k.session,{prepared:k.prepared,onLevel:_t=>{_!==k||!i.open||(k.samples++,_t>-50&&k.audibleSamples++,f.value=Math.max(0,Math.min(1,(_t+60)/48)))},onError:_t=>{_!==k||!i.open||(console.error("Recitation audio processing failed",_t),D(),b("ready","تعذّرت معالجة الصوت. حاول مرة أخرى."))}});if(_!==k||!i.open){await nt.stop();return}k.mic=nt;let{from:Et,to:Z}=k.take,mt=S.todo?Et===Z?`أعد الآية ${rt(Z)}`:`أعد الآيتين ${rt(Et)} و${rt(Z)}`:"سمّع السورة كاملة";b("listening",`الميكروفون يعمل الآن. ${mt}، وانتظر لحظة بعد آخر آية ثم اضغط «انتهيت».`),m.hidden=!k.lastAyah,h.focus()}catch(nt){if(_!==k||!i.open)return;D(),S.apply({heard:!1});let Et=nt.reason==="denied"||nt.name==="NotAllowedError";b("ready",Et?"اسمح باستخدام الميكروفون في إعدادات الموقع ثم حاول مرة أخرى.":"تعذّر تشغيل الميكروفون. تأكد من توصيله ثم حاول مرة أخرى.")}}async function U(){let k=_;if(k?.mic){k.checking=!0,b("checking","جارٍ التحقّق من التسميع…");try{if(await k.mic.stop(),_!==k||!i.open)return;_=null;let nt=S.apply(k.take.verdict());C(),c.textContent=nt==="passed"?"سمّع مرة أخرى":"حاول مرة أخرى";let Et=nt==="passed"?"ما شاء الله! أتممت تسميع السورة.":nt==="silence"?O(k):`يحتاج المحرّك إلى سماع الآية ${rt(S.todo[0])} مرة أخرى. راجع النص المبيّن ثم ابدأ الإعادة.`;b("ready",Et),(t&&nt==="passed"?d:c).focus()}catch(nt){if(_!==k||!i.open)return;console.error("Recitation could not finish",nt),D(),b("ready","تعذّر إكمال المحاولة. حاول مرة أخرى.")}}}function O({samples:k,audibleSamples:nt}){return k?nt<3?"إشارة الميكروفون ضعيفة جدًا. اقترب منه وتحقّق من أن مؤشر الصوت يتحرّك أثناء القراءة.":"وصل الصوت إلى الميكروفون، لكن المحرّك لم يتعرّف على القراءة. تأكّد من السورة المختارة وابدأ بعد ظهور رسالة تشغيل الميكروفون.":"لم تصل إشارة من الميكروفون. تحقّق من جهاز الإدخال وإعدادات الموقع ثم حاول مرة أخرى."}function B(){!document.hidden||!_||(D(),b("ready","توقّف الميكروفون عند مغادرة الصفحة. ابدأ مجددًا عندما تكون جاهزًا."))}i.addEventListener("keydown",k=>k.stopPropagation()),i.addEventListener("close",()=>{y.abort();let k=D();document.removeEventListener("visibilitychange",B),T&&Promise.resolve(k).then(()=>T.dispose()).catch(console.error),i.remove(),s()},{once:!0}),document.addEventListener("visibilitychange",B),i.querySelector("[data-close]").onclick=()=>i.close(),l.onclick=N,c.onclick=R,h.onclick=U,g.onclick=()=>{P(),c.focus()},n.onchange=P,u.onclick=()=>{S.confirmByParent(),C(),c.textContent="سمّع مرة أخرى",b("ready","أتممت التسميع مع والدك أو معلّمك."),(d||c).focus()};let V=(document.permissionsPolicy||document.featurePolicy)?.allowsFeature("microphone")===!1,G=!V&&isSecureContext&&location.protocol!=="file:"&&!!navigator.mediaDevices?.getUserMedia,J=V?"الميكروفون محجوب داخل هذه المعاينة. افتح رابط اللعبة في تبويب مستقل.":G?"يحتاج أول تحميل إلى نحو ٤٠ ميغابايت.":"يحتاج التسميع إلى متصفح يدعم الميكروفون ورابط آمن (HTTPS أو localhost).";return d&&(d.onclick=()=>{if(!e){i.close();return}e=!1,i.querySelector("[data-instruction]").textContent="في الركعتين الأوليين يمكن قراءة سورة قصيرة بعد الفاتحة. اختر سورة للتدرّب عليها قبل الركوع.",n.options[0].remove(),n.value="112",T?P():(b("initial",J),l.disabled=!G),n.focus()}),b("initial",J),l.disabled=!G,document.body.append(i),i.showModal(),i}var It=(s,t=document)=>t.querySelector(s),Ce=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Yv=`<svg viewBox="0 0 64 84" xmlns="http://www.w3.org/2000/svg">
<circle cx="32" cy="8" r="5" fill="none" stroke="#e9b949" stroke-width="3"/>
<path d="M20 27 L32 12 L44 27 Z" fill="#e9b949"/><rect x="17" y="26" width="30" height="5" rx="2" fill="#b8862a"/>
<path d="M19 31 H45 L49 60 H15 Z" fill="#ffe7a8" stroke="#b8862a" stroke-width="3"/>
<path d="M32 31 V60 M24 31 L21 60 M40 31 L43 60" stroke="#b8862a" stroke-width="2"/>
<ellipse cx="32" cy="47" rx="6" ry="9" fill="#fffbe6"/>
<rect x="13" y="60" width="38" height="6" rx="2" fill="#b8862a"/><path d="M24 66 H40 L36 77 H28 Z" fill="#e9b949"/></svg>`,Zv=`
<div id="hud" class="hide">
  <div id="topbar">
    <div id="progress" title="تقدّمك">
      <div class="prow"><span class="plabel">${Tt.progressGroups[0].label}</span><span class="chips" id="chips-g1"></span></div>
      <div class="prow"><span class="plabel">${Tt.progressGroups[1]?Tt.progressGroups[1].label:""}</span><span class="chips" id="chips-g2"></span></div>
      <div id="starcount"></div>
    </div>
    <div id="objective" class="empty"><div class="ot"></div><div class="os"></div></div>
    <div id="hudbtns">
      <button data-act="pause" title="القائمة">☰</button>
      <button data-act="map" title="الخريطة (M)">🗺️</button>
      <button data-act="journal" title="كتاب المعرفة (J)">📖</button>
      <button data-act="sound" title="الصوت">🔊</button>
      <button class="hide" data-act="fly" title="الطيران (F)" aria-label="الطيران" aria-pressed="false">🪽</button>
    </div>
  </div>
  <div id="stagebar" class="hide"><span id="stagename"></span><span id="counter" class="chip hide"></span><span id="timer" class="chip hide"></span><button id="quitstage">خروج من التحدّي ✕</button></div>
  <div id="nav" class="hide"><div class="arrow"></div><span></span></div>
  <div id="meter" class="hide"><div class="zone"></div><div class="needle"></div></div>
  <div id="prompt" class="hide"></div>
  <div id="minimap" title="الخريطة"><canvas width="168" height="168"></canvas></div>
  <div id="toasts"></div>
  <div id="touch" class="hide">
    <div id="joy"><i></i></div>
    <button id="tb-jump" aria-label="القفز">⤒</button><button id="tb-down" class="hide" aria-label="النزول">↓</button><button id="tb-act">✋</button><button id="tb-run">⚡</button>
  </div>
</div>
<div id="bannerwrap"></div>
<div id="dialog" class="hide"><div class="dlg glass">
  <div class="avatar">${Yv}</div>
  <div class="dbody"><div class="dname">${Tt.companionName}</div><div class="dtext"></div><div class="dref"></div></div>
  <button class="dnext">التالي ◀</button>
</div></div>
<div id="panelwrap" class="hide"><div id="panel" class="glass"></div></div>
<div id="fade"></div>`,Xc=class{constructor(t){this.g=t,this.root=document.getElementById("ui");for(let[r,a]of Object.entries(Tt.ui.vars))document.documentElement.style.setProperty(r,a);document.title=`${Tt.title} — ${Tt.subtitle}`,this.root.innerHTML=Zv,this.hud=It("#hud"),this.dialogEl=It("#dialog"),this.wrap=It("#panelwrap"),this.panel=It("#panel"),this.modalCount=0,this.lockT=0,this.keyHandler=null,this._toastN=0,this.mm=It("#minimap canvas").getContext("2d",{willReadFrequently:!0}),It("#hudbtns").addEventListener("click",r=>{let a=r.target.closest("button");a&&(this.g.audio.sfx.ui(),this.g.hudAction(a.dataset.act))}),It("#minimap").addEventListener("click",()=>this.g.hudAction("map")),It("#quitstage").addEventListener("click",()=>this.g.quitStage()),It("#prompt").addEventListener("click",()=>this.g.input.press("interact"));let e=(r,a)=>It(r).addEventListener("pointerdown",o=>{o.preventDefault(),a()}),i=(r,a)=>{let o=It(r),l=null;o.addEventListener("pointerdown",h=>{l===null&&(h.preventDefault(),l=h.pointerId,o.setPointerCapture(l),this.g.input.held.add(a),this.g.input.press(a))});let c=h=>{l===h.pointerId&&(l=null,this.g.input.held.delete(a))};for(let h of["pointerup","pointercancel","lostpointercapture"])o.addEventListener(h,c);window.addEventListener("blur",()=>{l=null})};i("#tb-jump","jump"),i("#tb-down","descend"),e("#tb-act",()=>this.g.input.press("interact")),e("#tb-run",()=>{this.g.input.sprintToggle=!this.g.input.sprintToggle,It("#tb-run").classList.toggle("on",this.g.input.sprintToggle)}),window.addEventListener("keydown",r=>{this.keyHandler&&!(r.target&&r.target.tagName==="INPUT")&&this.keyHandler(r)});let n=r=>_e.filter(a=>Re[a].kind===r).map((a,o)=>`<span class="chipc ${r}" data-id="${a}" title="${Re[a].title}">${rt(o+1)}</span>`).join("");It("#chips-g1").innerHTML=n(Tt.progressGroups[0].kind),It("#chips-g2").innerHTML=Tt.progressGroups[1]?n(Tt.progressGroups[1].kind):""}get busy(){return this.modalCount>0||performance.now()<this.lockT}_open(){this.modalCount++}_close(){this.modalCount=Math.max(0,this.modalCount-1),this.lockT=performance.now()+260,this.keyHandler=null}name(t){return String(t).replace(/\{name\}/g,this.g.save.name||"صديقي")}showHud(t){this.hud.classList.toggle("hide",!t)}setTouch(){this.hud.classList.add("touch"),It("#touch").classList.remove("hide")}setFlight(t,e){let i=t?e?"flying":"ground":"hidden";if(this.flightState===i)return;this.flightState=i;let n=It('[data-act="fly"]',this.hud),r=It("#tb-jump");n.classList.toggle("hide",!t),n.setAttribute("aria-pressed",String(e)),n.title=e?"الهبوط (F)":"الطيران (F)",n.textContent=e?"↓":"🪽",r.textContent=e?"↑":"⤒",r.setAttribute("aria-label",e?"الصعود":"القفز"),It("#tb-down").classList.toggle("hide",!e)}joy(t,e,i,n,r){let a=It("#joy");a.style.display=t?"block":"none",t&&(a.style.left=e+"px",a.style.top=i+"px",a.firstElementChild.style.transform=`translate(${n*40}px,${-r*40}px)`)}setObjective(t,e=""){let i=(t||"")+"|"+(e||"");if(i===this._obj)return;this._obj=i;let n=It("#objective");n.classList.toggle("empty",!t),It(".ot",n).textContent=t||"",It(".os",n).textContent=e||""}setPrompt(t,e=!1){let i=It("#prompt");if(!t){this._prompt&&(i.classList.add("hide"),this._prompt=null);return}this._prompt!==t&&(this._prompt=t,i.classList.remove("hide"),i.classList.toggle("locked",e),i.innerHTML=Ce(t)+(e?"":"<kbd>E</kbd>"))}setStage(t){It("#stagebar").classList.toggle("hide",!t),It("#stagename").textContent=t||"",t||(this.setCounter(null),this.setTimer(null),this.setMeter(null))}setCounter(t){let e=It("#counter");e.classList.toggle("hide",!t),t&&e.textContent!==t&&(e.textContent=t)}setTimer(t){let e=It("#timer");if(e.classList.toggle("hide",t==null),t!=null){let i=Math.max(0,Math.ceil(t)),n="⏳ "+rt(i);e.textContent!==n&&(e.textContent=n),e.classList.toggle("low",i<=5)}}setMeter(t,e=.4,i=.6){let n=It("#meter");n.classList.toggle("hide",t==null),t!=null&&(It(".zone",n).style.left=e*100+"%",It(".zone",n).style.width=(i-e)*100+"%",It(".needle",n).style.left=t*100+"%")}setNav(t,e){let i=It("#nav");i.classList.toggle("hide",t===null),t!==null&&(It(".arrow",i).style.transform=`rotate(${t}rad)`,It("span",i).textContent=rt(Math.round(e))+" م")}toast(t,e="info",i=3.2){let n=It("#toasts");for(;n.children.length>=3;)n.firstElementChild.remove();let r=document.createElement("div");r.className="toast "+e,r.textContent=this.name(t),n.appendChild(r),setTimeout(()=>{r.classList.add("out"),setTimeout(()=>r.remove(),420)},i*1e3)}banner(t,e=""){let i=It("#bannerwrap");i.innerHTML=`<div id="banner"><h2>${Ce(t)}</h2><p>${Ce(e)}</p></div>`,clearTimeout(this._bt),this._bt=setTimeout(()=>i.innerHTML="",3700)}fade(t,e=.5){let i=It("#fade");return i.style.transitionDuration=e+"s",i.classList.toggle("on",t),new Promise(n=>setTimeout(n,e*1e3+30))}updateProgress(){let t=this.g.save,e=this.g.nextStageId(),i=0;for(let n of _e){let r=this.root.querySelector(`.chipc[data-id="${n}"]`);r.classList.toggle("on",!!t.stars[n]),r.classList.toggle("next",n===e),i+=t.stars[n]||0}It("#starcount").innerHTML=`⭐ ${rt(i)} / ${rt(_e.length*3)} &nbsp; 💎 ${rt(t.pearls.length)} / ${rt(Gn.length)}`,It('#hudbtns [data-act="sound"]').textContent=t.sound?"🔊":"🔇"}drawMinimap(){let t=this.mm,e=168,i=this.g;t.clearRect(0,0,e,e),t.drawImage(i.world.mapCanvas,0,0,e,e);let n=i.nextStageId();for(let l of _e){let c=Fe[l],[h,u]=Cr(c.x,c.z);t.beginPath(),t.arc(h*e,u*e,l===n?5:3.5,0,7),t.fillStyle=i.save.stars[l]?"#3ecf7a":l===n?"#ffd45a":"#9aa3b5",t.fill(),t.lineWidth=1.5,t.strokeStyle="#0b1b3a",t.stroke()}if(i.navTarget){let[l,c]=Cr(i.navTarget.x,i.navTarget.z);t.beginPath(),t.arc(l*e,c*e,7+Math.sin(performance.now()/200)*2,0,7),t.strokeStyle="#fff",t.lineWidth=2,t.stroke()}let r=i.player,[a,o]=Cr(r.pos.x,r.pos.z);t.save(),t.translate(a*e,o*e),t.rotate(Math.PI-r.yaw),t.beginPath(),t.moveTo(0,-8),t.lineTo(6,6),t.lineTo(0,2.5),t.lineTo(-6,6),t.closePath(),t.fillStyle="#ff5a4a",t.fill(),t.strokeStyle="#fff",t.lineWidth=1.5,t.stroke(),t.restore()}showPanel(t,e=""){return this.wrap.classList.contains("hide")&&this._open(),this.panel.className="glass "+e,this.wrap.className=e.includes("menu")?"menuwrap":"",this.panel.innerHTML=t,this.panel.scrollTop=0,this.panel}hidePanel(){this.wrap.classList.contains("hide")||(this.wrap.classList.add("hide"),this.panel.innerHTML="",this._close())}closeAll(){this.recitation?.close(),clearInterval(this._tw),this.wrap.classList.add("hide"),this.panel.innerHTML="",this.dialogEl.classList.add("hide"),this.modalCount=0,this.keyHandler=null,this.lockT=performance.now()+260}dialog(t){return new Promise(e=>{let i=this.dialogEl,n=It(".dtext",i),r=It(".dref",i),a=It(".dnext",i),o=-1,l="",c=0,h=!1;this._open(),i.classList.remove("hide");let u=()=>{clearInterval(this._tw),h=!1,n.textContent=l},d=()=>{let m=t[o];a.textContent=o===t.length-1?"هيا ◀":"التالي ◀",typeof m=="string"?(n.className="dtext",r.textContent="",l=this.name(m),c=0,h=!0,n.textContent="",clearInterval(this._tw),this._tw=setInterval(()=>{c+=2,n.textContent=l.slice(0,c),c>=l.length&&u()},22)):(clearInterval(this._tw),h=!1,n.className="dtext holy",n.textContent=m.ayah?`﴿ ${m.ayah} ﴾`:`« ${m.hadith} »`,r.textContent=m.ref||"",this.g.audio.sfx.pop())},f=()=>{if(h){u();return}if(this.g.audio.sfx.ui(),o++,o>=t.length){clearInterval(this._tw),i.classList.add("hide"),i.onclick=null,this._close(),e();return}d()};i.onclick=f,this.keyHandler=m=>{["Enter","NumpadEnter","Space","KeyE"].includes(m.code)&&(m.preventDefault(),f())},f()})}quiz(t,{title:e="اختبار قصير"}={}){return new Promise(i=>{let n=0,r=0,a=()=>{let o=t[n],l=Ae(o.a.map((x,p)=>({t:x,ok:p===0}))),c=this.showPanel(`
          <div class="phead"><span class="ptitle">${Ce(e)}</span>${t.length>1?`<span class="pstep">السؤال ${rt(n+1)} من ${rt(t.length)}</span>`:""}</div>
          <div class="qtext">${Ce(o.q)}</div>
          <div class="opts">${l.map((x,p)=>`<button class="opt" data-k="${p}"><span class="k">${rt(p+1)}</span><span>${Ce(x.t)}</span></button>`).join("")}</div>
          <div class="explain hide"></div>
          <div class="btnrow"><button class="primary next hide">${n===t.length-1?"تمّ ✔":"التالي ◀"}</button></div>`),h=!1,u=!1,d=[...c.querySelectorAll(".opt")],f=x=>{let p=d[x];if(!(!p||p.disabled||u))if(l[x].ok){u=!0,p.classList.add("ok"),d.forEach(y=>y.disabled=!0);let g=It(".explain",c);g.classList.remove("hide"),g.textContent="✔ "+(o.e||"إجابة صحيحة!"),It(".next",c).classList.remove("hide"),this.g.audio.sfx.correct()}else p.classList.add("bad"),p.disabled=!0,h||(h=!0,r++),this.g.audio.sfx.wrong()},m=()=>{u&&(this.g.audio.sfx.ui(),n++,n<t.length?a():(this.hidePanel(),i(r)))};d.forEach((x,p)=>x.onclick=()=>f(p)),It(".next",c).onclick=m,this.keyHandler=x=>{let p=/^(Digit|Numpad)([1-4])$/.exec(x.code);p?f(+p[2]-1):["Enter","NumpadEnter","Space"].includes(x.code)&&(x.preventDefault(),m())}};a()})}order(t,e,i="اضغط على الخطوات بالترتيب الصحيح"){return new Promise(n=>{let r=Ae(e.map((h,u)=>({t:h,k:u}))),a=this.showPanel(`<div class="phead"><span class="ptitle">${Ce(t)}</span><span class="pstep"></span></div>
        <p class="hint">${Ce(i)}</p><div class="seq"></div>
        <div class="pool">${r.map(h=>`<button class="it" data-k="${h.k}">${Ce(h.t)}</button>`).join("")}</div>`),o=0,l=0,c=()=>It(".pstep",a).textContent=`${rt(o)} / ${rt(e.length)}`;c(),It(".pool",a).onclick=h=>{let u=h.target.closest(".it");if(u)if(+u.dataset.k===o){let d=document.createElement("div");d.className="it",d.innerHTML=`<b>${rt(o+1)}</b><span>${Ce(e[o])}</span>`,It(".seq",a).appendChild(d),u.remove(),o++,c(),this.g.audio.sfx.pop(),o===e.length&&(this.g.audio.sfx.correct(),setTimeout(()=>{this.hidePanel(),n(l)},1100))}else l++,this.g.audio.sfx.wrong(),u.classList.remove("shake"),u.offsetWidth,u.classList.add("shake")}})}match(t,e,i="اختر الاسم ثم اضغط على معناه"){return new Promise(n=>{let r=Ae(e.map((u,d)=>({t:u[0],k:d}))),a=Ae(e.map((u,d)=>({t:u[1],k:d}))),o=this.showPanel(`<div class="phead"><span class="ptitle">${Ce(t)}</span></div><p class="hint">${Ce(i)}</p>
        <div class="match"><div class="mcol a">${r.map(u=>`<button class="it" data-k="${u.k}">${Ce(u.t)}</button>`).join("")}</div>
        <div class="mcol b">${a.map(u=>`<button class="it" data-k="${u.k}">${Ce(u.t)}</button>`).join("")}</div></div>`),l=null,c=0,h=0;It(".match",o).onclick=u=>{let d=u.target.closest(".it");if(!(!d||d.disabled)){if(d.parentElement.classList.contains("a"))o.querySelectorAll(".mcol.a .sel").forEach(f=>f.classList.remove("sel")),l=d,d.classList.add("sel"),this.g.audio.sfx.ui();else if(l)if(l.dataset.k===d.dataset.k){for(let f of[l,d])f.classList.remove("sel"),f.classList.add("done"),f.disabled=!0;l=null,c++,this.g.audio.sfx.correct(),c===e.length&&setTimeout(()=>{this.hidePanel(),n(h)},1e3)}else h++,this.g.audio.sfx.wrong(),d.classList.remove("shake"),d.offsetWidth,d.classList.add("shake")}}})}result({id:t,stars:e,isNewBest:i}){return new Promise(n=>{let r=Re[t],a=e===3?"ممتاز! بارك الله فيك 🌟":e===2?"أحسنت! عملٌ جميل":"جيد! أعد المرحلة لتجمع نجومًا أكثر",o=this.showPanel(`<div class="result">
        <div class="rtitle">أتممتَ ${Ce(r.full)}</div>
        <div class="stars"><span>★</span><span>★</span><span>★</span></div>
        <div class="rmsg">${a}</div>
        <div class="learned"><h4>تعلّمتَ اليوم:</h4><ul>${Wu[t].map(c=>`<li>${Ce(c)}</li>`).join("")}</ul></div>
        <div class="btnrow"><button class="primary" data-r="next">متابعة الرحلة ◀</button><button class="ghost" data-r="replay">إعادة المرحلة ↻</button></div></div>`);o.querySelectorAll(".stars span").forEach((c,h)=>{h<e&&setTimeout(()=>{c.classList.add("on"),this.g.audio.sfx.pop()},350+h*380)});let l=c=>{this.hidePanel(),n(c)};o.querySelector(".btnrow").onclick=c=>{let h=c.target.closest("button");h&&l(h.dataset.r)},this.keyHandler=c=>{["Enter","NumpadEnter"].includes(c.code)&&l("next")}})}openRecitation(t){return this.recitation?this.recitationDone:(this.g.audio.setEnabled(!1),this.recitationDone=new Promise(e=>{this.recitation=ro(()=>{this.recitation=null,this.g.audio.setEnabled(this.g.save.sound),e()},t)}),this.recitationDone)}mainMenu(){return new Promise(t=>{let e=this.g.save,i=Object.keys(e.stars).length>0||e.seenIntro,n=this.showPanel(`
        <div class="mtitle"><div class="bism">${Tt.menuTop}</div><h1>${Tt.title}</h1><h3>${Tt.menuSubtitle}</h3></div>
        <div class="field"><label>ما اسمك؟</label><input type="text" id="pname" maxlength="16" placeholder="اكتب اسمك هنا" value="${Ce(e.name||"")}"></div>
        <div class="field"><label>اختر شخصيتك</label><div class="seg" id="pkind"><button data-v="boy">ولد</button><button data-v="girl">بنت</button></div></div>
        <div class="field"><label>مستوى الصعوبة</label><div class="seg" id="pdiff">
          <button data-v="0">مبتدئ<small>٥ – ٧ سنوات</small></button><button data-v="1">متوسط<small>٨ – ١٠ سنوات</small></button><button data-v="2">متقدّم<small>١١ سنة فأكثر</small></button></div></div>
        <button class="primary big" id="mstart">${i?"متابعة الرحلة ◀":"ابدأ الرحلة ◀"}</button>
        <div class="mrow">${Tt.features.recite?'<button class="ghost" id="mrecite">ركن التسميع</button>':""}<button class="ghost" id="mhow">كيف ألعب؟</button><button class="ghost" id="mset">الإعدادات</button>${i?'<button class="ghost danger" id="mreset">بداية جديدة</button>':""}</div>`,"menu"),r=e.kind||"boy",a=e.diff??0,o=(u,d,f)=>{let m=It(u,n),x=()=>m.querySelectorAll("button").forEach(p=>p.classList.toggle("on",p.dataset.v===String(d())));m.onclick=p=>{let g=p.target.closest("button");g&&(f(g.dataset.v),x(),this.g.audio.init(),this.g.audio.sfx.ui())},x()};o("#pkind",()=>r,u=>{r=u,this.g.previewKind(u)}),o("#pdiff",()=>a,u=>a=+u);let l=u=>{let d=It("#pname",n).value.trim().slice(0,16);this.hidePanel(),t({name:d,kind:r,diff:a,fresh:u})};It("#mstart",n).onclick=()=>l(!1);let c=It("#mrecite",n);c&&(c.onclick=()=>this.openRecitation()),It("#mhow",n).onclick=async()=>{let u={name:It("#pname",n).value};await this.howTo(),e.name=u.name,t(await this.mainMenu())},It("#mset",n).onclick=async()=>{e.name=It("#pname",n).value,e.kind=r,e.diff=a,await this.settings(),t(await this.mainMenu())};let h=It("#mreset",n);h&&(h.onclick=()=>{h.dataset.sure?l(!0):(h.dataset.sure=1,h.textContent="اضغط مرة أخرى للتأكيد: سيُمسح التقدّم")})})}simple(t,e,i=""){return new Promise(n=>{let r=this.showPanel(`<div class="phead"><span class="ptitle">${t}</span><button class="pclose">✕</button></div>${e}`,i),a=o=>{this.hidePanel(),n(o)};It(".pclose",r).onclick=()=>a(null),this.keyHandler=o=>{o.code==="Escape"&&a(null)},this._fin=a})}howTo(){return this.simple("كيف ألعب؟",`<ul class="howto">
      <li>تحرّك بـ <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> أو الأسهم، واركض بـ <kbd>Shift</kbd>.</li>
      <li>اقفز بـ <kbd>المسافة</kbd>، وتفاعل بـ <kbd>E</kbd>.</li>
      <li>اسحب الفأرة لتدير الكاميرا، وقرّب أو أبعد بالعجلة.</li>
      <li>على الهاتف: عصا التحكم يسار الشاشة، واسحب يمينها لتدير الكاميرا.</li>
      <li>أثناء التجوّل، اضغط <kbd>F</kbd> أو زر 🪽 للطيران. اصعد بـ <kbd>المسافة</kbd> وانزل بـ <kbd>C</kbd>، أو اضغط باستمرار على ↑ و↓ باللمس. اضغط زر الطيران مرة أخرى للهبوط.</li>
      <li>${Tt.companionHelp}</li>
      <li>أكمل كل مرحلة لتضيء عمودها في ${Tt.plazaName}، واجمع ⭐ النجوم و💎 لآلئ المعرفة.</li>
      <li>الخريطة <kbd>M</kbd> • كتاب المعرفة <kbd>J</kbd> • القائمة <kbd>Esc</kbd></li></ul>`)}settings(){let t=this.g.save,e=this.simple("الإعدادات",`
      <div class="field"><label>جودة الرسوم</label><div class="seg" data-key="quality"><button data-v="0">منخفضة</button><button data-v="1">متوسطة</button><button data-v="2">عالية</button></div></div>
      <div class="field"><label>الصوت</label><div class="seg" data-key="sound"><button data-v="1">مفعَّل 🔊</button><button data-v="0">صامت 🔇</button></div></div>
      <div class="field"><label>مستوى الصعوبة</label><div class="seg" data-key="diff"><button data-v="0">مبتدئ</button><button data-v="1">متوسط</button><button data-v="2">متقدّم</button></div></div>
      <div class="btnrow"><button class="primary" id="sok">حفظ ✔</button></div>`),i=this.panel,n={quality:()=>t.quality,sound:()=>t.sound?1:0,diff:()=>t.diff};return i.querySelectorAll(".seg").forEach(r=>{let a=r.dataset.key,o=()=>r.querySelectorAll("button").forEach(l=>l.classList.toggle("on",l.dataset.v===String(n[a]())));r.onclick=l=>{let c=l.target.closest("button");c&&(a==="sound"?t.sound=c.dataset.v==="1":t[a]=+c.dataset.v,this.g.applySettings(),o(),this.g.audio.sfx.ui())},o()}),It("#sok",i).onclick=()=>this._fin(null),e}pause(){let t=this.simple("استراحة",`<div class="menulist">
      <button class="primary" data-a="resume">متابعة اللعب ◀</button>
      <button class="ghost" data-a="map">🗺️ الخريطة والمراحل</button>
      <button class="ghost" data-a="journal">📖 كتاب المعرفة</button>
      ${Tt.features.recite?'<button class="ghost" data-a="recite">ركن التسميع</button>':""}
      <button class="ghost" data-a="settings">⚙️ الإعدادات</button>
      <button class="ghost" data-a="how">❔ كيف ألعب؟</button>
      <button class="ghost danger" data-a="menu">الخروج إلى القائمة الرئيسية</button></div>`,"menu");return this.panel.querySelector(".menulist").onclick=e=>{let i=e.target.closest("button");i?.dataset.a==="recite"?this.openRecitation():i&&this._fin(i.dataset.a)},t}map(){let t=this.g,e=t.save,i=t.nextStageId(),n=(f,m)=>{let x=Re[f],p=e.stars[f]||0,g=t.isUnlocked(f);return`<div class="strow ${g?"":"locked"}"><span class="n">${rt(m+1)}</span><span>${x.icon}</span>
        <span class="tt">${Ce(x.title)}<small>${Ce(x.place)}</small></span>
        <span class="ss">${g?"★".repeat(p)+"☆".repeat(3-p):"🔒"}</span>
        ${g?`<button data-go="${f}">${f===i?"اذهب":"انتقال"}</button>`:""}</div>`},r=Tt.progressGroups.map(f=>{let m=_e.filter(x=>Re[x].kind===f.kind);return m.length?`<h4>${f.heading}</h4>${m.map(n).join("")}`:""}).join(""),a=this.simple(`خريطة ${Tt.title}`,`<div class="mapgrid">
      <div class="mapimg"><canvas width="400" height="400"></canvas></div>
      <div class="stlist">${r}
        <div class="strow"><span>🏛️</span><span class="tt">${Tt.plazaName}<small>مركز الجزيرة</small></span><button data-go="plaza">انتقال</button></div></div></div>`,"wide"),o=this.panel.querySelector("canvas"),l=o.getContext("2d",{willReadFrequently:!0}),c=400;l.drawImage(t.world.mapCanvas,0,0,c,c),l.font="900 13px Cairo, sans-serif",l.textAlign="center",l.direction="rtl";let h={};_e.forEach(f=>{let m=Fe[f],[x,p]=Cr(m.x,m.z),g=Re[f];l.beginPath(),l.arc(x*c,p*c,6,0,7),l.fillStyle=e.stars[f]?"#3ecf7a":f===i?"#ffd45a":"#9aa3b5",l.fill(),l.lineWidth=2,l.strokeStyle="#0b1b3a",l.stroke(),h[g.place]||(h[g.place]=1,l.lineWidth=4,l.strokeStyle="rgba(8,20,48,.9)",l.strokeText(g.place,x*c,p*c-12),l.fillStyle="#fff",l.fillText(g.place,x*c,p*c-12))});let[u,d]=Cr(t.player.pos.x,t.player.pos.z);return l.beginPath(),l.arc(u*c,d*c,7,0,7),l.fillStyle="#ff5a4a",l.fill(),l.strokeStyle="#fff",l.lineWidth=2.5,l.stroke(),this.panel.querySelector(".stlist").onclick=f=>{let m=f.target.closest("button[data-go]");m&&this._fin(m.dataset.go)},a}journal(){let t=this.g.save,e=r=>t.stars[r]?`<div class="jcard"><b>${Re[r].icon} ${Ce(Re[r].full)}</b><ul>${Wu[r].map(a=>`<li>${Ce(a)}</li>`).join("")}</ul></div>`:`<div class="jcard locked"><b>🔒 ${Ce(Re[r].full)}</b></div>`,i=Tt.progressGroups.map(r=>{let a=_e.filter(o=>Re[o].kind===r.kind);return a.length?`<div class="jsec"><h4>${r.label}</h4>${a.map(e).join("")}</div>`:""}).join(""),n=t.pearls.length?t.pearls.map(r=>`<div class="pearl">💎 ${Ce(Gn[r])}</div>`).join(""):'<div class="jcard locked">ابحث عن اللآلئ الزرقاء المضيئة في أرجاء الجزيرة!</div>';return this.simple("📖 كتاب المعرفة",`
      ${i}
      <div class="jsec"><h4>لآلئ المعرفة (${rt(t.pearls.length)} / ${rt(Gn.length)})</h4>${n}</div>`,"wide")}certificate(){let t=this.g.save,e=_e.reduce((n,r)=>n+(t.stars[r]||0),0),i=this.simple("🎉 مبارك!",`<div class="cert">
      <h2>${Tt.certificate.title}</h2>
      <p>نشهد بأنّ البطل / البطلة</p>
      <div class="cname">${Ce(t.name||Tt.heroName)}</div>
      <p>${Tt.certificate.body}</p>
      <div class="cst">${"★".repeat(Math.round(e/_e.length))}</div>
      <p>مجموع النجوم: ${rt(e)} من ${rt(_e.length*3)} &nbsp;•&nbsp; لآلئ المعرفة: ${rt(t.pearls.length)} من ${rt(Gn.length)}</p>
      <p>${Tt.certificate.closing}</p></div>
      <div class="btnrow"><button class="primary" id="cok">متابعة اللعب ◀</button><button class="ghost" id="cprint">🖨️ طباعة الشهادة</button></div>`,"wide");return It("#cok",this.panel).onclick=()=>this._fin(null),It("#cprint",this.panel).onclick=()=>window.print(),i}};var Xu=new Error("stage-abort"),vn=class{constructor(t,e){this.g=t,this.id=e,this.diff=t.save.diff,this.mistakes=0,this.objs=[],this.ups=[],this.orbs=[],this.npcs=[],this.colliders=[],this.time=0,this.start=null,this._cool={},this.abortP=new Promise((i,n)=>this._abort=n),this.abortP.catch(()=>{}),this.dead=!1}get ui(){return this.g.ui}get P(){return this.g.world.P}get player(){return this.g.player}get sky(){return this.g.sky}get fx(){return this.g.particles}get sfx(){return this.g.audio.sfx}get female(){return this.player.kind==="girl"}pick(...t){return t[Math.min(this.diff,t.length-1)]}setup(){}async run(){}abort(){this.dead=!0,this._abort(Xu)}guard(t){return Promise.race([t,this.abortP])}say(t){return this.guard(this.ui.dialog(t))}async ask(t,e){let i=await this.guard(this.ui.quiz(t,{title:e}));return this.mistakes+=i,i}async order(t,e,i){let n=await this.guard(this.ui.order(t,e,i));return this.mistakes+=Math.min(n,3),n}async match(t,e,i){let n=await this.guard(this.ui.match(t,e,i));return this.mistakes+=Math.min(n,3),n}cine(t,e,i,n){return this.guard(this.g.cinematic(t,e,i,n))}miss(t,e=null,i=1.6){if(e){if(this._cool[e]>this.time)return!1;this._cool[e]=this.time+i}return this.mistakes++,this.sfx.wrong(),t&&this.ui.toast(t,"bad"),!0}good(t,e,i=16766042){this.sfx.correct(),t&&this.ui.toast(t,"good"),e&&this.fx.burst(e,i,30,5,1.1,.42,5)}pressE(){return!this.ui.busy&&this.g.input.take("interact")}add(t){return this.g.scene.add(t),this.objs.push(t),t}remove(t){if(!t)return;t.parent&&t.parent.remove(t),wp(t);let e=this.objs.indexOf(t);e>=0&&this.objs.splice(e,1);let i=this.orbs.indexOf(t);i>=0&&this.orbs.splice(i,1)}gy(t,e){return this.g.world.groundAt(t,e)}dist(t,e){let i=this.player.pos;return Math.hypot(i.x-t,i.z-e)}onUpdate(t){return this.ups.push(t),t}offUpdate(t){let e=this.ups.indexOf(t);e>=0&&this.ups.splice(e,1)}until(t){return this.guard(new Promise(e=>{let i=(n,r)=>{let a=t(n,r);a&&(this.offUpdate(i),e(a))};this.onUpdate(i)}))}sleep(t){let e=0;return this.until(i=>(e+=i)>=t)}objective(t,e=""){this.ui.setObjective(t,e)}counter(t){this.ui.setCounter(t)}marker(t,e,i=16766042,n=2.4,r=40){let a=Dc(i,n,r);return a.position.set(t,this.gy(t,e),e),this.add(a)}async goTo(t,e,i,n="",r=3,a=16766042){let o=this.marker(t,e,a);this.objective(i,n),this.g.navTarget={x:t,z:e},await this.until(()=>this.dist(t,e)<r),this.g.navTarget=null,this.remove(o),this.sfx.collect()}orb(t,e,i,n,r,a={},o=.45,l={}){let c=Nc(n,o,r,{scale:.8,...l});return c.position.set(t,e,i),Object.assign(c.userData,a,{baseY:e,ph:Math.random()*6}),this.add(c),this.orbs.push(c),c}touching(t,e=1.35){let i=this.player.pos,n=t.position.x-i.x,r=t.position.z-i.z;if(n*n+r*r>e*e)return!1;let a=t.position.y-(i.y+.9);return a>-1.7&&a<1.25}label(t,e,i,n,r={}){let a=Bi(t,r);return a.position.set(e,i,n),this.add(a)}npc(t,e,i,n={}){let r=Lr({kind:t,...n});return r.group.position.set(e,this.gy(e,i),i),r.group.rotation.y=n.yaw||0,r.homeYaw=n.yaw||0,this.add(r.group),this.npcs.push(r),n.solid!==!1&&this.colliders.push({x:e,z:i,r:.45*r.scale,br:.45*r.scale}),r}ring(t,e,i,n,r=0){let a=[];for(let o=0;o<n;o++){let l=r+o/n*Math.PI*2;a.push({x:t+Math.sin(l)*i,z:e+Math.cos(l)*i,a:l})}return a}randIn(t,e,i,n,r=[],a=2.5){for(let l=0;l<60;l++){let c=Math.random()*Math.PI*2,h=i+Math.random()*(n-i),u=t+Math.sin(c)*h,d=e+Math.cos(c)*h;if(r.some(x=>Math.hypot(x.x-u,x.z-d)<a))continue;let[f,m]=this.g.world.resolve(u,d,.8,this.colliders);if(!(Math.abs(f-u)+Math.abs(m-d)>.01)&&!(this.dist(u,d)<3))return{x:u,z:d}}let o=Math.random()*6.283;return{x:t+Math.sin(o)*n,z:e+Math.cos(o)*n}}enter(t,e){let i=this.dist(t.x,t.z)<e;return()=>{let n=this.dist(t.x,t.z)<e,r=n&&!i;return i=n,r}}yawTo(t,e,i,n){return Math.atan2(i-t,n-e)}update(t,e){this.time+=t;for(let n of this.orbs)n.userData.static||(n.position.y=n.userData.baseY+Math.sin(e*2.2+n.userData.ph)*.16,n.userData.core&&(n.userData.core.rotation.y+=t*1.5));let i=this.player.pos;for(let n of this.npcs)if(n.update(t,n.moveSpeed||0,!0),!n.moveSpeed){let r=n.group.position,o=Math.hypot(i.x-r.x,i.z-r.z)<6?Math.atan2(i.x-r.x,i.z-r.z):n.homeYaw;n.group.rotation.y+=Math.atan2(Math.sin(o-n.group.rotation.y),Math.cos(o-n.group.rotation.y))*Math.min(1,t*4)}for(let n of this.objs)n.userData.update&&n.userData.update(e,t);if(!this.ui.busy)for(let n of this.ups.slice())n(t,e)}cleanup(){for(let t of this.objs.slice())this.remove(t);this.objs=[],this.orbs=[],this.npcs=[],this.ups=[],this.ui.setCounter(null),this.ui.setTimer(null),this.ui.setMeter(null)}};function jv(s,t,e=3.2,i=3.8){let n=new Gt,r=new Ut;r.box(.5,i,.5,15985366,-e/2,i/2,0),r.box(.5,i,.5,15985366,e/2,i/2,0),r.box(.75,.35,.75,14856266,-e/2,.17,0),r.box(.75,.35,.75,14856266,e/2,.17,0),r.torus(e/2,.27,15985366,0,i,0,0,18,Math.PI),r.torus(e/2+.28,.07,14856266,0,i,0,0,18,Math.PI),n.add(r.mesh(te.flat));let a=e/2-.25,o=new mr;o.moveTo(-a,0),o.lineTo(-a,i),o.absarc(0,i,a,Math.PI,0,!0),o.lineTo(a,0),o.lineTo(-a,0);let l=new Te({color:s,transparent:!0,opacity:.32,blending:Be,side:Ne,depthWrite:!1,toneMapped:!1}),c=new Ft(new wa(o,16),l);n.add(c);let h=Bi(t,{scale:.95});h.position.y=i+e/2+1,n.add(h);let u=Math.random()*6;return n.userData.update=d=>{l.opacity=.26+Math.sin(d*3+u)*.1},n.userData.setColor=d=>l.color.set(d),n.userData.label=h,n}function qc(s,t,e,i,n,r,a=3.2){let o=jv(t,e,a);o.position.set(i,s.gy(i,n),n),o.rotation.y=r,s.add(o);for(let l of[-a/2,a/2]){let[c,h]=ri(l,0,r);s.colliders.push({x:i+c,z:n+h,r:.38,br:.38})}return o}function Kp(s){let t=(s-6)/12*Math.PI;return new L(Math.cos(t),Math.sin(t)*.9,Math.sin(t)*.38+.14).normalize()}var At={x:it.garden.x,z:it.garden.z,h:it.garden.h};var $c=16766042,Vn=6284186,Qp=8376831,Jv=16743018,Yc=class extends vn{setup(){let{x:t,z:e}=it.shahada;this.C={x:t,z:e,y:it.shahada.h},this.start={x:t,z:e+10,yaw:Math.PI}}async run(){let t=this.C,e={x:t.x,z:t.z-8.5};await this.say(Mt.shahada.intro);let i=Mt.shahada.parts,n=this.pick([],["الحمد لله"],["الحمد لله","سبحان الله","الله أكبر"]),r=[...i.map((u,d)=>({t:u,k:d})),...n.map(u=>({t:u,k:-1}))],a=[e],o=Ae(r).map((u,d)=>{let f=this.randIn(t.x,t.z,5.5,12,a,4.2);a.push(f);let m=this.diff===2&&u.k>=1&&d%2===0,x=this.diff===0&&u.k>=0?`${rt(u.k+1)} · ${u.t}`:u.t;return this.orb(f.x,t.y+(m?2.65:1.35),f.z,u.k>=0?$c:16771504,x,{k:u.k},.42,{size:52})}),l=0;this.diff===2&&this.ui.toast("بعض الأنوار عالية: اقفز بالمسافة لتلتقطها!","gold",4),this.counter(`الكلمة ${rt(0)} / ${rt(i.length)}`),this.objective("اجمع كلمات الشهادة بالترتيب","ابدأ بـ «أشهدُ»"),await this.until(()=>{for(let u of o){if(!u.parent||!this.touching(u))continue;let d=u.userData.k;d===l?(this.good(null,u.position),this.sfx.collect(),this.remove(u),l++,this.counter(`الكلمة ${rt(l)} / ${rt(i.length)}`),this.objective(i.slice(0,l).join(" "),l<i.length?"أكمل الكلمات بالترتيب":""),this.ui.toast(i[d],"gold",2.2)):d===-1?(this.miss("هذه كلمة طيبة، لكنها ليست من كلمات الشهادة."),this.remove(u)):this.miss("ليست هذه الكلمة التالية. تذكّر الترتيب!","ord"+d,2.5)}return l>=i.length});for(let u of o)u.parent&&this.remove(u);this.g.world.peak.setLit(!0),this.sfx.win();let c=t.y+17;this.fx.fountain(new L(e.x,c,e.z),[16769162,16777215,16760906],160,16),this.counter(null),this.objective("");let h=this.cine([new L(t.x+4,t.y+4,t.z+10),new L(t.x+16,t.y+10,t.z+4),new L(t.x+20,t.y+18,t.z-6)],new L(e.x,t.y+24,e.z),7,{hold:!0});await this.say(Mt.shahada.after),await h,this.g.endCine()}},Zc=class extends vn{setup(){let t=this.P.salah;this.S=t;let e=t.W(0,27),i=ri(0,-1,t.yaw);this.start={x:e.x,z:e.z,yaw:Math.atan2(i[0],i[1])}}async run(){let t=this.S;await this.say(Mt.salah.intro),await this.goTo(t.fountain.x,t.fountain.z,"اذهب إلى نافورة الوضوء","في فناء المسجد",2.6,Qp),await this.say(Mt.salah.wuduIntro),await this.order("خطوات الوضوء",Mt.salah.wudu[this.diff]),this.fx.burst(new L(this.player.pos.x,this.player.pos.y+1.2,this.player.pos.z),Qp,40,3,1.2,.3,2),this.ui.toast("توضّأتَ! «الطُّهور شطر الإيمان»","good"),this.objective("القراءة في الصلاة","تدرّب على قراءة الفاتحة وسورة قصيرة"),await this.guard(this.ui.openRecitation({prayer:!0})),await this.say(Mt.salah.afterReading),await this.say(Mt.salah.timesIntro);let e=Mt.salah.prayers,i=[-12,-6,0,6,12],r=(this.diff===0?e.map((l,c)=>c):Ae(e.map((l,c)=>c))).map((l,c)=>{let h=t.W(i[c],13),u=qc(this,16769162,`صلاة ${e[l].name}`,h.x,h.z,t.yaw);return{pi:l,x:h.x,z:h.z,g:u}}),a=this.diff===2?Ae(e.map((l,c)=>c)):e.map((l,c)=>c),o=0;for(let l of a){let c=e[l];o++,this.counter(`الصلاة ${rt(o)} / ${rt(e.length)}`),this.objective("راقب السماء…",""),await this.guard(this.sky.animateTo(c.time,3.2)),this.objective(c.clue,"اركض إلى بوابة الصلاة الصحيحة"),this.ui.toast(c.clue,"gold",4.5);let h=r.map(m=>this.enter(m,1.5)),u=this.pick(30,20,14),d=null,f=await this.until(m=>{if(!d&&(u-=m,this.ui.setTimer(u),u<=0)){this.miss(`انتهى الوقت! حان وقت صلاة ${c.name}.`);let x=r.find(p=>p.pi===l);d=this.marker(x.x,x.z,Vn,1.6,12),this.ui.setTimer(null)}for(let x=0;x<r.length;x++)if(h[x]()){if(r[x].pi===l)return r[x];this.miss(`ليس هذا وقت صلاة ${e[r[x].pi].name}.`,"g"+x,1.2)}return null});this.ui.setTimer(null),d&&this.remove(d),f.g.userData.setColor(Vn),this.good(`أحسنت! حان وقت صلاة ${c.name}`,new L(f.x,this.player.pos.y+2,f.z),Vn),await this.ask([{q:`كم عدد ركعات صلاة ${c.name}؟`,a:Mt.salah.rakOpts[c.rak],e:`صلاة ${c.name} ${Mt.salah.rakOpts[c.rak][0]}.`}],"عدد الركعات"),f.g.userData.setColor(16769162)}this.counter(null),await this.guard(this.sky.animateTo(10,2.5)),await this.say(Mt.salah.after)}};function Kv(){let s=new Ut;return s.sphere(.22,14272416,0,0,0,1,1.05,1,10,8),s.torus(.1,.035,14856266,0,.2,0,Math.PI/2,10),s.cone(.1,.12,14272416,0,.29,0,8),s.mesh(te.smooth,!1)}var jc=class extends vn{setup(){let t=this.P.zakat;this.Z=t;let e=Fe.zakat;this.start={x:e.x,z:e.z,yaw:Math.PI}}async run(){let t=this.Z;await this.say(Mt.zakat.intro),await this.goTo(t.house.x,t.house.z,"اذهب إلى «بيت الزكاة»","في شمال السوق",3),await this.say(Mt.zakat.calcIntro),await this.ask(Mt.zakat.calc[this.diff],"حساب الزكاة"),await this.say(Mt.zakat.deliverIntro);let e=this.pick(3,4,4),i=this.pick(1,2,3),n=Ae([...Ae(Mt.zakat.eligible).slice(0,e).map(h=>({...h,ok:!0})),...Ae(Mt.zakat.notEligible).slice(0,i).map(h=>({...h,ok:!1}))]),r=Ae(t.npcSpots.slice()),a=n.map((h,u)=>{let d=r[u],f=u%3===1?"woman":"man",m=h.ok?[10127984,8022618,9211776,10522746][u%4]:[7023994,2054794,9051180][u%3],x=this.npc(f,d.x,d.z,{yaw:d.yaw,cloth:m,cloth2:h.ok?14209216:16777215,trim:h.ok?9075296:14856266}),p=this.label("❔ "+h.label,d.x,this.gy(d.x,d.z)+3.05,d.z,{scale:.72,maxWidth:520,size:40});return{...h,c:x,l:p,sp:d,done:!1}}),o=this.marker(t.table.x,t.table.z,$c,1.6,10),l=0;this.counter(`الزكاة ${rt(0)} / ${rt(e)}`);let c=()=>{this.g.navTarget=this.player.char.carrying?null:{x:t.table.x,z:t.table.z}};await this.until(()=>{let h=!!this.player.char.carrying;!h&&this.dist(t.table.x,t.table.z)<2.6&&(this.player.char.setCarry(Kv()),this.sfx.collect(),this.ui.toast("أخذتَ كيس الزكاة. ابحث عمّن يستحقه!","gold"),this.objective("أعطِ الزكاة لمن يستحقها","اقرأ اللافتة فوق كل شخص")),c();let u=null;for(let d of a)!d.done&&this.dist(d.sp.x,d.sp.z)<2.4&&(u=d);return u&&h?(this.ui.setPrompt("أعطِ الزكاة 🤲"),this.pressE()&&(u.ok?(u.done=!0,l++,this.player.char.setCarry(null),u.l.setText("✔ "+u.label,{bg:"rgba(10,90,50,.88)",border:"#5fe39a"}),this.good(u.thanks,new L(u.sp.x,u.c.group.position.y+2,u.sp.z),Vn),this.counter(`الزكاة ${rt(l)} / ${rt(e)}`),this.objective(l<e?"خذ كيسًا آخر من الطاولة":"","")):this.miss(u.why,"n"+u.label,3))):u&&!h?this.ui.setPrompt("خذ كيس الزكاة من الطاولة أولًا",!0):this.ui.setPrompt(null),l>=e}),this.ui.setPrompt(null),this.g.navTarget=null,this.remove(o),this.counter(null),await this.say(Mt.zakat.after)}},Jc=class extends vn{setup(){this.S=this.P.sawm,this.start={x:this.S.arena.x,z:this.S.arena.z+6,yaw:Math.PI}}async run(){let t=this.S,e=t.arena;await this.say(Mt.sawm.intro),await this.guard(this.sky.animateTo(3.6,3)),await this.say(Mt.sawm.suhoor);let i=this.pick(3,4,5),n=Ae(Mt.sawm.suhoorFoods).slice(0,i),r=[],a=n.map(M=>{let v=this.randIn(e.x,e.z,4,15,r,4);return r.push(v),this.orb(v.x,this.gy(v.x,v.z)+1.25,v.z,16762218,M)}),o=0,l=this.pick(45,38,30),c=l;this.objective("اجمع طعام السحور قبل الفجر!",""),this.counter(`السحور ${rt(0)} / ${rt(i)}`),await this.until(M=>{l-=M,this.ui.setTimer(l),this.sky.setTime(3.6+(1-l/c)*1.55);for(let v of a)v.parent&&this.touching(v)&&(this.remove(v),o++,this.good(null,v.position,16762218),this.counter(`السحور ${rt(o)} / ${rt(i)}`));return o>=i||l<=0}),this.ui.setTimer(null),o<i?this.miss("طلع الفجر قبل أن تُكمل سحورك! بادر بالسحور في المرة القادمة."):this.ui.toast("سحورٌ مبارك! «تسحّروا فإنّ في السحور بركة»","good");for(let M of a)M.parent&&this.remove(M);this.sky.setTime(5.3),await this.say(Mt.sawm.fasting);let h=this.pick(5,7,9),u=this.pick(48,52,56),d=this.pick(5,6,6),f=this.pick(3,5,7),m=this.pick(0,.7,1.3),x=0,p=0,g=[],y=M=>{let v=this.randIn(e.x,e.z,3,16,g.map(b=>b.position),3),T=M==="deed",S=T?Mt.sawm.deeds[Math.floor(Math.random()*Mt.sawm.deeds.length)]:Mt.sawm.dayFoods[Math.floor(Math.random()*Mt.sawm.dayFoods.length)],_=this.orb(v.x,this.gy(v.x,v.z)+1.25,v.z,T?Vn:Jv,S,{kind:M});g.push(_)};for(let M=0;M<d;M++)y("deed");for(let M=0;M<f;M++)y("food");this.objective("اجمع الأعمال الصالحة 🟢 وابتعد عن الطعام والشراب 🔴","حتى تغرب الشمس"),this.counter(`الأعمال الصالحة ${rt(0)} / ${rt(h)}`),await this.until(M=>{p+=M,this.sky.setTime(5.3+p/u*(18.2-5.3)),this.ui.setTimer(u-p);let v=this.player.pos;for(let T=g.length-1;T>=0;T--){let S=g[T];if(S.userData.kind==="food"&&m){let _=v.x-S.position.x,b=v.z-S.position.z,P=Math.hypot(_,b);P<8&&P>.5&&(S.position.x+=_/P*m*M,S.position.z+=b/P*m*M)}this.touching(S)&&(g.splice(T,1),this.remove(S),S.userData.kind==="deed"?(x++,this.sfx.collect(),this.fx.burst(S.position,Vn,22,4,.9,.35,4),this.counter(x>=h?`الأعمال الصالحة ${rt(x)} ✔`:`الأعمال الصالحة ${rt(x)} / ${rt(h)}`),y("deed")):(this.miss("أنت صائم! لا نأكل ولا نشرب حتى المغرب.","food",1.2),y("food")))}return p>=u}),this.ui.setTimer(null);for(let M of g)this.remove(M);x<h?this.miss(`جمعتَ ${rt(x)} من الأعمال الصالحة. الصائم يملأ يومه بالخير!`):this.ui.toast("ما شاء الله! ملأتَ يومك بالأعمال الصالحة","good"),this.counter(null),await this.guard(this.sky.animateTo(18.4,1.2)),await this.say(Mt.sawm.maghrib),await this.goTo(t.majlis.x,t.majlis.z,"اذهب إلى مائدة الإفطار","على البساط قرب الهلال",2.4),await this.say(Mt.sawm.iftar),await this.ask([{q:"بماذا تبدأ إفطارك اقتداءً بالنبي ﷺ؟",a:["🌴 تمر","🍬 حلوى","🧃 عصير"],e:"كان النبي ﷺ يفطر على رُطَبات، فإن لم تكن فتمرات، فإن لم تكن حسا حسواتٍ من ماء."}],"الإفطار"),this.fx.burst(new L(t.majlisC.x,this.gy(t.majlisC.x,t.majlisC.z)+1,t.majlisC.z),16769146,50,4,1.4,.4,3),await this.say(Mt.sawm.dua)}},Kc=class extends vn{setup(){this.H=this.P.hajj;let t=Fe.hajj;this.start={x:t.x,z:t.z,yaw:-Math.PI/2}}pilgrims(){let t=this.H.kaaba,e=[],i=this.g.save.quality===0?16:28;for(let a=0;a<i;a++){let o=a%3===0,l=Lr({kind:o?"woman":"man",cloth:o?16052712:void 0,cloth2:16777215});o||l.setOutfit("ihram");let c=11.5+a%7*1.4+Math.random()*.6,h=Math.random()*Math.PI*2;this.add(l.group),e.push({c:l,r:c,th:h,w:(1.3+Math.random()*.5)/c})}let n=this.gy(t.x+12,t.z),r=this.add(new Gt);return r.userData.update=(a,o)=>{for(let l of e){l.th-=l.w*o;let c=t.x+Math.cos(l.th)*l.r,h=t.z+Math.sin(l.th)*l.r;l.c.group.position.set(c,n,h),l.c.group.rotation.y=Math.atan2(Math.sin(l.th),-Math.cos(l.th)),l.c.update(o,1.5,!0)}},e}async run(){let t=this.H,e=t.kaaba;this.player.speedMul=this.pick(1.5,1.4,1.3),await this.say(Mt.hajj.intro),await this.goTo(t.miqat.x,t.miqat.z,"اعبر بوابة الميقات","لتُحرِم",3),this.player.char.setOutfit("ihram"),this.fx.burst(new L(this.player.pos.x,this.player.pos.y+1,this.player.pos.z),16777215,60,3.5,1.4,.35,1);let i=Mt.hajj.ihram.slice();this.female&&i.splice(1,0,"والمرأة تُحرم في ثيابها الساترة المعتادة، ولا تلبس النقاب ولا القفازين."),await this.say(i),await this.goTo(t.tawafStart.x,t.tawafStart.z,"اذهب إلى خط بداية الطواف","عند ركن الحجر الأسود",2.6,Vn),this.pilgrims(),await this.say(Mt.hajj.tawaf);let n=7,r=0,a=0,o=null,l=!1;this.counter(`الطواف: الشوط ${rt(1)} / ${rt(n)}`),this.objective("طُف حول الكعبة سبعة أشواط","اجعل الكعبة عن يسارك ⟲"),await this.until(()=>{let C=this.player.pos,N=C.x-e.x,D=C.z-e.z,R=Math.hypot(N,D),U=Math.atan2(D,N);return o!==null&&R<24&&R>4&&(r-=Fu(o,U)),o=U,R>=24?this.ui.setPrompt("عُد إلى صحن المطاف لتُكمل الطواف",!0):this.ui.setPrompt(null),r<a*Math.PI*2-1.3&&(l?this.ui.toast("اجعل الكعبة عن يسارك ⟲","bad",1.5):(l=!0,this.miss("الطواف عكس عقارب الساعة: اجعل الكعبة عن يسارك!")),r=a*Math.PI*2),r>=(a+1)*Math.PI*2&&(a++,this.sfx.correct(),this.fx.burst(new L(e.x,this.gy(e.x,e.z)+12,e.z),$c,30,4,1,.5,2),a<n&&(this.ui.toast(`أتممتَ الشوط ${rt(a)} — الله أكبر`,"good",2.2),this.counter(`الطواف: الشوط ${rt(a+1)} / ${rt(n)}`))),a>=n}),this.ui.setPrompt(null),this.counter(null),await this.say(Mt.hajj.afterTawaf),await this.goTo(t.safa.x,t.safa.z,"اذهب إلى الصفا","لتبدأ السعي",3.2,Vn),await this.say(Mt.hajj.sai);let c=0,h=!1;for(;c<7;){let C=c%2===0?t.marwa:t.safa,N=c%2===0?"المروة":"الصفا";this.counter(`السعي: الشوط ${rt(c+1)} / ${rt(7)}`);let D=this.marker(C.x,C.z,Vn,2.4,25);this.g.navTarget=C,this.objective(`اسعَ إلى ${N}`,""),await this.until(()=>{let R=this.player.pos.z;return!h&&R<-30&&R>-50&&(h=!0,this.ui.toast("بين العَلَمين الأخضرين يُسرع الرجال في المشي","gold",4)),this.dist(C.x,C.z)<3.5}),this.remove(D),this.sfx.collect(),c++,this.ui.toast(`الشوط ${rt(c)} ✔`,"good",1.6)}this.g.navTarget=null,this.counter(null),await this.say(Mt.hajj.afterSai),await this.goTo(t.mina.x,t.mina.z,"اذهب إلى مِنى","مدينة الخيام البيضاء",7),await this.say(Mt.hajj.mina),await this.guard(this.sky.animateTo(21,2.2)),this.ui.banner("اليوم التاسع من ذي الحجة","يوم عرفة"),await this.guard(this.sky.animateTo(9,2.6)),await this.goTo(t.arafat.x,t.arafat.z,"اذهب إلى عرفة","قرب جبل الرحمة",8),await this.say(Mt.hajj.arafat),await this.guard(this.sky.animateTo(13,1.5));let u=this.pick(16,18,20),d=0,f=0,m=this.marker(t.arafat.x,t.arafat.z,$c,26,0);this.objective("ابقَ في عرفة وادعُ الله حتى الغروب","لا تخرج من الدائرة الذهبية"),await this.until(C=>{if(this.dist(t.arafat.x,t.arafat.z)<26){if(d+=C/u,f-=C,this.sky.setTime(13+d*5.2),f<=0&&(f=6,this.ui.toast(Mt.hajj.arafatDua,"gold",4.5)),Math.random()<.3){let D=Math.random()*6.28;this.fx.emit(this.player.pos.x+Math.cos(D),this.player.pos.y+.3,this.player.pos.z+Math.sin(D),0,1.4,0,16770976,1.4,.18,-.3)}}else this.miss("ابقَ داخل حدود عرفة حتى تغرب الشمس!","arafat",4);return this.counter(`الوقوف بعرفة ${rt(Math.min(100,Math.round(d*100)))}٪`),d>=1}),this.remove(m),this.counter(null),await this.say(Mt.hajj.afterArafat),await this.goTo(t.muzdalifah.x,t.muzdalifah.z,"اذهب إلى مزدلفة","",8),await this.guard(this.sky.animateTo(21.5,2)),await this.say(Mt.hajj.muzdalifah);let x=t.muzdalifah,p=[];for(let C=0;C<7;C++){let N=this.randIn(x.x,x.z,3,13,p.map(D=>D.position),2.5);p.push(this.orb(N.x,this.gy(N.x,N.z)+.7,N.z,14673663,null,{},.2))}let g=0;this.objective("التقط سبع حصيات صغيرة",""),this.counter(`الحصى ${rt(0)} / ${rt(7)}`),await this.until(()=>{for(let C of p)C.parent&&this.touching(C,1.5)&&(this.remove(C),g++,this.sfx.collect(),this.counter(`الحصى ${rt(g)} / ${rt(7)}`));return g>=7}),this.counter(null),await this.guard(this.sky.animateTo(7.2,2.5)),this.ui.banner("يوم النحر","العاشر من ذي الحجة — يوم العيد"),await this.goTo(t.throwSpot.x,t.throwSpot.z,"اذهب إلى جمرة العقبة","قف أمامها لترمي",2.6),await this.say(Mt.hajj.jamarat),this.player.teleport(t.throwSpot.x,t.throwSpot.z,Math.PI/2),this.player.frozen=!0;let y=t.jamarat,M=this.gy(y.x,y.z),v=this.pick(.3,.2,.13),T=this.pick(2,2.8,3.6),S=0,_=0,b=.5,P=0,A=null;this.objective("اضغط «ارمِ» عندما يكون المؤشر في المنطقة الخضراء","وقل: الله أكبر"),this.counter(`الرمي ${rt(0)} / ${rt(7)}`),await this.until(C=>{if(P+=C*T,b=.5+.48*Math.sin(P),this.ui.setMeter(b,.5-v/2,.5+v/2),A){A.t+=C/.75;let N=A,D=Math.min(1,N.t);N.m.position.lerpVectors(N.a,N.b,D),N.m.position.y+=Math.sin(D*Math.PI)*3.2,D>=1&&(N.hit?(S++,this.sfx.hit(),this.fx.burst(N.b,16773312,24,3.5,.8,.3,6),this.ui.toast(`الله أكبر ✔ (${rt(S)} / ${rt(7)})`,"good",1.5),this.counter(`الرمي ${rt(S)} / ${rt(7)}`)):(this.sfx.land(),this.ui.toast("لم تُصب الحوض، حاول مرة أخرى","bad",1.4)),this.remove(N.m),A=null)}else if(this.ui.setPrompt("ارمِ الحصاة 🤾"),this.pressE()){let N=Math.abs(b-.5)<=v/2;!N&&_<3&&(_++,this.mistakes++);let D=new Ft(new be(.12,0),new Kt({color:12433066})),R=new L(this.player.pos.x+.3,this.player.pos.y+1.5,this.player.pos.z),U=N?new L(y.x-.8,M+3.5,y.z+(Math.random()-.5)*2):new L(y.x-6.5+Math.random()*2,M+.1,y.z+(Math.random()-.5)*4);A={m:this.add(D),a:R,b:U,t:0,hit:N},this.sfx.throw()}return S>=7&&!A}),this.ui.setPrompt(null),this.ui.setMeter(null),this.counter(null),this.player.frozen=!1,await this.say(Mt.hajj.rest),this.diff>=1&&await this.order("رتّب مناسك الحج",Mt.hajj.order[this.diff]),this.player.char.setOutfit("normal"),this.player.speedMul=1}};var tm=16766042,Qv=6284186,t1=16738922,ke=(s,t,e)=>new L(s,t,e),ds=class extends vn{setup(){let t=Fe[this.id];this.a0=t.angle,this.start={x:t.x,z:t.z,yaw:Math.atan2(-Math.sin(t.angle),-Math.cos(t.angle))},this.build()}build(){}spots(t,e,i=Math.PI*2){let n=[];for(let r=0;r<e;r++){let a=this.a0+(i>=6.2?r/e*i:(r/Math.max(1,e-1)-.5)*i);n.push({x:At.x+Math.sin(a)*t,z:At.z+Math.cos(a)*t,a})}return n}eye(){let t=this.player.pos;return ke(t.x,t.y+1.6,t.z)}},Qc=class extends ds{async run(){await this.say(Mt.allah.intro);let e=this.pick(["sun","rain","plants"],["sun","night","rain","plants"],["sun","night","rain","mountain","sea","plants"]).map(o=>Mt.allah.signs.find(l=>l.key===o)),i={sun:16760906,night:9414911,rain:8376831,mountain:1322e4,sea:5228768,plants:8380576},n=this.spots(9,e.length),r=e.map((o,l)=>{let c=n[l];return{s:o,...c,m:this.marker(c.x,c.z,i[o.key],1.9,14),l:this.label("🔎 "+o.title,c.x,At.h+4.2,c.z,{scale:.9}),done:!1}}),a=0;for(this.counter(`آيات الله ${rt(0)} / ${rt(e.length)}`);a<r.length;){this.objective("ادخل دوائر التأمّل وتفكّر في خلق الله","كل دائرة تُريك آيةً من آيات الله");let o=await this.until(()=>r.find(l=>!l.done&&this.dist(l.x,l.z)<2));o.done=!0,this.remove(o.m),this.remove(o.l),this.objective(""),this.sfx.whoosh(),await this.showSign(o.s),a++,this.counter(`آيات الله ${rt(a)} / ${rt(e.length)}`),await this.ask([o.s.q],"تأمّل وأجب")}this.counter(null),await this.say(Mt.allah.namesIntro),await this.match("الأسماء الحسنى",Mt.allah.names.slice(0,this.pick(3,4,6)),"اختر الاسم ثم اضغط على معناه"),await this.say(Mt.allah.after)}async showSign(t){let e=this.eye(),i=this.g.camera.position.clone(),n,r,a=null;switch(t.key){case"sun":{a=this.sky.animateTo(6.7,3);let l=Kp(6.7);n=ke(e.x-l.x*4,e.y+1.2,e.z-l.z*4),r=e.clone().addScaledVector(l,300);break}case"night":a=this.sky.animateTo(21.5,3),n=ke(e.x,e.y+1,e.z+4),r=ke(e.x,e.y+90,e.z-120);break;case"rain":this.sky.setWeather("rain"),n=ke(e.x+5,e.y+2.5,e.z+5),r=ke(At.x,At.h+6,At.z);break;case"mountain":{let h=this.g.world.heightAt(-118,-172);n=ke(At.x+10,At.h+16,At.z-6),r=ke(-118,h*.75,-172);break}case"sea":n=ke(At.x+18,At.h+14,At.z+4),r=ke(At.x+220,0,At.z-30);break;default:{n=ke(At.x+8,At.h+7,At.z+26),r=ke(At.x,At.h+1,At.z-4);let l=[16740259,16765773,16777215,12946431,8380576];for(let c=0;c<40;c++){let h=c/40*Math.PI*2;this.fx.burst(ke(At.x+Math.sin(h)*32.5,At.h+.6,At.z+Math.cos(h)*32.5),l[c%l.length],6,2.2,1.6,.4,.5)}}}let o=this.cine([i,i.clone().lerp(n,.5).add(ke(0,2,0)),n],r,3.2,{hold:!0});a&&await this.guard(a),await o,await this.say(t.lines),this.g.endCine(),this.sky.setWeather("clear"),(t.key==="sun"||t.key==="night")&&this.sky.animateTo(10,2.5)}},th=class extends ds{async run(){await this.say(Mt.malaika.intro);let t=Mt.malaika.pairs.slice(0,this.pick(3,4,6)),e=this.spots(10,t.length,t.length>4?Math.PI*2:Math.PI*1.4),n=Ae(t).map((a,o)=>{let l=e[o];return{pr:a,...l,g:qc(this,16774344,a.name,l.x,l.z,l.a,3.4)}}),r=0;for(let a of Ae(t)){r++,this.counter(`السؤال ${rt(r)} / ${rt(t.length)}`);let o=`مَن الموكَّل بـ: ${a.ask}؟`;this.objective(o,"ادخل البوابة التي تحمل الاسم الصحيح"),this.ui.toast(o,"gold",4);let l=n.map(h=>this.enter(h,1.35)),c=await this.until(()=>{for(let h=0;h<n.length;h++)if(l[h]()){if(n[h].pr===a)return n[h];this.miss(`لا، ${n[h].pr.name}: ${n[h].pr.job}.`,"g"+h,1.5)}return null});c.g.userData.setColor(Qv),this.good(`صحيح! ${a.name}: ${a.job}`,ke(c.x,At.h+3,c.z),16774344),this.fx.fountain(ke(c.x,At.h,c.z),[16777215,16773296],50,10)}this.counter(null),await this.say(Mt.malaika.after)}};function e1(s){let t=new Ut;return t.box(.82,.2,1.08,s,0,0,0),t.box(.76,.16,1,16183516,.04,0,0),t.box(.06,.21,1.08,14856266,-.4,0,0),t.box(.3,.02,.3,14856266,0,.11,0),t.mesh(te.flat,!1)}var eh=class extends ds{async run(){await this.say(Mt.kutub.intro);let t=Mt.kutub.books.slice(0,this.pick(3,4,5)),e=Ae(t),i=this.spots(12,e.length,Math.PI*1.5),n=e.map((o,l)=>{let c=i[l],h=new Ut;h.cyl(.85,1,.4,14273972,0,.2,0,10),h.cyl(.5,.6,1,15985366,0,.9,0,10),h.cyl(.8,.6,.2,14856266,0,1.5,0,10);let u=h.mesh(te.flat);u.position.set(c.x,At.h,c.z),this.add(u),this.colliders.push({x:c.x,z:c.z,r:.95,br:.95});let d=this.label(o.to,c.x,At.h+3.4,c.z,{scale:.95});return{bk:o,...c,l:d,filled:!1}}),r=t.map(o=>{let l=this.randIn(At.x,At.z,2.5,7.5,[],2.6),c=new Gt,h=e1(o.color);c.add(h);let u=Bi(o.name,{scale:.75});return u.position.y=.9,c.add(u),c.position.set(l.x,At.h+1.1,l.z),Object.assign(c.userData,{baseY:At.h+1.1,ph:Math.random()*6,core:h,bk:o}),this.add(c),this.orbs.push(c),c}),a=0;this.counter(`الكتب ${rt(0)} / ${rt(t.length)}`),this.objective("احمل كل كتابٍ إلى الرسول الذي أُنزل عليه","اقترب من الكتاب واضغط E"),await this.until(()=>{let o=this.player.char,l=o.carrying;if(l){let c=n.find(h=>!h.filled&&this.dist(h.x,h.z)<2.4);if(c){if(this.ui.setPrompt("ضع الكتاب هنا"),this.pressE()){let h=l.userData.bk;c.bk===h?(c.filled=!0,a++,o.setCarry(null),this.g.scene.add(l),l.scale.setScalar(1),l.position.set(c.x,At.h+1.75,c.z),l.rotation.set(0,c.a,0),l.userData.static=!0,c.l.setText("✔ "+h.to+": "+h.name,{bg:"rgba(10,90,50,.88)",border:"#5fe39a"}),this.good(`${h.name} ← ${h.to}`,ke(c.x,At.h+2.2,c.z)),this.fx.fountain(ke(c.x,At.h+1.6,c.z),[16777215,h.color],50,8),this.counter(`الكتب ${rt(a)} / ${rt(t.length)}`)):this.miss(`ليس ${c.bk.to} مَن أُنزل عليه «${h.name}». حاول مرة أخرى!`,"p"+c.bk.name,2)}}else this.ui.setPrompt(null)}else{let c=r.find(h=>this.orbs.includes(h)&&this.touching(h,1.6));c?(this.ui.setPrompt(`احمل «${c.userData.bk.name}»`),this.pressE()&&(this.orbs.splice(this.orbs.indexOf(c),1),c.userData.core.rotation.set(0,0,0),o.setCarry(c),c.scale.setScalar(.8),this.sfx.collect())):this.ui.setPrompt(null)}return a>=t.length}),this.ui.setPrompt(null),this.counter(null),await this.say(Mt.kutub.after)}};function i1(s){let t=new Ut,e=new Ut;switch(t.cyl(2,2.2,.3,14273972,0,.15,0,14),s){case"ark":t.add(new de(3.4,.9,1.3),9067059,0,1,0),t.add(new hi(.7,1,4),9067059,1.95,1,0,0,Math.PI/4,-Math.PI/2),t.add(new hi(.7,.8,4),9067059,-1.85,1,0,0,Math.PI/4,Math.PI/2),t.box(1.4,.7,1,10514495,0,1.8,0),t.cyl(.06,.06,2.6,6175518,.4,2.6,0,6),t.add(new de(.04,1.6,1.1),15918796,.45,2.8,0,0,0,0);break;case"staff":t.add(new fe(.06,.07,2.4,6),7031343,0,1.4,0,0,0,.2),t.add(new Fi(.16,.05,6,10,Math.PI),7031343,-.26,2.6,0,0,0,.2),t.box(.6,1.8,3.2,3840720,-1.3,1.2,0),t.box(.6,1.8,3.2,3840720,1.3,1.2,0),t.box(.62,.3,3.22,14217983,-1.3,2.1,0),t.box(.62,.3,3.22,14217983,1.3,2.1,0);break;case"fire":for(let n=0;n<4;n++)t.add(new fe(.1,.1,1.4,6),5913118,0,.45,0,Math.PI/2.3,n*.8,0);e.cone(.55,1.4,16751162,0,1.1,0,8),e.cone(.32,1,16769146,0,1.05,0,8);for(let n=0;n<10;n++){let r=n/10*6.283;t.sphere(.16,[16740259,16777215,16765773][n%3],Math.cos(r)*1.4,.45,Math.sin(r)*1.4,1,.8,1,6,5),t.cyl(.03,.03,.3,4165432,Math.cos(r)*1.4,.3,Math.sin(r)*1.4,4)}break;case"well":t.cyl(1,1.05,1,10128508,0,.8,0,12),t.cyl(.8,.8,.05,1718874,0,1.2,0,12),t.cyl(.07,.07,2.2,7031343,-.9,1.4,0,6),t.cyl(.07,.07,2.2,7031343,.9,1.4,0,6),t.add(new fe(.06,.06,2,6),7031343,0,2.4,0,0,0,Math.PI/2),t.cyl(.18,.15,.3,9067059,0,1.75,0,8);break;case"cave":t.add(new be(1.9,1),9076076,0,1.2,-.3,0,.3,0,1.2,.9,1),t.add(new be(1.2,1),8023647,1.3,.9,.2,0,.8,0),t.add(new De(.75,10,8,0,Math.PI*2,0,Math.PI/2),1840914,0,.3,1.25,Math.PI/2,0,0,1,1.2,1),e.sphere(.25,16773808,0,.9,1.3,1,1,1,8,6);break;case"cradle":t.box(1.5,.55,.85,13214315,0,.95,0),t.box(1.36,.5,.72,16183264,0,1,0),t.torus(.75,.06,9067059,0,.75,.38,0,14,Math.PI,0,Math.PI),t.torus(.75,.06,9067059,0,.75,-.38,0,14,Math.PI,0,Math.PI),t.cyl(.05,.05,1.3,9067059,.7,1.6,0,6),t.add(new De(.5,10,6,0,Math.PI),12574975,.7,2.2,0,0,Math.PI/2,0);break;case"whale":t.cyl(1.9,1.9,.12,3838136,0,.36,0,18),t.sphere(1,3960474,0,1,0,1.8,.85,.95,14,10),t.sphere(.8,14214894,.1,.75,0,1.6,.4,.85,12,8),t.add(new hi(.5,1,4),3960474,-2.1,1.1,0,0,Math.PI/4,Math.PI/2),t.add(new de(.15,.25,1.4),3960474,-2.6,1.15,0),t.sphere(.07,1118481,1.3,1.25,.6,1,1,1,6,5),t.sphere(.07,1118481,1.3,1.25,-.6,1,1,1,6,5);break}let i=new Gt;return i.add(t.mesh(te.flat)),e.empty||i.add(e.mesh(Ti(2.2),!1)),i}var ih=class extends ds{async run(){await this.say(Mt.rusul.intro);let t=Mt.rusul.symbols.slice(0,this.pick(4,5,7)),e=this.spots(11,t.length),i=t.map((a,o)=>{let l=e[o],c=i1(a.key);c.position.set(l.x,At.h,l.z),c.rotation.y=l.a+Math.PI,this.add(c),this.colliders.push({x:l.x,z:l.z,r:1.8,br:1.8});let h=this.label(a.label,l.x,At.h+4.4,l.z,{scale:1});if(a.key==="fire"){let u=this.add(new Gt);u.userData.update=()=>{Math.random()<.6&&this.fx.emit(l.x+(Math.random()-.5)*.6,At.h+1.3,l.z+(Math.random()-.5)*.6,0,1.6+Math.random(),0,Math.random()<.5?16747050:16765002,.8,.38,-.5)}}return{s:a,...l,l:h,seen:!1}}),n=0;for(this.counter(`القصص ${rt(0)} / ${rt(i.length)}`);n<i.length;){this.objective("زُر كل رمزٍ لتسمع قصة النبي","اقترب من الرمز");let a=await this.until(()=>i.find(o=>!o.seen&&this.dist(o.x,o.z)<3.3));a.seen=!0,n++,this.sfx.whoosh(),this.counter(`القصص ${rt(n)} / ${rt(i.length)}`),await this.say([`«${a.s.label}» تذكّرنا بـ ${a.s.name}.`,a.s.story]),a.l.setText("✔ "+a.s.label)}this.counter(null),await this.say(Mt.rusul.challenge);let r=0;for(let a of Ae(i)){r++;let l=this.diff===2||this.diff===1&&r%2===0?`أيُّ رمزٍ يذكّرنا بالنبي الذي: ${a.s.story.replace(/\.$/,"")}؟`:`اذهب إلى الرمز الذي يذكّرنا بـ ${a.s.name}`;this.objective(l,"اذهب إلى الرمز الصحيح"),this.ui.toast(l,"gold",5),this.counter(`التحدّي ${rt(r)} / ${rt(i.length)}`);let c=i.map(u=>this.enter(u,3.1)),h=await this.until(()=>{for(let u=0;u<i.length;u++)if(c[u]()){if(i[u]===a)return a;this.miss(`لا، «${i[u].s.label}» تذكّرنا بـ ${i[u].s.name}.`,"r"+u,1.5)}return null});this.good(`صحيح! ${h.s.name}`,ke(h.x,At.h+3,h.z))}this.counter(null),await this.say(Mt.rusul.after)}},nh=class extends ds{build(){let t=new Ut,e=new Ut;t.cyl(1.4,1.7,.6,14273972,0,.3,0,12),t.cyl(.28,.4,6.2,14856266,0,3.4,0,10),t.sphere(.45,14856266,0,6.6,0,1,1,1,10,8);let i=t.mesh(te.flat);i.position.set(At.x,At.h,At.z),this.add(i),this.colliders.push({x:At.x,z:At.z,r:1.6,br:1.6});let n=new Gt;n.position.set(At.x,At.h+6.4,At.z),this.add(n);let r=new Ut;r.box(9,.28,.32,14856266,0,0,0),r.sphere(.25,14856266,4.5,0,0),r.sphere(.25,14856266,-4.5,0,0),n.add(r.mesh(te.gold,!0));let a=(h,u)=>{let d=new Gt,f=new Ut;f.add(new De(1.4,16,6,0,Math.PI*2,Math.PI/2,Math.PI/2),h,0,0,0,0,0,0,1,.45,1);for(let x=0;x<3;x++){let p=x/3*6.283;f.add(new fe(.025,.025,2.6,4),12092970,Math.cos(p)*.65,1.3,Math.sin(p)*.65,Math.sin(p)*.25,0,-Math.cos(p)*.25)}d.add(f.mesh(te.double));let m=new Ft(new De(.7,12,8),new Te({color:u,toneMapped:!1,transparent:!0,opacity:.85}));return m.position.y=-.1,m.scale.setScalar(.01),d.add(m),d.userData.glow=m,this.add(d),d};this.panGood=a(14856266,new st(1.6,1.5,.6)),this.panBad=a(5920096,new st(.6,.15,.2)),this.beam=n;let o=this.label("الحسنات",0,0,0,{scale:.85,bg:"rgba(10,90,50,.88)",border:"#5fe39a"}),l=this.label("السيئات",0,0,0,{scale:.85,bg:"rgba(90,20,30,.88)",border:"#ff8a8a"});this.tilt=0,this.tiltT=0;let c=this.add(new Gt);c.userData.update=(h,u)=>{this.tilt=Ue(this.tilt,this.tiltT,3,u||.016),n.rotation.z=this.tilt;let d=Math.cos(this.tilt),f=Math.sin(this.tilt);this.panGood.position.set(At.x+4.5*d,At.h+6.4+4.5*f-2.6,At.z),this.panBad.position.set(At.x-4.5*d,At.h+6.4-4.5*f-2.6,At.z),o.position.set(this.panGood.position.x,this.panGood.position.y-1.3,At.z+1.6),l.position.set(this.panBad.position.x,this.panBad.position.y-1.3,At.z+1.6)}}async run(){await this.say(Mt.akhirah.intro);let t=this.pick(6,8,10),e=this.pick(80,65,55),i=this.pick(5,5,6),n=this.pick(3,5,7),r=this.pick(0,.8,1.4),a=0,o=0,l=e,c=[],h=d=>{let f=this.randIn(At.x,At.z,3.5,15,c.map(x=>x.position),3),m=d?Mt.akhirah.good:Mt.akhirah.bad;c.push(this.orb(f.x,At.h+1.25,f.z,d?tm:t1,m[Math.floor(Math.random()*m.length)],{good:d}))};for(let d=0;d<i;d++)h(!0);for(let d=0;d<n;d++)h(!1);let u=()=>{this.tiltT=re((a-o*1.2)/t,-1,1)*-.32,this.panGood.userData.glow.scale.setScalar(.01+Math.min(1,a/t)),this.panBad.userData.glow.scale.setScalar(.01+Math.min(1,o/5)),this.counter(`الحسنات ${rt(a)} / ${rt(t)}`)};u(),this.objective("املأ ميزانك بالحسنات 🟡 وتجنّب السيئات 🔴",""),await this.until(d=>{l-=d,this.ui.setTimer(l);let f=this.player.pos;for(let m=c.length-1;m>=0;m--){let x=c[m];if(!x.userData.good&&r){let p=f.x-x.position.x,g=f.z-x.position.z,y=Math.hypot(p,g);y<7&&y>.5&&(x.position.x+=p/y*r*d,x.position.z+=g/y*r*d)}this.touching(x)&&(c.splice(m,1),this.remove(x),x.userData.good?(a++,this.sfx.collect(),this.fx.burst(x.position,tm,20,4,.9,.35,3),this.ui.toast("+ "+x.userData.label.userData.text,"good",1.6),h(!0)):(o++,this.miss(`«${x.userData.label.userData.text}» سيئة! ابتعد عنها.`,"bad",1.2),h(!1)),u())}return a>=t||l<=0}),this.ui.setTimer(null);for(let d of c)this.remove(d);a<t&&this.miss("انتهى الوقت! في الحياة نسارع إلى الخيرات قبل فوات الأوان."),this.tiltT=-.32,this.fx.fountain(this.panGood.position.clone(),[16766042,16777215,8380576],120,10),this.sfx.win(),this.counter(null),await this.say(Mt.akhirah.after)}},sh=class extends ds{async run(){await this.say(Mt.qadar.intro);let t=Ae(Mt.qadar.scenes).slice(0,this.pick(3,4,6)),e=0;for(let i of t){e++,this.counter(`الموقف ${rt(e)} / ${rt(t.length)}`),this.sky.setWeather(i.weather),await this.guard(this.sky.animateTo(i.time,2)),await this.say([i.text]);let n=Ae(i.opts),r=Math.atan2(this.player.pos.x-At.x,this.player.pos.z-At.z)+Math.PI,a=n.map((c,h)=>{let u=r+(h-1)*.9,d=At.x+Math.sin(u)*8,f=At.z+Math.cos(u)*8;return{o:c,x:d,z:f,m:this.marker(d,f,(c.correct,16769162),1.8,6),l:this.label(c.label,d,At.h+3.4,f,{scale:.72,maxWidth:480})}});this.objective(i.text,"اذهب إلى التصرّف الصحيح");let o=a.map(c=>this.enter(c,1.9)),l=await this.until(()=>{for(let c=0;c<a.length;c++)if(o[c]()){if(a[c].o.correct)return a[c];this.miss(a[c].o.why,"q"+c,1.5)}return null});this.good("أحسنت! هكذا يفعل المؤمن",ke(l.x,At.h+1,l.z)),this.fx.fountain(ke(l.x,At.h,l.z),[16766042,8380576,16777215],70,10),await this.sleep(.8);for(let c of a)this.remove(c.m),this.remove(c.l)}this.counter(null),this.sky.setWeather("clear"),await this.guard(this.sky.animateTo(10,2)),await this.say(Mt.qadar.after)}};var n1={shahada:Yc,salah:Zc,zakat:jc,sawm:Jc,hajj:Kc,allah:Qc,malaika:th,kutub:eh,rusul:ih,akhirah:nh,qadar:sh},em=Tt.saveKey,im={name:"",kind:"boy",diff:0,quality:null,sound:!0,stars:{},pearls:[],seenIntro:!1,finale:!1,pos:null},rh=s=>new Promise(t=>setTimeout(t,s*1e3)),rn=new L,Us=new L,ah=class{constructor(){this.mode="boot",this.stage=null,this.cine=null,this.navTarget=null,this.t=0,this.frameN=0,this.saveT=0,this._pendingLight=null,this.fireworks=!1}loadSave(){let t=null;try{t=JSON.parse(localStorage.getItem(em)||"null")}catch{t=null}return Object.assign(JSON.parse(JSON.stringify(im)),t||{})}persist(){try{localStorage.setItem(em,JSON.stringify(this.save))}catch{}}async init(){let t=document.getElementById("bootbar"),e=document.getElementById("boottxt"),i=(u,d)=>{t.style.width=Math.round(u*100)+"%",d&&(e.textContent=d)},n=()=>new Promise(u=>requestAnimationFrame(()=>setTimeout(u,0)));i(.05,"تحميل الخطوط العربية…");try{await Promise.race([Promise.all(["900 40px Cairo","700 40px Cairo","400 40px Cairo","700 40px Amiri"].map(u=>document.fonts.load(u,"بسم"))),rh(3)])}catch{}this.save=this.loadSave();let r=matchMedia("(pointer: coarse)").matches;this.save.quality===null&&(this.save.quality=r?0:1);let a=this.save.quality,o=document.getElementById("c");try{this.renderer=new pc({canvas:o,antialias:!1,powerPreference:"high-performance"})}catch(u){throw Tt.features.recite&&(document.getElementById("bootrecite").hidden=!1),u}let l=this.renderer;l.shadowMap.enabled=!0,l.shadowMap.type=Ts,l.toneMapping=Rs,l.toneMappingExposure=1,this.scene=new sa,this.camera=new gi(58,1,.3,4e3),this.sky=new Tc(this.scene),this.particles=new Lc(this.scene),this.audio=new Vc,this.input=new Gc(o),this.ui=new Xc(this),this.input.onTouchMode=()=>this.ui.setTouch(),this.input.onJoy=(u,d,f,m,x)=>this.ui.joy(u,d,f,m,x),r&&(this.input.isTouch=!0,this.ui.setTouch()),i(.15,"بناء الجزيرة والمعالم…"),await n(),this.world=new kc(this.scene,this.sky,this.particles,{veg:[.45,.75,1][a]},u=>i(.15+u*.75)),i(.92,"تجهيز الشخصيات…"),await n(),this.player=new Wc(this,this.save.kind),this.player.teleport(0,30,Math.PI),this.lantern=Zp(),this.lantern.position.set(1,9,30),this.scene.add(this.lantern);let c=new ze(4,4,{type:Ze,samples:a>=1?4:0});this.composer=new _c(l,c),this.composer.addPass(new vc(this.scene,this.camera)),this.bloom=new Rr(new at(256,256),.5,.65,1),this.composer.addPass(this.bloom),this.composer.addPass(new bc),this.buildPearls(),this.buildSiteMarkers(),this.applySettings(),this.refreshWorld();try{l.compile(this.scene,this.camera)}catch{}i(1,"جاهز!"),this._lw=0,this._lh=0,this.resize(),this.last=performance.now(),requestAnimationFrame(u=>this.frame(u));let h=document.getElementById("boot");h.style.opacity="0",setTimeout(()=>h.remove(),900),window.addEventListener("beforeunload",()=>this.persist()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.persist()}),this.showMenu()}applySettings(){let t=this.save,e=t.quality,i=window.devicePixelRatio||1;this.renderer.setPixelRatio([Math.min(i,1),Math.min(i,1.5),Math.min(i,2)][e]),this.bloom.enabled=e>=1;let n=[1024,2048,4096][e],r=this.sky.sun.shadow;r.mapSize.x!==n&&(r.mapSize.set(n,n),r.map&&(r.map.dispose(),r.map=null)),this.audio.setEnabled(t.sound),this._lw=0,this.ui.updateProgress()}resize(){let t=this.renderer.domElement,e=Math.max(2,t.clientWidth||innerWidth),i=Math.max(2,t.clientHeight||innerHeight);e===this._lw&&i===this._lh||(this._lw=e,this._lh=i,this.renderer.setSize(e,i,!1),this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(e,i),this.camera.aspect=e/i,this.camera.fov=e/i<.8?70:58,this.camera.clearViewOffset(),this.mode==="menu"&&e>=940?this.camera.setViewOffset(e,i,Math.min(.24*e,255),0,e,i):this.mode==="menu"&&i>=760&&e<700&&this.camera.setViewOffset(e,i,0,i*.335,e,i),this.particles.scale.value=i*this.renderer.getPixelRatio()*.9)}isDone(t){return!!this.save.stars[t]}isUnlocked(t){let e=_e.indexOf(t);return e===0||this.isDone(t)||this.isDone(_e[e-1])}nextStageId(){return _e.find(t=>!this.isDone(t))||null}refreshWorld(){let t=this.save.stars,e=this._pendingLight,i=l=>!!t[l]&&l!==e,[n,r]=Tt.progressGroups,a=_e.filter(l=>Re[l].kind===n.kind).map(i),o=r?_e.filter(l=>Re[l].kind===r.kind).map(i):[];for(;a.length<5;)a.push(!1);for(;o.length<6;)o.push(!1);this.world.monument&&this.world.monument.setProgress(a,o),this.world.peak&&this.world.peak.setLit(i("shahada")),this.refreshSiteMarkers(),this.ui.updateProgress()}buildSiteMarkers(){this.siteMarkers={};for(let t of _e){let e=Fe[t],i=Re[t],n=new Gt,r=Dc(16766042,2.4,70),a=Bi(`${i.icon} ${i.title}`,{scale:1});a.position.y=5.4,n.add(r,a),n.position.set(e.x,this.world.groundAt(e.x,e.z),e.z),n.userData={m:r,l:a},this.scene.add(n),this.siteMarkers[t]=n}}refreshSiteMarkers(){let t=this.nextStageId();for(let e of _e){let i=this.siteMarkers[e],n=this.isDone(e),r=this.isUnlocked(e);i.visible=r&&this.mode!=="stage",i.userData.m.userData.setColor(n?6284186:16766042);let a=i.userData.m.children[2];a.visible=e===t,i.userData.l.setText(`${Re[e].icon} ${Re[e].title}${n?" "+"★".repeat(this.save.stars[e]):""}`)}}buildPearls(){let t=as(777),e=this.world,i=[],n=[...Object.values(Fe),{x:0,z:0}];for(let r=0;r<6e3&&i.length<Gn.length;r++){let a=-320+t()*570,o=-240+t()*480,l=e.heightAt(a,o);if(l<2.2||l>40||i.some(u=>Math.hypot(u.x-a,u.z-o)<34)||n.some(u=>Math.hypot(u.x-a,u.z-o)<14))continue;let[c,h]=e.resolve(a,o,.9);Math.abs(c-a)+Math.abs(h-o)>.01||i.push({x:a,z:o})}this.pearls=i.map((r,a)=>{let o=Nc(8376831,.32);return o.position.set(r.x,e.groundAt(r.x,r.z)+1.3,r.z),o.userData.i=a,o.userData.baseY=o.position.y,o.visible=!this.save.pearls.includes(a),this.scene.add(o),o})}updatePearls(t,e){let i=this.player.pos;for(let n of this.pearls){if(!n.visible)continue;n.position.y=n.userData.baseY+Math.sin(e*2+n.userData.i)*.2,n.userData.core.rotation.y+=t*2;let r=n.position.x-i.x,a=n.position.z-i.z;r*r+a*a<2.2&&Math.abs(n.position.y-(i.y+1))<1.6&&this.mode!=="menu"&&(n.visible=!1,this.save.pearls.includes(n.userData.i)||this.save.pearls.push(n.userData.i),this.persist(),this.audio.sfx.collect(),this.particles.burst(n.position,8376831,30,4,1,.4,4),this.ui.toast(`💎 لؤلؤة معرفة (${rt(this.save.pearls.length)} / ${rt(Gn.length)}): ${Gn[n.userData.i]}`,"gold",6.5),this.ui.updateProgress())}}cinematic(t,e,i,{hold:n=!1,lookTo:r=null}={}){return new Promise(a=>{this.cine&&this.cine.res&&this.cine.res(),this.cine={curve:new pr(t),look:e.clone(),lookTo:r?r.clone():null,t:0,dur:i,hold:n,res:a,done:!1}})}endCine(){if(!this.cine)return;let t=this.cine;this.cine=null,t.done||t.res()}updateCine(t){let e=this.cine;e.t+=t;let i=re(e.t/e.dur,0,1),n=i*i*(3-2*i);this.camera.position.copy(e.curve.getPoint(n)),rn.copy(e.look),e.lookTo&&rn.lerp(e.lookTo,n),this.camera.lookAt(rn),i>=1&&!e.done&&(e.done=!0,e.res(),e.hold||(this.cine=null))}previewKind(t){t!==this.player.kind&&(this.player.setKind(t),this.player.syncVisual(0))}async showMenu(){this.mode="menu",this._lw=0,this.player.setFlying(!1),this.ui.showHud(!1),this.ui.setObjective(""),this.ui.setPrompt(null),this.ui.setNav(null),this.sky.speed=.06;let t=await this.ui.mainMenu();if(this.audio.init(),t.fresh){let e={quality:this.save.quality,sound:this.save.sound};this.save=Object.assign(JSON.parse(JSON.stringify(im)),e);for(let i of this.pearls)i.visible=!0}if(this.save.name=t.name,this.save.kind=t.kind,this.save.diff=t.diff,this.persist(),this.previewKind(t.kind),this.applySettings(),this.sky.speed=.02,this.ui.showHud(!0),this.refreshWorld(),!this.save.seenIntro)this.player.teleport(0,30,Math.PI),await this.intro();else{let e=this.save.pos;e&&Math.abs(e.x)<400&&Math.abs(e.z)<400?this.player.teleport(e.x,e.z,e.yaw):this.player.teleport(0,30,Math.PI),this.mode="free",this.ui.banner(`أهلًا بعودتك يا ${this.save.name||Tt.heroName}!`,"تابع رحلتك")}}async intro(){this.mode="cutscene";let t=[[-70,70,140],[80,60,90],[110,55,-40],[20,45,-120],[-60,40,-40],[-14,18,46]].map(i=>new L(...i)),e=this.cinematic(t,new L(0,10,0),20,{hold:!0});this.ui.banner(Tt.title,Tt.islandName),await this.ui.dialog(Mt.welcome),await Promise.race([e,rh(.1)]),this.endCine(),this.save.seenIntro=!0,this.persist(),this.mode="free",this.ui.toast(this.input.isTouch?Mt.controlsTouch:Mt.controls,"gold",9)}hudAction(t){if(!(this.mode==="menu"||this.mode==="boot")){if(t==="sound"){this.save.sound=!this.save.sound,this.applySettings(),this.persist();return}this.ui.busy||(t==="pause"?this.openPause():t==="map"?this.openMap():t==="journal"?this.ui.journal():t==="fly"&&this.toggleFlight())}}toggleFlight(){this.mode!=="free"||this.cine||this.ui.busy||this.player.frozen||(this.player.setFlying(!this.player.flying),this.player.flying?this.ui.toast(this.input.isTouch?"تحوّلت إلى حمامة! اضغط باستمرار على ↑ للصعود أو ↓ للنزول.":"تحوّلت إلى حمامة! المسافة للصعود، و C للنزول، و F للهبوط والعودة لهيئتك."):this.ui.toast("هبطت وعدت إلى هيئتك."))}async openPause(){let t=await this.ui.pause();if(t==="map")return this.openMap();if(t==="journal")return this.ui.journal();if(t==="settings"){await this.ui.settings(),this.persist();return}if(t==="how")return this.ui.howTo();if(t==="menu")return this.stage&&this.quitStage(!0),this.cine&&this.endCine(),this.persist(),this.showMenu()}async openMap(){let t=await this.ui.map();if(t){if(this.stage||this.mode!=="free"){this.ui.toast("أكمل التحدّي الحالي أو اخرج منه أولًا","bad");return}await this.travel(t)}}siteSpot(t){let e=Fe[t];if(e.angle!==void 0)return{x:it.garden.x+Math.sin(e.angle)*30,z:it.garden.z+Math.cos(e.angle)*30,yaw:Math.atan2(-Math.sin(e.angle),-Math.cos(e.angle))};let i=-e.x,n=30-e.z,r=Math.hypot(i,n)||1,a=e.x+i/r*7,o=e.z+n/r*7;return{x:a,z:o,yaw:Math.atan2(e.x-a,e.z-o)}}async travel(t){if(this.mode="cutscene",this.player.setFlying(!1),this.audio.sfx.whoosh(),await this.ui.fade(!0,.4),t==="plaza")this.player.teleport(0,30,Math.PI);else{let e=this.siteSpot(t);this.player.teleport(e.x,e.z,e.yaw)}await this.ui.fade(!1,.4),this.mode="free"}async startStage(t){if(this.stage||this.mode!=="free")return;let e=Re[t],i=new n1[t](this,t);this.stage=i,this.mode="stage",this.player.setFlying(!1),this.navTarget=null,this.ui.setPrompt(null),this.audio.sfx.whoosh(),await this.ui.fade(!0,.45),this.sky.speed=0,this.sky.setWeather("clear"),i.setup(),this.player.extraColliders=i.colliders;for(let d of i.colliders)d.br===void 0&&(d.br=d.hw!==void 0?Math.hypot(d.hw,d.hd):d.r);let n=i.start||this.siteSpot(t);this.player.teleport(n.x,n.z,n.yaw),this.refreshSiteMarkers(),this.ui.setStage(e.full),await this.ui.fade(!1,.45),this.ui.banner(e.full,e.place);let r=!1;try{await i.run();for(let d of i.colliders)d.br===void 0&&(d.br=d.r);i.objective("الاختبار الأخير","أجب عن الأسئلة لتحصل على النجوم"),await i.ask(jp(t,this.save.diff),"اختبار: "+e.title),r=!0}catch(d){d!==Xu&&(console.error(d),this.ui.toast("حدث خطأ غير متوقع، أعد المحاولة","bad"))}if(!r){this.stage===i&&this.endStage(i);return}let[a,o]=e.thr,l=i.mistakes,c=l<=a?3:l<=o?2:1,h=!this.isDone(t);if(this.save.stars[t]=Math.max(this.save.stars[t]||0,c),this.persist(),h&&(this._pendingLight=t),this.endStage(i),this.mode="cutscene",this.audio.sfx.win(),this.particles.fountain(this.player.pos.clone(),[16766042,16777215,8380576,8376831],140,13),await this.ui.result({id:t,stars:c})==="replay")return this._pendingLight=null,this.refreshWorld(),this.mode="free",this.startStage(t);await this.celebrate(t,h)}endStage(t){t.cleanup(),this.stage=null,this.mode="free";let e=this.player;e.extraColliders=null,e.frozen=!1,e.speedMul=1,e.char.setOutfit("normal"),e.char.setCarry(null),this.endCine(),this.navTarget=null,this.ui.setStage(null),this.ui.setObjective(""),this.ui.setNav(null),this.ui.setPrompt(null),this.sky.setWeather("clear"),this.sky.animateTo(10,2.5).then(()=>{this.stage||(this.sky.speed=.02)}),this.refreshWorld()}quitStage(t=!1){let e=this.stage;e&&(e.abort(),this.ui.closeAll(),this.endStage(e),t||this.ui.toast("خرجتَ من التحدّي، ويمكنك العودة إليه متى شئت.","gold"))}async celebrate(t,e){let i=Re[t],n=i.kind===Tt.progressGroups[0].kind;if(!e){this.mode="free",this.showNextHint();return}let r=_e.filter(y=>Re[y].kind===i.kind),a=r.indexOf(t),o=n?a/5*Math.PI*2:a/6*Math.PI*2+Math.PI/6,l=n?12:25.5,c=it.plaza.h+1.08,h=Math.sin(o)*l,u=-Math.cos(o)*l;this.mode="cutscene",await this.ui.fade(!0,.5);let d=l+(n?9:5);this.player.teleport(Math.sin(o)*d,-Math.cos(o)*d,Math.atan2(-Math.sin(o),Math.cos(o)));let f=new L(h,c+(n?7.5:4.4),u),m=[],x=n?15:9;for(let y=0;y<=4;y++){let M=o-.8+y*.4;m.push(new L(h+Math.sin(M)*x,c+(n?4:2.6)+y*.7,u-Math.cos(M)*x))}let p=this.cinematic(m,f,7);await this.ui.fade(!1,.5),await rh(.9),this._pendingLight=null,this.refreshWorld(),this.audio.sfx.win(),this.particles.fountain(new L(h,c+(n?13:5),u),[16766042,16777215,n?16771488:8376831],180,12);let g=_e.filter(y=>this.isDone(y)).length;if(this.ui.banner(n?`أضاء عمود ${i.title}!`:`أضاء مصباح ${i.title}!`,`${rt(g)} من ${rt(_e.length)} ${Tt.progressUnit}`),await p,this.mode="free",_e.every(y=>this.isDone(y))){this.save.finale||await this.finale();return}if(t==="hajj"){let y=this.cinematic([this.camera.position.clone(),new L(30,34,40)],new L(0,18,0),4,{hold:!0});this.mode="cutscene",await this.ui.dialog(["ما شاء الله تبارك الله! أضأتَ أعمدة الإسلام الخمسة، فاكتملت القبّة فوقها!","تذكّر: هذه الأركان هي الأعمدة التي يقوم عليها بناء الإسلام.","والآن إلى «حديقة الإيمان» في الشمال الشرقي، لنتعلّم أركان الإيمان الستة ونضيء مصابيحها."]),await y,this.endCine(),this.mode="free"}this.showNextHint()}showNextHint(){let t=this.nextStageId();t&&this.ui.toast(`التالي: ${Re[t].full} — اتبع السهم الذهبي ونور ${Tt.companionName}`,"gold",5)}async finale(){this.mode="cutscene",await this.ui.fade(!0,.6),this.sky.setTime(20.2),this.player.teleport(0,34,Math.PI);let t=[];for(let i=0;i<=8;i++){let n=i/8*Math.PI*2+.4;t.push(new L(Math.sin(n)*52,24+Math.sin(i)*5,Math.cos(n)*52))}let e=this.cinematic(t,new L(0,13,0),26,{hold:!0});await this.ui.fade(!1,.6),this.fireworks=!0,this.audio.sfx.win(),this.ui.banner("ما شاء الله!",`اكتملت ${Tt.title}`),await this.ui.dialog(Mt.finale),await Promise.race([e,rh(.1)]),this.endCine(),this.fireworks=!1,this.save.finale=!0,this.persist(),this.mode="free",await this.ui.certificate(),this.sky.animateTo(9.5,3).then(()=>this.sky.speed=.02),this.ui.toast("تجوّل في الجزيرة، واجمع لآلئ المعرفة، وأعد المراحل لتجمع كل النجوم!","gold",7)}updateFree(){let t=this.player.pos,e=null,i=4.4;for(let r of _e){let a=Fe[r],o=Math.hypot(t.x-a.x,t.z-a.z);o<i&&(i=o,e=r)}if(e){let r=Re[e];if(this.isUnlocked(e)){let a=this.save.stars[e];this.ui.setPrompt(`${r.icon} ${a?"أعد":"ابدأ"}: ${r.full}${a?" "+"★".repeat(a):""}`),!this.ui.busy&&this.input.take("interact")&&this.startStage(e)}else{let a=_e[_e.indexOf(e)-1];this.ui.setPrompt(`🔒 أكمل «${Re[a].title}» أولًا`,!0)}}else this.ui.setPrompt(null);let n=this.nextStageId();if(n){let r=Re[n];this.ui.setObjective(`التالي: ${r.full}`,`اذهب إلى «${r.place}» — اتبع السهم الذهبي`),this.navTarget=Fe[n]}else this.ui.setObjective(`أتممتَ ${Tt.title}! 🌟`,"تجوّل واجمع لآلئ المعرفة وأعد المراحل لتجمع النجوم"),this.navTarget=null}updateLantern(t,e){let i=this.lantern,n=this.player.pos,r=this.player.camYaw;rn.set(n.x+Math.cos(r)*.9-Math.sin(r)*.6,n.y+2.3+Math.sin(e*2)*.12,n.z-Math.sin(r)*.9-Math.cos(r)*.6);let a=this.navTarget;if(a&&this.mode!=="menu"){let l=a.x-n.x,c=a.z-n.z,h=Math.hypot(l,c);if(h>6){let u=Math.min(2.4,h*.2)*(.6+.4*Math.sin(e*1.6));rn.x+=l/h*u,rn.z+=c/h*u}}i.position.distanceToSquared(rn)>400&&i.position.copy(rn),i.position.x=Ue(i.position.x,rn.x,4,t),i.position.y=Ue(i.position.y,rn.y,4,t),i.position.z=Ue(i.position.z,rn.z,4,t),i.rotation.y+=t*.8;let o=this.sky.night;i.userData.light.intensity=3+o*18,i.userData.halo.scale.setScalar(1.4+o*1.2+Math.sin(e*3)*.08)}updateNav(){let t=this.navTarget;if(!t||this.mode==="menu"||this.cine){this.ui.setNav(null);return}let e=this.player.pos,i=t.x-e.x,n=t.z-e.z,r=Math.hypot(i,n);if(r<5){this.ui.setNav(null);return}this.camera.getWorldDirection(Us),Us.y=0,Us.normalize();let a=-Us.z,o=Us.x,l=Math.atan2(i*a+n*o,i*Us.x+n*Us.z);this.ui.setNav(l,r)}frame(t){requestAnimationFrame(l=>this.frame(l));let e=Math.min(.05,Math.max(1e-4,(t-this.last)/1e3));if(this.last=t,this.ui.recitation){this.input.endFrame();return}this.t+=e,this.frameN++;let i=this.t,n=this.ui,r=this.input;this.resize(),r.frame(e),Hu.value=i,Ou.value=i;let a=(this.mode==="free"||this.mode==="stage")&&!this.cine&&!n.busy;a&&r.take("fly")&&this.toggleFlight(),this.mode!=="menu"?this.player.update(e,r,a):this.player.syncVisual(e),this.cine?this.world.focus.copy(this.cine.look):this.world.focus.copy(this.player.pos),this.sky.update(e,this.camera,this.world.focus),this.world.update(e,i),this.stage&&this.stage.update(e,i),this.particles.update(e),this.updatePearls(e,i),this.updateLantern(e,i);for(let l in this.siteMarkers){let c=this.siteMarkers[l];c.visible&&c.userData.m.userData.update(i)}if(this.mode==="free"&&this.updateFree(),n.setFlight(this.mode==="free",this.player.flying),(this.mode==="free"||this.mode==="stage")&&!n.busy&&!this.cine&&(r.take("pause")?this.openPause():r.take("map")?this.openMap():r.take("journal")&&n.journal()),this.fireworks&&Math.random()<e*3){let l=[16766042,8376831,16740259,8380576,16777215,12946431],c=Math.random()*6.28,h=10+Math.random()*30;this.particles.burst(new L(Math.sin(c)*h,34+Math.random()*18,Math.cos(c)*h),l[Math.floor(Math.random()*l.length)],70,9,1.8,.55,3),this.audio.sfx.pop()}if(this.mode==="menu"){let l=i*.046-.24,h=this.camera.aspect<.8?81:Math.max(47,75/this.camera.aspect);this.camera.position.set(Math.sin(l)*h,21+Math.sin(i*.13)*4,Math.cos(l)*h),this.camera.lookAt(0,15,0)}else this.cine?this.updateCine(e):this.player.updateCamera(e,this.camera);if(this.world.monument&&this.world.monument.updateLabels(this.camera.position,this.mode!=="menu"),this.updateNav(),this.mode!=="menu"&&this.frameN%4===0&&n.drawMinimap(),this.mode==="free"&&this.player.onGround&&(this.saveT+=e,this.saveT>6)){this.saveT=0;let l=this.player.pos;this.save.pos={x:+l.x.toFixed(1),z:+l.z.toFixed(1),yaw:+this.player.yaw.toFixed(2)},this.persist()}let o=this.world.heightAt(this.player.pos.x,this.player.pos.z);this.audio.update(e,{night:this.sky.night,coast:1-We(1,7,o),rain:this.sky.rain,high:We(20,40,this.player.pos.y)}),this.composer.render(e),r.endFrame()}};var qu=document.getElementById("bootrecite");qu.onclick=()=>ro();var nm=document.getElementById("bootprayer");nm.onclick=()=>ro(void 0,{prayer:!0});var s1=new ah;s1.init().catch(s=>{console.error(s);let t=document.getElementById("boottxt");nm.hidden=qu.hidden,t&&(t.textContent=qu.hidden?"تعذّر تشغيل اللعبة: "+(s&&s.message?s.message:s):"تعذّر تشغيل الرسوم ثلاثية الأبعاد (WebGL). يمكنك فتح ركن التسميع.")});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
