(function(){let e=globalThis,t=typeof WorkerGlobalScope<`u`&&e instanceof WorkerGlobalScope,n=typeof e.name==`string`&&e.name.startsWith(`placement`)?e.name.slice(9).split(``)[0]:``,r=e.location;if(t)try{Object.defineProperty(e,"location",{configurable:!0,value:{search:n,href:r?.href,origin:r?.origin,pathname:r?.pathname,protocol:r?.protocol,host:r?.host}})}catch{}if(t&&e.document===void 0){let t=()=>({style:{},width:0,height:0,addEventListener(){},removeEventListener(){},setAttribute(){},getContext:()=>null}),n=()=>typeof OffscreenCanvas<`u`?new OffscreenCanvas(1,1):t();e.document={createElement:e=>String(e).toLowerCase()===`canvas`?n():t(),createElementNS:(e,r)=>String(r).toLowerCase()===`canvas`?n():t()}}
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
let i=1e3,a=1001,o=1002,s=1003,c=1006,l=1008,u=1015,d=1023,f=2300,p=2301,m=2302,h=2303,g=2400,_=2401,v=2402,y=`srgb`,b=`srgb-linear`,x=`linear`,S=7680,C=2e3;function w(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function T(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function E(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}let D={};function O(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function k(...e){e=O(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function A(...e){e=O(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ee(...e){let t=e.join(` `);t in D||(D[t]=!0,k(...e))}var j=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}};let M=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),te=1234567,ne=Math.PI/180,re=180/Math.PI;function ie(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(M[e&255]+M[e>>8&255]+M[e>>16&255]+M[e>>24&255]+`-`+M[t&255]+M[t>>8&255]+`-`+M[t>>16&15|64]+M[t>>24&255]+`-`+M[n&63|128]+M[n>>8&255]+`-`+M[n>>16&255]+M[n>>24&255]+M[r&255]+M[r>>8&255]+M[r>>16&255]+M[r>>24&255]).toLowerCase()}function N(e,t,n){return Math.max(t,Math.min(n,e))}function ae(e,t){return(e%t+t)%t}function oe(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function se(e,t,n){return e===t?0:(n-e)/(t-e)}function ce(e,t,n){return(1-n)*e+n*t}function le(e,t,n,r){return ce(e,t,1-Math.exp(-n*r))}function ue(e,t=1){return t-Math.abs(ae(e,t*2)-t)}function de(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function fe(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function pe(e,t){return e+Math.floor(Math.random()*(t-e+1))}function me(e,t){return e+Math.random()*(t-e)}function he(e){return e*(.5-Math.random())}function ge(e){e!==void 0&&(te=e);let t=te+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _e(e){return e*ne}function ve(e){return e*re}function ye(e){return!(e&e-1)&&e!==0}function be(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function xe(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Se(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:k(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Ce(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function we(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}let Te={DEG2RAD:ne,RAD2DEG:re,generateUUID:ie,clamp:N,euclideanModulo:ae,mapLinear:oe,inverseLerp:se,lerp:ce,damp:le,pingpong:ue,smoothstep:de,smootherstep:fe,randInt:pe,randFloat:me,randFloatSpread:he,seededRandom:ge,degToRad:_e,radToDeg:ve,isPowerOfTwo:ye,ceilPowerOfTwo:be,floorPowerOfTwo:xe,setQuaternionFromProperEuler:Se,normalize:we,denormalize:Ce};var P=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=N(this.x,e.x,t.x),this.y=N(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=N(this.x,e,t),this.y=N(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(N(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(N(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ee=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:k(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(N(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Oe.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Oe.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=N(this.x,e.x,t.x),this.y=N(this.y,e.y,t.y),this.z=N(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=N(this.x,e,t),this.y=N(this.y,e,t),this.z=N(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(N(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return De.copy(this).projectOnVector(e),this.sub(De)}reflect(e){return this.sub(De.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(N(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};let De=new F,Oe=new Ee;var I=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ee(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ke.makeScale(e,t)),this}rotate(e){return ee(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ke.makeRotation(-e)),this}translate(e,t){return ee(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ke.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};let ke=new I,Ae=new I().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),je=new I().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Me(){let e={enabled:!0,workingColorSpace:b,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n?e:(this.spaces[t].transfer===`srgb`&&(e.r=Pe(e.r),e.g=Pe(e.g),e.b=Pe(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Fe(e.r),e.g=Fe(e.g),e.b=Fe(e.b)),e)},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?x:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return ee(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return ee(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[b]:{primaries:t,whitePoint:r,transfer:x,toXYZ:Ae,fromXYZ:je,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:y},outputColorSpaceConfig:{drawingBufferColorSpace:y}},[y]:{primaries:t,whitePoint:r,transfer:`srgb`,toXYZ:Ae,fromXYZ:je,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:y}}}),e}let Ne=Me();function Pe(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Fe(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}let Ie;var Le=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ie===void 0&&(Ie=E(`canvas`)),Ie.width=e.width,Ie.height=e.height;let t=Ie.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Ie}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=E(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Pe(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Pe(t[e]/255)*255):t[e]=Pe(t[e]);return{data:t,width:e.width,height:e.height}}return k(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}};let Re=0;var ze=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Re++}),this.uuid=ie(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Be(r[t].image)):e.push(Be(r[t]))}else e=Be(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Be(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Le.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(k(`Texture: Unable to serialize Texture.`),{})}let Ve=0,He=new F;var Ue=class e extends j{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=a,i=a,o=c,s=l,u=d,f=1009,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ve++}),this.uuid=ie(),this.name=``,this.source=new ze(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=u,this.internalFormat=null,this.type=f,this.offset=new P(0,0),this.repeat=new P(1,1),this.center=new P(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new I,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(He).x}get height(){return this.source.getSize(He).y}get depth(){return this.source.getSize(He).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){k(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){k(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case i:e.x-=Math.floor(e.x);break;case a:e.x=e.x<0?0:1;break;case o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case i:e.y-=Math.floor(e.y);break;case a:e.y=e.y<0?0:1;break;case o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ue.DEFAULT_IMAGE=null,Ue.DEFAULT_MAPPING=300,Ue.DEFAULT_ANISOTROPY=1;var We=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=N(this.x,e.x,t.x),this.y=N(this.y,e.y,t.y),this.z=N(this.z,e.z,t.z),this.w=N(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=N(this.x,e,t),this.y=N(this.y,e,t),this.z=N(this.z,e,t),this.w=N(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(N(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},L=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ge.setFromMatrixColumn(e,0).length(),i=1/Ge.setFromMatrixColumn(e,1).length(),a=1/Ge.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qe,e,Je)}lookAt(e,t,n){let r=this.elements;return Ze.subVectors(e,t),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),Ye.crossVectors(n,Ze),Ye.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),Ye.crossVectors(n,Ze)),Ye.normalize(),Xe.crossVectors(Ze,Ye),r[0]=Ye.x,r[4]=Xe.x,r[8]=Ze.x,r[1]=Ye.y,r[5]=Xe.y,r[9]=Ze.y,r[2]=Ye.z,r[6]=Xe.z,r[10]=Ze.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*j+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*j+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*j+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*j+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Ge.set(r[0],r[1],r[2]).length(),o=Ge.set(r[4],r[5],r[6]).length(),s=Ge.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Ke.copy(this);let c=1/a,l=1/o,u=1/s;return Ke.elements[0]*=c,Ke.elements[1]*=c,Ke.elements[2]*=c,Ke.elements[4]*=l,Ke.elements[5]*=l,Ke.elements[6]*=l,Ke.elements[8]*=u,Ke.elements[9]*=u,Ke.elements[10]*=u,t.setFromRotationMatrix(Ke),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=C,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=C,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};let Ge=new F,Ke=new L,qe=new F(0,0,0),Je=new F(1,1,1),Ye=new F,Xe=new F,Ze=new F,Qe=new L,$e=new Ee;var et=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(N(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-N(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(N(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-N(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(N(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-N(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:k(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qe.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qe,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $e.setFromEuler(this),this.setFromQuaternion($e,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};et.DEFAULT_ORDER=`XYZ`;var tt=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&(1<<e|0))}};let nt=0,rt=new F,it=new Ee,at=new L,ot=new F,st=new F,ct=new F,lt=new Ee,ut=new F(1,0,0),dt=new F(0,1,0),ft=new F(0,0,1),pt={type:`added`},mt={type:`removed`},ht={type:`childadded`,child:null},gt={type:`childremoved`,child:null};var _t=class e extends j{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nt++}),this.uuid=ie(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new F,n=new et,r=new Ee,i=new F(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new L},normalMatrix:{value:new I}}),this.matrix=new L,this.matrixWorld=new L,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return it.setFromAxisAngle(e,t),this.quaternion.multiply(it),this}rotateOnWorldAxis(e,t){return it.setFromAxisAngle(e,t),this.quaternion.premultiply(it),this}rotateX(e){return this.rotateOnAxis(ut,e)}rotateY(e){return this.rotateOnAxis(dt,e)}rotateZ(e){return this.rotateOnAxis(ft,e)}translateOnAxis(e,t){return rt.copy(e).applyQuaternion(this.quaternion),this.position.add(rt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ut,e)}translateY(e){return this.translateOnAxis(dt,e)}translateZ(e){return this.translateOnAxis(ft,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(at.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ot.copy(e):ot.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),st.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?at.lookAt(st,ot,this.up):at.lookAt(ot,st,this.up),this.quaternion.setFromRotationMatrix(at),r&&(at.extractRotation(r.matrixWorld),it.setFromRotationMatrix(at),this.quaternion.premultiply(it.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(A(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pt),ht.child=e,this.dispatchEvent(ht),ht.child=null):A(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mt),gt.child=e,this.dispatchEvent(gt),gt.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),at.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),at.multiply(e.parent.matrixWorld)),e.applyMatrix4(at),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pt),ht.child=e,this.dispatchEvent(ht),ht.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(st,e,ct),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(st,lt,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};_t.DEFAULT_UP=new F(0,1,0),_t.DEFAULT_MATRIX_AUTO_UPDATE=!0,_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vt=class extends _t{constructor(){super(),this.isGroup=!0,this.type=`Group`}};let yt={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bt={h:0,s:0,l:0},xt={h:0,s:0,l:0};function St(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var R=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=y){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ne.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ne.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ne.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ne.workingColorSpace){if(e=ae(e,1),t=N(t,0,1),n=N(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=St(i,r,e+1/3),this.g=St(i,r,e),this.b=St(i,r,e-1/3)}return Ne.colorSpaceToWorking(this,r),this}setStyle(e,t=y){function n(t){t!==void 0&&parseFloat(t)<1&&k(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:k(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);k(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=y){let n=yt[e.toLowerCase()];return n===void 0?k(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pe(e.r),this.g=Pe(e.g),this.b=Pe(e.b),this}copyLinearToSRGB(e){return this.r=Fe(e.r),this.g=Fe(e.g),this.b=Fe(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=y){return Ne.workingToColorSpace(Ct.copy(this),e),Math.round(N(Ct.r*255,0,255))*65536+Math.round(N(Ct.g*255,0,255))*256+Math.round(N(Ct.b*255,0,255))}getHexString(e=y){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ne.workingColorSpace){Ne.workingToColorSpace(Ct.copy(this),t);let n=Ct.r,r=Ct.g,i=Ct.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Ne.workingColorSpace){return Ne.workingToColorSpace(Ct.copy(this),t),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e=y){Ne.workingToColorSpace(Ct.copy(this),e);let t=Ct.r,n=Ct.g,r=Ct.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(bt),this.setHSL(bt.h+e,bt.s+t,bt.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bt),e.getHSL(xt);let n=ce(bt.h,xt.h,t),r=ce(bt.s,xt.s,t),i=ce(bt.l,xt.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};let Ct=new R;R.NAMES=yt;let wt=new F,Tt=new F,Et=new F,Dt=new F,Ot=new F,kt=new F,At=new F,jt=new F,Mt=new F,Nt=new F,Pt=new We,Ft=new We,It=new We;var Lt=class e{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),wt.subVectors(e,t),r.cross(wt);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){wt.subVectors(r,t),Tt.subVectors(n,t),Et.subVectors(e,t);let a=wt.dot(wt),o=wt.dot(Tt),s=wt.dot(Et),c=Tt.dot(Tt),l=Tt.dot(Et),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Dt)!==null&&Dt.x>=0&&Dt.y>=0&&Dt.x+Dt.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Dt)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Dt.x),s.addScaledVector(a,Dt.y),s.addScaledVector(o,Dt.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Pt.setScalar(0),Ft.setScalar(0),It.setScalar(0),Pt.fromBufferAttribute(e,t),Ft.fromBufferAttribute(e,n),It.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Pt,i.x),a.addScaledVector(Ft,i.y),a.addScaledVector(It,i.z),a}static isFrontFacing(e,t,n,r){return wt.subVectors(n,t),Tt.subVectors(e,t),wt.cross(Tt).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wt.subVectors(this.c,this.b),Tt.subVectors(this.a,this.b),wt.cross(Tt).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ot.subVectors(r,n),kt.subVectors(i,n),jt.subVectors(e,n);let s=Ot.dot(jt),c=kt.dot(jt);if(s<=0&&c<=0)return t.copy(n);Mt.subVectors(e,r);let l=Ot.dot(Mt),u=kt.dot(Mt);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(Ot,a);Nt.subVectors(e,i);let f=Ot.dot(Nt),p=kt.dot(Nt);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(kt,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return At.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(At,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ot,a).addScaledVector(kt,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rt=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Bt):Bt.fromBufferAttribute(r,t),Bt.applyMatrix4(e.matrixWorld),this.expandByPoint(Bt);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Vt.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Vt.copy(e.boundingBox)),Vt.applyMatrix4(e.matrixWorld),this.union(Vt)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bt),Bt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Jt),Yt.subVectors(this.max,Jt),Ht.subVectors(e.a,Jt),Ut.subVectors(e.b,Jt),Wt.subVectors(e.c,Jt),Gt.subVectors(Ut,Ht),Kt.subVectors(Wt,Ut),qt.subVectors(Ht,Wt);let t=[0,-Gt.z,Gt.y,0,-Kt.z,Kt.y,0,-qt.z,qt.y,Gt.z,0,-Gt.x,Kt.z,0,-Kt.x,qt.z,0,-qt.x,-Gt.y,Gt.x,0,-Kt.y,Kt.x,0,-qt.y,qt.x,0];return!Qt(t,Ht,Ut,Wt,Yt)||(t=[1,0,0,0,1,0,0,0,1],!Qt(t,Ht,Ut,Wt,Yt))?!1:(Xt.crossVectors(Gt,Kt),t=[Xt.x,Xt.y,Xt.z],Qt(t,Ht,Ut,Wt,Yt))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}};let zt=[new F,new F,new F,new F,new F,new F,new F,new F],Bt=new F,Vt=new Rt,Ht=new F,Ut=new F,Wt=new F,Gt=new F,Kt=new F,qt=new F,Jt=new F,Yt=new F,Xt=new F,Zt=new F;function Qt(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Zt.fromArray(e,a);let o=i.x*Math.abs(Zt.x)+i.y*Math.abs(Zt.y)+i.z*Math.abs(Zt.z),s=t.dot(Zt),c=n.dot(Zt),l=r.dot(Zt);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}let z=new F,$t=new P,en=0;var tn=class extends j{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:en++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=u,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXY(t,$t.x,$t.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)z.fromBufferAttribute(this,t),z.applyMatrix3(e),this.setXYZ(t,z.x,z.y,z.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)z.fromBufferAttribute(this,t),z.applyMatrix4(e),this.setXYZ(t,z.x,z.y,z.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)z.fromBufferAttribute(this,t),z.applyNormalMatrix(e),this.setXYZ(t,z.x,z.y,z.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)z.fromBufferAttribute(this,t),z.transformDirection(e),this.setXYZ(t,z.x,z.y,z.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ce(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=we(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ce(t,this.array)),t}setX(e,t){return this.normalized&&(t=we(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ce(t,this.array)),t}setY(e,t){return this.normalized&&(t=we(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ce(t,this.array)),t}setZ(e,t){return this.normalized&&(t=we(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ce(t,this.array)),t}setW(e,t){return this.normalized&&(t=we(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=we(t,this.array),n=we(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=we(t,this.array),n=we(n,this.array),r=we(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=we(t,this.array),n=we(n,this.array),r=we(r,this.array),i=we(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:`dispose`})}},nn=class extends tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},rn=class extends tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},an=class extends tn{constructor(e,t,n){super(new Float32Array(e),t,n)}};let on=new Rt,sn=new F,cn=new F;var ln=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?on.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sn.subVectors(e,this.center);let t=sn.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(sn,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cn.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sn.copy(e.center).add(cn)),this.expandByPoint(sn.copy(e.center).sub(cn))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};let un=0,dn=new L,fn=new _t,pn=new F,mn=new Rt,hn=new Rt,B=new F;var gn=class e extends j{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:un++}),this.uuid=ie(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(w(e)?rn:nn)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new I().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return fn.lookAt(e),fn.updateMatrix(),this.applyMatrix4(fn.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pn).negate(),this.translate(pn.x,pn.y,pn.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new an(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&k(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){A(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mn.setFromBufferAttribute(n),this.morphTargetsRelative?(B.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(B),B.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(B)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&A(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){A(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];hn.setFromBufferAttribute(n),this.morphTargetsRelative?(B.addVectors(mn.min,hn.min),mn.expandByPoint(B),B.addVectors(mn.max,hn.max),mn.expandByPoint(B)):(mn.expandByPoint(hn.min),mn.expandByPoint(hn.max))}mn.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)B.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(B));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)B.fromBufferAttribute(a,t),o&&(pn.fromBufferAttribute(e,t),B.add(pn)),r=Math.max(r,n.distanceToSquared(B))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&A(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){A(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new tn(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new F,s[e]=new F;let c=new F,l=new F,u=new F,d=new P,f=new P,p=new P,m=new F,h=new F;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new F,y=new F,b=new F,x=new F;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new tn(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new F,i=new F,a=new F,o=new F,s=new F,c=new F,l=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)B.fromBufferAttribute(e,t),B.normalize(),e.setXYZ(t,B.x,B.y,B.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new tn(a,r,i)}if(this.index===null)return k(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}};let _n=0;var vn=class extends j{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_n++}),this.uuid=ie(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new R(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=S,this.stencilZFail=S,this.stencilZPass=S,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){k(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){k(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new R().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new P().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new P().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}};let yn=new F,bn=new F,xn=new F,Sn=new F,Cn=new F,wn=new F,Tn=new F;var En=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yn.copy(this.origin).addScaledVector(this.direction,t),yn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){bn.copy(e).add(t).multiplyScalar(.5),xn.copy(t).sub(e).normalize(),Sn.copy(this.origin).sub(bn);let i=e.distanceTo(t)*.5,a=-this.direction.dot(xn),o=Sn.dot(this.direction),s=-Sn.dot(xn),c=Sn.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(bn).addScaledVector(xn,d),f}intersectSphere(e,t){yn.subVectors(e.center,this.origin);let n=yn.dot(this.direction),r=yn.dot(yn)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,yn)!==null}intersectTriangle(e,t,n,r,i){Cn.subVectors(t,e),wn.subVectors(n,e),Tn.crossVectors(Cn,wn);let a=this.direction.dot(Tn),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Sn.subVectors(this.origin,e);let s=o*this.direction.dot(wn.crossVectors(Sn,wn));if(s<0)return null;let c=o*this.direction.dot(Cn.cross(Sn));if(c<0||s+c>a)return null;let l=-o*Sn.dot(Tn);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dn=class extends vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new R(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new et,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};let On=new L,kn=new En,An=new ln,jn=new F,Mn=new F,Nn=new F,Pn=new F,Fn=new F,In=new F,Ln=new F,Rn=new F;var zn=class extends _t{constructor(e=new gn,t=new Dn){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){In.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Fn.fromBufferAttribute(s,e),a?In.addScaledVector(Fn,r):In.addScaledVector(Fn.sub(t),r))}t.add(In)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),An.copy(n.boundingSphere),An.applyMatrix4(i),kn.copy(e.ray).recast(e.near),!(An.containsPoint(kn.origin)===!1&&(kn.intersectSphere(An,jn)===null||kn.origin.distanceToSquared(jn)>(e.far-e.near)**2))&&(On.copy(i).invert(),kn.copy(e.ray).applyMatrix4(On),(n.boundingBox===null||kn.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,kn)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Vn(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Vn(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Vn(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Vn(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Bn(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Rn.copy(s),Rn.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Rn);return l<n.near||l>n.far?null:{distance:l,point:Rn.clone(),object:e}}function Vn(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Mn),e.getVertexPosition(c,Nn),e.getVertexPosition(l,Pn);let u=Bn(e,t,n,r,Mn,Nn,Pn,Ln);if(u){let e=new F;Lt.getBarycoord(Ln,Mn,Nn,Pn,e),i&&(u.uv=Lt.getInterpolatedAttribute(i,s,c,l,e,new P)),a&&(u.uv1=Lt.getInterpolatedAttribute(a,s,c,l,e,new P)),o&&(u.normal=Lt.getInterpolatedAttribute(o,s,c,l,e,new F),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new F,materialIndex:0};Lt.getNormal(Mn,Nn,Pn,t.normal),u.face=t,u.barycoord=e}return u}var Hn=class extends Ue{constructor(e=null,t=1,n=1,r,i,a,o,c,l=s,u=s,d,f){super(null,a,o,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Un=class extends tn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};let Wn=new L,Gn=new L,Kn=[],qn=new Rt,Jn=new L,Yn=new zn,Xn=new ln;var Zn=class extends zn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Un(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Jn)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wn),qn.copy(e.boundingBox).applyMatrix4(Wn),this.boundingBox.union(qn)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ln),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wn),Xn.copy(e.boundingSphere).applyMatrix4(Wn),this.boundingSphere.union(Xn)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Yn.geometry=this.geometry,Yn.material=this.material,Yn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xn.copy(this.boundingSphere),Xn.applyMatrix4(n),e.ray.intersectsSphere(Xn)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Wn),Gn.multiplyMatrices(n,Wn),Yn.matrixWorld=Gn,Yn.raycast(e,Kn);for(let e=0,n=Kn.length;e<n;e++){let n=Kn[e];n.instanceId=i,n.object=this,t.push(n)}Kn.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Un(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hn(new Float32Array(r*this.count),r,this.count,1028,u));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};let Qn=new F,$n=new F,er=new I;var tr=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Qn.subVectors(n,t).cross($n.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Qn),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||er.getNormalMatrix(e),r=this.coplanarPoint(Qn).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}};let nr=new ln,rr=new P(.5,.5),ir=new F;var ar=class{constructor(e=new tr,t=new tr,n=new tr,r=new tr,i=new tr,a=new tr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=C,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(e){nr.center.set(0,0,0);let t=rr.distanceTo(e.center);return nr.radius=.7071067811865476+t,nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ir.x=r.normal.x>0?e.max.x:e.min.x,ir.y=r.normal.y>0?e.max.y:e.min.y,ir.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ir)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},or=class extends Ue{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},sr=class e extends gn{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new an(c,3)),this.setAttribute(`normal`,new an(l,3)),this.setAttribute(`uv`,new an(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new F;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},cr=class e extends gn{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new an(i,3)),this.setAttribute(`normal`,new an(i.slice(),3)),this.setAttribute(`uv`,new an(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new F,r=new F,i=new F;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new F;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new F;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new F,t=new F,n=new F,r=new F,o=new P,s=new P,c=new P;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},lr=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){k(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new P:new F);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,r=[],i=[],a=[],o=new F,s=new L;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new F)}i[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(N(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(N(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function ur(e,t){let n=1-e;return n*n*t}function dr(e,t){return 2*(1-e)*e*t}function fr(e,t){return e*e*t}function pr(e,t,n,r){return ur(e,t)+dr(e,n)+fr(e,r)}function mr(e,t){let n=1-e;return n*n*n*t}function hr(e,t){let n=1-e;return 3*n*n*e*t}function gr(e,t){return 3*(1-e)*e*e*t}function _r(e,t){return e*e*e*t}function vr(e,t,n,r,i){return mr(e,t)+hr(e,n)+gr(e,r)+_r(e,i)}var yr=class extends lr{constructor(e=new F,t=new F,n=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new F){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(vr(e,r.x,i.x,a.x,o.x),vr(e,r.y,i.y,a.y,o.y),vr(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},br=class extends lr{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(pr(e,r.x,i.x,a.x),pr(e,r.y,i.y,a.y),pr(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xr=class e extends cr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}};function Sr(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(wr(i))i.isRenderTargetTexture?(k(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(wr(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Cr(e){let t={};for(let n=0;n<e.length;n++){let r=Sr(e[n]);for(let e in r)t[e]=r[e]}return t}function wr(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}var Tr=class extends vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new R(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new R(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new P(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new et,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Er(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}var Dr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Or=class extends Dr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:g,endingEnd:g}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case _:i=e,o=2*t-n;break;case v:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case _:a=e,s=2*n-t;break;case v:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},kr=class extends Dr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ar=class extends Dr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},jr=class extends Dr{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=(n-t)/(r-t),S,C,w,T,E;for(let e=0;e<8;e++){S=x*x,C=S*x,w=1-x,T=w*w,E=T*w;let e=E*t+3*T*x*g+3*w*S*y+C*r-n;if(Math.abs(e)<1e-10)break;let i=3*T*(g-t)+6*w*x*(y-g)+3*S*(r-y);if(Math.abs(i)<1e-10)break;x-=e/i,x=Math.max(0,Math.min(1,x))}i[p]=E*o+3*T*x*_+3*w*S*b+C*m}return i}},Mr=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Er(t,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Er(e.times,Array),values:Er(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ar(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Or(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new jr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case f:t=this.InterpolantFactoryMethodDiscrete;break;case p:t=this.InterpolantFactoryMethodLinear;break;case m:t=this.InterpolantFactoryMethodSmooth;break;case h:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return k(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return f;case this.InterpolantFactoryMethodLinear:return p;case this.InterpolantFactoryMethodSmooth:return m;case this.InterpolantFactoryMethodBezier:return h}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(A(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(A(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){A(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){A(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&T(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){A(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===m,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Mr.prototype.ValueTypeName=``,Mr.prototype.TimeBufferType=Float32Array,Mr.prototype.ValueBufferType=Float32Array,Mr.prototype.DefaultInterpolation=p;var Nr=class extends Mr{constructor(e,t,n){super(e,t,n)}};Nr.prototype.ValueTypeName=`bool`,Nr.prototype.ValueBufferType=Array,Nr.prototype.DefaultInterpolation=f,Nr.prototype.InterpolantFactoryMethodLinear=void 0,Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pr=class extends Mr{constructor(e,t,n,r){super(e,t,n,r)}};Pr.prototype.ValueTypeName=`color`;var Fr=class extends Mr{constructor(e,t,n,r){super(e,t,n,r)}};Fr.prototype.ValueTypeName=`number`;var Ir=class extends Dr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Ee.slerpFlat(i,0,a,c-o,a,c,s);return i}},Lr=class extends Mr{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ir(this.times,this.values,this.getValueSize(),e)}};Lr.prototype.ValueTypeName=`quaternion`,Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Rr=class extends Mr{constructor(e,t,n){super(e,t,n)}};Rr.prototype.ValueTypeName=`string`,Rr.prototype.ValueBufferType=Array,Rr.prototype.DefaultInterpolation=f,Rr.prototype.InterpolantFactoryMethodLinear=void 0,Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var zr=class extends Mr{constructor(e,t,n,r){super(e,t,n,r)}};zr.prototype.ValueTypeName=`vector`;let Br={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Vr(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Vr(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Vr(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}let Hr=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}};var Ur=class{constructor(e){this.manager=e===void 0?Hr:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ur.DEFAULT_MATERIAL_NAME=`__DEFAULT`;let Wr=new WeakMap;var Gr=class extends Ur{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Br.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Wr.get(a);e===void 0&&(e=[],Wr.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=E(`img`);function s(){l(),t&&t(this);let n=Wr.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Wr.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Br.remove(`image:${e}`);let n=Wr.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Wr.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Br.add(`image:${e}`,o),i.manager.itemStart(e),o.src=e,o}};let Kr=new F,qr=new Ee,Jr=new F;var Yr=class extends _t{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new L,this.projectionMatrix=new L,this.projectionMatrixInverse=new L,this.coordinateSystem=C,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Kr,qr,Jr),Jr.x===1&&Jr.y===1&&Jr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kr,qr,Jr.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Kr,qr,Jr),Jr.x===1&&Jr.y===1&&Jr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kr,qr,Jr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Xr=class extends Yr{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};let Zr=RegExp(`[\\[\\]\\.:\\/]`,`g`),Qr=RegExp(`^((?:[^\\[\\]\\.:\\/]+[\\/:])*)([^\\[\\]:\\/]+)?(?:\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?)?\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?$`),$r=[`material`,`materials`,`bones`,`map`];var ei=class{constructor(e,t,n){let r=n||V.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},V=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Zr,``)}static parseTrackName(e){let t=Qr.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);$r.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){k(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){A(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){A(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){A(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){A(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){A(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){A(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){A(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;A(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){A(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){A(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};V.Composite=ei,V.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},V.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},V.prototype.GetterByBindingType=[V.prototype._getValue_direct,V.prototype._getValue_array,V.prototype._getValue_arrayElement,V.prototype._getValue_toArray],V.prototype.SetterByBindingTypeAndVersioning=[[V.prototype._setValue_direct,V.prototype._setValue_direct_setNeedsUpdate,V.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[V.prototype._setValue_array,V.prototype._setValue_array_setNeedsUpdate,V.prototype._setValue_array_setMatrixWorldNeedsUpdate],[V.prototype._setValue_arrayElement,V.prototype._setValue_arrayElement_setNeedsUpdate,V.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[V.prototype._setValue_fromArray,V.prototype._setValue_fromArray_setNeedsUpdate,V.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`185`}})),typeof window<`u`&&(window.__THREE__?k(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`185`);
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
let H={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},U={common:{diffuse:{value:new R(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new I},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new I}},envmap:{envMap:{value:null},envMapRotation:{value:new I},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new I}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new I}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new I},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new I},normalScale:{value:new P(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new I},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new I}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new I}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new I}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new R(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new R(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0},uvTransform:{value:new I}},sprite:{diffuse:{value:new R(16777215)},opacity:{value:1},center:{value:new P(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new I},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0}}},ti={basic:{uniforms:Cr([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:H.meshbasic_vert,fragmentShader:H.meshbasic_frag},lambert:{uniforms:Cr([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new R(0)},envMapIntensity:{value:1}}]),vertexShader:H.meshlambert_vert,fragmentShader:H.meshlambert_frag},phong:{uniforms:Cr([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new R(0)},specular:{value:new R(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:H.meshphong_vert,fragmentShader:H.meshphong_frag},standard:{uniforms:Cr([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new R(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:H.meshphysical_vert,fragmentShader:H.meshphysical_frag},toon:{uniforms:Cr([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new R(0)}}]),vertexShader:H.meshtoon_vert,fragmentShader:H.meshtoon_frag},matcap:{uniforms:Cr([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:H.meshmatcap_vert,fragmentShader:H.meshmatcap_frag},points:{uniforms:Cr([U.points,U.fog]),vertexShader:H.points_vert,fragmentShader:H.points_frag},dashed:{uniforms:Cr([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:H.linedashed_vert,fragmentShader:H.linedashed_frag},depth:{uniforms:Cr([U.common,U.displacementmap]),vertexShader:H.depth_vert,fragmentShader:H.depth_frag},normal:{uniforms:Cr([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:H.meshnormal_vert,fragmentShader:H.meshnormal_frag},sprite:{uniforms:Cr([U.sprite,U.fog]),vertexShader:H.sprite_vert,fragmentShader:H.sprite_frag},background:{uniforms:{uvTransform:{value:new I},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:H.background_vert,fragmentShader:H.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new I}},vertexShader:H.backgroundCube_vert,fragmentShader:H.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:H.cube_vert,fragmentShader:H.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:H.equirect_vert,fragmentShader:H.equirect_frag},distance:{uniforms:Cr([U.common,U.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:H.distance_vert,fragmentShader:H.distance_frag},shadow:{uniforms:Cr([U.lights,U.fog,{color:{value:new R(0)},opacity:{value:1}}]),vertexShader:H.shadow_vert,fragmentShader:H.shadow_frag}};ti.physical={uniforms:Cr([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new I},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new I},clearcoatNormalScale:{value:new P(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new I},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new I},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new I},sheen:{value:0},sheenColor:{value:new R(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new I},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new I},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new I},transmissionSamplerSize:{value:new P},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new I},attenuationDistance:{value:0},attenuationColor:{value:new R(0)},specularColor:{value:new R(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new I},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new I},anisotropyVector:{value:new P},anisotropyMap:{value:null},anisotropyMapTransform:{value:new I}}]),vertexShader:H.meshphysical_vert,fragmentShader:H.meshphysical_frag},new I().set(-1,0,0,0,1,0,0,0,1),new I().set(-1,0,0,0,1,0,0,0,1),new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function ni(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c={},l={},u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=[`setX`,`setY`,`setZ`,`setW`];for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.attributes[n];c[n]=new r.constructor(new r.array.constructor(r.count*r.itemSize),r.itemSize,r.normalized);let i=e.morphAttributes[n];i&&(l[n]||(l[n]=[]),i.forEach((e,t)=>{let r=new e.array.constructor(e.count*e.itemSize);l[n][t]=new e.constructor(r,e.itemSize,e.normalized)}))}let p=t*.5,m=10**Math.log10(1/t),h=p*m;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${~~(r[d[e]](i)*m+h)},`}if(a in n)u.push(n[a]);else{for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),a=e.morphAttributes[n],u=r.itemSize,p=c[n],m=l[n];for(let e=0;e<u;e++){let t=d[e],n=f[e];if(p[n](o,r[t](i)),a)for(let e=0,r=a.length;e<r;e++)m[e][n](o,a[e][t](i))}}n[a]=o,u.push(o),o++}}let g=e.clone();for(let t in e.attributes){let e=c[t];if(g.setAttribute(t,new e.constructor(e.array.slice(0,o*e.itemSize),e.itemSize,e.normalized)),t in l)for(let e=0;e<l[t].length;e++){let n=l[t][e];g.morphAttributes[t][e]=new n.constructor(n.array.slice(0,o*n.itemSize),n.itemSize,n.normalized)}}return g.setIndex(u),g}function ri(){try{if(typeof location<`u`&&location.search){let e=new URLSearchParams(location.search).get(`layout`);if(e)return e}}catch{}try{let e={};return e?.SCENE_LAYOUT||e?.SEAFLOOR_LAYOUT||null}catch{return null}}let ii=ri(),W=(ii===`legacy`||ii==="default"?`legacy`:`basin`)==`basin`;function ai(){try{if(typeof location<`u`&&location.search){let e=new URLSearchParams(location.search).get(`nonsxd`);if(e!==null)return![`0`,`false`,`off`].includes(e)}}catch{}return!0}ai();let oi=e=>W?e.basin:e.legacy,si=Object.freeze({x:0,z:-125,sunY:-64,mirrorRadius:24});Object.freeze({x:si.x,z:si.z-5,radius:si.mirrorRadius});let ci=Object.freeze({x:0,z:-245,baseY:-84,width:34,depth:44,blend:5,lintel:Object.freeze({x:0,y:-24,z:-264,size:32})}),li=Object.freeze({rn:.305,radii:Object.freeze([138,148]),width:18,y:-79,lintelY:-51,openingHalfWidth:12,lintelSpan:35,lintelDepth:4}),ui={2:`buried-mask-6`,3:`mask-left`,7:`buried-mask-3`,9:`duplicate-msq0v9pb-1`,10:`buried-mask-1`},di=Object.freeze(Array.from({length:12},(e,t)=>{let n=30*t,r=n*Math.PI/180,[i,a]=li.radii,o=li.rn/Math.hypot(Math.sin(r)/i,Math.cos(r)/a),s=si.x+Math.sin(r)*o,c=si.z-Math.cos(r)*o;return Object.freeze({id:ui[t]??`basin-ring-${String(t+1).padStart(2,`0`)}`,az:n,x:+s.toFixed(3),y:t===6?li.lintelY:li.y,z:+c.toFixed(3),width:li.width,lintel:t===6})})),fi=Object.freeze({id:`basin-kit-gate-beam`,x:si.x,z:di.find(e=>e.lintel).z+5.6,baseY:li.lintelY-3,width:li.lintelSpan,depth:li.lintelDepth,height:6.4});Object.freeze([fi.id,di.find(e=>e.lintel).id]);let pi=Object.freeze({topZ:-50,run:16,topY:-55.4,steps:24});function mi(e){return e<0?0+(e-0)*1.4:e}Object.freeze({deepReveal:.58,revealDepth:-16}),Object.freeze({hysteresis:.12,blendBelow:-.72,blendAbove:.72,breachVelocity:1.35,entryVelocity:.45,rearmDepth:.72,refractionNearDepth:14}),Object.freeze({probeOffset:.52,bodyDepth:.34,breachLift:.22,maxRootAboveWave:.12,minRootBelowWave:.14,surfaceSpeedScale:.42,surfaceDashMultiplier:1.4,settleResponse:7.5,diveSpeed:4.8,heaveFrequency:5.4,heaveDamping:.62,maxBuoyantAcceleration:12,maxSinkAcceleration:16,slopeProbeRadius:1.8,slopeTilt:.72,maxWaveTilt:.5,tiltFrequency:4.2,crestPush:2.6,maxWaveDrift:2.8,washoverSlopeStart:.16,washoverSlopeEnd:.45,washoverDepth:.45,breachDuration:1.15,duckDiveDuration:.62,duckDivePitch:1.12,horizontalResponse:3.4,cameraClearance:1.2,cameraHardClearance:.3,cameraHeaveFollow:.45,cameraBuffet:.006,cameraTargetLift:.5}),oi({basin:[{id:`sunbird`,index:`01`,title:`太阳神鸟`,subtitle:`前面有光，不是你的灯`,z:40},{id:`relics`,index:`02`,title:`沙下之眼`,subtitle:`神道两侧，跪像仍在等候`,z:-20},{id:`shoal`,index:`03`,title:`金色鱼群`,subtitle:`它们追着太阳的光`,z:-62},{id:`feet`,index:`04`,title:`面具环祭坛`,subtitle:`十二双眼睛，望向同一轮太阳`,z:-98},{id:`emergence`,index:`05`,title:`水上神影`,subtitle:`把太阳还到他手里`,z:-215}],legacy:[{id:`sunbird`,index:`01`,title:`太阳神鸟`,subtitle:`向金色的光坠落`,z:20},{id:`relics`,index:`02`,title:`沙下之眼`,subtitle:`神树与面具仍在凝视`,z:-42},{id:`shoal`,index:`03`,title:`金色鱼群`,subtitle:`跟随它们游向更深处`,z:-118},{id:`feet`,index:`04`,title:`青铜之足`,subtitle:`山崖并不是山崖`,z:-150},{id:`emergence`,index:`05`,title:`水上神影`,subtitle:`仰望未被淹没的巨人`,z:-190}]});let hi=[{id:`fall`,label:`01 坠落 / 太阳神鸟`,position:[0,mi(-12),26],yaw:0,pitch:-.05},{id:`relics`,label:`02 神树 / 沙埋面具`,position:[0,mi(-27),-44],yaw:0},{id:`shoal`,label:`03 鱼群出现`,position:[3,mi(-22),-118],yaw:0},{id:`feet`,label:`04 青铜巨足`,position:[-4,mi(-25),-182],yaw:0},{id:`surface`,label:`05 接近水面`,position:[0,-5,-215],yaw:0,pitch:.28},{id:`giant`,label:`06 水上巨人全景`,position:[0,6,-202],yaw:0,pitch:.38}],gi=[0,-21.5,89];oi({basin:[{id:`fall`,label:`01 石窟 / 南门`,position:[...gi],yaw:0,pitch:-.025},{id:`relics`,label:`02 神道 / 跪像方阵`,position:[0,-38,-30],yaw:0,pitch:.06},{id:`shoal`,label:`03 天梯 / 鱼群`,position:[0,-50,-64],yaw:0,pitch:-.18},{id:`feet`,label:`04 祭坛 / 面具环`,position:[si.x,-72,si.z+26],yaw:0,pitch:-.06},{id:`surface`,label:`05 巨头旁接近水面`,position:[ci.x-20,-5,ci.z+3],yaw:-1.38,pitch:.28},{id:`giant`,label:`06 海上巨头全景`,position:[ci.x+30,5,ci.z+52],yaw:.52,pitch:.04}],legacy:hi}),Object.freeze([ci.x-20,ci.z-1]),Object.freeze(W?[`catalog-tang-stone-lantern-mspx594w-1`,`catalog-duan-alliance-stele-mspul0vs-1`,`catalog-xizi-pagoda-mspx5em6-2`,`duplicate-msq00yb9-1`,`duplicate-msq01hiv-2`,`duplicate-msq03glp-1`,`basin-a35-taixu-relic-stupa`,`basin-a39-confucius-east-luduan`,`basin-a40-hakka-migration-stele`,`basin-a41-miaozhan-vajra-pagoda`]:[]),oi({basin:Object.freeze({center:Object.freeze([ci.x,ci.z]),refDepth:278}),legacy:null}),Object.freeze({silhouetteStartDepth:58,silhouetteFullDepth:150,modelBlendStartDepth:126,modelBlendEndDepth:216,silhouetteOpacity:.62,focusStartDepth:150,focusEndDepth:210,focusAlignmentStart:.2,focusAlignmentEnd:.78,focusLocalHeight:72,focusResponse:2.4}),mi(-17),mi(-36.8),mi(-36.4),mi(-36.5),mi(-36.2),mi(-36),W&&(ci.x,ci.baseY,ci.z);let _i={start:W?[...gi]:[0,mi(-7),24],speed:11.7,rayMultiplier:2.65,otherGuardianSpeed:13,verticalSpeed:8.1,dashMultiplier:2.4,mouseSensitivity:.00105,touchSensitivity:.00235,boundary:W?{x:175,yMin:-96,yMax:13,zMin:-300,zMax:136}:{x:170,yMin:-49.99999999999999,yMax:13,zMin:-286,zMax:32}};Object.freeze({pitchMin:-.9,pitchMax:.5,editorSensitivity:.001,maxPointerDelta:80}),Object.freeze({dragThreshold:5,dragSensitivity:.0036,dragMaxDelta:240,distanceMin:3.5,distanceMax:20,zoomPerPixel:.0012,zoomResponse:8,recenterPitchMin:-.45,recenterPitchMax:.24,recenterRate:4.5,recenterDelay:.15,collisionSamples:10,collisionMinDistance:1.6,collisionBackoff:.35,collisionTerrainClearance:.4,collisionObstacleMargin:.6,collisionPullIn:12,collisionMaxPullSpeed:24,collisionRelease:2.6,maxObstacleRadius:26});let vi=Object.freeze({fogColor:`#2a6b68`,background:`#1b4d50`,skyColor:`#8fcfc2`,groundColor:`#143432`,sunColor:`#eaf7e4`,fogWallColor:`#2a6b68`,hemiIntensity:1.7,sunIntensity:5.2,exposure:1.22,caustics:1.15,fogDensity:.0055,floorHorizon:Object.freeze([110,340]),absorption:Object.freeze([.03,.0072,.0085]),scatter:Object.freeze([.03,.17,.16]),saturation:1,causticTint:Object.freeze([.94,.96,.82]),causticAdd:Object.freeze([.085,.088,.06]),rayTints:Object.freeze([`#d0d6bd`,`#e5e4c7`,`#bbc5ae`,`#c4cbb3`,`#bbc5ae`,`#c8ceb7`,`#d6d8bf`])});Object.freeze({deepColor:`#07161c`,crestColor:`#2a5c60`});let yi=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,bi=e=>e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055,xi=e=>Math.min(1,Math.max(0,e));function Si([e,t,n]){let r=Math.cbrt(.4122214708*e+.5363325363*t+.0514459929*n),i=Math.cbrt(.2119034982*e+.6806995451*t+.1073969566*n),a=Math.cbrt(.0883024619*e+.2817188376*t+.6299787005*n);return[.2104542553*r+.793617785*i-.0040720468*a,1.9779984951*r-2.428592205*i+.4505937099*a,.0259040371*r+.7827717662*i-.808675766*a]}function Ci([e,t,n]){let r=(e+.3963377774*t+.2158037573*n)**3,i=(e-.1055613458*t-.0638541728*n)**3,a=(e-.0894841775*t-1.291485548*n)**3;return[4.0767416621*r-3.3077115913*i+.2309699292*a,-1.2684380046*r+2.6097574011*i-.3413193965*a,-.0041960863*r-.7034186147*i+1.707614701*a]}function wi(e,t){let[n,r,i]=Si(e);return Ci([n,r*t,i*t]).map(e=>Math.max(0,e))}let Ti=e=>{let t=parseInt(e.replace(`#`,``),16);return[t>>16&255,t>>8&255,t&255].map(e=>yi(e/255))},Ei=e=>`#${e.map(e=>Math.round(xi(bi(e))*255).toString(16).padStart(2,`0`)).join(``)}`;function Di(e,t){return Ei(wi(Ti(e),t))}function Oi(e,t,n=60){return wi(e.map(e=>Math.exp(-e*n)),t).map(e=>+(-Math.log(Math.max(e,1e-6))/n).toFixed(5))}let ki=e=>e.map(e=>+e.toFixed(4));function Ai(e=.7,t=vi){let n=e;return{...t,waterSaturation:n,fogColor:Di(t.fogColor,n),background:Di(t.background,n),skyColor:Di(t.skyColor,n),groundColor:Di(t.groundColor,n),sunColor:Di(t.sunColor,n),fogWallColor:Di(t.fogWallColor,n),absorption:Oi(t.absorption,n),scatter:ki(wi(t.scatter,n)),causticTint:ki(wi(t.causticTint,n)),causticAdd:ki(wi(t.causticAdd,n)),rayTints:t.rayTints.map(e=>Di(e,n))}}var ji={revision:3,preset:`golden-shoal`,values:{hue:98,saturation:3.67,brightness:1.76,fogDensity:.00485,fogColor:`#0d485a`,depthFalloff:.29,scatter:.42,ambient:1.98,godRays:1.44,caustics:.92,spectral:.31,nearHaze:.62,veilGradient:.98,depthTint:1.23,surfaceDeepColor:`#071b26`,surfaceCrestColor:`#2c5962`,surfaceFoamColor:`#e4efef`}};let Mi=W?`jinsha.waterGrade`:`jinsha.waterGrade:legacy`,G=Object.freeze({fog:`#151713`,background:`#10130f`,floorCore:`#404439`,skyTop:`#30332b`,skyMid:`#1d211b`,skyBottom:`#0c0f0c`,skyCoreGlow:`#626453`,skySunGlow:`#dedbc0`,hemiSky:`#595a4d`,hemiGround:`#080907`,hemiIntensity:1.05,sun:`#e2ddbf`,sunIntensity:3.4,rim:`#66695b`,rays:Object.freeze([`#d0d6bd`,`#e5e4c7`,`#bbc5ae`,`#c4cbb3`,`#bbc5ae`,`#c8ceb7`,`#d6d8bf`]),absorption:Object.freeze([.0082,.008,.0078]),scatter:Object.freeze([.065,.064,.052]),causticTint:Object.freeze([.94,.96,.82]),causticAdd:Object.freeze([.085,.088,.06]),surfaceDeep:`#151a17`,surfaceShallow:`#4e564a`,underReflectLow:Object.freeze([.035,.045,.038]),underReflectHigh:Object.freeze([.25,.29,.24]),exposure:1.02,fogCloudTint:Object.freeze([.55,.78,.74])}),Ni=Object.freeze([{key:`hue`,label:`色相偏移`,group:`underwater`,type:`range`,min:-180,max:180,step:1,unit:`°`,hint:`0 = 原版橄榄灰绿，+125 ≈ 蓝灰，+140 ≈ 钴蓝，+95 ≈ 蓝青`},{key:`saturation`,label:`饱和度`,group:`underwater`,type:`range`,min:0,max:4,step:.05,unit:`×`},{key:`brightness`,label:`亮度 / 曝光`,group:`underwater`,type:`range`,min:.5,max:2,step:.01,unit:`×`},{key:`fogDensity`,label:`雾浓度`,group:`underwater`,type:`range`,min:.002,max:.03,step:5e-4,replaces:`fogDensity`},{key:`fogColor`,label:`雾色`,group:`underwater`,type:`color`,nullable:!0,hint:`留空 = 跟随色相 / 饱和度自动计算`},{key:`depthFalloff`,label:`深度衰减`,group:`underwater`,type:`range`,min:0,max:3,step:.05,unit:`×`},{key:`scatter`,label:`水体散射`,group:`underwater`,type:`range`,min:0,max:3,step:.05,unit:`×`},{key:`ambient`,label:`环境光`,group:`underwater`,type:`range`,min:.2,max:2.5,step:.05,unit:`×`},{key:`godRays`,label:`体积光强度`,group:`underwater`,type:`range`,min:0,max:2.5,step:.05,unit:`×`},{key:`caustics`,label:`焦散强度`,group:`underwater`,type:`range`,min:0,max:1.5,step:.01,replaces:`causticStrength`},{key:`spectral`,label:`光谱吸收`,group:`underwater`,type:`range`,min:0,max:3,step:.05,unit:`×`,hint:`按光程分波长吸收：水色里越弱的颜色（蓝水里是红）随距离消失得越快。0 = 各色同速变暗`},{key:`nearHaze`,label:`近景水雾`,group:`underwater`,type:`range`,min:0,max:2,step:.05,unit:`×`,hint:`近处（10–40 m）就能看到的水雾；0 = 原版雾（30 m 内几乎不起雾）。太浊就往下调`},{key:`veilGradient`,label:`上亮下暗`,group:`underwater`,type:`range`,min:0,max:2,step:.05,unit:`×`,hint:`远处物体融进的水色随视线方向变化：往上看亮、往下看暗，朝太阳一侧有前向散射光晕。0 = 各方向同一雾色`},{key:`depthTint`,label:`深度滤色`,group:`underwater`,type:`range`,min:0,max:3,step:.05,unit:`×`,hint:`越深的物体（日光从水面下来走得越远）越暗、越偏水色；约 45 m 处不变，浅处更亮更暖`},{key:`surfaceDeepColor`,label:`海面深水色`,group:`surface`,type:`color`,replaces:`oceanDeepColor`},{key:`surfaceCrestColor`,label:`海面浪峰色`,group:`surface`,type:`color`,replaces:`oceanCrestColor`},{key:`surfaceFoamColor`,label:`海面白沫色`,group:`surface`,type:`color`,replaces:`oceanFoamColor`}]),Pi=Object.freeze({hue:0,saturation:1,brightness:1,fogDensity:.009,fogColor:null,depthFalloff:1,scatter:1,ambient:1,godRays:1,caustics:.68,spectral:1,nearHaze:1,veilGradient:1,depthTint:1}),Fi=Object.freeze({original:Object.freeze({label:`原版暗调`,values:Object.freeze({...Pi,surfaceDeepColor:`#07161c`,surfaceCrestColor:`#2a5c60`,surfaceFoamColor:`#eef4f5`})}),"basin-daylight":Object.freeze({label:`盆地 · 银青日光`,values:Object.freeze({...Pi,hue:105,saturation:3.7,brightness:1.46,fogDensity:.0041,fogColor:`#104859`,depthFalloff:.31,scatter:.46,ambient:2.06,godRays:1.63,caustics:1.5,spectral:.23,nearHaze:.19,veilGradient:1.31,depthTint:1.21,surfaceDeepColor:`#08121c`,surfaceCrestColor:`#2b4d66`,surfaceFoamColor:`#eef3f6`})}),"golden-shoal":Object.freeze({label:`金沙 · 晨潮`,default:W,values:Object.freeze({...Pi,hue:98,saturation:3.67,brightness:1.76,fogDensity:.00485,fogColor:`#0d485a`,depthFalloff:.29,scatter:.42,ambient:1.98,godRays:1.44,caustics:.92,spectral:.31,nearHaze:.62,veilGradient:.98,depthTint:1.23,surfaceDeepColor:`#071b26`,surfaceCrestColor:`#2c5962`,surfaceFoamColor:`#e4efef`})}),"shoal-morning":Object.freeze({label:`遗址 · 上午斜光`,values:Object.freeze({...Pi,hue:101,saturation:3.56,brightness:1.32,fogDensity:.00545,fogColor:`#0b4052`,depthFalloff:.28,scatter:.31,ambient:1.62,godRays:.84,caustics:.69,spectral:.24,nearHaze:.79,veilGradient:.92,depthTint:1.31,surfaceDeepColor:`#071b26`,surfaceCrestColor:`#2c5962`,surfaceFoamColor:`#e4efef`})}),"deep-blue-gray":Object.freeze({label:`暗黑深海 · 蓝灰`,default:!W,values:Object.freeze({hue:125,saturation:2.2,brightness:1.18,fogDensity:.0085,fogColor:null,depthFalloff:1,scatter:1,ambient:1.1,godRays:1,caustics:.68,spectral:1,nearHaze:1,veilGradient:1,depthTint:1,surfaceDeepColor:`#08121c`,surfaceCrestColor:`#2b4d66`,surfaceFoamColor:`#eef3f6`})}),cobalt:Object.freeze({label:`钴蓝`,values:Object.freeze({...Pi,hue:140,saturation:3.4,brightness:1.22,fogDensity:.008,ambient:1.1,surfaceDeepColor:`#061430`,surfaceCrestColor:`#2559a0`,surfaceFoamColor:`#eef4ff`})}),"blue-cyan":Object.freeze({label:`蓝青`,values:Object.freeze({...Pi,hue:95,saturation:2.4,brightness:1.18,fogDensity:.0085,ambient:1.1,surfaceDeepColor:`#071a22`,surfaceCrestColor:`#29606e`,surfaceFoamColor:`#eef4f5`})})}),Ii=W?`golden-shoal`:`deep-blue-gray`,Li=new R,Ri=e=>(Li.set(e),[Li.r,Li.g,Li.b]),zi=e=>`#${Li.setRGB(e[0],e[1],e[2]).getHexString()}`,Bi=e=>e.every(e=>e>=-1e-4&&e<=1.0001),Vi=(()=>{Li.set(G.fog);let[,e,t]=Si([Li.r,Li.g,Li.b]);return Math.atan2(t,e)})();function Hi(e,t,n){let[r,i,a]=Si(e),o=Math.hypot(i,a),s=Math.atan2(a,i),c=Math.atan2(Math.sin(s-Vi),Math.cos(s-Vi)),l=1-Math.min(Math.abs(t)/60,1)*.7,u=Vi+t*Math.PI/180+c*l,d=o*n,f=Ci([r,d*Math.cos(u),d*Math.sin(u)]);for(let e=0;e<24&&!Bi(f);e+=1)d*=.92,f=Ci([r,d*Math.cos(u),d*Math.sin(u)]);return f.map(e=>Math.min(1,Math.max(0,e)))}let Ui=(e,t,n)=>zi(Hi(Ri(e),t,n)),Wi=(e,t=5)=>e.map(e=>+Number(e).toFixed(t));function Gi(e,t,n){return Hi(e.map(e=>Math.exp(-e*60)),t,n).map(e=>-Math.log(Math.max(e,1e-6))/60)}let Ki=/^#[0-9a-f]{6}$/i,qi=(e,t,n,r)=>{let i=Number(e);return Number.isFinite(i)?Math.min(n,Math.max(t,i)):r};function Ji(e={},t=Fi[Ii].values){let n={};for(let r of Ni){let i=e[r.key];r.type===`color`?r.nullable&&(i===null||i===``)?n[r.key]=null:n[r.key]=typeof i==`string`&&Ki.test(i)?i.toLowerCase():t[r.key]??null:n[r.key]=qi(i,r.min,r.max,t[r.key])}return n}let Yi=e=>W&&e.fogColor?Te.clamp((e.saturation-2)/1.7,0,1):0;function Xi(e){let t=Ji(e),n=t.hue,r=t.saturation,i=e=>Ui(e,n,r),a=e=>Ui(e,n,Math.min(r,1.3)),o=i(G.fog),s=t.fogColor||o,c=Si(Ri(s)),l=e=>{if(!t.fogColor)return i(e);let n=Si(Ri(G.fog)),r=Si(Ri(e))[0]/Math.max(n[0],1e-4);return zi(Ci([c[0]*r,c[1]*r,c[2]*r]).map(e=>Math.min(1,Math.max(0,e))))},u=l(G.background),d=Yi(t),f=d*Te.smoothstep(t.ambient,1.62,2.04),p=(e,t,n)=>zi(Ri(i(e)).map((e,r)=>e+n*(Ri(t)[r]-e))),m=(e,t)=>Wi(Hi(e,n,r).map((e,n)=>e+d*(e*(t*(1+f*.77)-1)+Ri(s)[n]*.5)));return{values:t,fog:s,background:u,fogWall:s,floorHorizon:s,floorCore:l(G.floorCore),silhouette:l(G.background),skyTop:i(G.skyTop),skyMid:i(G.skyMid),skyBottom:i(G.skyBottom),skyCoreGlow:i(G.skyCoreGlow),skySunGlow:a(G.skySunGlow),hemiSky:p(G.hemiSky,`#6a8f93`,f*.65),hemiGround:p(G.hemiGround,`#435654`,f*.85),hemiIntensity:+(G.hemiIntensity*t.ambient).toFixed(4),sun:G.sun,sunIntensity:G.sunIntensity,rim:i(G.rim),rays:G.rays.map(a),rayGain:t.godRays,absorption:Wi(Gi(G.absorption,n,r).map(e=>e*t.depthFalloff)),scatter:Wi(Hi(G.scatter,n,r).map(e=>e*t.scatter)),causticTint:[...G.causticTint],causticAdd:[...G.causticAdd],caustics:t.caustics,fogCloudTint:Wi(Hi(G.fogCloudTint,n,Math.min(r,1.3))),surfaceDeep:i(G.surfaceDeep),surfaceShallow:i(G.surfaceShallow),underReflectLow:m(G.underReflectLow,1.52),underReflectHigh:m(G.underReflectHigh,2.55),exposure:+(G.exposure*t.brightness).toFixed(4),fogDensity:t.fogDensity,medium:{spectral:t.spectral,nearHaze:t.nearHaze,veilGradient:t.veilGradient,depthTint:t.depthTint},surface:{deepColor:t.surfaceDeepColor,crestColor:t.surfaceCrestColor,foamColor:t.surfaceFoamColor}}}let Zi={absorption:{value:new F},scatter:{value:new F},causticTint:{value:new F},causticAdd:{value:new F},floorHorizon:{value:new R},floorCore:{value:new R},underReflectLow:{value:new F},underReflectHigh:{value:new F},exposure:{value:G.exposure},rayGain:{value:1},daylight:{value:0},fogCloudTint:{value:new R}},Qi=e=>Fi[e]?e:Ii,$i=(e,t)=>Ni.every(n=>e?.[n.key]===t?.[n.key]),ea=e=>Object.keys(Fi).find(t=>$i(e,Ji(Fi[t].values,Fi[t].values)))??null,ta=!W&&[`basin-daylight`,`shoal-morning`,`golden-shoal`].includes(ji?.preset)?{revision:1,preset:`deep-blue-gray`}:ji,K={revision:Number(ta?.revision)||0,preset:null,values:Ji(ta?.values??Fi[Qi(ta?.preset)].values,Fi[Qi(ta?.preset)].values)};K.preset=ea(K.values);let na=`1.${K.revision}`,ra=K,q={preset:K.preset,values:{...K.values}},ia=Xi(q.values),aa=new Set;function oa(){try{let e=globalThis.localStorage?.getItem(Mi)??(W?null:globalThis.localStorage?.getItem(`jinsha.waterGrade`));if(!e)return null;let t=JSON.parse(e);if(t?.revision!==na||!t.values||typeof t.values!=`object`||t.layout&&t.layout!==(W?`basin`:`legacy`))return null;let n=Ji(t.values,K.values);return{explicit:t.explicit===!0,preset:ea(n),values:n}}catch{return null}}function sa(e){try{return globalThis.localStorage.setItem(Mi,JSON.stringify({revision:na,explicit:!0,layout:W?`basin`:`legacy`,preset:e.preset,values:e.values})),!0}catch{return!1}}function ca(e){let t=Zi;t.absorption.value.fromArray(e.absorption),t.scatter.value.fromArray(e.scatter),t.causticTint.value.fromArray(e.causticTint),t.causticAdd.value.fromArray(e.causticAdd),t.floorHorizon.value.set(e.floorHorizon),t.floorCore.value.set(e.floorCore),t.underReflectLow.value.fromArray(e.underReflectLow),t.underReflectHigh.value.fromArray(e.underReflectHigh),t.exposure.value=e.exposure,t.rayGain.value=e.rayGain,t.daylight.value=Yi(e.values),t.fogCloudTint.value.setRGB(...e.fogCloudTint)}function la(){ia=Xi(q.values),ca(ia);for(let e of aa)try{e(ia,ua())}catch(e){console.error(`[waterGrade] listener failed`,e)}return ua()}function ua(){return{preset:q.preset,...q.values}}function da(){return{preset:ra.preset,...ra.values}}function fa(){return ia}function pa(e={}){let{preset:t,...n}=e,r=Ji({...q.values,...n},q.values),i=Ni.some(e=>r[e.key]!==q.values[e.key]);return q={preset:t===void 0?i?null:q.preset:t,values:r},la()}function ma(e){if(!Fi[e])throw Error(`[waterGrade] 未知预设 ${e}`);return q={preset:e,values:Ji(Fi[e].values,Fi[e].values)},la()}function ha(){return q={preset:K.preset,values:{...K.values}},la()}function ga(e){if(!Object.hasOwn(ra.values,e))return ua();let t={...q.values,[e]:ra.values[e]};return q={preset:ea(t),values:t},la()}function _a(){let e={preset:ea(q.values),values:{...q.values}};return sa(e)?(ra=e,!0):!1}function va(){return{revision:K.revision+1,preset:q.preset,values:{...q.values}}}function ya(e){return K.revision=Number(e?.revision)||K.revision+1,K.values=Ji(e?.values,K.values),K.preset=ea(K.values),na=`1.${K.revision}`,ra=K,sa(K),{revision:K.revision}}function ba(){return $i(q.values,K.values)}function xa(){return K.preset}function Sa(){return JSON.stringify({kind:`jinsha-water-grade`,revision:1,preset:q.preset,values:q.values},null,2)}function Ca(e){let t=typeof e==`string`?JSON.parse(e):e,n=Object.hasOwn(Fi,t?.preset)?Fi[t.preset].values:q.values,r=Ji(t?.values??t,n);return q={preset:ea(r),values:r},la()}function wa(e){return aa.add(e),e(ia,ua()),()=>aa.delete(e)}function Ta(){return{...ia.surface}}let Ea=oa();Ea&&(Ea.explicit&&(ra=Ea),q={preset:Ea.preset,values:{...Ea.values}}),ia=Xi(q.values),ca(ia),typeof window<`u`&&(window.__waterGrade={PRESETS:Fi,SCHEMA:Ni,DEFAULT_PRESET:Ii,get:ua,resolved:fa,set:pa,applyPreset:ma,reset:ha,saveDefault:va,markSaved:ya,isProjectDefault:ba,exportJson:Sa,importJson:Ca,onChange:wa,surfaceParameters:Ta,projectPreset:xa,defaults:da,resetField:ga,commitLocal:_a,uniforms:Zi});let Da={uStormLevel:{value:0},uStormTime:{value:0},uStormWind:{value:new P(Math.SQRT1_2,Math.SQRT1_2)},uStormLightning:{value:new We(0,1,0,0)},uStormLandfall:{value:new We(0,0,-1,0)},uStormCloudiness:{value:1},uStormSkyBrightness:{value:1},uStormSunDir:{value:new F(-.28,1,-.38).normalize()},uStormSunIntensity:{value:1},uStormHorizon:{value:new R(.52,.66,.8)},uStormAmbient:{value:new R(1,1.05,1.15)},uStormRain:{value:0},uStormAir:{value:new P(0,1)},uStormLensDistance:{value:-100},uStormNoise:{value:null}};Math.PI/4,Da.uStormHorizon.value,Da.uStormAmbient.value,new R(.5,.63,.78),new R(.098,.113,.127),new R(.185,.225,.251),new R(.92,1,1.12),new R(.3,.335,.37),new R(.62,.72,1);let Oa={time:{value:0},causticStrength:{value:.68},waterLevel:{value:0}};function ka(e,t=1){if(!e?.isMeshStandardMaterial||e.userData.jinshaCaustics)return;e.userData.jinshaCaustics=!0;let n={value:t},r=e.onBeforeCompile,i=e.customProgramCacheKey?.bind(e);e.onBeforeCompile=(e,t)=>{r?.(e,t),e.uniforms.uJinshaWaterTime=Oa.time,e.uniforms.uJinshaCausticStrength=Oa.causticStrength,e.uniforms.uJinshaCausticGain=n,e.uniforms.uJinshaWaterLevel=Oa.waterLevel,e.uniforms.uJinshaCausticTint=Zi.causticTint,e.uniforms.uJinshaCausticAdd=Zi.causticAdd,e.uniforms.uJinshaSunDir=Da.uStormSunDir,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        varying vec3 vJinshaCausticWorld;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vec4 jinshaCausticPosition = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          jinshaCausticPosition = instanceMatrix * jinshaCausticPosition;
        #endif
        vJinshaCausticWorld = (modelMatrix * jinshaCausticPosition).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform float uJinshaWaterTime;
        uniform float uJinshaCausticStrength;
        uniform vec3 uJinshaCausticTint;
        uniform vec3 uJinshaCausticAdd;
        uniform float uJinshaCausticGain;
        uniform float uJinshaWaterLevel;
        uniform vec3 uJinshaSunDir;
        varying vec3 vJinshaCausticWorld;
        // sharpness：较高幂次把连续波场收束为水面焦散特有的细亮脊；越深幂次越低（焦散随水深变糊、变宽）。
        float jinshaCausticField(vec2 p, float t, float sharpness) {
          float a = sin(p.x * 1.07 + sin(p.y * 0.73 + t * 0.63) * 1.75);
          float b = sin(p.y * 1.23 - sin(p.x * 0.81 - t * 0.47) * 1.62);
          float c = sin((p.x + p.y) * 0.61 + t * 0.31);
          float ridge = 1.0 - abs((a + b + c * 0.45) / 2.45);
          return pow(clamp(ridge, 0.0, 1.0), sharpness);
        }`).replace(`#include <lights_fragment_begin>`,()=>{let e=H.lights_fragment_begin,t=e.indexOf(`NUM_DIR_LIGHTS > 0`);return`
        float jinshaWaterDepth = max(0.0, uJinshaWaterLevel - vJinshaCausticWorld.y);
        float jinshaSubmerged = 1.0 - smoothstep(uJinshaWaterLevel - 0.12, uJinshaWaterLevel + 0.08, vJinshaCausticWorld.y);
        vec3 jinshaL = normalize(uJinshaSunDir + vec3(0.0, 1e-4, 0.0));
        // 沿光线方向投到海面：同一束光在任何朝向的表面上落点一致，不再需要三向投影
        vec2 jinshaS = vJinshaCausticWorld.xz + jinshaL.xz * (jinshaWaterDepth / max(jinshaL.y, 0.2));
        float jinshaNear = exp(-jinshaWaterDepth / 30.0);
        float jinshaSharp = mix(3.2, 9.5, jinshaNear);
        // 细层约 2.4 m 一格（只在浅处明显），粗层约 5.5 m 一格
        float jinshaFine = jinshaCausticField(jinshaS * 2.3, uJinshaWaterTime * 1.15, jinshaSharp);
        float jinshaCoarse = jinshaCausticField(jinshaS * 1.0 + vec2(3.7, -1.9), -uJinshaWaterTime * 0.62, jinshaSharp * 0.8);
        float jinshaPattern = mix(jinshaCoarse, max(jinshaFine, jinshaCoarse * 0.7), jinshaNear * 0.85 + 0.15);
        jinshaPattern = smoothstep(0.02, 0.6, jinshaPattern);
        float jinshaCausticEnergy = min(jinshaSubmerged * uJinshaCausticStrength * uJinshaCausticGain * mix(0.22, 1.0, exp(-jinshaWaterDepth / 35.0)), 1.35);
        // 均值约保持 1：暗纹处日光被“借走”，亮纹处聚集（色调用水色面板的焦散乘色）
        vec3 jinshaCausticGainRGB = max(vec3(1.0 - 0.5 * jinshaCausticEnergy) + jinshaPattern * jinshaCausticEnergy * 2.6 * uJinshaCausticTint, vec3(0.0));
        // 峰值软膝：高于 1 的部分按 x/(1+0.8x) 收拢（2.3× → 1.64×），朝光顶边叠上高光与光柱时不再冲过白点
        vec3 jinshaCausticOver = max(jinshaCausticGainRGB - 1.0, vec3(0.0));
        jinshaCausticGainRGB = min(jinshaCausticGainRGB, vec3(1.0)) + jinshaCausticOver / (1.0 + jinshaCausticOver * 0.8);
        float jinshaCausticAddK = jinshaPattern * jinshaCausticEnergy * 3.0;
        float jinshaSunVis = 0.0;
        ${e.slice(0,t)}${e.slice(t).replace(`getDirectionalLightInfo( directionalLight, directLight );`,`getDirectionalLightInfo( directionalLight, directLight );
		#if UNROLLED_LOOP_INDEX == 0
		directLight.color = directLight.color * jinshaCausticGainRGB + uJinshaCausticAdd * jinshaCausticAddK;
		float jinshaSunPre = max(dot(directLight.color, vec3(0.3333)), 1e-5);
		#endif`).replace(`RE_Direct( directLight, geometryPosition`,`#if UNROLLED_LOOP_INDEX == 0
		jinshaSunVis = clamp(dot(directLight.color, vec3(0.3333)) / jinshaSunPre, 0.0, 1.0) * saturate(dot(geometryNormal, directLight.direction));
		#endif
		RE_Direct( directLight, geometryPosition`)}`}).replace(`#include <opaque_fragment>`,`
        // 高金属度表面几乎没有漫反射，直射光的焦散只剩高光；给金属保留一小部分整体调制（只在受光且朝光的地方）
        float jinshaCausticShadow = (0.3 - jinshaPattern) * jinshaCausticEnergy * 0.8 * metalnessFactor * jinshaSunVis;
        outgoingLight *= 1.0 - jinshaCausticShadow;
        #include <opaque_fragment>`)},e.customProgramCacheKey=()=>`${i?.()||``}|jinsha-caustics-v5-sunlight`,e.needsUpdate=!0}function Aa(e,{start:t=30,end:n=38,base:r=48,perSize:i=0,max:a=190,margin:o=.96,startRatio:s=.78}={}){if(!e||e.userData.distanceDither)return e;let c=i>0;e.userData.distanceDither=c?{bySize:c,base:r,perSize:i,max:a,margin:o}:{start:t,end:n};let l=e.onBeforeCompile,u=e.customProgramCacheKey?.bind(e);e.onBeforeCompile=(u,d)=>{l?.call(e,u,d),u.vertexShader=u.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vJinshaDither;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        {
          float ditherEnd = ${n.toFixed(2)};
          float ditherStart = ${t.toFixed(2)};
          float ditherDistance = length(mvPosition.xyz);
          #ifdef USE_INSTANCING
            ${c?`
            float ditherSize = min(length(instanceMatrix[0].xyz), min(length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz))) * 0.8;
            ditherEnd = min(${a.toFixed(2)}, ${r.toFixed(2)} + ${i.toFixed(2)} * ditherSize) * ${o.toFixed(3)};
            ditherStart = ditherEnd * ${s.toFixed(3)};
            ditherDistance = length((modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz);`:``}
          #endif
          vJinshaDither = vec3(ditherDistance, ditherStart, ditherEnd);
        }`),u.fragmentShader=u.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vJinshaDither;

float jinshaRevealHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
        {
          float ditherKeep = 1.0 - smoothstep(vJinshaDither.y, vJinshaDither.z, vJinshaDither.x);
          if (ditherKeep < 0.999 && ditherKeep <= jinshaRevealHash(gl_FragCoord.xy)) discard;
        }`)};let d=c?`s${r}-${i}-${a}`:`f${t}-${n}`;return e.customProgramCacheKey=()=>`${u?u():``}|jinsha-dither-${d}`,e.needsUpdate=!0,e}new ln,new ar,new L,new F;let ja=[[-92.37,-.68,24.09],[36.09,-38.2,5.84],[80.55,-13.58,14.39],[-32.87,-31.44,4],[-37.5,-10.51,13.67],[-42.07,-204.81,13.09],[38.96,-15.63,15.42],[176.43,-77.91,34],[24.81,-50,3],[-82.33,-137.38,19.95],[84.4,-141.28,5.21],[-20.4,-75.3,14.51],[-31,-98.56,4],[1.86,-64,4],[68.38,-109.46,25.17],[-80.24,-99.47,10.76],[33,-136.99,4],[70.35,-88.05,5.14],[16.92,-47.28,3],[10.31,-31.19,5.68],[17,-81.3,5.2],[97.13,-55.39,15.96],[-16.17,-137.1,4],[30.27,-80.74,3],[-28.55,-54.3,3.56],[74.23,-155.41,15.94],[-13.26,-144.29,4],[-49.68,-174.86,4.84],[56.74,-218.03,4.58],[-1.16,-249.66,4],[.01,-273.81,30],[-23,-36,3],[-25,-118,3.66],[57.74,-188.31,4.52],[14.62,-186,4],[-10.36,-45.23,4],[13.17,-103.76,4],[1,-160.24,4],[-6.19,-203,4],[0,-222,4],[-41.11,-157.08,3],[16.79,-192.44,3],[-40.09,-180.72,4],[-37.66,-265.94,4],[36.91,-118.36,4],[-38.99,-240.73,3],[84.72,-164.67,7.81],[-13.94,-28.36,4],[-45.95,-188.14,4],[-3.67,-116.56,3],[44.25,-264.42,4],[-46.87,-212.29,3],[-37.28,-167.16,4],[-15.53,-236.2,4],[-22.5,-234.14,4],[-24.44,-30.81,3],[-40.4,-124.78,4],[-.78,-144.77,4],[-17.18,-172.51,3],[74.57,-64.78,4],[-13.17,-168.33,4],[-22.52,-176.58,3],[-14.3,-163.78,4],[-33.04,-153.53,4],[46.74,-256.94,4],[27.03,-106.42,3],[-32.72,-208.08,3],[-60.49,-117.16,4],[13.87,-252.42,3],[26.77,-170.27,3.67],[-22.26,-230.16,4],[17.05,-221.94,4],[17.72,-230.26,4],[-23.59,-196.3,3],[-76.07,-160.47,6.59],[-42.05,-240.8,4],[22.04,-187.44,4],[26.67,-123.3,4],[18.81,-146.98,4],[-19.4,-274.31,3],[29.18,-235.05,3],[48.13,-217.15,4],[-25.81,-263.72,4],[19.91,-275.93,4],[30.53,-191.78,4],[-45.43,-233.41,3],[-24.84,-107.92,3],[-11.78,-85.37,4],[-23.75,-139.32,4],[-14.16,-270.9,4],[21.13,-207.07,4],[48.2,-113.91,3],[41.34,-123.33,4],[37.18,-160.43,4],[-25,-142,6.5],[-9.14,-169.85,8.84],[-51.57,-42.84,4.65],[-56.21,-154.19,11.63],[1.79,-93.5,4.56],[23.4,-147.72,4.16],[7.36,-112.25,3.15],[17.99,-128.73,3.01],[-142,-177.56,34],[-126.34,-267.68,34],[138.87,-274.6,34],[140.01,-184.25,34],[-102.52,-34.68,34],[146.78,11.52,34],[-38.48,-145.21,4.29],[-151.9,-99.57,34],[124.76,-113.96,34],[-60.22,-56.18,4.56],[-46.73,-22.1,4.56],[58.02,-69.66,5.02],[-26.89,-60.81,3],[-62.6,-62.97,3],[-2.74,-124.02,3],[-14.92,-173.54,3],[-20.28,-77.86,3],[-3.04,-34.09,3],[-13.44,-.68,3],[-3.34,19.13,3]],Ma=[[42.09,-125,9],[-42.09,-125,9],[0,-264,15.36],[-69.9,-82.6,10.8],[-71.7,-119.6,10.56],[-69.2,-156.5,9.6],[-60.8,-174.1,8.16],[-27,-218,7.04],[38,-205,5.12],[33.4,-26.7,12],[55.9,-196.4,9],[0,-125,7],[-64,-137.1,6.24],[-43.5,-176.8,6.16],[32.9,-186,6.16],[-46.2,-31.9,9.68],[-31.9,-48.2,4.84],[51,-72.2,4.84],[-35,-190,7.2],[58,-95,7],[34.9,-65.1,6.6],[-34.5,-65.8,6.6],[-8,-189,7],[-60.6,-25.1,4],[-90.2,-200.5,4.4],[88.6,-190.2,5],[98.2,-84.6,5],[-107.8,-91.8,5],[-108.2,-147.7,5],[-37.06,-146.4,9],[15,-199,9.3],[-22.16,-86.62,9],[-47,-81,6.3],[-85.3,-72.2,9],[37.06,-146.4,9],[87.5,-170.7,6.16],[-80.8,-183.4,6.16],[-84.9,-141.1,7.5],[-71.7,-119.6,5.28],[8,-201,6.3],[-57,-162,7.5],[90.4,-114.8,8.4],[33.4,-.2,6],[117.1,-165.8,4.4],[-97.4,-121.4,9],[0,-170.14,9],[22.16,-163.38,9],[37.06,-103.6,9],[22.16,-86.62,9],[0,-79.86,9],[-37.06,-103.6,9],[-22.16,-163.38,9],[0,-125,21],[0,-245,18]],Na=W?Ma:ja,Pa=[[-22.29,3.98,15.44],[24.92,19.22,9.17],[-20,-46,3.5],[-18.2,-60,3.5],[-14.5,-44,3],[-14.5,-54,3],[20,-46,3.5],[18.2,-60,3.5],[14.5,-44,3],[14.5,-54,3],[34.61,-60.72,10],[-35.72,-64.87,10],[48.85,-47.33,9],[37.6,-42.32,9.54],[-55.32,-59.1,9],[-64.42,-64.95,9.54],[-27.71,-27.78,11],[-40.46,-27.54,11.66]],Fa={BASE_URL:`/jinsha-submerged-sun/`,DEV:!1,MODE:`pages`,PROD:!0,SSR:!1,VITE_ASSET_CDN_BASE:``,VITE_PUBLIC_PAGES:!0},Ia=Fa.BASE_URL||`/`,La=String(Fa.VITE_ASSET_CDN_BASE||``).replace(/\/+$/,``);function Ra(e){return/^(?:https?:)?\/\//i.test(String(e||``))}function za(e){if(Ra(e)){let t=String(e).replace(/^https?:\/\/[^/]+\/?/,``),n=`${Ia}${t}`;return[String(e),n]}let t=String(e||``).replace(/^\/+/,``),n=`${Ia}${t}`,r=La?`${La}/${t}`:n;return r===n?[n]:[r,n]}let Ba=new Hn(new Uint8Array([0,0,0,255]),1,1);Ba.needsUpdate=!0,new We(0,0,1,1),new P(1,1),new R(`#7b8275`),[...`map.matcap.envMap.aoMap.lightMap.bumpMap.normalMap.displacementMap.emissiveMap.metalnessMap.roughnessMap.anisotropyMap.clearcoatMap.clearcoatNormalMap.clearcoatRoughnessMap.iridescenceMap.iridescenceThicknessMap.sheenColorMap.sheenRoughnessMap.specularMap.specularColorMap.specularIntensityMap.transmissionMap.thicknessMap.gradientMap.alphaMap`.split(`.`)];let Va={texture:Ba,bounds:[-192,-320,384,384],baked:0};new Xr(-1,1,1,-1,0,1);let Ha=new Set;function Ua(e){return Ha.add(e),Va.baked&&e(Va),()=>Ha.delete(e)}function Wa(e){if(e.hasAttribute(`aKelpCross`))return;let{position:t,uv:n,aFlex:r}=e.attributes,i=new Float32Array(t.count*4),a=new Float32Array(t.count*3),o=0,s=0,c=[0,0,0],l=0;for(let e=0;e<t.count;){if(n.getX(e)>.01){e++;continue}let u=n.getY(e),d=e+1;for(;d+1<t.count&&n.getY(d+1)===u&&n.getX(d+1)<.19;)d++;if(d>=t.count||n.getY(d)!==u||n.getX(d)<.17)throw Error(`Kelp section changed`);let f=3*e,p=3*d,m=t.array,h=d-e>1;if(u<.01){for(let t=0;t<3;t++)c[t]=h?m[3*(e+d>>1)+t]:.5*(m[f+t]+m[p+t]);l=r.getY(e),s++}for(let t=e;t<=d;t++){for(let n=0;n<3;n++){let r=.5*(m[f+n]+m[p+n]),o=h?m[3*(e+d>>1)+n]:r;i[4*t+n]=m[3*t+n]-o,a[3*t+n]=o-c[n]}i[4*t+3]=1+l}e=d+1,o++}e.setAttribute(`aKelpCross`,new an(i,4)),e.setAttribute(`aKelpSpine`,new an(a,3)),e.userData.kelpSections={rows:o,blades:s}}function Ga(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.onBeforeCompile=function(e,n){t.call(this,e,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>

  attribute vec4 aKelpCross;
  attribute vec3 aKelpSpine;
  varying vec4 vKelpLeaf;
`).replace(`vec3 floraOffset = vec3(0.0);`,`
  // Swept shelves alternate with sheltered lanes. Short fronds survive
  // in between stands rather than disappearing behind a distance cutoff.
  float strake=dot(floraRoot.xz,vec2(.058,.47))+.86*sin(dot(floraRoot.xz,vec2(.27,-.16)));
  float lee=.60*cos(strake-1.77)+.40*sin(dot(floraRoot.xz,vec2(.46,.086))-.63);
  float nursery=1.-smoothstep(-.49,.41,lee);
  float shelf=smoothstep(66.,95.,floraRoot.x);
  float bank=mix(.29,.607,shelf);
  float seedling=smoothstep(.68,.96,floraSeed);
  float stature=clamp(1.-bank*nursery-.235*seedling+.049*(floraSeed-.43),.289,1.);
  // Preserve the original low meadow framing the corridor, and keep the
  // tiny understory stems at least as long as their buoyant fronds.
  stature=mix(stature,1.,max(1.-smoothstep(.23,.51,floraScale),
    (1.-smoothstep(19.,38.,abs(floraRoot.x)))*smoothstep(-64.,-48.,floraRoot.z)));
  float driftWidth=.66+.34*stature;
  float rank=clamp(aKelpCross.w-1.,0.,1.);
  float variation=fract(19.335*rank+1.711*floraSeed);
  float girth=fract(7.209*rank-3.168*floraSeed+.173);
  vKelpLeaf=vec4(.0,-1.,stature,floraSeed);
  if(aKelpCross.w>.5) {
    float s=sqrt(max(0.,aFlex.z));
    float u=(uv.x-.09375)*11.252747;
    float q=girth*6.283;
    float paddle=s*(1.-s);
    float flank=sin(q+3.4*s+.61*floraPhase);
    float pleat=sin(17.3*s+.74*floraPhase+q+u*1.281);
    float lipWave=sin(9.67*s+.43*floraPhase+variation*5.19);
    // Flared paddles alternate with younger, narrower incurved tips.
    float lobe=1.+paddle*(1.19+1.22*girth)-(.31+.31*variation)*smoothstep(.65,1.,s);
    float margin=lobe*(.893+.49*girth+.084*pleat+.112*lipWave*u);
    float width=mix(1.,margin,smoothstep(.0,.14,s));
    float reach=.759+.308*variation;
    vec3 kelpFlex=aKelpSpine*(reach-1.)+aKelpCross.xyz*(width-1.);
    // A lateral turn is applied to both edges around the attachment. It
    // tapers continuously to zero at the bladder, even under contact.
    float droop=.31*(.59-variation)-.193*(1.-rank);
    kelpFlex.y+=s*s*droop+s*(.093*lipWave+.096*u*flank+.035*u*u*pleat);
    kelpFlex.xz+=vec2(-aKelpSpine.z,aKelpSpine.x)*s*(.33*(girth-.5)+.158*flank);
    transformed+=kelpFlex;
    vKelpLeaf=vec4(u,s,stature,girth*.53+variation*.47);
  }
  transformed.y*=stature;
  transformed.xz*=driftWidth;
  floraScale*=stature;

vec3 floraOffset = vec3(0.0);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vKelpLeaf;`).replace(`#include <color_fragment>`,`#include <color_fragment>

  if (vKelpLeaf.y>=0.) {
    float width=vKelpLeaf.x, span=vKelpLeaf.y;
    float growth=vKelpLeaf.z, hue=vKelpLeaf.w;
    // Waxy olive midline, pairs of curved capillaries and a translucent,
    // corrugated rim. Derivative filtering keeps the fine veins quiet at sea.
    float across=abs(width+.038*sin(12.1*span+.76+hue));
    float footprint=min(1.,fwidth(width));
    float keel=(1.-smoothstep(.018,.086+footprint*.67,across))*(1.-smoothstep(.13,.75,footprint));
    float curve=span*(14.32+3.8*hue)-.731*across+.094*sin(13.*span+5.*across);
    float trace=1.-smoothstep(.13,.54,fwidth(curve));
    float filament=(1.-smoothstep(.018,.123,abs(fract(curve)-.5)))*trace*(1.-keel);
    float margin=smoothstep(.43,.85,across+.14*span);
    float hold=1.-smoothstep(.0,.119,span);
    vec3 sunLeaf=mix(vec3(.611,.817,.661),vec3(1.158,1.072,.821),hue);
    vec3 veinLeaf=mix(vec3(.63,.774,.675),sunLeaf,.36+.64*growth);
    diffuseColor.rgb*=veinLeaf*(.917+.205*margin+.11*filament-.304*hold);
    diffuseColor.rgb*=mix(vec3(1.),vec3(1.38,1.19,.826),keel);
  }
`).replace(`smoothstep(4., 24., vFloraDist)`,`smoothstep(6., 28., vFloraDist)`)},e.customProgramCacheKey=()=>n()+`|kelp-frond-2`}function Ka(e){let t=e.find(e=>e.id===`giant-kelp`);if(t)for(let e of[t.near,t.far])e&&(Wa(e.geometry),Ga(e.material))}let qa,Ja,Ya,Xa;function Za(e){let t=()=>{qa={uniforms:e,source:e.tJfGrowth.value,bounds:e.uJfGrowthB.value.clone(),enabled:e.uJfGrowthOn.value},Qa()};return t(),t}function Qa(){if(!qa)return;let{uniforms:e,source:t,bounds:n,enabled:r}=qa,i=t?.image,a=i?.data instanceof Uint8Array&&!t.flipY,o=Ya;if(Ya=null,Ja&&(!r||a)){let t=r?n:new We(-128,-304,1/256,1/368);Ya=no(Ja?.layers||[],t,r?i:null,Xa),e.tJfGrowth.value=Ya,e.uJfGrowthB.value.copy(t),e.uJfGrowthOn.value=1}else e.tJfGrowth.value=t,e.uJfGrowthB.value.copy(n),e.uJfGrowthOn.value=r;o?.dispose()}function $a(e){Ka(e);let t={layers:e};return Ja=t,Qa(),{repack(){Ja===t&&Qa()},dispose(){Ja===t&&(Ja=null,Qa())}}}function eo(e,t,n,{data:r,width:i,height:a}){let o=r.length/(i*a),s=i*o,c=new Uint32Array(t),l=new Uint32Array(t),u=new Float32Array(t);for(let e=0;e<t;e++){let n=Math.max(0,(e+.5)*i/t-.5);c[e]=Math.floor(n)*o,l[e]=Math.min(s-o,c[e]+o),u[e]=n-Math.floor(n)}for(let i=0;i<n;i++){let o=Math.max(0,(i+.5)*a/n-.5),d=Math.floor(o)*s,f=Math.min(r.length-s,d+s),p=o-Math.floor(o);for(let n=0;n<t;n++){let a=r[d+c[n]]*(1-u[n])+r[d+l[n]]*u[n],o=r[f+c[n]]*(1-u[n])+r[f+l[n]]*u[n];e[2*(i*t+n)]=Math.round(a+(o-a)*p)}}}let to={"giant-kelp":[1.34,.86],"ribbon-kelp":[.58,.63],seagrass:[.38,.57],"sea-fans":[.42,.83],"sea-whips":[.35,.74],"feather-stars":[.34,.62],"foliose-algae":[.37,.55]};function no(e,t,n=null,r=null){let i=Math.min(2048,Math.ceil(1/(t.z*.1875))),a=Math.min(2048,Math.ceil(1/(t.w*.1875))),o=new Uint8Array(i*a*2);n&&eo(o,i,a,n);let s=i*t.z,l=a*t.w;for(let{id:n,near:r}of e){if(!to[n])continue;let[e,c]=to[n],u=r.instanceMatrix.array;for(let n=0;n<r.count;++n){let r=n*16,d=(u[r+12]-t.x)*s-.5,f=(u[r+14]-t.y)*l-.5,p=e*(.42+.65*Math.hypot(u[r],u[r+1],u[r+2])),m=p*s,h=p*l;for(let e=Math.max(0,Math.ceil(f-h));e<=Math.min(a-1,f+h);++e){let t=(e-f)/h;for(let n=Math.max(0,Math.ceil(d-m));n<=Math.min(i-1,d+m);++n){let r=(n-d)/m,a=1-r*r-t*t;if(a<=0)continue;let s=2*(e*i+n)+1;o[s]+=Math.round((255-o[s])*c*a*a)}}}}for(let[e,n,c,u]of r||[]){let r=(e-t.x)*s-.5,d=(n-t.y)*l-.5,f=c*s,p=c*l;for(let e=Math.max(0,Math.ceil(d-p));e<=Math.min(a-1,d+p);e++)for(let t=Math.max(0,Math.ceil(r-f));t<=Math.min(i-1,r+f);t++){let n=1-((t-r)/f)**2-((e-d)/p)**2;if(n<=0)continue;let a=(e*i+t)*2+1;o[a]+=Math.round((255-o[a])*u*n*n)}}let u=new Hn(o,i,a,1030);return u.name=`Ecology + holdfast shade`,u.magFilter=u.minFilter=c,u.needsUpdate=!0,u}let ro=((W?Ai():null)?.floorHorizon??[46,126]).map(e=>Number(e).toFixed(1)),io=Object.freeze({sand:{albedo:`textures/seafloor/sand-albedo-height.webp`,normal:`textures/seafloor/sand-normal-rough.webp`},gravel:{albedo:`textures/seafloor/gravel-albedo-height.webp`,normal:`textures/seafloor/gravel-normal-rough.webp`},rock:W?{albedo:`textures/seafloor/basin-rock-albedo-height.webp`,normal:`textures/seafloor/basin-rock-normal-rough.webp`}:{albedo:`textures/seafloor/rock-albedo-height.webp`,normal:`textures/seafloor/rock-normal-rough.webp`}});function ao(e,{srgb:t=!1,anisotropy:n=8}={}){let r=new Ue;r.wrapS=i,r.wrapT=i,r.flipY=!1,r.anisotropy=n,r.colorSpace=t?y:``;let a=new Gr;return{texture:r,ready:(async()=>{let t=null;for(let n of za(e))try{return r.image=await a.loadAsync(n),r.needsUpdate=!0,r}catch(e){t=e}return console.warn(`[seafloor] texture failed: ${e}`,t),r})()}}let oo=new Hn(new Uint8Array([0,0,0,255]),1,1);oo.needsUpdate=!0;let so={tJfContact:{value:oo},uJfContactB:{value:new We(0,0,1,1)},uJfContactOn:{value:0},tJfGrowth:{value:oo},uJfGrowthB:{value:new We(0,0,1,1)},uJfGrowthOn:{value:0}};Za(so),Ua(({texture:e,bounds:[t,n,r,i]})=>{so.tJfContact.value=e,so.uJfContactB.value.set(t,n,1/r,1/i),so.uJfContactOn.value=1}),`${ro[0]}${ro[1]}`;function co(e,t,n=0){let r=Math.imul(e|0,374761393)^Math.imul(t|0,668265263)^Math.imul((n|0)+1013,2246822519);return r=Math.imul(r^r>>>13,1274126177),r^=r>>>16,(r>>>0)/4294967296}function J(e,t,n=0){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*a*(a*(a*6-15)+10),c=o*o*o*(o*(o*6-15)+10),l=co(r,i,n),u=co(r+1,i,n),d=co(r,i+1,n),f=co(r+1,i+1,n);return(l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c)*2-1}function lo(e,t,n=4,r=0,i=2.03,a=.5){let o=.5,s=0,c=0;for(let l=0;l<n;l+=1){s+=J(e,t,r+l*17)*o,c+=o;let n=e*.8-t*.6,u=e*.6+t*.8;e=n*i,t=u*i,o*=a}return s/c}function uo(e,t,n=4,r=0,i=2.07,a=.52){let o=.5,s=0,c=0,l=1;for(let u=0;u<n;u+=1){let n=1-Math.abs(J(e,t,r+u*31));n*=n,s+=n*o*l,c+=o,l=Math.min(1,Math.max(0,n*1.6));let d=e*.8-t*.6,f=e*.6+t*.8;e=d*i,t=f*i,o*=a}return s/c}function Y(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function fo(e){return e<0?0:e>1?1:e}function X(e){let t=e>>>0,n=()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296};return Object.defineProperty(n,"state",{get:()=>t,set:e=>{t=e>>>0}}),n}let po={value:0};function mo(e){e.uniforms.uCoverageFrame===po&&e.fragmentShader.includes(`uniform float uCoverageFrame;`)||(e.uniforms.uCoverageFrame=po,e.fragmentShader=`uniform float uCoverageFrame;
`+e.fragmentShader)}self.location.href,globalThis.__placementReplay={hits:0,misses:0,workerMs:null,status:`idle`,error:null,sources:null};let ho=null;function go(e){let t=0;for(let n=0;n<e.length;n+=1){let r=e[n];t+=(n+1)*(r.x*1.3+r.z*.7+r.radius*2.9)}return`${e.length}:${t}`}function _o(e,t){let{count:n,bounds:r,avoid:i=[],pathClearance:a=0,avoidPadding:o=0,slopeRange:s=[0,90],rockinessRange:c=[0,1],clusterNoise:l,maxTries:u=60,accept:d,sample:f,normalAt:p}=e;return JSON.stringify([n,r.xMin,r.xMax,r.zMin,r.zMax,a,o,s,c,l===void 0?`default`:l,u,!!d,f===void 0||f===t.sample,p===void 0||p===t.normalAt,go(i)])}function vo(e,t){return!(e.replay===!1||typeof e.rng?.state!=`number`||e.sample!==void 0&&e.sample!==t.sample||e.normalAt!==void 0&&e.normalAt!==t.normalAt)}function yo(e,t){return null}function bo(e,t,n,r){if(!ho||!vo(e,t))return;let i=new Float64Array(r.length*9);for(let e=0,t=0;e<r.length;e+=1,t+=9){let n=r[e];i[t]=n.x,i[t+1]=n.y,i[t+2]=n.z,i[t+3]=n.normal.x,i[t+4]=n.normal.y,i[t+5]=n.normal.z,i[t+6]=n.rock,i[t+7]=n.wet,i[t+8]=n.gravel}ho.push({key:`${_o(e,t)}|${n}`,after:e.rng.state,data:i})}function xo(e){ho=[];try{return e(),ho}finally{ho=null}}let So=Math.PI/180,Z=Object.freeze({center:Object.freeze([si.x,si.z]),radii:li.radii,plazaY:-93,steps:Object.freeze([Object.freeze([.28,.295,9.25]),Object.freeze([.295,.32,.4]),Object.freeze([.32,.335,9.25]),Object.freeze([.335,.36,.4]),Object.freeze([.36,.375,9.25]),Object.freeze([.375,.4,.4]),Object.freeze([.4,.415,8.65]),Object.freeze([.415,.6,1.5]),Object.freeze([.6,.625,12]),Object.freeze([.625,.73,1]),Object.freeze([.73,.755,12]),Object.freeze([.755,.86,1])]),ditch:Object.freeze({from:.24,to:.262,depth:3,wall:Object.freeze([.264,.275,1.3])}),pedestal:Object.freeze({tiers:Object.freeze([[11.5,3.5],[8.5,9]]),stairHalf:4,stairStep:.75}),way:Object.freeze({halfWidth:7.5,curb:Object.freeze([7.5,9.2,.6]),apron:16,blend:9,steps:1.6,knots:Object.freeze([[16,-30.5],[2,-32],[-36,-51.5],[-60,-55.4],[-63.5,-55.4],[-86,-93],[-112,-93]])}),wall:Object.freeze({start:.86,crestY:-11,crestJitter:3,spires:5,strata:3.4}),outer:Object.freeze({y:-66,end:1.32}),gates:Object.freeze([Object.freeze({id:`south-gate`,az:180,width:38,sill:-30,ramp:.5,role:`入口双岩柱 / 玩家`}),Object.freeze({id:`northwest-gate`,az:323,width:66,sill:-36,ramp:.66,role:`光门 / 巨鱼进出`}),Object.freeze({id:`east-gate`,az:86,width:54,sill:-37,ramp:.66,role:`巨鱼进出 / 沉船坠入处`})]),rift:Object.freeze({x0:-46,x1:56,taper:12,z:-205,wave:3,w:12,deep:22,bridge:Object.freeze({x:-6,half:4.5})}),hollow:Object.freeze({x:-60,z:-200,rx:18,rz:22,down:6}),wreckBed:Object.freeze({a:Object.freeze([76.5,-110]),b:Object.freeze([57,-182]),half:10,blend:6,y:-54.2}),mesas:Object.freeze([Object.freeze([28,.8,11,-22]),Object.freeze([118,.79,9,-27]),Object.freeze([142,.8,13,-21]),Object.freeze([218,.81,12,-22]),Object.freeze([248,.78,9,-28]),Object.freeze([292,.8,14,-20]),Object.freeze([352,.81,10,-23]),Object.freeze([172,1.06,8,-6]),Object.freeze([188,1.06,8,-6]),Object.freeze([20,.68,5,-19]),Object.freeze([62,.8,5,-13]),Object.freeze([150,.8,4.5,-15]),Object.freeze([232,.8,5,-14]),Object.freeze([286,.715,4.5,-19]),Object.freeze([338,.8,5,-12]),Object.freeze([62,1.2,10,-24]),Object.freeze([112,1.19,9,-30]),Object.freeze([238,1.2,11,-26]),Object.freeze([300,1.2,10,-22]),Object.freeze([348,1.18,9,-28])])}),[Co,wo]=Z.center,[To,Eo]=Z.radii,Do=Z.gates.map(e=>({...e,a:e.az*So,half:e.width/2/((To+Eo)/2)})),Oo=Z.mesas.map(([e,t,n,r])=>{let i=e*So;return{x:Co+Math.sin(i)*To*t,z:wo-Math.cos(i)*Eo*t,radius:n,top:r}}),ko=Z.rift,Ao=Z.hollow,Q=Z.wreckBed,jo=Q.b[0]-Q.a[0],Mo=Q.b[1]-Q.a[1],No=jo*jo+Mo*Mo;function Po(e,t,n){if(n>=.6||e<Math.min(Q.a[0],Q.b[0])-Q.half-Q.blend||e>Math.max(Q.a[0],Q.b[0])+Q.half+Q.blend)return 0;let r=Math.min(1,Math.max(0,((e-Q.a[0])*jo+(t-Q.a[1])*Mo)/No)),i=Math.hypot(e-(Q.a[0]+jo*r),t-(Q.a[1]+Mo*r));return(1-Y(Q.half,Q.half+Q.blend,i))*(1-Y(.585,.6,n))}function Fo(e){return{zc:ko.z+ko.wave*Math.sin(e*.04+.6),w:ko.w+2.4*Math.sin(e*.075),k:Y(ko.x0,ko.x0+ko.taper,e)*(1-Y(ko.x1-ko.taper,ko.x1,e))}}function Io(e,t){return{ua:.36+.05*Math.sin(e*.17+t),ub:.64+.05*Math.sin(e*.14-t),a:.52+.12*Math.sin(e*.12+t*1.7),b:.22+.08*Math.sin(e*.1-t*2.3)}}function Lo(e,t,n){if(n.drop=0,n.rock=0,e<ko.x0||e>ko.x1)return n;let r=Fo(e);if(r.k<=0)return n;let i=t-r.zc,a=Math.abs(i)/r.w;if(a>=1.12)return n;let o=Io(e,i>0?1:-1),s=1-Y(o.ua-.05,o.ua+.03,a)*(1-o.a)-Y(o.ub-.05,o.ub+.03,a)*(o.a-o.b)-Y(.9,1.12,a)*o.b,c=ko.bridge.half*(1+.25*J(t*.2,1.3,261)),l=1-Y(c,c+3,Math.abs(e-ko.bridge.x)),u=ko.deep*(1+.08*Math.sin(e*.045))*s+1.6*s*J(e*.3,t*.3,262);return n.drop=r.k*(u*(1-l)+l*.8*(1-Y(.9,1.1,a))),n.rock=r.k*(1-l*.6)*Y(.25,.4,a)*(1-Y(1.02,1.12,a)),n}let Ro={drop:0,rock:0};function zo(e){let t=e%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t}function Bo(e,t,n){return J(Math.sin(e)*t+11.3,Math.cos(e)*t-4.7,n)}function Vo(e){return 1+.05*Math.sin(e*5+1)+.028*Math.sin(e*11+.3)+.03*Bo(e,1.7,201)}let Ho=3/143,Uo=Z.steps.map(([e,t,n,...r])=>{if(n<=4||t-e>=Ho)return[e,t,n,...r];let i=(e+t)/2;return[i-Ho/2,i+Ho/2,n,...r]}),Wo=Uo.every((e,t)=>t===0||e[0]>=Uo[t-1][0]),Go=[Z.plazaY];for(let e of Uo)Go.push(Go.at(-1)+e[2]);let Ko=new Uint8Array(128);for(let e=0;e<Ko.length;e++){let t=0;for(;t<Uo.length&&Uo[t][1]<e/128;)t++;Ko[e]=t}function qo(e){let t=Ko[Math.max(0,Math.min(127,Math.floor(e*128)))],n=Go[t];for(let r=t;r<Uo.length;r+=1){let t=Uo[r],i=t[0];if(Wo&&e<=i)break;let a=t[1],o=t[2],s=t[3];n+=o*(s?Math.min(1,Math.max(0,(e-i)/(a-i))):Y(i,a,e))}return n}let Jo=Z.ditch;function Yo(e){let t=Y(Jo.from-.004,Jo.from+.004,e)*(1-Y(Jo.to-.004,Jo.to+.004,e)),n=Jo.wall[0],r=Jo.wall[1],i=Jo.wall[2],a=Y(n-.002,n+.002,e)*(1-Y(r-.002,r+.002,e));return{dy:-Jo.depth*t+i*a,slot:t,wall:a}}function Xo(e,t){let n=ci,r=Math.abs(e-n.x)-n.width*.5,i=Math.abs(t-n.z)-n.depth*.5,a=t>n.z?2*n.blend:n.blend;if(r>=n.blend||i>=a)return 0;let o=i>0?i*n.blend/a:i,s=Math.hypot(Math.max(0,r+3),Math.max(0,o+3));return 1-Y(3,3+n.blend,s)}let Zo=Z.pedestal;function Qo(e,t,n){n.mask=0,n.y=Z.plazaY;let r=Math.abs(e-Co),i=t-wo,a=Math.max(r,Math.abs(i));if(a>Zo.tiers[0][0]+5)return n;for(let e=0;e<Zo.tiers.length;e+=1){let t=Zo.tiers[e][0],r=Zo.tiers[e][1],i=1-Y(t-.35,t+.35,a);i>0&&Z.plazaY+r*i>n.y&&(n.y=Z.plazaY+r*i),n.mask=Math.max(n.mask,i)}let o=Zo.tiers[0][0],s=Zo.tiers[Zo.tiers.length-1],c=s[0],l=s[1],u=o+4.5;if(i>c-.5&&i<u+.5){let e=(1-Y(Zo.stairHalf-.3,Zo.stairHalf+.3,r))*(1-Y(u-.3,u+.3,i));if(e>0){let t=Math.min(1,Math.max(0,(u-i)/(u-c)))*l/Zo.stairStep,r=Math.floor(t),a=Z.plazaY+(r+Y(.75,.97,t-r))*Zo.stairStep;n.y+=(a-n.y)*e,n.mask=Math.max(n.mask,e)}}return n}let $o={mask:0,y:0},es=Z.way;function ts(e,t){let n=(e-Z.plazaY)/t,r=Math.floor(n);return Z.plazaY+(r+Y(.75,.97,n-r))*t}function ns(e,t,n){let r=es.knots;if(t<=r[r.length-1][0]-4||t>=r[0][0]+12||Math.abs(e-Co)>=es.apron+es.blend)return n.mask=n.core=n.curb=0,n;let i=Y(r[r.length-1][0]-4,r[r.length-1][0]+2,t)*(1-Y(r[0][0],r[0][0]+12,t)),a=Math.abs(e-Co);n.mask=i*(1-Y(es.apron,es.apron+es.blend,a)),n.core=i*(1-Y(es.halfWidth-.6,es.halfWidth,a)),n.curb=i*Y(es.curb[0]-.3,es.curb[0]+.2,a)*(1-Y(es.curb[1]-.2,es.curb[1]+.3,a));let o=r[r.length-1][1];if(t>=r[0][0])o=r[0][1];else for(let e=0;e<r.length-1;e+=1){let n=r[e][0],i=r[e][1],a=r[e+1][0],s=r[e+1][1];if(t<=n&&t>=a){o=i+(s-i)*((n-t)/(n-a));break}}let s=ts(o,es.steps);if(t<pi.topZ+4&&t>-86){let e=Math.min(1,Math.max(0,(pi.topZ-t)/pi.run)),n=pi.topY+(Z.plazaY-pi.topY)*e,r=1-Y(-66,-57,t),i=1-Y(9.25+(li.openingHalfWidth-9.25)*r,12.25+(es.apron-12.25)*r,a),o=ts(n,(pi.topY-Z.plazaY)/pi.steps);s+=(o-s)*i*(1-Y(pi.topZ,pi.topZ+4,t))}return n.y=s+n.curb*es.curb[2],n}let rs={mask:0,core:0,curb:0,y:0},is={height:0,rn:0,az:0,gate:0,gateId:null,wall:0,riser:0,gully:0,mesa:0,outside:0,rift:0,riftRock:0,hollow:0,masonry:0,way:0,curb:0,pedestal:0,plaza:0};function as(e,t,n=is){let r=Y(.42,.56,Math.hypot((e-Co)/To,(t-wo)/Eo)),i=e+9*r*J(e*.009+3.1,t*.009-7.4,211),a=t+9*r*J(e*.009-5.2,t*.009+1.9,212),o=(i-Co)/To,s=(a-wo)/Eo,c=Math.atan2(o,-s),l=Math.hypot(o,s)/(1+(Vo(c)-1)*r),u=(To+Eo)/2,{start:d,crestY:f,crestJitter:p,spires:m,strata:h}=Z.wall,g=qo(Math.min(l,d)),_=0,v=0;if(l>d){let n=Math.max(0,Bo(c,9,224)),r=f+p*Bo(c,2.3,221)+1.8*Bo(c,6.1,222)+m*n*n,i=Math.min(1,(l-d)/(1-d)),a=1-(1-i)*(1-i)*(1-i)*.15-(1-i)*(1-i)*.85,o=Math.max(0,r-g)*a,s=J(e*.03,t*.03,223)*1.5,u=(o+s)/h,y=Math.floor(u);_=o+((y+Y(.55,.95,u-y))*h-s-o)*.75*Y(.05,.3,i),v=Y(0,.25,i)}let y=g+_,b=0;if(l>1){b=Y(1,1.12,l);let n=Y(1,1.1,l)*.55+Y(1.14,Z.outer.end,l)*.45,r=Z.outer.y+3*J(e*.02,t*.02,231);y+=(r-y)*n;let i=.5+.5*lo(e*.006+2.2,t*.006-1.4,2,232);y+=Y(1.45,2.2,l)*(Math.round(i*4)/4)*16}let x=0,S=null;for(let e=0;e<Do.length;e++){let t=Do[e],n=Math.abs(zo(c-t.a)),r=t.half*(.75+.25*Math.min(1.4,Math.max(.6,l))),i=(1-Y(r*.72,r,n))*Y(t.ramp-.12,t.ramp+.08,l);if(i<=x)continue;x=i,S=t.id;let a=qo(t.ramp),o=Y(t.ramp,1,l),s=a+(t.sill-a)*o;l>1.04&&(s=t.sill+(Z.outer.y-t.sill)*Y(1.04,Z.outer.end+.05,l)*.85),s+=2.5*Y(.2,1,n/r),s<y&&(y+=(s-y)*i)}let C=Yo(l);y+=C.dy;let w=ns(e,t,rs);w.mask>0&&(y+=(w.y-y)*w.mask);let T=Math.abs(t-fi.z),E=Math.abs(e-fi.x);if(T<7&&E>li.openingHalfWidth&&E<22){let e=Y(li.openingHalfWidth,15.5,E)*(1-Y(17,22,E))*(1-Y(2,7,T));y+=Math.max(0,fi.baseY+fi.height-y)*e}let D=Qo(e,t,$o);D.mask>0&&(y=Math.max(y,D.y));let O=Lo(e,t,Ro);y-=O.drop;let k=Po(e,t,l);k>0&&(y+=(Q.y-y)*k);let A=Math.hypot((e-Ao.x)/Ao.rx,(t-Ao.z)/Ao.rz),ee=A<1?1-Y(.3,1,A):0;y-=Ao.down*ee;let j=0;if(l>.55&&l<1.06){let e=c*14+2.4*Bo(c,3.3,241)+l*3.5,t=.5+.5*Math.sin(e);j=Y(.72,.98,t)*Y(.6,.72,l)*(1-Y(.9,.97,l))*(1-x)*(1-w.mask),y-=j*(3+2.5*Y(.84,.95,l));let n=Y(.7,.98,t)*Math.exp(-(((l-.6)/.035)**2))*(1-x)*(1-w.mask);y+=n*1.2}let M=0;for(let n=0;n<Oo.length;n++){let r=Oo[n],i=e-r.x,a=t-r.z,o=r.radius*1.45;if(Math.abs(i)>o||Math.abs(a)>o)continue;let s=1+.18*J(e*.15,t*.15,251),c=Math.hypot(i,a)*s,l=1-Y(r.radius*.72,r.radius*1.4,c);if(l<=0)continue;let u=r.top+1.6*J(e*.08,t*.08,252);u>y&&(y+=(u-y)*l),M=Math.max(M,l)}let te=Xo(e,t);y+=(ci.baseY-y)*te,n.niche=te;let ne=.012,re=Math.abs(qo(Math.min(l+ne,d))-qo(Math.min(l-ne,d)))/(2*ne*u),ie=Math.max(Y(.08,.32,re)*(1-x*.7),v*(1-x)*(1-b*.6))*(1-w.mask);return n.height=y,n.rn=l,n.az=c,n.gate=x,n.gateId=S,n.wall=v*(1-x),n.riser=Math.max(ie,Y(.35,.8,M)*.9,4*te*(1-te)),n.gully=j,n.mesa=M,n.outside=b,n.rift=O.drop/ko.deep,n.riftRock=O.rock,n.hollow=ee,n.bed=k,n.way=w.mask,n.curb=w.curb,n.pedestal=D.mask,n.plaza=1-Y(Jo.from-.01,Jo.from,l),n.masonry=Math.max(D.mask,C.wall*(1-w.mask),w.curb),n}let os=(W?`basin`:`default`)==`basin`,ss=Object.freeze([.2588,-.9659]);function cs(e,t){let n=Math.sin(e*.075+t*.033)*1.35+Math.sin(t*.092)*.72+Math.sin(e*.24+t*.17)*.38,r=Y(28,145,Math.abs(e))*(2.2+Math.sin(t*.026+Math.sign(e)*1.7)*1.7+Math.sin(t*.057-e*.018)*.9),i=(n,r,i,a,o)=>Math.exp(-((e-n)**2/i+(t-r)**2/a))*o,a=i(-48,82,520,1700,5.2)+i(50,32,650,1500,6.4)+i(-54,-48,720,2100,7.6)+i(55,-112,680,1900,8.2)+i(-39,-154,420,1250,4.8),o=Math.sin(t*.018)*6,s=Math.exp(-((e-o)**2)/210)*-1.65,c=Math.exp(-(e*e)/480)*-1.15;return-53.199999999999996+n+r+a+s+c}function ls(e){return Math.sin(e*.018)*6+Math.sin(e*.0071+1.3)*3.5}let us=-264,ds=-334,fs=new Float32Array(54325),ps=new Float32Array(54325),ms=new Float32Array(54325);(function(){for(let[e,t,n]of Na){let r=n+36,i=Math.max(0,Math.floor((e-r-us)/2)),a=Math.min(264,Math.ceil((e+r-us)/2)),o=Math.max(0,Math.floor((t-r-ds)/2)),s=Math.min(204,Math.ceil((t+r-ds)/2)),c=3+n*.15,l=Math.min(.95,.22+n*.04),u=1.5+n*.2;for(let r=o;r<=s;r+=1){let o=ds+r*2-t;for(let t=i;t<=a;t+=1){let i=us+t*2-e,a=Math.hypot(i,o),s=r*265+t,d=1-Y(n*.9,n*.9+c,a);d>fs[s]&&(fs[s]=d);let f=1-Y(n+4,n+24,a);if(f>ps[s]&&(ps[s]=f),a>.01&&a<n*2.6+8){let e=.5-.5*(i*ss[0]+o*ss[1])/a,t=(a-n*.95)/u,r=(a-n*1.7)/(2.5+n*.25);ms[s]+=-l*Math.exp(-t*t)*(.3+.7*e)+.28*Math.exp(-r*r)*(1-e)*(1-e)}}}}for(let e=0;e<ms.length;e+=1)ms[e]=Math.max(-1.25,Math.min(.45,ms[e]))})();function hs(e,t,n){let r=(t-us)/2,i=(n-ds)/2;if(r<=0||i<=0||r>=264||i>=204)return 0;let a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=o*265+a,u=e[l],d=e[l+1],f=e[l+265],p=e[l+265+1];return u+(d-u)*s+(f-u)*c+(u-d-f+p)*s*c}function gs(e,t){let n=4.6,r=Math.floor(e/n),i=Math.floor(t/n),a=0;for(let o=-1;o<=1;o+=1)for(let s=-1;s<=1;s+=1){let c=r+s,l=i+o;if(co(c,l,71)>.62)continue;let u=(c+.15+co(c,l,72)*.7)*n,d=(l+.15+co(c,l,73)*.7)*n,f=co(c,l,74),p=1+f*f*2.7,m=.75+co(c,l,75)*.6,h=(e-u)*m,g=(t-d)/m,_=(h*h+g*g)/(p*p);if(_>=1)continue;let v=(1-_)**.72*p*(.5+co(c,l,76)*.35);v>a&&(a=v)}return a}let _s={height:0,rock:0,wet:0,crust:0,gravel:0,pad:0,wall:0,channel:0},vs={height:0,rn:0,az:0,gate:0,gateId:null,wall:0,riser:0,gully:0,mesa:0,outside:0},ys={..._s};function bs(e,t,n){return Math.exp(-(((e-t)/n)**2))}function xs(e,t,n=_s){return Ss(e,t,n,!1)}function Ss(e,t,n,r){let i=as(e,t,vs),a=i.rn,o=ls(t),s=Math.abs(e-o),c=1-i.outside,l=Math.exp(-(s*s)/150)*c*(1-i.way),u=-.55*l*(.65+.35*J(t*.021,3.1,5)),d=Math.max(i.riser,i.riftRock),f=Y(.3,.5,a),p=Math.max(i.way,i.plaza,i.masonry,i.bed*.85,i.niche),m=Y(.03,.27,lo(e*.021+3.3,t*.021-1.7,3,21))*Y(7,17,s)*(.25+.75*f)*(1-.9*p),h=Math.max(d,m,i.gully*.55),g=0;if(h>.001){let n=uo(e*.055,t*.055,4,31),r=uo(e*.21,t*.21,2,33);g=m*(.15+n*3.2+r*.5)+d*((n-.32)*3.4+(r-.3)*.8)}let _=(bs(a,.828,.022)+bs(a,.627,.016)*.8)*(1-i.gate)*c,v=fo(Y(.16,.5,lo(e*.03-7.1,t*.03+2.4,2,41))*Y(8,16,s)*f+_*.9+i.gully*.35)*(1-.92*p),y=0;v>.02&&(y=gs(e,t)*v),h=Math.max(h,fo(y*1.6),i.masonry*.85);let b=1-fo(h*1.35),x=(e*ss[0]+t*ss[1])/6.4+J(e*.05,t*.05,51)*1.5,S=((.5+.5*Math.sin(x*Math.PI*2))**1.6-.38)*.24*b*(.45+.55*J(e*.018,t*.018,52)),C=J(e*.045+9.1,t*.07-4.2,53)*.42*b*(1-.8*p),w=lo(e*.19,t*.19,2,54)*.08,T=-46*Y(215,340,Math.abs(e))-34*Y(130,280,t)-30*Y(-450,-600,t);if(n.height=i.height+(u+g+y+S+C+w+T)*(1-i.niche),t>40&&t<46&&e>4&&e<38&&n.height>-42.3){let r=Y(40,40.68,t)*Y(46,43,t)*Y(4,9,e)*Y(38,32,e);n.height+=(-42.3-n.height)*r}return r?n:(n.rock=fo(h),n.wet=fo(l*.28+Math.max(0,-C)*.5+i.gully*.25+i.gate*.15+i.hollow*.35+i.rift*.4),n.crust=fo(h*Y(-.05,.4,J(e*.083,t*.083,61)+i.wall*.25)),n.gravel=fo(4*h*(1-h)*.9+v*.55+_*.4),n.pad=0,n.wall=Math.max(i.wall,i.mesa*.8,i.riftRock*.9),n.channel=l,n)}function Cs(e,t,n=_s){if(os)return xs(e,t,n);let r=cs(e,t),i=hs(fs,e,t),a=hs(ps,e,t),o=hs(ms,e,t),s=1-i,c=e-ls(t),l=Math.abs(c),u=c>=0?1:-1,d=Math.exp(-(l*l)/150),f=-.75*d*(.65+.35*J(t*.021,3.1,5))*s,p=(l-(47+10*J(t*.011,u*3.7,11)+4*J(t*.045,u*9.1,12)))/52,m=0,h=0;if(p>0){let n=Math.min(p,1),r=n*n*(3-2*n)*(17+5*J(t*.008,u*5.3,13)),i=3.4,o=J(e*.03,t*.03,14)*1.5+J(e*.11,t*.11,15)*.4,s=(r+o)/i,c=Math.floor(s),l=(c+Y(.56,.96,s-c))*i-o,d=1-a;m=Math.max(0,r+(l-r)*.8*Y(.02,.2,n))*d,h=Y(0,.22,p)*d}let g=Y(.03,.27,lo(e*.021+3.3,t*.021-1.7,3,21))*Y(7,17,l)*s,_=Math.max(h,g),v=0;if(_>.001){let n=uo(e*.055,t*.055,4,31),r=uo(e*.21,t*.21,2,33);v=g*(.15+n*3.6+r*.5)+h*((n-.32)*3.2+(r-.3)*.7)*s}let y=p>-.25&&p<.3?Math.exp(-((p-.02)*(p-.02))/.012):0,b=fo(Y(.16,.5,lo(e*.03-7.1,t*.03+2.4,2,41))*Y(8,16,l)+y*.85*(1-a))*s,x=0;b>.02&&(x=gs(e,t)*b);let S=fo(x*1.6);_=Math.max(_,S);let C=1-fo(_*1.35),w=(e*ss[0]+t*ss[1])/6.4+J(e*.05,t*.05,51)*1.5,T=((.5+.5*Math.sin(w*Math.PI*2))**1.6-.38)*.24*C*(.45+.55*J(e*.018,t*.018,52))*(1-.35*i),E=J(e*.045+9.1,t*.07-4.2,53)*.42*C*(1-.75*i),D=lo(e*.19,t*.19,2,54)*.08,O=2.4*Y(-172,-222,t)*Y(8,30,l)*(1-a),k=-46*Y(215,340,Math.abs(e))-34*Y(130,280,t)-30*Y(-450,-600,t);return n.height=r+f+m+v+x+T+E+D+o*(1-.85*i)+O+k,n.rock=fo(_),n.wet=fo(-o*1.15+d*.28*s+Math.max(0,-E)*.5),n.crust=fo(_*Y(-.05,.4,J(e*.083,t*.083,61)+h*.2)),n.gravel=fo(4*_*(1-_)*.9+b*.55+y*.5*(1-a)),n.pad=i,n.wall=h,n.channel=d,n}function ws(e,t){return os?Ss(e,t,ys,!0).height:Cs(e,t,_s).height}function Ts(e,t,n=new F){let r=.4,i=ws(e+r,t)-ws(e-r,t),a=ws(e,t+r)-ws(e,t-r);return n.set(-i,2*r,-a).normalize()}function Es(e,t,n,r,i){let a=r+1,o=n/r,s=e+n/2,c=t+n/2,l=r+3,u=new Float32Array(l*l),d=a*a+4*a,f=new Float32Array(d*3),p=new Float32Array(d*3),m=new Uint8Array(d*4),h={height:0,rock:0,wet:0,crust:0,gravel:0,pad:0,wall:0,channel:0},g=1/0,_=-1/0;for(let n=-1;n<=r+1;n+=1)for(let i=-1;i<=r+1;i+=1){let d=e+i*o,p=t+n*o;if(Cs(d,p,h),u[(n+1)*l+(i+1)]=h.height,i<0||n<0||i>r||n>r)continue;let v=n*a+i;f[v*3]=d-s,f[v*3+1]=h.height,f[v*3+2]=p-c,m[v*4]=Math.round(h.rock*255),m[v*4+1]=Math.round(h.wet*255),m[v*4+2]=Math.round(h.crust*255),m[v*4+3]=Math.round(h.gravel*255),h.height<g&&(g=h.height),h.height>_&&(_=h.height)}for(let e=0;e<=r;e+=1)for(let t=0;t<=r;t+=1){let n=(e+1)*l+(t+1),r=u[n+1]-u[n-1],i=u[n+l]-u[n-l],s=1/Math.hypot(r,2*o,i),c=(e*a+t)*3;p[c]=-r*s,p[c+1]=2*o*s,p[c+2]=-i*s}let v=a*a,y=(e,t)=>e===0?t:e===1?r*a+t:e===2?t*a:t*a+r;for(let e=0;e<4;e+=1)for(let t=0;t<=r;t+=1){let n=y(e,t),r=v+e*a+t;f[r*3]=f[n*3],f[r*3+1]=f[n*3+1]-i,f[r*3+2]=f[n*3+2],p.copyWithin(r*3,n*3,n*3+3),m.copyWithin(r*4,n*4,n*4+4)}return{position:new tn(f,3),normal:new tn(p,3),mask:new tn(m,4,!0),center:new F(s,0,c),minY:g-i,maxY:_,size:n}}function Ds(){let e=[];for(let t=-320;t<64;t+=64)for(let n=-192;n<192;n+=64)n>=-64&&n<64?e.push({x0:n,z0:t,n:128,kind:`near`,skirtDrop:os?4:1.6}):e.push({x0:n,z0:t,n:64,kind:`mid`,skirtDrop:os?12:4.5});return e}function Os(e){return{position:e.position.array,normal:e.normal.array,mask:e.mask.array,minY:e.minY,maxY:e.maxY}}function ks(e=Ds()){return e.map(e=>Os(Es(e.x0,e.z0,64,e.n,e.skirtDrop)))}let As={scale:.03,threshold:0,sharpness:.25,seed:0},js={sample:Cs,normalAt:Ts};function Ms(e){let t=yo(e,js);if(t)return t;let n=e.rng?.state,r=Ns(e);return bo(e,js,n,r),r}function Ns({count:e,bounds:t,rng:n,avoid:r=[],pathClearance:i=0,avoidPadding:a=0,slopeRange:o=[0,90],rockinessRange:s=[0,1],clusterNoise:c=As,accept:l,sample:u=Cs,normalAt:d=Ts,maxTries:f=60}){let p=[],m={},h=new F,g=c===!1?null:{...As,...c||{}},_=Math.cos(Te.degToRad(o[1])),v=Math.cos(Te.degToRad(o[0])),y=e*f;for(let o=0;o<y&&p.length<e;o+=1){let e=t.xMin+n()*(t.xMax-t.xMin),o=t.zMin+n()*(t.zMax-t.zMin),c=n();if(g&&c>(lo(e*g.scale+11.3,o*g.scale-5.9,3,500+g.seed)-g.threshold)/g.sharpness||i>0&&Math.abs(e-ls(o))<i)continue;let f=!1;for(let t=0;t<r.length;t+=1){let n=r[t],i=e-n.x,s=o-n.z,c=n.radius+a;if(i*i+s*s<c*c){f=!0;break}}f||(u(e,o,m),!(m.rock<s[0]||m.rock>s[1])&&(d(e,o,h),!(h.y<_-1e-4||h.y>v+1e-4)&&(l&&!l(e,o,m,h,n)||p.push({x:e,y:m.height,z:o,normal:h.clone(),rock:m.rock,wet:m.wet,gravel:m.gravel}))))}return p}new F(0,1,0);function Ps(e,t,n,r=1){let i=e.attributes.position,a=new F;for(let e=0;e<i.count;e+=1){a.fromBufferAttribute(i,e);let o=J(a.x*2.1+n,a.y*2.1-n,n)+J(a.z*2.3+n*2,a.x*1.7,n+3);a.multiplyScalar(1+o*t),a.y*=r,i.setXYZ(e,a.x,a.y,a.z)}return e.computeVertexNormals(),e}function Fs(e){return ni(new xr(.5,e),1e-6)}function Is(e,t,n,r){let i=e.attributes.position,a=new Float32Array(i.count*3),o=new F,s=.02,c=e=>.5*(1+(lo(e.x*1.15+t,e.y*1.23+e.z*1.17-t,2,t)+J(e.z*2.4,e.x*2.2+t,t+5)*.6)*n),l=new F,u=new F,d=new F,f=new F,p=(e,t)=>t.copy(e).multiplyScalar(c(e)).multiply(l.set(1,r,1)),m=new F,h=new F,g=new F;for(let e=0;e<i.count;e+=1){o.fromBufferAttribute(i,e).normalize(),d.set(-o.z,0,o.x),d.lengthSq()<1e-4&&d.set(1,0,0),d.normalize(),f.crossVectors(o,d).normalize(),p(o,m),p(u.copy(o).addScaledVector(d,s).normalize(),h),p(u.copy(o).addScaledVector(f,s).normalize(),g);let t=h.sub(m).cross(g.sub(m)).normalize();t.dot(o)<0&&t.negate(),i.setXYZ(e,m.x,m.y,m.z),a[e*3]=t.x,a[e*3+1]=t.y,a[e*3+2]=t.z}return e.setAttribute(`normal`,new tn(a,3)),e}function Ls(){let e=[0,0,0];for(let t=0;t<=7;t+=1){let n=-1.15+t/7*2.3,r=.5*(.86+.14*Math.cos(n*1.4))*(t%2?1:.94);e.push(Math.sin(n)*r,.16*Math.cos(n*.9)*(t%2?1:.8),Math.cos(n)*r)}let t=[];for(let e=1;e<=7;e+=1)t.push(0,e,e+1,0,e+1,e);let n=new gn;return n.setAttribute(`position`,new an(e,3)),n.setIndex(t),n.computeVertexNormals(),n}function Rs({quality:e=`quality`,avoid:t=[],seed:n=7,bounds:r={xMin:-70,xMax:70,zMin:-300,zMax:60},bandLength:i=36}={}){let a=new vt;a.name=`SeafloorDetail`;let o=e===`performance`?.4:1,s=ao(io.rock.albedo,{srgb:!0,anisotropy:2}).texture,c=ao(io.rock.normal,{anisotropy:2}).texture,l=()=>{let e=new Tr({color:`#ffffff`,roughness:.9,metalness:0,map:s,normalMap:c,normalScale:new P(.8,.8)});return e.envMapIntensity=.4,ka(e,.66),e},u=l(),d=l(),f=l(),p=new Tr({color:`#ffffff`,roughness:.55,metalness:0,side:2});p.envMapIntensity=.5,ka(p,.7);let m=new Tr({color:`#ffffff`,roughness:1,metalness:0});m.envMapIntensity=.25,ka(m,.72);let h=(e,t,n)=>{for(let r=0;r<Na.length;r+=1){let i=Na[r],a=Math.hypot(e-i[0],t-i[1]);if(a<i[2]+n)return 1-Math.max(0,a-i[2]*.4)/(i[2]*.6+n)}return 0},g=(e,t)=>{let n=e*ss[0]+t*ss[1];return .5-.5*Math.sin((n/6.4+J(e*.05,t*.05,51)*1.5)*Math.PI*2)},_={pebble:[`#a9ad9f`,`#c6c9bb`,`#8b8f86`,`#d0c9b4`,`#b0a08a`,`#dcdccf`],rubble:[`#aeb5a8`,`#98a096`,`#bcc2b2`,`#8f968f`],shell:[`#b9b3a0`,`#9c988a`,`#c9c2b0`,`#8f8576`,`#a59a92`],drift:[`#9aa08e`,`#a9ad9a`,`#868c7a`]},v=[{id:`pebbles`,material:u,count:1e4,far:38,size:[.03,.15],bias:2.2,sink:.3,squash:[.5,.95],geometry:Is(Fs(0),3,.216,.7),colors:_.pebble,align:.9,cluster:{scale:.11,threshold:-.02,sharpness:.3,seed:31},accept:(e,t,n,r,i)=>i()<.18+n.gravel*.9+g(e,t)*.25*(1-n.rock)},{id:`stones`,material:d,count:1500,far:105,size:[.18,.95],bias:2.6,sink:.42,squash:[.55,1],geometry:Is(Fs(3),9,.295,.68),colors:_.pebble,align:.8,cluster:{scale:.06,threshold:0,sharpness:.22,seed:32},accept:(e,t,n,r,i)=>i()<.12+n.gravel*.8+n.rock*.5},{id:`rubble`,material:f,count:4200,far:70,size:[.05,.36],bias:2.4,sink:.25,squash:[.35,1],geometry:Ps(new sr(.9,.55,.7,1,1,1).toNonIndexed(),.22,5),colors:_.rubble,align:.85,cluster:!1,ignoreAvoid:!0,accept:(e,t,n,r,i)=>i()<h(e,t,7)*.95+.012},{id:`shells`,material:p,count:5200,far:38,size:[.035,.13],bias:1.6,sink:.12,squash:[.8,1.2],geometry:Ls(),colors:_.shell,align:1,cluster:{scale:.16,threshold:.08,sharpness:.2,seed:33},accept:(e,t,n,r,i)=>n.rock<.2&&i()<.25+g(e,t)*.75},{id:`flocs`,material:m,count:7e3,far:34,size:[.012,.055],bias:1.8,sink:.1,squash:[.35,.8],geometry:Is(Fs(0),13,.4,.6),colors:_.drift,align:1,cluster:{scale:.13,threshold:-.05,sharpness:.3,seed:35},accept:(e,t,n,r,i)=>n.rock<.3&&i()<.1+n.wet*1.6+g(e,t)*.3}];for(let e of v)Aa(e.material,{start:e.far*.7,end:e.far*.96});let y=[],b={instances:0,triangles:0},x=Math.ceil((r.zMax-r.zMin)/i),S=new F(0,1,0),C=new Ee,w=new Ee,T=new F,E=new F,D=new L,O=new R,k=new F;v.forEach((e,s)=>{let c=X(n*131+s*977),l=Ms({count:e.count,bounds:r,rng:c,avoid:e.ignoreAvoid?[]:t,avoidPadding:-2,clusterNoise:e.cluster,accept:e.accept,slopeRange:[0,42],maxTries:90}),u=Array.from({length:x},()=>[]);for(let e of l)u[Math.min(x-1,Math.floor((e.z-r.zMin)/i))].push(e);u.forEach((t,n)=>{if(!t.length)return;let r=new Zn(e.geometry,e.material,t.length),i=new Float32Array(t.length);r.name=`Detail-${e.id}-b${n}`,t.forEach((t,n)=>{let a=Te.lerp(e.size[0],e.size[1],c()**+e.bias);k.copy(S).lerp(t.normal,e.align).normalize(),C.setFromUnitVectors(S,k),w.setFromAxisAngle(S,c()*Math.PI*2),C.multiply(w),(e.id===`rubble`||e.id===`shells`)&&(w.setFromAxisAngle(k.set(1,0,0),(c()-.5)*(e.id===`rubble`?1.4:.5)),C.multiply(w));let o=Te.lerp(e.squash[0],e.squash[1],c());T.set(a*(.75+c()*.5),a*o,a*(.75+c()*.5)),i[n]=a*o*e.sink*.5,E.set(t.x,t.y-i[n],t.z),D.compose(E,C,T),r.setMatrixAt(n,D),O.set(e.colors[Math.floor(c()*e.colors.length)]);let s=.75+c()*.5-t.wet*.25;O.multiplyScalar(s),r.setColorAt(n,O)}),r.instanceMatrix.needsUpdate=!0,r.instanceColor.needsUpdate=!0,r.computeBoundingBox(),r.computeBoundingSphere(),r.castShadow=!1,r.receiveShadow=!0,r.count=Math.max(1,Math.round(t.length*o)),a.add(r),y.push({mesh:r,total:t.length,far:e.far,embed:i,align:e.id===`shells`||e.id===`flocs`}),b.instances+=t.length,b.triangles+=t.length*(e.geometry.index?e.geometry.index.count:e.geometry.attributes.position.count)/3})});let A=new F,ee=0,j=!1,M=({mesh:e,total:t})=>{e.instanceMatrix.needsUpdate=!0;let n=e.count;e.count=t,e.computeBoundingBox(),e.computeBoundingSphere(),e.count=n};return a.userData.setFittedDais=e=>{if(j!==e){j=e;for(let e of y){if(!e.curb?.length)continue;let t=e.mesh.instanceMatrix.array;for(let[n,r,i]of e.curb)t[n]=j?i:r;M(e)}}},a.userData.seat=e=>{if(!e)return;let t=o===1?1:2;if(t===ee)return;let n=new F,r=new F;for(let i of y){let{mesh:a,embed:o,align:s,total:c}=i;i.curb=[];for(let l=0;l<c;l++){a.getMatrixAt(l,D),E.setFromMatrixPosition(D);let c=e(E.x,E.z,t,s?n:null);if(!Number.isFinite(c))continue;if(s){r.setFromMatrixColumn(D,1).normalize(),C.setFromUnitVectors(r,n);for(let e=0;e<3;e++)r.setFromMatrixColumn(D,e).applyQuaternion(C).toArray(D.elements,e*4)}D.elements[13]=c-o[l];let u=Math.abs(E.x),d=E.z,f=Math.abs(d-si.z),p=Math.max(u,f);if(W&&(p<=15||f<21.5&&u<3.6)){let e=p<=7?-84:p<=11?-86.5:p<=15?-89.5:-93;u<3.6&&f>=7&&f<21.5&&(e=Math.max(e,-84-.375*Math.floor((f-7)*(24/14.5))));let t=D.elements[13],n=e-o[l]-.027;i.curb.push([l*16+13,t,n]),j&&(D.elements[13]=n)}if(W&&u>=7.18&&u<=9.54&&d>=-106.5&&d<=15.8&&(d<=-66.1||d>=-50)){let e=.54*as(E.x,d).curb;if(e>0){let t=D.elements[13],n=t-e;i.curb.push([l*16+13,t,n]),j&&(D.elements[13]=n)}}a.setMatrixAt(l,D)}M(i)}ee=t},a.userData.stats=b,a.userData.update=e=>{let t=e?.isCamera?e.position:e;if(t)for(let e of y)e.mesh.visible=e.mesh.boundingBox.distanceToPoint(A.copy(t))<e.far},a.userData.setQuality=e=>{o=e===`performance`||e===!1?.4:1;for(let e of y)e.mesh.count=Math.max(1,Math.round(e.total*o))},a.userData.dispose=()=>{for(let e of y)e.mesh.dispose();for(let e of v)e.geometry.dispose();u.dispose(),d.dispose(),f.dispose(),p.dispose(),m.dispose(),s.dispose(),c.dispose(),a.removeFromParent()},a}function zs(e,t,n=0){return(e-39.36)**2+(t+182.59)**2<(6.4+n)**2||(e-43.64)**2+(t+187.99)**2<(7.2+n)**2}let Bs=typeof location<`u`?new URLSearchParams(location.search).get(`relics`)===`1`||!!globalThis.document?.querySelector?.(`meta[name="basin-kit-review"]`):{}.BASIN_RELICS===`1`,Vs=W&&!Bs;function Hs(){return Vs&&new URLSearchParams(globalThis.location?.search).get(`seagrass`)!==`original`}[...di.map(e=>e.id)];let Us=new F(0,1,0);var Ws=class{constructor(){this.position=[],this.uv=[],this.color=[],this.flex=[],this.index=[],this.seams=[],this.roundNormals=[]}vertex(e,t,n,r,i,a,o){return this.position.push(e.x,e.y,e.z),this.uv.push(t,n),this.color.push(r,r,r),this.flex.push(i,a,o),this.position.length/3-1}strip(e,t,n,r,i,a=1,o=null){let[s,c,l,u]=r,d=new F,f=new F,p=new F;for(let r=0;r<=e;r+=1){let m=r/e,h=t(m);d.copy(t(Math.min(1,m+.01))).sub(t(Math.max(0,m-.01))).normalize();let g=n(m,d);f.crossVectors(g,d).normalize();let _=i(m);for(let e=0;e<=a;++e){let t=e/a,n=t*2-1;p.copy(h).addScaledVector(g,n),o&&p.addScaledVector(f,o(m,n)*g.length());let i=this.vertex(p,s+(l-s)*t,c+(u-c)*m,_.shade*(1+(_.rim||0)*n*n),_.bend,_.phase,_.flutter);if(e&&r){let e=i-a-1;this.index.push(e-1,e,i-1,e,i,i-1)}}}}tube(e,t,n,r,i,a,o=!1){let[s,c,l,u]=i,d=[],f=new F,p=new F,m=new F,h=new F;for(let i=0;i<=e;i+=1){let g=i/e,_=n(g),v=Math.max(0,g-.02),y=Math.min(1,g+.02);f.copy(n(y)).sub(n(v));let b=o?(r(y)-r(v))/Math.max(1e-5,f.length()):0;f.normalize(),i||p.set(+(Math.abs(f.x)<.85),0,Math.abs(f.x)<.85?0:1),p.addScaledVector(f,-p.dot(f)).normalize(),m.crossVectors(f,p).normalize();let x=a(g),S=[];if(i===e&&r(g)===0){let e=this.vertex(_,(s+l)*.5,u,x.shade,x.bend,x.phase,x.flutter);o&&this.roundNormals.push(e,f.x,f.y,f.z);let n=d[i-1];for(let r=0;r<t;r++)this.index.push(n[r],n[r+1],e);break}for(let e=0;e<=t;e+=1){let n=e/t*Math.PI*2;h.copy(p).multiplyScalar(Math.cos(n)).addScaledVector(m,Math.sin(n));let i=_.clone().addScaledVector(h,r(g)),a=this.vertex(i,s+(l-s)*(e/t),c+(u-c)*g,x.shade,x.bend,x.phase,x.flutter);S.push(a),o&&(h.addScaledVector(f,-b).normalize(),this.roundNormals.push(a,h.x,h.y,h.z))}d.push(S),this.seams.push(S[0],S[t])}for(let e=0;e+1<d.length;e+=1)for(let n=0;n<t;n+=1){let t=d[e][n],r=d[e][n+1],i=d[e+1][n],a=d[e+1][n+1];this.index.push(t,r,i,r,a,i)}}build(){let e=new gn;e.setAttribute(`position`,new an(this.position,3)),e.setAttribute(`uv`,new an(this.uv,2)),e.setAttribute(`color`,new an(this.color,3)),e.setAttribute(`aFlex`,new an(this.flex,3)),e.setIndex(this.index),e.computeVertexNormals();let t=e.attributes.normal,n=new F,r=new F;for(let e=0;e<this.seams.length;e+=2){let i=this.seams[e],a=this.seams[e+1];n.fromBufferAttribute(t,i).add(r.fromBufferAttribute(t,a)).normalize(),t.setXYZ(i,n.x,n.y,n.z),t.setXYZ(a,n.x,n.y,n.z)}for(let e=0;e<this.roundNormals.length;e+=4){let n=this.roundNormals;t.setXYZ(n[e],n[e+1],n[e+2],n[e+3])}return e.computeBoundingBox(),e.computeBoundingSphere(),e}};let $=(e,t,n)=>new F(e,t,n);function Gs(e,t,n){return[e[0]+(e[2]-e[0])*t,e[1],e[0]+(e[2]-e[0])*n,e[3]]}function Ks(e,t,{origin:n,neck:r,forward:i,cross:a,length:o,width:s,rise:c,fall:l,phase:u,roll:d,segments:f,panels:p,fields:m}){let h=.72+.28*Math.cos(u);e.strip(f,e=>n.clone().lerp(r||n,(1-e)**24).addScaledVector(i,o*e*(1-(.14+.14*l)*e)).addScaledVector(Us,o*e*(c-l*e+.046*Math.sin(e*7.1+u))).addScaledVector(a,o*e*(.115*Math.sin(e*5.4+u)+.17*d*e)),(e,t)=>{let n=a.clone().addScaledVector(t,-a.dot(t)).normalize(),r=.53*Math.sin(u)+e*d*1.75+.33*h*Math.sin(e*9.2+u),i=.83+.17*Math.sin(Math.PI*e**.79)-.1*(1-e)**8;return n.applyAxisAngle(t,r).multiplyScalar(s*i*(1+.08*Math.sin(e*24+u)))},t,m,p,(e,t)=>t*t*(.42+.09*Math.cos(e*6+u)+.1*Math.sin(e*23+u+t*2))+t*.12*Math.sin(e*16+u))}function qs(e,t,n,r,i,a,o=0){let s=.93+.24*Math.cos(o),c=1.2+.24*Math.sin(o),[l,u,d,f]=i,p=u+(f-u)*(.41+.32*Math.sin(o*4.6)),m=[l,p,d,p+(f-u)*.16],h=e=>e*(1.68-.68*e);e.tube(6,9,e=>t.clone().lerp(n,h(e)).addScaledVector(Us,.009*Math.sin(h(e)*Math.PI)),e=>{let t=h(e);return e>=1?0:r*s*(.22*(1-t)**4+Math.sqrt(Math.max(0,Math.sin(Math.PI*t**c))))},m,a,!0)}function Js(e,{nodes:t=24,bladeSegments:n=11,seed:r=1,bladeScale:i=1,bulbs:a=!0}={}){let o=X(r*911+5),s=new Ws,c=Gs(e(`bark`),.1,.4),l=e(`kelpBlade`),u=e=>$(e*(.75*Math.sin(e*5.2+r)+.29*Math.sin(e*11.4)+.39),e*14,e*(.55*Math.cos(e*6.8+r*2)+.37*Math.sin(e*10.1))),d=e=>e**1.55,f=a?t+1:Math.ceil(t*.57);if(s.tube(f,a?8:3,u,e=>(a?1:1.25)*(.042-.022*e+.065*(1-e)**42),c,e=>({shade:.47+.53*e,bend:d(e),phase:e,flutter:0}),!0),a)for(let e=0;e<7;e++){let t=e*2.4,n=.27+.18*Math.cos(e*2.2);s.tube(4,3,e=>$(n*e*Math.cos(t+.6*e),.32*(1-e*e)-.11*e,n*e*Math.sin(t+.6*e)),e=>.043-.026*e,c,e=>({shade:.5-.27*e,bend:0,phase:0,flutter:0}))}for(let e=0;e<t;e++){let r=(e+.19*(o()-.5))/(t-1),p=.115+.885*(1-Math.max(0,1-r)**1.34),m=Math.min(f-1,Math.floor(p*f)),h=u(m/f).lerp(u((m+1)/f),p*f-m),g=e*2.39996+(o()-.5)*1.22,_=$(Math.cos(g),0,Math.sin(g)),v=$(-_.z,0,_.x),y=p**4,b=(1.31+o()*1.35)*(.83+.39*Math.sin(Math.PI*p)-.27*y),x=(.094+o()*.069)*i*(1-.31*y),S=.05+o()*.37+.72*y,C=.79+o()*.74-.58*y,w=o()*Math.PI*2,T=o()*2-1,E=h.clone().addScaledVector(_,.129+.024*Math.cos(w)).addScaledVector(Us,.098+.042*y+.027*Math.sin(w*2)),D=d(p);a&&qs(s,h,E,.048,c,e=>({shade:.68+.45*e,bend:D,phase:p,flutter:0}),w);let O=(.61+.44*p)*(.79+o()*.36);Ks(s,l,{origin:E,neck:a?null:h,forward:_,cross:v,length:b,width:x,rise:S,fall:C,phase:w,roll:T,segments:n,panels:a?4:1,fields:e=>({shade:O*(.71+.31*e),rim:.18,bend:D+.016*e,phase:p+e*.097,flutter:e*e})})}return s.build()}function Ys(e,{fine:t=!0,seed:n=13}={}){let r=new Ws,i=X(801*n),a=Gs(e(`bark`),.5,.93),o=e=>({bend:e.y*e.y,phase:e.y,flutter:e.y*.27,shade:.52+.79*Math.max(0,e.y)+Math.abs(e.x)*.57}),s=(e,n,i,s,c,l,u=3)=>{let d=new br(e,e.clone().lerp(n,.53).add(i),n),f=e=>d.getPoint(e),p=e=>s+(c-s)*e;if(t||s>.018)r.tube(l,u,f,p,a,e=>o(f(e)));else{let e=$(0,0,1);r.strip(s<.008?1:Math.min(l,4),f,(t,n)=>$().crossVectors(n,e).normalize().multiplyScalar(p(t)*1.14),a,e=>o(f(e)))}return f},c=[],l=s($(0,-.038,0),$(.014,.18,.018),$(-.019,.02,.017),.037,.014,4,5),u=e(`featherArm`);for(let e=0;e<9;++e){let n=e/4-1,a=Math.sign(n)||1,d=l(.56+.29*i()),f=.93+i()*.132-.42*n*n,p=s(d,$(.59*n+.06*(i()-.5),f,.14*Math.sin(3.7*n+.4)+.06*(i()-.5)),$(.14*n,-.128+.05*i(),.14*(i()-.5)),.014,.0042,9,4);c.push(p);for(let e=0;e<9;e++){let n=.17+e*.092,c=e%2?a:-a,l=.059+.08*i(),d=p(n),f=p(Math.min(1,n+.16)).add($(c*l*.72,l*.42+.032*i(),.075*(i()-.5))),m=$(.037*c,-.044,.043*(i()-.5)),h=.035+.03*i();if(!t&&e%2==0&&e<8)continue;let g=s(d,f,m,.006,.0024,3);if(t){let t=s(g(.4),f.clone().add($(-h*c,.058,.017)),$(-.016*c,-.018,.018),.0036,.0015,2);r.strip(3,t,(e,t)=>$().crossVectors(t,$(0,0,1)).normalize().multiplyScalar(.022+.012*e),u,e=>{let n=o(t(e));return n.shade*=1.16+.42*e,n}),e%2==0&&s(g(.34),p(n+.14),$(.012*c,.012,.011),.0032,.0026,2)}}}for(let e=1;e<c.length;++e)for(let n=0;n<7;n++){let r=.29+.097*n,a=s(c[e-1](r),c[e](r+.022+.042*i()),$(.016,.04+.044*i(),.022),.0036,.0029,2);t&&(s(a(.48),c[e](r+.116),$(-.011,.026,-.012),.0028,.0021,2),s(a(.31),c[e-1](r+.115),$(.014,.031,.017),.0031,.0021,2))}return r.build()}function Xs(e,{whips:t=7,seed:n=1}={}){let r=X(n*733+1),i=new Ws,a=Gs(e(`bark`),.55,.9),o=e=>({shade:.42+.81*e,bend:e*e,phase:e,flutter:e*.25});for(let e=0;e<t;e++){let t=e*2.4+.53*r(),n=$(Math.cos(t),0,Math.sin(t)),s=n.clone().multiplyScalar(r()*.05),c=.53+r()*.54,l=.12+r()*.32,u=(r()-.5)*.45,d=$(-n.z,0,n.x),f=e=>s.clone().addScaledVector(Us,c*e).addScaledVector(n,l*c*e*(1.6-.6*e)).addScaledVector(d,u*Math.sin(e*5.6)*c*e);i.tube(8,4,f,e=>.018*(1-.8*e),a,e=>o(e*c));for(let e=0;e<3;e++){let t=.24+.21*e,s=.21+.09*r();i.tube(3,3,r=>f(t+r*s).addScaledVector(d,(e%2?1:-1)*.076*r).addScaledVector(n,.085*r*(2-r)),e=>.008*(1-.7*e),a,e=>o((t+e*s)*c))}}return i.build()}function Zs(e,{arms:t=12,seed:n=1}={}){let r=X(n*197+3),i=new Ws,a=e(`featherArm`);i.tube(3,6,e=>$(0,.11*e-.066,0),e=>.065*(1-.53*e),e(`bark`),e=>({shade:.34+.43*e,bend:0,phase:0,flutter:0}));for(let e=0;e<t;e+=1){let n=e/t*Math.PI*2+r()*.3,o=$(Math.cos(n),0,Math.sin(n)),s=$(-o.z,0,o.x),c=.42+r()*.2,l=.9+r()*.5,u=.35+r()*.4;i.strip(8,e=>$(0,.04,0).addScaledVector(o,c*(e-u*e*e*e*.8)).addScaledVector(Us,c*l*(e*.5+.5*e*e)),(t,n)=>s.clone().applyAxisAngle(n,.52*Math.sin(e+t*4.6)).multiplyScalar(.094),a,t=>({shade:.5+.5*t,bend:t*t*.8,phase:t+e*.37,flutter:t*.7}))}return i.build()}function Qs(e,{leaves:t=5,seed:n=1,rectName:r=`foliose`,widthRatio:i=.34,leanScale:a=1,segments:o=3,droop:s=0,wave:c=0}={}){let l=X(n*419+7),u=new Ws,d=e(r);for(let e=0;e<t;e+=1){let n=e/t*Math.PI*2+l()*.8,f=$(Math.cos(n),0,Math.sin(n)),p=$(-f.z,0,f.x),m=.6+l()*.4,h=(.15+l()*.5)*a,g=l()*.6-.3,_=r===`kelpBlade`;u.strip(o,t=>f.clone().multiplyScalar(.019+h*m*t*(.27+.73*t)).addScaledVector(Us,m*t*(1-.2*h*t-s*t*t)).addScaledVector(p,Math.sin(t*5+e*1.9)*c*.09*m*t),(t,n)=>p.clone().applyAxisAngle(n,g+t*.59+Math.sin(t*8+e*2.3)*c).multiplyScalar(m*i*(.68+.39*Math.sin(t*Math.PI))),d,e=>({shade:.31+.74*e,rim:.14,bend:e*e*m,phase:e*m,flutter:e*.8}),_?3:2,(t,n)=>n*n*(.24+.15*Math.sin(14*t+e*2+n)))}return u.build()}function $s(e,{blades:t=7,seed:n=1}={}){let r=X(n*577+11),i=new Ws,a=Gs(e(`bark`),.1,.3),o=e(`kelpBlade`),s=e=>$(Math.sin(e*3.1)*.12,.1*Math.sin(e*Math.PI)-.05*e,-.5+e*1.1);i.tube(8,3,s,e=>.03-.012*e,a,e=>({shade:.6+.3*e,bend:.12+.1*(1-e),phase:.3*(1-e),flutter:0}));for(let e=0;e<t;e+=1){let n=.08+e/(t-1)*.9,c=s(n),l=e*2.39996+r()*.8,u=$(Math.cos(l),Math.sin(l)*.7,0).normalize(),d=$(u.x*.35,u.y*.3-.12,-1).normalize(),f=$().crossVectors(d,$(Math.sin(l),-Math.cos(l),.2)).normalize(),p=1.2+r()*.9,m=.075+r()*.03,h=.18+r()*.22,g=e*1.7+r()*.68,_=(r()-.5)*1.6,v=c.clone().addScaledVector(u,.11),y=.12+.1*(1-n),b=.3*(1-n);qs(i,c,v,.035,a,()=>({shade:.96,bend:y,phase:b,flutter:0}),g),Ks(i,o,{origin:v,forward:d,cross:f,length:p,width:m*p,rise:.03,fall:h,phase:g,roll:_,segments:10,panels:3,fields:e=>({shade:.58+.32*e,rim:.18,bend:y+.8*e*e,phase:b+.69*e,flutter:e*e})})}return i.build()}let ec={uFloraTime:{value:0},uFloraCurrent:{value:new F(.2588,-.9659,1)},uFloraPlayer:{value:new We(0,-1e3,0,3.2)},uFloraPush:{value:new F(0,-1,0)},uFloraTrail:{value:new We(0,-1e3,0,.8)}};function tc({name:e=`Flora`,map:t=null,alphaTest:n=.42,color:r=`#ffffff`,roughness:i=.62,sway:a={},fade:o=[70,95],translucency:s=.9,translucencyTint:c=`#c8d66a`,caustics:l=.7,doubleSide:u=!0,emissive:d=`#000000`,lod:f=null,instanceSeed:p=!1,tissue:m=null,kelp:h=!1}={}){let g=new Tr({color:r,map:t,alphaTest:t?n:0,roughness:i,metalness:0,side:u?2:0,vertexColors:!0,emissive:d,emissiveIntensity:1});g.name=e,g.envMapIntensity=.35,t&&m&&(g.normalMap=m,g.normalScale.set(.61,.61),g.defines={...g.defines,FLORA_TISSUE:``},h&&(g.defines.FLORA_KELP=``)),p&&(g.defines={...g.defines,FLORA_INSTANCE_SEED:``});let _={uFloraSway:{value:new We(a.lean??.2,a.sway??.08,a.flutter??.02,a.speed??.9)},uFloraWave:{value:new P(a.phaseLag??2.4,a.gust??.8)},uFloraFade:{value:new P(o[0],o[1])},uFloraLod:{value:new F(f?.[0]??0,f?.[1]??1,f?.[2]??0)},uFloraTrans:{value:new We(...new R(c).toArray(),s)}};g.userData.floraUniforms=_,ka(g,l);let v=g.onBeforeCompile,y=g.customProgramCacheKey.bind(g);return g.onBeforeCompile=(e,t)=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>

  attribute vec3 aFlex;
  uniform float uFloraTime;
  uniform vec3 uFloraCurrent;
  uniform vec4 uFloraPlayer;
  uniform vec3 uFloraPush;
  uniform vec4 uFloraTrail;
  uniform vec4 uFloraSway;   // lean m, sway m, flutter m, speed
  uniform vec2 uFloraWave;   // phase lag along plant, gust response
  varying float vFloraDist;
  varying float vFloraTip;
`).replace(`#include <begin_vertex>`,`#include <begin_vertex>

  #ifdef USE_INSTANCING
    mat4 floraInstance = instanceMatrix;
  #else
    mat4 floraInstance = mat4(1.0);
  #endif
  mat3 floraBasis = mat3(floraInstance);
  vec3 floraRoot = (modelMatrix * vec4(floraInstance[3].xyz, 1.0)).xyz;
  float floraScale = length(floraBasis[1]);
  // The per-plant seed sets the sway phase, so it must never change while the plant is alive.
  // Rooted plants hash their (static) root; instances whose matrices are rewritten every frame
  // (drifting kelp) hash their instance index instead: hashing a moving root re-rolls the phase
  // every frame and the plant shakes.
  #ifdef FLORA_INSTANCE_SEED
    float floraSeed = fract(sin(float(gl_InstanceID) * 12.9898 + 4.137) * 43758.5453);
  #else
    float floraSeed = fract(sin(dot(floraRoot.xz, vec2(12.9898, 78.233))) * 43758.5453);
  #endif
  vec2 floraDir = uFloraCurrent.xy;
  vec2 floraSide = vec2(-floraDir.y, floraDir.x);
  float floraAlong = dot(floraRoot.xz, floraDir);
  float floraAcross = dot(floraRoot.xz, floraSide);
  // gust fronts sweeping down-current, slightly curved across it
  float floraGust = sin(floraAlong * 0.085 - uFloraTime * 0.95 + sin(floraAcross * 0.047 + uFloraTime * 0.11) * 1.9);
  floraGust = floraGust * 0.5 + 0.5;
  float floraForce = uFloraCurrent.z * mix(1.0, 0.35 + 1.1 * floraGust, uFloraWave.y);
  float floraPhase = uFloraTime * uFloraSway.w + floraSeed * 6.2831 - aFlex.y * uFloraWave.x;
  vec3 floraOffset = vec3(0.0);
  floraOffset.xz = floraDir * (uFloraSway.x * floraForce + sin(floraPhase) * uFloraSway.y * (0.6 + 0.4 * floraForce))
    + floraSide * cos(floraPhase * 0.77 + 1.3) * uFloraSway.y * 0.55;
  floraOffset.xz *= aFlex.x * floraScale;
  vec3 floraLocal = floraBasis * transformed;
  #ifdef FLORA_KELP
    // Soft tissue trails down-current while the buoyant stipe stays upright.
    // The displacement is zero at the gas bladder, even at maximum flow.
    floraOffset.xz += floraDir * aFlex.z * floraScale * (.38 + .24 * floraForce)
      + floraSide * aFlex.z * floraScale * .18 * sin(floraPhase * 1.39 + floraLocal.y);
  #endif
  float floraFlutter = sin(uFloraTime * (2.6 + floraSeed) + floraLocal.y * 3.1 + floraLocal.x * 4.7 + floraSeed * 40.0);
  floraOffset += vec3(floraSide.x, 0.35, floraSide.y) * floraFlutter * uFloraSway.z * aFlex.z * floraScale;
  // player contact: 3D distance to the vertex, so tall kelp only parts where the swimmer is
  vec3 floraWorld = floraRoot + mat3(modelMatrix) * floraLocal;
  #ifdef FLORA_TISSUE
    floraWorld += floraOffset;
  #endif
  vec3 floraAway = floraWorld - uFloraPlayer.xyz;
  float floraContact = 1.0 - smoothstep(uFloraPlayer.w * 0.3, uFloraPlayer.w, length(floraAway));
  float floraWake = 1.0 - smoothstep(uFloraPlayer.w * 0.3, uFloraPlayer.w, distance(floraWorld, uFloraTrail.xyz));
  floraContact = max(floraContact, floraWake * uFloraTrail.w);
  #ifdef FLORA_TISSUE
    floraContact *= smoothstep(0.0, .14, aFlex.x);
  #endif
  vec2 floraPushDir = normalize(mix(normalize(floraAway.xz + vec2(1e-4)), uFloraPush.xy, 0.45) + vec2(1e-4));
  floraOffset.xz += floraPushDir * floraContact * uFloraPush.z * (0.25 + 0.75 * aFlex.x) * 1.25;
  // keep stems roughly length-preserving: what moves sideways also sinks
  float floraHeight = max(floraLocal.y, 0.25);
  floraOffset.y -= min(dot(floraOffset.xz, floraOffset.xz) / (2.2 * floraHeight), floraHeight * 0.55);
  vec3 floraBack = vec3(
    dot(floraOffset, floraBasis[0]) / dot(floraBasis[0], floraBasis[0]),
    dot(floraOffset, floraBasis[1]) / dot(floraBasis[1], floraBasis[1]),
    dot(floraOffset, floraBasis[2]) / dot(floraBasis[2], floraBasis[2])
  );
  transformed += floraBack;
  #if defined(FLORA_TISSUE) && !defined(FLAT_SHADED)
    // Inverse transpose of the dominant current shear. The late normal-map
    // frame also tracks the deformed triangles, keeping the specular lobe mobile.
    vec3 floraTilt = mat3(viewMatrix) * vec3(floraOffset.x, 0., floraOffset.z) / max(.72, floraHeight);
    vNormal = normalize(vNormal - viewMatrix[1].xyz * clamp(dot(floraTilt, vNormal), -.65, .65));
  #endif
  vFloraDist = distance(cameraPosition, floraWorld);
  vFloraTip = aFlex.y;
`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>

  uniform vec2 uFloraFade;
  uniform vec3 uFloraLod;    // cross-fade start m, end m, mode (0 off, 1 near mesh, -1 far mesh)
  uniform vec4 uFloraTrans;  // rgb tint of transmitted light, a strength
  varying float vFloraDist;
  varying float vFloraTip;
  float floraDither(vec2 p) {
    return fract(uCoverageFrame + 52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
  }
`).replace(`#include <map_fragment>`,`
  vec3 floraSunColor = vec3(0.0);
  float floraFade = 1.0 - smoothstep(uFloraFade.x, uFloraFade.y, vFloraDist);
  float floraNoise = floraDither(gl_FragCoord.xy);
  // Fully opaque leaves must stay opaque. A biased threshold made pinholes in
  // every near surface, including the middle of solid stems.
  if (floraFade <= floraNoise) discard;
  // near / far meshes swap per pixel with complementary dither, so no band ever pops
  float floraLodT = smoothstep(uFloraLod.x, uFloraLod.y, vFloraDist);
  if (uFloraLod.z > 0.5 && floraLodT > floraNoise) discard;
  if (uFloraLod.z < -0.5 && floraLodT <= floraNoise) discard;
  #include <map_fragment>
  #ifdef FLORA_TISSUE
    // Trilinear filtering mixes the transparent black atlas gutter into RGB.
    // Recover coverage-weighted albedo before lighting the accepted texel.
    diffuseColor.rgb /= max(.48, sampledDiffuseColor.a);
    float floraPigment = dot(diffuseColor.rgb, vec3(.24, .67, .09));
    diffuseColor.rgb = mix(diffuseColor.rgb, floraPigment * vec3(1.04, .97, 1.03), .23);
  #endif
`).replace(`#include <normal_fragment_maps>`,`
  #ifdef FLORA_TISSUE
    vec4 floraSkin = texture2D(normalMap, vNormalMapUv);
    float floraNear = 1. - smoothstep(4., 24., vFloraDist);
    vec2 floraSlope = (floraSkin.rg * 2. - 1.) * normalScale * floraNear;
    #ifdef FLORA_KELP
      // Bark and float skins have much shorter UV spans than the broad blade.
      // Keep them smooth and dampen the last few old, folded centimetres.
      float floraLeaf = 1. - step(.19, vNormalMapUv.x);
      floraSlope *= mix(.26, .87 - .39 * smoothstep(.86,.992,vNormalMapUv.y), floraLeaf);
    #endif
    normal = normalize(tbn * vec3(floraSlope, 1.));
    roughnessFactor = mix(max(.8, roughnessFactor), mix(roughnessFactor, floraSkin.b, .75), floraNear);
  #else
    #include <normal_fragment_maps>
    #ifdef DOUBLE_SIDED
      normal *= faceDirection;
    #endif
  #endif
`).replace(`#include <opaque_fragment>`,`
  #if NUM_DIR_LIGHTS > 0
  {
    vec3 floraL = directionalLights[0].direction;
    vec3 floraV = normalize(vViewPosition);
    float floraBackLit = 0.35 + 0.65 * saturate(dot(-normal, floraL));
    float floraThrough = pow(saturate(dot(-floraV, floraL)), 4.0);
    float floraThin = 0.55 + 0.45 * vFloraTip;
    #ifdef FLORA_TISSUE
      floraBackLit = .21 + .79 * saturate(dot(-normal, floraL));
      floraThin = (.67 + .33 * min(1., vFloraTip)) * (.36 + 1.28 * floraSkin.a);
      floraThrough *= .72;
    #endif
    outgoingLight += diffuseColor.rgb * uFloraTrans.rgb * floraSunColor
      * (floraBackLit * 0.5 + floraThrough * 0.9) * uFloraTrans.a * floraThin * RECIPROCAL_PI;
  }
  #endif
  #ifdef FLORA_TISSUE
    #if NUM_HEMI_LIGHTS > 0
      // Diffuse skylight also enters from the far side. It brings out the
      // grain of a shaded leaf without treating self-occluded stems as lights.
      vec3 floraSky = getHemisphereLightIrradiance(hemisphereLights[0], -normal);
      outgoingLight += floraSky * diffuseColor.rgb * (.23 + .90 * floraSkin.a) * RECIPROCAL_PI;
      #ifdef FLORA_KELP
        // Light passing through a thin blade travels a shorter path in pigment
        // than reflected light. Use sky irradiance and the attenuated main light
        // so a blade in a grotto stays dark and the thin margins catch the sky.
        vec3 skyAxis = viewMatrix[1].xyz;
        float upward = smoothstep(-.25,.90,dot(-normalize(vViewPosition),skyAxis));
        float transmit = smoothstep(.32,.89,floraSkin.a);
        float thinSide = .44 + .56 * max(0., dot(-normal,skyAxis));
        vec3 throughWater = getHemisphereLightIrradiance(hemisphereLights[0], skyAxis);
        throughWater = throughWater * (.32 + .71 * upward) + floraSunColor * (.08 + .16 * upward);
        vec3 pigment = sqrt(max(diffuseColor.rgb,vec3(0.))) * vec3(.57,.67,.43);
        outgoingLight += throughWater * pigment * RECIPROCAL_PI * thinSide
          * mix(.07,.32 + .69 * transmit,floraLeaf) * (.63 + .37 * floraNear) * uFloraTrans.a;
      #endif
    #endif
    // Thin wet skin reflects less than dry wax. Limit high-frequency glints
    // on subpixel leaves without interfering with the shared water fog pass.
    outgoingLight -= (reflectedLight.directSpecular + reflectedLight.indirectSpecular)
      * (.86 - .21 * floraNear);
    outgoingLight *= mix(.82, 1., floraSkin.a);
  #endif
  #include <opaque_fragment>
`),Object.assign(e.uniforms,ec,_),mo(e),v?.(e,t),e.fragmentShader=e.fragmentShader.replace(`jinshaSunVis = clamp(`,`floraSunColor = min(directionalLights[0].color, directLight.color);
		jinshaSunVis = clamp(`)},g.customProgramCacheKey=()=>`${y()}|jinsha-flora-v5`,g}let nc=2048,rc=Object.freeze({kelpBlade:[8,8,368,2032],grassA:[392,8,88,2032],grassB:[496,8,88,2032],grassC:[600,8,88,2032],featherArm:[704,8,176,1e3],bark:[704,1032,176,1008],seaFan:[896,8,1144,1144],foliose:[896,1168,560,872],sargassum:[1472,1168,568,872]});function ic(e,t,n){let[r,i,a,o]=t;e.save(),e.beginPath(),e.rect(r,i,a,o),e.clip(),e.translate(r,i),n(a,o),e.restore()}function ac(e,t,n,r){let i=e=>{let n=.58+.42*Math.sin(Math.PI*e**.84),r=1-.59*(1-e)**18,i=Math.sqrt(Math.max(0,1-Math.max(0,(e-.973)/.027)**2));return n*r*i*t*.434},a=(e,n)=>{let r=.013*Math.sin(e*151+n)+.008*Math.sin(e*429+n*3)**5,a=.039*Math.sin(e*11+n*1.7)+.045*Math.sin(56*e+n);return t/2+n*i(e)*(1+r+a)+Math.sin(e*5.3)*t*.014};e.beginPath();for(let t=0;t<=940;t+=1){let r=t/940,i=n-r*(n-6);t===0?e.moveTo(a(r,-1),i):e.lineTo(a(r,-1),i)}for(let t=940;t>=0;--t){let r=t/940;e.lineTo(a(r,1),n-r*(n-6))}e.closePath();let o=e.createLinearGradient(0,n,0,0);o.addColorStop(0,`#55643e`),o.addColorStop(.18,`#697f4d`),o.addColorStop(.48,`#79905c`),o.addColorStop(.74,`#738752`),o.addColorStop(1,`#83734b`),e.fillStyle=o,e.fill(),e.save(),e.clip(),e.lineWidth=13,e.strokeStyle=`rgba(188,195,132,.31)`,e.stroke();for(let i=0;i<46;i+=1){let a=r()*t;e.strokeStyle=r()>.5?`rgba(196,176,92,${.05+r()*.1})`:`rgba(38,28,8,${.06+r()*.12})`,e.lineWidth=2+r()*7,e.beginPath();let o=r()*n,s=n*(.15+r()*.5);for(let n=0;n<=24;n+=1){let c=o-n/24*s,l=a+Math.sin(n*.7+i)*(6+r()*5)+(t/2-a)*(n/24)*.25;n===0?e.moveTo(l,c):e.lineTo(l,c)}e.stroke()}for(let i=0;i<180;i+=1){let i=r()*n,a=t*(.2+r()*.6);e.strokeStyle=`rgba(30,22,6,${.05+r()*.08})`,e.lineWidth=1+r()*2,e.beginPath(),e.moveTo(a-10-r()*22,i+(r()-.5)*8),e.quadraticCurveTo(a,i-5+r()*10,a+10+r()*22,i+(r()-.5)*8),e.stroke()}for(let a=0;a<900;a+=1){let a=r()**.55,o=n-a*n,s=t/2+(r()-.5)*2*i(a)*.95,c=.4+r()*1.85;e.fillStyle=`rgba(191,195,157,${.1+r()*.35})`,e.beginPath(),e.arc(s,o,c,0,Math.PI*2),e.fill()}for(let a=0;a<26;a+=1){let a=.45+r()*.55,o=n-a*n,s=t/2+(r()-.5)*2*i(a)*.8,c=8+r()*22,l=e.createRadialGradient(s,o,0,s,o,c);l.addColorStop(0,`rgba(200,196,170,0.4)`),l.addColorStop(1,`rgba(200,196,170,0)`),e.fillStyle=l,e.fillRect(s-c,o-c,c*2,c*2)}e.restore(),e.globalCompositeOperation=`destination-out`;for(let t=0;t<16;t+=1){let t=.52+r()*.48,i=a(t,r()>.5?1:-1)+(r()-.5)*12;e.beginPath(),e.ellipse(i,n-t*n,1.8+r()*4,3+r()*8,r()*3,0,Math.PI*2),e.fill()}for(let n=0;n<9;n+=1){let i=t*(.39+r()*.22),a=5+r()*7,o=2+r()*2,s=5+r()*9;n>1||(e.beginPath(),e.ellipse(i,a,o*1.45,s*1.2,.11,0,Math.PI*2),e.fill())}e.globalCompositeOperation=`source-over`}function oc(e,t,n,r,i){let a=i===2?n*.095:10;e.beginPath(),e.moveTo(t*.22,n),e.bezierCurveTo(t*.06,n*.6,t*.08,n*.2,t*.2,a+30),i===2?(e.lineTo(t*.34,a+60),e.lineTo(t*.46,a),e.lineTo(t*.6,a+44),e.lineTo(t*.78,a+12)):e.quadraticCurveTo(t*.5,a-14,t*.8,a+30),e.bezierCurveTo(t*.92,n*.2,t*.94,n*.6,t*.78,n),e.closePath();let o=[[`#375346`,`#507359`,`#829966`,`#929064`],[`#304b41`,`#496e51`,`#689362`,`#7e8855`],[`#475843`,`#657b55`,`#898d60`,`#8b784a`]][i],s=e.createLinearGradient(0,n,0,0);s.addColorStop(0,o[0]),s.addColorStop(.3,o[1]),s.addColorStop(.78,o[2]),s.addColorStop(1,o[3]),e.fillStyle=s,e.fill(),e.save(),e.clip();for(let r=1;r<7;r+=1)e.strokeStyle=r===3?`rgba(20,40,14,0.4)`:`rgba(170,196,110,0.16)`,e.lineWidth=r===3?3:1.6,e.beginPath(),e.moveTo(t*(.2+r*.09),n),e.lineTo(t*(.16+r*.1),0),e.stroke();for(let i=0;i<520;i+=1){let i=r()**.45;e.fillStyle=r()>.6?`rgba(84,60,30,${.16+r()*.25})`:`rgba(206,208,184,${.08+r()*.22})`,e.beginPath(),e.ellipse(t*(.12+r()*.76),n-i*n,1+r()*3,1+r()*6,0,0,Math.PI*2),e.fill()}e.restore()}function sc(e,t,n,r){e.lineCap=`round`;for(let i=0;i<64;i+=1){let a=i/63,o=n-8-a*(n-20),s=t*.47*Math.sin(Math.PI*a**.55)**.7*(.85+r()*.3);for(let n of[-1,1])e.strokeStyle=`rgba(${225+r()*30},${215+r()*30},${200+r()*40},0.95)`,e.lineWidth=3.4-a*1.6,e.beginPath(),e.moveTo(t/2,o),e.quadraticCurveTo(t/2+n*s*.6,o-4,t/2+n*s,o-18-r()*8),e.stroke()}e.strokeStyle=`#8f8676`,e.lineWidth=7,e.beginPath(),e.moveTo(t/2,n),e.lineTo(t/2,10),e.stroke(),e.strokeStyle=`#f2ecdc`,e.lineWidth=2.5,e.setLineDash([6,9]),e.stroke(),e.setLineDash([])}function cc(e,t,n,r){e.fillStyle=`#a5a284`,e.fillRect(-8,-8,t+16,n+16);let i=e.createLinearGradient(0,0,t*.5,0);i.addColorStop(0,`#697546`),i.addColorStop(.36,`#93a26b`),i.addColorStop(.7,`#89935e`),i.addColorStop(1,`#a5a284`),e.fillStyle=i,e.fillRect(0,0,t*.5,n);for(let i=0;i<520;i+=1){e.strokeStyle=r()>.5?`rgba(60,48,26,${.08+r()*.2})`:`rgba(206,196,160,${.06+r()*.14})`,e.lineWidth=1+r()*4;let i=r()*t,a=r()*n;e.beginPath(),e.moveTo(i,a),e.lineTo(i+(r()-.5)*14,a-30-r()*120),e.stroke()}for(let i=0;i<300;i+=1)e.fillStyle=`rgba(226,222,200,${.2+r()*.4})`,e.beginPath(),e.arc(r()*t,r()*n,1+r()*2.5,0,Math.PI*2),e.fill()}function lc(e,t,n,r){e.lineCap=`round`,e.lineJoin=`round`;let i=[],a=(e,o,s,c,l,u)=>{if(u>9||l<1.1||c<8)return;let d=(r()-.5)*.3,f=e+Math.sin(s+d)*c,p=o-Math.cos(s+d)*c,m=(f-t/2)/(t*.48),h=(n-p)/(n*.96);if(m*m+(Math.max(0,h-.45)/.55)**2>1||h<0)return;i.push([e,o,f,p,l,u]);let g=u<2?3:r()>.25?2:3;for(let e=0;e<g;e+=1){let t=(s+((e-(g-1)/2)*(.5+r()*.25)+(r()-.5)*.22))*.86;a(f,p,t,c*(.74+r()*.16),l*.74,u+1)}};a(t/2,n-4,0,n*.2,17,0);for(let t of[0,1])for(let[n,r,a,o,s,c]of i)e.strokeStyle=t===0?`rgba(120,112,104,1)`:`rgba(${236-c*3},${230-c*3},${222-c*2},1)`,e.lineWidth=t===0?s+3:Math.max(1.4,s*.62),e.beginPath(),e.moveTo(n,r),e.lineTo(a,o),e.stroke();for(let[t,n,a,o,s,c]of i){if(c<2)continue;let i=Math.ceil(Math.hypot(a-t,o-n)/7);for(let c=0;c<i;c+=1){let i=r(),c=(r()>.5?1:-1)*(s*.5+1.5),l=-(o-n),u=a-t,d=1/Math.max(.001,Math.hypot(l,u));e.fillStyle=`rgba(255,252,240,0.95)`,e.beginPath(),e.arc(t+(a-t)*i+l*d*c,n+(o-n)*i+u*d*c,1.5+r()*1.3,0,Math.PI*2),e.fill()}}}function uc(e,t,n,r){for(let i=0;i<3;i+=1){let a=(i-1)*.42+(r()-.5)*.15,o=n*(.72+r()*.24);e.save(),e.translate(t/2,n-4),e.rotate(a),e.beginPath();let s=e=>t*.24*Math.sin(Math.PI*e**.8)**.6*(1+.22*Math.sin(e*19+i*2)+.12*Math.sin(e*47+i))+5;for(let t=0;t<=90;t+=1){let n=t/90;e.lineTo(-s(n),-n*o)}for(let t=90;t>=0;--t){let n=t/90;e.lineTo(s(n)*(1+.1*Math.sin(n*31)),-n*o)}e.closePath();let c=e.createLinearGradient(0,0,0,-o);c.addColorStop(0,`#6f6a60`),c.addColorStop(.5,`#b9b3a6`),c.addColorStop(1,`#e4dfd2`),e.fillStyle=c,e.fill(),e.save(),e.clip();for(let n=0;n<26;n+=1)e.strokeStyle=`rgba(70,64,56,${.1+r()*.16})`,e.lineWidth=1+r()*2,e.beginPath(),e.moveTo((r()-.5)*12,0),e.quadraticCurveTo((r()-.5)*t*.3,-o*.5,(r()-.5)*t*.5,-o*(.6+r()*.4)),e.stroke();for(let n=0;n<160;n+=1)e.fillStyle=`rgba(255,255,250,${.1+r()*.25})`,e.beginPath(),e.arc((r()-.5)*t*.5,-r()*o,1+r()*3,0,Math.PI*2),e.fill();e.restore(),e.lineWidth=4,e.strokeStyle=`rgba(245,240,228,0.5)`,e.stroke(),e.restore()}}function dc(e,t,n,r){e.lineCap=`round`;let i=e=>[t/2+Math.sin(e*4.2)*t*.09,n-6-e*(n-30)];e.strokeStyle=`#5a4a1c`,e.lineWidth=7,e.beginPath();for(let t=0;t<=40;t+=1){let[n,r]=i(t/40);t===0?e.moveTo(n,r):e.lineTo(n,r)}e.stroke();for(let n=0;n<26;n+=1){let a=.06+n/26*.92,[o,s]=i(a),c=n%2?1:-1,l=c*(.85+r()*.5)-.1,u=t*(.3+r()*.16)*(1-a*.35);e.save(),e.translate(o,s),e.rotate(l),e.beginPath();for(let t=0;t<=14;t+=1){let n=t/14;e.lineTo(-u*.085*Math.sin(Math.PI*n)*(t%2?1.25:.85)-1,-n*u)}for(let t=14;t>=0;--t){let n=t/14;e.lineTo(u*.085*Math.sin(Math.PI*n)*(t%2?.85:1.25)+1,-n*u)}e.closePath();let d=e.createLinearGradient(0,0,0,-u);if(d.addColorStop(0,`#6a581e`),d.addColorStop(1,r()>.5?`#8e7a2c`:`#7c6a22`),e.fillStyle=d,e.fill(),e.strokeStyle=`rgba(40,30,8,0.45)`,e.lineWidth=1.6,e.beginPath(),e.moveTo(0,0),e.lineTo(0,-u*.92),e.stroke(),e.restore(),r()>.35){let t=o-c*(12+r()*16),n=s-6-r()*12;e.strokeStyle=`#5a4a1c`,e.lineWidth=2.5,e.beginPath(),e.moveTo(o,s),e.lineTo(t,n),e.stroke();let i=6.5+r()*4,a=e.createRadialGradient(t-i*.3,n-i*.3,1,t,n,i);a.addColorStop(0,`#c9b45c`),a.addColorStop(1,`#6e5c1e`),e.fillStyle=a,e.beginPath(),e.arc(t,n,i,0,Math.PI*2),e.fill()}}}function fc(){let e=document.createElement(`canvas`);e.width=nc,e.height=nc;let t=e.getContext(`2d`);t.clearRect(0,0,nc,nc);let n=X(20261208);ic(t,rc.kelpBlade,(e,r)=>ac(t,e,r,n)),ic(t,rc.grassA,(e,r)=>oc(t,e,r,n,0)),ic(t,rc.grassB,(e,r)=>oc(t,e,r,n,1)),ic(t,rc.grassC,(e,r)=>oc(t,e,r,n,2)),ic(t,rc.featherArm,(e,r)=>sc(t,e,r,n)),ic(t,rc.bark,(e,r)=>cc(t,e,r,n)),ic(t,rc.seaFan,(e,r)=>lc(t,e,r,n)),ic(t,rc.foliose,(e,r)=>uc(t,e,r,n)),ic(t,rc.sargassum,(e,r)=>dc(t,e,r,n));let r=new or(e);return r.colorSpace=y,r.anisotropy=4,r.generateMipmaps=!0,r.minFilter=l,r.premultiplyAlpha=!1,r.name=`FloraAtlas`,{texture:r,canvas:e,rects:rc,uv:(e,t=2)=>{let[n,r,i,a]=rc[e];return[(n+t)/nc,1-(r+a-t)/nc,(n+i-t)/nc,1-(r+t)/nc]}}}function pc(e){let t=1024,n=new Uint8Array(t*t*4);new Uint32Array(n.buffer).fill(1622835328);let r=(e,r,i)=>{let[a,o,s,c]=e.map(e=>e/2),l=new Float32Array(s*c);for(let e=0;e<c;++e)for(let t=0;t<s;++t)l[e*s+t]=r((t+.5)/s,(e+.5)/c);for(let e=1;e<c-1;++e){let r=((t-o-c+e)*t+a+1)*4;for(let t=1;t<s-1;++t){let a=e*s+t,o=l[a-1]-l[a+1],u=l[a-s]-l[a+s],d=i((t+.5)/s,(e+.5)/c,l[a]),f=co(t,e,751)-.5;n[r++]=Te.clamp(128+o*63+f*6,28,227),n[r++]=Te.clamp(128+u*63+f*7,28,227),n[r++]=Te.clamp(198-d*53+f*9,123,224),n[r++]=Te.clamp(255*d,42,245)}}};r(e.kelpBlade,(e,t)=>{let n=J(e*4,t*26,342),r=e+.041*n+.018*J(e*6,t*36,19),i=t*98+.48*Math.sin(9*r+26*t);return 1.38*J(r*15,t*17,98)+.69*Math.sin(r*72+8*t+n*1.8)+.61*J(r*43,t*60,451)+.86*J(r*11,i,871)*(.57+Math.abs(e-.5))+.28*J(r*62,t*248,93)},(e,t,n)=>.49+.48*Math.abs(e-.5)+t*.12-n*.085);for(let t of[`grassA`,`grassB`,`grassC`])r(e[t],(e,t)=>{let n=2*e-1;return 1.8*n*n-.47*Math.exp(-160*n*n)+.16*Math.cos(42*e)+.13*J(e*16,t*84,215)},(e,t)=>.34+.26*t+.38*Math.abs(e-.5));r(e.bark,(e,t)=>.42*J(e*16,t*54,654)+.61*J(e*29,t*5,53),()=>.18),r(e.foliose,(e,t)=>1.22*J(e*23,t*19,221)+.38*J(e*82,t*55,235),(e,t)=>.26+.58*t);let i=new Hn(n,t,t,d);return i.name=`KelpTissue`,i.generateMipmaps=!0,i.minFilter=l,i.magFilter=c,i.anisotropy=2,i.needsUpdate=!0,i}var mc={source:`ca5868e2a04d4bcdbad2dcb198c7e035f5b8769e80303023c9897fa3012efead`,rocks:[[3314,-7803,-15826,-646,71,65,289,277,116],[-3423,-7985,-15710,622,335,134,252,517,169],[-3083,-8347,-15473,595,120,126,40,27,42],[2263,-6976,-17491,-485,136,-200,213,548,283],[4344,-6976,-15379,-843,320,44,275,350,123],[3926,-7458,-15157,-1239,160,-46,33,24,22],[4070,-7406,-15173,-2746,8,163,42,25,48],[4593,-6999,-14924,-1100,181,-15,307,324,128],[4755,-6861,-14359,-1274,105,51,570,256,126],[4206,-7042,-9366,-2468,373,143,372,417,153],[3781,-6860,-8646,-2377,303,-185,663,503,231],[3390,-7482,-8990,-927,-115,-122,40,20,48],[2772,-6929,-7912,-2799,328,162,433,285,110],[2611,-7191,-8175,-1467,67,137,26,19,33],[-1877,-6868,-7858,2555,233,34,318,575,268],[-2892,-6985,-7903,2425,123,81,186,430,198],[-2502,-7469,-8263,4204,136,-5,42,29,32],[-2664,-7384,-8319,949,187,136,34,16,30],[-2678,-7392,-8292,3741,139,44,32,23,21],[-3147,-7018,-8186,2757,284,-31,364,260,105],[-3723,-6839,-8789,2510,58,-126,445,482,215],[-4776,-7015,-10627,2160,103,43,324,531,307],[-4970,-6974,-11334,1750,137,60,249,436,144],[-4520,-7354,-11412,2625,-136,42,59,31,47],[-4605,-7252,-11555,3178,59,141,45,36,30],[-4563,-7283,-11400,421,97,-87,33,26,24],[-5241,-6810,-12574,1722,230,-60,322,518,230],[-5002,-6868,-13296,1632,97,164,282,450,260],[-4974,-7016,-13787,1155,89,20,645,572,250],[-4623,-6994,-15085,1089,178,12,454,469,197],[-4161,-6840,-15616,1097,271,71,606,343,123],[-2901,-6840,-17061,342,244,67,330,377,153],[-2331,-6974,-17337,372,374,-69,386,330,187],[1833,-6124,-18248,-327,186,25,384,233,124],[1637,-6356,-17923,-791,121,127,53,37,32],[1779,-6441,-17714,-691,141,139,54,41,44],[3872,-6073,-16981,-519,74,127,327,439,175],[3460,-6242,-16795,-2531,56,-56,46,27,57],[3494,-6294,-16720,524,161,53,61,35,76],[4300,-6069,-16395,-822,177,26,292,257,135],[5355,-6070,-10418,-2106,304,129,241,352,161],[4450,-6013,-8711,-2418,163,164,370,370,190],[3921,-6089,-8104,-2330,49,-67,274,477,270],[3451,-5966,-7593,-2774,113,-131,225,362,183],[3125,-5994,-7395,-2411,319,-171,230,382,143],[-2463,-6110,-7020,2584,283,-145,385,435,239],[-5010,-6077,-9501,2158,201,2,177,367,203],[-5198,-5875,-10040,2053,59,-8,447,237,114],[-4827,-6386,-10221,1125,-53,-122,50,35,32],[-4885,-6373,-10166,3185,180,-26,30,14,34],[-5669,-5952,-12104,1546,136,-208,224,496,192],[-5575,-5951,-13083,1430,58,-29,345,374,186],[-5091,-6622,-13022,472,-135,98,54,40,64],[-5153,-6505,-12773,1283,14,51,36,20,43],[-5540,-5913,-13714,1500,368,-30,240,303,146],[-5301,-5968,-14999,1088,183,31,273,493,223],[-4164,-6113,-16597,794,132,-131,237,271,143],[-3959,-6241,-16256,1844,-71,-169,38,27,38],[-3847,-6265,-16275,1339,129,-133,46,22,43],[-3849,-5952,-16959,925,54,128,439,239,120],[-3491,-6222,-16799,-599,91,33,51,33,61],[-3647,-6313,-16609,2540,-5,2,43,30,31],[-2132,-5947,-18108,450,36,7,515,328,162],[4148,-5814,-19292,-1875,71,73,55,30,44],[4095,-5836,-19292,-2007,-136,-168,59,45,66],[8910,-4910,-14870,-1490,343,170,467,500,228],[6238,-4685,-8252,-2140,353,-197,368,337,147],[5975,-5243,-8503,-1795,105,137,42,23,47],[5847,-5335,-8555,-1476,-43,8,35,23,36],[5869,-5294,-8420,-1143,-98,23,44,29,38],[6180,-4890,-7667,-1993,246,95,449,593,317],[6041,-4737,-6744,-2172,227,-88,384,404,160],[5709,-5246,-7054,-3294,59,-110,32,24,27],[5730,-5252,-7028,-3332,-172,-157,42,22,47],[5749,-5241,-7108,-4165,36,-86,46,34,56],[5772,-5248,-6999,-3917,-75,-24,44,25,42],[5605,-5250,-6938,-1552,-104,33,32,23,21],[5890,-4819,-5778,-2601,205,146,568,405,185],[5196,-4867,-4545,-2436,172,2,907,451,222],[-5425,-4885,-4649,2302,81,94,991,586,287],[-5061,-5227,-5108,1586,18,-3,36,22,21],[-7178,-4906,-5854,2269,335,122,567,601,226],[-6930,-5203,-6416,1158,-45,-132,34,14,21],[-6721,-5166,-6534,3668,55,28,33,21,24],[-6675,-5301,-6051,3964,-97,-18,34,21,28],[-6646,-5204,-6422,3336,-157,-114,39,28,26],[-6677,-5243,-6307,3735,-179,-27,55,38,69],[-6831,-5290,-6166,3617,12,104,52,28,30],[-7960,-4891,-8718,1963,176,47,772,737,242],[-7421,-5335,-8986,2344,156,89,66,43,64],[-8595,-4887,-10287,1646,36,-162,1016,717,387],[-7920,-5426,-10400,2356,40,-38,58,31,50],[-7959,-5420,-10545,592,58,-91,46,28,39],[-7884,-5422,-10436,2118,-100,21,44,25,38],[-7888,-5415,-10376,3715,-87,139,42,28,44],[-8496,-4720,-13080,1439,151,96,734,685,223],[-7883,-5385,-13049,932,107,138,46,22,26],[-8032,-5345,-13078,-105,176,-120,58,40,69],[-8247,-4804,-15867,1380,150,185,404,422,150],[-7913,-5313,-15730,-27,-19,-120,38,16,25],[-8344,-4725,-16715,1183,68,33,1239,572,309],[-7754,-5295,-16506,2599,146,155,38,29,34],[-7809,-5362,-16172,1882,-141,159,53,22,63],[-7831,-5324,-16365,-455,64,151,35,26,43],[-7762,-5311,-16402,-268,-5,10,73,40,52],[-7766,-5325,-16351,1604,66,8,45,28,37],[-7682,-5329,-16492,887,-178,-12,36,26,42],[-7691,-5352,-16352,1025,112,140,35,24,41],[-6870,-4724,-18405,794,50,-98,1133,498,180],[-4530,-4734,-20166,541,349,74,694,523,272],[-3553,-4706,-21511,494,111,-75,1129,425,241],[3962,-3480,-22110,-502,342,-137,430,344,186],[4942,-3653,-21588,-735,330,-165,510,1076,597],[5660,-3672,-21002,-840,361,-61,480,425,159],[6693,-3512,-20343,-632,173,179,540,577,280],[6364,-3983,-19643,-257,-146,1,52,28,40],[5921,-4002,-20010,528,124,-119,33,21,39],[6295,-3933,-19759,-930,-19,148,50,36,58],[7339,-3431,-19703,-977,339,150,570,504,213],[6953,-4306,-19387,649,-153,-164,77,34,97],[7024,-4424,-19391,320,-126,-44,61,48,49],[6766,-4270,-19121,-1128,-132,-33,39,18,23],[7111,-4287,-18955,-2579,-160,-132,35,17,37],[6514,-4120,-19510,-458,-29,126,29,12,37],[7131,-4429,-19232,-2001,-179,-101,65,43,66],[7827,-3576,-18838,-875,226,14,384,490,286],[7339,-4320,-18395,-2301,10,-53,37,24,31],[7198,-4301,-18378,-2118,159,13,31,21,38],[7456,-4343,-18362,-2705,156,141,46,25,49],[7401,-4329,-18293,8,75,-127,38,23,45],[7421,-4302,-18399,382,119,-6,48,24,44],[7373,-4287,-18477,-730,-12,162,66,35,39],[10256,-3454,-16960,-1380,266,-4,613,522,289],[10784,-3440,-16060,-1235,128,-132,802,538,187],[10297,-4359,-15846,153,-189,-147,46,20,41],[10300,-4339,-15617,-974,-97,-62,29,12,36],[10391,-4403,-15685,-1531,-176,-121,36,29,32],[9658,-3541,-10524,-1648,238,-115,348,437,193],[9108,-3981,-10372,-2142,-189,-26,46,31,28],[9015,-4114,-10521,-951,-158,-99,35,22,26],[9191,-4142,-10704,116,-173,-69,45,32,51],[9263,-4152,-10698,-3124,-24,104,28,15,33],[9008,-4133,-10586,-2509,62,12,33,22,36],[8802,-3422,-8823,-1994,167,-8,1003,385,131],[8492,-3992,-9042,-3356,-116,69,60,47,73],[8381,-3928,-8840,-184,-94,-90,43,17,52],[8451,-3970,-9041,-1961,104,-105,43,32,24],[8328,-3919,-8928,-1216,-54,100,36,18,32],[8333,-3936,-9120,-2194,51,-61,42,19,49],[7673,-3526,-6860,-2459,370,-107,411,544,192],[7166,-3950,-7009,-2676,95,77,57,26,58],[7245,-4005,-7176,-2540,-147,73,53,23,40],[7053,-3945,-6969,-2150,33,-68,32,17,29],[7143,-3952,-6995,-3531,-112,-164,32,25,36],[7491,-3516,-5745,-2217,128,-171,910,591,238],[6987,-4009,-6388,-2296,69,-16,39,18,45],[7093,-3996,-6385,-3275,-82,-142,42,31,39],[7067,-4020,-6037,-1046,-161,-28,47,30,46],[7080,-4023,-6108,-3861,129,26,76,57,75],[7117,-4013,-6046,-1962,76,82,76,48,43],[5322,-3609,-3076,-2469,33,-91,529,610,229],[4641,-3522,-1930,-2642,239,-45,399,637,351],[3915,-3608,-1627,-2757,114,-27,591,614,248],[3607,-3902,-2203,-3930,113,107,37,28,41],[3611,-3895,-2081,-961,-45,72,37,18,27],[3777,-3856,-2171,-4140,-4,-97,34,26,25],[2718,-3597,-1135,-2852,288,-122,904,639,205],[2748,-3965,-1748,-4215,63,108,36,18,36],[2597,-3988,-1566,-4118,175,156,67,49,56],[2643,-3911,-1665,-2701,-51,-115,53,37,64],[-8228,-3613,-4649,2339,197,117,549,659,281],[-9195,-3574,-5718,2065,27,-97,413,695,256],[-9395,-3510,-6438,2240,227,126,543,365,159],[-8729,-4024,-6664,658,164,19,31,25,34],[-8997,-4038,-6538,1459,0,169,48,33,35],[-9128,-4120,-6973,2914,111,-89,32,19,22],[-8962,-4040,-6623,3766,78,-138,59,34,64],[-9049,-4110,-6595,1932,-117,-55,71,32,65],[-9242,-3550,-7543,2280,262,159,536,484,189],[-10079,-3531,-10016,1761,250,-102,825,673,223],[-10040,-3421,-14457,1178,313,79,1268,604,300],[-8923,-3528,-16193,1441,377,-94,1188,521,276],[-8504,-3981,-15773,-74,33,87,46,36,48],[-8414,-3879,-16014,2397,135,-86,50,39,53],[-8376,-4067,-15847,173,15,-35,61,25,39],[-9393,-3497,-18536,845,97,46,1153,658,301],[-4408,-3620,-22386,402,163,3,1049,492,247],[8885,-1246,-22807,-994,370,-67,362,348,172],[11722,-1478,-20163,2709,349,-30,1144,663,454],[11744,-1845,-20430,2829,50,99,34,23,30],[11810,-1747,-20335,916,52,-118,54,43,54],[-11355,-2184,-6360,2423,374,-322,766,555,398],[-11158,-2447,-6679,853,128,73,44,19,36],[-11126,-2349,-6563,3373,183,2,52,30,39],[-11140,-2361,-6557,2827,85,28,43,29,48],[9083,-1580,-22230,-935,450,44,849,612,357],[9888,-2100,-6720,-2627,150,-321,504,907,564],[9728,-2526,-7018,-1514,-40,-100,33,13,41],[9693,-2551,-7078,-2023,-19,-2,33,13,28],[9779,-2413,-7017,-4609,-156,153,69,28,54],[3701,-1648,2910,518,45,175,911,719,415],[-8364,-4253,-15812,1338,341,26,350,536,345],[-7811,-5358,-15738,2086,-90,79,61,26,51],[10828,-2703,-4094,1236,130,-25,699,441,230],[7253,-3995,-5673,-1830,58,173,444,729,393],[6485,-4102,-5723,-310,47,-70,36,29,32],[-9295,-3052,-7786,1531,65,216,361,502,251],[-8892,-4159,-7709,2953,-37,23,36,23,34],[-9775,-3282,-22225,2416,319,322,961,573,403],[7018,-4264,-18845,-737,188,35,48,38,27],[7016,-4258,-18784,-2732,-52,77,33,21,27],[11749,-1444,-8485,-2372,172,-64,635,771,336],[-7610,-4320,-6591,2057,237,-207,1140,757,354],[8590,-2455,-3719,-1976,69,321,1769,998,490],[-3055,-2464,1423,-164,255,63,986,610,315],[-11838,-1238,-7019,1728,302,175,538,571,293],[-9072,-3488,-8376,1390,308,-215,344,530,341],[-8525,-4254,-8300,1761,-9,-65,48,27,47],[-8472,-4197,-8448,2875,77,2,44,23,28],[-8282,-4071,-8378,224,-170,-44,34,21,26],[-2600,-1720,234,-2859,403,170,780,823,485],[-2621,-1959,-375,-3373,-140,135,40,31,40],[-2643,-1996,-370,-2386,-31,131,52,36,60],[12177,-3272,-15687,384,431,-2,537,392,254],[12314,-3691,-15358,-1594,-63,56,36,19,41],[12282,-3684,-15360,296,-70,-116,49,24,53],[12315,-3691,-15333,-792,-159,-156,44,24,39],[-12556,-2277,-13627,1477,200,102,381,311,202],[-12194,-2438,-13678,854,-80,93,32,19,38],[-12218,-2478,-13465,1411,89,60,46,22,47],[-12224,-2460,-13575,1949,-7,-88,35,22,32],[9337,-1991,-17789,-623,480,-259,485,860,545],[8652,-3924,-16974,-1405,-41,102,44,33,46],[8505,-3921,-17026,-1369,-133,-45,50,28,45],[8595,-3913,-16979,-1219,-10,34,52,28,35],[-8100,-1616,-1795,2370,191,-264,782,854,634],[-7836,-1946,-2012,3788,-10,165,29,12,35],[4121,-1403,2551,95,224,-107,1335,888,460],[4248,-1642,2739,1683,-79,-125,27,14,34],[-10041,-3534,-23519,-2937,539,326,680,614,387],[-10126,-3889,-23760,-1602,-160,53,46,31,37],[-10110,-3866,-23755,-870,-109,1,48,26,38],[7601,-5006,-10201,-2684,-12,-3,43,29,28],[10330,-1384,-20382,841,235,218,995,875,490],[-7933,-2293,-3894,-1570,431,-321,337,545,247],[-8205,-2569,-3965,-1009,-1,-61,45,22,33],[-8296,-2619,-3888,-1256,-176,85,46,26,29],[-5890,-2383,-870,2344,236,-63,1027,685,427],[-5618,-2765,-1263,3078,37,-3,39,29,45],[-5670,-2617,-1123,4334,-161,-65,31,21,33],[10073,-2511,-19125,-1218,139,-123,536,957,560],[-7773,-3870,-20323,2057,260,-202,731,539,231],[-5476,-4226,-3814,2057,234,-259,592,846,472],[-5233,-4131,-4123,2451,-109,-134,34,21,38],[-5303,-4151,-3973,2183,-40,77,42,29,52],[-5263,-4155,-3936,687,31,9,29,20,36],[-5295,-1641,1105,-76,392,155,395,588,254],[-5362,-2494,1484,1298,133,120,36,20,38],[-5310,-2565,1526,-407,169,93,36,23,36],[-12226,-2253,-3088,-1004,151,-240,459,393,241],[-12709,-3764,-2722,527,-180,-11,51,37,38],[-10650,-2558,-15604,42,85,-204,214,389,193],[-10474,-2802,-15151,-1688,-88,-154,33,15,28],[-10724,-2749,-15257,-658,-126,154,35,23,36],[-10888,-2708,-15141,-1538,65,-58,33,22,20],[-2917,-2559,-568,-2537,460,-220,524,461,211],[5656,-1457,-2032,-91,491,87,1015,740,457],[-6056,-4048,-27234,-2695,387,-321,484,708,365],[-6129,-4158,-27467,-1547,-79,-127,52,42,64],[-6123,-4157,-27466,-4479,32,-41,29,22,34],[-9085,-4259,-6299,1716,525,-18,1041,724,470],[-8707,-4032,-6257,3333,-179,-147,46,34,45],[-8710,-4057,-6424,3031,141,-95,44,28,42],[-8755,-4006,-6243,3013,-136,134,55,29,64],[-8738,-4010,-6275,-57,168,156,54,24,54],[-8675,-4042,-6271,1609,-38,-14,35,27,35],[-2897,-1894,-25094,-139,355,171,327,646,292],[12212,-2993,-6899,1e3,302,-39,290,426,304],[12884,-4130,-6713,692,80,117,43,17,41],[12790,-4085,-6605,-74,-27,121,32,24,21],[12849,-4085,-6458,1905,-119,-41,36,19,31],[12775,-4086,-6617,2709,-51,-42,59,44,53],[12696,-4106,-6453,463,-183,-34,45,34,43],[-8015,-4274,-8950,1785,533,96,1385,926,455],[-4837,-2875,-23906,-658,159,-293,1513,933,394],[-5125,-3092,-23733,673,-149,90,53,28,37],[-5126,-3153,-23629,-2271,-9,-161,30,13,35],[-4942,-3029,-23578,-998,137,-7,41,30,27],[-5107,-3083,-23732,-1569,-110,5,41,25,50],[7334,-5395,-11990,-3112,85,-123,38,17,26],[7282,-5404,-12137,-1080,82,119,47,31,42],[5571,-3776,2933,600,384,46,340,536,294],[5891,-4212,3388,-525,128,-90,46,21,50],[5667,-4273,3381,-338,8,-44,52,32,39],[5851,-4212,3365,1030,-41,-1,50,22,48],[-11010,-2667,-18295,-2822,433,-136,1391,994,621],[-11155,-2905,-18571,-820,148,-54,66,50,77],[-11260,-2821,-18731,-2518,128,155,27,20,33],[-11210,-2886,-18584,-1903,12,-112,35,16,31],[-11322,-2738,-18617,-3960,-130,-120,43,31,46],[-11239,-2853,-18729,-2648,16,20,37,29,28],[8601,-2851,-7315,-2341,442,284,603,373,192],[8161,-2884,-7668,-1e3,139,103,28,14,34],[8194,-2967,-7360,-2534,-171,4,34,27,20],[8396,-3038,-7580,-779,118,-103,47,20,49],[9496,-1489,-18441,-2552,166,102,962,818,568],[8978,-3108,-19112,-2451,-107,131,32,17,37],[8817,-3138,-18902,-3810,-173,61,34,27,33],[9045,-3102,-19027,-1345,-136,25,37,23,27],[9e3,-3128,-18869,-3499,-74,-169,64,27,66],[11494,-3726,-15311,98,300,60,607,712,332],[11589,-3819,-15010,-97,-42,-147,43,28,41],[-5139,-3530,-23072,-1289,310,-295,771,442,186],[11636,-2187,-20678,2221,249,280,757,530,268],[-4187,-2263,1375,12,455,197,1264,975,642],[5496,-3788,-4042,-2098,280,-264,679,738,396],[5042,-3979,-4282,-2526,106,27,37,21,34],[5053,-4051,-4345,-1005,-135,-92,45,37,32],[11542,-4806,787,1034,295,-266,851,911,529],[11782,-5176,935,1221,162,99,42,30,49],[11729,-5039,900,1105,-45,6,33,16,20],[11800,-5244,962,428,-5,-101,37,16,44],[5343,-1981,-2757,-2526,319,-267,983,699,387],[9692,-2131,-873,990,329,-29,823,668,311],[10101,-3757,-442,1257,80,151,63,50,70],[10044,-3884,-217,226,-129,-72,31,14,35],[-6847,-4256,-4763,-2875,526,238,1080,666,446],[-7030,-4098,-5137,-3274,-87,-62,46,32,48],[-8012,-2560,-3197,-1455,420,-313,1483,898,612],[-8348,-2548,-3162,-2409,178,158,41,24,40],[7962,-4502,-18200,-1015,495,168,672,397,176],[4300,-2653,-23860,-2583,476,178,742,736,417],[10167,-2162,-17645,1069,533,-178,351,306,227],[10977,-2829,-16995,-962,-1,133,35,16,20],[-6094,-2869,-26383,-2064,220,-175,434,616,317],[-6411,-3127,-26394,-771,-44,-74,38,17,35],[-6314,-3087,-26576,-3355,-111,15,39,28,49],[-11777,-1558,-7924,1422,355,-138,299,434,272],[-4748,-1349,-26539,-3028,239,-57,918,851,439],[-4757,-2584,-26998,-2912,-72,-64,36,18,40],[-5031,-2587,-26951,-2997,158,113,44,35,30],[6013,-2666,-1830,31,107,15,396,378,202],[6084,-2800,-1488,-147,0,91,62,34,38],[6208,-2772,-1418,-37,-138,81,50,36,29],[6085,-2795,-1494,-898,-190,-156,56,26,59],[4127,-2726,-23497,-1665,479,134,534,427,228],[3546,-2854,-23580,-2671,-85,11,34,24,31],[3687,-2843,-23684,-1856,-93,13,34,18,31],[3553,-2837,-23665,-378,67,-167,34,23,25],[-12153,-2860,-12741,1693,117,-200,486,335,214],[-11870,-2894,-12586,1782,13,63,33,15,26],[-11885,-3017,-12944,-35,-91,-123,44,23,28],[-2947,-2517,1461,-347,297,-168,1225,1009,515],[-2902,-4099,2107,-1952,-44,-88,40,24,36],[-9006,-3206,-21293,1992,377,122,369,685,459],[-8611,-3583,-21612,3630,187,-23,43,33,26],[-8462,-3605,-21787,3583,47,151,30,18,34],[12736,-1811,-8351,715,440,-58,618,432,203],[12146,-4601,-1484,1249,313,101,1002,732,328],[12423,-5148,-1108,2044,59,-5,33,25,29],[11946,-2386,-6774,758,395,147,865,841,620],[12371,-4091,-6256,1258,18,-12,37,25,37],[-5577,-1687,-26045,-2125,227,68,422,352,185],[10007,-3360,-16996,-731,292,-168,918,961,570],[9287,-3728,-24937,2335,321,-277,497,604,318],[-8542,-2463,-3182,2599,153,-8,962,828,484],[9790,-1580,-6027,-1949,525,-288,419,317,183],[9583,-1560,-6086,-3229,20,-161,61,40,54],[9547,-1712,-6097,-3044,111,60,40,29,35],[9559,-1583,-6047,-2596,-140,-62,34,21,24],[6223,-5408,-16973,-1998,-120,103,137,76,128],[5662,-5431,-16692,-1770,77,-25,44,18,50],[5647,-5432,-16886,-2638,-27,-115,51,21,44],[5611,-5441,-16844,-410,25,-122,84,45,102],[5406,-5419,-17023,-73,-187,-14,45,26,37],[6588,-4232,-17490,-1501,-5,175,115,75,119],[7116,-5448,-12505,-2060,-12,94,131,76,156],[8084,-5026,-12009,-1648,144,70,171,120,183],[7479,-5391,-11903,-3055,-90,-1,65,47,80],[7570,-5406,-12006,-2439,139,-42,30,16,33],[7412,-5396,-12092,-3100,-55,-61,58,40,42],[7466,-5400,-12112,-803,-89,-113,73,50,84],[7391,-5407,-11964,-808,129,-7,59,36,60],[7463,-5399,-12063,-397,28,69,52,25,66],[6619,-4217,-17773,-1527,-44,-30,254,152,199],[7495,-5433,-14628,-1594,66,-46,259,216,374],[5802,-5413,-15651,-2027,-66,66,171,95,139],[5080,-5278,-15562,-550,81,4,52,37,31],[5179,-5387,-15652,-435,140,109,37,20,30],[5178,-5367,-15927,-3085,-75,133,47,28,53],[5024,-5225,-15681,-3117,-158,70,38,15,28],[7064,-5424,-11645,-1666,127,-138,211,113,148],[6597,-5452,-15977,-1630,40,138,198,164,256],[8241,-3820,-11706,-960,37,147,268,120,351],[7598,-5409,-11817,-863,-165,8,42,25,50],[7730,-5399,-11692,-2398,26,-98,66,41,83],[6867,-5432,-12745,-1984,52,151,272,192,301],[6315,-5395,-16595,-1846,97,-75,235,178,308],[7013,-5399,-14081,-1800,115,134,157,106,175],[6419,-5383,-13913,-3450,88,143,43,20,32],[7090,-5453,-15753,-2082,-10,102,131,62,148],[6510,-5452,-15706,-1889,-33,176,170,81,146],[7429,-5435,-12650,-1642,-71,164,270,211,227],[7746,-5420,-12138,-1051,-47,-149,149,64,146],[6941,-4228,-17090,-1996,65,79,251,187,182],[6367,-5369,-17045,-158,-145,-140,30,13,37],[6223,-5375,-17105,-2639,92,2,45,26,54],[6090,-5402,-16947,78,-188,-156,54,40,61],[6005,-5423,-16865,245,-24,90,39,31,46],[6299,-5222,-17233,-1683,45,-36,77,34,80],[6195,-5123,-17365,-416,-151,71,37,14,41],[6152,-5386,-16759,-521,-24,-90,47,19,34],[6614,-4267,-17294,-1277,-48,134,262,171,372],[6613,-5420,-16202,-2151,71,49,141,65,136],[7118,-5396,-14250,-1301,-111,123,238,116,203],[6551,-5402,-14354,-2858,-102,114,40,28,34],[6460,-5408,-14152,-494,165,89,38,19,22],[6602,-5408,-14231,-2151,-177,-19,47,31,36],[6474,-5399,-14348,-2588,-128,159,31,15,37],[6317,-5381,-16701,-1899,126,-63,133,59,117],[7047,-5453,-16044,-1217,102,63,153,70,198],[6764,-5397,-13679,-1979,54,92,236,108,188],[6043,-5392,-13615,-2274,-170,-47,32,21,22],[6095,-5398,-13689,-2630,-114,31,38,28,46],[6250,-5385,-13705,-3075,-48,166,36,23,45],[6216,-5385,-13701,-3019,-22,-141,52,29,55],[6866,-5418,-13484,-1496,84,34,149,59,105],[7361,-5406,-11446,-1674,-24,-156,156,126,218],[6742,-4986,-16906,-1037,76,111,331,181,287],[6160,-5395,-16903,-709,-1,-133,40,27,29],[6183,-5395,-17010,-1875,-72,100,34,16,38],[6102,-5346,-17307,-1593,-55,-122,119,90,116],[6043,-5422,-16025,-2019,-97,-85,302,136,307],[5945,-5422,-16078,-1274,-32,-139,127,102,168],[5425,-5378,-16072,254,128,160,46,31,49],[5398,-5375,-16043,-1696,-89,-91,29,21,35],[5422,-5376,-16101,-710,101,-75,48,20,46],[5293,-5375,-16113,-1947,-47,18,31,25,33],[6438,-5424,-14987,-1841,122,-112,137,67,109],[7938,-5309,-12075,-2066,-69,-96,149,61,185],[6463,-5396,-13264,-1508,123,-75,325,176,365],[5939,-5397,-13435,-1382,174,44,56,36,40],[5883,-5419,-13120,-2914,-104,-104,82,33,53],[5884,-5409,-13082,-3127,-128,40,81,38,87],[5869,-5428,-12985,-714,-113,-29,82,59,72],[5677,-5482,-13488,-1715,-185,72,68,28,76],[5852,-5406,-13490,-2733,-73,20,89,53,89],[5803,-5437,-13502,-2051,-166,61,55,30,49],[5781,-5373,-13566,-203,65,-159,55,41,60],[5731,-5492,-13277,-327,123,-143,49,25,49],[1740,-5314,-4139,-2145,121,-33,143,55,137],[1753,-5309,-4210,-1981,103,135,33,16,24],[1751,-5307,-4164,-509,-138,-55,41,33,27],[1702,-5302,-4137,-3200,13,161,40,26,28],[7296,-4249,-16926,55,-9,96,35,21,37],[7284,-4208,-17014,-842,-74,-93,41,16,25],[7212,-4174,-16942,2346,155,56,57,22,56],[-6414,-1230,311,443,-108,-57,141,67,104],[-6321,-1250,333,1640,59,15,50,38,61],[-6454,-1190,480,-793,-189,-55,33,18,30],[-6388,-1232,326,-652,-142,-131,48,30,37],[-6281,-1260,311,-915,160,126,32,16,40],[7758,-5414,-12640,1129,-58,217,216,116,172],[8057,-5275,-12210,3027,-76,96,30,21,36],[7852,-5402,-12365,772,144,-109,33,17,30],[7845,-5398,-12603,-504,-55,114,39,29,41],[7854,-5414,-12684,1392,-158,-88,69,40,73],[-2425,-5382,-4459,-1647,-62,-166,172,56,174],[-2479,-5366,-4429,-2215,130,90,34,21,33],[-2449,-5303,-4376,-1271,-30,52,66,26,68],[-2427,-5362,-4456,160,116,133,54,40,45],[-2488,-5326,-4352,-3233,76,-143,33,26,37],[-2505,-5347,-4388,-3396,-134,-156,59,43,53],[-2504,-5425,-4688,-1033,85,-87,38,23,29],[8687,-2942,-7632,2065,-126,-49,105,34,122],[8533,-2608,-6121,37,168,143,228,123,201],[8868,-2548,-5917,656,173,-138,38,23,29],[8540,-2606,-6065,213,-183,52,83,57,67],[8541,-2653,-6023,677,98,140,93,70,108],[8553,-2591,-6117,-1149,96,-88,71,54,70],[8609,-2632,-6105,-201,-12,1,34,14,42],[8508,-2633,-6053,147,-30,-6,43,31,47],[8304,-2499,-5851,975,28,-107,49,32,55],[4212,-5439,-20695,-508,9,-224,95,44,96],[-7733,-5405,-9790,-562,-125,210,138,44,174],[-7877,-5415,-9646,-2177,143,-83,32,23,19],[-7747,-5387,-9748,-743,-84,-70,56,22,53],[-7839,-5396,-9770,1245,161,10,39,23,46],[1892,-2650,1906,-1803,126,34,222,65,231],[1762,-2571,2070,-3698,52,136,58,47,74],[1817,-2536,2054,-482,-140,-7,37,23,22],[1891,-2693,1832,-3464,-59,122,34,18,34],[1832,-2778,1856,-3371,-175,-37,40,31,32],[-4853,-1467,170,-2429,72,81,238,121,310],[-5110,-1309,288,-2282,81,130,44,25,44],[-4917,-1525,106,-4125,-138,111,95,51,62],[6840,-4041,-5091,-1785,-176,-12,111,60,62],[6821,-4038,-5084,-1001,51,-160,36,17,45],[7439,-4342,-18858,-2942,-133,196,194,89,122],[7332,-4338,-18889,-1828,-145,-3,38,23,29],[7356,-4335,-18893,-1390,-119,-83,52,39,31],[7428,-4327,-18860,-1225,-28,151,28,14,33],[4331,-5018,-20809,1364,98,-228,202,100,98],[4423,-4877,-20831,245,155,122,35,27,43],[4358,-5006,-20835,1780,-67,160,73,53,82],[4492,-4835,-21025,2418,176,-40,45,29,50],[4335,-5007,-20808,325,51,-83,60,41,52],[4496,-4823,-20949,290,131,-77,42,17,25],[4407,-4941,-20957,882,-176,46,67,32,41],[4531,-4749,-20882,-105,139,11,43,25,45],[-6112,-4731,-20385,-399,-142,11,107,33,75],[9342,-1884,-6087,-2306,-136,78,197,108,248],[9418,-1867,-6204,-2269,145,-169,47,29,59],[9389,-1905,-6256,-3184,-69,-165,44,29,48],[9259,-2122,-6090,-1807,-65,23,61,32,52],[9321,-2040,-6158,-3243,168,3,54,44,40],[9267,-2058,-6049,-1932,9,-98,50,35,42],[4200,-5193,-5913,2980,79,163,112,54,123],[9268,-2493,-7110,-480,48,-120,114,64,110],[2498,-4356,-21114,-332,71,88,245,73,267],[2213,-4395,-21180,-2224,-91,-38,34,25,24],[1978,-4527,-21118,404,-106,-53,35,19,35],[-2562,-2803,1674,-1489,-72,52,133,56,82],[-2612,-2709,1642,-137,-152,-147,41,21,52],[-2572,-2848,1683,-85,-67,-113,61,29,57],[-2587,-2597,1619,220,-55,99,45,31,51],[-2618,-2758,1652,-205,174,-51,41,19,27],[-5661,-1351,930,1960,22,-81,121,55,120],[-5595,-1384,963,639,-163,37,38,19,24],[5654,-5279,-6519,298,-33,-192,232,112,306],[5720,-5307,-6528,-886,-25,87,36,21,31],[5708,-5263,-6476,-241,156,51,45,26,40],[5473,-5297,-6373,476,103,163,56,33,57],[5557,-5276,-6347,-130,-174,-43,80,51,90],[5836,-5260,-6508,-1193,-40,-81,43,29,46],[5675,-5261,-6478,-1368,160,116,35,16,31],[8202,-2271,-3813,1295,169,-237,220,118,202],[6878,-4053,-6358,-1002,-169,-92,248,145,276],[6904,-4035,-6133,-2377,137,69,43,19,29],[6902,-4048,-6132,788,-170,148,47,32,33],[6488,-4119,-6397,715,-130,-38,34,14,30],[6717,-4072,-6461,-1618,-185,-127,33,13,41],[7702,-3499,-18913,2627,3,-72,136,72,154],[7863,-3217,-18846,2153,53,100,37,29,24],[7708,-3258,-19039,3401,94,-168,42,29,45],[6215,-4043,-6836,258,12,-229,213,93,227],[6038,-4288,-6694,674,-42,125,49,22,61],[6332,-4100,-6609,-437,-181,94,38,26,42],[6270,-4066,-6725,-6,-26,-97,39,28,43],[6132,-4124,-6525,33,-95,94,34,26,36],[6151,-4026,-6669,1529,-138,-137,52,39,60],[-8009,-3687,-4998,-2532,-67,-107,259,123,163],[-7990,-3789,-5027,-1507,-188,128,38,23,26],[-1340,-5558,-5654,-2097,-160,234,125,40,79],[-1449,-5589,-5698,-1216,98,-21,32,16,36],[-1418,-5611,-5724,-778,67,44,29,16,36],[5656,-4018,-20360,-2432,-79,38,108,64,118],[1628,-3854,-951,-786,134,57,100,30,99],[1610,-3844,-908,-867,-70,-8,31,20,35],[4112,-1209,2030,-2999,-53,198,140,42,179],[4044,-1235,1969,-2320,-117,150,51,21,50],[4049,-1214,1867,-4059,94,120,30,21,33],[6191,-2995,-840,126,81,112,301,117,207],[5869,-2866,-563,109,-23,6,49,26,53],[6218,-2905,-798,1083,-24,119,51,35,30],[6593,-2727,-658,-456,60,65,45,21,28],[6447,-2739,-638,-1769,89,87,43,25,34],[5921,-2945,-652,353,141,-19,59,29,38],[6354,-2723,-636,822,0,136,67,27,81],[-7926,-2180,-2493,-423,-163,95,114,57,126],[-3827,-4116,-2446,885,-43,120,257,153,314],[-3846,-4094,-2412,510,29,-159,103,71,123],[-3650,-3896,-2332,2310,32,92,85,39,62],[-3826,-4116,-2426,470,-171,53,63,31,54],[6776,-4267,-18875,-1909,123,-19,33,26,33],[6907,-4320,-19109,-3332,76,96,69,42,70],[6912,-4274,-18885,-579,-96,-24,35,26,38],[-5531,-5513,-7976,-79,-141,6,104,43,109],[8972,-2969,-20053,409,19,192,110,38,66],[9043,-2818,-20073,-335,82,-38,33,18,27],[2177,-5608,-18145,1193,-66,-99,115,50,137],[4336,-2151,343,723,115,189,249,136,159],[4383,-1998,421,-464,163,-128,35,24,44],[4391,-2070,362,1233,-119,-164,44,36,37],[-1977,-3611,-1637,-366,111,-60,183,107,145],[-1987,-3486,-1431,1240,166,160,51,29,61],[-1970,-3618,-1619,-689,-60,-118,58,45,50],[5905,-4176,-5420,-372,-66,176,214,100,108],[5887,-4239,-5254,737,58,-8,38,23,45],[5882,-4158,-5391,-454,-75,-44,50,37,50],[5912,-4224,-5361,315,156,-137,45,21,34],[8440,-3616,1251,-1278,101,87,190,103,130],[8387,-3654,1298,-201,93,-152,38,29,25],[8296,-3896,1464,-2972,-41,139,34,26,27],[5459,-5310,-6471,-835,177,46,161,50,153],[5408,-5308,-6484,-1409,172,58,33,21,23],[5505,-5292,-6172,-366,147,126,32,22,30],[5439,-5304,-6485,789,-63,35,32,23,39],[5440,-5306,-6362,-2186,-121,0,33,20,21],[8667,-3961,-12105,502,-138,157,105,47,92],[8674,-3950,-12076,-1338,-170,86,36,17,30],[7027,-5311,-16473,2346,3,-150,297,125,216],[7008,-5164,-16697,2839,5,163,63,44,38],[7027,-5313,-16475,706,5,-102,93,64,109],[6893,-5234,-16716,811,116,17,34,25,40],[7420,-5422,-16325,1899,-11,-130,33,21,35],[7290,-5236,-16520,1436,-33,87,67,49,78],[7131,-5048,-16663,617,-11,122,34,22,30],[7044,-5328,-16581,2171,-32,-87,94,62,59],[4777,-3920,-3958,1878,-49,-180,175,66,219],[5019,-3982,-4170,309,-99,79,35,28,41],[4825,-3992,-4108,595,162,-80,53,28,45],[4837,-3935,-4023,2061,-150,-128,67,49,43],[4802,-3934,-4035,500,-71,-46,35,26,32],[7316,-3604,-5628,-3003,23,-224,128,69,167],[7280,-3847,-5705,-4388,111,103,32,13,29],[4744,-4017,-3780,1207,89,-87,185,94,162],[4752,-4052,-3555,920,-135,-73,39,16,35],[4751,-4057,-3695,2367,-157,72,49,31,34],[8628,-3033,-7809,-1509,109,185,133,61,57],[5425,-5721,-14136,836,175,-234,268,131,332],[5493,-5497,-14161,324,107,-140,44,21,31],[5460,-5623,-14076,1398,-62,-33,95,38,59],[5647,-5476,-14009,1958,98,114,29,22,33],[7724,-5380,-13597,3124,11,-211,257,112,126],[7550,-5385,-13844,2684,90,-133,50,33,45],[7402,-5385,-13639,2498,31,23,46,29,56],[7767,-5375,-13631,2776,-168,22,76,55,92],[7368,-5387,-13861,2200,90,62,38,20,38],[7693,-5390,-13669,1462,134,63,80,60,61],[-7755,-5437,-10262,-2058,115,-23,165,84,220],[-7924,-5421,-10279,-1306,-105,-167,48,23,58],[-7944,-5416,-10176,-2991,160,139,48,38,42],[7560,-2631,-4945,-1473,102,-31,90,46,65],[7540,-2632,-4942,-2905,3,74,33,23,22],[7538,-2623,-4872,-944,109,-140,29,21,33],[-7634,-5339,-9487,132,126,72,322,117,358],[-7057,-5372,-9436,1948,-85,-4,37,22,28],[-7677,-5302,-9457,350,-185,57,108,62,132],[-7440,-5382,-9392,1071,67,-46,81,64,101],[-7469,-5350,-9333,-1471,118,9,37,25,24],[-7312,-5393,-9432,13,-105,-164,37,21,30],[-7572,-5306,-9007,-647,47,-125,37,29,45],[-7301,-5389,-9350,844,-47,-15,40,26,27],[7134,-4422,-19130,-3025,-154,88,264,111,140],[7216,-4338,-19347,-3754,-59,126,49,32,35],[7121,-4451,-19309,-2896,-52,-151,81,44,47],[7114,-4433,-19157,-1660,84,-116,104,60,87],[6989,-4394,-19497,-3088,147,93,54,29,47],[7208,-4358,-19345,-1419,-115,-74,39,19,39],[6685,-4245,-19165,-2321,-79,107,32,15,25],[7331,-4230,-19182,-2280,-102,-98,57,37,48],[9159,-4072,1831,46,152,-241,194,83,186],[9258,-4156,2112,396,-99,-25,43,23,29],[9326,-4074,1925,228,91,112,37,20,43],[-1798,-3487,-243,2199,-144,-248,136,62,137],[-6211,-1290,88,-3098,151,-9,103,32,104],[1685,-4021,-1360,-2914,-12,-143,228,72,296],[1731,-4182,-1590,-2914,28,108,67,51,57],[2013,-4098,-1575,-2975,171,-60,53,25,60],[1680,-4016,-1361,-2180,51,21,81,57,99],[1664,-4020,-1384,-3708,117,59,92,39,113],[1236,-4036,-1424,-4221,147,137,38,28,38],[1769,-4068,-1433,-3819,102,27,52,34,49],[1625,-4181,-1602,-2282,186,-93,56,26,57],[1703,-4006,-1404,-4368,174,-111,48,36,31],[1854,-4147,-1673,-2174,-48,25,49,20,60],[1436,-4011,-1361,-4647,54,-135,69,28,48],[-7166,-5146,-6469,-1879,-22,224,205,93,212],[8730,-3030,-19791,-2939,-79,28,177,73,214],[-2538,-2615,-1397,1635,148,23,117,55,71],[-2440,-2581,-1289,3203,-141,17,33,13,23],[-2475,-2552,-1319,2235,90,-101,30,18,33],[-2479,-2554,-1354,1889,-2,-160,31,19,38],[-4700,-2125,11887,-170,-102,75,291,344,147],[-4700,-2588,12110,0,387,47,261,50,156],[-4662,-2581,12177,-1238,-175,138,30,18,35],[-4186,-2218,11840,116,19,132,347,356,120],[-4186,-2588,12260,0,406,-2,192,93,137],[-3944,-2565,12090,-963,166,-160,39,16,30],[-4199,-2576,12115,1879,-185,39,41,22,51],[-4083,-2582,12247,1447,63,32,32,18,31],[-4400,-2585,12275,1465,-174,-88,28,13,32],[-3574,-2054,11865,-119,-147,47,459,377,133],[-3574,-2588,12272,0,213,-59,262,61,133],[-3446,-2576,12159,1509,-4,-89,36,25,27],[-3603,-2579,12244,-138,142,-75,32,25,26],[-3363,-2578,12165,-1440,4,162,32,20,25],[-2763,-2088,11876,-78,115,-118,257,315,127],[-2763,-2588,12132,0,90,78,285,54,134],[-2938,-2575,12170,1884,159,-89,29,12,36],[-2909,-2575,12178,1613,-100,-89,38,23,35],[-2310,-2114,11864,66,103,127,433,400,117],[-2310,-2588,12195,0,318,-83,233,52,174],[-2401,-2579,12212,-1345,29,-28,33,13,20],[-2070,-2573,12102,-1469,-189,80,37,16,27],[-2101,-2569,12136,1197,-90,-46,38,16,22],[-1547,-2123,11837,91,-221,-35,278,298,127],[-1547,-2588,12142,0,259,-31,266,67,129],[-1701,-2578,12128,-134,-66,-32,38,22,47],[-1800,-2584,12246,-131,-28,49,32,12,30],[-1285,-2229,11803,354,117,263,328,388,103],[-1200,-2588,12084,296,393,81,216,83,177],[-1095,-2578,12146,-1890,159,91,32,21,19],[-998,-2050,11720,859,-165,35,341,308,138],[-851,-2588,11900,681,86,79,230,45,164],[-742,-2574,11823,-1198,93,-19,39,24,43],[-902,-2578,11910,60,-79,147,43,28,28],[-802,-2143,11472,1096,-78,127,392,295,144],[-604,-2588,11577,1082,404,-79,326,107,157],[-615,-2567,11576,1391,0,34,35,21,42],[-701,-2581,11800,-1334,-178,156,38,30,32],[-705,-2057,11122,1364,44,-248,288,320,107],[-385,-2590,11131,1543,86,-80,293,77,174],[-434,-2579,11055,-148,35,-50,39,20,34],[-386,-2586,11211,-957,-93,27,36,19,35],[-708,-2227,10634,1403,189,-264,398,273,133],[-341,-2735,10634,1571,413,-19,306,102,158],[-418,-2721,10422,977,105,80,33,16,31],[-487,-2713,10543,241,52,-16,41,21,51],[-369,-2730,10568,-1494,-168,-24,29,15,37],[-431,-2718,10751,311,19,-112,35,21,40],[-751,-2060,9932,1623,-134,-197,260,361,138],[-480,-2952,9932,1571,383,45,266,51,125],[-454,-2933,10076,23,180,-85,30,21,33],[-437,-2936,10174,-1396,170,-62,38,23,23],[-785,-2092,9473,1561,-34,-82,240,351,124],[-339,-2953,9473,1571,217,8,226,93,139],[-388,-2942,9292,-759,176,-3,34,17,39],[-888,-2153,9050,1647,199,110,394,395,139],[-403,-2953,9050,1571,394,-34,265,92,126],[-451,-2939,9219,1327,-12,-38,36,18,22],[-501,-2941,8885,-1187,-53,58,35,23,44],[-438,-2948,9010,1821,-115,159,39,25,33],[-435,-2935,9080,1083,-123,-5,29,23,33],[-2548,-2060,4800,1571,187,-188,671,1098,194],[-2704,-2596,5500,1571,-67,100,778,978,247],[-2714,-2499,6200,1571,-228,-264,849,867,279],[-2253,-2052,6900,1571,-238,116,475,1115,354],[-1875,-2622,7600,1571,154,7,922,847,327],[-1762,-2689,8300,1571,148,-111,818,740,315],[-4700,-2175,13320,-3122,4,111,389,303,119],[-4700,-2588,12995,-3142,174,-58,330,67,163],[-4798,-2571,13048,-1500,93,70,32,19,26],[-4851,-2581,13037,590,-183,146,30,20,35],[-4527,-2583,12913,322,185,139,29,13,36],[-4015,-2232,13310,-3271,171,-117,360,338,148],[-4015,-2588,12973,-3142,95,48,270,95,157],[-4198,-2574,13062,-1673,-61,-71,41,22,50],[-3883,-2570,13064,-1887,34,12,37,14,39],[-4054,-2574,13038,800,-78,114,28,12,33],[-3380,-2107,13334,-3062,-78,-98,314,400,111],[-3380,-2588,12982,-3142,131,86,251,57,141],[-3405,-2585,12954,344,166,-104,29,22,37],[-3486,-2588,12915,176,126,-19,31,18,38],[-3629,-2575,13102,1017,33,78,44,21,25],[-2826,-2048,13338,-2978,119,242,304,331,116],[-2826,-2588,12984,-3142,205,25,295,74,189],[-3056,-2577,13041,-1147,148,-94,35,14,35],[-3058,-2569,13074,-1144,-138,-94,33,25,28],[-2785,-2571,13048,-1002,-81,-28,32,25,20],[-2290,-2065,13314,-3134,-22,-20,253,289,130],[-2290,-2588,13096,-3142,191,74,230,83,194],[-2121,-2568,13068,787,-52,-158,35,14,33],[-2508,-2571,13034,1201,-36,-109,35,14,36],[-2456,-2565,13079,-1224,-164,-43,42,26,47],[-1844,-2290,13303,-3018,-21,263,372,385,106],[-1844,-2588,13050,-3142,413,-56,309,103,156],[-1740,-2569,13108,-1317,147,161,40,30,26],[-1681,-2582,12965,1057,-87,134,31,24,38],[-1040,-2038,13287,-2957,142,-68,473,341,108],[-1101,-2588,12997,-2934,380,59,268,105,195],[-881,-2571,12975,1161,-66,-111,38,31,42],[-1025,-2567,13022,-1510,-70,110,38,21,42],[52,-2166,12720,-2378,-108,-151,398,348,103],[-195,-2588,12463,-2378,338,28,198,83,132],[-36,-2577,12282,58,142,5,33,13,32],[592,-2156,11837,-1772,-156,51,322,387,117],[351,-2588,11752,-1909,234,-28,279,102,138],[221,-2579,11732,1198,96,146,29,16,33],[409,-2569,11676,-442,52,167,36,17,38],[744,-2076,11040,-1691,62,154,247,320,115],[430,-2603,11040,-1571,320,62,299,98,164],[407,-2591,10836,694,-122,161,33,17,25],[441,-2591,11055,-268,188,-129,29,12,33],[729,-2226,10603,-1660,86,-133,284,300,122],[478,-2748,10603,-1571,239,-14,329,89,174],[455,-2736,10541,-868,-7,132,40,18,44],[500,-2733,10608,1157,110,-157,37,15,40],[358,-2739,10802,-1147,-66,-3,32,16,25],[752,-2203,10103,-1441,-241,-188,372,369,106],[387,-2929,10103,-1571,98,-60,282,45,155],[485,-2914,9890,-1669,72,8,34,22,38],[761,-2154,9447,-1544,-15,-94,398,282,114],[450,-2953,9447,-1571,270,-12,232,60,146],[444,-2944,9237,-486,-29,-50,33,16,26],[4445,-2691,4800,-1571,67,-265,545,876,322],[4498,-2599,5500,-1571,-146,-229,972,722,371],[4080,-1911,6200,-1571,-79,-35,960,819,367],[3448,-2464,6900,-1571,-82,-72,620,1154,357],[2808,-2166,7600,-1571,-273,18,877,801,375],[1958,-1996,8300,-1571,-160,-183,670,931,385],[7294,-5220,-11002,1933,51,-159,395,381,378],[6965,-5359,-11002,2179,60,-126,352,250,246],[6757,-5388,-11337,-442,-180,109,38,22,22],[6884,-5396,-11027,-124,170,138,49,23,52],[6835,-5401,-11132,-2625,-112,-149,46,25,57],[6681,-5408,-11023,-929,61,80,44,28,34],[6693,-5409,-10915,-28,-18,-12,47,31,59],[7602,-5242,-11490,1649,57,-159,618,456,449],[6984,-5288,-11748,1850,-109,-159,441,322,359],[6672,-5361,-11748,1630,60,102,392,211,233],[6539,-5385,-11825,-1073,83,-99,81,51,83],[6350,-5367,-12055,-392,-93,138,32,21,37],[6639,-5390,-11745,-5,60,110,34,21,32],[6484,-5385,-11854,-1258,40,145,74,39,72],[6662,-5390,-11740,444,7,-164,29,24,36],[6564,-5390,-11901,-1540,-173,-81,60,31,48],[6560,-5392,-11852,-618,121,15,73,56,51],[6528,-5381,-11510,-1232,-93,57,38,24,36],[6500,-5388,-11613,265,-44,0,32,24,31],[7562,-5304,-12408,1689,-124,-159,429,263,339],[6951,-5318,-12667,1850,144,-159,614,278,487],[6557,-5367,-12667,1708,60,-38,446,157,294],[6397,-5371,-12857,415,-79,-75,43,34,42],[6262,-5377,-12373,-237,33,76,32,20,21],[6424,-5386,-12548,-514,-97,-87,34,22,34],[6211,-5371,-13e3,-1298,-42,-97,30,18,35],[6564,-5391,-12462,-773,115,-114,50,22,46],[6329,-5372,-12518,-2637,98,-107,44,18,36],[6468,-5390,-12646,-2203,-4,146,47,34,45],[6448,-5393,-12420,334,-98,-151,53,39,53],[6441,-5377,-12603,-1994,-33,-157,32,22,30],[6552,-5397,-12606,-2864,69,99,71,55,76],[7039,-5345,-13308,1918,-169,-159,315,164,406],[6721,-5330,-13713,1992,-7,-159,277,119,367],[6401,-5359,-13713,1353,60,147,247,78,238],[6299,-5380,-13708,-2218,-117,76,34,22,26],[6323,-5389,-13762,-751,-98,-98,45,28,55],[6345,-5368,-13535,-985,-110,-8,52,27,31],[6363,-5373,-13601,-248,185,-95,47,21,45],[6386,-5367,-13727,-1181,164,-14,81,41,91],[6337,-5379,-13892,-2478,46,-141,61,47,59],[6311,-5384,-13798,-2822,2,111,64,47,38],[6228,-5379,-13644,89,23,-139,46,20,31],[6180,-5399,-13953,-844,-88,-29,40,16,46],[6453,-5363,-15284,1757,136,159,251,118,289],[6484,-5369,-15817,1719,22,159,474,178,391],[5973,-5336,-16133,1986,-36,159,448,188,339],[5677,-5366,-16133,2063,60,-123,399,123,221],[5669,-5395,-16029,-2936,58,139,80,59,60],[5539,-5389,-16030,-1114,-189,-83,73,47,82],[5626,-5372,-16034,299,153,125,69,43,45],[5643,-5402,-16228,-2440,-148,-13,78,49,46],[5658,-5388,-16143,-2974,52,-94,44,22,28],[5541,-5379,-16115,-1221,-31,-12,36,21,24],[5652,-5386,-16124,-1874,92,156,67,40,53],[5483,-5392,-16221,106,-126,85,47,24,32],[5590,-5378,-15732,-1871,-136,-107,33,23,31],[5528,-5377,-16156,-1869,123,82,46,22,30],[5446,-5391,-16261,-1672,-108,-97,53,22,58],[5639,-5365,-15838,435,-84,163,33,22,30],[5515,-5387,-15714,-2367,10,63,33,14,31],[5602,-5377,-16129,-39,-79,-169,57,41,35],[5314,-5394,-16231,77,-122,-33,32,24,36],[6402,-5266,-16683,2026,103,159,711,248,454],[5847,-5340,-17049,1936,-95,159,384,240,425],[5477,-5399,-17049,700,60,-46,342,157,276],[5440,-5423,-17021,-2018,-32,117,40,20,38],[5312,-5411,-17001,-1478,-165,-141,75,59,53],[5364,-5419,-17166,417,-2,85,65,36,74],[5446,-5419,-16976,87,121,-1,42,33,50],[5149,-5422,-16893,510,10,1,40,19,33],[5456,-5423,-16739,200,22,-135,47,31,53],[5382,-5420,-17067,-681,-175,-82,62,32,44],[5251,-5421,-16804,-3071,-53,-89,48,37,48],[5137,-5426,-16772,-2319,-157,161,37,25,29],[5091,-5427,-16935,-2337,129,-130,47,37,51],[5475,-5419,-17024,4,-20,-25,47,28,50],[5338,-5423,-16809,535,-44,-25,63,47,50],[5872,-5269,-17530,1935,-34,159,433,314,371],[5472,-5296,-17996,1899,-119,159,600,357,365],[5176,-5375,-17996,864,60,150,436,202,221],[5116,-5407,-17845,-2266,74,-67,32,16,37],[5104,-5416,-17800,283,67,-133,32,13,30],[5161,-5397,-17981,-2635,30,58,54,40,40],[5126,-5419,-17802,-935,-20,-123,43,34,39],[5103,-5396,-18107,516,-135,51,36,21,23],[5165,-5416,-17933,387,-125,77,36,25,37]]};let hc=(e,t)=>Math.floor(e/8)*256+Math.floor(t/8),gc=new Map;for(let e of mc.rocks){let[t,n,r,i,a,o,s,c,l]=e.map(e=>e*.01),u={x:t,y:n,z:r,a:s,b:c,c:l,axes:new L().makeRotationFromEuler(new et(a*.1,i*.1,o*.1,`YXZ`)).elements},d=Math.hypot(s,c,l)+2;for(let e=Math.floor((t-d)/8);e<=Math.floor((t+d)/8);e++)for(let t=Math.floor((r-d)/8);t<=Math.floor((r+d)/8);t++){let n=e*256+t;gc.has(n)||gc.set(n,[]),gc.get(n).push(u)}}function _c(e,t,n,r=0){let i=gc.get(hc(e,n));if(!i)return!1;for(let a of i){let i=e-a.x,o=t-a.y,s=n-a.z,c=a.axes;if(!(Math.abs(i*c[0]+o*c[1]+s*c[2])>a.a+r)&&!(Math.abs(i*c[4]+o*c[5]+s*c[6])>a.b+r)&&Math.abs(i*c[8]+o*c[9]+s*c[10])<=a.c+r)return!0}return!1}let[vc,yc]=ss;function bc(e,t){return t>-3&&t<30&&e>-24&&e<28||t>=30&&Math.abs(e)<18||t>-94&&t<=-3&&Math.abs(e)<7.75}function xc(e,t,n=0){return e<68||e>80||t<-94||t>-78?!1:((e-74)/(3.65+n))**2+((t+88)/(3.6+n))**2<1||((e-73)/(1.53+n))**2+((t+82)/(1.98+n))**2<1}function Sc(e,t,n,r){if(_c(e,t,n,.32))return!1;for(let i=1;i<=5;i++){let a=i/5,o=.2*r*a**1.55;if(_c(e+vc*o,t+r*a,n+yc*o,.32+.46*a))return!1}return!0}function Cc(e,t,n,r,i){if(n.height<-55||n.height>-8||bc(e,t)||zs(e,t,2)||Math.abs(e)<21||t>-65&&Math.abs(e)<26)return!1;let a=as(e,t);if(a.rn<.467||a.rn>.854||a.gate>.35||a.mesa>.1||a.masonry||a.bed>.1||a.riftRock||a.way||a.wall||a.riser>.22)return!1;let o=Y(-56,-26,n.height);return J(e*.061+73,t*.061-19,116)>-.15&&i()<.15+.85*o&&Sc(e,n.height,t,14)}function wc(e,t){let n=0;for(let r of e){let i=r.matrix.elements,a=i[14];i[12]>-9.4&&i[12]<-7.75&&a>-33&&a<-29&&(i[12]-=2.9,i[13]=ws(i[12],a)-.1);let o=i[12],s=i[13];if(bc(o,a)||xc(o,a,1.36)||zs(o,a,1)||s>-5)continue;let c=as(o,a);if(c.rn<.415||c.niche||c.masonry)continue;let l=co(Math.round(o*30),Math.round(a*30),t+2801);if(c.rn>.88&&l>.31+.12*c.gate)continue;let u=Math.hypot(i[4],i[5],i[6])*14,d=Y(-55,-27,s),f=Y(.4,6,ws(o-vc*4,a-yc*4)-s),p=.77+.17*d+.1*f,m=o>57&&o<74?Y(2.45,4.3,Math.abs(a+75+.42*(o-56))):1,h=2.9+l*1.25+m*27,g=Math.min(u*p,(-s-1.85-l*1.15)/1.085,h);if(g<2.15||!Sc(o,s,a,g))continue;let _=g/u;for(let e=0;e<3;e++)i[e]*=Math.sqrt(_),i[e+4]*=_,i[e+8]*=Math.sqrt(_);r.color.multiplyScalar(.87+.14*d+.09*f),e[n++]=r}e.length=n}function Tc(e){let t=0;for(let n of e){let r=n.matrix.elements,i=r[12],a=r[13],o=r[14];if(_c(i,a+.11,o,.03)||xc(i,o))continue;let s=Y(-82,-49,a),c=J((i*vc+o*yc)*.19,(o*vc-i*yc)*.41,673),l=J(i*.36,o*.36,998),u=(.42+.54*s)*(1+.16*c);for(let e=4;e<7;e++)r[e]*=u;n.color.r*=1+.18*l,n.color.g*=.94+.055*c,n.color.b*=1.1-.16*l,e[t++]=n}e.length=t}function Ec(e){let t=e.matrix.elements,n=t[12],r=t[13],i=t[14];return zs(n,i)||xc(n,i,.22)||_c(n,r,i,.08)||r>-3.6||i>-94&&i<41&&Math.abs(n)<9.5?!1:!_c(n,r+.57*t[5],i,.12)}let Dc=[[-10,-10.3],[0,-14],[8,-21],[11,-27],[2,-30],[-5,-26],[-8,-21]];Dc.map(([e,t],n)=>{let[r,i]=Dc[(n+1)%Dc.length],a=Math.hypot(r-e,i-t);return{x:e,y:t,nx:(t-i)/a,ny:(r-e)/a}});function Oc(e,t){return 50.77+.14*e-.083*(t+21.5)}140/37+3.25,Math.PI*2;let kc={opening:{ahead:W?_i.start[2]-Oc(_i.start[0],_i.start[1])+1.52:18,drop:W?0:4.5,radius:W?6.15:10.5,magnet:{range:30,strength:1.6,maxSide:4.5},remindDistance:W?55:32,remindInterval:12,flight:[3.4,5.2],burstSeconds:.7,follow:{shard:1,from:.55,to:3.2,blend:.45}},shards:{count:4,sites:{basin:[{id:`shard-gate`,zone:`南门`,x:6,z:6,risk:`safe`,mirrorId:`mirror-kuihua`,masks:[5,7]},{id:`shard-grove`,zone:`西侧九枝神树`,x:-68,z:-163,risk:`open`,mirrorId:`mirror-xingyun`,masks:[9,8,10]},{id:`shard-plaza`,zone:`祭坛北侧深坑`,x:16,z:-148,risk:`deep`,mirrorId:`mirror-haishou`,masks:[0,11,1]},{id:`shard-wreck`,zone:`东侧沉船舱底`,ref:`wreck-hold-relic`,cabin:{part:`stern`,local:[-14,6.5,0]},x:75.68,y:-42.33,z:-111.19,risk:`deep`,mirrorId:`mirror-guiju`,masks:[3,2,4]}],legacy:null},pickupRadius:4.6,reachDepth:8,promptRadius:16,chantInterval:[3.6,5.2],chantRange:45,siteHover:3.5,hover:1.6,siteRadius:3.2,collectSeconds:.75,fallbackSites:[{id:`relic-safe`,position:{x:6,y:-54.8,z:6},radius:2.1,risk:`safe`},{id:`relic-open-a`,position:{x:24,y:-52.9,z:-70},radius:2.2,risk:`open`},{id:`relic-open-b`,position:{x:-25,y:-53.1,z:-164},radius:2,risk:`open`},{id:`relic-deep`,position:{x:-4.7,y:-57.8,z:-237.3},radius:2.3,risk:`deep`}],progress:{relics:0,shoal:1,feet:2,surface:3,giant:4}},openingChapter:{override:!0,id:`sunbird`,index:`01`,title:`太阳神鸟`,subtitle:W?`穿过青铜面具的眼眶`:`从金圈中央穿过`},shardsChapter:{override:!0,id:`shards`,index:`01`,title:`找回金圈碎片`},finaleChapter:{override:!0,id:`finale`,index:`终`,title:`太阳神鸟`,subtitle:`四片归位，金圈重新绕日`},emblem:{targetId:`catalog-third-sunbird-emblem-msq0kd5j-1`,fallback:W?{x:si.x,y:si.sunY,z:si.z}:{x:0,y:-71,z:-94},radius:8,arriveRadius:34,assembleSeconds:3.2,awaken:[`bronze-bird-sentinel`,`sacred-tree-left`,`bronze-wheel-relic`,`sacred-tree-right`]},sonar:{key:`KeyQ`,seconds:7.033783783783784,radius:60,repelSeconds:[6,8]},stamina:{drainPerSecond:1/5.5,regenPerSecond:1/7,regenDelay:1.2,recoverAt:.35,exhaustedSlow:.85},noise:{sprint:.35,pickup:1,collision:.75,collisionDrop:5.5,sonar:.9},cover:{seabed:3.5,volumeMargin:1},hunt:{perception:{noticeRange:58,sprintNoise:1.32,noiseRange:76,hungerRange:38},reach:72,openSeconds:9,openFloorClearance:3,firstAfter:55,evaluateEvery:1.5,coverBreakSeconds:3.5,maxSeconds:35,surfaceBreaks:!0,plantCoverMaxSpeed:7,wallCoverMaxSpeed:4,alertOnPickup:W?null:{minTier:1,skipRisks:[`safe`],approach:30},pickupCooldownCap:W?1/0:6,ambushFallbackTier:1},tiers:[{predator:{hungerSeconds:200,stalk:[10,14],charges:1,cooldown:75},encircle:!1,count:0,cooldown:0,label:`游弋`},{predator:{hungerSeconds:150,stalk:[10,14],charges:1,cooldown:70},encircle:!0,count:2,cooldown:75,label:`警觉`},{predator:{hungerSeconds:120,stalk:[8,12],charges:1,cooldown:60},encircle:!0,count:2,cooldown:80,label:`饥饿`},{predator:{hungerSeconds:95,stalk:[7,10],charges:2,cooldown:55},encircle:!0,count:2,cooldown:75,label:`狩猎`},{predator:{hungerSeconds:75,stalk:[6,9],charges:2,cooldown:45},encircle:!0,count:3,cooldown:40,label:`终局`}],finale:{checkpoint:`surface`,breachDepth:.4},danger:{vignette:.75,heartbeatRate:[.9,2.1],shake:.0035},fogSwap:{enabled:!0,swapBeyond:130,distances:[100,94,106,90,110],angles:[0,.35,-.35,.7,-.7,1.05,-1.05,1.4,-1.4,1.75,-1.75],lifts:[8,13,3,18],frustumScale:1.2,frustumMargin:4,fogMul:W?1:.82,maxDetour:1.6,navChecks:4,budgetMs:2,pathCheckBeyond:60,pathCheckEvery:1,pathFar:200,maxTransmittance:.004,minInterval:8,checkEvery:.2,sendHome:!0,homeBeyond:120,homeMinDistance:150},heat:{hiddenRise:1/6,openFall:1/12,idleFall:1/3,flareAt:1,calmAt:.55,noise:.45,chantEvery:2.2,corridor:{minOpen:.1,radius:[28,13]}},urgentHints:[`bitten`,`bittenLost`,`swallowed`,`swallowedLost`],hints:{ring:W?`按住 W 向前游，穿过青铜面具的眼眶。`:`前方是太阳神鸟金圈。游过去，从圈中穿过。`,returnRing:W?`循着金光，游回面具，穿过发光的眼眶。`:`循着屏幕边缘的金光，游回太阳神鸟，从中央圆孔穿过。`,shattered:W?`四片金箔，四位神兽。想离开这里，先去石阶上寻找金面。`:`金圈碎了！跟着屏幕边缘的金光，找回四块碎片。`,relicNear:`附近有金箔的回声。再靠近一些。`,"shard-gate":`石阶上方有张金面。靠近它，听听看。`,"shard-grove":`神树上的鸟安静了。听听枝叶间的声音。`,"shard-plaza":`神坛透出一线金光。靠近聆听。`,"shard-wreck":`化身水母，在船尾按 Q 发出回响。`,collected:`收下一块神鸟碎片。`,shardLines:[`旦。托日的鸟认出了你，它在水下叫日羽鳐。`,`夜。蚀月水母托起一轮水里的月。`,`昏。玄甲神龟把最后一道霞光藏进了壳里。`,`昼。扶桑海马还记得怎样冲去镜上的泥。`],sprint:`冲刺（E）会消耗体力，也会被巨鱼听见。`,exhausted:`体力耗尽——缓一缓再冲刺。`,hunt:W?`巨鱼认得人形！变成任意神兽，就能躲开它。`:`巨鱼在你周围绕圈！躲进植物丛，或游到文物背后。`,sonar:`水母的回响驱散了巨鱼，趁现在游开。`,flare:W?`碎片的金光越来越亮。离开掩体，或用水母的回响平息金光。`:`碎片的金光越来越亮，离开掩体让金光平息。`,swallowed:`你被吞没了……在最近的检查点醒来。`,swallowedLost:`你被吞没了……一块神鸟碎片从圆环上脱落，落回了它原来的地方。`,bitten:`被巨鱼咬住甩开了！它会游开一阵——趁现在贴着遗迹走。`,bittenLost:`被巨鱼咬住甩开了！一块神鸟碎片从它嘴边掉落——就在附近海床上，捡回来。`,complete:W?`四灵护身 · 变身已不限时。去中央祭坛，让太阳神鸟重聚。`:`四块碎片齐了！回到巨像脚下的太阳神鸟徽记，让金圈重新拼合。`,assembling:`四片金箔飞回太阳神鸟徽记……`,assembled:W?`四面铜镜蒙着尘……用海马的水流把它们冲净，光就能照回金环。`:`太阳神鸟重新拼合，巨像苏醒。向上——浮出水面。`,finaleDone:W?`「……收到。你刚才去哪儿了？——等等，你那边，天亮了。」`:`你浮出了海面。巨人在风暴中站起。`},touchHints:{ring:W?`向前推左侧摇杆，穿过青铜面具的眼眶。`:`向前推左侧摇杆，穿过太阳神鸟金圈。`,sprint:`按住「冲刺」会消耗体力，也会被巨鱼听见。`}},Ac=`thunder_fan_screen`,jc=`birdhead_coral_grove`,Mc=`eye_anemone_cluster`,Nc=`kelp_sapling`,Pc=`nine_bough_kelp_tree`,Fc={"west-front":[[Ac,628176669,-54.5,-81.5,.8,19],[Ac,628208345,-49,-79.2,.33,12],[Ac,628200426,-44.4,-76.5,1.4,8],[Nc,628121236,-52.2,-86.4,.51,7],[Nc,628144993,-46.9,-81.9,1.1,4],[Mc,628160831,-42.1,-78.9,2.5,4],[Mc,628152912,-48.3,-85.2,.8,3],[jc,628113317,-60,-84,.12,8.5],[Mc,628160831,-46,-72.8,2,4.3],[Nc,628121236,-51,-73.1,-.5,7.5]],"east-front":[[jc,628137074,46.5,-76.2,.77,13.5],[jc,628113317,42.4,-77.1,-.81,8.5],[jc,628105398,54.3,-75.6,.1,7.5],[Mc,628160831,46.2,-81.4,1,5.5],[Mc,628152912,40.3,-74.2,1.29,4],[Nc,628121236,42.5,-80.4,-1.2,6],[Nc,628144993,47.9,-84.1,.28,4],[Nc,628144993,51.5,-72.1,.67,6],[Mc,628152912,43.5,-71.3,-1.2,3.6]],"east-middle":[[Ac,628208345,56.5,-96.3,-1,10.5],[Nc,628121236,53.5,-93.4,.22,4],[Mc,628160831,59.2,-97.2,1.2,4],[jc,628113317,61,-90,1.05,7.5],[Nc,628121236,65,-94,-1.56,5.8]],"east-shelf":[[Ac,628200426,74,-88,-1.13,6.6],[Mc,628152912,73,-82,2.67,4.2]],"west-middle":[[Ac,628208345,-66,-141.2,.42,17],[jc,628113317,-62,-145.6,.5,10],[Nc,628144993,-57,-144,1.8,6],[Mc,628160831,-71,-145,2.8,4.5],[Nc,628121236,-61.5,-157.7,-.9,7.2],[Nc,48,-74.5,-132,1.67,27.2]],"west-crown":[[Pc,49,-68,-121,.4,43.6]],"west-blades":[[Pc,107,-69,-150.5,-.86,42.8],[Nc,15,-56.5,-152,1.18,41.6]]};function Ic(e){return Object.entries(Fc).map(([t,n])=>{let r=`bronze-bank-`+t;return{id:r,scenic:!0,plants:n.map(([t,n,i,a,o,s],c)=>({id:r+`-`+c,recipe:t,seed:n,x:i,z:a,yaw:o,targetHeight:s,y:e(i,a)-.16,cover:t===Ac||t===Pc||s>=20||t===jc&&s>=8}))}})}let Lc=[[56,-101,13,7,-1.02],[61,-85,11,6,-1.1],[49,-73,14,8,-.66],[36,-65,14,8,-.46],[29,-54,12,6,-.55],[42,-57,12,5,-.46],[77,-84,16,7,-1.25],[67,-66,15,8,-.92],[56,-54,12,6,-.83],[93,-81,15,8,-1.04],[81,-61,16,8,-.93],[97,-65,11,5,-1.15],[39,-185,14,7,.56],[48,-202,12,6,.73],[82,-187,14,6,.88],[-48,-78,15,7,.69],[-67,-95,13,6,1.12],[-64,-126,15,7,1.46],[-63,-151,13,7,1.18],[-47,-178,14,6,-.78],[-37,-199,13,6,-.48],[-87,-87,15,7,1.12],[-92,-153,16,6,-1.19]],Rc={thunder_fan_screen:[.1,.25],kelp_sapling:[.12,.54],nine_bough_kelp_tree:[.09,.51],eye_anemone_cluster:[.35,1.2],birdhead_coral_grove:[.43,2.08]},zc=new Map([[628350887,1.86],[628382563,1.84],[628137074,1.53],[628247940,1.41],[628564700,1.41],[628327130,1.24],[628113317,1.21],[628184588,1.02],[628105398,.78],[628295454,.69],[628485510,.62],[628342968,.6],[628390482,.58],[628493429,.5],[628477591,.44]]);function Bc({x:e,z:t,recipe:n,seed:r,radius:i,targetHeight:a}){let[o,s]=Rc[n]||[.45,1],c=n===`birdhead_coral_grove`?zc.get(r)??s:s;return{x:e,z:t,radius:.52+(a?a*o:i*c)}}let Vc=[...Ma.filter(([e,t])=>Math.abs(e)>24&&Math.hypot(e,t+125)>54),...Pa.filter(([e,t,n])=>n===10&&t>-66&&t<-60&&Math.abs(e)<36)];function Hc(e){let t=[...Ic(()=>0).flatMap(e=>e.plants.map(Bc)),...kc.shards.sites.basin.map(({x:e,z:t})=>({x:e,z:t,radius:kc.shards.pickupRadius+.6})),...di.map(({x:e,z:t,width:n})=>({x:e,z:t,radius:n/2+.6}))];for(let n of e)n.plants?.length?t.push(...n.plants.map(Bc)):Vc.some(([e,t,r])=>e===n.x&&t===n.z&&r+1.5===n.radius)||t.push(n);return t}function Uc(e,t,n){if(t>-94&&t<26&&Math.abs(e)<10.5)return!1;for(let r of n){let n=e-r.x,i=t-r.z;if(n*n+i*i<r.radius*r.radius)return!1}return!0}let Wc={sample:Cs,normalAt:Ts},Gc=.26,Kc=18e3;function qc({seed:e,bounds:t,zones:n}){let r=X(e*101+17),i={count:Kc,bounds:t,rng:r,avoid:n,clusterNoise:{meadows:Lc,spacing:Gc}},a=yo(i,Wc);if(a)return a;let o=r.state,s=[],c=new Set,l={},u={};for(let[e,i,a,o,d]of Lc){let f=Math.cos(d),p=Math.sin(d),m=Math.hypot(f*a,p*o),h=Math.hypot(p*a,f*o),g=n.filter(t=>Math.abs(t.x-e)<m+t.radius&&Math.abs(t.z-i)<h+t.radius);for(let n=Math.floor((e-m)/Gc);n*Gc<e+m;n++)for(let d=Math.floor((i-h)/Gc);d*Gc<i+h;d++){let m=n*4096+d;if(c.has(m))continue;let h=(n+.05+.9*r())*Gc,_=(d+.05+.9*r())*Gc;if(h<t.xMin||h>t.xMax||_<t.zMin||_>t.zMax)continue;let v=((h-e)*f+(_-i)*p)/a,y=((_-i)*f-(h-e)*p)/o,b=v*v+y*y;if(b>1||!Uc(h,_,g))continue;let x=.81-b+.47*J(h*.23,_*.23,529)+.19*J(h*.65,_*.65,637);if(r()>Y(-.16,.22,x)||J(h*.31,_*.31,757)<-.6||(c.add(m),as(h,_,u),u.rn<.422||u.rn>.855||u.riser>.14||u.wall||u.way||u.masonry||u.gate>.2||u.riftRock||u.mesa||u.niche))continue;let S=Ts(h,_);if(S.y<.94)continue;let{height:C,rock:w,wet:T,gravel:E}=Cs(h,_,l);s.push({x:h,y:C,z:_,normal:S,rock:w,wet:T,gravel:E})}}for(let e=s.length-1;e>0;e--){let t=Math.floor(r()*(e+1));[s[e],s[t]]=[s[t],s[e]]}return s.length=Math.min(s.length,Kc),bo(i,Wc,o,s),s}let Jc=.4,Yc=Math.SQRT2;function Xc(e){let t=1/0,n=1/0,r=-1/0,i=-1/0;for(let{matrix:{elements:a}}of e)t=Math.min(t,a[12]),r=Math.max(r,a[12]),n=Math.min(n,a[14]),i=Math.max(i,a[14]);let a=Math.ceil((r-t)/Jc)+7,o=Math.ceil((i-n)/Jc)+7,s=new Float32Array(a*o);for(let{matrix:{elements:r}}of e){let e=Math.round((r[12]-t)/Jc)+3+(Math.round((r[14]-n)/Jc)+3)*a;for(let t=e-a;t<=e+a;t+=a)s[t-1]=s[t]=s[t+1]=12}for(let e=a+1;e<s.length-a-1;++e)s[e]&&(s[e]=Math.min(s[e],1+Math.min(s[e-1],s[e-a]),Yc+Math.min(s[e-a-1],s[e-a+1])));for(let e=s.length-a-2;e>a;--e)s[e]&&(s[e]=Math.min(s[e],1+Math.min(s[e+1],s[e+a]),Yc+Math.min(s[e+a-1],s[e+a+1])));return(e,r)=>{let i=(e-t)/Jc+3,o=(r-n)/Jc+3,c=Math.floor(i),l=Math.floor(o),u=l*a+c,d=i-c,f=o-l,p=s[u]+d*(s[u+1]-s[u]);return(p+f*(s[u+a]+d*(s[u+a+1]-s[u+a])-p)-1.5)*Jc}}function Zc(e,t,n=null){if(!e.length)return;let r=Xc(e),i=0;for(let a of e){let o=a.matrix.elements,s=o[12],c=o[14],l=Math.floor(s*100),u=Math.floor(c*100),d=r(s,c)+.3*J(s*.48,c*.48,887)+.16*J(s*1.3,c*1.3,461),f=.32+.68*Y(-.05,1.12,d);if(co(l,u,t+243)>f)continue;let p=Y(-.1,2.45+.45*J(s*.23,c*.23,887),d),m=.11+.89*p**.78+(1-p)*(.15*co(l,u,t+511)-.06),h=.46+.54*Math.sqrt(m);for(let e=0;e<3;e++)o[e]*=h,o[e+4]*=m,o[e+8]*=h;n?.(a,t,p),e[i++]=a}e.length=i}function Qc({matrix:e,color:t},n,r){let i=e.elements,a=i[12],o=i[14],s=.259*a-.966*o,c=.966*a+.259*o,l=Y(-.48,.45,.64*J(s*.32,c*.5,n+821)+.36*J(c*.98,s*.65,n+427)),u=co(Math.round(a*100),Math.round(o*100),n+103),d=Y(.06,.84,r),f=.444+.437*l+.315*(u-.5)+.27*d,p=(.67+.33*Math.sqrt(r))*(1.06-.16*u);for(let e=0;e<3;++e)i[e]*=p,i[e+4]*=f,i[e+8]*=p;t.r*=1.04+.28*l,t.g*=.95+.13*u,t.b*=1.05-.22*l}let $c=[[.24,1.025,.74,.034,1.25,.027,8],[2.53,.924,1.02,.117,-1.37,.031,9],[4.33,.812,1.14,.241,1.327,.029,9],[1.61,.906,.67,.054,1.78,.029,7],[3.66,.756,.85,.193,-1.32,.022,7],[5.38,.672,1.07,.41,-1.45,.025,8],[.83,.628,.74,.27,1.57,.026,7]],el=e=>1-(1-e)**1.27,tl=new R(`#345349`),nl=new R(`#638669`),rl=new R(`#a89f66`),il=new F(0,1,0);function al(e){let[t,n,r,i,a,o]=$c[e],s=new F(Math.cos(t),0,Math.sin(t)),c=new F(-s.z,0,s.x),l=(e*.618034+.237)%1,u=6.283*l,d=new yr(s.clone().multiplyScalar(.032),il.clone().multiplyScalar(n*.426).addScaledVector(s,.093*r).addScaledVector(c,.182*Math.cos(u)),il.clone().multiplyScalar(n*(.759+.079*Math.sin(u))).addScaledVector(s,.498*r).addScaledVector(c,-.31*Math.cos(u)),il.clone().multiplyScalar(n*(1-i)).addScaledVector(s,r).addScaledVector(c,.28*Math.sin(u))),f=e=>d.getPoint(e).addScaledVector(s,.119*e*Math.sin(4.3*e+u)).addScaledVector(c,.126*e*Math.sin(5.82*e+u));return(e,t,r)=>{let i=f(Math.min(1,e+.003)).sub(f(Math.max(0,e-.003))).normalize(),s=c.clone().addScaledVector(i,-c.dot(i)).normalize().applyAxisAngle(i,a*(e-.34)+.51*Math.sin(u+7.7*e)),d=(.61+.52*Math.sin(e*3.04)-.642*e**1.98)*(1-.157*Y(.52,.92,e))*(.96+.096*Math.sin(12.21*e+u));return{p:f(e).addScaledVector(s,t*o*d*(r?1.49:1.04)),n:s.clone().cross(i).addScaledVector(s,-.53*t).normalize(),color:tl.clone().lerp(nl,Y(0,.64,e)).lerp(rl,Y(.55,1,e)*(.283+.639*l)).multiplyScalar((.356+.854*e**.67)*(.82+l*.37)),t:e,length:n,phase:l}}}function ol(e){let t=new gn,n=[],r=[],i=[],a=[],o=[],s=[],c=[],l=[],u=[],d=e?$c.length:3;for(let t=0;t<d;t++){let d=al(t),f=t===0?2:3,p=$c[t][6]/(e?1:f);for(let m=0;m<=p;m++){let h=el(m/p),g=m===p,_=n.length/3;for(let s of g?[0]:[-1,1]){let g=d(h,s,!e);if(n.push(...g.p),r.push(...g.n),i.push(...g.color),a.push(s,h),o.push(h,g.length,g.phase),e){let e=t<3?d(el((m-m%f)/p),s,!0):d(h,0,!1);c.push(...e.p,e.t),l.push(...e.n),u.push(...e.color)}}m&&(s.push(_-2,_-1,_),g||s.push(_-1,_+1,_))}}let f=(e,n,r=3)=>t.setAttribute(e,new an(n,r));return f(`position`,n),f(`normal`,r),f(`color`,i),f(`uv`,a,2),f(`aFlex`,o),e&&(f(`aGrassTarget`,c,4),f(`aGrassNormal`,l),f(`aGrassColor`,u)),t.setIndex(s),t.computeBoundingBox(),t.computeBoundingSphere(),t}function sl(e){let t=new F,n=new ln;for(let r of e){if(r.id!==`seagrass`)continue;let e=new Rt,i=r.near.instanceMatrix.array;for(let n=0;n<i.length;n+=16)e.expandByPoint(t.fromArray(i,n+12));e.getBoundingSphere(n),r.box=e,r.center=n.center.clone(),r.radius=n.radius;let a=n.center;a.y+=.72;let o=0;for(let e=0;e<i.length;e+=16){let t=Math.max(Math.hypot(i[e],i[e+1],i[e+2]),Math.hypot(i[e+8],i[e+9],i[e+10])),n=Math.hypot(i[e+4],i[e+5],i[e+6]),r=1.54*Math.hypot(i[e+1],i[e+9]),s=.636*n+Math.min(.75*n,1.72),c=1.54*t+1.05*Math.hypot(i[e+4],i[e+6])+s,l=i[e+13]-a.y,u=Math.max(.76+r-l,l+1.18*n+1.12*r+.02),d=Math.hypot(i[e+12]-a.x,i[e+14]-a.z)+c;o=Math.max(o,Math.hypot(d,u))}for(let e of[r.near,r.far])e.boundingSphere.set(a,o)}}function cl(e,t,n){let r=new Tr({vertexColors:!0,side:2,roughness:.78,metalness:0});r.name=e?`FloraSeagrass`:`FloraSeagrassFar`,r.envMapIntensity=.3,e&&(r.defines={...r.defines,GRASS_NEAR:``});let i={uGrassLod:{value:new P(...t)},uGrassFade:{value:new P(...n)}};ka(r,.68);let a=r.onBeforeCompile,o=r.customProgramCacheKey.bind(r);return r.onBeforeCompile=(e,t)=>{a(e,t),Object.assign(e.uniforms,ec,i),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>

  attribute vec3 aFlex;  // fraction along the blade, length, fixed phase
  #ifdef GRASS_NEAR
    attribute vec4 aGrassTarget;
    attribute vec3 aGrassNormal;
    attribute vec3 aGrassColor;
  #endif
  uniform vec2 uGrassLod;
  uniform vec2 uGrassFade;
  uniform float uFloraTime;
  uniform vec3 uFloraCurrent;
  uniform vec4 uFloraPlayer;
  uniform vec4 uFloraTrail;
  uniform vec3 uFloraPush;
  varying vec3 vGrass;
`).replace(`#include <color_vertex>`,`
  vec3 root = (modelMatrix * instanceMatrix[3]).xyz;
  float d = distance(cameraPosition, root);
  float seed = fract(dot(root.xz, vec2(23.413, 81.739)));
  float transfer = mix(uGrassLod.x, uGrassLod.y, seed);
  float visibleEnd = uGrassFade.y - 3. * seed;
  #ifdef GRASS_NEAR
    bool culled = d >= transfer;
  #else
    bool culled = d < transfer || d >= visibleEnd;
  #endif
  if (culled) {
    gl_Position = vec4(2., 2., 2., 1.);
    return;
  }
  #include <color_vertex>
  #ifdef GRASS_NEAR
    float merge = smoothstep(transfer - 6., transfer, d);
    vColor.rgb = mix(vColor.rgb, aGrassColor * instanceColor, merge);
  #endif
`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
        #ifdef GRASS_NEAR
          objectNormal = normalize(mix(normal, aGrassNormal, merge));
        #endif`).replace(`#include <begin_vertex>`,`
  vec3 transformed = position;
  float t = aFlex.x;
  #ifdef GRASS_NEAR
    transformed = mix(transformed, aGrassTarget.xyz, merge);
    t = mix(t, aGrassTarget.w, merge);
    vGrass = vec3(uv.x, t, 1. - merge);
  #else
    vGrass = vec3(0., t, 0.);
  #endif
  vec2 flow = uFloraCurrent.xy;
  vec2 crossFlow = vec2(-flow.y, flow.x);
  float along = dot(root.xz, flow);
  float across = dot(root.xz, crossFlow);
  float age = fract(seed * 3.71 + aFlex.z * 2.19);
  float phase = .39 * along - .21 * across - uFloraTime * 1.06
    + .87 * sin(.47 * across + .18 * uFloraTime) + .91 * seed + 1.345 * t;
  float frill = sin(2.68 * uFloraTime + 6.28 * aFlex.z + 3.1 * seed - 5.61 * t);
  float reach = t * (.17 + .83 * t);
  transformed.xz *= 1. + t * (.52 * age - .245);
  // Young leaves stay erect. Older tips curl with the oscillation
  // where the swell lifts the clump, then droop independently.
  float ageCurl = age * age * (1. - .6 * sin(phase + seed));
  transformed.y *= 1. + (.115 * age - .064) * t - .071 * ageCurl * t * t;
  vColor.rgb *= vec3(.74 + .48 * age, .88 + .21 * seed, 1.21 - .34 * age);

  #ifndef GRASS_NEAR
    // Keep the fine tips readable without bright subpixel flashes in the fog.
    vColor.rgb = mix(vColor.rgb, vec3(.075, .134, .095) * instanceColor, .27 * smoothstep(19., 53., d));
  #endif

  mat3 basis = mat3(instanceMatrix);
  vec3 local = basis * transformed;
  float scale = length(basis[1]) * aFlex.y;
  vec2 drift = flow * ((.243 + .116 * sin(phase)) * uFloraCurrent.z)
    + crossFlow * (.11 * sin(phase * 1.23 + 3.8 * age) + .044 * frill * t);
  vec2 offset = drift * reach * scale;
  // A wide free camera can see the swimmer among distant blades too.
  // Bound the work by root distance, then test each flexible point.
  vec3 gap = root - uFloraPlayer.xyz;
  vec3 tail = root - uFloraTrail.xyz;
  if (min(dot(gap, gap), dot(tail, tail)) < 100.) {
    vec3 p = root + local + vec3(offset.x, 0., offset.y);
    vec3 away = p - uFloraPlayer.xyz;
    float contact = 1. - smoothstep(.3 * uFloraPlayer.w, uFloraPlayer.w, length(away));
    float trail = 1. - smoothstep(.3 * uFloraPlayer.w, uFloraPlayer.w, distance(p, uFloraTrail.xyz));
    vec2 radial = away.xz * inversesqrt(max(.01, dot(away.xz, away.xz)));
    vec2 push = mix(radial, uFloraPush.xy, .41) * max(contact, trail * uFloraTrail.w);
    offset += push * min(.73 * scale, 1.07 * uFloraPush.z) * t;
  }

  // Draw the tip downward as it bends, including its rest curvature. Roots
  // are fixed for every orientation, even on the bank's steeper normals.
  float height = max(.16, local.y);
  float sink = clamp(dot(offset, local.xz + .5 * offset) / height, -.12 * height, .30 * height);
  // The tilted 0.5/1/2 m ground triangles can sit below the continuous
  // placement sample. Extend just the buried foot, in world Y, even on slopes.
  float visible = 1.;
  #ifndef GRASS_NEAR
    visible = 1. - smoothstep(uGrassFade.x, visibleEnd, d);
  #endif
  float foot = 1. - smoothstep(.0, .115, t * visible);
  vec3 motion = vec3(offset.x, -sink, offset.y) * visible;
  motion.y -= .68 * foot;
  // Normals and colors already consumed the instance transform. Pass the bent
  // mesh-space position directly to projection, shadow and caustic chunks.
  // Avoid dividing by the three axis lengths only to apply them again.
  transformed = instanceMatrix[3].xyz + local * visible + motion;
  #undef USE_INSTANCING
  #ifndef FLAT_SHADED
    vec3 tilt = mat3(viewMatrix) * vec3(offset.x, 0., offset.y) / max(.49, height);
    vNormal = normalize(vNormal - viewMatrix[1].xyz * clamp(dot(tilt, vNormal), -.57, .57));
  #endif
`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vGrass;`).replace(`#include <color_fragment>`,`#include <color_fragment>

  #ifdef GRASS_NEAR
    // Derivative-limited ribs disappear before their width drops below one pixel.
    float across = abs(vGrass.x);
    float width = fwidth(vGrass.x);
    float close = (1. - smoothstep(.08, .44, width)) * vGrass.z;
    float ridge = 1. - smoothstep(.015, .103 + width, across);
    float stroke = vGrass.x + .04 * sin(vGrass.y * 10.);
    float fold = cos(19. * stroke + .31 * sin(vGrass.y * 20.));
    float fiber = cos(47. * stroke + .57 * sin(34. * vGrass.y + 6. * stroke));
    fiber *= 1. - smoothstep(.015, .08, width);
    float edge = smoothstep(.66, .96, across);
    // Broad changes of pigment run along, rather than across, the lamina.
    float grain = sin(8.7 * stroke - 12. * vGrass.y) * cos(26. * stroke + 3.9 * vGrass.y);
    float veins = sin(64. * stroke + 1.3 * cos(7. * vGrass.y + 22. * stroke));
    diffuseColor.rgb *= 1. + close * (.095 * grain + .038 * veins * (1. - smoothstep(.008, .047, width)));
    diffuseColor.rgb *= 1. + close * (.083 * fold + .052 * fiber + .167 * edge);
    diffuseColor.rgb *= mix(vec3(1.), vec3(1.38, 1.24, .86), close * ridge);
  #endif
  vec3 grassSun = vec3(0.);
`).replace(`jinshaSunVis = clamp(`,`grassSun = min(directionalLights[0].color, directLight.color);
 jinshaSunVis = clamp(`).replace(`#include <opaque_fragment>`,`
  float thin = .3 + .7 * vGrass.y;
  #if NUM_DIR_LIGHTS > 0
    float back = saturate(dot(-normal, directionalLights[0].direction));
    float view = saturate(dot(-normalize(vViewPosition), directionalLights[0].direction));
    outgoingLight += grassSun * diffuseColor.rgb * vec3(.96, .99, .57)
      * (.12 + .55 * back + .6 * view * view * view) * thin * RECIPROCAL_PI;
  #endif
  #if NUM_HEMI_LIGHTS > 0
    vec3 sky = getHemisphereLightIrradiance(hemisphereLights[0], -normal);
    outgoingLight += sky * diffuseColor.rgb * (.28 + .51 * thin) * RECIPROCAL_PI;
  #endif
  outgoingLight -= .77 * (reflectedLight.directSpecular + reflectedLight.indirectSpecular);
  #include <opaque_fragment>
`)},r.customProgramCacheKey=()=>o()+`|tidal-grass-2`,r}let ll=new F(0,1,0);function ul(e){return(e.index?e.index.count:e.attributes.position.count)/3}function dl({quality:e=`quality`,heightAt:t=ws,masks:n=null,avoid:r=[],bounds:i={xMin:-120,xMax:120,zMin:-300,zMax:56},seed:a=3}={}){let o=new vt;o.name=`SeafloorEcology`;let s=e===`performance`||e===!1?.45:1,c=fc(),l=c.uv,u=pc(c.rects),d={map:c.texture,tissue:u},f=t!==ws||n,p=n?.sample||(f?(e,r,i)=>(i.height=t(e,r),i.rock=n?.rockiness?n.rockiness(e,r):0,i.gravel=0,i.wet=0,i):Cs),m=.4,h=f?(e,n,r)=>r.set(t(e-m,n)-t(e+m,n),2*m,t(e,n-m)-t(e,n+m)).normalize():Ts,g=[],_=[c.texture,u],v={instances:0,triangles:0,layers:0},y=({id:e,geometry:t,lowGeometry:n=null,lod:r=null,material:c,farMaterial:l=null,items:u,bandLength:d=60,bandWidth:f=1/0,cull:p})=>{let m=Math.ceil((i.zMax-i.zMin)/d),h=Math.max(1,Math.ceil((i.xMax-i.xMin)/f)),y=Array.from({length:m*h},()=>[]),b=new F;for(let e of u){b.setFromMatrixPosition(e.matrix);let t=Te.clamp(Math.floor((b.z-i.zMin)/d),0,m-1),n=Te.clamp(Math.floor((b.x-i.xMin)/f),0,h-1);y[t*h+n].push(e)}_.push(t,c),n&&_.push(n,l),y.forEach((i,u)=>{if(!i.length)return;if(O&&[`giant-kelp`,`ribbon-kelp`,`sea-fans`].includes(e)){let e=X(a*1177+u);for(let t=i.length-1;t>0;t--){let n=Math.floor(e()*(t+1));[i[t],i[n]]=[i[n],i[t]]}}let d=(t,n,r=c)=>{let a=new Zn(t,r,i.length);if(a.name=`Flora-${e}-b${u}${n}`,i.forEach((e,t)=>{a.setMatrixAt(t,e.matrix),a.setColorAt(t,e.color)}),a.instanceMatrix.needsUpdate=!0,a.instanceColor.needsUpdate=!0,a.computeBoundingBox(),a.boundingBox.expandByScalar(e===`sea-fans`?1:3),e===`giant-kelp`){let e=3.5*Math.max(...i.map(e=>e.matrix.elements[5]));a.boundingBox.expandByVector(new F(e,.15,e))}return a.boundingSphere=a.boundingBox.getBoundingSphere(new ln),a.castShadow=!1,a.receiveShadow=!0,a.count=Math.max(1,Math.round(i.length*s)),o.add(a),a},f=d(t,``),m=n?d(n,`-far`,l):null;m&&(m.visible=!1),g.push({id:e,near:f,far:m,total:i.length,cull:p,lod:r,box:f.boundingBox,center:f.boundingSphere.center,radius:f.boundingSphere.radius}),v.instances+=i.length,v.triangles+=i.length*ul(t)}),v.layers+=1},b=new Ee,x=new Ee,S=new F,C=new F,w=new F,T=(e,{scale:t,align:n=.3,yaw:r=null,sink:i=.03,rng:a,widthJitter:o=.15,stretch:s=1})=>{S.copy(ll).lerp(e.normal,n).normalize(),b.setFromUnitVectors(ll,S),x.setFromAxisAngle(ll,r??a()*Math.PI*2),b.multiply(x);let c=t*(1+(a()-.5)*2*o);return C.set(c,t*s,c),w.set(e.x,e.y-i,e.z),new L().compose(w,b,C)},E=(e,t,n=.18)=>new R(e[Math.floor(t()*e.length)]).multiplyScalar(1-n+t()*n*2),D=e=>Ms({bounds:i,avoid:r,sample:p,normalAt:h,maxTries:80,...e}),O=W&&!f,k=O?Hc(r):null,A=O?D({count:84,rng:X(a*101+501),rockinessRange:[.06,1],avoid:[...r,...k||[]],avoidPadding:2.4,slopeRange:[0,31],bounds:{xMin:Math.max(-118,i.xMin),xMax:Math.min(118,i.xMax),zMin:Math.max(-237,i.zMin),zMax:Math.min(-15,i.zMax)},clusterNoise:!1,maxTries:180,accept:Cc}):[];v.kelpShelves=A.length;let ee=[],j=[],M=X(a*101+502),te=Math.atan2(ss[1],ss[0]),ne=(e,n,r)=>{let a=e.x+n*Math.cos(r),o=e.z+n*Math.sin(r);if(a<i.xMin||a>i.xMax||o<i.zMin||o>i.zMax||k&&!Uc(a,o,k))return null;let s=t(a,o);return Math.abs(s-e.y)>1.15?null:{...e,x:a,y:s,z:o}},re=e=>O?Ec(e):!W||!zs(e.matrix.elements[12],e.matrix.elements[14]);{let e=X(a*101+1),n=D({count:230,rng:e,rockinessRange:[.08,1],slopeRange:[0,38],pathClearance:8,avoidPadding:2,clusterNoise:{scale:.024,threshold:.03,sharpness:.14,seed:71}}),r=[];for(let i of n){let n=3+Math.floor(e()*5),a=9+e()*13;for(let o=0;o<n;o+=1){let n=e()*Math.PI*2,o=.2+e()*1.1,s=i.x+Math.cos(n)*o,c=i.z+Math.sin(n)*o,l=a*(.6+e()*.5);r.push({matrix:T({...i,x:s,z:c,y:t(s,c)},{scale:l/14,align:.1,sink:.1,rng:e,widthJitter:.1}),color:E([`#d8d6b4`,`#bbc8a0`,`#cec49b`,`#9eb6a0`],e,.13)})}}for(let e of A){let t=3+Math.floor(M()*5),n=12+M()*14,i=E([`#d0c9a4`,`#c3c4aa`,`#aebda1`,`#cbb887`],M,.08);for(let a=0;a<t;a++){let o=a/t,s=ne(e,.18+o*o*1.76,M()*Math.PI*2);if(!s)continue;let c=n*(.82+.27*M())*(1-.51*o*o)/14;r.push({matrix:T(s,{scale:c,align:.11,sink:.11,rng:M,widthJitter:.14}),color:i.clone().multiplyScalar(.89+.2*M())})}let a=E([`#b88776`,`#d2b398`,`#af7670`,`#a18d91`],M,.12);for(let t=0;t<10;t++){let n=t<3,r=ne(e,.85+M()*1.48,te+(n?Math.PI:0)+(M()-.5)*3.1);r&&(n?j.push({matrix:T(r,{scale:.48+M()**2*1.08,align:.33,rng:M,yaw:Math.PI/2-te+(M()-.5)*.72,widthJitter:.26,sink:.08}),color:a.clone().multiplyScalar(.84+.27*M())}):ee.push({matrix:T(r,{scale:.8+M()**1.4*2.6,align:.4,rng:M,widthJitter:.27,sink:.09}),color:i.clone().multiplyScalar(.53+.34*M())}))}}O&&wc(r,a),v.kelpFronds=r.length;let i=[21,29],o=e=>tc({name:e>0?`FloraGiantKelp`:`FloraGiantKelpFar`,...d,kelp:!0,fade:[96,129],translucency:.82,translucencyTint:`#ccdb9f`,lod:[...i,e],sway:{lean:3.4,sway:.75,flutter:.04,speed:1,phaseLag:3.2,gust:.75},roughness:.72});y({id:`giant-kelp`,items:r,bandLength:30,bandWidth:30,cull:132,lod:i,geometry:Js(l,{nodes:23,bladeSegments:13,seed:1,bladeScale:1.1}),lowGeometry:Js(l,{nodes:23,bladeSegments:7,seed:1,bladeScale:1.1,bulbs:!1}),material:o(1),farMaterial:o(-1)})}{let e=X(a*101+2);y({id:`ribbon-kelp`,items:[...D({count:1100,rng:e,rockinessRange:[.08,1],slopeRange:[0,48],pathClearance:5,avoidPadding:.5,clusterNoise:{scale:.04,threshold:0,sharpness:.2,seed:72}}).map(t=>({matrix:T(t,{scale:.9+e()**1.7*2.1,align:.45,rng:e,widthJitter:.25}),color:E([`#acc298`,`#90ab96`,`#c5b99a`,`#98ae8e`],e,.16)})),...ee].filter(re),bandLength:62,bandWidth:80,cull:85,geometry:Qs(l,{leaves:6,seed:4,rectName:`kelpBlade`,widthRatio:.097,leanScale:1.38,segments:8,droop:.29,wave:.55}),material:tc({name:`FloraRibbonKelp`,...d,fade:[58,82],translucency:.78,translucencyTint:`#c8dba3`,sway:{lean:.5,sway:.14,flutter:.03,speed:.95,phaseLag:2.6,gust:.9},roughness:.5})})}{let e=X(a*101+3),t=!f&&Hs(),n=[`#bac6a4`,`#acc19c`,`#c8c8a6`,`#92a792`,`#bbb296`],r=D({count:22e3,rng:e,rockinessRange:[0,.07],slopeRange:[0,22],pathClearance:0,avoidPadding:-1.5,clusterNoise:{scale:.034,threshold:.06,sharpness:.07,seed:73},bounds:{...i,xMin:Math.max(i.xMin,-64),xMax:Math.min(i.xMax,64)},accept:(e,t,n,r,i)=>n.gravel<.35&&i()>n.wet*1.4}).map(t=>{let r=.6+.5*(.5+.5*J(t.x*.06,t.z*.06,91));return{matrix:T(t,{scale:(.45+e()*.6)*r*1.25,stretch:3,align:.5,rng:e,widthJitter:.3}),color:E(n,e,.2)}});if(t){let e=0;for(let t of r){let n=t.matrix.elements;Uc(n[12],n[14],k)&&(r[e++]=t)}r.length=e;let t=X(a*101+18),o=qc({seed:a,bounds:i,zones:k});v.terraceGrassCandidates=o.length;for(let e of o){let i=J(e.x*.13,e.z*.13,917),a=(.68+t()*.53)*(1+.34*i);r.push({terrace:!0,matrix:T(e,{scale:a,stretch:3,align:.4,sink:.11,rng:t,widthJitter:.24}),color:E(n,t,.18)})}for(let e=r.length-1;e>0;e--){let n=Math.floor(t()*(e+1));[r[e],r[n]]=[r[n],r[e]]}}v.seagrassCandidates=r.length,t&&Tc(r),Zc(r,a,t?Qc:null),v.seagrass=r.length,v.terraceGrass=r.reduce((e,t)=>t.terrace?e+1:e,0);let o=[15,21],s=t?[61,86]:[46,64];y({id:`seagrass`,items:r,bandLength:t?20:30,bandWidth:t?20:1/0,cull:s[1]+.01,lod:o,geometry:ol(!0),lowGeometry:ol(!1),material:cl(!0,o,s),farMaterial:cl(!1,o,s)}),sl(g)}{let e=X(a*101+4),t=Math.atan2(ss[0],ss[1]),n=D({count:760,rng:e,rockinessRange:[.3,1],slopeRange:[0,62],pathClearance:4,avoidPadding:0,clusterNoise:{scale:.055,threshold:-.02,sharpness:.2,seed:74}}).map(n=>({matrix:T(n,{scale:.35+e()**1.8*1.6,align:.35,sink:.02,rng:e,widthJitter:.25,yaw:t+(e()-.5)*.7+(e()>.5?Math.PI:0)}),color:E([`#bd826f`,`#d6a687`,`#ac8696`,`#c9ad7f`,`#c77f77`,`#c3b7aa`],e,.16)})),r=[10,16],i=e=>tc({name:e>0?`FloraSeaFan`:`FloraSeaFanFar`,...d,fade:[44,68],lod:[...r,e],translucency:.42,translucencyTint:`#efc5b5`,sway:{lean:.063,sway:.038,flutter:.007,speed:.8,phaseLag:1.2,gust:.9},roughness:.76});y({id:`sea-fans`,items:[...n,...j].filter(re),bandLength:20,bandWidth:20,cull:71,lod:r,geometry:Ys(l),lowGeometry:Ys(l,{fine:!1}),material:i(1),farMaterial:i(-1)})}{let e=X(a*101+5);y({id:`sea-whips`,items:D({count:520,rng:e,rockinessRange:[.18,1],slopeRange:[0,55],pathClearance:4,clusterNoise:{scale:.07,threshold:.02,sharpness:.18,seed:75}}).map(t=>({matrix:T(t,{scale:.5+e()**1.6*1.7,align:.5,rng:e,widthJitter:.3}),color:E([`#c9a24a`,`#c26a3c`,`#d8cfae`,`#a05a6c`,`#b7b08a`],e,.2)})).filter(re),bandLength:60,bandWidth:80,cull:70,geometry:Xs(l,{whips:7,seed:3}),material:tc({name:`FloraSeaWhip`,...d,alphaTest:.05,fade:[48,68],translucency:.45,translucencyTint:`#ffd9a0`,sway:{lean:.16,sway:.07,flutter:.01,speed:.85,phaseLag:2,gust:.8},roughness:.6,doubleSide:!1})})}{let e=X(a*101+6);y({id:`feather-stars`,items:D({count:340,rng:e,rockinessRange:[.4,1],slopeRange:[0,50],pathClearance:3,clusterNoise:{scale:.09,threshold:0,sharpness:.25,seed:76}}).map(t=>({matrix:T(t,{scale:.3+e()*.45,align:.8,sink:-.02,rng:e}),color:E([`#c9b23c`,`#8a2f2a`,`#d8d2c0`,`#3a3d38`,`#b5622e`],e,.2)})).filter(re),bandLength:72,cull:56,geometry:Zs(l,{arms:12,seed:5}),material:tc({name:`FloraFeatherStar`,...d,fade:[36,53],translucency:.8,translucencyTint:`#ffe9b8`,sway:{lean:.1,sway:.09,flutter:.02,speed:1.2,phaseLag:2.8,gust:.6},roughness:.65,alphaTest:.38})})}{let e=X(a*101+7);y({id:`foliose-algae`,items:D({count:5200,rng:e,rockinessRange:[.06,1],slopeRange:[0,58],pathClearance:2.5,avoidPadding:-1,clusterNoise:{scale:.075,threshold:-.05,sharpness:.22,seed:77},bounds:{...i,xMin:Math.max(i.xMin,-90),xMax:Math.min(i.xMax,90)}}).map(t=>({matrix:T(t,{scale:.16+e()**1.5*.5,align:.75,sink:.01,rng:e,widthJitter:.3}),color:E([`#5e2f33`,`#6d3a38`,`#4f5a30`,`#665630`,`#3f633c`,`#70404a`],e,.22)})).filter(re),bandLength:55,bandWidth:80,cull:56,geometry:Qs(l,{leaves:5,seed:6}),material:tc({name:`FloraFolioseAlgae`,...d,fade:[37,53],translucency:.5,translucencyTint:`#ffc9a8`,sway:{lean:.2,sway:.1,flutter:.025,speed:1.1,phaseLag:2,gust:.9},roughness:.6})})}let ie={mesh:null,clumps:[]};{let e=X(a*101+8),t=$s(l,{blades:7,seed:7}),n=tc({name:`FloraDriftKelp`,...d,fade:[65,87],translucency:.8,translucencyTint:`#ccd398`,instanceSeed:!0,sway:{lean:0,sway:.2,flutter:.025,speed:.95,phaseLag:2.6,gust:.3},roughness:.5}),r=new Zn(t,n,34);r.name=`Flora-drift-kelp`,r.frustumCulled=!1,r.castShadow=!1,r.receiveShadow=!0,_.push(t,n);for(let t=0;t<34;t+=1)ie.clumps.push({x:-40+e()*80,z:i.zMin+e()*(i.zMax-i.zMin),lift:6+e()*14,scale:.7+e()*1.1,speed:.12+e()*.16,spin:(e()-.5)*.12,phase:e()*6.28,floor:null}),r.setColorAt(t,E([`#d2c383`,`#bfae6c`,`#a99a5a`],e,.15));r.instanceColor.needsUpdate=!0,ie.mesh=r,o.add(r),v.instances+=34,v.triangles+=34*ul(t),v.layers+=1}let N=new L,ae=new et,oe=e=>{let n=i.zMax-i.zMin,r=ec.uFloraCurrent.value;ie.clumps.forEach((a,o)=>{let s=e*a.speed*r.z,c=i.zMin+((a.z-i.zMin+s*r.y)%n+n)%n,l=a.x+s*r.x*.2+Math.sin(e*.07+a.phase)*4,u=t(l,c);a.floor=a.floor===null||Math.abs(c-a.lastZ)>8||Math.abs(e-a.lastTime)>1?u:a.floor+(u-a.floor)*Math.min(1,Math.abs(e-a.lastTime)*.25),a.lastZ=c,a.lastTime=e;let d=Math.min(-2.35-a.scale,a.floor+a.lift+Math.sin(e*.21+a.phase)*.6),f=Math.atan2(r.x,r.y)+Math.sin(e*.05*(1+a.spin)+a.phase)*.9;ae.set(Math.sin(e*.13+a.phase)*.22,f,Math.cos(e*.11+a.phase)*.22,`YXZ`),b.setFromEuler(ae),N.compose(w.set(l,d,c),b,C.setScalar(a.scale)),ie.mesh.setMatrixAt(o,N)}),ie.mesh.instanceMatrix.needsUpdate=!0};oe(0);let se=new F,ce=new P(0,-1),le=new P(0,-1),ue={position:new F(0,-1e3,0),speed:0,known:!1},de=0,fe=(e,t)=>{e&&(ue.position.set(e.x,e.y,e.z),ue.speed=t?Math.hypot(t.x||0,t.z||0):0,ue.speed>.08&&le.set(t.x/ue.speed,t.z/ue.speed),ue.known=!0)},pe=e=>{if(!ue.known)return;let t=Te.clamp(e||0,0,.1),n=ec.uFloraPlayer.value,r=ec.uFloraTrail.value;if(n.set(ue.position.x,ue.position.y,ue.position.z,3.2),r.y<-900||ue.position.distanceToSquared(se.set(r.x,r.y,r.z))>144)r.set(n.x,n.y,n.z,r.w);else{let e=1-Math.exp(-t/.9);r.set(r.x+(n.x-r.x)*e,r.y+(n.y-r.y)*e,r.z+(n.z-r.z)*e,r.w)}let i=1-Math.exp(-t/.35);ce.lerp(le,i),ce.lengthSq()<1e-4?ce.copy(le):ce.normalize();let a=Te.clamp(.55+ue.speed*.14,.55,1.6);de+=(a-de)*(1-Math.exp(-t/.6)),ec.uFloraPush.value.set(ce.x,ce.y,de),o.userData.interactionStrength=de};o.userData.setInteractor=fe,o.userData.interactionStrength=0,o.userData.stats=v;let me=O&&typeof window<`u`?$a(g):null;return{group:o,stats:v,uniforms:ec,update(e,t,n,r,i){ec.uFloraTime.value=e,fe(n,r),pe(t);let a=i?.position||n;if(a)for(let e of g){let t=e.box.distanceToPoint(se.copy(a)),n=t<e.cull;if(!e.far){e.near.visible=n;continue}let r=se.distanceTo(e.center)+e.radius;e.near.visible=n&&t<e.lod[1],e.far.visible=n&&r>e.lod[0]}oe(e)},setQuality(e){let t=e===`performance`||e===!1?.45:1;if(s!==t){s=t;for(let e of g){let t=Math.max(1,Math.round(e.total*s));e.near.count=t,e.far&&(e.far.count=t)}me?.repack()}},setCurrent(e,t,n=1){let r=Math.hypot(e,t)||1;ec.uFloraCurrent.value.set(e/r,t/r,n)},dispose(){me?.dispose();for(let e of g)e.near.dispose(),e.far?.dispose();ie.mesh.dispose();for(let e of _)e.dispose();o.removeFromParent()}}}let fl=(e,t,n=``)=>`${t}|${n}|${e}`;function pl(e){let t=3735928559,n=1103547991;for(let r=0;r<e.length;r+=1){let i=e.charCodeAt(r);t=Math.imul(t^i,2654435761),n=Math.imul(n^i,1597334677)}return t=Math.imul(t^t>>>16,2246822507)^Math.imul(n^n>>>13,3266489909),n=Math.imul(n^n>>>16,2246822507)^Math.imul(t^t>>>13,3266489909),`f${(n>>>0).toString(16).padStart(8,`0`)}${(t>>>0).toString(16).padStart(8,`0`)}${e.length.toString(16)}`}async function ml(e){if(globalThis.isSecureContext&&globalThis.crypto?.subtle)try{let t=await crypto.subtle.digest(`SHA-256`,new TextEncoder().encode(e));return Array.from(new Uint8Array(t),e=>e.toString(16).padStart(2,`0`)).join(``)}catch{}return pl(e)}function hl(e){let t=e.indexOf(`?`);if(t<0)return e;let n=e.slice(t+1).split(`&`).filter(e=>!/^(?:v|t)=/.test(e));return n.length?`${e.slice(0,t)}?${n.join(`&`)}`:e.slice(0,t)}let gl=e=>e.replace(/\/\/# sourceMappingURL=\S+/g,``).replace(/(["'])([^"'\s]*\?[^"'\s]*)\1/g,(e,t,n)=>`${t}${hl(n)}${t}`),_l=/\b(?:import|export)\s*(?:[\w$*{}\s,]+?\s*from\s*)?["']([^"']+)["']|\bimport\s*\(\s*["']([^"']+)["']\s*\)/g;async function vl(e,t){let n=new Map,r=[].concat(e);for(;r.length;){let e=[...new Set(r)].filter(e=>!n.has(e));r=[];for(let t of e)n.set(t,``);let i=await Promise.all(e.map(async e=>{let t=await fetch(e,{cache:`no-cache`});if(!t.ok)throw Error(`${t.status} ${e}`);return[e,await t.text()]}));for(let[e,a]of i){n.set(e,gl(a));for(let n of a.matchAll(_l)){let i;try{i=new URL(n[1]||n[2],e)}catch{continue}i.origin===t&&i.pathname.startsWith(`/src/`)&&r.push(i.href)}}}return{text:[...n].sort(([e],[t])=>e<t?-1:1).map(([e,t])=>`${hl(e)}\n${t}`).join(`
\0
`),count:n.size}}async function yl(e,t){let n=e?.code??``,r=0;if(e?.crawl){let i=await vl(e.crawl,t.origin);n=i.text,r=i.count}if(!n)throw Error(`no version source`);return{version:await ml(`loadtime-cache-1\nthree r185\n${t.pathname}${t.search}\n${n}`),sources:r}}function bl(e){return new Promise((t,n)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error)})}function xl(e){return new Promise((t,n)=>{e.oncomplete=()=>t(),e.onerror=()=>n(e.error),e.onabort=()=>n(e.error||Error(`abort`))})}function Sl(){return new Promise((e,t)=>{let n=indexedDB.open(`sxd-loadtime-cache`,1);n.onupgradeneeded=()=>{let e=n.result;e.objectStoreNames.contains(`blobs`)||e.createObjectStore(`blobs`,{keyPath:`id`}),e.objectStoreNames.contains(`meta`)||e.createObjectStore(`meta`,{keyPath:`id`})},n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error),n.onblocked=()=>t(Error(`blocked`))})}async function Cl(e,t){return await bl(e.transaction(`blobs`).objectStore(`blobs`).get(t))??null}function wl(e){let t=0,n=e=>{ArrayBuffer.isView(e)?t+=e.byteLength:Array.isArray(e)?e.forEach(n):e&&typeof e==`object`?Object.values(e).forEach(n):t+=typeof e==`string`?e.length*2:8};return n(e),t}function Tl(e,t,n,r){let i=wl(r);if(i>67108864)return Promise.resolve({bytes:i,evicted:0,skipped:!0});let a=e.transaction([`blobs`,`meta`],`readwrite`);return a.objectStore(`blobs`).put({id:t,fullKey:n,payload:r}),a.objectStore(`meta`).put({id:t,bytes:i,lastUsed:Date.now()}),xl(a).then(async()=>{let n=await bl(e.transaction(`meta`).objectStore(`meta`).getAll()),r=n.reduce((e,t)=>e+(t.bytes||0),0),a=[];for(let e of n.sort((e,t)=>e.lastUsed-t.lastUsed)){if(r<=67108864)break;e.id!==t&&(a.push(e.id),r-=e.bytes||0)}if(a.length){let t=e.transaction([`blobs`,`meta`],`readwrite`);for(let e of a)t.objectStore(`blobs`).delete(e),t.objectStore(`meta`).delete(e);await xl(t)}return{bytes:i,evicted:a.length}})}async function El(e,t){let n=e.transaction(`meta`,`readwrite`),r=n.objectStore(`meta`),i=await bl(r.get(t));i&&r.put({...i,lastUsed:Date.now()}),await xl(n)}let Dl=typeof performance<`u`?performance.now():0,Ol=null,kl=null,Al=new Map;function jl(e){return e.cache?(Ol??=Promise.all([yl(e.versionSource,e.page),Sl()]).then(([{version:e,sources:t},n])=>({db:n,version:e,sources:t,readyAt:Math.round(performance.now())})).catch(e=>(kl=String(e?.message||e),null)),Ol):Promise.resolve(null)}function Ml(e,t){return Al.has(t)||Al.set(t,Cl(e.db,t).catch(()=>null)),Al.get(t)}async function Nl(e){let{part:t,quality:n}=e,{avoid:r}=e,i=performance.now(),a=await jl(e),o=a?fl(a.version,t,t===`floor`?``:n):null;if(e.type===`prime`){o&&Ml(a,o);return}let s=o?await Ml(a,o):null,c=a&&t!==`floor`?fl(`last:${e.page.pathname}${e.page.search}`,t,n):null;if(e.speculative&&(r=s?.fullKey?JSON.parse(s.fullKey):(c?await Ml(a,c):null)?.payload?.avoid??null,self.postMessage({type:`plan`,part:t,fullKey:r?JSON.stringify(r):null,source:s?`cache`:r?`speculative`:`none`}),!r)){self.postMessage({ok:!0,source:`none`,entries:null});return}let l=JSON.stringify(t===`floor`?Ds():r),u=()=>({fullKey:l,version:a?.version??null,sources:a?.sources??0,cacheError:kl,timing:{timeOrigin:performance.timeOrigin,loadedAt:Math.round(Dl),receivedAt:Math.round(i),cacheAt:a?.readyAt??null,doneAt:Math.round(performance.now())}});if(s&&s.fullKey===l&&s.payload){let e=s.payload,n=Pl(e);self.postMessage({ok:!0,source:`cache`,[t===`floor`?`chunks`:`entries`]:e,...u()},n),await El(a.db,o).catch(()=>{});return}let d;d=t===`floor`?ks():xo(t===`flora`?()=>dl({quality:n,avoid:r}):()=>Rs({quality:n,avoid:r}));let f=o?Promise.all([Tl(a.db,o,l,d),c?Tl(a.db,c,``,{avoid:r}):null]).then(([e])=>e):null;if(self.postMessage({ok:!0,source:`worker`,[t===`floor`?`chunks`:`entries`]:d,...u()},Pl(d)),f){let e=await f.catch(e=>({error:String(e?.message||e)}));self.postMessage({type:`written`,part:t,...e})}}function Pl(e){let t=new Set;for(let n of e){n.data&&t.add(n.data.buffer);for(let e of[`position`,`normal`,`mask`])n[e]&&t.add(n[e].buffer)}return[...t]}if(typeof self<`u`){let e=Promise.resolve(),t=t=>{e=e.then(()=>Nl(t)).then(()=>{t.type!==`prime`&&self.close()},e=>{self.postMessage({ok:!1,error:String(e?.stack||e?.message||e)}),self.close()})};self.onmessage=e=>t(e.data||{});let n=typeof self.name==`string`?self.name.indexOf(``):-1;if(n>=0){let e=null;try{e=JSON.parse(self.name.slice(n+1))}catch{e=null}e&&t(e)}}})();