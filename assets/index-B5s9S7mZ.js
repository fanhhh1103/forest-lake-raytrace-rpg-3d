(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=new URL(`fish-0-vSUrZwSY.webp`,import.meta.url).href,t=new URL(`fish-1-r3tbAjg0.webp`,import.meta.url).href,n=new URL(`fish-2-DcIWZgZy.webp`,import.meta.url).href,r=new URL(`fish-3-D1feCGc0.webp`,import.meta.url).href,i=new URL(`fish-4-DPH7ndUY.webp`,import.meta.url).href,a=1e3,o=1001,s=1002,c=1006,l=1008,u=1009,d=1015,f=1023,p=2300,m=2301,h=2302,g=2303,_=2400,v=2401,y=2402,b=`srgb`,x=`srgb-linear`,S=`linear`,C=`srgb`,w=35044,T=2e3;function E(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function D(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function O(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var k={};function A(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function j(...e){e=A(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function M(...e){e=A(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function N(...e){let t=e.join(` `);t in k||(k[t]=!0,j(...e))}var P=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},F=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`);function I(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(F[e&255]+F[e>>8&255]+F[e>>16&255]+F[e>>24&255]+`-`+F[t&255]+F[t>>8&255]+`-`+F[t>>16&15|64]+F[t>>24&255]+`-`+F[n&63|128]+F[n>>8&255]+`-`+F[n>>16&255]+F[n>>24&255]+F[r&255]+F[r>>8&255]+F[r>>16&255]+F[r>>24&255]).toLowerCase()}function L(e,t,n){return Math.max(t,Math.min(n,e))}function ee(e,t){return(e%t+t)%t}function te(e,t,n){return(1-n)*e+n*t}function ne(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function re(e,t){if(t.constructor===Float32Array)return e;let n=ne(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ie(e,t){if(t.constructor===Float32Array)return e;let n=ne(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var R=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=L(this.x,e.x,t.x),this.y=L(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=L(this.x,e,t),this.y=L(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(L(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(L(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},z=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:j(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(L(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oe.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oe.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=L(this.x,e.x,t.x),this.y=L(this.y,e.y,t.y),this.z=L(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=L(this.x,e,t),this.y=L(this.y,e,t),this.z=L(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(L(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ae.copy(this).projectOnVector(e),this.sub(ae)}reflect(e){return this.sub(ae.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(L(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ae=new B,oe=new z,se=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return N(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ce.makeScale(e,t)),this}rotate(e){return N(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ce.makeRotation(-e)),this}translate(e,t){return N(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ce.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ce=new se,le=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ue=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function de(){let e={enabled:!0,workingColorSpace:x,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=pe(e.r),e.g=pe(e.g),e.b=pe(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=me(e.r),e.g=me(e.g),e.b=me(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?S:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[x]:{primaries:t,whitePoint:r,transfer:S,toXYZ:le,fromXYZ:ue,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:b},outputColorSpaceConfig:{drawingBufferColorSpace:b}},[b]:{primaries:t,whitePoint:r,transfer:C,toXYZ:le,fromXYZ:ue,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:b}}}),e}var fe=de();function pe(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function me(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var he,ge=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{he===void 0&&(he=O(`canvas`)),he.width=e.width,he.height=e.height;let t=he.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=he}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=O(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=pe(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(pe(t[e]/255)*255):t[e]=pe(t[e]);return{data:t,width:e.width,height:e.height}}return j(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},_e=0,ve=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_e++}),this.uuid=I(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ye(r[t].image)):e.push(ye(r[t]))}else e=ye(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ye(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ge.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(j(`Texture: Unable to serialize Texture.`),{})}var be=0,xe=new B,Se=class e extends P{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=o,i=o,a=c,s=l,d=f,p=u,m=e.DEFAULT_ANISOTROPY,h=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:be++}),this.uuid=I(),this.name=``,this.source=new ve(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xe).x}get height(){return this.source.getSize(xe).y}get depth(){return this.source.getSize(xe).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){j(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?j(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case a:e.x-=Math.floor(e.x);break;case o:e.x=e.x<0?0:1;break;case s:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case a:e.y-=Math.floor(e.y);break;case o:e.y=e.y<0?0:1;break;case s:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Se.DEFAULT_IMAGE=null,Se.DEFAULT_MAPPING=300,Se.DEFAULT_ANISOTROPY=1,class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=L(this.x,e.x,t.x),this.y=L(this.y,e.y,t.y),this.z=L(this.z,e.z,t.z),this.w=L(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=L(this.x,e,t),this.y=L(this.y,e,t),this.z=L(this.z,e,t),this.w=L(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(L(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var V=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ce.setFromMatrixColumn(e,0).length(),i=1/Ce.setFromMatrixColumn(e,1).length(),a=1/Ce.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Te,e,Ee)}lookAt(e,t,n){let r=this.elements;return ke.subVectors(e,t),ke.lengthSq()===0&&(ke.z=1),ke.normalize(),De.crossVectors(n,ke),De.lengthSq()===0&&(Math.abs(n.z)===1?ke.x+=1e-4:ke.z+=1e-4,ke.normalize(),De.crossVectors(n,ke)),De.normalize(),Oe.crossVectors(ke,De),r[0]=De.x,r[4]=Oe.x,r[8]=ke.x,r[1]=De.y,r[5]=Oe.y,r[9]=ke.y,r[2]=De.z,r[6]=Oe.z,r[10]=ke.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Ce.set(r[0],r[1],r[2]).length(),o=Ce.set(r[4],r[5],r[6]).length(),s=Ce.set(r[8],r[9],r[10]).length();i<0&&(a=-a),we.copy(this);let c=1/a,l=1/o,u=1/s;return we.elements[0]*=c,we.elements[1]*=c,we.elements[2]*=c,we.elements[4]*=l,we.elements[5]*=l,we.elements[6]*=l,we.elements[8]*=u,we.elements[9]*=u,we.elements[10]*=u,t.setFromRotationMatrix(we),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=T,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=T,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ce=new B,we=new V,Te=new B(0,0,0),Ee=new B(1,1,1),De=new B,Oe=new B,ke=new B,Ae=new V,je=new z,Me=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(L(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-L(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(L(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-L(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(L(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-L(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:j(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ae.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ae,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return je.setFromEuler(this),this.setFromQuaternion(je,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Me.DEFAULT_ORDER=`XYZ`;var Ne=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Pe=0,Fe=new B,Ie=new z,Le=new V,Re=new B,ze=new B,Be=new B,Ve=new z,He=new B(1,0,0),Ue=new B(0,1,0),We=new B(0,0,1),Ge={type:`added`},Ke={type:`removed`},qe={type:`childadded`,child:null},Je={type:`childremoved`,child:null},Ye=class e extends P{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pe++}),this.uuid=I(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new Me,r=new z,i=new B(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new V},normalMatrix:{value:new se}}),this.matrix=new V,this.matrixWorld=new V,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ne,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ie.setFromAxisAngle(e,t),this.quaternion.multiply(Ie),this}rotateOnWorldAxis(e,t){return Ie.setFromAxisAngle(e,t),this.quaternion.premultiply(Ie),this}rotateX(e){return this.rotateOnAxis(He,e)}rotateY(e){return this.rotateOnAxis(Ue,e)}rotateZ(e){return this.rotateOnAxis(We,e)}translateOnAxis(e,t){return Fe.copy(e).applyQuaternion(this.quaternion),this.position.add(Fe.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(He,e)}translateY(e){return this.translateOnAxis(Ue,e)}translateZ(e){return this.translateOnAxis(We,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Le.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Re.copy(e):Re.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ze.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Le.lookAt(ze,Re,this.up):Le.lookAt(Re,ze,this.up),this.quaternion.setFromRotationMatrix(Le),r&&(Le.extractRotation(r.matrixWorld),Ie.setFromRotationMatrix(Le),this.quaternion.premultiply(Ie.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(M(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ge),qe.child=e,this.dispatchEvent(qe),qe.child=null):M(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ke),Je.child=e,this.dispatchEvent(Je),Je.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Le.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Le.multiply(e.parent.matrixWorld)),e.applyMatrix4(Le),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ge),qe.child=e,this.dispatchEvent(qe),qe.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ze,e,Be),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ze,Ve,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Ye.DEFAULT_UP=new B(0,1,0),Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xe={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Ze={h:0,s:0,l:0},Qe={h:0,s:0,l:0};function $e(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=b){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,fe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=fe.workingColorSpace){return this.r=e,this.g=t,this.b=n,fe.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=fe.workingColorSpace){if(e=ee(e,1),t=L(t,0,1),n=L(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=$e(i,r,e+1/3),this.g=$e(i,r,e),this.b=$e(i,r,e-1/3)}return fe.colorSpaceToWorking(this,r),this}setStyle(e,t=b){function n(t){t!==void 0&&parseFloat(t)<1&&j(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:j(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);j(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=b){let n=Xe[e.toLowerCase()];return n===void 0?j(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pe(e.r),this.g=pe(e.g),this.b=pe(e.b),this}copyLinearToSRGB(e){return this.r=me(e.r),this.g=me(e.g),this.b=me(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=b){return fe.workingToColorSpace(tt.copy(this),e),Math.round(L(tt.r*255,0,255))*65536+Math.round(L(tt.g*255,0,255))*256+Math.round(L(tt.b*255,0,255))}getHexString(e=b){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=fe.workingColorSpace){fe.workingToColorSpace(tt.copy(this),t);let n=tt.r,r=tt.g,i=tt.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=fe.workingColorSpace){return fe.workingToColorSpace(tt.copy(this),t),e.r=tt.r,e.g=tt.g,e.b=tt.b,e}getStyle(e=b){fe.workingToColorSpace(tt.copy(this),e);let t=tt.r,n=tt.g,r=tt.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ze),this.setHSL(Ze.h+e,Ze.s+t,Ze.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ze),e.getHSL(Qe);let n=te(Ze.h,Qe.h,t),r=te(Ze.s,Qe.s,t),i=te(Ze.l,Qe.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tt=new et;et.NAMES=Xe;var nt=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(it.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(it.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=it.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,it):it.fromBufferAttribute(r,t),it.applyMatrix4(e.matrixWorld),this.expandByPoint(it);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),at.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),at.copy(e.boundingBox)),at.applyMatrix4(e.matrixWorld),this.union(at)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,it),it.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ft),pt.subVectors(this.max,ft),ot.subVectors(e.a,ft),st.subVectors(e.b,ft),ct.subVectors(e.c,ft),lt.subVectors(st,ot),ut.subVectors(ct,st),dt.subVectors(ot,ct);let t=[0,-lt.z,lt.y,0,-ut.z,ut.y,0,-dt.z,dt.y,lt.z,0,-lt.x,ut.z,0,-ut.x,dt.z,0,-dt.x,-lt.y,lt.x,0,-ut.y,ut.x,0,-dt.y,dt.x,0];return!gt(t,ot,st,ct,pt)||(t=[1,0,0,0,1,0,0,0,1],!gt(t,ot,st,ct,pt))?!1:(mt.crossVectors(lt,ut),t=[mt.x,mt.y,mt.z],gt(t,ot,st,ct,pt))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,it).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(it).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(rt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rt)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rt=[new B,new B,new B,new B,new B,new B,new B,new B],it=new B,at=new nt,ot=new B,st=new B,ct=new B,lt=new B,ut=new B,dt=new B,ft=new B,pt=new B,mt=new B,ht=new B;function gt(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ht.fromArray(e,a);let o=i.x*Math.abs(ht.x)+i.y*Math.abs(ht.y)+i.z*Math.abs(ht.z),s=t.dot(ht),c=n.dot(ht),l=r.dot(ht);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var H=new B,_t=new R,vt=0,yt=class extends P{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vt++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=w,this.updateRanges=[],this.gpuType=d,this.version=0,this._normalizationScale=e===void 0?void 0:ne(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXY(t,_t.x,_t.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)H.fromBufferAttribute(this,t),H.applyMatrix3(e),this.setXYZ(t,H.x,H.y,H.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)H.fromBufferAttribute(this,t),H.applyMatrix4(e),this.setXYZ(t,H.x,H.y,H.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)H.fromBufferAttribute(this,t),H.applyNormalMatrix(e),this.setXYZ(t,H.x,H.y,H.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)H.fromBufferAttribute(this,t),H.transformDirection(e),this.setXYZ(t,H.x,H.y,H.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?re(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ie(e,this.array):Math.round(e*t)}},bt=class extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},xt=class extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},St=class extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ct=new nt,wt=new B,Tt=new B,Et=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ct.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wt.subVectors(e,this.center);let t=wt.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(wt,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tt.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wt.copy(e.center).add(Tt)),this.expandByPoint(wt.copy(e.center).sub(Tt))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Dt=0,Ot=new V,kt=new Ye,At=new B,jt=new nt,Mt=new nt,Nt=new B,Pt=class e extends P{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dt++}),this.uuid=I(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(E(e)?xt:bt)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new se().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ot.makeRotationFromQuaternion(e),this.applyMatrix4(Ot),this}rotateX(e){return Ot.makeRotationX(e),this.applyMatrix4(Ot),this}rotateY(e){return Ot.makeRotationY(e),this.applyMatrix4(Ot),this}rotateZ(e){return Ot.makeRotationZ(e),this.applyMatrix4(Ot),this}translate(e,t,n){return Ot.makeTranslation(e,t,n),this.applyMatrix4(Ot),this}scale(e,t,n){return Ot.makeScale(e,t,n),this.applyMatrix4(Ot),this}lookAt(e){return kt.lookAt(e),kt.updateMatrix(),this.applyMatrix4(kt.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(At).negate(),this.translate(At.x,At.y,At.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new St(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&j(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)M(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];jt.setFromBufferAttribute(n),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,jt.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&M(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Et);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)M(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Mt.setFromBufferAttribute(n),this.morphTargetsRelative?(Nt.addVectors(jt.min,Mt.min),jt.expandByPoint(Nt),Nt.addVectors(jt.max,Mt.max),jt.expandByPoint(Nt)):(jt.expandByPoint(Mt.min),jt.expandByPoint(Mt.max))}jt.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Nt.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Nt));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Nt.fromBufferAttribute(a,t),o&&(At.fromBufferAttribute(e,t),Nt.add(At)),r=Math.max(r,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&M(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){M(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new yt(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new R,p=new R,m=new R,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new yt(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new yt(a,r,i)}if(this.index===null)return j(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ft=class e extends Pt{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new St(c,3)),this.setAttribute(`normal`,new St(l,3)),this.setAttribute(`uv`,new St(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},U=class e extends Pt{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new St(u,3)),this.setAttribute(`normal`,new St(d,3)),this.setAttribute(`uv`,new St(f,2));function _(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new R,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},It=class e extends U{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Lt=class e extends Pt{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new St(i,3)),this.setAttribute(`normal`,new St(i.slice(),3)),this.setAttribute(`uv`,new St(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new B,t=new B,n=new B,r=new B,o=new R,s=new R,c=new R;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Rt=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){j(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new R:new B);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],i=[],a=[],o=new B,s=new V;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(L(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(L(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},zt=class extends Rt{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new R){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Bt=class extends zt{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Vt(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Ht=new B,Ut=new B,Wt=new Vt,Gt=new Vt,Kt=new Vt,qt=class extends Rt{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Ut.subVectors(r[0],r[1]).add(r[0]),c=Ut);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Ht.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Ht),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Wt.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Gt.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Kt.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Wt.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Gt.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Kt.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Wt.calc(s),Gt.calc(s),Kt.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Jt(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Yt(e,t){let n=1-e;return n*n*t}function Xt(e,t){return 2*(1-e)*e*t}function Zt(e,t){return e*e*t}function Qt(e,t,n,r){return Yt(e,t)+Xt(e,n)+Zt(e,r)}function $t(e,t){let n=1-e;return n*n*n*t}function en(e,t){let n=1-e;return 3*n*n*e*t}function tn(e,t){return 3*(1-e)*e*e*t}function nn(e,t){return e*e*e*t}function rn(e,t,n,r,i){return $t(e,t)+en(e,n)+tn(e,r)+nn(e,i)}var an=class extends Rt{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(rn(e,r.x,i.x,a.x,o.x),rn(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},on=class extends Rt{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(rn(e,r.x,i.x,a.x,o.x),rn(e,r.y,i.y,a.y,o.y),rn(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sn=class extends Rt{constructor(e=new R,t=new R){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cn=class extends Rt{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ln=class extends Rt{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Qt(e,r.x,i.x,a.x),Qt(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},un=class extends Rt{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Qt(e,r.x,i.x,a.x),Qt(e,r.y,i.y,a.y),Qt(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dn=class extends Rt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new R){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Jt(o,s.x,c.x,l.x,u.x),Jt(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this}},fn=Object.freeze({__proto__:null,ArcCurve:Bt,CatmullRomCurve3:qt,CubicBezierCurve:an,CubicBezierCurve3:on,EllipseCurve:zt,LineCurve:sn,LineCurve3:cn,QuadraticBezierCurve:ln,QuadraticBezierCurve3:un,SplineCurve:dn}),pn=class extends Rt{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new fn[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new fn[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},mn=class extends pn{constructor(e){super(),this.type=`Path`,this.currentPoint=new R,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new sn(this.currentPoint.clone(),new R(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ln(this.currentPoint.clone(),new R(e,t),new R(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new an(this.currentPoint.clone(),new R(e,t),new R(n,r),new R(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new dn([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new zt(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},hn=class extends mn{constructor(e){super(e),this.uuid=I(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new mn().fromJSON(n))}return this}};function gn(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=_n(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=wn(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return yn(a,o,n,s,c,l,0),o}function _n(e,t,n,r,i){let a;if(i===qn(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Wn(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Wn(i/r|0,e[i],e[i+1],a);return a&&In(a,a.next)&&(Gn(a),a=a.next),a}function vn(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(In(n,n.next)||W(n.prev,n,n.next)===0)){if(Gn(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function yn(e,t,n,r,i,a,o){if(!e)return;!o&&a&&kn(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?xn(e,r,i,a):bn(e))t.push(c.i,e.i,l.i),Gn(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Sn(vn(e),t),yn(e,t,n,r,i,a,2)):o===2&&Cn(e,t,n,r,i,a):yn(vn(e),t,n,r,i,a,1);break}}}function bn(e){let t=e.prev,n=e,r=e.next;if(W(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Pn(i,s,a,c,o,l,m.x,m.y)&&W(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function xn(e,t,n,r){let i=e.prev,a=e,o=e.next;if(W(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=jn(p,m,t,n,r),v=jn(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Pn(s,u,c,d,l,f,y.x,y.y)&&W(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Pn(s,u,c,d,l,f,b.x,b.y)&&W(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Pn(s,u,c,d,l,f,y.x,y.y)&&W(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Pn(s,u,c,d,l,f,b.x,b.y)&&W(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Sn(e,t){let n=e;do{let r=n.prev,i=n.next.next;!In(r,i)&&Ln(r,n,n.next,i)&&Vn(r,i)&&Vn(i,r)&&(t.push(r.i,n.i,i.i),Gn(n),Gn(n.next),n=e=i),n=n.next}while(n!==e);return vn(n)}function Cn(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Fn(o,e)){let s=Un(o,e);o=vn(o,o.next),s=vn(s,s.next),yn(o,t,n,r,i,a,0),yn(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function wn(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=_n(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Mn(o))}i.sort(Tn);for(let e=0;e<i.length;e++)n=En(i[e],n);return n}function Tn(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function En(e,t){let n=Dn(e,t);if(!n)return t;let r=Un(n,e);return vn(r,r.next),vn(n,n.next)}function Dn(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(In(e,n))return n;do{if(In(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Nn(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Vn(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&On(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function On(e,t){return W(e.prev,e,t.prev)<0&&W(t.next,e,e.next)<0}function kn(e,t,n,r){let i=e;do i.z===0&&(i.z=jn(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,An(i)}function An(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function jn(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Mn(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Nn(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Pn(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Nn(e,t,n,r,i,a,o,s)}function Fn(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Bn(e,t)&&(Vn(e,t)&&Vn(t,e)&&Hn(e,t)&&(W(e.prev,e,t.prev)||W(e,t.prev,t))||In(e,t)&&W(e.prev,e,e.next)>0&&W(t.prev,t,t.next)>0)}function W(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function In(e,t){return e.x===t.x&&e.y===t.y}function Ln(e,t,n,r){let i=zn(W(e,t,n)),a=zn(W(e,t,r)),o=zn(W(n,r,e)),s=zn(W(n,r,t));return!!(i!==a&&o!==s||i===0&&Rn(e,n,t)||a===0&&Rn(e,r,t)||o===0&&Rn(n,e,r)||s===0&&Rn(n,t,r))}function Rn(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function zn(e){return e>0?1:e<0?-1:0}function Bn(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Ln(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Vn(e,t){return W(e.prev,e,e.next)<0?W(e,t,e.next)>=0&&W(e,e.prev,t)>=0:W(e,t,e.prev)<0||W(e,e.next,t)<0}function Hn(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Un(e,t){let n=Kn(e.i,e.x,e.y),r=Kn(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Wn(e,t,n,r){let i=Kn(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Gn(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Kn(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qn(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Jn=class{static triangulate(e,t,n=2){return gn(e,t,n)}},Yn=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Xn(e),Zn(n,e);let a=e.length;t.forEach(Xn);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Zn(n,t[e]);let o=Jn.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Xn(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Zn(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Qn=class e extends Pt{constructor(e=new hn([new R(.5,.5),new R(-.5,.5),new R(-.5,-.5),new R(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new St(r,3)),this.setAttribute(`uv`,new St(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?$n:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new B,b=new B,x=new B}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Yn.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Yn.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||M(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new R(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new R(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let N=[],P,F=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];P=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),P[e]=A(t[e],t[r],t[i]);N.push(P),F=F.concat(P)}let I;if(p===0)I=Yn.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ie(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];P=N[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],P[e],a);ie(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}I=Yn.triangulateShape(e,t)}let L=I.length,ee=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],F[e],ee):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ie(x.x,x.y,x.z)):ie(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],F[t],ee):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ie(x.x,x.y,x.z)):ie(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ie(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];P=N[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],P[e],r);_?ie(i.x,i.y+g[s-1].y,g[s-1].x+n):ie(i.x,i.y,c+n)}}}te(),ne();function te(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<L;e++){let n=I[e];z(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<L;e++){let n=I[e];z(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<L;e++){let t=I[e];z(t[2],t[1],t[0])}for(let e=0;e<L;e++){let t=I[e];z(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ne(){let e=r.length/3,t=0;re(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];re(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function re(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ae(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ie(e,t,n){a.push(e),a.push(t),a.push(n)}function z(e,t,i){oe(e),oe(t),oe(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);se(o[0]),se(o[1]),se(o[2])}function ae(e,t,i,a){oe(e),oe(t),oe(a),oe(t),oe(i),oe(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);se(s[0]),se(s[1]),se(s[3]),se(s[1]),se(s[2]),se(s[3])}function oe(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function se(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return er(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new fn[i.type]().fromJSON(i)),new e(r,t.options)}},$n={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new R(a,o),new R(s,c),new R(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new R(o,1-c),new R(l,1-d),new R(f,1-m),new R(h,1-_)]:[new R(s,1-c),new R(u,1-d),new R(p,1-m),new R(g,1-_)]}};function er(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var tr=class e extends Lt{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},nr=class e extends Pt{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new St(p,3)),this.setAttribute(`normal`,new St(m,3)),this.setAttribute(`uv`,new St(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},rr=class e extends Pt{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new B,f=new B,p=new B;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new St(c,3)),this.setAttribute(`normal`,new St(l,3)),this.setAttribute(`uv`,new St(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ir(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ar(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var or=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},sr=class extends or{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_,endingEnd:_}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case v:i=e,o=2*t-n;break;case y:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case v:a=e,s=2*n-t;break;case y:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},cr=class extends or{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},lr=class extends or{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ur=class extends or{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=pr(n,t,g,y,r);i[p]=dr(x,o,_,b,m)}return i}};function dr(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function fr(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function pr(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=dr(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=fr(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var mr=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ir(t,this.TimeBufferType),this.values=ir(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ir(e.times,Array),values:ir(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ar(e.settings)&&(n.settings={inTangents:ir(e.settings.inTangents,Array),outTangents:ir(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ur(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case p:t=this.InterpolantFactoryMethodDiscrete;break;case m:t=this.InterpolantFactoryMethodLinear;break;case h:t=this.InterpolantFactoryMethodSmooth;break;case g:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return j(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return p;case this.InterpolantFactoryMethodLinear:return m;case this.InterpolantFactoryMethodSmooth:return h;case this.InterpolantFactoryMethodBezier:return g}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ar(this.settings)&&(hr(this.settings.inTangents,e),hr(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ar(this.settings)&&(gr(this.settings.inTangents,e),gr(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(M(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(M(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){M(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){M(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&D(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){M(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===h,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ar(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function hr(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function gr(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}mr.prototype.ValueTypeName=``,mr.prototype.TimeBufferType=Float32Array,mr.prototype.ValueBufferType=Float32Array,mr.prototype.DefaultInterpolation=m;var _r=class extends mr{constructor(e,t,n){super(e,t,n)}};_r.prototype.ValueTypeName=`bool`,_r.prototype.ValueBufferType=Array,_r.prototype.DefaultInterpolation=p,_r.prototype.InterpolantFactoryMethodLinear=void 0,_r.prototype.InterpolantFactoryMethodSmooth=void 0;var vr=class extends mr{constructor(e,t,n,r){super(e,t,n,r)}};vr.prototype.ValueTypeName=`color`;var yr=class extends mr{constructor(e,t,n,r){super(e,t,n,r)}};yr.prototype.ValueTypeName=`number`;var br=class extends or{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)z.slerpFlat(i,0,a,c-o,a,c,s);return i}},xr=class extends mr{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new br(this.times,this.values,this.getValueSize(),e)}};xr.prototype.ValueTypeName=`quaternion`,xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Sr=class extends mr{constructor(e,t,n){super(e,t,n)}};Sr.prototype.ValueTypeName=`string`,Sr.prototype.ValueBufferType=Array,Sr.prototype.DefaultInterpolation=p,Sr.prototype.InterpolantFactoryMethodLinear=void 0,Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Cr=class extends mr{constructor(e,t,n,r){super(e,t,n,r)}};Cr.prototype.ValueTypeName=`vector`;var wr=`\\[\\]\\.:\\/`,Tr=RegExp(`[\\[\\]\\.:\\/]`,`g`),Er=`[^\\[\\]\\.:\\/]`,Dr=`[^`+wr.replace(`\\.`,``)+`]`,Or=`((?:WC+[\\/:])*)`.replace(`WC`,Er),kr=`(WCOD+)?`.replace(`WCOD`,Dr),Ar=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Er),jr=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Er),Mr=RegExp(`^`+Or+kr+Ar+jr+`$`),Nr=[`material`,`materials`,`bones`,`map`],Pr=class{constructor(e,t,n){let r=n||G.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},G=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Tr,``)}static parseTrackName(e){let t=Mr.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Nr.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){j(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){M(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){M(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){M(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){M(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){M(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){M(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){M(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){M(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){M(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){M(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};G.Composite=Pr,G.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},G.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},G.prototype.GetterByBindingType=[G.prototype._getValue_direct,G.prototype._getValue_array,G.prototype._getValue_arrayElement,G.prototype._getValue_toArray],G.prototype.SetterByBindingTypeAndVersioning=[[G.prototype._setValue_direct,G.prototype._setValue_direct_setNeedsUpdate,G.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[G.prototype._setValue_array,G.prototype._setValue_array_setNeedsUpdate,G.prototype._setValue_array_setMatrixWorldNeedsUpdate],[G.prototype._setValue_arrayElement,G.prototype._setValue_arrayElement_setNeedsUpdate,G.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[G.prototype._setValue_fromArray,G.prototype._setValue_fromArray_setNeedsUpdate,G.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?j(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);async function Fr(){let e=await navigator.gpu?.requestAdapter({powerPreference:`high-performance`});if(!e)throw Error(`无法打开湖面，请用新版 Chrome 并开启硬件加速。`);let{maxTextureDimension2D:t,maxBufferSize:n,maxStorageBufferBindingSize:r,maxSampledTexturesPerShaderStage:i}=e.limits;if(i<17)throw Error(`这台设备的显卡接口太旧，画不了光追湖面，请换一台电脑或新版浏览器。`);let a=await e.requestDevice({requiredFeatures:[`timestamp-query`,`float32-filterable`].filter(t=>e.features.has(t)),requiredLimits:{maxTextureDimension2D:t,maxBufferSize:n,maxStorageBufferBindingSize:r,maxSampledTexturesPerShaderStage:i}});return a.addEventListener(`uncapturederror`,({error:e})=>console.error(e.message)),a}function Ir(e,t,n){let r=e.createBuffer({size:Math.max(32,t.byteLength),usage:n|GPUBufferUsage.COPY_DST});try{e.queue.writeBuffer(r,0,t)}catch(e){throw r.destroy(),e}return r}function Lr(e,t,n,r){let i=e.createShaderModule({code:t});return e.createComputePipelineAsync({layout:`auto`,compute:{module:i,constants:n,entryPoint:r}})}function K(e,t,n,r=0){let i=n.flatMap((e,t)=>e?e instanceof GPUBuffer?{binding:t,resource:{buffer:e}}:e instanceof GPUTexture?{binding:t,resource:e.createView()}:{binding:t,resource:e}:[]);return e.createBindGroup({layout:t.getBindGroupLayout(r),entries:i})}var Rr=class{milliseconds=0;constructor(e){e.features.has(`timestamp-query`)&&(this.queries=e.createQuerySet({type:`timestamp`,count:2}),this.resolved=e.createBuffer({size:16,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),this.readback=e.createBuffer({size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}))}get begin(){return this.queries&&{querySet:this.queries,beginningOfPassWriteIndex:0}}get end(){return this.queries&&{querySet:this.queries,endOfPassWriteIndex:1}}get whole(){return this.queries&&{...this.begin,...this.end}}resolve(e){return!this.queries||this.readback.mapState!==`unmapped`?!1:(e.resolveQuerySet(this.queries,0,2,this.resolved,0),e.copyBufferToBuffer(this.resolved,0,this.readback,0,16),!0)}async read(){await this.readback.mapAsync(GPUMapMode.READ);let[e,t]=new BigUint64Array(this.readback.getMappedRange());this.readback.unmap(),t>e&&(this.milliseconds+=(Number(t-e)/1e6-this.milliseconds)*.1)}},zr=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2];function Br(e,t){let[n,r,i,a]=[Math.sin(e),Math.cos(e),Math.sin(t),Math.cos(t)];return{right:[r,0,-n],up:[-n*i,a,-r*i],toEye:[n*a,i,r*a]}}var Vr=class{target=[0,0,0];yaw=0;pitch=.6;distance=28;fov=.56;get basis(){return Br(this.yaw,this.pitch)}toGround([e,t]){let[n,r]=[Math.sin(this.yaw),Math.cos(this.yaw)];return[r*e-n*t,-n*e-r*t]}project(e,t){let n=this.basis,{target:r,distance:i}=this,a=r.map((e,t)=>e+n.toEye[t]*i),o=t/2/Math.tan(this.fov/2);return{...n,eye:a,focal:o,width:e,height:t,distance:i,target:[...r],tanX:e/2/o,tanY:t/2/o,near:Math.max(.12,Math.min(.4,i*.03),i-130)}}};function Hr({right:e,up:t,toEye:n,eye:r,focal:i,width:a,height:o},s){let c=s.map((e,t)=>e-r[t]),l=-zr(c,n),u=i/Math.max(l,.001);return[a/2+zr(c,e)*u,o/2-zr(c,t)*u,l]}var Ur=class e{constructor(e,t){let n=e.skins[0],r=n.joints.map(t=>e.nodes[t]),i=n.joints.map(t=>n.joints.findIndex(n=>e.nodes[n].children?.includes(t))),a=[];for(;a.length<r.length;)r.forEach((e,t)=>{!a.includes(t)&&(i[t]<0||a.includes(i[t]))&&a.push(t)});let o=t(n.inverseBindMatrices);this.names=a.map(e=>r[e].name),this.parents=a.map(e=>a.indexOf(i[e])),this.rest={translation:Float32Array.from(a.flatMap(e=>r[e].translation??[0,0,0])),rotation:Float32Array.from(a.flatMap(e=>r[e].rotation??[0,0,0,1]))},this.local={translation:this.rest.translation.slice(),rotation:this.rest.rotation.slice()},this.world=new Float32Array(a.length*16),this.matrices=new Float32Array(a.length*16),this.unbind=Float32Array.from(a.flatMap(e=>[...o.subarray(e*16,e*16+16)])),this.usual=this.sizesFor(),this.clips=Object.fromEntries((e.animations??[]).map(n=>[n.name,this.#e(n,e,t)]))}static restore({names:t,parents:n,clips:r},i){let a=Object.create(e.prototype),o={translation:i(`restTranslation`),rotation:i(`restRotation`)};return Object.assign(a,{names:t,parents:n,rest:o,unbind:i(`unbind`),local:{translation:o.translation.slice(),rotation:o.rotation.slice()},world:new Float32Array(t.length*16),matrices:new Float32Array(t.length*16),clips:Object.fromEntries(r.map(({name:e,seconds:t,tracks:n})=>[e,{seconds:t,tracks:n.map(({joint:e,path:t,times:n,values:r})=>({joint:e,path:t,times:i(`keys`).subarray(...n),values:i(`keys`).subarray(...r)}))}])),usual:a.sizesFor.call({names:t})})}#e({channels:e,samplers:t},n,r){let i=e.filter(({target:e})=>e.path!==`scale`).map(({sampler:e,target:i})=>({joint:this.names.indexOf(n.nodes[i.node].name),path:i.path,times:r(t[e].input),values:r(t[e].output)}));for(let{path:e,values:t}of i)if(e===`rotation`)for(let e=4;e<t.length;e+=4){let n=0;for(let r=0;r<4;r++)n+=t[e-4+r]*t[e+r];if(n<0)for(let n=0;n<4;n++)t[e+n]=-t[e+n]}return{seconds:Math.max(...i.map(({times:e})=>e.at(-1))),tracks:i}}pose(e,t,n=this.usual,r){let{local:i,world:a,matrices:o}=this;i.translation.set(this.rest.translation),i.rotation.set(this.rest.rotation);let s=0;for(let{clip:t,phase:n,weight:r}of e){if(r<.001)continue;s+=r;let{seconds:e,tracks:a}=this.clips[t];for(let t of a)Gr(i[t.path],t,(n-Math.floor(n))*e,r/s)}this.gesture?.(i.rotation);for(let e=0;e<this.names.length;e++){let r=this.parents[e],s=i.translation,c=r<0?1:n.width[r],l=r<0?n.legs:n.length[r];s[e*3]*=c,s[e*3+1]*=l,s[e*3+2]*=c,r<0&&(s[e*3+1]+=n.lift),Kr(o,e*16,s,e*3,i.rotation,e*4),Jr(a,e*16,r<0?t:a,Math.max(0,r)*16,o,e*16)}r?.fitFeet?.(this,t,n.legs),r?.pose(this,t,n);for(let e=0;e<this.names.length;e++)qr(a,e*16,n.width[e],n.length[e]),Jr(o,e*16,a,e*16,this.unbind,e*16);return o}sizesFor({legs:e=1,torso:t=1,arms:n=1,head:r=1,shoulders:i=1,girth:a=1,limbs:o=1}={}){if(this.names.includes(`Tail`)&&this.names.includes(`Hips`)){let e=()=>new Float32Array(this.names.length).fill(1);return{width:e(),length:e(),lift:0,legs:1}}let s=[[/^(hips|spine|chest)/,t,a],[/^shoulder/,i,t],[/^(upperarm|forearm)/,n,o],[/^(hand|fingers|tips)/,n,n],[/^neck/,t,o],[/^head/,r,r],[/^(thigh|shin)/,e,o],[/^(foot|toe)/,e,e]],c=this.names.map(e=>s.find(([t])=>t.test(e))),l=this.rest.translation[this.names.indexOf(`thigh.L`)*3+1];return{length:Float32Array.from(c,([,e])=>e),width:Float32Array.from(c,([,,e])=>e),legs:e,lift:(e-t)*l}}},Wr=new Float32Array(4);function Gr(e,{joint:t,path:n,times:r,values:i},a,o){let s=0,c=r.length-1;for(;c-s>1;){let e=s+c>>1;r[e]<=a?s=e:c=e}let l=c>s?Math.min(1,Math.max(0,(a-r[s])/(r[c]-r[s]))):0,u=n===`rotation`?4:3,d=t*u,f=0;for(let t=0;t<u;t++)Wr[t]=i[s*u+t]*(1-l)+i[c*u+t]*l,f+=e[d+t]*Wr[t];let p=n===`rotation`&&f<0?-1:1;for(let t=0;t<u;t++)e[d+t]+=(Wr[t]*p-e[d+t])*o}function Kr(e,t,n,r,i,a){let o=i[a],s=i[a+1],c=i[a+2],l=i[a+3],u=2/(o*o+s*s+c*c+l*l);e[t]=1-u*(s*s+c*c),e[t+1]=u*(o*s+c*l),e[t+2]=u*(o*c-s*l),e[t+3]=0,e[t+4]=u*(o*s-c*l),e[t+5]=1-u*(o*o+c*c),e[t+6]=u*(s*c+o*l),e[t+7]=0,e[t+8]=u*(o*c+s*l),e[t+9]=u*(s*c-o*l),e[t+10]=1-u*(o*o+s*s),e[t+11]=0;for(let i=0;i<3;i++)e[t+12+i]=n[r+i];e[t+15]=1}function qr(e,t,n,r){for(let i=0;i<3;i++)e[t+i]*=n,e[t+4+i]*=r,e[t+8+i]*=n}function Jr(e,t,n,r,i,a){for(let o=0;o<16;o+=4)for(let s=0;s<4;s++){let c=0;for(let e=0;e<4;e++)c+=n[r+e*4+s]*i[a+o+e];e[t+o+s]=c}}var Yr=`// Everything that moves: the girls, the tackle, the fish, coins and signs. All of it is drawn afresh every
// frame as solid meshes, once for the eye, once for the mirror of the lake and once for the sun.
// Expects view.wgsl.

// The alpha channel of the RGB10A2 normal carries the kind of surface.
const PLAIN = 0u;
const GLOWING = 1u; // its strength is in the alpha of the albedo
const CLOTH = 2u;
const METAL = 3u;

struct Thing {
  joint: u32, // the first of its joints
  kind: u32, // 0 for the girls, 1 for props whose texture coordinate names a finish
  floorY: f32, // nothing of it sinks below
  shine: f32,
  tint: vec4f,
}

const SUN_RANGE = 2.4; // depth of the shadow map, in half widths

// Place in the shadow map: -1 to 1 across, and the distance toward the sun in metres.
fn sunPlace(p: vec3f) -> vec3f {
  return transpose(basisAround(view.sunDirection)) * (p - view.crowd.xyz) * vec3f(vec2f(1.0 / view.crowd.w), 1.0);
}

// Whether the sun gets past what a texel of the shadow map holds. An empty texel stops nothing.
fn sunPasses(depth: f32, height: f32) -> f32 {
  return select(0.0, 1.0, depth >= 1.0 || (0.5 - depth) * SUN_RANGE * view.crowd.w < height + 0.025);
}
`,Xr=`// Draws what moves. Expects view.wgsl and crowd.wgsl.

@group(0) @binding(0) var<uniform> view: View;
@group(0) @binding(1) var<storage, read> things: array<Thing>;
@group(0) @binding(2) var<storage, read> joints: array<mat4x4f>;

@group(1) @binding(0) var coat: texture_2d<f32>;
@group(1) @binding(1) var coatSampler: sampler;

struct Vertex {
  @builtin(instance_index) thing: u32,
  @location(0) position: vec3f,
  @location(1) normal: vec4f,
  @location(2) colour: vec4f, // roughness in alpha
  @location(3) uv: vec2f, // of the coat, or a finish and a second number
  @location(4) joint: vec4u,
  @location(5) weight: vec4f,
}

struct Drawn {
  @builtin(position) clip: vec4f,
  @location(0) normal: vec3f,
  @location(1) colour: vec4f,
  @location(2) uv: vec2f,
  @location(3) point: vec3f,
  @location(4) rest: vec3f,
  @location(5) @interpolate(flat) thing: u32,
}

fn posed(v: Vertex) -> Drawn {
  let thing = things[v.thing];
  let total = max(dot(v.weight, vec4f(1.0)), 1e-4);
  var m = joints[thing.joint + v.joint.x] * (v.weight.x / total);
  for (var i = 1; i < 4; i++) {
    if (v.weight[i] > 0.0) { m += joints[thing.joint + v.joint[i]] * (v.weight[i] / total); }
  }
  var p = (m * vec4f(v.position, 1.0)).xyz;
  p.y = max(p.y, thing.floorY);
  return Drawn(vec4f(), (m * vec4f(v.normal.xyz, 0.0)).xyz, v.colour, v.uv, p, v.position, v.thing);
}

@vertex
fn seenByCamera(v: Vertex) -> Drawn {
  var out = posed(v);
  out.clip = steadyPosition(out.point);
  return out;
}

@vertex
fn seenByLake(v: Vertex) -> Drawn {
  var out = posed(v);
  out.clip = steadyPosition(vec3f(out.point.x, 2.0 * view.lake.x - out.point.y, out.point.z));
  return out;
}

@vertex
fn seenBySun(v: Vertex) -> Drawn {
  var out = posed(v);
  let place = sunPlace(out.point);
  out.clip = vec4f(place.xy, 0.5 - place.z / (SUN_RANGE * view.crowd.w), 1.0);
  return out;
}

fn luck(n: f32) -> vec2f {
  let bits = scramble(u32(n));
  return vec2f(f32(bits & 0xffffu), f32(bits >> 16u)) / 65535.0;
}

// How visible a pattern is when its threads are this many samples wide. Finer ones would shimmer.
fn visible(width: vec2f) -> f32 {
  let coarse = 1.0 - smoothstep(vec2f(0.16), vec2f(0.62), width);
  return coarse.x * coarse.y;
}

// Threads that pass over and under each other, from -1 to 1.
fn weave(uv: vec2f, width: vec2f) -> f32 {
  let thread = 1.0 - 4.0 * abs(fract(uv) - 0.5);
  let over = select(1.0, -1.0, (i32(floor(uv.x)) + i32(floor(uv.y))) % 2 == 0);
  return over * (thread.x - thread.y) * 0.5 * visible(width);
}

// Uneven yarn, dye and wear: smooth noise from -1 to 1.
fn mottle(uv: vec2f, width: vec2f) -> f32 {
  let cell = floor(uv);
  let f = smoothstep(vec2f(0.0), vec2f(1.0), uv - cell);
  let row = vec2f(cell.y, cell.y + 1.0) * 4099.0 + cell.x + 1e6;
  let low = mix(luck(row.x).x, luck(row.x + 1.0).x, f.x);
  let high = mix(luck(row.y).x, luck(row.y + 1.0).x, f.x);
  return (mix(low, high, f.y) * 2.0 - 1.0) * visible(width);
}

struct Seen {
  @location(0) albedo: vec4f, // square-root encoded, roughness or glow in alpha
  @location(1) normal: vec4f,
}

struct Skin { colour: vec3f, normal: vec3f, roughness: f32, kind: u32 }

// Wool yarn of about two millimetres, spun and dyed by hand. No gloss anywhere on the girls.
fn cloth(colour: vec3f, normal: vec3f, rest: vec3f, roughness: f32) -> Skin {
  let uv = vec2f(rest.x + rest.z * 0.76, rest.y + rest.x * 0.19);
  let width = fwidth(uv);
  let yarn = weave(uv * 520.0, width * 520.0);
  let slub = mottle(uv * vec2f(40.0, 300.0), width * vec2f(40.0, 300.0));
  let dye = mottle(uv * 19.0, width * 19.0) + 0.6 * mottle(uv * 47.0, width * 47.0);
  let dyed = colour * (1.0 + 0.16 * yarn + 0.09 * slub + 0.07 * dye);
  return Skin(dyed, normal, clamp(roughness + 0.06 * yarn, 0.72, 1.0), CLOTH);
}

// Overlapping scales, laid out on the flanks. Each one tilts a little and has a bright rim.
fn scales(colour: vec3f, normal: vec3f, rest: vec3f, turn: vec3f) -> Skin {
  let uv = vec2f(rest.x * 25.0, rest.y * 29.0 + abs(rest.z) * 14.0);
  let width = fwidth(uv);
  let shown = visible(width * 0.8) * smoothstep(0.62, 0.5, rest.x) * smoothstep(-0.98, -0.9, rest.x);
  let row = floor(uv.y);
  let shifted = vec2f(uv.x + 0.5 * (row - 2.0 * floor(row * 0.5)), uv.y);
  let q = fract(shifted) - vec2f(0.5, 0.0);
  let away = length(vec2f(q.x, q.y * 0.86));
  let rim = smoothstep(0.62, 0.5, away) - smoothstep(0.5, 0.36, away);
  let luster = luck(floor(shifted.x) * 57.0 + row * 131.0 + 40000.0).x;
  let tone = 1.0 + shown * (0.3 * rim - 0.16 * smoothstep(0.5, 0.85, away) + 0.16 * (luster - 0.5));
  let bent = normalize(normal + turn * (q.x * 0.34 * shown));
  return Skin(colour * tone, bent, mix(0.42, 0.3, shown * luster), PLAIN);
}

fn finished(in: Drawn, normal: vec3f) -> Skin {
  let colour = in.colour.rgb;
  let tag = u32(in.uv.x + 0.01);
  let rest = in.rest;
  switch (tag) {
    case 10u: { return Skin(colour, normal, 0.35, GLOWING); }
    case 12u: { return Skin(colour, normal, 0.26, METAL); }
    case 30u, 31u, 32u, 33u: { return scales(colour, normal, rest, normalize(dpdx(in.point) * dpdx(rest.x) + dpdy(in.point) * dpdy(rest.x) + normal * 1e-4)); }
    case 34u: { // the shell of a crayfish: fine pits
      let uv = rest.xy * 90.0 + rest.z * 40.0;
      return Skin(colour * (1.0 + 0.12 * mottle(uv, fwidth(uv))), normal, 0.4, PLAIN);
    }
    case 4u: { // painted or bare wood
      let uv = vec2f(rest.x + 0.7 * rest.z, rest.y) * vec2f(150.0, 9.0);
      return Skin(colour * (1.0 + 0.2 * mottle(uv, fwidth(uv))), normal, 0.66, PLAIN);
    }
    case 40u: { // cork
      let uv = vec2f(rest.x + rest.z, rest.y) * 210.0;
      let pits = mottle(uv, fwidth(uv));
      return Skin(colour * (1.0 - 0.34 * smoothstep(0.3, 0.8, pits) + 0.08 * pits), normal, 0.9, PLAIN);
    }
    case 41u: { // wound carbon under a satin coat
      let uv = vec2f(atan2(rest.x, rest.z) * 5.0 + rest.y * 90.0, rest.y * 110.0);
      let fibre = weave(uv, fwidth(uv));
      return Skin(colour * (1.0 + 0.5 * fibre), normal, 0.36, PLAIN);
    }
    case 42u: { // bamboo
      let uv = vec2f(atan2(rest.x, rest.z) * 9.0, rest.y * 13.0);
      return Skin(colour * (1.0 + 0.1 * mottle(uv, fwidth(uv))), normal, 0.55, PLAIN);
    }
    case 39u: { return Skin(colour, normal, 0.38, PLAIN); } // lacquer
    case 45u: { return Skin(colour, normal, 0.3, PLAIN); } // line
    case 47u: { // the skin between the rays of a fin lets light through
      return Skin(colour, normal, 0.8, CLOTH);
    }
    default: { return Skin(colour, normal, 0.62, PLAIN); }
  }
}

@fragment
fn drawThing(in: Drawn) -> Seen {
  let thing = things[in.thing];
  let texel = textureSample(coat, coatSampler, vec2f(in.uv.x, 1.0 - in.uv.y)).rgb;
  var normal = normalize(in.normal);
  if (dot(normal, eyeward(in.point)) < 0.0) { normal = -normal; } // thin things have two sides
  let made = finished(in, normal);
  let worn = cloth(texel, normal, in.rest, in.colour.a);
  let isGirl = thing.kind == 0u;
  let colour = clamp(select(made.colour, worn.colour, isGirl) * thing.tint.rgb, vec3f(0.0), vec3f(1.0));
  let kind = select(made.kind, worn.kind, isGirl);
  let roughness = select(made.roughness, worn.roughness, isGirl);
  return Seen(vec4f(sqrt(colour), clamp(roughness + thing.shine, 0.0, 1.0)), vec4f(select(made.normal, worn.normal, isGirl) * 0.5 + 0.5, f32(kind) / 3.0));
}

// The mirror shows nothing that is under water. Its own side is told by the eye below the lake.
@fragment
fn drawMirrored(in: Drawn) -> Seen {
  if (in.point.y < view.lake.x) { discard; }
  let thing = things[in.thing];
  let texel = textureSample(coat, coatSampler, vec2f(in.uv.x, 1.0 - in.uv.y)).rgb;
  var normal = normalize(in.normal);
  let eye = vec3f(view.eye.x, 2.0 * view.lake.x - view.eye.y, view.eye.z);
  if (dot(normal, eye - in.point) < 0.0) { normal = -normal; }
  let tag = u32(in.uv.x + 0.01);
  let isGirl = thing.kind == 0u;
  let kind = select(select(PLAIN, GLOWING, tag == 10u), CLOTH, isGirl);
  let colour = clamp(select(in.colour.rgb, texel, isGirl) * thing.tint.rgb, vec3f(0.0), vec3f(1.0));
  return Seen(vec4f(sqrt(colour), select(select(0.6, 0.35, tag == 10u), 0.85, isGirl)), vec4f(normal * 0.5 + 0.5, f32(kind) / 3.0));
}
`,Zr=3072,Qr=1400,$r=200,ei=8,ti={arrayStride:40,attributes:[{shaderLocation:0,offset:0,format:`float32x3`},{shaderLocation:1,offset:12,format:`snorm8x4`},{shaderLocation:2,offset:16,format:`unorm16x4`},{shaderLocation:3,offset:24,format:`float32x2`},{shaderLocation:4,offset:32,format:`uint8x4`},{shaderLocation:5,offset:36,format:`unorm8x4`}]},ni=class{kind=0;hidden=!1;position=[0,0,0];heading=0;motion=[{clip:`idle`,phase:0,weight:1}];scale=1;radius=1.5;tint=[1,1,1];#e=new Float32Array(16);#t=new Float32Array(4);constructor(e,t){this.skeleton=e,this.mesh=t}get middle(){let[e,t,n]=this.position;return[e,t+1,n]}pose(){this.#t[1]=Math.sin(this.heading/2),this.#t[3]=Math.cos(this.heading/2),Kr(this.#e,0,this.position,0,this.#t,0);for(let e=0;e<12;e++)this.#e[e]*=this.scale;return this.floorY=this.position[1]+.004,this.matrices=this.skeleton.pose(this.motion,this.#e,this.sizes,this.rig)}joint(e,t=[0,0,0]){let n=this.skeleton.names.indexOf(e)*16,r=this.skeleton.world;return[0,1,2].map(e=>r[n+12+e]+r[n+e]*t[0]+r[n+4+e]*t[1]+r[n+8+e]*t[2])}},ri=class{kind=1;hidden=!1;middle=[0,0,0];radius=.5;shine=0;tint=[1,1,1];floorY=-1e6;constructor(e,t=1){this.mesh=e,this.matrices=new Float32Array(t*16)}set(e,t=0){return this.matrices.set(e.elements,t*16),t===0&&(this.middle=e.elements.slice(12,15)),this}pose(){return this.matrices}},ii=class e{things=[];shown=[];sphere=[0,0,0,8];static async create(t,n){let r=t.createShaderModule({code:`diagnostic(off, derivative_uniformity);
`+n+Yr+Xr}),i=(e,t,n)=>({binding:e,visibility:t,...n}),{VERTEX:a,FRAGMENT:o}=GPUShaderStage,s=t.createBindGroupLayout({entries:[i(0,a|o,{buffer:{type:`uniform`}}),i(1,a|o,{buffer:{type:`read-only-storage`}}),i(2,a,{buffer:{type:`read-only-storage`}})]}),c=t.createBindGroupLayout({entries:[i(0,o,{texture:{}}),i(1,o,{sampler:{}})]}),l=t.createPipelineLayout({bindGroupLayouts:[s,c]}),u=(e,n,i=4)=>t.createRenderPipelineAsync({layout:l,vertex:{module:r,entryPoint:e,buffers:[ti]},fragment:n?{module:r,entryPoint:n,targets:[{format:`rgba8unorm`},{format:`rgb10a2unorm`}]}:void 0,primitive:{topology:`triangle-list`,cullMode:`none`},multisample:{count:i},depthStencil:{format:n?`depth32float`:`depth16unorm`,depthWriteEnabled:!0,depthCompare:`less`}}),[d,f,p]=await Promise.all([u(`seenByCamera`,`drawThing`),u(`seenByLake`,`drawMirrored`),u(`seenBySun`,null,1)]);return new e(t,{eye:d,lake:f,sun:p,shared:s,coat:c})}constructor(e,t){this.device=e,this.pipelines=t;let{STORAGE:n,COPY_DST:r}=GPUBufferUsage;this.jointData=new Float32Array(Qr*16),this.thingData=new Float32Array(1600),this.thingWords=new Uint32Array(this.thingData.buffer),this.joints=e.createBuffer({size:this.jointData.byteLength,usage:n|r}),this.table=e.createBuffer({size:this.thingData.byteLength,usage:n|r}),this.sun=e.createTexture({size:[Zr,Zr],format:`depth16unorm`,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),this.sampler=e.createSampler({minFilter:`linear`,magFilter:`linear`,mipmapFilter:`linear`,maxAnisotropy:4});let i=e.createTexture({size:[1,1],format:`rgba8unorm`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});e.queue.writeTexture({texture:i},new Uint8Array([255,255,255,255]),{},[1,1]),this.plain=this.coatOf(i)}bind(e){this.group=this.device.createBindGroup({layout:this.pipelines.shared,entries:[e,this.table,this.joints].map((e,t)=>({binding:t,resource:{buffer:e}}))})}coatOf(e){return this.device.createBindGroup({layout:this.pipelines.coat,entries:[{binding:0,resource:e.createView()},{binding:1,resource:this.sampler}]})}mesh({vertices:e,indices:t},{coat:n=this.plain,reflects:r=!0,casts:i=!0}={}){let a=(e,t)=>{let n=this.device.createBuffer({size:e.byteLength,usage:t,mappedAtCreation:!0});return new Uint8Array(n.getMappedRange()).set(new Uint8Array(e.buffer??e,e.byteOffset??0,e.byteLength)),n.unmap(),n};return{vertices:a(e,GPUBufferUsage.VERTEX),indices:a(t,GPUBufferUsage.INDEX),count:t.length,coat:n,reflects:r,casts:i}}add(...e){return this.things.push(...e),e[0]}update(){this.shown=this.things.filter(({hidden:e})=>!e).slice(0,$r);let e=0,[t,n,r,i,a,o]=[1/0,1/0,1/0,-1/0,-1/0,-1/0];if(this.shown.forEach((s,c)=>{let l=s.pose(),u=c*ei;if(e+l.length/16>Qr)throw Error(`too many joints`);this.jointData.set(l,e*16),this.thingWords[u]=e,this.thingWords[u+1]=s.kind,this.thingData[u+2]=s.floorY??-1e6,this.thingData[u+3]=s.shine??0,this.thingData.set(s.tint,u+4),e+=l.length/16;let[d,f,p]=s.middle,{radius:m}=s;t=Math.min(t,d-m),i=Math.max(i,d+m),n=Math.min(n,f-m),a=Math.max(a,f+m),r=Math.min(r,p-m),o=Math.max(o,p+m)}),!this.shown.length)return;this.device.queue.writeBuffer(this.joints,0,this.jointData,0,e*16),this.device.queue.writeBuffer(this.table,0,this.thingData,0,this.shown.length*ei);let s=Math.ceil(Math.hypot(i-t,a-n,o-r)/2/2)*2+1;this.sphere=[...[(t+i)/2,(n+a)/2,(r+o)/2].map(Math.round),s]}#e(e,t,n){e.setPipeline(t),e.setBindGroup(0,this.group);let r=null,i=null;this.shown.forEach((t,a)=>{(!n||n(t))&&(t.mesh.coat!==r&&e.setBindGroup(1,r=t.mesh.coat),t.mesh!==i&&(i=t.mesh,e.setVertexBuffer(0,i.vertices),e.setIndexBuffer(i.indices,`uint32`)),e.drawIndexed(i.count,1,0,0,a))})}draw(e,{eye:t,lake:n},{reflects:r,sunny:i},a){let o=({albedo:e,normal:t,depth:n},r)=>({colorAttachments:[e,t].map(e=>({view:e.createView(),loadOp:`clear`,storeOp:`store`})),depthStencilAttachment:{view:n.createView(),depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`store`},timestampWrites:r}),s=e.beginRenderPass(o(t,a));this.#e(s,this.pipelines.eye),s.end(),s=e.beginRenderPass(o(n)),r&&this.#e(s,this.pipelines.lake,({mesh:e})=>e.reflects),s.end(),s=e.beginRenderPass({colorAttachments:[],depthStencilAttachment:{view:this.sun.createView(),depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`store`}}),i&&this.#e(s,this.pipelines.sun,({mesh:e})=>e.casts),s.end()}},ai=(e,t,{albedo:n,normal:r,depth:i,colour:a,height:o},s)=>K(e,t,[n,r,i,s,a,o],1),oi=`// Draws drops in the air as short bright streaks. Expects view.wgsl.

struct Drop { place: vec3f, start: f32, speed: vec3f, size: f32 }

@group(0) @binding(0) var<uniform> view: View;
@group(0) @binding(1) var<storage, read> drops: array<Drop>;
@group(0) @binding(2) var depthBuffer: texture_depth_2d;

const EXPOSED = 0.014; // seconds for which an eye sees a drop in one place

struct Streak {
  @builtin(position) clip: vec4f,
  @location(0) across: f32,
  @location(1) height: f32,
  @location(2) strength: f32,
  @location(3) along: f32,
}

fn placeOf(drop: Drop, t: f32) -> vec3f { return drop.place + drop.speed * t - vec3f(0.0, 4.905 * t * t, 0.0); }

@vertex
fn vs(@builtin(vertex_index) corner: u32, @builtin(instance_index) index: u32) -> Streak {
  let drop = drops[index];
  let age = view.time - drop.start;
  if (drop.size == 0.0 || age < 0.0 || age > 2.0) { return Streak(vec4f(0.0, 0.0, 2.0, 1.0), 0.0, 0.0, 0.0, 0.0); }
  let head = placeOf(drop, age);
  let height = heightOf(head);
  if (height > -view.near) { return Streak(vec4f(0.0, 0.0, 2.0, 1.0), 0.0, 0.0, 0.0, 0.0); }
  let scale = pixelsPerMetreAt(height);
  let a = screenPosition(head);
  let b = screenPosition(placeOf(drop, max(0.0, age - EXPOSED)));
  let along = (a - b) / max(length(a - b), 1e-3);
  let wide = max(drop.size * scale, 1.3);
  let side = vec2f(-along.y, along.x) * (f32(corner & 1u) - 0.5) * wide;
  let end = select(b - along * wide * 0.5, a + along * wide * 0.5, corner >= 2u);
  let place = (end + side) / view.size * 2.0 - 1.0;
  // Thinner than a pixel means fainter, not smaller.
  let strength = min(1.0, drop.size * scale / 1.3);
  return Streak(vec4f(place.x, -place.y, 0.5, 1.0), f32(corner & 1u) * 2.0 - 1.0, height, strength, f32(corner >> 1u) * 2.0 - 1.0);
}

@fragment
fn fs(in: Streak) -> @location(0) vec4f {
  let pixel = vec2i(in.clip.xy);
  if (fromDepth(textureLoad(depthBuffer, pixel, 0)) > in.height + 0.02) { discard; }
  let round = (1.0 - in.across * in.across) * (1.0 - in.along * in.along * in.along * in.along);
  return vec4f(0.86, 0.93, 0.97, 0.75 * round * in.strength);
}
`,si=`// Shared by every frame pass: the view, the sky and small maths helpers.
//
// The camera has a real lens. Every pixel looks along a direction of its own, so whatever depends on
// the eye (mirror images, highlights, refraction) asks for the direction at its place.

// Bounds of a voxel brick.
struct BrickPart {
  corner: vec3f, cosine: f32, // scaled to convert metres to voxels
  sine: f32, voxelMetres: f32,
  low: u32, // occupied bounds in blocks, 3 x 5 bits. Then the start of the directory
  high: u32, // upper bounds, then width and height in blocks, 5 bits each
}

struct View {
  right: vec3f, focal: f32, // focal length in pixels
  up: vec3f, near: f32,
  toEye: vec3f, frame: f32, // the axis of the lens, against the view
  eye: vec3f, moved: f32, // whether the camera moved since the last traced frame
  previousRight: vec3f, previousFocal: f32,
  previousUp: vec3f, focusDistance: f32,
  previousToEye: vec3f, glow: f32, // how bright lamps look
  previousEye: vec3f, feast: f32, // share of the festival lanterns that burn
  size: vec2f, jitter: vec2f,
  sunDirection: vec3f, sunRadius: f32,
  sunColour: vec3f, historyLimit: f32,
  zenith: vec3f, cacheRefreshes: f32, // since the light last changed
  horizon: vec3f, exposure: f32,
  lampColour: vec3f, lampCount: f32,
  time: f32, water: f32, // seconds, and one of the states below
  fireCount: f32, debugView: f32,
  cacheCorner: vec2f, // of the light cache, in whole cells
  haze: vec2f, // metres where it starts, and its density
  marker: vec4f, // a ring on the ground: its middle, radius and strength
  wake: vec4f, // the grid of wake.wgsl: its corner and width in metres, and whether anything is on it
  stage: vec4f, // pixels around everything that moves: left, top, right, bottom
  lake: vec4f, // the level of the lake, how strongly the livewell is stirred, and padding
  crowd: vec4f, // the middle of everything that moves, and half the width that its shadow map covers
  fires: array<vec4f, 8>, // centre and strength, MAX_FIRES in sizes.js
  feet: array<vec4f, 8>, // where someone stands, and how far they darken the ground
  lamps: array<vec4f, 96>, // pairs: place and power, then radius and tint. A negative radius spares the lake
}

// A travelling gust with a shorter crosswind. Anchored to the world at every camera heading.
fn breeze(p: vec3f) -> vec3f {
  let phase = dot(p.xz, vec2f(0.81, 0.59)) - view.time * 2.2;
  let gust = sin(phase * 0.63 + p.y * 0.47) + 0.46 * sin(phase * 1.41 - p.z);
  let eddy = sin(phase * 2.9 + p.y * 4.0 + 2.0 * p.x);
  return vec3f(0.022, 0.004, 0.013) * gust + vec3f(-0.006, 0.009, 0.008) * eddy;
}

// Local light is added after temporal filtering so the flame can flicker
// without restarting the path tracer. Use the same phase on skin and ground.
fn fireFalloff(delta: vec3f, normal: vec3f, t: f32) -> f32 {
  let d2 = dot(delta, delta);
  if (d2 > 25.0) { return 0.0; }
  let pulse = 1.0 + 0.1 * sin(t * 9.1) + 0.064 * sin(t * 16.4) + 0.05 * sin(t * 26.3);
  let facing = max(0.0, dot(normal, delta) * inverseSqrt(d2 + 0.04));
  return pulse * (0.12 + 0.88 * facing) * (1.0 - smoothstep(9.0, 25.0, d2)) / (0.36 + d2);
}

fn fireLight(point: vec3f, normal: vec3f) -> vec3f {
  var light = vec3f(0.0);
  for (var i = 0u; i < u32(view.fireCount); i++) {
    let fire = view.fires[i];
    if (fire.w == 0.0) { continue; }
    let delta = fire.xyz + vec3f(0.0, 0.42, 0.0) - point;
    light += vec3f(3.8, 1.08, 0.19) * fire.w * fireFalloff(delta, normal, view.time + fire.x);
  }
  return light;
}

const WATER_NONE = 0.0; // no water on screen
const WATER_NEW = 1.0; // water came into view, so nothing is known about it yet
const WATER_FOLLOWED = 2.0;
// Albedo alpha is 0 on land, 1 on leaves and 0.75 on grass. 0.25 marks a lamp and 0.20 a festival lantern.
const LAMP = 0.25;
const FEAST_LAMP = 0.20;

const FEAST_GLOW = vec3f(5.0, 0.58, 0.04); // light that a festival lantern sends to the eye
const HORIZON = 900.0; // metres at which the sky is taken to be

const PI = 3.14159265;

// "Height" is the distance toward the eye along the axis of the lens, so it is negative in front of it
// and grows toward the camera. The depth buffer keeps it as one over the distance.
fn toDepth(height: f32) -> f32 { return 1.0 + view.near / height; }
fn fromDepth(depth: f32) -> f32 { return -view.near / max(1.0 - depth, 1e-7); }
fn heightOf(point: vec3f) -> f32 { return dot(point - view.eye, view.toEye); }

// Screen pixels that a metre covers at a height.
fn pixelsPerMetreAt(height: f32) -> f32 { return view.focal / max(-height, 0.05); }

// The way from the eye through a place on screen, one metre long along the axis.
fn rayThrough(place: vec2f) -> vec3f {
  let offset = (place - view.size * 0.5) * vec2f(1.0, -1.0) / view.focal;
  return view.right * offset.x + view.up * offset.y - view.toEye;
}

fn eyeward(point: vec3f) -> vec3f { return normalize(view.eye - point); }

fn placeAt(pixel: vec2f, height: f32) -> vec3f { return view.eye - rayThrough(pixel - view.jitter) * height; }
fn worldPosition(pixel: vec2f, depth: f32) -> vec3f { return placeAt(pixel, fromDepth(depth)); }

// The inverse, without the jitter.
fn screenPosition(point: vec3f) -> vec2f {
  let offset = point - view.eye;
  let away = max(-dot(offset, view.toEye), 1e-3);
  return vec2f(dot(offset, view.right), -dot(offset, view.up)) * (view.focal / away) + view.size * 0.5;
}

fn clipPosition(point: vec3f) -> vec4f {
  let offset = point - view.eye;
  let away = -dot(offset, view.toEye);
  let shift = view.jitter * vec2f(1.0, -1.0) * away;
  let place = vec2f(dot(offset, view.right), dot(offset, view.up)) * view.focal + shift;
  return vec4f(place * 2.0 / view.size, away - view.near, away);
}

// The same without the jitter, for what is drawn afresh every frame and smoothed by its own samples.
fn steadyPosition(point: vec3f) -> vec4f {
  let offset = point - view.eye;
  let away = -dot(offset, view.toEye);
  return vec4f(vec2f(dot(offset, view.right), dot(offset, view.up)) * view.focal * 2.0 / view.size, away - view.near, away);
}

// Where the middle of this pixel was in the last traced frame, and how high it lay then.
fn previousPlace(pixel: vec2i, height: f32) -> vec3f {
  let middle = vec2f(pixel) + 0.5;
  if (view.moved == 0.0) { return vec3f(middle, height); }
  return previousPoint(view.eye - rayThrough(middle) * height);
}

fn previousPoint(point: vec3f) -> vec3f {
  let offset = point - view.previousEye;
  let before = dot(offset, view.previousToEye);
  let scale = view.previousFocal / max(-before, 1e-3);
  return vec3f(vec2f(dot(offset, view.previousRight), -dot(offset, view.previousUp)) * scale + view.size * 0.5, before);
}

fn onScreen(pixel: vec2i) -> bool {
  return all(pixel >= vec2i(0)) && all(pixel < vec2i(view.size));
}

fn sky(direction: vec3f) -> vec3f {
  let gradient = mix(view.horizon, view.zenith, pow(max(direction.y, 0.0), 0.45));
  let glow = pow(max(dot(direction, view.sunDirection), 0.0), 24.0);
  return gradient + view.sunColour * glow * 0.06;
}

// A pixel with this many samples is finished. It rests until the light changes, which lowers
// the history limit. Keep in step with engine.js
const FINISHED = 256.0;

fn isFinished(samples: f32) -> bool { return min(samples, view.historyLimit) >= FINISHED; }

fn luminance(colour: vec3f) -> f32 { return dot(colour, vec3f(0.2126, 0.7152, 0.0722)); }

// --- Random numbers -------------------------------------------------------

var<private> seed: u32;

fn scramble(value: u32) -> u32 {
  let state = value * 747796405u + 2891336453u;
  let word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
  return (word >> 22u) ^ word;
}

fn random() -> f32 {
  seed = scramble(seed);
  return f32(seed >> 8u) / 16777216.0;
}

fn random2() -> vec2f { return vec2f(random(), random()); }

// Rounds to a 16-bit float, up or down by chance, so that the average stays exact. Plain
// rounding makes a running mean drift a little further with every frame.
fn fairHalf(value: vec4f) -> vec4f {
  let unit = exp2(floor(log2(max(abs(value), vec4f(1e-4)))) - 10.0);
  return floor(value / unit + vec4f(random2(), random2())) * unit;
}

fn basisAround(n: vec3f) -> mat3x3f {
  let s = select(-1.0, 1.0, n.z >= 0.0);
  let a = -1.0 / (s + n.z);
  let b = n.x * n.y * a;
  return mat3x3f(vec3f(1.0 + s * n.x * n.x * a, s * b, -s * n.x), vec3f(b, s + n.y * n.y * a, -n.y), n);
}

fn cosineDirection(n: vec3f, xi: vec2f) -> vec3f {
  let r = sqrt(xi.x);
  let phi = 2.0 * PI * xi.y;
  return basisAround(n) * vec3f(r * cos(phi), r * sin(phi), sqrt(1.0 - xi.x));
}

fn sphereDirection(xi: vec2f) -> vec3f {
  let y = 1.0 - 2.0 * xi.x;
  let r = sqrt(max(0.0, 1.0 - y * y));
  let phi = 2.0 * PI * xi.y;
  return vec3f(r * cos(phi), y, r * sin(phi));
}

fn sunSample(xi: vec2f) -> vec3f {
  let r = sqrt(xi.x) * view.sunRadius;
  let phi = 2.0 * PI * xi.y;
  return normalize(basisAround(view.sunDirection) * vec3f(r * cos(phi), r * sin(phi), 1.0));
}
`,ci=384,li=8,ui=9.81,di=class e{static async create(t,n){let r=t.createShaderModule({code:si+oi}),i={srcFactor:`src-alpha`,dstFactor:`one-minus-src-alpha`},a=await t.createRenderPipelineAsync({layout:`auto`,vertex:{module:r},fragment:{module:r,targets:[{format:n,blend:{color:i,alpha:i}}]},primitive:{topology:`triangle-strip`}});return new e(t,a)}#e=0;#t=[];constructor(e,t){Object.assign(this,{device:e,pipeline:t});let{STORAGE:n,COPY_DST:r}=GPUBufferUsage;this.buffer=e.createBuffer({size:ci*li*4,usage:n|r})}bind(e,t){this.group=K(this.device,this.pipeline,[e,this.buffer,t])}throw(e,t,n,r,i=.006){let a=Math.max(0,e[1]-n),o=(t[1]+Math.sqrt(t[1]**2+2*ui*a))/ui,s=new Float32Array([...e,r,...t,i]);this.device.queue.writeBuffer(this.buffer,this.#e*li*4,s),this.#e=(this.#e+1)%ci;let c=[e[0]+t[0]*o,e[2]+t[2]*o];this.#t.push({place:c,size:i,until:r+o,speed:ui*o-t[1]})}landed(e){if(!this.#t.some(({until:t})=>t<=e))return[];let t=this.#t.filter(({until:t})=>t<=e);return this.#t=this.#t.filter(({until:t})=>t>e),t}get isEmpty(){return!this.#t.length}draw(e){e.setPipeline(this.pipeline),e.setBindGroup(0,this.group),e.draw(4,ci)}},fi=4,pi={tree:[150,62,24,0],plant:[260,105,42,0],grass:[230,90,38,0]},mi={tree:0,plant:9,grass:15},hi=9,gi=2.4,_i=class{chunks=[];draws=[];total=0;detail=1;constructor(e){this.world=e;let t=e.instanceCount;this.ids=new Uint32Array(t),this.picked=new Uint32Array(t),this.kinds=new Uint16Array(t),this.counts=new Uint32Array(e.species.length*fi),this.next=new Uint32Array(this.counts.length),e.chunks.forEach((e,t)=>e.slot=(e.j%8+8)%8*8+(e.i%8+8)%8)}update(e){let{right:t,up:n,toEye:r,eye:i,focal:a,tanX:o,tanY:s,near:c,distance:l,target:u}=e,[d,f]=[Math.hypot(1,o),Math.hypot(1,s)];this.counts.fill(0),this.chunks.length=0,this.total=0,this.wet=!1;let p=(e,i,a,l)=>{let u=-(e*r[0]+i*r[1]+a*r[2]);return u<c-l||Math.abs(e*t[0]+i*t[1]+a*t[2])>u*o+l*d||Math.abs(e*n[0]+i*n[1]+a*n[2])>u*s+l*f?0:Math.max(u,c)};for(let e of this.world.chunks){let[t,n,o]=[(e.i+.5)*32-i[0],(e.lowest+e.top)/2-i[1],(e.j+.5)*32-i[2]],s=(e.top-e.lowest)/2;if(!p(t,n,o,Math.hypot(22.72+hi,s)))continue;p(t,n,o,Math.hypot(22.72,s))&&(this.chunks.push(e),this.wet||=e.wet);let{instances:c,first:u}=e;for(let{species:t,first:n,count:o}of e.draws){let{kind:e,low:s,high:d,wide:f,solid:m}=this.world.species[t],h=pi[e],g=mi[e]/this.detail,_=(s+d)/2,v=Math.hypot(f,(d-s)/2),y=m&&d>1.2;for(let e=n,m=n*8;e<n+o;e++,m+=8){let n=c[m+3],o=c[m]-i[0],b=c[m+1]+_*n-i[1],x=c[m+2]-i[2],S=p(o,b,x,v*n);if(!S)continue;let C=a/S*this.detail;if(C<g)continue;let w=0;if(y&&(w=this.#e(o,b,x,r,l,f*n,(d-s)/2*n,S)),w>=255)continue;let T=0;for(;T<3&&C<h[T];)T++;let E=t*fi+Math.min(T,this.world.species[t].levels.length-1);this.picked[this.total]=u+e|w<<24,this.kinds[this.total++]=E,this.counts[E]++}}}this.draws.length=0;for(let e=0,t=0;e<this.counts.length;e++)this.next[e]=t,this.counts[e]&&this.draws.push({species:e>>2,level:e&3,first:t,count:this.counts[e]}),t+=this.counts[e];for(let e=0;e<this.total;e++)this.ids[this.next[this.kinds[e]]++]=this.picked[e]}#e(e,t,n,r,i,a,o,s){if(s>i*.86)return 0;let c=-(e*r[0]+t*r[1]+n*r[2]),[l,u,d]=[e+r[0]*c,t+r[1]*c,n+r[2]*c],f=gi+i*.1*(c/i),p=Math.hypot(l,d)-a*.8,m=Math.abs(u)-o,h=Math.max(p,m*.8);return h>f?0:Math.min(255,Math.round(255*Math.min(1,(f-h)/(f*.45))))}},vi=1.5,yi=.04,bi=`
const CHUNK = ${32 .toFixed(1)}; // metres
const WINDOW = ${256 .toFixed(1)}; // metres
const WINDOW_CHUNKS = 8u;
const CHUNK_TEXELS = 96u; // of the terrain, along one side
const CELL = ${4 .toFixed(1)}; // metres
const WINDOW_CELLS = 64; // a power of two, so that wrapping is a single mask
const CACHE_CELL = ${vi.toFixed(1)};
const CACHE_SIDE = 128;
const CACHE_LAYERS = 24;
const CACHE_SLICES = 8u;
const WAKE_CELL = ${yi};
const WAKE_CELLS = 512;
const WAKE_MARKS = 32;
const BLOCK = 8;
const DIRECTORY_STEP = 8u;
`,xi=[21,5.3],Si=`
const WAVE_TEXELS = 256u;
const WAVE_TILES = array(${xi.map(e=>e.toFixed(2)).join(`, `)});
const WAVES = 56u;
`,Ci=`// Reads the height of the ground and of the water above it. Expects world.wgsl and a texture named
// \`heights\`, which repeats with the window.

fn groundHeight(p: vec2f) -> f32 {
  return textureSampleLevel(heights, linearRepeat, p / WINDOW, 0.0).x;
}

// The livewell in front of the shop holds real water as well. Keep in step with TANK in lakeside.js:
// shop-local metres of its middle and half its inner size, then the height of its water.
const TOWN = vec2f(-471.0, 141.0);
const TANK_MIDDLE = vec2f(-3.12, 3.69);
const TANK_HALF = vec2f(0.95, 0.56);
const TANK_LEVEL = 11.13;

fn inTank(p: vec2f) -> bool {
  let d = p - TOWN;
  let local = vec2f(d.y - d.x, -d.x - d.y) * 0.70710678;
  return all(abs(local - TANK_MIDDLE) < TANK_HALF);
}

// Every lake and stream has a height of its own. Far from water the level lies deep below ground.
fn waterLevel(p: vec2f) -> f32 {
  if (all(abs(p - TOWN) < vec2f(7.0)) && inTank(p)) { return TANK_LEVEL; }
  return textureSampleLevel(heights, linearRepeat, p / WINDOW, 0.0).y;
}

fn groundNormal(p: vec2f) -> vec3f {
  let e = 0.5;
  let dx = groundHeight(p + vec2f(e, 0.0)) - groundHeight(p - vec2f(e, 0.0));
  let dz = groundHeight(p + vec2f(0.0, e)) - groundHeight(p - vec2f(0.0, e));
  return normalize(vec3f(-dx, 2.0 * e, -dz));
}
`,wi=`// One step of the water and the ground around the hero. Expects world.wgsl and terrain.wgsl.
//
//   red     how far the water stands above its level, in metres
//   green   how fast it rises
//   blue    how wet the ground is, from 0 to 1
//   alpha   foam
//
// Every cell lives at its place modulo the grid, so moving on costs nothing. Cells that came in anew
// start out calm and dry.

struct Mark {
  place: vec2f, before: vec2f,
  radius: f32, push: f32, splash: f32, wet: f32,
}

struct Step {
  corner: vec2i, cornerBefore: vec2i, // in cells
  seconds: f32, marks: f32,
  pad: vec2f,
  list: array<Mark, WAKE_MARKS>,
}

@group(0) @binding(0) var<uniform> tick: Step;
@group(0) @binding(1) var<uniform> world: World; // only needed by code that is not used here
@group(0) @binding(2) var heights: texture_2d<f32>;
@group(0) @binding(3) var linearRepeat: sampler;
@group(0) @binding(4) var old: texture_2d<f32>;
@group(0) @binding(5) var next: texture_storage_2d<rgba16float, write>;

const GRAVITY = 9.81;
const DEEP = 0.14; // metres. Deeper water carries these small waves no faster
const CALM = 1.45; // share of a wave that fades per second
const FOAM_FADES = 1.8; // the same for foam
const DRIES = 0.028; // of the wetness of the ground, per second
const HIGHEST = 0.16; // metres

fn cellAt(cell: vec2i) -> vec4f {
  if (any(cell < tick.cornerBefore) || any(cell >= tick.cornerBefore + WAKE_CELLS)) { return vec4f(0.0); }
  return textureLoad(old, cell & vec2i(WAKE_CELLS - 1), 0);
}

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let cell = tick.corner + ((vec2i(id.xy) - tick.corner) & vec2i(WAKE_CELLS - 1));
  let p = (vec2f(cell) + 0.5) * WAKE_CELL;
  let depth = waterLevel(p) - groundHeight(p);
  var now = cellAt(cell);
  let dt = tick.seconds;

  if (depth > 0.0) {
    let around = cellAt(cell + vec2i(1, 0)).r + cellAt(cell - vec2i(1, 0)).r
      + cellAt(cell + vec2i(0, 1)).r + cellAt(cell - vec2i(0, 1)).r;
    let bend = (around - 4.0 * now.r) / (WAKE_CELL * WAKE_CELL);
    now.g += GRAVITY * min(depth, DEEP) * bend * dt;
    // Water falls asleep along the shore and the border of the grid.
    let inside = min(cell - tick.corner, tick.corner + WAKE_CELLS - 1 - cell);
    let border = smoothstep(0.0, 40.0, f32(min(inside.x, inside.y)));
    now.g *= exp(-dt * (CALM + 5.0 * (1.0 - border) + 3.0 * smoothstep(0.05, 0.0, depth)));
    now.r += now.g * dt;
    now.b = 0.0;
  } else {
    // A wave that runs up the bank wets it.
    let reach = max(max(cellAt(cell + vec2i(1, 0)).r, cellAt(cell - vec2i(1, 0)).r),
      max(cellAt(cell + vec2i(0, 1)).r, cellAt(cell - vec2i(0, 1)).r));
    now = vec4f(0.0, 0.0, max(now.b * exp(-dt * DRIES) - dt * 0.002, select(0.0, 0.9, reach > -depth + 0.004)), 0.0);
  }

  for (var i = 0; i < i32(tick.marks); i++) {
    let mark = tick.list[i];
    let away = (p - mark.place) / mark.radius;
    let shape = exp(-dot(away, away));
    if (depth > 0.0) {
      let was = (p - mark.before) / mark.radius;
      now.r += mark.push * (shape - exp(-dot(was, was)));
      now.g += mark.splash * shape;
      now.a += abs(mark.splash) * shape * 0.5;
    } else {
      now.b = max(now.b, mark.wet * smoothstep(1.35, 0.75, length(away)));
    }
  }
  // Churned water turns white.
  now.a = clamp(now.a * exp(-dt * FOAM_FADES) + dt * 3.0 * smoothstep(0.35, 1.1, abs(now.g)), 0.0, 1.0);
  now.r = clamp(now.r, -HIGHEST, HIGHEST);
  textureStore(next, id.xy, now);
}
`,Ti=`// World data shared by all passes that know the land. Expects view.wgsl.

// The world is far larger than what is in memory. A square window of it follows the camera, and
// everything stored per place wraps around: a spot always lives at its position modulo the window,
// so moving the window only touches the strip that comes into it.
struct World {
  corner: vec2f, // of the window, in metres
  top: f32, steepest: f32, // highest point of any tree, and the slope of the land
  waterAbsorption: vec3f, ripple: f32, // absorption is per metre, ripple is how steep the waves are in a fresh wind
  waterTint: vec3f, reflectivity: f32,
}

// CHUNK, WINDOW, WINDOW_CHUNKS, CELL and WINDOW_CELLS come from chunk.js, see sizes.js.

fn cellIndex(cell: vec2i) -> i32 {
  let wrapped = cell & vec2i(WINDOW_CELLS - 1);
  return wrapped.y * WINDOW_CELLS + wrapped.x;
}

// Metres from a spot to the edge of the window.
fn windowEdge(p: vec2f) -> f32 {
  let inside = min(p - world.corner, world.corner + WINDOW - p);
  return min(inside.x, inside.y);
}

struct Instance {
  position: vec3f, scale: f32,
  heading: f32, species: f32, tint: f32, pad: f32,
}

const REFRACTION = 1.333;
const GROUND_LAYERS = 4u;
const GROUND_METRES = 4.0; // one repeat of the ground textures
const GROUND_TEXELS = 256.0; // per metre
`,Ei=1/120,Di=8,Oi=6,ki=-(2**20),Ai=class e{static async create(t){let n=bi+Ti+Ci+wi;return new e(t,await Lr(t,n))}#e=[];#t=[ki,ki];#n=Oi;#r=0;constructor(e,t){Object.assign(this,{device:e,pipeline:t});let{TEXTURE_BINDING:n,STORAGE_BINDING:r}=GPUTextureUsage;this.textures=[0,1].map(()=>e.createTexture({size:[512,512],format:`rgba16float`,usage:n|r}));let{UNIFORM:i,COPY_DST:a}=GPUBufferUsage;this.data=new ArrayBuffer(32+32*Di*4),this.steps=[0,1].map(()=>e.createBuffer({size:this.data.byteLength,usage:i|a}))}get texture(){return this.textures[0]}get view(){let e=this.#n<Oi;return[...this.#t.map(e=>e*yi),yi*512,+!!e]}bind({heights:e},t){let{device:n,pipeline:r,textures:i}=this;this.groups=this.steps.map((a,o)=>K(n,r,[a,null,e,t,i[o],i[1-o]])),this.groups.push(K(n,r,[this.steps[1],null,e,t,i[0],i[1]]))}mark([e,t],n,{from:r=[e,t],push:i=0,splash:a=0,wet:o=0}){this.#e.length<32&&this.#e.push([e,t,...r,n,i,a,o]),this.#n=0}update(e,t,n){if(this.#n+=n,this.#n>Oi){this.#t=[ki,ki],this.#r=0;return}this.#r+=n;let r=Math.floor(this.#r/(2*Ei));if(!r)return;this.#r-=r*2*Ei;let i=this.#t;this.#t=t.map(e=>Math.round(e/yi)-256),this.#i(this.steps[0],i,Ei,this.#e),this.#i(this.steps[1],this.#t,Ei,[]);let a=e.beginComputePass();a.setPipeline(this.pipeline);for(let e=0;e<2*r;e++)a.setBindGroup(0,this.groups[e===0?0:e%2?1:2]),a.dispatchWorkgroups(64,64);a.end(),this.#e=[]}#i(e,t,n,r){new Int32Array(this.data,0,4).set([...this.#t,...t]);let i=new Float32Array(this.data,16);i.set([n,r.length]),r.forEach((e,t)=>i.set(e,4+t*Di)),this.device.queue.writeBuffer(e,0,this.data)}},ji=`// Adds up the waves of both tiles, and shrinks the tiles for far zoom. See waves.js, and sizes.js for
// the sizes.
//
//   red, green   slope of the water
//   blue         height, in metres for a steepness of one
//   alpha        square of the slope. Its mean in a smaller copy tells how rough the water is
//                between the pixels, which no longer shows in the mean slope.
//
// The third layer holds clouds: how much of the sky they cover, then how thick they are.

struct Wave { fits: vec2f, steepness: f32, speed: f32 }

const TURN = 6.28318531;

@group(0) @binding(0) var<uniform> time: vec4f;
@group(0) @binding(1) var<storage, read> waves: array<Wave>;
@group(0) @binding(2) var tileOut: texture_storage_2d_array<rgba16float, write>;
@group(0) @binding(3) var larger: texture_2d_array<f32>;

@compute @workgroup_size(8, 8)
fn addWaves(@builtin(global_invocation_id) id: vec3u) {
  let place = vec2f(id.xy) / f32(WAVE_TEXELS);
  let metres = WAVE_TILES[id.z];
  var slope = vec2f(0.0);
  var height = 0.0;
  for (var i = 0u; i < WAVES; i++) {
    let wave = waves[id.z * WAVES + i];
    let phase = TURN * (dot(wave.fits, place) + fract(f32(i) * 0.7548776662)) - wave.speed * time.x;
    let k = TURN * wave.fits / metres;
    let size = max(length(k), 1e-3);
    slope += k / size * (wave.steepness * cos(phase));
    height += wave.steepness / size * sin(phase);
  }
  textureStore(tileOut, id.xy, id.z, vec4f(slope, height, dot(slope, slope)));
}

@compute @workgroup_size(8, 8)
fn shrink(@builtin(global_invocation_id) id: vec3u) {
  let corner = id.xy * 2u;
  var sum = vec4f(0.0);
  for (var i = 0u; i < 4u; i++) { sum += textureLoad(larger, corner + vec2u(i & 1u, i >> 1u), id.z, 0); }
  textureStore(tileOut, id.xy, id.z, sum * 0.25);
}

fn lot(cell: vec2u) -> f32 {
  var bits = cell.x * 747796405u + cell.y * 2891336453u + 277803737u;
  bits = ((bits >> ((bits >> 28u) + 4u)) ^ bits) * 277803737u;
  return f32((bits >> 22u) ^ bits) / 4294967295.0;
}

// Noise that repeats after so many cells.
fn noise(place: vec2f, cells: u32) -> f32 {
  let p = place * f32(cells);
  let cell = vec2u(floor(p));
  let f = fract(p);
  let w = f * f * (3.0 - 2.0 * f);
  let at = array(cell % cells, (cell + vec2u(1, 0)) % cells, (cell + vec2u(0, 1)) % cells, (cell + 1u) % cells);
  let salt = vec2u(cells * 31u, cells * 17u);
  return mix(mix(lot(at[0] + salt), lot(at[1] + salt), w.x), mix(lot(at[2] + salt), lot(at[3] + salt), w.x), w.y);
}

@compute @workgroup_size(8, 8)
fn drawClouds(@builtin(global_invocation_id) id: vec3u) {
  let place = (vec2f(id.xy) + 0.5) / f32(WAVE_TEXELS);
  // Broad shapes, torn by finer ones.
  let bend = vec2f(noise(place, 5u), noise(place + 0.37, 5u)) * 0.11;
  var sum = 0.0;
  var weight = 0.5;
  var cells = 4u;
  for (var i = 0; i < 5; i++) {
    sum += noise(fract(place + bend), cells) * weight;
    weight *= 0.52;
    cells *= 2u;
  }
  textureStore(tileOut, id.xy, 2, vec4f(smoothstep(0.54, 0.68, sum), smoothstep(0.35, 0.7, sum), 0.0, 0.0));
}
`,Mi=[[.55,6.5],[.1,.6]],Ni=[.45,.55],Pi=1.25,Fi=2,Ii=Math.log2(256)+1,Li=class e{static async create(t){let[n,r,i]=await Promise.all([`addWaves`,`shrink`,`drawClouds`].map(e=>Lr(t,Si+ji,void 0,e)));return new e(t,{add:n,shrink:r,clouds:i})}constructor(e,t){Object.assign(this,{device:e,pipelines:t});let{TEXTURE_BINDING:n,STORAGE_BINDING:r}=GPUTextureUsage;this.texture=e.createTexture({size:[256,256,3],mipLevelCount:Ii,format:`rgba16float`,usage:n|r}),this.time=Ir(e,new Float32Array(4),GPUBufferUsage.UNIFORM);let i=Ir(e,Ri(),GPUBufferUsage.STORAGE),a=(e,t)=>this.texture.createView({dimension:`2d-array`,baseMipLevel:e,mipLevelCount:1,...t});this.addGroup=K(e,t.add,[this.time,i,a(0)]),this.shrinkGroups=Array.from({length:Ii-1},(n,r)=>K(e,t.shrink,[null,null,a(r+1),a(r)])),this.#e(a(0))}#e(e){let t=this.device.createCommandEncoder(),n=t.beginComputePass();n.setPipeline(this.pipelines.clouds),n.setBindGroup(0,K(this.device,this.pipelines.clouds,[null,null,e])),n.dispatchWorkgroups(32,32),this.#t(n,3),n.end(),this.device.queue.submit([t.finish()])}#t(e,t){e.setPipeline(this.pipelines.shrink),this.shrinkGroups.forEach((n,r)=>{let i=Math.max(1,256>>r+1);e.setBindGroup(0,n),e.dispatchWorkgroups(Math.ceil(i/8),Math.ceil(i/8),t)})}update(e,t){this.device.queue.writeBuffer(this.time,0,new Float32Array([t]));let n=e.beginComputePass();n.setPipeline(this.pipelines.add),n.setBindGroup(0,this.addGroup),n.dispatchWorkgroups(32,32,Fi),this.#t(n,Fi),n.end()}};function Ri(){let e=zi(20261217),t=new Float32Array(xi.length*56*4);return xi.forEach((n,r)=>{let[i,a]=Mi[r],o=Array.from({length:56},(t,r)=>{let o=i*(a/i)**((r+e())/56),s=.64+(e()+e()+e()-1.5)*Pi,[c,l]=[Math.cos(s),Math.sin(s)].map(e=>Math.round(e*n/o)),u=2*Math.PI*Math.hypot(c,l)/n;return[c,l,u?.4+e():0,Math.sqrt(9.81*u+73e-6*u**3)]}),s=Math.sqrt(o.reduce((e,[,,t])=>e+t**2/2,0));o.forEach(([e,n,i,a],o)=>t.set([e,n,i/s*Math.sqrt(Ni[r]),a],(r*56+o)*4))}),t}function zi(e){let t=e;return()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0,t/2**32)}var Bi={Uint8Array,Uint16Array,Uint32Array,Float32Array},Vi=e=>e+7&-8,Hi={1:Uint8Array,2:Uint16Array,4:Uint32Array};function Ui(e,t,[n,r]){let i=n*t.BYTES_PER_ELEMENT,a=e.length/i,o=new Uint8Array(e.length);for(let t=0,n=0;t<i;t++)for(let r=t,s=0;s<a;s++,r+=i)o[r]=e[n++];if(r){let e=new Hi[t.BYTES_PER_ELEMENT](o.buffer);for(let t=n;t<e.length;t++)e[t]+=e[t-n]}return new t(o.buffer)}async function Wi(e,{signal:t,onBytes:n=()=>{}}={}){let r;try{r=await fetch(e,{signal:t})}catch(t){throw Error(`无法下载 ${e}，请检查网络。${t.message}`)}if(!r.ok)throw Error(`下载失败（HTTP ${r.status}） ${e}`);let i=r.body.pipeThrough(new TransformStream({transform(e,t){n(e.byteLength),t.enqueue(e)}})),a=await new Response(i.pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer();if(new TextDecoder().decode(new Uint8Array(a,0,4))!==`LAKE`)throw Error(`文件损坏，请重新加载。${e}`);let o=new DataView(a).getUint32(4,!0),{info:s,sections:c}=JSON.parse(new TextDecoder().decode(new Uint8Array(a,8,o))),l=Vi(8+o),u={};return{info:s,has:e=>e in c,get:e=>{let{type:t,at:n,length:r,shuffle:i}=c[e],o=Bi[t];return i?u[e]??=Ui(new Uint8Array(a,l+n,r*o.BYTES_PER_ELEMENT),o,i):new o(a,l+n,r)}}}var Gi=e=>createImageBitmap(new Blob([e],{type:`image/webp`}),{premultiplyAlpha:`none`,colorSpaceConversion:`none`}),Ki=`// Copies an image into a texture, or into the next smaller copy of itself.
@group(0) @binding(0) var image: texture_2d<f32>;
@group(0) @binding(1) var relief: texture_2d<f32>;
@group(0) @binding(2) var linearClamp: sampler;
@group(0) @binding(3) var<uniform> hasRelief: f32;

struct Corner { @builtin(position) clip: vec4f, @location(0) uv: vec2f }

@vertex
fn vs(@builtin(vertex_index) index: u32) -> Corner {
  let uv = vec2f(f32(index & 1u), f32(index >> 1u)) * 2.0;
  return Corner(vec4f(uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0, 0.0, 1.0), uv);
}

@fragment
fn fs(in: Corner) -> @location(0) vec4f {
  let colour = textureSample(image, linearClamp, in.uv);
  let height = textureSample(relief, linearClamp, in.uv).r;
  return vec4f(colour.rgb, mix(colour.a, height, hasRelief));
}
`,qi=256,Ji=768,Yi=64,Xi=256,Zi=20,Qi=e=>(e%8+8)%8,$i=class{species=[];chunks=[];height0=new Float32Array(Ji**2*2);constructor(e){this.device=e,this.blits={}}#e(e,t){let n=this.device.createBuffer({size:Math.max(32,e.byteLength+3&-4),usage:t,mappedAtCreation:!0});return new Uint8Array(n.getMappedRange()).set(new Uint8Array(e.buffer,e.byteOffset,e.byteLength)),n.unmap(),n}setLand(e,{absorption:t,tint:n,reflectivity:r,ripple:i}){let{device:a}=this,{origin:o,chunks:s,flora:c}=e.info,{STORAGE:l,UNIFORM:u}=GPUBufferUsage,d=e.get(`heights`),f=e.get(`soil`),p=new Float32Array(Yi**2*4),m=e.get(`cells`);this.origin=o,this.flora=c;let h=e.get(`instances`),g=new Uint8Array(Ji**2*4),[_,v]=[0,0];s.forEach((e,t)=>{let[n,r]=[Qi(e.i),Qi(e.j)];for(let e=0;e<96;e++){let i=(r*96+e)*Ji+n*96,a=(t*96+e)*96;this.height0.set(d.subarray(a*2,(a+96)*2),i*2),g.set(f.subarray(a*4,(a+96)*4),i*4)}for(let e=0;e<8;e++){let i=((r*8+e)*Yi+n*8)*4,a=(t*8+e)*8*4;p.set(m.subarray(a,a+32),i);for(let e=0;e<8;e++)p[i+e*4]+=v}this.chunks.push({...e,first:_,instances:h.slice(_*8,(_+e.instances)*8)}),_+=e.instances,v+=e.parts});let y=e=>a.createTexture({size:[Ji,Ji],format:e,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),b=a.features.has(`float32-filterable`);this.heights=y(b?`rg32float`:`rg16float`),this.soil=y(`rgba8unorm`);let x=b?this.height0:new Float16Array(this.height0);a.queue.writeTexture({texture:this.heights},x,{bytesPerRow:Ji*2*x.BYTES_PER_ELEMENT},[Ji,Ji]),a.queue.writeTexture({texture:this.soil},g,{bytesPerRow:Ji*4},[Ji,Ji]),this.instances=this.#e(h,l),this.instanceCount=_,this.brickParts=this.#e(e.get(`parts`),l),this.cells=this.#e(p,l);let S=e=>s.reduce((t,n)=>Math.max(t,n[e]),0);if(this.info=this.#e(new Float32Array([o[0]*32,o[1]*32,S(`top`),S(`steepest`),...t,i,...n,r]),u),v*8!==e.get(`parts`).length)throw Error(`the ray grid does not fit its chunks`)}setBricks(e){let{device:t}=this,{planks:n}=e.info,r=e.get(`voxels`),i=Math.ceil(n/32);this.voxels=t.createTexture({size:[Xi,Xi,i*8],dimension:`3d`,format:`r32uint`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});let a=Xi*64;for(let e=0;e<n;e++)t.queue.writeTexture({texture:this.voxels,origin:[0,e%32*8,Math.floor(e/32)*8]},r,{offset:e*a*4,bytesPerRow:Xi*4,rowsPerImage:8},[Xi,8,8]);this.directories=this.#e(e.get(`entries`),GPUBufferUsage.STORAGE),this.brickBytes=r.byteLength+e.get(`entries`).byteLength}setTown(e){this.town={vertices:this.#e(e.get(`vertices`),GPUBufferUsage.VERTEX),indices:this.#e(e.get(`indices`),GPUBufferUsage.INDEX),count:e.get(`indices`).length}}async#t(e){let{device:t}=this;return this.module??=t.createShaderModule({code:Ki}),this.sampler??=t.createSampler({magFilter:`linear`,minFilter:`linear`}),this.blits[e]??=t.createRenderPipelineAsync({layout:`auto`,vertex:{module:this.module},fragment:{module:this.module,targets:[{format:e}]}})}#n(e,t){let{TEXTURE_BINDING:n,COPY_DST:r,RENDER_ATTACHMENT:i}=GPUTextureUsage,a=[e.width,e.height],o=this.device.createTexture({size:a,format:t,usage:n|r|i});return this.device.queue.copyExternalImageToTexture({source:e},{texture:o,premultipliedAlpha:!1},a),e.close(),o}async coat(e){let t=`rgba8unorm-srgb`,n=await this.#t(t),r=Math.floor(Math.log2(Math.max(e.width,e.height)))+1,{TEXTURE_BINDING:i,COPY_DST:a,RENDER_ATTACHMENT:o}=GPUTextureUsage,s=[e.width,e.height],c=this.device.createTexture({size:s,format:t,mipLevelCount:r,usage:i|a|o});this.device.queue.copyExternalImageToTexture({source:e},{texture:c},s);let l=this.#e(new Float32Array([0]),GPUBufferUsage.UNIFORM),u=this.device.createCommandEncoder();for(let e=1;e<r;e++){let[t,r]=[e-1,e].map(e=>c.createView({baseMipLevel:e,mipLevelCount:1})),i=u.beginRenderPass({colorAttachments:[{view:r,loadOp:`clear`,storeOp:`store`}]});i.setPipeline(n),i.setBindGroup(0,this.device.createBindGroup({layout:n.getBindGroupLayout(0),entries:[t,t,this.sampler,{buffer:l}].map((e,t)=>({binding:t,resource:e}))})),i.draw(3),i.end()}return this.device.queue.submit([u.finish()]),e.close(),c}async setGround(e){let{device:t}=this,{layers:n,size:r}=e.info,[i,a,o]=await Promise.all([`albedo`,`normal`,`relief`].map(t=>Promise.all(n.map((n,r)=>Gi(e.get(t+r)))))),s=Math.log2(r)+1,c=async(e,i,a)=>{let o=await this.#t(e),c=t.createTexture({size:[r,r,n.length],format:e,mipLevelCount:s,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT}),l=t.createCommandEncoder(),u=[],d=(e,n,r,i)=>{let a=c.createView({dimension:`2d`,baseArrayLayer:e,arrayLayerCount:1,baseMipLevel:n,mipLevelCount:1}),s=l.beginRenderPass({colorAttachments:[{view:a,loadOp:`clear`,storeOp:`store`}]}),d=this.#e(new Float32Array([+!!i]),GPUBufferUsage.UNIFORM);u.push(d),s.setPipeline(o),s.setBindGroup(0,t.createBindGroup({layout:o.getBindGroupLayout(0),entries:[r,i??r,this.sampler,{buffer:d}].map((e,t)=>({binding:t,resource:e}))})),s.draw(3),s.end()};i.forEach((t,n)=>{let r=this.#n(t,e),i=a&&this.#n(a[n],`rgba8unorm`);u.push(r,...i?[i]:[]),d(n,0,r.createView(),i?.createView());for(let e=1;e<s;e++)d(n,e,c.createView({dimension:`2d`,baseArrayLayer:n,arrayLayerCount:1,baseMipLevel:e-1,mipLevelCount:1}))}),t.queue.submit([l.finish()]);for(let e of u)e.destroy();return c};[this.groundAlbedo,this.groundNormal]=await Promise.all([c(`rgba8unorm-srgb`,i,o),c(`rgba8unorm`,a)])}async#r(e,t,n,r){let i=await Gi(e),{TEXTURE_BINDING:a,COPY_DST:o,RENDER_ATTACHMENT:s}=GPUTextureUsage,c=Math.min(n,11),l=this.device.createTexture({size:[t,t],format:r,mipLevelCount:c,usage:a|o|s});for(let e=0,n=0;e<c;e++){let r=Math.max(1,t>>e);this.device.queue.copyExternalImageToTexture({source:i,origin:e?[t,n]:[0,0]},{texture:l,mipLevel:e,premultipliedAlpha:!1},[r,r]),e&&(n+=r)}return i.close(),this.textureBytes=(this.textureBytes??0)+t*t*5.33,l}async addSpecies(e){let{info:t}=e,{VERTEX:n,INDEX:r,UNIFORM:i}=GPUBufferUsage,a=await Promise.all(t.materials.map(async(t,n)=>t.textured?Promise.all([this.#r(e.get(`albedo${n}`),t.size,t.levels,`rgba8unorm-srgb`),this.#r(e.get(`normal${n}`),t.normalSize,t.normalLevels,`rgba8unorm`)]):null)),o=t.levels.map((o,s)=>o.map(({material:o,uvReach:c,tone:l,triangles:u},d)=>{let{leaf:f}=t.materials[o],p=t.kind===`grass`?.75:t.name===`boulder`?0:f?1:t.kind===`tree`?0:.75,m=e.get(`i${s}_${d}`),h=e.get(`v${s}_${d}`);return this.meshBytes=(this.meshBytes??0)+h.byteLength+m.byteLength,{count:u*3,images:a[o],format:m instanceof Uint16Array?`uint16`:`uint32`,vertices:this.#e(h,n),indices:this.#e(m,r),part:this.#e(new Float32Array([t.reach,c,l,p,+(t.kind===`grass`),t.high,0,0]),i)}}));this.species[t.index]={...t,levels:o}}groundHeight(e,t){return this.#i(e,t,0)}height(e,t){return Math.max(this.#i(e,t,1),this.#i(e,t,0))}waterHeight(e,t){return this.#i(e,t,1)}#i(e,t,n){let[r,i]=[e/qi*Ji-.5,t/qi*Ji-.5],[a,o]=[Math.floor(r),Math.floor(i)],[s,c]=[r-a,i-o],l=(e,t)=>{let[r,i]=[e,t].map(e=>(e%Ji+Ji)%Ji);return this.height0[(i*Ji+r)*2+n]};return(l(a,o)*(1-s)+l(a+1,o)*s)*(1-c)+(l(a,o+1)*(1-s)+l(a+1,o+1)*s)*c}},ea={arrayStride:Zi,attributes:[{shaderLocation:0,offset:0,format:`snorm16x4`},{shaderLocation:1,offset:8,format:`snorm8x4`},{shaderLocation:2,offset:12,format:`snorm16x2`},{shaderLocation:3,offset:16,format:`unorm8x4`}]},ta=`// Reads the ground layers. Expects world.wgsl and the soil texture, which repeats with the window.

// The share of every ground layer. They add up to about one.
fn groundBlend(p: vec2f) -> vec4f { return textureSampleLevel(soil, linearRepeat, p / WINDOW, 0.0); }
`,na=`// Rasterises what the camera sees. This replaces primary rays.

@group(0) @binding(0) var<uniform> view: View;
@group(0) @binding(1) var<uniform> world: World;
@group(0) @binding(2) var heights: texture_2d<f32>;
@group(0) @binding(3) var linearRepeat: sampler;
@group(0) @binding(4) var soil: texture_2d<f32>;
@group(0) @binding(5) var groundAlbedo: texture_2d_array<f32>;
@group(0) @binding(6) var groundDetail: texture_2d_array<f32>;
@group(0) @binding(7) var<storage, read> instances: array<Instance>;
@group(0) @binding(9) var<storage, read> visible: array<u32>; // ids of plants, and how see-through they are

struct Pixel {
  @location(0) albedo: vec4f, // square-root encoded, leaf mask or basin depth in alpha
  @location(1) normal: vec4f, // height in alpha, so the filter reads one texture less
}

// --- Terrain: one instance per chunk in view ------------------------------
//
// Corners lie on the texels of the heights, so what is drawn is what rays meet.

struct Ground {
  @builtin(position) clip: vec4f,
  @location(0) point: vec2f,
}

fn groundVertex(texel: vec2u, chunk: u32) -> Ground {
  let corner = world.corner + vec2f(vec2u(chunk % WINDOW_CHUNKS, chunk / WINDOW_CHUNKS)) * CHUNK;
  let p = corner + (vec2f(texel) + 0.5) / f32(CHUNK_TEXELS) * CHUNK;
  return Ground(clipPosition(vec3f(p.x, groundHeight(p), p.y)), p);
}

@vertex
fn gridVertex(@builtin(vertex_index) index: u32, @builtin(instance_index) chunk: u32) -> Ground {
  let stride = CHUNK_TEXELS + 1u;
  return groundVertex(vec2u(index % stride, index / stride), chunk);
}

@vertex
fn terrainVertex(@builtin(vertex_index) index: u32, @builtin(instance_index) chunk: u32) -> Ground {
  let quad = index / 6u;
  var corners = array(vec2u(0, 0), vec2u(0, 1), vec2u(1, 0), vec2u(1, 0), vec2u(0, 1), vec2u(1, 1));
  return groundVertex(vec2u(quad % CHUNK_TEXELS, quad / CHUNK_TEXELS) + corners[index % 6u], chunk);
}

// Two scales turned against each other hide the repeat.
fn groundLayer(maps: texture_2d_array<f32>, p: vec2f, layer: u32, lod: f32) -> vec4f {
  let a = textureSampleLevel(maps, linearRepeat, p / GROUND_METRES, layer, lod);
  let q = vec2f(p.x * 0.8 - p.y * 0.6, p.x * 0.6 + p.y * 0.8) * 0.37;
  let b = textureSampleLevel(maps, linearRepeat, q / GROUND_METRES, layer, max(0.0, lod - 1.4));
  return mix(a, b, 0.5);
}

@fragment
fn terrainFragment(in: Ground) -> Pixel {
  let level = fromDepth(in.clip.z);
  let away = eyeward(placeAt(in.clip.xy, level));
  // Seen at a slant, a pixel covers more ground.
  let lod = max(0.0, log2(GROUND_TEXELS / pixelsPerMetreAt(level) / sqrt(max(away.y, 0.08))) - 0.4);
  var blend = groundBlend(in.point);
  var albedo = vec3f(0.0);
  var detail = vec3f(0.0, 0.0, 1e-4);
  var total = 0.0;
  for (var layer = 0u; layer < GROUND_LAYERS; layer++) {
    if (blend[layer] < 0.01) { continue; }
    let colour = groundLayer(groundAlbedo, in.point, layer, lod);
    // Raised parts of a layer cover the edge first.
    let weight = pow(blend[layer] * (0.3 + colour.a), 3.0);
    albedo += colour.rgb * weight;
    detail += (groundLayer(groundDetail, in.point, layer, lod).xyz * 2.0 - 1.0) * weight;
    total += weight;
  }
  detail = normalize(detail);
  // Soaked ground along the water is darker.
  let height = groundHeight(in.point) - waterLevel(in.point);
  albedo *= mix(0.5, 1.0, smoothstep(0.03, 0.16, height));
  let normal = normalize(groundNormal(in.point) + vec3f(detail.x, 0.0, -detail.y));
  return Pixel(vec4f(sqrt(albedo / max(total, 1e-5)), 0.0), vec4f(normal, level));
}

// --- Plants ---------------------------------------------------------------
//
// The meshes that TreeGen grew, at a level of detail that fits their size on screen. The impostor
// cards of this engine were pictures of the same meshes, taken from eight fixed sides.

struct PlantPart {
  reach: f32, uvReach: f32, tone: f32, leaf: f32,
  grass: f32, high: f32, pad: vec2f,
}

@group(1) @binding(0) var<uniform> part: PlantPart;
@group(1) @binding(1) var plantColour: texture_2d<f32>;
@group(1) @binding(2) var plantDetail: texture_2d<f32>;
@group(1) @binding(3) var plantSampler: sampler;

struct Plant {
  @builtin(position) clip: vec4f,
  @location(0) normal: vec3f,
  @location(1) uv: vec2f,
  @location(2) tint: vec3f,
  @location(3) point: vec3f, // relative to the root
  @location(4) @interpolate(flat) salt: u32,
  @location(5) @interpolate(flat) fade: f32,
}

fn leafTint(variation: f32) -> vec3f {
  let warm = variation - 0.5;
  let shade = 1.0 + 0.2 * (fract(variation * 7.3) - 0.5);
  return vec3f(1.0 + 0.35 * warm, 1.0 + 0.08 * warm, 1.0 - 0.2 * warm) * shade;
}

fn turned(p: vec3f, turn: f32) -> vec3f {
  return vec3f(cos(turn) * p.x + sin(turn) * p.z, p.y, cos(turn) * p.z - sin(turn) * p.x);
}

@vertex
fn plantVertex(
  @location(0) position: vec4f, @location(1) normal: vec4f, @location(2) uv: vec2f,
  @location(3) colour: vec4f, @builtin(instance_index) index: u32,
) -> Plant {
  let entry = visible[index];
  let id = entry & 0xffffffu;
  let item = instances[id];
  let turn = item.heading * PI / 4.0;
  let local = turned(position.xyz * part.reach, turn) * item.scale;
  var point = item.position + local;
  // Turf hugs the ground it grows on.
  if (part.grass > 0.5) { point.y = groundHeight(point.xz) + local.y; }
  let tint = colour.rgb * colour.rgb * part.tone * mix(vec3f(1.0), leafTint(item.tint), part.leaf);
  return Plant(clipPosition(point), turned(normal.xyz, turn), uv * part.uvReach, tint, local, scramble(id), f32(entry >> 24u) / 255.0);
}

// Coverage by chance. Accumulated frames turn it back into clean edges.
fn openForFire(point: vec3f) -> bool {
  for (var j = 0u; j < u32(view.fireCount); j++) {
    let relative = point - view.fires[j].xyz;
    let radius = length(relative.xz);
    if (relative.y < 0.6 && radius < 0.44) { return true; }
    // Tread down grass around the bed. Feather its edge back into the meadow.
    if (part.grass > 0.5 && radius < 2.15 && random() > smoothstep(1.45, 2.15, radius)) { return true; }
  }
  return false;
}

fn seedPixel(clip: vec4f, salt: u32) { seed = scramble(u32(clip.x) + scramble(u32(clip.y) + scramble(u32(view.frame) ^ salt))); }

@fragment
fn turfFragment(in: Plant) -> Pixel {
  let height = fromDepth(in.clip.z);
  let point = placeAt(in.clip.xy, height);
  var n = normalize(in.normal);
  if (dot(n, eyeward(point)) < 0.0) { n = -n; }
  seedPixel(in.clip, in.salt);
  if (view.fireCount > 0.0 && openForFire(point)) { discard; }
  return Pixel(vec4f(sqrt(clamp(in.tint, vec3f(0.0), vec3f(1.0))), 0.75), vec4f(n, height));
}

@fragment
fn plantFragment(in: Plant) -> Pixel {
  let albedo = textureSample(plantColour, plantSampler, in.uv);
  let detail = textureSample(plantDetail, plantSampler, in.uv).xyz * 2.0 - 1.0;
  let dx = dpdx(in.point);
  let dy = dpdy(in.point);
  let du = dpdx(in.uv);
  let dv = dpdy(in.uv);
  if (albedo.a < 0.43) { discard; }
  seedPixel(in.clip, in.salt);
  if (in.fade > 0.0 && random() < in.fade) { discard; }
  let height = fromDepth(in.clip.z);
  let point = placeAt(in.clip.xy, height);
  let away = eyeward(point);

  // Same tangent frame as in the capture of the cards, so meshes need no tangents.
  var n = normalize(in.normal);
  if (dot(n, away) < 0.0) { n = -n; }
  let tx = cross(dy, n);
  let ty = cross(n, dx);
  let t = tx * du.x + ty * dv.x;
  let b = tx * du.y + ty * dv.y;
  let scale = inverseSqrt(max(1e-12, max(dot(t, t), dot(b, b))));
  n = normalize(n * max(detail.z, 0.01) + (t * detail.x + b * detail.y) * scale);
  let facing = dot(n, away);
  if (facing < 0.02) { n = normalize(n + away * (0.02 - facing)); }
  let colour = clamp(albedo.rgb * in.tint, vec3f(0.0), vec3f(1.0));
  return Pixel(vec4f(sqrt(colour), part.leaf), vec4f(n, height));
}

struct Rigid {
  @builtin(position) clip: vec4f,
  @location(0) colour: vec3f,
  @location(1) normal: vec3f,
  @location(2) height: f32,
  @location(3) local: vec4f,
  @location(4) @interpolate(flat) finish: u32,
  @location(5) @interpolate(flat) tangent: vec3f,
  @location(6) @interpolate(flat) basinDepth: f32,
}

@vertex
fn rigidVertex(
  @location(0) position: vec3f, @location(1) normal: vec4f, @location(2) colour: vec4f,
  @location(3) uv: vec2f,
  @location(6) x: vec4f, @location(7) y: vec4f, @location(8) z: vec4f, @location(9) origin: vec4f,
) -> Rigid {
  let basis = mat3x3f(x.xyz, y.xyz, z.xyz);
  let point = basis * position + origin.xyz;
  let finish = u32(round(uv.x));
  // On a pitched roof the tile courses follow the ridge.
  let swapAxes = select(abs(normal.x) > 0.65, abs(normal.x) > abs(normal.z), finish == 3u);
  let along = select(x.xyz, z.xyz, swapAxes);
  return Rigid(clipPosition(point), sqrt(colour.rgb), basis * normal.xyz,
               heightOf(point), vec4f(position, f32(swapAxes)), finish, along, uv.y);
}

// Surface coordinates remain fixed to the building through camera turns.
fn fleck(p: vec2f) -> f32 {
  let cell = bitcast<vec2u>(vec2i(floor(p)));
  return f32(scramble(cell.x ^ scramble(cell.y)) >> 8u) / 16777216.0;
}

fn grain(p: vec2f) -> f32 {
  let f = smoothstep(vec2f(0.0), vec2f(1.0), fract(p));
  return mix(mix(fleck(p), fleck(p + vec2f(1, 0)), f.x),
             mix(fleck(p + vec2f(0, 1)), fleck(p + 1.0), f.x), f.y) - 0.5;
}

@fragment
fn rigidFragment(in: Rigid) -> Pixel {
  var normal = normalize(in.normal);
  let pixelsPerMetre = pixelsPerMetreAt(in.height);
  if (in.finish == 11u) { return Pixel(vec4f(in.colour*0.48, 0.20), vec4f(normal, in.height)); }
  if (in.finish == 10u) { return Pixel(vec4f(in.colour, 0.25), vec4f(normal, in.height)); }
  if (in.finish == 0u) {
    return Pixel(vec4f(in.colour, 0.0), vec4f(normal, in.height));
  }
  let horizontal = abs(normal.y) > 0.64;
  let side = in.local.w > 0.5;
  let roof = in.finish == 3u;
  let top = select(in.local.xz, in.local.zx, roof && side);
  let p = select(vec2f(select(in.local.x, in.local.z, side), in.local.y), top, horizontal);
  let detail = smoothstep(7.0, 47.0, pixelsPerMetre);
  let fine = grain(p * 42.0) * detail;
  let mottling = grain(p * 2.7) + grain(p * 9.0) * 0.6;
  var colour = in.colour * (1.0 + 0.085 * mottling + 0.14 * fine);
  let tangent = normalize(in.tangent - dot(normal, in.tangent) * normal);
  let across = cross(normal, tangent);
  if (in.finish == 2u || in.finish == 5u || in.finish == 8u) {
    // Staggered travertine, with a sliver of bevel on either side of a joint.
    let road = in.finish != 2u;
    let forum = in.finish == 8u;
    let slab = select(vec2f(0.78, 0.52), vec2f(1.22, 0.84), forum);
    let size = select(vec2f(0.62, 0.31), slab, road);
    var q = p / size;
    q.x += floor(q.y) * 0.5 + 0.2 * fleck(vec2f(0.0, floor(q.y)));
    q += vec2f(fine, grain(p * 23.0)) * 0.028;
    if (road) {
      q += vec2f(mottling, grain(p * 3.8)) * select(0.09, 0.035, forum);
    }
    let block = fleck(q);
    let joint = (0.5 - abs(fract(q) - 0.5)) * size;
    let seam = min(joint.x, joint.y) + fine * 0.012;
    let bevel = sign(fract(q) - 0.5) * (1.0 - smoothstep(vec2f(0.0), vec2f(0.029), joint));
    normal = normalize(normal + (tangent * bevel.x + across * bevel.y) * 0.22 * detail);
    let wear = select(0.18, 0.29, road);
    let grout = select(0.019, 0.042, road);
    colour *= (1.0 + (block - 0.5) * wear) * (1.0 - (0.13 + 0.38 * detail) * (1.0 - smoothstep(0.0, grout, seam)));
    if (road) {
      let weather = grain(p * 0.36) + 0.45 * mottling + fine;
      let dust = smoothstep(-0.6, 0.8, weather);
      colour *= mix(vec3f(0.69, 0.63, 0.57), vec3f(1.07, 1.04, 1.0), dust);
      normal = normalize(normal + detail * vec3f(fine, 0.0, mottling) * 0.19);
      if (forum) {
        colour *= 1.0;
      } else {
        // Basalt on the gate roads, pale kerbs and smaller setts in the side streets.
        let offset = min(abs(p.x), abs(p.y));
        let rut = abs(offset - 0.72 + mottling * 0.045);
        let wheel = 0.84 + 0.16 * smoothstep(0.0, 0.16, rut);
        let basalt = vec3f(0.48, 0.53, 0.59) * wheel;
        let kerb = 1.0 - smoothstep(0.15, 0.19, abs(offset - 3.15));
        let surface = mix(basalt, vec3f(0.74, 0.72, 0.71), step(3.15, offset));
        colour *= mix(surface, vec3f(1.12, 1.06, 0.96), kerb);
      }
    }
  } else if ((roof && horizontal) || in.finish == 9u) {
    // The cover tiles curve across their width. Use the building axes even
    // on their steep sides so the seams wrap across the whole profile.
    let cover = in.finish == 9u;
    let course = select(p, in.local.xz, cover) / vec2f(0.38, 0.49);
    let channel = floor(course.x + select(0.0, 0.5, cover));
    let down = abs(course.y) + fleck(vec2f(channel, 0.0)) * 0.14;
    let clay = fleck(vec2f(channel, floor(down)));
    let seam = 1.0 - smoothstep(0.0, 0.16, fract(down));
    let toe = smoothstep(0.84, 1.0, fract(down));
    let hollow = 1.0 - smoothstep(0.16, 0.47, abs(fract(course.x) - 0.5));
    let relief = select(0.55 + 0.39 * hollow, 1.07, cover);
    let weight = smoothstep(4.0, 16.0, pixelsPerMetre);
    colour *= mix(0.88, relief * (1.0 - 0.46 * seam + 0.13 * toe), weight);
    colour *= vec3f(0.82, 0.76, 0.74) + vec3f(0.32, 0.41, 0.37) * clay;
  } else if (in.finish == 4u) {
    colour *= 1.0 + grain(p * vec2f(51.0, 3.0)) * detail * 0.29;
  } else if (in.finish == 6u) {
    // Falling streams catch the light as they descend from the upper bowl.
    colour *= 1.0 + grain(vec2f(p.x * 5.0, p.y * 19.0 + view.time * 22.0)) * 0.54;
  } else if (in.finish == 7u) {
    colour *= 1.0 + 0.04 * sin(p.x * 37.0);
  }
  // Road dust and a darker foot on walls where paving meets plaster.
  if (!horizontal) {
    let patina = smoothstep(0.0, 0.91, in.local.y + mottling * 0.39);
    colour *= mix(vec3f(0.53, 0.49, 0.46), vec3f(1.0), patina);
    colour *= 1.0 + detail * grain(p * vec2f(6.8, 1.2)) * 0.12;
  }
  return Pixel(vec4f(colour, 0.0), vec4f(normal, in.height));
}
`,ra=`// Ray queries against the world. Expects view.wgsl and world.wgsl.

@group(0) @binding(0) var<uniform> view: View;
@group(0) @binding(1) var<uniform> world: World;
@group(0) @binding(2) var heights: texture_2d<f32>;
@group(0) @binding(3) var linearRepeat: sampler;
@group(0) @binding(4) var soil: texture_2d<f32>;
@group(0) @binding(5) var groundAlbedo: texture_2d_array<f32>;
@group(0) @binding(6) var voxels: texture_3d<u32>; // of filled blocks, see below
@group(0) @binding(7) var<storage, read> cells: array<vec4f>; // first part, count, roof, ground top
@group(0) @binding(8) var<storage, read> brickParts: array<BrickPart>;
@group(0) @binding(10) var<storage, read> directories: array<u32>; // what each block of a brick holds

// Rays carry only what finds the surface again. \`matterAt\` works out the rest for the last hit.
struct Hit {
  distance: f32, // negative on a miss
  texel: u32, // colour and opacity of the voxel
  source: u32, // brick part, then two bits per axis for the faces crossed last
}

struct Matter {
  albedo: vec3f,
  normal: vec3f, // zero for foliage, which scatters in all directions
}

const MISS = Hit(-1.0, 0u, 0u);
const GROUND = 0xffffffffu; // as a source
const FAR = 400.0;
const SOLID = 217u; // opacity of 255 above which a voxel counts as a surface
override STOP_ABOVE = false; // pays off in small shaders only, the light pass gets slower
const SELF_SKIP = 2.0; // voxels ignored around the ray origin. Screen-space rays cover that gap.

// A brick is a box of blocks, and a block is 8 x 8 x 8 voxels. Only blocks that hold something are
// stored. The directory tells where, or how far a ray may go from an empty one. A stored
// voxel is a colour and an opacity, or tells how many voxels a ray may jump if it is empty.
// Keep in step with voxelize.js. BLOCK and DIRECTORY_STEP come from sizes.js.
const FILLED = 0x80000000u;

// Where a stored block lies in the texture, which is 32 blocks wide and high.
fn blockPlace(entry: u32) -> vec3i {
  return vec3i((vec3u(entry & ~FILLED) >> vec3u(0u, 5u, 10u)) & vec3u(31u, 31u, 0xffffu)) * BLOCK;
}

fn unpackBlocks(bits: u32) -> vec3i { return vec3i((vec3u(bits) >> vec3u(0u, 5u, 10u)) & vec3u(31u)) * BLOCK; }

// How far a ray may jump, from three bits for each way it can head. Either 1, 2, 3, 4, 6, 8, 12 or 16
// voxels from an empty voxel, or 8, 10, 12, 14, 16, 24, 32 or 38 from the near corner of an empty block.
fn reachOf(bits: u32, shift: u32, isBlock: bool) -> i32 {
  let code = ((bits >> shift) & 7u) * 4u;
  return select(i32((0xFB753210u >> code) & 15u) + 1, i32((0xFC843210u >> code) & 15u) * 2 + BLOCK, isBlock);
}

// Walks one brick between two distances. Empty voxels know how much open space lies ahead.
fn traceBrick(index: u32, part: BrickPart, origin: vec3f, direction: vec3f, near: f32, far: f32) -> Hit {
  let c = part.cosine;
  let s = part.sine;
  let offset = origin - part.corner;
  let start = vec3f(c * offset.x - s * offset.z, offset.y / part.voxelMetres, s * offset.x + c * offset.z);
  let turned = vec3f(c * direction.x - s * direction.z, direction.y / part.voxelMetres, s * direction.x + c * direction.z);
  // Never exactly along an axis.
  let ray = select(turned, vec3f(1e-4), abs(turned) < vec3f(1e-4));
  let inverse = 1.0 / ray;

  let low = unpackBlocks(part.low);
  let high = unpackBlocks(part.high);
  let t0 = (vec3f(low) - start) * inverse;
  let t1 = (vec3f(high) - start) * inverse;
  let enter = min(t0, t1);
  let leave = max(t0, t1);
  var t = max(max(near, SELF_SKIP * part.voxelMetres), max(enter.x, max(enter.y, enter.z)));
  let end = min(far, min(leave.x, min(leave.y, leave.z)));
  if (t >= end) { return MISS; }

  let forward = sign(ray);
  let ahead = ray > vec3f(0.0);
  let shift = dot(vec3u(ahead), vec3u(3u, 6u, 12u)); // to the three bits for this way
  let towards = select(vec3i(-1), vec3i(1), ahead);
  let cornerNear = select(vec3i(1), vec3i(0), ahead); // corner of a box, seen from where the ray comes from
  let directory = (part.low >> 15u) * DIRECTORY_STEP;
  let size = vec2i((vec2u(part.high) >> vec2u(15u, 20u)) & vec2u(31u));
  // One random number decides how much opacity the ray survives. Multiplying up the
  // transmittance gives the same odds as rolling a die in every voxel.
  let luck = random();
  var transmittance = 1.0;
  var voxel = clamp(vec3i(floor(start + ray * t)), low, high - 1);
  var axis = vec3f(0.0); // the faces crossed last, pointing along the ray
  for (var i = 0; i < 200 && t < end; i++) {
    let block = voxel >> vec3u(3u);
    let entry = directories[directory + u32(block.x + size.x * (block.y + size.y * block.z))];
    var corner = (block + cornerNear) * BLOCK;
    var reach = 0;
    if (entry < FILLED) {
      reach = reachOf(entry, shift, true);
    } else {
      let texel = textureLoad(voxels, blockPlace(entry) + (voxel & vec3i(BLOCK - 1)), 0).x;
      let opacity = texel >> 24u;
      corner = voxel + cornerNear;
      reach = select(reachOf(texel, shift, false), 1, opacity > 0u);
      transmittance *= 1.0 - f32(opacity) / 255.0;
      if (transmittance < luck) {
        let faces = dot(vec3u(axis + 1.0), vec3u(1u, 4u, 16u));
        return Hit(t, texel, (index << 6u) | faces);
      }
    }
    let edge = vec3f(corner + towards * reach);
    let exits = (edge - start) * inverse;
    t = max(t, min(exits.x, min(exits.y, exits.z)));
    axis = select(vec3f(0.0), forward, exits <= vec3f(t));
    voxel = clamp(vec3i(floor(start + ray * t + axis * 1e-3)), low, high - 1);
  }
  return MISS;
}

// Refines a crossing between a point above the ground and one below it.
fn groundHit(origin: vec3f, direction: vec3f, above: f32, below: f32) -> f32 {
  var range = vec2f(above, below);
  for (var i = 0; i < 6; i++) {
    let middle = (range.x + range.y) * 0.5;
    let p = origin + direction * middle;
    range = select(vec2f(range.x, middle), vec2f(middle, range.y), p.y > groundHeight(p.xz));
  }
  return range.x;
}

fn groundMatter(p: vec2f) -> Matter {
  var blend = groundBlend(p);
  var albedo = vec3f(0.0);
  var total = 0.0;
  for (var layer = 0u; layer < GROUND_LAYERS; layer++) {
    if (blend[layer] < 0.01) { continue; }
    albedo += blend[layer] * textureSampleLevel(groundAlbedo, linearRepeat, p / GROUND_METRES, layer, 7.0).rgb;
    total += blend[layer];
  }
  // Water darkens the bed below it on the way in and out.
  let depth = max(0.0, waterLevel(p) - groundHeight(p));
  return Matter(albedo / max(total, 0.01) * exp(-2.4 * depth * world.waterAbsorption), groundNormal(p));
}

fn matterAt(hit: Hit, p: vec3f) -> Matter {
  if (hit.source == GROUND) { return groundMatter(p.xz); }
  let texel = unpack4xU8(hit.texel);
  let colour = vec3f(texel.rgb) / 255.0;
  if (texel.a <= SOLID) { return Matter(colour * colour, vec3f(0.0)); }
  let index = hit.source >> 6u;
  let part = brickParts[index];
  let n = 1.0 - vec3f((vec3u(hit.source) >> vec3u(0u, 2u, 4u)) & vec3u(3u)); // against the ray
  let turn = vec2f(part.cosine, part.sine) * part.voxelMetres;
  let normal = vec3f(turn.x * n.x + turn.y * n.z, n.y, turn.x * n.z - turn.y * n.x);
  return Matter(colour * colour, normal);
}

// Steps through the flat grid. Everything inside a cell is tested before moving on, so the
// first cell with a hit ends the ray. With \`anyHit\` the first blocker found ends it.
fn traceRay(origin: vec3f, along: vec3f, limit: f32, anyHit: bool) -> Hit {
  let direction = select(along, vec3f(1e-5), abs(along) < vec3f(1e-5));
  let p = origin.xz / CELL;
  let low = vec2i(world.corner / CELL);
  var cell = vec2i(floor(p));
  let forward = vec2i(sign(direction.xz));
  let delta = abs(CELL / direction.xz);
  var next = (vec2f(cell) + vec2f(direction.xz > vec2f(0.0)) - p) * CELL / direction.xz;
  // Distance at which a climbing ray clears the tallest tree.
  let clear = select(limit, min(limit, (world.top - origin.y) / direction.y), direction.y > 0.0);
  // A ray that climbs faster than the steepest slope leaves the ground for good.
  let mayDescend = direction.y < world.steepest * length(direction.xz);
  var t = 0.0;
  while (t < clear && all(cell >= low) && all(cell < low + WINDOW_CELLS)) {
    let leave = min(min(next.x, next.y), clear);
    let data = cells[cellIndex(cell)];
    let lowest = origin.y + direction.y * select(t, leave, direction.y < 0.0);
    if (lowest < data.z) {
      var hit = MISS;
      var nearest = leave;
      if (lowest < data.w && mayDescend) {
        // Four samples per cell are enough for rolling hills.
        var before = t;
        for (var i = 1; i <= 4; i++) {
          let after = mix(t, leave, f32(i) * 0.25);
          let q = origin + direction * after;
          if (q.y < groundHeight(q.xz)) {
            nearest = groundHit(origin, direction, before, after);
            hit = Hit(nearest, 0u, GROUND);
            break;
          }
          before = after;
        }
        if (anyHit && hit.distance >= 0.0) { return hit; }
      }
      for (var i = 0u; i < u32(data.y); i++) {
        let index = u32(data.x) + i;
        let part = brickParts[index];
        // The tallest come first. Once the ray passes over one, it passes over the rest.
        if (STOP_ABOVE && lowest > part.corner.y + f32(unpackBlocks(part.high).y) * part.voxelMetres) { break; }
        let found = traceBrick(index, part, origin, direction, t, nearest);
        if (found.distance >= 0.0) {
          if (anyHit) { return found; }
          hit = found;
          nearest = found.distance;
        }
      }
      if (hit.distance >= 0.0) { return hit; }
    }
    t = leave;
    let alongX = next.x < next.y;
    cell += select(vec2i(0, forward.y), vec2i(forward.x, 0), alongX);
    next += select(vec2f(0.0, delta.y), vec2f(delta.x, 0.0), alongX);
  }
  return MISS;
}

fn visibility(origin: vec3f, direction: vec3f, limit: f32) -> f32 {
  return select(1.0, 0.0, traceRay(origin, direction, limit, true).distance >= 0.0);
}
`,ia=`// The radiance cache: a dense block of cells around the camera. Expects rays.wgsl and a storage
// buffer named \`cache\`.
//
// Each cell keeps the light arriving from all directions (without the sun), its main
// direction, and how much of the sun gets through. Rays end here instead of bouncing on.
//
// The block never grows, however large the world is. It wraps around in all three directions, so
// ground that falls behind hands its cells to the ground ahead. Every cell remembers which place
// it holds. Whoever asks for another place finds it empty.

struct CacheCell {
  mean: vec3f, sun: f32,
  // Mean of radiance times direction, one vector per colour channel.
  red: vec3f, place: u32, // zero when empty
  green: vec3f, age: f32, // refreshes
  blue: vec3f, pad: f32,
}

// CACHE_CELL, CACHE_SIDE, CACHE_LAYERS and CACHE_SLICES come from sizes.js.
const FOLIAGE_GAIN = 1.5; // reflected plus transmitted light, relative to albedo

fn cacheIndex(cell: vec3i) -> i32 {
  let c = cell.xz & vec2i(CACHE_SIDE - 1);
  return c.x + CACHE_SIDE * (c.y + CACHE_SIDE * ((cell.y + CACHE_LAYERS * 64) % CACHE_LAYERS));
}

// One number per cell of the whole world, up to six kilometres across.
fn placeOf(cell: vec3i) -> u32 {
  let c = vec3u(cell + vec3i(2048, 64, 2048));
  return c.x | (c.z << 12u) | (c.y << 24u);
}

fn cacheCell(cell: vec3i) -> CacheCell {
  let found = cache[cacheIndex(cell)];
  if (found.place != placeOf(cell)) { return CacheCell(); }
  return found;
}

fn cacheAt(p: vec3f) -> CacheCell { return cacheCell(vec3i(floor(p / CACHE_CELL))); }

// Jittering the lookup by one cell equals trilinear filtering once samples are averaged.
fn readCache(p: vec3f) -> CacheCell {
  let offset = vec3f(random(), random(), random()) - 0.5;
  var cell = cacheAt(p + offset * CACHE_CELL);
  if (cell.place == 0u) { cell = cacheAt(p); }
  if (cell.place == 0u) { cell = cacheAt(p + vec3f(0.0, CACHE_CELL, 0.0)); }
  return cell;
}

// Light leaving a surface toward a ray that just hit it.
fn shade(matter: Matter, p: vec3f) -> vec3f {
  let light = readCache(p);
  let n = matter.normal;
  if (all(n == vec3f(0.0))) {
    return matter.albedo * FOLIAGE_GAIN * (light.mean + view.sunColour * light.sun / (4.0 * PI));
  }
  let bounced = light.mean + 2.0 * vec3f(dot(light.red, n), dot(light.green, n), dot(light.blue, n));
  let direct = view.sunColour * light.sun * max(0.0, dot(n, view.sunDirection)) / PI;
  return matter.albedo * (max(bounced, vec3f(0.0)) + direct);
}

fn incoming(origin: vec3f, direction: vec3f, reach: f32) -> vec3f {
  let hit = traceRay(origin, direction, reach, false);
  if (hit.distance >= 0.0) {
    let p = origin + direction * hit.distance;
    return shade(matterAt(hit, p), p);
  }
  // A ray that stopped early asks the cache what lies further along. Open air means sky.
  let end = origin + direction * reach;
  let light = cacheAt(end);
  if (end.y > world.top || light.place == 0u) { return sky(direction); }
  let ahead = 3.0 * vec3f(dot(light.red, direction), dot(light.green, direction), dot(light.blue, direction));
  return max(light.mean + ahead, vec3f(0.0));
}

// --- Lamps ----------------------------------------------------------------

const LAMP_FULL = 0.05; // irradiance above which every frame gets a lamp ray

struct LampSample { direction: vec3f, distance: f32, irradiance: vec3f }

// Picks one lamp, the more often the more light it can send here. Its sample stands for all of them.
// A zero normal means that light counts from every side.
fn pickLamp(p: vec3f, n: vec3f) -> LampSample {
  let flat = dot(n, n) > 0.0;
  var total = 0.0;
  var chosen = 0u;
  var share = 1.0;
  for (var i = 0u; i < u32(view.lampCount); i++) {
    let lamp = view.lamps[2u * i];
    let radius = view.lamps[2u * i + 1u].x;
    if (radius < 0.0 && p.y < view.lake.x) { continue; } // the bed stays dark, or it would veil the mirror
    let offset = lamp.xyz - p;
    let d2 = max(dot(offset, offset), radius * radius);
    var weight = lamp.w / d2;
    if (weight < 1e-4) { continue; }
    if (flat) { weight *= 0.02 + max(0.0, dot(n, offset) * inverseSqrt(d2) + 0.1); }
    total += weight;
    if (random() * total < weight) { chosen = i; share = weight; }
  }
  if (total == 0.0) { return LampSample(vec3f(0.0, 1.0, 0.0), 0.0, vec3f(0.0)); }
  let lamp = view.lamps[2u * chosen];
  let radius = abs(view.lamps[2u * chosen + 1u].x);
  let tint = 1.0 + view.lamps[2u * chosen + 1u].yzw;
  let middle = lamp.xyz - p;
  let offset = middle + sphereDirection(random2()) * radius * 0.8;
  let distance = length(offset);
  let irradiance = view.lampColour * tint * lamp.w / max(distance * distance, 0.04) * (total / share);
  // The lamp has a housing. Rays stop in front of it.
  return LampSample(offset / distance, max(0.0, min(distance, length(middle) - radius)), irradiance);
}

// The share of frames in which a point needs a lamp ray.
fn lampOdds(lamp: LampSample) -> f32 {
  let odds = luminance(lamp.irradiance) / LAMP_FULL;
  return select(0.0, clamp(odds, 0.15, 1.0), odds > 0.02);
}

// What a lamp sends into a mirror ray that ends on it. Zero for everything else.
fn glowOf(hit: Hit, albedo: vec3f) -> vec3f {
  if (hit.source == GROUND) { return vec3f(0.0); }
  let opacity = hit.texel >> 24u;
  if (opacity == 254u) { return albedo * 2.8 * view.glow; }
  if (opacity == 255u) { return FEAST_GLOW * view.feast * view.glow; }
  return vec3f(0.0);
}
`,aa=`// Finds what was already known about a surface before the camera moved. Expects view.wgsl and a texture
// named \`shapeBefore\`: normal and height of the last traced frame.

// How far two heights may lie apart and still belong to one surface.
fn sameSurface(height: f32, before: f32, leaf: bool) -> bool {
  let room = select(0.05 + 0.007 * abs(height), 0.3 + 0.02 * abs(height), leaf);
  return abs(height - before) < room;
}

// The nearest pixel of the last frame that showed this surface, or -1.
fn sourceOf(pixel: vec2i, height: f32, leaf: bool) -> vec2i {
  if (view.moved == 0.0) { return pixel; }
  let place = previousPlace(pixel, height);
  let source = vec2i(floor(place.xy));
  if (!onScreen(source) || place.z > -view.near) { return vec2i(-1); }
  for (var i = 0; i < 5; i++) {
    let q = clamp(source + vec2i(select(0, 3 - 2 * i, i == 1 || i == 2), select(0, 7 - 2 * i, i > 2)), vec2i(0), vec2i(view.size) - 1);
    if (sameSurface(place.z, textureLoad(shapeBefore, q, 0).a, leaf)) { return q; }
  }
  return vec2i(-1);
}
`,oa=`// The bridge between rasterising and ray tracing. As surfaces pass through, it sorts them by
// how they meet the sun and lists the pixels that need a sun ray this frame:
//
//   AWAY    turned from the sun. Never listed.
//   SETTLED well inside light or shade. Listed every few frames, otherwise the carried answer holds.
//   EDGE    on the terminator or a shadow outline. Always listed.
//
// Finished pixels rest, whatever they are.

struct SunQueue { groups: atomic<u32>, groupsY: u32, groupsZ: u32, count: atomic<u32>, pixels: array<u32> }

@group(0) @binding(0) var<uniform> view: View;
@group(0) @binding(1) var albedoBuffer: texture_2d<f32>;
@group(0) @binding(2) var normalBuffer: texture_2d<f32>;
@group(0) @binding(3) var carried: texture_2d<f32>; // sun visibility, then bounce light
@group(0) @binding(4) var previousLight: texture_2d<f32>; // sample count in alpha
@group(0) @binding(5) var sunlightOut: texture_storage_2d<rg32float, write>;
@group(0) @binding(6) var<storage, read_write> queue: SunQueue;
@group(0) @binding(7) var shapeBefore: texture_2d<f32>;

const AWAY = -2.0;
const CARRY = -1.0;
const SETTLED_INTERVAL = 4u; // frames between rays where the answer is settled
const MIN_SAMPLES = 8.0; // before the carried visibility can be trusted
const DISAGREEMENT = 0.08; // between neighbours, as a share of full sunlight
const SUN_GROUP = 256u; // threads per group in sun.wgsl

// Bark and ground turned away are dark. Leaves turned away still glow, so they count as facing.
fn facesSun(pixel: vec2i) -> bool {
  let normal = textureLoad(normalBuffer, pixel, 0).xyz;
  let leaf = textureLoad(albedoBuffer, pixel, 0).a > 0.5;
  return leaf || dot(normal, view.sunDirection) > 0.0;
}

fn onEdge(pixel: vec2i, source: vec2i, samples: f32) -> bool {
  if (samples < MIN_SAMPLES) { return true; }
  let facing = facesSun(pixel);
  let visible = textureLoad(carried, source, 0).x;
  for (var i = 0; i < 9; i++) {
    let offset = vec2i(i % 3, i / 3) - 1;
    if (onScreen(pixel + offset) && facesSun(pixel + offset) != facing) { return true; }
    if (onScreen(source + offset) && abs(textureLoad(carried, source + offset, 0).x - visible) > DISAGREEMENT) { return true; }
  }
  return false;
}

var<workgroup> found: atomic<u32>;
var<workgroup> firstSlot: u32;

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u, @builtin(local_invocation_index) thread: u32) {
  let pixel = vec2i(id.xy);
  var interval = 0u; // zero when no ray is needed
  if (onScreen(pixel)) {
    if (view.sunColour.b > 0.0 && textureLoad(normalBuffer, pixel, 0).a < 0.0 && facesSun(pixel)) {
      let leaf = textureLoad(albedoBuffer, pixel, 0).a > 0.5;
      let source = sourceOf(pixel, textureLoad(normalBuffer, pixel, 0).a, leaf);
      let previous = select(0.0, textureLoad(previousLight, max(source, vec2i(0)), 0).a, source.x >= 0);
      let samples = min(previous, view.historyLimit);
      if (samples < FINISHED) {
        let due = (scramble(id.x + scramble(id.y)) + u32(view.frame)) % SETTLED_INTERVAL == 0u;
        interval = select(select(0u, SETTLED_INTERVAL, due), 1u, onEdge(pixel, source, samples));
      }
      textureStore(sunlightOut, pixel, vec4f(CARRY, 1.0, 0.0, 0.0));
    } else {
      textureStore(sunlightOut, pixel, vec4f(AWAY, 1.0, 0.0, 0.0));
    }
  }

  // Each tile claims its slots in one go. Its pixels stay together, so their rays do too.
  var slot = 0u;
  if (interval > 0u) { slot = atomicAdd(&found, 1u); }
  workgroupBarrier();
  if (thread == 0u) {
    let count = atomicLoad(&found);
    firstSlot = atomicAdd(&queue.count, count);
    atomicMax(&queue.groups, (firstSlot + count + SUN_GROUP - 1u) / SUN_GROUP);
  }
  let first = workgroupUniformLoad(&firstSlot);
  if (interval > 0u) { queue.pixels[first + slot] = id.x | (id.y << 14u) | (interval << 28u); }
}
`,sa=`// Refreshes one slice of the radiance cache per frame. Its rays end in the cache itself,
// so light gains a bounce with every refresh.

@group(0) @binding(9) var<storage, read_write> cache: array<CacheCell>;

const RAYS = 4u;
const BELOW_GROUND = 2; // layers under the middle of a column, for slopes
const SETTLED = 256.0; // refreshes after which a cell rests, until the light changes
const LEARNING = 24.0; // the most that counts near the edge of the window, where the neighbours are missing
const EDGE = 48.0; // metres

// Counts up from \`start\` through the cells that share a slot and finds the one that is covered.
fn unwrap(slot: vec2i, start: vec2i, size: i32) -> vec2i { return start + ((slot - start) % size + size) % size; }

@compute @workgroup_size(4, 4, 4)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let frame = u32(view.frame);
  // Interleave the slices, so neighbouring cells refresh at different times.
  let slot = vec3i(vec3u(id.x, id.y * CACHE_SLICES + (id.x + id.z * 3u + frame) % CACHE_SLICES, id.z));
  let column = unwrap(slot.xz, vec2i(view.cacheCorner), CACHE_SIDE);
  let middle = (vec2f(column) + 0.5) * CACHE_CELL;
  let most = select(SETTLED, LEARNING, windowEdge(middle) < EDGE);

  // The layers follow the ground up and down, so mountains need no taller cache than plains.
  let floorLayer = i32(floor(groundHeight(middle) / CACHE_CELL)) - BELOW_GROUND;
  let cell = vec3i(column.x, unwrap(vec2i(slot.y), vec2i(floorLayer), CACHE_LAYERS).x, column.y);
  let index = cacheIndex(cell);
  let old = cacheCell(cell);
  let refreshes = min(old.age, view.cacheRefreshes);
  if (refreshes >= SETTLED) { return; }
  seed = scramble(u32(index) ^ scramble(frame));

  let corner = vec3f(cell) * CACHE_CELL;
  let top = corner.y + CACHE_CELL;
  var p = corner + vec3f(random(), random(), random()) * CACHE_CELL;
  let ground = groundHeight(p.xz) + 0.1;
  if (ground > top) { return; }
  if (p.y < ground) { p.y = mix(ground, top, random()); }
  let roof = cells[cellIndex(vec2i(floor(p.xz / CELL)))].z;
  if (corner.y > roof + CACHE_CELL) { return; } // open air, where no ray can end

  var fresh = CacheCell();
  fresh.sun = visibility(p, sunSample(random2()), FAR);
  for (var i = 0u; i < RAYS; i++) {
    let direction = sphereDirection(vec2f((f32(i) + random()) / f32(RAYS), random()));
    gather(&fresh, incoming(p, direction, FAR) / f32(RAYS), direction);
  }
  if (view.lampCount > 0.0) {
    let lamp = pickLamp(p, vec3f(0.0));
    if (luminance(lamp.irradiance) > 1e-4) {
      gather(&fresh, min(lamp.irradiance, vec3f(6.0)) * visibility(p, lamp.direction, lamp.distance) / (4.0 * PI), lamp.direction);
    }
  }

  // A plain average would hold on to light from before a change. Weighing fresh samples three times
  // as much lets old light fade with the cube of time.
  let t = select(min(0.5, 3.0 / (refreshes + 3.0)), 1.0, old.place == 0u);
  cache[index] = CacheCell(
    mix(old.mean, fresh.mean, t), mix(old.sun, fresh.sun, t),
    mix(old.red, fresh.red, t), placeOf(cell),
    mix(old.green, fresh.green, t), min(old.age + 1.0, most),
    mix(old.blue, fresh.blue, t), 0.0,
  );
}

fn gather(cell: ptr<function, CacheCell>, light: vec3f, direction: vec3f) {
  (*cell).mean += light;
  (*cell).red += light.r * direction;
  (*cell).green += light.g * direction;
  (*cell).blue += light.b * direction;
}
`,ca=`// The visible surface under a pixel, and rays that start from it. Expects rays.wgsl.

@group(1) @binding(0) var albedoBuffer: texture_2d<f32>;
@group(1) @binding(1) var normalBuffer: texture_2d<f32>;
@group(1) @binding(2) var depthBuffer: texture_depth_2d;

const NEAR_REACH = 0.8; // metres covered by screen-space rays
const NEAR_STEPS = 8;
const NEAR_THICKNESS = 0.2;

struct Surface {
  position: vec3f,
  height: f32, // toward the eye along the axis of the lens, so it is negative
  normal: vec3f,
  albedo: vec3f,
  leaf: bool,
}

fn loadSurface(pixel: vec2i) -> Surface {
  let albedo = textureLoad(albedoBuffer, pixel, 0);
  let normal = textureLoad(normalBuffer, pixel, 0).xyz;
  let depth = textureLoad(depthBuffer, pixel, 0);
  let seen = worldPosition(vec2f(pixel) + 0.5, depth);
  let position = seen + eyeward(seen) * 0.02;
  return Surface(position, fromDepth(depth), normalize(normal), albedo.rgb * albedo.rgb, albedo.a > 0.5);
}

// Follows a ray through the depth buffer to catch grass blades and single leaves.
fn nearHit(pixel: vec2i, origin: vec3f, direction: vec3f, reach: f32) -> vec2i {
  let start = heightOf(origin);
  let climb = dot(direction, view.toEye);
  let bias = 1.5 / pixelsPerMetreAt(start);
  let offset = random();
  for (var i = 0; i < NEAR_STEPS; i++) {
    let t = reach * pow((f32(i) + offset) / f32(NEAR_STEPS), 1.5);
    if (start + climb * t > -view.near) { break; }
    let q = vec2i(floor(screenPosition(origin + direction * t) + view.jitter));
    if (all(q == pixel)) { continue; }
    if (!onScreen(q)) { break; }
    let gap = fromDepth(textureLoad(depthBuffer, q, 0)) - (start + climb * t);
    if (gap > bias && gap < bias + NEAR_THICKNESS) { return q; }
  }
  return vec2i(-1);
}

// Light bends as it enters water. A ray from the bed therefore starts where its light came in,
// a little below the surface so that floating leaves still block it.
fn leaveWater(p: vec3f, direction: vec3f) -> vec3f {
  let level = waterLevel(p.xz);
  let depth = level - p.y;
  let across = direction.xz / REFRACTION;
  let shift = across / sqrt(1.0 - dot(across, across)) * depth;
  return vec3f(p.x + shift.x, level, p.z + shift.y) - direction * min(depth, 0.12);
}

fn reaches(s: Surface, pixel: vec2i, direction: vec3f, distance: f32) -> f32 {
  if (nearHit(pixel, s.position, direction, min(distance, NEAR_REACH)).x >= 0) { return 0.0; }
  return visibility(s.position, direction, distance);
}

fn pixelHash(pixel: vec2i) -> u32 { return scramble(bitcast<u32>(pixel.x) + scramble(bitcast<u32>(pixel.y))); }

// An R2 sequence per pixel converges faster than plain random numbers.
fn sequence(hash: u32, dimension: u32, index: u32) -> vec2f {
  let base = vec2f(f32(scramble(hash + dimension) >> 8u), f32(scramble(hash + dimension + 77u) >> 8u)) / 16777216.0;
  return fract(base + f32(index % 4096u) * vec2f(0.7548776662, 0.569840291));
}

// The point on the sun a pixel looks at this frame. The sun and light passes must agree on it.
fn sunTarget(hash: u32) -> vec3f { return sunSample(sequence(hash, 2u, u32(view.frame))); }
`,la=`// Traces sun rays for exactly the pixels the bridge listed. Every thread has work to do.

struct SunQueue { groups: vec3u, count: u32, pixels: array<u32> }

@group(1) @binding(3) var<storage, read> queue: SunQueue;
@group(1) @binding(4) var sunlightOut: texture_storage_2d<rg32float, write>; // visibility, frames between rays

const SOFTENING = 0.085; // metres, about two voxels of the town

@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= queue.count) { return; }
  let entry = queue.pixels[id.x];
  let pixel = vec2i(vec2u(entry, entry >> 14u) & vec2u(0x3fffu));
  let hash = pixelHash(pixel);
  seed = scramble(hash ^ scramble(u32(view.frame) + 0x5bd1e995u));
  let surface = loadSurface(pixel);
  let direction = sunTarget(hash);
  var visible = 0.0;
  if (surface.position.y < waterLevel(surface.position.xz)) {
    visible = visibility(leaveWater(surface.position, direction), direction, FAR);
  } else {
    // Voxels are cubes. Starting a little to the side of the point evens out the steps of their shadows.
    var start = surface;
    if (!surface.leaf) {
      let aside = basisAround(surface.normal) * vec3f((random2() - 0.5) * SOFTENING, 0.0);
      start.position += aside;
    }
    visible = reaches(start, pixel, direction, FAR);
  }
  textureStore(sunlightOut, pixel, vec4f(visible, f32(entry >> 28u), 0.0, 0.0));
}
`,ua=`// How surfaces reflect light toward the camera. Expects view.wgsl.

var<private> toEyeHere: vec3f; // from the surface at hand

fn specular(n: vec3f, l: vec3f, roughness: f32) -> f32 {
  let h = normalize(l + toEyeHere);
  let nh = max(dot(n, h), 0.0);
  let nl = max(dot(n, l), 0.0);
  let nv = max(dot(n, toEyeHere), 0.1);
  let a = roughness * roughness;
  let d = a / (nh * nh * (a * a - 1.0) + 1.0);
  let k = (roughness + 1.0) * (roughness + 1.0) / 8.0;
  let g = 0.25 / ((nl * (1.0 - k) + k) * (nv * (1.0 - k) + k));
  let fresnel = 0.04 + 0.96 * pow(1.0 - max(dot(l, h), 0.0), 5.0);
  return d * d * g * fresnel * nl / PI;
}

// Light from one direction that a rough surface sends to the eye, per unit of irradiance.
fn reflected(albedo: vec3f, roughness: f32, n: vec3f, l: vec3f) -> vec3f {
  return albedo * max(dot(n, l), 0.0) / PI + specular(n, l, roughness);
}
`,da=`// Gathers the light of every pixel: the traced sun, one bounce ray and, near lamps, one lamp ray.
// Rays are skipped for whole 8x8 tiles: a GPU only saves time when neighbours skip together.

@group(0) @binding(9) var<storage, read> cache: array<CacheCell>;

@group(1) @binding(3) var sunlight: texture_2d<f32>; // from the bridge and the sun pass
@group(1) @binding(4) var previousLight: texture_2d<f32>;
@group(1) @binding(5) var previousAlbedo: texture_2d<f32>;
@group(1) @binding(6) var lightOut: texture_storage_2d<rgba32float, write>; // mean radiance, sample count
@group(1) @binding(7) var albedoOut: texture_storage_2d<rgba16float, write>; // mean albedo
@group(1) @binding(8) var irradianceOut: texture_storage_2d<rgba16float, write>; // input of the filter
@group(1) @binding(9) var previousCarried: texture_2d<f32>;
@group(1) @binding(10) var carriedOut: texture_storage_2d<rgba16float, write>; // mean sun visibility, mean bounce light
@group(1) @binding(11) var shapeBefore: texture_2d<f32>;

const AWAY = -2.0; // Keep in step with bridge.wgsl
const ESTABLISHED = 8.0; // samples before rays may be skipped

const BOUNCE_REACH = 8.0; // metres traced before the cache takes over
const BRIGHTEST = 12.0; // clamps rare samples that would show up as sparkles
const LEAF_TRANSMISSION = 0.5;
const LEAF_ROUGHNESS = 0.5;
const LEAF_SHEEN = 0.35; // The cards of this engine evened out the slant of single leaves. Real ones glitter more

const BARK_ROUGHNESS = 0.8;

// Thin leaves glow with light from behind. Bark and ground only reflect.
fn scatter(s: Surface, l: vec3f) -> vec3f {
  let facing = dot(s.normal, l);
  if (facing < 0.0) {
    if (!s.leaf) { return vec3f(0.0); }
    return s.albedo * vec3f(1.1, 1.0, 0.5) * LEAF_TRANSMISSION * -facing / PI;
  }
  if (s.leaf) { return s.albedo * facing / PI + LEAF_SHEEN * specular(s.normal, l, LEAF_ROUGHNESS); }
  return reflected(s.albedo, BARK_ROUGHNESS, s.normal, l);
}

// Light reaching the surface from everywhere but the sun and lantern, before its albedo.
fn bounceLight(s: Surface, pixel: vec2i, xi: vec2f) -> vec3f {
  var n = s.normal;
  var gain = 1.0;
  if (s.leaf) {
    gain += LEAF_TRANSMISSION;
    if (random() * gain < LEAF_TRANSMISSION) { n = -n; }
  }
  let direction = cosineDirection(n, xi);
  let near = nearHit(pixel, s.position, direction, NEAR_REACH);
  if (near.x < 0) { return gain * incoming(s.position, direction, BOUNCE_REACH); }
  let other = loadSurface(near);
  let normal = select(other.normal, vec3f(0.0), other.leaf);
  return gain * shade(Matter(other.albedo, normal), other.position);
}

struct Known { light: vec4f, albedo: vec4f, carried: vec4f }

// What the last traced frame knew about this surface. While the camera moves, the four pixels around its
// former place are blended, but only those that showed the same surface.
fn known(pixel: vec2i, height: f32, leaf: bool) -> Known {
  if (view.moved == 0.0) {
    return Known(textureLoad(previousLight, pixel, 0), textureLoad(previousAlbedo, pixel, 0), textureLoad(previousCarried, pixel, 0));
  }
  var sum = Known();
  let place = previousPlace(pixel, height);
  if (place.z > -view.near) { return sum; }
  let corner = floor(place.xy - 0.5);
  let f = place.xy - 0.5 - corner;
  var total = 0.0;
  for (var i = 0; i < 4; i++) {
    let step = vec2i(i & 1, i >> 1);
    let q = vec2i(corner) + step;
    if (!onScreen(q) || !sameSurface(place.z, textureLoad(shapeBefore, q, 0).a, leaf)) { continue; }
    let side = mix(1.0 - f, f, vec2f(step));
    let weight = side.x * side.y + 1e-4;
    sum.light += textureLoad(previousLight, q, 0) * weight;
    sum.albedo += textureLoad(previousAlbedo, q, 0) * weight;
    sum.carried += textureLoad(previousCarried, q, 0) * weight;
    total += weight;
  }
  if (total < 0.02) { return Known(); }
  return Known(sum.light / total, sum.albedo / total, sum.carried / total);
}

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let pixel = vec2i(id.xy);
  if (!onScreen(pixel)) { return; }
  let mark = textureLoad(albedoBuffer, pixel, 0).a;
  let open = textureLoad(depthBuffer, pixel, 0) >= 1.0;
  let level = select(textureLoad(normalBuffer, pixel, 0).a, -HORIZON, open);
  let old = known(pixel, level, mark > 0.5);
  let history = old.light;
  var albedo = old.albedo;
  var carried = old.carried;
  if (isFinished(history.a)) {
    textureStore(lightOut, pixel, history);
    textureStore(albedoOut, pixel, albedo);
    textureStore(irradianceOut, pixel, vec4f(history.rgb / max(albedo.rgb, vec3f(0.01)), history.a));
    textureStore(carriedOut, pixel, carried);
    return;
  }

  let hash = pixelHash(pixel);
  let frame = u32(view.frame);
  seed = scramble(hash ^ scramble(frame));
  let past = min(history.a, view.historyLimit);
  let count = past + 1.0;
  if (open) {
    // The sky takes part in the average, so that twigs against it get clean edges.
    let light = mix(history.rgb, sky(normalize(rayThrough(vec2f(pixel) + 0.5 - view.jitter))), 1.0 / count);
    albedo = mix(albedo, vec4f(1.0, 1.0, 1.0, 0.0), 1.0 / count);
    textureStore(lightOut, pixel, vec4f(light, count));
    textureStore(albedoOut, pixel, fairHalf(albedo));
    textureStore(irradianceOut, pixel, vec4f(light / max(albedo.rgb, vec3f(0.01)), count));
    textureStore(carriedOut, pixel, vec4f(0.0));
    return;
  }

  let surface = loadSurface(pixel);
  toEyeHere = eyeward(surface.position);
  let established = past >= ESTABLISHED;
  let tile = scramble(id.x / 8u + scramble(id.y / 8u));

  // Bounce light. On skipped frames the carried mean stands in for a fresh ray.
  let interval = select(2u, 3u, view.moved > 0.0);
  var bounce = carried.yzw;
  if (!established || (tile + frame) % interval == 0u) {
    bounce = min(bounceLight(surface, pixel, sequence(hash, 1u, frame / interval)), vec3f(BRIGHTEST));
    let samples = select(past, past / f32(interval), established);
    carried = vec4f(carried.x, mix(carried.yzw, bounce, 1.0 / (samples + 1.0)));
  }
  var light = surface.albedo * bounce;

  // Sunlight. Pixels without a fresh ray use the visibility they carry.
  let traced = textureLoad(sunlight, pixel, 0).xy;
  if (traced.x != AWAY) {
    var reached = carried.x;
    if (traced.x >= 0.0) {
      reached = traced.x;
      carried.x = mix(carried.x, reached, 1.0 / (past / traced.y + 1.0));
    }
    light += scatter(surface, sunTarget(hash)) * view.sunColour * reached;
  }

  // One lamp out of all, picked by how much it can add. Faint light gets fewer rays that count for more,
  // so the average stays exact.
  // A lantern's own paper glows by itself, the flame inside would only bleach it.
  let paper = abs(mark - FEAST_LAMP) < 0.003 || abs(mark - LAMP) < 0.003;
  if (view.lampCount > 0.0 && !paper) {
    let lamp = pickLamp(surface.position, select(surface.normal, vec3f(0.0), surface.leaf));
    let odds = lampOdds(lamp);
    if (fract(f32(tile % 1024u) / 1024.0 + f32(frame % 1024u) * 0.6180339887) < odds) {
      let reached = reaches(surface, pixel, lamp.direction, lamp.distance);
      light += min(scatter(surface, lamp.direction) * lamp.irradiance * reached, vec3f(BRIGHTEST * 2.0)) / odds;
    }
  }

  // What the eye sees of a burning lantern follows the exposure, or its red paper would bleach at night. It is
  // hottest where one looks straight at the flame. The lake still mirrors its full power, see radiance.wgsl.
  if (abs(mark - FEAST_LAMP) < 0.003) {
    let facing = abs(dot(surface.normal, normalize(view.eye - surface.position)));
    light += mix(vec3f(2.3, 0.16, 0.02), vec3f(4.6, 0.95, 0.13), facing * facing) * view.feast / view.exposure;
  }
  if (abs(mark - LAMP) < 0.003) { light += surface.albedo * min(2.8 * view.glow, 5.2 / view.exposure); }
  light = mix(history.rgb, light, 1.0 / count);
  // Accumulate coverage alongside colour so tiny leaf edges don't flicker with the jitter.
  let leaf = select(0.0, 1.0, mark > 0.9);
  albedo = mix(albedo, vec4f(surface.albedo, leaf), 1.0 / count);
  textureStore(lightOut, pixel, vec4f(light, count));
  textureStore(albedoOut, pixel, fairHalf(albedo));
  textureStore(irradianceOut, pixel, vec4f(light / max(albedo.rgb, vec3f(0.01)), count));
  textureStore(carriedOut, pixel, fairHalf(carried));
}
`,fa=`// Follows the water: what lies under it and what it mirrors.
//
// Every pixel sends its own mirror ray. The mirror image is a second world below the water, so when the
// camera moves it is looked up where that second world was before. It sharpens over frames like all other
// light, and ripples.wgsl bends it afterwards.

@group(0) @binding(9) var<storage, read> cache: array<CacheCell>;

@group(1) @binding(3) var lightBefore: texture_2d<f32>;
@group(1) @binding(4) var lightNow: texture_2d<f32>;
@group(1) @binding(5) var bedBefore: texture_2d<f32>;
@group(1) @binding(6) var mirrorBefore: texture_2d<f32>;
@group(1) @binding(7) var waterBefore: texture_2d<f32>;
@group(1) @binding(8) var bedOut: texture_storage_2d<rgba16float, write>; // light from under water, share of samples under water
@group(1) @binding(9) var mirrorOut: texture_storage_2d<rgba16float, write>; // mirrored light, share of mirror rays that hit
@group(1) @binding(10) var waterOut: texture_storage_2d<rgba16float, write>; // mean hit distance, mean depth, mirror rays
@group(1) @binding(11) var shapeBefore: texture_2d<f32>;

const MIRROR_SAMPLES = 256.0;
const MOVING_SAMPLES = 20.0; // the most a mirror image may lean on while the camera moves
const MIRROR_NEAR = 1.2; // metres covered by screen-space rays, which catch the grass on the bank
const SAME_PLACE = 0.2; // metres between a hit and a visible surface that still count as one
const SOFTENING = 0.05; // metres, about one voxel of the town. Jitter this wide smooths the voxels
const BRIGHTEST = 12.0;
const OPEN_SKY = 400.0; // metres to what a ray sees that hits nothing

struct Reflection { light: vec3f, distance: f32 } // the distance is negative for open sky

// Where the screen already shows the hit, its finished light is sharper than any new estimate.
fn mirrored(pixel: vec2i, origin: vec3f, direction: vec3f) -> Reflection {
  let near = nearHit(pixel, origin, direction, MIRROR_NEAR);
  if (near.x >= 0) {
    let seen = worldPosition(vec2f(near) + 0.5, textureLoad(depthBuffer, near, 0));
    return Reflection(textureLoad(lightNow, near, 0).rgb, distance(seen, origin));
  }
  let jitter = (vec3f(random(), 0.5, random()) - 0.5) * SOFTENING;
  let hit = traceRay(origin + jitter, direction, FAR, false);
  if (hit.distance < 0.0) { return Reflection(vec3f(0.0), -1.0); }
  let p = origin + direction * hit.distance;
  let matter = matterAt(hit, p);
  let glow = glowOf(hit, matter.albedo);
  if (any(glow > vec3f(0.0))) { return Reflection(glow, hit.distance); }
  let height = heightOf(p);
  if (height < -view.near) {
    let shown = vec2i(floor(screenPosition(p) + view.jitter));
    if (onScreen(shown)) {
      let gap = fromDepth(textureLoad(depthBuffer, shown, 0)) - height;
      if (abs(gap) < SAME_PLACE) { return Reflection(textureLoad(lightNow, shown, 0).rgb, hit.distance); }
    }
  }
  return Reflection(shade(matter, p), hit.distance);
}

struct Known { mirror: vec4f, water: vec4f }

// The mirror image of a point is fixed in the world below the water, whatever the camera does.
fn knownMirror(pixel: vec2i, image: vec3f, fallback: vec2i) -> Known {
  if (view.moved == 0.0) { return Known(textureLoad(mirrorBefore, pixel, 0), textureLoad(waterBefore, pixel, 0)); }
  let place = previousPoint(image).xy;
  let corner = floor(place - 0.5);
  let f = place - 0.5 - corner;
  var sum = Known();
  var total = 0.0;
  for (var i = 0; i < 4; i++) {
    let step = vec2i(i & 1, i >> 1);
    let q = vec2i(corner) + step;
    if (!onScreen(q)) { continue; }
    let water = textureLoad(waterBefore, q, 0);
    if (water.z < 0.5) { continue; }
    let side = mix(1.0 - f, f, vec2f(step));
    let weight = side.x * side.y + 1e-4;
    sum.mirror += textureLoad(mirrorBefore, q, 0) * weight;
    sum.water += water * weight;
    total += weight;
  }
  if (total < 0.02) {
    if (fallback.x < 0) { return Known(); }
    return Known(textureLoad(mirrorBefore, fallback, 0), textureLoad(waterBefore, fallback, 0) * vec4f(1.0, 1.0, 0.2, 1.0));
  }
  return Known(sum.mirror / total, sum.water / total);
}

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let pixel = vec2i(id.xy);
  if (!onScreen(pixel)) { return; }
  let height = textureLoad(normalBuffer, pixel, 0).a;
  let source = sourceOf(pixel, height, textureLoad(albedoBuffer, pixel, 0).a > 0.5);
  var before = vec4f(0.0);
  var bed = vec4f(0.0);
  if (source.x >= 0) {
    before = textureLoad(lightBefore, source, 0);
    if (view.water == WATER_FOLLOWED) { bed = textureLoad(bedBefore, source, 0); }
  }
  if (isFinished(before.a)) {
    textureStore(bedOut, pixel, bed);
    textureStore(mirrorOut, pixel, textureLoad(mirrorBefore, source, 0));
    textureStore(waterOut, pixel, textureLoad(waterBefore, source, 0));
    return;
  }

  let now = textureLoad(lightNow, pixel, 0);
  var depth = -1.0;
  var surface = Surface();
  if (textureLoad(depthBuffer, pixel, 0) < 1.0) {
    surface = loadSurface(pixel);
    depth = waterLevel(surface.position.xz) - surface.position.y;
  }
  var mirror = vec4f(0.0);
  var water = vec4f(0.0);
  if (depth > 0.0 && now.a > 0.0) {
    // The light pass only keeps a mean. Undoing its last step gives back this frame's sample.
    let sample = max(before.rgb + (now.rgb - before.rgb) * now.a, vec3f(0.0));
    bed = mix(bed, vec4f(select(now.rgb, sample, view.moved == 0.0), 1.0), 1.0 / now.a);

    seed = scramble(pixelHash(pixel) ^ scramble(u32(view.frame) + 0x9e3779b9u));
    let away = eyeward(surface.position);
    // Where the view ray came in. The bed was rasterised where it is, so the ray is straight.
    let spot = surface.position + away * (depth / max(away.y, 0.02));
    let direction = reflect(-away, vec3f(0.0, 1.0, 0.0));
    let toSpot = distance(view.eye, spot);
    let guess = select(vec4f(0.0), textureLoad(waterBefore, max(source, vec2i(0)), 0), source.x >= 0 && view.water == WATER_FOLLOWED);
    // While the camera moves, half of the tiles rest and carry their image along.
    let tile = scramble(id.x / 8u + scramble(id.y / 8u));
    let rests = view.moved > 0.0 && guess.z >= 8.0 && (tile + u32(view.frame)) % 2u == 0u;
    var found = Reflection(vec3f(0.0), -1.0);
    var reach = select(OPEN_SKY, guess.x, guess.x > 0.0);
    if (!rests) {
      found = mirrored(pixel, spot, direction);
      reach = select(OPEN_SKY, found.distance, found.distance >= 0.0);
    }
    if (view.water == WATER_FOLLOWED) {
      let old = knownMirror(pixel, spot - away * reach, source);
      mirror = old.mirror;
      water = old.water;
    }
    if (rests) {
      water = vec4f(water.x, depth, max(water.z, 1.0), 0.0);
    } else {
      let count = min(water.z, select(MIRROR_SAMPLES - 1.0, MOVING_SAMPLES, view.moved > 0.0)) + 1.0;
      if (found.distance >= 0.0) {
        // The shape of the mirror image outlives a change of light. Its colours do not.
        let hits = round((count - 1.0) * mirror.a);
        let colours = mirror.rgb / max(mirror.a, 1e-4);
        let fresh = mix(colours, min(found.light, vec3f(BRIGHTEST)), 1.0 / (min(hits, view.historyLimit) + 1.0));
        mirror.a = mix(mirror.a, 1.0, 1.0 / count);
        mirror = vec4f(fresh * mirror.a, mirror.a);
        water.x = mix(water.x, found.distance, 1.0 / (hits + 1.0));
      } else {
        mirror *= 1.0 - 1.0 / count;
      }
      water = vec4f(water.x, mix(water.y, depth, 1.0 / count), count, 0.0);
    }
  } else {
    bed *= 1.0 - 1.0 / max(now.a, 1.0);
    // The shore: this pixel saw water in other frames and will again.
    if (view.moved == 0.0 && view.water == WATER_FOLLOWED) {
      mirror = textureLoad(mirrorBefore, pixel, 0);
      water = textureLoad(waterBefore, pixel, 0);
    }
  }
  textureStore(bedOut, pixel, fairHalf(bed));
  textureStore(mirrorOut, pixel, fairHalf(mirror));
  textureStore(waterOut, pixel, fairHalf(water));
}
`,pa=`// One pass of an edge-aware blur over irradiance. It fades out as real samples arrive.

@group(0) @binding(0) var<uniform> view: View;
@group(0) @binding(1) var irradianceIn: texture_2d<f32>;
@group(0) @binding(2) var normalBuffer: texture_2d<f32>; // height in alpha
@group(0) @binding(3) var irradianceOut: texture_storage_2d<rgba16float, write>;

override SPACING: i32 = 1;
const ENOUGH_SAMPLES = 96.0;

// Phones process two rows together. The rows are one tap apart, so they
// share four of their five input rows at every spacing.
override PAIRED: bool = false;

struct Centre {
  point: vec3f, reach: f32,
  shape: vec4f,
  brightness: f32,
  tolerance: f32,
}

fn centreAt(pixel: vec2i, light: vec4f) -> Centre {
  let brightness = luminance(light.rgb);
  let tolerance = 4.0 / sqrt(light.a + 1.0) * (brightness + 0.3);
  let shape = textureLoad(normalBuffer, pixel, 0);
  let level = select(shape.w, -1e4, shape.w == 0.0); // zero means open sky
  let reach = 0.05 + 1.2 * f32(SPACING) / pixelsPerMetreAt(level);
  return Centre(placeAt(vec2f(pixel) + 0.5, level), reach, shape, brightness, tolerance);
}

fn kernel(offset: i32) -> f32 {
  return select(select(0.0625, 0.25, abs(offset) == 1), 0.375, offset == 0);
}

// Accumulate the weighted colour and its weight in the same order for both rows.
fn tap(centre: Centre, place: vec2i, shape: vec4f, light: vec4f, brightness: f32, spatial: f32) -> vec4f {
  // Taps count as far as they lie in the plane of the middle. Foliage has no plane, so what is just as
  // far away counts there as well.
  let level = select(shape.w, -1e4, shape.w == 0.0);
  let offset = placeAt(vec2f(place) + 0.5, level) - centre.point;
  let gap = min(abs(dot(centre.shape.xyz, offset)), abs(shape.w - centre.shape.w) * 0.6);
  let facing = max(0.0, dot(centre.shape.xyz, shape.xyz));
  let facing2 = facing * facing;
  let facing4 = facing2 * facing2;
  let apart = gap / centre.reach + abs(centre.brightness - brightness) / centre.tolerance;
  let trust = min(light.a, 16.0);
  let weight = spatial * (facing4 * facing4 + 0.02) * exp(-apart) * trust;
  return vec4f(light.rgb * weight, weight);
}

fn storeFiltered(pixel: vec2i, light: vec4f, sum: vec4f) {
  let blurred = vec4f(sum.rgb / max(sum.w, 1e-6), light.a);
  textureStore(irradianceOut, pixel, select(blurred, light, light.a >= ENOUGH_SAMPLES));
}

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u) {
  var top = vec2i(id.xy);
  if (PAIRED) { top.y += top.y / SPACING * SPACING; }
  if (!onScreen(top)) { return; }
  let bottom = top + vec2i(0, SPACING);
  let paired = PAIRED && onScreen(bottom);
  let topLight = textureLoad(irradianceIn, top, 0);
  var bottomLight: vec4f;
  if (paired) { bottomLight = textureLoad(irradianceIn, bottom, 0); }
  if (topLight.a >= ENOUGH_SAMPLES && (!paired || bottomLight.a >= ENOUGH_SAMPLES)) {
    textureStore(irradianceOut, top, topLight);
    if (paired) { textureStore(irradianceOut, bottom, bottomLight); }
    return;
  }

  let first = centreAt(top, topLight);
  var second: Centre;
  if (paired) { second = centreAt(bottom, bottomLight); }
  // Clip the footprint once, including partial pairs at the bottom edge.
  let low = min(top / SPACING, vec2i(2));
  let high = min((vec2i(view.size) - 1 - top) / SPACING, vec2i(2, select(2, 3, PAIRED)));
  var topSum = vec4f(0.0);
  var bottomSum = vec4f(0.0);
  for (var y = -low.y; y <= high.y; y++) {
    for (var x = -low.x; x <= high.x; x++) {
      let q = top + vec2i(x, y) * SPACING;
      let light = textureLoad(irradianceIn, q, 0);
      let shape = textureLoad(normalBuffer, q, 0);
      let brightness = luminance(light.rgb);
      if (y <= 2) { topSum += tap(first, q, shape, light, brightness, kernel(x) * kernel(y)); }
      if (paired && y >= -1) { bottomSum += tap(second, q, shape, light, brightness, kernel(x) * kernel(y - 1)); }
    }
  }
  storeFiltered(top, topLight, topSum);
  if (paired) { storeFiltered(bottom, bottomLight, bottomSum); }
}
`,ma=`// Shows the finished image at the size of the screen. While much moves it is traced a little smaller.

@group(0) @binding(1) var image: texture_2d<f32>;
@group(0) @binding(2) var linearClamp: sampler;
@group(0) @binding(3) var<uniform> screen: vec4f; // its size in pixels

@vertex
fn vs(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {
  return vec4f(f32(index & 1u) * 4.0 - 1.0, f32(index >> 1u) * 4.0 - 1.0, 0.0, 1.0);
}

// A Catmull-Rom curve through four by four pixels, read with five filtered taps. It keeps edges sharp
// where plain filtering would blur them, and leaves an image alone that already has the right size.
@fragment
fn fs(@builtin(position) position: vec4f) -> @location(0) vec4f {
  let size = vec2f(textureDimensions(image));
  let place = position.xy * size / screen.xy;
  let middle = floor(place - 0.5) + 0.5;
  let f = place - middle;
  let w0 = f * (-0.5 + f * (1.0 - 0.5 * f));
  let w1 = 1.0 + f * f * (-2.5 + 1.5 * f);
  let w2 = f * (0.5 + f * (2.0 - 1.5 * f));
  let w3 = f * f * (-0.5 + 0.5 * f);
  let both = w1 + w2;
  let low = (middle - 1.0) / size;
  let mid = (middle + w2 / both) / size;
  let high = (middle + 2.0) / size;
  let sum = vec4f(textureSampleLevel(image, linearClamp, mid, 0.0).rgb, 1.0) * both.x * both.y
    + vec4f(textureSampleLevel(image, linearClamp, vec2f(low.x, mid.y), 0.0).rgb, 1.0) * w0.x * both.y
    + vec4f(textureSampleLevel(image, linearClamp, vec2f(high.x, mid.y), 0.0).rgb, 1.0) * w3.x * both.y
    + vec4f(textureSampleLevel(image, linearClamp, vec2f(mid.x, low.y), 0.0).rgb, 1.0) * both.x * w0.y
    + vec4f(textureSampleLevel(image, linearClamp, vec2f(mid.x, high.y), 0.0).rgb, 1.0) * both.x * w3.y;
  return vec4f(sum.rgb / sum.a, 1.0);
}
`,ha=`// Puts texture detail back, then grades the image for the display.

@group(0) @binding(0) var<uniform> view: View;
@group(0) @binding(1) var lightBuffer: texture_2d<f32>;
@group(0) @binding(2) var albedoMean: texture_2d<f32>;
@group(0) @binding(3) var irradiance: texture_2d<f32>;
@group(0) @binding(4) var normalBuffer: texture_2d<f32>;
@group(0) @binding(6) var<uniform> world: World;
@group(0) @binding(7) var carried: texture_2d<f32>; // sun visibility, then bounce light
@group(0) @binding(8) var bedBuffer: texture_2d<f32>; // these three come from water.wgsl
@group(0) @binding(9) var mirrorBuffer: texture_2d<f32>;
@group(0) @binding(10) var waterBuffer: texture_2d<f32>;
@group(0) @binding(16) var heights: texture_2d<f32>;
@group(0) @binding(17) var linearRepeat: sampler;
@group(0) @binding(19) var waves: texture_2d_array<f32>; // see waves.wgsl
@group(0) @binding(20) var wakeMap: texture_2d<f32>; // see wake.wgsl

@vertex
fn vs(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {
  return vec4f(f32(index & 1u) * 4.0 - 1.0, f32(index >> 1u) * 4.0 - 1.0, 0.0, 1.0);
}

// AgX by Troy Sobotka, polynomial fit by Benjamin Wrensch. Keeps sunlit leaves from turning neon.
fn agx(colour: vec3f) -> vec3f {
  let inset = mat3x3f(
    0.842479062253094, 0.0423282422610123, 0.0423756549057051,
    0.0784335999999992, 0.878468636469772, 0.0784336,
    0.0792237451477643, 0.0791661274605434, 0.879142973793104,
  );
  let outset = mat3x3f(
    1.19687900512017, -0.0528968517574562, -0.0529716355144438,
    -0.0980208811401368, 1.15190312990417, -0.0980434501171241,
    -0.0990297440797205, -0.0989611768448433, 1.15107367264116,
  );
  let x = clamp((log2(max(inset * colour, vec3f(1e-10))) + 12.47393) / 16.5, vec3f(0.0), vec3f(1.0));
  let x2 = x * x;
  let x4 = x2 * x2;
  var y = 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
  // A little contrast and saturation.
  y = pow(max(y, vec3f(0.0)), vec3f(1.2));
  y = mix(vec3f(luminance(y)), y, 1.08);
  return clamp(outset * y, vec3f(0.0), vec3f(1.0));
}

// Light leaving the surface under a pixel, smoothed while it is still young.
fn litColour(pixel: vec2i, albedo: vec3f) -> vec3f {
  let light = textureLoad(lightBuffer, pixel, 0);
  if (light.a >= 96.0) { return light.rgb; }
  let filtered = textureLoad(irradiance, pixel, 0).rgb * max(albedo, vec3f(0.01));
  return mix(filtered, light.rgb, smoothstep(24.0, 96.0, light.a));
}

fn finishedColour(pixel: vec2i) -> vec3f {
  return litColour(pixel, textureLoad(albedoMean, pixel, 0).rgb);
}

// Pin bark, ground and structures on both sides of a foliage edge.
fn leafSample(pixel: vec2i, original: vec3f) -> vec3f {
  let albedo = textureLoad(albedoMean, pixel, 0);
  return mix(original, litColour(pixel, albedo.rgb), smoothstep(0.3, 0.8, albedo.a));
}

// Crowns keep their accumulated light. It is sampled at the displaced leaf position before anything
// that moves, water and fire are added.
fn inWind(pixel: vec2i, point: vec3f) -> vec3f {
  let albedo = textureLoad(albedoMean, pixel, 0);
  let original = litColour(pixel, albedo.rgb);
  if (albedo.a <= 0.5) { return original; }
  // One gust moves a whole stretch of wood: it is read off a plane, so leaves at different depths move along.
  let wind = breeze(placeAt(vec2f(pixel) + 0.5 + view.jitter, -view.focusDistance));
  let shift = vec2f(-dot(wind, view.right), dot(wind, view.up)) * min(pixelsPerMetreAt(heightOf(point)), 110.0);
  let offset = shift * smoothstep(0.5, 0.95, albedo.a);
  let base = clamp(pixel + vec2i(floor(offset)), vec2i(0), vec2i(view.size) - 2);
  let f = fract(offset);
  let top = mix(leafSample(base, original), leafSample(base + vec2i(1, 0), original), f.x);
  let bottom = mix(leafSample(base + vec2i(0, 1), original), leafSample(base + 1, original), f.x);
  return mix(top, bottom, f.y);
}

// Far woods fade into the air.
fn hazed(colour: vec3f, distance: f32) -> vec3f {
  let share = 1.0 - exp(-max(0.0, distance - view.haze.x) * view.haze.y);
  return mix(colour, mix(view.horizon, view.zenith, 0.35) * 0.62, share);
}

// The finished world without anything that moves, but with its shadows.
fn worldAt(pixel: vec2i) -> vec3f {
  let depth = textureLoad(depthBuffer, pixel, 0);
  if (depth >= 1.0) {
    let direction = normalize(rayThrough(vec2f(pixel) + 0.5));
    let accumulated = finishedColour(pixel);
    return mix(hazed(accumulated, 160.0), cloudySky(view.eye.xz, direction, 0.0), smoothstep(-0.02, 0.1, direction.y));
  }
  let point = worldPosition(vec2f(pixel) + 0.5 + view.jitter, depth);
  let reach = distance(point, view.eye);
  var colour = inWind(pixel, point);
  if (view.fireCount > 0.0) {
    colour += textureLoad(albedoMean, pixel, 0).rgb * fireLight(point, textureLoad(normalBuffer, pixel, 0).xyz);
  }
  colour = shadeWorld(pixel, point, colour);
  if (view.water == WATER_NONE) { return hazed(withMarker(pixel, point, colour), reach); }
  let bed = textureLoad(bedBuffer, pixel, 0);
  if (bed.a < 1.0) { colour = withSwash(pixel, colour); }
  if (bed.a <= 0.0) { return hazed(withMarker(pixel, point, colour), reach); }
  // Along the shore a pixel is part land, part water.
  let share = wetShare(pixel, bed);
  return hazed(colour * (1.0 - share) + drawWater(pixel) * bed.a, reach);
}

@fragment
fn fs(@builtin(position) position: vec4f) -> @location(0) vec4f {
  let pixel = vec2i(position.xy);
  let colour = withCrowd(pixel, worldAt(pixel));
  switch (u32(view.debugView)) {
    case 1u: { return vec4f(sqrt(textureLoad(albedoMean, pixel, 0).rgb), 1.0); }
    case 2u: { return vec4f(textureLoad(normalBuffer, pixel, 0).xyz * 0.5 + 0.5, 1.0); }
    case 3u: { return vec4f(agx(textureLoad(irradiance, pixel, 0).rgb * 0.3 * view.exposure), 1.0); }
    case 4u: { return vec4f(vec3f(textureLoad(carried, pixel, 0).x), 1.0); } // the share of the sun that gets through
    case 5u: { return vec4f(agx(textureLoad(mirrorBuffer, pixel, 0).rgb * view.exposure), 1.0); }
    case 6u: { return vec4f(agx(textureLoad(mirrorColour, pixel / 2, 0).rgb * view.exposure), 1.0); }
    case 7u: { return vec4f(vec3f(textureLoad(lightBuffer, pixel, 0).a / 256.0), 1.0); } // how far the average has come
    default: { return vec4f(agx(colour * view.exposure), 1.0); }
  }
}
`,ga=`// Upward-moving turbulence shared by the flame sheets and the smoke.
fn fireNoise(p: vec2f) -> f32 {
  let cell = vec2u(vec2i(floor(p)));
  let index = cell.x + 157u * cell.y;
  let f = smoothstep(vec2f(0.0), vec2f(1.0), fract(p));
  let a = mix(f32(scramble(index)), f32(scramble(index + 1u)), f.x);
  let b = mix(f32(scramble(index + 157u)), f32(scramble(index + 158u)), f.x);
  return mix(a, b, f.y) / 4294967296.0;
}

// Sample a vertical slice through the fuel bed. A different depth for each
// slice lets the near logs and stones hide the flame at its roots.
fn flame(p: vec2f, t: f32, strength: f32) -> vec3f {
  let h = (p.y - 0.07) / (0.25 + strength * 0.5);
  if (h < 0.0 || h >= 1.0) { return vec3f(0.0); }
  let flow = vec2f(p.x * 8.0, h * 3.8 - t * 4.1);
  let sway = (fireNoise(flow * 0.58) - 0.5) * (0.08 + 0.21 * h);
  let wisps = fireNoise(flow + vec2f(sway * 7.0, 0.0)) + 0.42 * fireNoise(flow * 2.4);
  let edge = 1.0 - h - abs(p.x + sway) * 3.95 + (wisps - 0.82) * 0.84;
  let heat = smoothstep(-0.04, 0.62, edge);
  let gold = vec3f(10.0, 2.6, 0.17);
  let tint = mix(vec3f(2.3, 0.19, 0.012), gold, heat * heat);
  return tint * smoothstep(-0.08, 0.08, edge) * smoothstep(0.0, 0.12, h) * strength;
}

fn plume(p: vec2f, t: f32) -> vec3f {
  let h = p.y;
  let drift = 0.18 * h * h + 0.07 * sin(7.0 * h - t * 2.7);
  let smoke = fireNoise(vec2f((p.x - drift) * 7.0, h * 4.0 - t * 2.1));
  let density = smoke * exp(-18.0 * pow(abs(p.x - drift), 2.0)) * smoothstep(0.35, 0.8, h);
  var glow = vec3f(0.05, 0.039, 0.033) * density * (1.0 - smoothstep(0.85, 1.65, h));
  let size = max(0.006, 0.65 / pixelsPerMetreAt(heightOf(view.fires[0].xyz)));
  for (var i = 0; i < 12; i++) {
    let phase = f32(i) * 2.39996;
    let age = fract(phase + t * (0.74 + 0.21 * sin(phase)));
    let x = 0.15 * sin(phase) + age * (0.12 + 0.09 * sin(phase + 6.0 * age));
    let delta = (p - vec2f(x, 0.25 + age * (0.7 + 0.38 * cos(phase)))) * vec2f(1.0, 0.55);
    let spark = 1.0 - smoothstep(0.0, size * 1.6, length(delta));
    glow += vec3f(6.0, 1.3, 0.1) * (1.0 - age) * spark;
  }
  return glow;
}

fn withFlames(pixel: vec2i, colour: vec3f, height: f32) -> vec3f {
  var result = colour;
  for (var i = 0u; i < u32(view.fireCount); i++) {
    let fire = view.fires[i];
    if (fire.w == 0.0) { continue; }
    let level = heightOf(fire.xyz);
    if (level > -view.near) { continue; }
    let offset = (vec2f(pixel) + 0.5 - screenPosition(fire.xyz)) / pixelsPerMetreAt(level);
    let p = vec2f(offset.x, -offset.y / max(view.up.y, 0.3));
    if (abs(p.x) > 0.8 || p.y < -0.44 || p.y > 1.65) { continue; }
    let t = view.time + fire.x;
    // Depth along the eye ray relative to the vertical plane through the pit.
    let front = height - level - p.y * view.toEye.y;
    if (front > 0.36) { continue; }
    if (front < 0.0) {
      let d = p - vec2f(0.0, 0.34);
      result += (plume(p, t) + vec3f(0.42, 0.095, 0.012) * exp(-10.0 * dot(d, d))) * fire.w;
    }
    if (abs(p.x) > 0.35 || p.y > 1.0) { continue; }
    for (var j = -1; j <= 1; j++) {
      let layer = 0.145 * f32(j);
      if (layer < front) { continue; }
      let local = p + vec2f(layer * 0.28, layer * view.toEye.y);
      result += flame(local, t + 9.0 * layer, fire.w * (1.0 - abs(layer) * 2.0));
    }
  }
  return result;
}
`,_a=`// Moving water, drawn over the finished image. Expects present.wgsl.
//
// Nothing is traced here. The waves come from waves.js. Each ripple tilts the water a little, and the tilt says where in the
// finished mirror image and bed to look. That keeps moving water as free of noise as the rest.

const WIND = vec2f(0.8, 0.6);
const MIRROR_TAPS = 7;
const MOSTLY_WATER = 0.3; // share of samples from which a pixel may be looked up
const USUAL_DISTANCE = 6.0; // metres to whatever is mirrored, where the sky hides the answer
const BRIGHTEST_GLINT = 16.0;
const SPARK = 0.018; // metres, the size of a facet that flashes
const GLITTER = 0.3; // strength of sun and lantern in the waves. All of it would hide the water
const GLOW = 0.05; // share of the glitter that is an even shine, the rest is sparks
const FOCUSING = 0.25; // sideways shift of light per metre of depth and unit of slope: 1 - 1/1.333
const WAVE_TURN = mat2x2f(0.82, 0.57, -0.57, 0.82); // of the second tile against the first
const FINE_TURN = mat2x2f(0.28, -0.96, 0.96, 0.28); // of its small copy, which makes the finest ripples
const FINE = 3.3; // how much smaller that is
const CLOUD_HEIGHT = 130.0; // metres. Low, so that their mirror images keep a shape between the waves
const CLOUD_TILE = 210.0; // metres after which they repeat

var<private> away: vec3f; // from the water at hand to the eye
var<private> scale: f32; // screen pixels per metre there

struct Ripples {
  slope: vec2f,
  hidden: f32, // variance of the slopes that no tile shows
}

// How strong the wind is over a spot. Gusts wander over open water as darker, rougher patches, and
// between them it lies almost smooth.
fn windAt(p: vec2f) -> f32 {
  let drift = p - WIND * view.time * 1.1;
  let broad = textureSampleLevel(waves, linearRepeat, drift / 97.0, 2, 2.0).y;
  let fine = textureSampleLevel(waves, linearRepeat, drift.yx / 41.0 + 0.3, 2, 1.0).x;
  return 0.25 + 0.55 * broad + 0.35 * fine;
}

// What wake.wgsl knows about a spot.
fn wakeAt(p: vec2f) -> vec4f {
  let inside = min(p - view.wake.xy, view.wake.xy + view.wake.z - p);
  let edge = min(inside.x, inside.y);
  if (view.wake.w == 0.0 || edge <= 0.0) { return vec4f(0.0); }
  return textureSampleLevel(wakeMap, linearRepeat, p / view.wake.z, 0.0) * smoothstep(0.0, 1.5, edge);
}

fn wakeSlope(p: vec2f) -> vec2f {
  if (view.wake.w == 0.0) { return vec2f(0.0); }
  let e = vec2f(WAKE_CELL, 0.0);
  return vec2f(wakeAt(p + e).r - wakeAt(p - e).r, wakeAt(p + e.yx).r - wakeAt(p - e.yx).r) / (2.0 * WAKE_CELL);
}

// One tile of waves: slope, height, and square of the slope. Far zoom reads its smaller copies.
fn waveTile(p: vec2f, layer: u32, smaller: f32) -> vec4f {
  let metres = WAVE_TILES[layer] / smaller;
  let lod = max(0.0, log2(f32(WAVE_TEXELS) / (metres * scale)));
  return textureSampleLevel(waves, linearRepeat, p / metres, layer, lod);
}

// \`wind\` is world.ripple times windAt(), which hardly changes from one pixel to the next.
fn ripplesAt(p: vec2f, depth: f32, wind: f32) -> Ripples {
  // Long waves die out first where it gets shallow. Ripples gather on the crests.
  let long = waveTile(p, 0u, 1.0);
  let short = waveTile(WAVE_TURN * p, 1u, 1.0);
  let fine = waveTile(FINE_TURN * p, 1u, FINE);
  let crest = clamp(0.75 + 0.9 * long.b, 0.35, 1.5);
  let strength = wind * vec3f(smoothstep(0.0, 0.9, depth), smoothstep(0.0, 0.2, depth), 0.85 * crest * smoothstep(0.0, 0.1, depth));
  let unseen = max(vec3f(0.0), vec3f(long.a - dot(long.xy, long.xy), short.a - dot(short.xy, short.xy), fine.a - dot(fine.xy, fine.xy)));
  // Small waves ride on those of the wake and break up the light on them.
  let wake = wakeSlope(p);
  let slope = long.xy * strength.x + short.xy * WAVE_TURN * strength.y + fine.xy * FINE_TURN * strength.z + wake;
  return Ripples(slope, dot(unseen, strength * strength) + 0.12 * dot(wake, wake));
}

// How high the water stands at this moment, waves included.
fn surfaceOf(p: vec2f) -> f32 {
  let level = waterLevel(p);
  let strength = world.ripple * windAt(p) * smoothstep(0.0, 0.9, level - groundHeight(p));
  return level + waveTile(p, 0u, 1.0).b * strength + wakeAt(p).r;
}

const CAUSTICS_END = 1.5; // metres of depth from where on the bed is too dim for them

// Ripples act as lenses. The brightness of the bed is how much they squeeze the light together.
fn caustic(bed: vec2f, depth: f32, wind: f32) -> f32 {
  let shown = smoothstep(CAUSTICS_END, 0.6 * CAUSTICS_END, depth);
  if (shown == 0.0) { return 1.0; }
  let across = view.sunDirection.xz / REFRACTION;
  let above = bed + across / sqrt(1.0 - dot(across, across)) * depth;
  let reach = depth * FOCUSING;
  let e = max(0.035, 0.8 / scale);
  let middle = ripplesAt(above, depth, wind).slope;
  let dx = (ripplesAt(above + vec2f(e, 0.0), depth, wind).slope - middle) / e;
  let dz = (ripplesAt(above + vec2f(0.0, e), depth, wind).slope - middle) / e;
  let squeeze = (1.0 - dx.x * reach) * (1.0 - dz.y * reach) - dx.y * dz.x * reach * reach;
  return mix(1.0, min(1.0 / max(abs(squeeze), 0.14), 5.0), shown);
}

// The sky as water mirrors it, with clouds that drift over the land. \`spread\` is the range of slopes
// that a pixel sees, which blurs them.
fn cloudySky(spot: vec2f, direction: vec3f, spread: f32) -> vec3f {
  let clear = sky(direction);
  let rise = max(direction.y, 0.12);
  let place = spot + direction.xz / rise * CLOUD_HEIGHT - WIND * view.time * 2.3;
  let lod = log2(1.0 + spread * 2.0 * CLOUD_HEIGHT / rise * f32(WAVE_TEXELS) / CLOUD_TILE);
  let cloud = textureSampleLevel(waves, linearRepeat, place / CLOUD_TILE, 2, clamp(lod, 2.5, 5.0));
  let white = mix(view.sunColour, vec3f(luminance(view.sunColour)), 0.7);
  let lit = white * (0.12 + 0.1 * pow(max(dot(direction, view.sunDirection), 0.0), 3.0)) + view.zenith * 0.6;
  return mix(clear, lit, cloud.x * 0.45);
}

fn waterNormal(slope: vec2f) -> vec3f { return normalize(vec3f(-slope.x, 1.0, -slope.y)); }

fn fresnel(cosine: f32) -> f32 { return 0.02 + 0.98 * pow(1.0 - cosine, 5.0); }

// The slopes within one pixel: those too fine to see, and a little for what the tiles leave out.
fn slopeVariance(ripples: Ripples) -> f32 { return ripples.hidden + 2e-4; }

// Light of a small bright source, mirrored by the slopes within the pixel that happen to face it.
fn glint(spot: vec3f, ripples: Ripples, toLight: vec3f, size: f32) -> f32 {
  let toEye = normalize(vec3f(away.x, max(away.y, 0.05), away.z));
  let h = normalize(toLight + toEye);
  let miss = -h.xz / h.y - ripples.slope;
  // The facets lean every way around the slope that can be seen.
  let variance = slopeVariance(ripples) + 0.0012 + 0.5 * size * size;
  let upright = h.y * h.y;
  let facing = exp(-dot(miss, miss) / variance) / (PI * variance * upright * upright);
  return facing * fresnel(dot(toEye, h)) / (4.0 * toEye.y);
}

// Glitter is thousands of small facets that each flash for a moment when they tilt just right. This
// field of flashes is one on average and belongs to the water, not to the screen.
fn sparks(p: vec2f) -> f32 {
  let size = SPARK * exp2(ceil(log2(max(1.0, 1.1 / (scale * SPARK)))));
  let cell = vec2i(floor(p / size));
  let bits = scramble(bitcast<u32>(cell.x) + scramble(bitcast<u32>(cell.y)));
  let lots = vec2f(f32(bits & 0xffffu), f32(bits >> 16u)) / 65535.0;
  let away = fract(p / size) - 0.5 - (vec2f(lots.x, fract(lots.y * 7.3)) - 0.5) * 0.45;
  let turn = fract(view.time * (0.7 + 0.9 * lots.x) + lots.y);
  let flash = smoothstep(0.0, 0.07, turn) * smoothstep(0.24, 0.1, turn);
  let isBright = step(0.6, fract(lots.x * 13.7));
  return 60.0 * isBright * flash * smoothstep(0.48, 0.08, length(away));
}

// The pixel that shows a point, or the nearest one toward \`pixel\` that looks into water.
fn waterPixel(pixel: vec2i, point: vec3f) -> vec2i {
  var shift = screenPosition(point) - vec2f(pixel) - 0.5;
  for (var i = 0; i < 4; i++) {
    let q = vec2i(floor(vec2f(pixel) + 0.5 + shift));
    if (onScreen(q) && textureLoad(bedBuffer, q, 0).a > MOSTLY_WATER) { return q; }
    shift *= 0.5;
  }
  return pixel;
}

// Finds what a tilted mirror shows. A tilted ray that travels \`distance\` ends at some point of the world,
// and the calm lake shows that point where its image below the water lies.
fn imageOf(spot: vec3f, direction: vec3f, distance: f32) -> vec3f {
  let seen = spot + direction * distance;
  return vec3f(seen.x, 2.0 * spot.y - max(seen.y, spot.y), seen.z);
}

fn mirrorPixel(pixel: vec2i, spot: vec3f, direction: vec3f, distance: f32) -> vec2i {
  return waterPixel(pixel, imageOf(spot, direction, distance));
}

// A wave that leans away from the eye would mirror the lake itself. It shows the horizon instead.
fn tiltedMirror(slope: vec2f) -> vec3f {
  let direction = reflect(-away, waterNormal(slope));
  return normalize(vec3f(direction.x, max(direction.y, 0.02), direction.z));
}

// Everything that moves was drawn once more as the calm lake shows it. The girls stand on the shore, so
// the distance to them is found by looking twice.
fn withMirroredCrowd(spot: vec3f, direction: vec3f, colour: vec3f, blocked: f32) -> vec3f {
  var reach = 3.0;
  var seen = vec4f(0.0);
  for (var i = 0; i < 3; i++) {
    let image = imageOf(spot, direction, reach);
    let at = vec2i(floor(screenPosition(image) * 0.5));
    if (any(at < vec2i(0)) || any(at >= vec2i(textureDimensions(mirrorColour)))) { return colour; }
    seen = textureLoad(mirrorColour, at, 0);
    if (seen.a == 0.0) {
      if (i > 0) { return colour; }
      reach = 1.2;
      continue;
    }
    let point = view.eye - rayThrough((vec2f(at) + 0.5) * 2.0) * textureLoad(mirrorHeight, at, 0).x;
    reach = distance(point, spot);
  }
  if (blocked > 0.0 && blocked < reach - 0.35) { return colour; }
  return mix(colour, seen.rgb / max(seen.a, 1e-3), seen.a);
}

fn mirrorLight(pixel: vec2i, spot: vec3f, ripples: Ripples) -> vec3f {
  let direction = tiltedMirror(ripples.slope);
  var distance = USUAL_DISTANCE;
  for (var i = 0; i < 3; i++) {
    let at = mirrorPixel(pixel, spot, direction, distance);
    if (textureLoad(mirrorBuffer, at, 0).a > 0.1) { distance = textureLoad(waterBuffer, at, 0).x; }
  }
  // The range of slopes within a pixel blurs the image. The taps never sit closer than a pixel.
  let sharpest = 0.5 / (scale * distance);
  let spread = sqrt(slopeVariance(ripples) + sharpest * sharpest);
  let above = cloudySky(spot.xz, direction, spread);
  var sum = vec3f(0.0);
  var few = vec3f(0.0);
  for (var i = 0; i < MIRROR_TAPS; i++) {
    let angle = f32(i) * 2.3999632;
    let radius = spread * sqrt((f32(i) + 0.5) / f32(MIRROR_TAPS)) * 1.4;
    let tap = tiltedMirror(ripples.slope + vec2f(cos(angle), sin(angle)) * radius);
    let at = mirrorPixel(pixel, spot, tap, distance);
    let mirror = textureLoad(mirrorBuffer, at, 0);
    var light = mirror.rgb + (1.0 - mirror.a) * above;
    if (i < 4) {
      light = withMirroredCrowd(spot, tap, light, select(0.0, textureLoad(waterBuffer, at, 0).x, mirror.a > 0.6));
      sum += light;
      few += light;
      continue;
    }
    sum += light;
  }
  // The later taps leave out the crowd. Where it shows, the first four speak for all.
  let all = sum / f32(MIRROR_TAPS);
  let some = few / 4.0;
  return select(all, some, any(abs(some - all) > vec3f(0.02) + 0.3 * all));
}

// How much of the light of a pixel comes from under water. The two images reach the present frame on ways of
// their own while the camera moves, so where all of it is water their ratio must not count: what it lacks
// would show as dry, pale sand on top of the lake.
fn wetShare(pixel: vec2i, bed: vec4f) -> vec3f {
  let measured = min(bed.rgb / max(textureLoad(lightBuffer, pixel, 0).rgb, vec3f(1e-5)), vec3f(1.0));
  return mix(measured, vec3f(1.0), smoothstep(0.85, 0.98, bed.a));
}

// Light from the bed, bent at the surface and filtered by the water on its way.
fn bedLight(pixel: vec2i, spot: vec3f, ripples: Ripples, wind: f32) -> vec3f {
  let direction = refract(-away, waterNormal(ripples.slope), 1.0 / REFRACTION);
  var depth = textureLoad(waterBuffer, pixel, 0).y;
  var at = pixel;
  for (var i = 0; i < 2; i++) {
    at = waterPixel(pixel, spot + direction * (depth / -direction.y));
    depth = textureLoad(waterBuffer, at, 0).y;
  }
  let bed = textureLoad(bedBuffer, at, 0);
  let share = wetShare(at, bed);
  let arriving = textureLoad(irradiance, at, 0).rgb;

  // Only direct sunlight gathers into bright lines.
  let direct = textureLoad(carried, at, 0).x * luminance(view.sunColour) * max(view.sunDirection.y, 0.0) / PI;
  let sunShare = min(direct / max(luminance(arriving), 1e-4), 1.0);
  let lines = mix(1.0, caustic(spot.xz + direction.xz * (depth / -direction.y), depth, wind), sunShare);

  let clear = exp(-world.waterAbsorption * depth * (1.0 - 1.0 / direction.y));
  let shown = finishedColour(at) * share / max(bed.a, 0.01);
  return shown * lines * clear + world.waterTint * arriving * (1.0 - clear);
}

// Where the view ray of a pixel meets the water. The bed below says which water that is. Streams
// slope a little, so the first guess is made once more from where it landed.
fn waterPoint(pixel: vec2i) -> vec3f {
  let bed = placeAt(vec2f(pixel) + 0.5 + view.jitter, textureLoad(normalBuffer, pixel, 0).a);
  let direction = eyeward(bed);
  var spot = bed;
  for (var i = 0; i < 2; i++) {
    let level = waterLevel(spot.xz);
    if (level > bed.y - 1.0) { spot = bed + direction * ((level - bed.y) / max(direction.y, 0.02)); }
  }
  return spot;
}

// The part of anything that moves that is under water, seen through the moving surface. The view ray is
// bent, so it looks for the body a little away from where it would be in air.
fn withSunkCrowd(pixel: vec2i, spot: vec3f, ripples: Ripples, bed: vec3f) -> vec3f {
  if (!onStage(pixel)) { return bed; }
  let direction = refract(-away, waterNormal(ripples.slope), 1.0 / REFRACTION);
  let deepest = max(textureLoad(waterBuffer, pixel, 0).y, 0.05) / -direction.y;
  var t = min(0.25, deepest * 0.5);
  var seen = vec4f(0.0);
  var body = vec3f(0.0);
  var height = 0.0;
  var at = vec2i(0);
  for (var round = 0; round < 3; round++) {
    at = vec2i(floor(screenPosition(spot + direction * t)));
    if (!onScreen(at)) { return bed; }
    seen = textureLoad(crowdColour, at, 0);
    if (seen.a == 0.0) { return bed; }
    height = textureLoad(crowdHeight, at, 0).x;
    body = view.eye - rayThrough(vec2f(at) + 0.5) * height;
    t = clamp((spot.y - body.y) / -direction.y, 0.0, deepest);
  }
  let under = spot.y - body.y;
  if (under < 0.0) { return bed; }
  let arriving = textureLoad(irradiance, pixel, 0).rgb;
  // Light passes the water twice, on its way down and back up. Fish lie a little deeper to the eye than
  // they swim, which gives them the colour of the lake.
  let clear = exp(-world.waterAbsorption * (under + 0.22 * f32(spot.y < view.lake.x + 0.4)) * (2.0 - 1.0 / direction.y));
  let sunk = seen.rgb / seen.a * clear * 0.6 + world.waterTint * arriving * (1.0 - clear);
  return mix(bed, sunk, seen.a * (1.0 - inFront(at, height)));
}

// White water: what the wake churned up, torn into flecks.
fn withFoam(pixel: vec2i, spot: vec3f, water: vec3f) -> vec3f {
  let foam = wakeAt(spot.xz).a;
  if (foam < 0.01) { return water; }
  let drift = view.time * 0.05;
  let broad = textureSampleLevel(waves, linearRepeat, spot.xz / 1.7 + drift, 2, 0.0).y;
  let fine = textureSampleLevel(waves, linearRepeat, spot.zx / 0.61 - drift, 2, 0.0).y;
  let cover = smoothstep(0.0, 0.3, foam * 1.1 - 1.0 + broad * 0.55 + fine * 0.5);
  if (cover <= 0.0) { return water; }
  // Light spreads inside white water: a shadow has no sharp edge on it.
  var light = textureLoad(irradiance, pixel, 0).rgb;
  var count = 1.0;
  let reach = clamp(0.17 * pixelsPerMetreAt(heightOf(spot)), 2.0, 90.0);
  for (var i = 1; i <= 24; i++) {
    let turn = f32(i) * 2.39996;
    let at = pixel + vec2i(reach * sqrt(f32(i) / 24.0) * vec2f(cos(turn), 0.55 * sin(turn)));
    if (!onScreen(at) || abs(waterPoint(at).y - spot.y) > 0.3) { continue; }
    light += textureLoad(irradiance, at, 0).rgb;
    count += 1.0;
  }
  return mix(water, light / count * (0.42 + 0.3 * fine), cover * 0.7);
}

const SWASH = 0.035; // metres above the level that small waves run up the shore

// Waves that lap at the shore: a film of water that comes and goes, with a thin white edge.
fn withSwash(pixel: vec2i, land: vec3f) -> vec3f {
  let depth = textureLoad(depthBuffer, pixel, 0);
  let p = worldPosition(vec2f(pixel) + 0.5 + view.jitter, depth);
  let above = p.y - waterLevel(p.xz);
  if (above < 0.0 || above > 1.5 * SWASH) { return land; }
  // Every stretch of shore has a rhythm of its own.
  let place = textureSampleLevel(waves, linearRepeat, p.xz / 19.0, 2, 1.0).xy;
  let beat = view.time * (0.75 + 0.3 * place.x) + 14.0 * place.y;
  let reach = SWASH * (0.5 + 0.35 * sin(beat) + 0.15 * sin(beat * 2.3 + 1.0)) * (0.6 + 0.8 * windAt(p.xz));
  let film = smoothstep(0.0, 0.006, reach - above);
  let damp = smoothstep(0.0, 0.012, SWASH * 0.95 - above);
  let edge = smoothstep(0.0045, 0.0, abs(above - reach)) * smoothstep(0.25, 0.8, cos(beat) * 0.5 + 0.7);
  let shine = film * 0.12 * sky(reflect(-eyeward(p), vec3f(0.0, 1.0, 0.0)));
  return mix(land * (1.0 - 0.3 * damp) * (1.0 - 0.2 * film) + shine, textureLoad(irradiance, pixel, 0).rgb * 0.5, edge * 0.5);
}

// Water mirrors more the flatter it is seen. From high up that looks too dim, so world.reflectivity lifts
// it there, and less so where physics already gives a clear image.
fn mirrorShare(cosine: f32) -> f32 {
  let physical = fresnel(cosine);
  return min(physical * mix(world.reflectivity, 1.6, smoothstep(0.035, 0.4, physical)), 0.94);
}

fn drawWater(pixel: vec2i) -> vec3f {
  let water = textureLoad(waterBuffer, pixel, 0);
  let spot = waterPoint(pixel);
  away = eyeward(spot);
  scale = pixelsPerMetreAt(heightOf(spot));
  let isTank = spot.y > view.lake.x + 0.4 && inTank(spot.xz);
  let wind = world.ripple * select(windAt(spot.xz), view.lake.y, isTank);
  let ripples = ripplesAt(spot.xz, water.y, wind);
  let normal = waterNormal(ripples.slope);
  let reflected = mirrorShare(max(dot(normal, away), 0.02));

  let flashes = GLITTER * (GLOW + (1.0 - GLOW) * sparks(spot.xz));
  var sparkle = flashes * view.sunColour * glint(spot, ripples, view.sunDirection, 2.0 * view.sunRadius)
    * textureLoad(carried, pixel, 0).x;
  if (view.lampCount > 0.0) {
    let toLamp = view.lamps[0].xyz - spot;
    let distance = length(toLamp);
    let hidden = select(0.0, textureLoad(mirrorBuffer, pixel, 0).a, water.x < distance);
    sparkle += flashes * view.lampColour * view.lamps[0].w / (distance * distance) * (1.0 - hidden)
      * glint(spot, ripples, toLamp / distance, view.lamps[1].x / distance);
  }

  let below = withSunkCrowd(pixel, spot, ripples, bedLight(pixel, spot, ripples, wind));
  let whole = below * (1.0 - reflected) + mirrorLight(pixel, spot, ripples) * reflected + min(sparkle, vec3f(BRIGHTEST_GLINT));
  return withFoam(pixel, spot, whole);
}
`,va=`// Lays what moves over the finished world, with the shadows it casts on it.
// Expects present.wgsl, ripples.wgsl and crowd.wgsl.

@group(0) @binding(11) var crowdColour: texture_2d<f32>; // covered share in alpha
@group(0) @binding(12) var crowdHeight: texture_2d<f32>;
@group(0) @binding(13) var crowdSun: texture_depth_2d;
@group(0) @binding(14) var mirrorColour: texture_2d<f32>; // the same things as the calm lake shows them, at half size
@group(0) @binding(15) var mirrorHeight: texture_2d<f32>;
@group(0) @binding(21) var depthBuffer: texture_depth_2d;

const MOST_SUN = 0.86; // of the light on a surface, some always comes from the sky
const BODY = 0.42; // metres, how far a standing body darkens the ground around it

// Whether anything that moves is near this pixel.
fn onStage(pixel: vec2i) -> bool {
  let p = vec2f(pixel);
  return all(p >= view.stage.xy) && all(p <= view.stage.zw);
}

// The share of sunlight that everything that moves leaves over at a point of the world.
fn sunPastCrowd(p: vec3f) -> f32 {
  let place = sunPlace(p);
  if (any(abs(place.xy) > vec2f(0.985))) { return 1.0; }
  let size = f32(textureDimensions(crowdSun).x);
  let at = (place.xy * vec2f(0.5, -0.5) + 0.5) * size;
  let texels = size / (2.0 * view.crowd.w);
  // The sun is a disc, so shadows soften with the distance to what casts them.
  var gap = 0.0;
  var blockers = 0.0;
  let look = max(1.5, 1.6 * view.sunRadius * texels);
  for (var k = 0; k < 5; k++) {
    let angle = f32(k) * 1.2566;
    let offset = select(vec2f(cos(angle), sin(angle)) * look, vec2f(0.0), k == 4);
    let depth = textureLoad(crowdSun, vec2i(at + offset), 0);
    if (sunPasses(depth, place.z) > 0.0) { continue; }
    gap += (0.5 - depth) * SUN_RANGE * view.crowd.w - place.z;
    blockers += 1.0;
  }
  let blur = clamp(view.sunRadius * gap / max(blockers, 1.0) * texels, 1.1, 24.0);
  var free = 0.0;
  for (var k = 0; k < 8; k++) {
    let angle = f32(k) * 2.3999632;
    let texel = vec2i(at + vec2f(cos(angle), sin(angle)) * sqrt((f32(k) + 0.5) / 8.0) * blur);
    free += sunPasses(textureLoad(crowdSun, texel, 0), place.z);
  }
  return free / 8.0;
}

// The share of sky that everyone leaves over near their feet.
fn skyPastCrowd(p: vec3f) -> f32 {
  var open = 1.0;
  for (var i = 0; i < 8; i++) {
    let foot = view.feet[i];
    if (foot.w <= 0.0) { continue; }
    let offset = p - foot.xyz;
    let away = length(offset.xz) / BODY;
    let below = clamp(1.0 - abs(offset.y) / 0.7, 0.0, 1.0);
    open *= 1.0 - foot.w * below * exp(-away * away);
  }
  return open;
}

fn shadeWorld(pixel: vec2i, p: vec3f, colour: vec3f) -> vec3f {
  let normal = textureLoad(normalBuffer, pixel, 0).xyz;
  let facing = dot(normal, view.sunDirection);
  let direct = textureLoad(carried, pixel, 0).x * luminance(view.sunColour) * max(facing, -0.5 * facing) / PI;
  let sunShare = clamp(direct / max(luminance(textureLoad(irradiance, pixel, 0).rgb), 1e-4), 0.0, MOST_SUN);
  var past = 1.0;
  if (sunShare > 0.02) { past = sunPastCrowd(p); }
  return colour * ((1.0 - sunShare) * skyPastCrowd(p) + sunShare * past);
}

// How much of the world around a pixel stands in front of a height. Single leaves come out soft.
fn inFront(pixel: vec2i, height: f32) -> f32 {
  let room = 0.04 + 0.0012 * abs(height);
  var count = 0.0;
  for (var i = 0; i < 9; i++) {
    let q = clamp(pixel + vec2i(i % 3, i / 3) - 1, vec2i(0), vec2i(view.size) - 1);
    count += select(0.0, 1.0, fromDepth(textureLoad(depthBuffer, q, 0)) > height + room);
  }
  return count / 9.0;
}

const RING_WIDTH = 0.034; // metres, half of it
const RING_COLOUR = vec3f(5.2, 4.3, 2.7); // as bright as the exposure makes it

// The place to which the hero walks: a thin ring on the ground.
fn withMarker(pixel: vec2i, p: vec3f, world: vec3f) -> vec3f {
  let ring = view.marker;
  if (ring.w <= 0.0) { return world; }
  let away = distance(p.xz, ring.xy);
  if (away > ring.z + 0.3) { return world; }
  let pixelWidth = 1.2 / pixelsPerMetreAt(heightOf(p));
  let line = smoothstep(RING_WIDTH + pixelWidth, RING_WIDTH, abs(away - ring.z));
  let shade = smoothstep(RING_WIDTH * 3.5 + pixelWidth, RING_WIDTH, abs(away - ring.z));
  return mix(world * (1.0 - 0.5 * shade * ring.w), RING_COLOUR / view.exposure, line * ring.w * 0.9);
}

fn withCrowd(pixel: vec2i, world: vec3f) -> vec3f {
  var colour = world;
  if (view.fireCount > 0.0) { colour = withFlames(pixel, colour, fromDepth(textureLoad(depthBuffer, pixel, 0))); }
  if (!onStage(pixel)) { return colour; }
  let seen = textureLoad(crowdColour, pixel, 0);
  if (seen.a == 0.0) { return colour; }
  let height = textureLoad(crowdHeight, pixel, 0).x;
  var free = 1.0 - inFront(pixel, height);
  if (view.water != WATER_NONE) {
    // What is under water was drawn with it.
    let p = view.eye - rayThrough(vec2f(pixel) + 0.5) * height;
    if (p.y < waterLevel(p.xz) + 0.3 && groundHeight(p.xz) < waterLevel(p.xz)) {
      scale = pixelsPerMetreAt(height);
      free *= smoothstep(-0.008, 0.008, p.y - surfaceOf(p.xz));
    }
  }
  var surface = seen.rgb / seen.a;
  if (view.fireCount > 0.0) { surface = withFlames(pixel, surface, height); }
  return mix(colour, surface, seen.a * free);
}
`,ya=`// Lights what moves. It covers few pixels, so each one can afford several rays per frame and needs no
// history: nothing trails behind a girl who runs.
// Expects rays.wgsl, radiance.wgsl, material.wgsl and crowd.wgsl.

@group(0) @binding(9) var<storage, read> cache: array<CacheCell>;

@group(1) @binding(0) var albedoMap: texture_multisampled_2d<f32>;
@group(1) @binding(1) var normalMap: texture_multisampled_2d<f32>;
@group(1) @binding(2) var depthMap: texture_depth_multisampled_2d;
@group(1) @binding(3) var sunMap: texture_depth_2d;
@group(1) @binding(4) var colourOut: texture_storage_2d<rgba16float, write>; // covered share in alpha
@group(1) @binding(5) var heightOut: texture_storage_2d<r32float, write>;

override MIRRORED = false; // whether this is the image in the lake
const SAMPLES = 4;
const SUN_RAYS = 3; // and more where they disagree
const MORE_RAYS = 9;
const LAMP_RAYS = 2;

// The share of the sun that everything that moves leaves over at a point. The edge of a shadow widens
// with the distance to what casts it, so a first look around finds out how far away that is.
fn ownShadow(p: vec3f, turn: f32) -> f32 {
  let place = sunPlace(p);
  if (any(abs(place.xy) > vec2f(0.99))) { return 1.0; }
  let size = f32(textureDimensions(sunMap).x);
  let texels = size / (2.0 * view.crowd.w); // per metre
  let at = (place.xy * vec2f(0.5, -0.5) + 0.5) * size;
  let sharp = 1.6 / texels;
  let reach = max(sharp, 0.6 * view.sunRadius);
  var gap = 0.0;
  var blockers = 0.0;
  for (var i = 0; i < 8; i++) {
    let offset = onDisc(i, 8, turn) * reach;
    let depth = textureLoad(sunMap, vec2i(at + offset * texels), 0);
    if (sunPasses(depth, place.z + length(offset)) > 0.0) { continue; }
    gap += (0.5 - depth) * SUN_RANGE * view.crowd.w - place.z;
    blockers += 1.0;
  }
  let blur = clamp(view.sunRadius * gap / max(blockers, 1.0), sharp, reach);
  var lit = 0.0;
  for (var i = 0; i < 10; i++) {
    let offset = onDisc(i, 10, turn) * blur;
    lit += sunPasses(textureLoad(sunMap, vec2i(at + offset * texels), 0), place.z + length(offset));
  }
  return lit / 10.0;
}

// Point \`i\` of \`count\`, spread evenly over a disc of radius one.
fn onDisc(i: i32, count: i32, turn: f32) -> vec2f {
  let angle = turn + f32(i) * 2.3999632;
  return vec2f(cos(angle), sin(angle)) * sqrt((f32(i) + 0.5) / f32(count));
}

// All eight cache cells around a point, blended. There is no second frame to average over.
fn lightAround(p: vec3f) -> CacheCell {
  let place = p / CACHE_CELL - 0.5;
  let base = floor(place);
  let f = place - base;
  var sum = CacheCell();
  var total = 0.0;
  for (var i = 0; i < 8; i++) {
    let corner = vec3i(i & 1, (i >> 1) & 1, i >> 2);
    let near = mix(1.0 - f, f, vec3f(corner));
    let cell = cacheCell(vec3i(base) + corner);
    if (cell.place == 0u) { continue; }
    let weight = near.x * near.y * near.z;
    sum.mean += cell.mean * weight;
    sum.red += cell.red * weight;
    sum.green += cell.green * weight;
    sum.blue += cell.blue * weight;
    total += weight;
  }
  let scale = 1.0 / max(total, 1e-3);
  return CacheCell(sum.mean * scale, 0.0, sum.red * scale, 1u, sum.green * scale, 0.0, sum.blue * scale, 0.0);
}

fn heightAt(texel: vec2i) -> f32 { return fromDepth(textureLoad(depthMap, clamp(texel, vec2i(0), vec2i(textureDimensions(depthMap)) - 1), 0)); }

// Folds and the hollows between limbs see less of the sky.
fn openness(texel: vec2i, height: f32, scale: f32, turn: f32) -> f32 {
  let reach = min(0.16 * scale, 60.0);
  var closed = 0.0;
  for (var i = 0; i < 10; i++) {
    let offset = onDisc(i, 10, turn);
    let rise = heightAt(texel + vec2i(offset * reach)) - height;
    let metres = length(offset) * 0.16;
    closed += clamp(rise / metres, 0.0, 1.0) * smoothstep(0.45, 0.1, rise);
  }
  return 1.0 - 0.75 * closed / 10.0;
}

// Wool picks up a broad grazing sheen from the ends of its fibres, and no highlight at all.
fn reflection(albedo: vec4f, kind: u32, normal: vec3f, direction: vec3f) -> vec3f {
  let cosine = dot(normal, direction);
  if (kind == CLOTH) {
    let edge = 1.0 - clamp(dot(normal, toEyeHere), 0.0, 1.0);
    let fibres = sqrt(albedo.rgb) * (0.48 * edge * edge);
    // Fins and thin cloth let a little light through.
    let through = select(0.0, 0.3, albedo.a < 0.82 && albedo.a > 0.78) * max(-cosine, 0.0);
    return (albedo.rgb + fibres) * max(cosine, 0.0) / PI + albedo.rgb * through / PI;
  }
  if (kind == METAL) {
    let sheen = specular(normal, direction, albedo.a);
    return albedo.rgb * (sheen * 16.0 + 0.3 * max(cosine, 0.0) / PI);
  }
  return reflected(albedo.rgb, albedo.a, normal, direction);
}

fn around(light: CacheCell, direction: vec3f, bend: f32) -> vec3f {
  return light.mean + bend * vec3f(dot(light.red, direction), dot(light.green, direction), dot(light.blue, direction));
}

// The strongest lamps get rays of their own, so nothing flickers. The rest shines unhindered but dimmed.
fn lampLight(p: vec3f, albedo: vec4f, kind: u32, normal: vec3f) -> vec3f {
  var best = vec2u(0xffffu);
  var power = vec2f(0.0);
  var rest = vec3f(0.0);
  for (var i = 0u; i < u32(view.lampCount); i++) {
    let lamp = view.lamps[2u * i];
    let radius = abs(view.lamps[2u * i + 1u].x);
    let tint = 1.0 + view.lamps[2u * i + 1u].yzw;
    let offset = lamp.xyz - p;
    let d2 = max(dot(offset, offset), radius * radius);
    let light = lamp.w / d2;
    if (light < 2e-4) { continue; }
    rest += reflection(albedo, kind, normal, offset * inverseSqrt(d2)) * tint * light;
    let gain = light * (0.1 + max(0.0, dot(normal, offset) * inverseSqrt(d2)));
    if (gain > power.x) { power = vec2f(gain, power.x); best = vec2u(i, best.x); }
    else if (gain > power.y) { power.y = gain; best.y = i; }
  }
  var direct = vec3f(0.0);
  for (var k = 0; k < 2; k++) {
    if (best[k] == 0xffffu) { continue; }
    let lamp = view.lamps[2u * best[k]];
    let radius = abs(view.lamps[2u * best[k] + 1u].x);
    let tint = 1.0 + view.lamps[2u * best[k] + 1u].yzw;
    let middle = lamp.xyz - p;
    let d2 = max(dot(middle, middle), radius * radius);
    rest -= reflection(albedo, kind, normal, middle * inverseSqrt(d2)) * tint * lamp.w / d2;
    for (var i = 0; i < LAMP_RAYS; i++) {
      let offset = middle + sphereDirection(random2()) * radius * 0.8;
      let distance = length(offset);
      let direction = offset / distance;
      let free = visibility(p, direction, max(0.0, min(distance, length(middle) - radius)));
      direct += reflection(albedo, kind, normal, direction) * tint * lamp.w / max(distance * distance, 0.04) * free / f32(LAMP_RAYS);
    }
  }
  return (direct + max(rest, vec3f(0.0)) * 0.6) * view.lampColour;
}

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let size = textureDimensions(albedoMap);
  if (any(id.xy >= size)) { return; }
  let texel = vec2i(id.xy);
  var albedo = vec4f(0.0);
  var normal = vec3f(0.0);
  var kind = 0u;
  var height = 0.0;
  var covered = 0.0;
  for (var i = 0; i < SAMPLES; i++) {
    let depth = textureLoad(depthMap, texel, i);
    if (depth >= 1.0) { continue; }
    let colour = textureLoad(albedoMap, texel, i);
    let surface = textureLoad(normalMap, texel, i);
    normal += surface.xyz * 2.0 - 1.0;
    kind = max(kind, u32(round(surface.a * 3.0)));
    albedo += vec4f(colour.rgb * colour.rgb, colour.a);
    height += fromDepth(depth);
    covered += 1.0;
  }
  if (covered == 0.0) {
    textureStore(colourOut, texel, vec4f(0.0));
    textureStore(heightOut, texel, vec4f(-1e4));
    return;
  }
  albedo /= covered;
  height /= covered;
  let share = covered / f32(SAMPLES);
  textureStore(heightOut, texel, vec4f(height));
  if (kind == GLOWING) {
    textureStore(colourOut, texel, vec4f(albedo.rgb * albedo.a * 12.0 * share, share));
    return;
  }

  let scale = view.size.x / f32(size.x);
  let ray = rayThrough((vec2f(id.xy) + 0.5) * scale);
  var p = view.eye - ray * height;
  var eye = view.eye;
  if (MIRRORED) {
    p.y = 2.0 * view.lake.x - p.y;
    eye.y = 2.0 * view.lake.x - eye.y;
  }
  toEyeHere = normalize(eye - p);
  normal = normalize(normal + toEyeHere * 1e-3);
  p += normal * 0.015;

  // The pattern of random numbers never changes, so shadows do not flicker.
  seed = scramble(id.x + scramble(id.y + 1u));
  let turn = random() * 6.2831853;
  let light = lightAround(p);
  var open = 1.0;
  if (!MIRRORED) { open = openness(texel, height, pixelsPerMetreAt(height) / scale, turn); }
  var sum = albedo.rgb * max(around(light, normal, 1.6), light.mean * 0.15) * open;
  if (kind == METAL) {
    // Polished metal shows what lies around it.
    let mirror = reflect(-toEyeHere, normal);
    let seen = max(mix(around(light, mirror, 2.6), sky(mirror), select(0.0, 0.5, mirror.y > 0.0)), light.mean * 0.2);
    sum = albedo.rgb * seen * mix(1.0, open, 0.5) * 1.5;
  } else if (kind == PLAIN && albedo.a < 0.5) {
    let mirror = reflect(-toEyeHere, normal);
    let grazing = 0.04 + 0.5 * pow(1.0 - max(dot(toEyeHere, normal), 0.0), 5.0);
    sum += mix(light.mean, sky(mirror), select(0.0, 0.7, mirror.y > 0.0)) * grazing * open;
  }
  sum += albedo.rgb * fireLight(p, normal) * open;

  if (view.sunColour.b > 0.0 && dot(normal, view.sunDirection) > select(0.0, -1.0, kind == CLOTH && albedo.a < 0.82)) {
    var lit = ownShadow(p, turn);
    if (lit > 0.0) {
      var through = 0.0;
      var rays = select(SUN_RAYS, 1, MIRRORED);
      let frame = basisAround(view.sunDirection);
      for (var i = 0; i < rays; i++) {
        let start = p + frame * vec3f(onDisc(i, rays, turn) * 0.05, 0.0);
        through += visibility(start, sunSample(random2()), FAR);
        if (i == SUN_RAYS - 1 && rays == SUN_RAYS && through > 0.0 && through < f32(SUN_RAYS)) { rays += MORE_RAYS; }
      }
      lit *= through / f32(rays);
    }
    sum += reflection(albedo, kind, normal, view.sunDirection) * view.sunColour * lit;
  }
  if (view.lampCount > 0.0) { sum += lampLight(p, albedo, kind, normal); }
  textureStore(colourOut, texel, vec4f(sum * share, share));
}
`,ba=bi+Ti,xa=`rgb10a2unorm`,Sa=[1,2,4,8],Ca=55296,wa=64,Ta={none:0,new:1,followed:2},Ea=new Uint32Array([0,1,1,0]),Da=532,Oa=48,ka=.06,Aa=(e,t)=>{let n=0;for(let r=1/t;e>0;e=Math.floor(e/t),r/=t)n+=e%t*r;return n},ja=class{frame=0;previous=null;jitter=[0,0];constructor(e,t){this.device=e,this.canvas=t,this.context=t.getContext(`webgpu`),this.format=navigator.gpu.getPreferredCanvasFormat(),this.context.configure({device:e,format:this.format,alphaMode:`opaque`,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_SRC}),this.timer=new Rr(e);let n;this.ready={crowd:Object.assign(new Promise(e=>n=e),{resolve:e=>n(e)})}}async createPipelines(e=()=>{}){let{device:t}=this,n=t.createShaderModule({code:`diagnostic(off, derivative_uniformity);
`+si+ba+Ci+ta+na}),r=(e,r=[],i=e)=>t.createRenderPipelineAsync({layout:`auto`,vertex:{module:n,entryPoint:`${i}Vertex`,buffers:r},fragment:{module:n,entryPoint:`${e}Fragment`,targets:[{format:`rgba8unorm`},{format:`rgba16float`}]},primitive:{topology:`triangle-list`},depthStencil:{format:`depth32float`,depthWriteEnabled:!0,depthCompare:`less`}}),i=si+ba+Ci+ta+ra,a=t.createShaderModule({code:`diagnostic(off, derivative_uniformity);
`+si+ba+Si+Ci+Yr+ha+_a+va+ga}),o=t.createShaderModule({code:ma}),s=(e,n,r)=>t.createRenderPipelineAsync({layout:`auto`,vertex:{module:e},fragment:{module:e,entryPoint:n,targets:[{format:r}]}}),c=i+ia+ua+Yr+ya,l={arrayStride:64,stepMode:`instance`,attributes:[0,1,2,3].map(e=>({shaderLocation:e+6,offset:e*16,format:`float32x4`}))},u={terrainPipeline:r(`terrain`),turfPipeline:r(`turf`,[ea],`plant`),plantPipeline:r(`plant`,[ea]),rigidPipeline:r(`rigid`,[ti,l]),bridgePipeline:Lr(t,si+aa+oa),cachePipeline:Lr(t,i+ia+sa,{STOP_ABOVE:1}),sunPipeline:Lr(t,i+ca+la,{STOP_ABOVE:1}),lightPipeline:Lr(t,i+ca+ia+ua+aa+da),waterPipeline:Lr(t,i+ca+ia+aa+fa,{STOP_ABOVE:1}),filterPipelines:Promise.all(Sa.map(e=>Lr(t,si+pa,{SPACING:e}))),crowdLightPipeline:Lr(t,c,{STOP_ABOVE:1}),crowdMirrorPipeline:Lr(t,c,{STOP_ABOVE:1,MIRRORED:1}),crowd:ii.create(t,si),waves:Li.create(t),wake:Ai.create(t),drops:di.create(t,xa),presentPipeline:s(a,`fs`,xa),finalPipeline:s(o,`fs`,this.format)};this.ready.crowd.resolve(u.crowd.then(e=>this.crowd=e));let d=0,f=Object.keys(u),p=await Promise.all(f.map(t=>u[t].then(t=>(e(++d/f.length),t))));f.forEach((e,t)=>this[e]=p[t])}setWorld(e,t){let{device:n}=this;this.world=e,this.plants=new _i(e);let r=(e,t)=>n.createBuffer({size:e,usage:t|GPUBufferUsage.COPY_DST});this.viewData=new Float32Array(Da),this.view=r(this.viewData.byteLength,GPUBufferUsage.UNIFORM),this.screen=r(16,GPUBufferUsage.UNIFORM),this.visible=r(e.instanceCount*4,GPUBufferUsage.STORAGE),this.cache=r(128**2*24*wa,GPUBufferUsage.STORAGE),this.placement=Ir(n,new Float32Array(t.elements),GPUBufferUsage.VERTEX),this.clamp=n.createSampler({magFilter:`linear`,minFilter:`linear`});let i={magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`,addressModeU:`repeat`,addressModeV:`repeat`},a=this.repeat=n.createSampler(i);this.bark=n.createSampler({...i,maxAnisotropy:4});let{info:o,heights:s,soil:c,groundAlbedo:l,groundNormal:u,instances:d,cells:f,brickParts:p,voxels:m,directories:h}=e;this.terrainGroup=K(n,this.terrainPipeline,[this.view,o,s,a,c,l,u]);let g=[this.view,null,s,a,null,null,null,d,null,this.visible];this.turfGroup=K(n,this.turfPipeline,g),this.plantGroup=K(n,this.plantPipeline,g),this.rigidGroup=K(n,this.rigidPipeline,[this.view]);for(let{levels:t,kind:r}of e.species)for(let e of t.flat())e.group=r===`grass`?K(n,this.turfPipeline,[e.part],1):K(n,this.plantPipeline,[e.part,...e.images??this.#e(),this.bark],1);this.wake.bind(e,a),this.crowd.bind(this.view);let _=(e,t,r)=>K(n,e,[this.view,o,s,a,...t?[c,l]:[null,null],m,f,p,r&&this.cache,h]);this.sunRayGroup=_(this.sunPipeline,!1,!1),this.crowdRayGroup=_(this.crowdLightPipeline,!1,!0),this.crowdMirrorRayGroup=_(this.crowdMirrorPipeline,!1,!0),this.cacheGroup=_(this.cachePipeline,!0,!0),this.rayGroup=_(this.lightPipeline,!0,!0),this.waterRayGroup=_(this.waterPipeline,!0,!0)}#e(){if(this.blank)return this.blank;let e=(...e)=>{let t=this.device.createTexture({size:[1,1],format:`rgba8unorm`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});return this.device.queue.writeTexture({texture:t},new Uint8Array(e),{},[1,1]),t};return this.blank=[e(255,255,255,255),e(128,128,255,255)]}resize(e,t){if((this.canvas.width!==t[0]||this.canvas.height!==t[1])&&Object.assign(this.canvas,{width:t[0],height:t[1]}),this.device.queue.writeBuffer(this.screen,0,new Float32Array([...t,0,0])),this.targets&&e[0]===this.size[0]&&e[1]===this.size[1])return;this.size=e,this.previous=null;for(let e of Object.values(this.targets??{}).flatMap(e=>e instanceof GPUTexture||Array.isArray(e)?e:Object.values(e)))e.destroy();let{device:n}=this,{TEXTURE_BINDING:r,STORAGE_BINDING:i,RENDER_ATTACHMENT:a}=GPUTextureUsage,o=(t,i,a=e,o=1)=>n.createTexture({size:a,format:t,sampleCount:o,usage:i|r}),s=(e,t=i)=>[0,1].map(()=>o(e,t)),c=e=>({albedo:o(`rgba8unorm`,a,e,4),normal:o(`rgb10a2unorm`,a,e,4),depth:o(`depth32float`,a,e,4),colour:o(`rgba16float`,i,e),height:o(`r32float`,i,e)}),l=this.targets={albedo:o(`rgba8unorm`,a),shown:o(xa,a),normal:s(`rgba16float`,a),depth:o(`depth32float`,a),sunlight:o(`rg32float`,i),irradiance:s(`rgba16float`),light:s(`rgba32float`),meanAlbedo:s(`rgba16float`),carried:s(`rgba16float`),bed:s(`rgba16float`),mirror:s(`rgba16float`),water:s(`rgba16float`),eye:c(e),lake:c(e.map(e=>e>>1))},{albedo:u,normal:d,depth:f,sunlight:p,irradiance:m,light:h,meanAlbedo:g,carried:_,bed:v,mirror:y,water:b,eye:x,lake:S}=l;this.queue?.destroy(),this.queue=n.createBuffer({size:Ea.byteLength+e[0]*e[1]*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_DST}),this.crowdLightGroup=ai(n,this.crowdLightPipeline,x,this.crowd.sun),this.crowdMirrorGroup=ai(n,this.crowdMirrorPipeline,S,this.crowd.sun),this.frameGroups=[0,1].map(e=>{let t=1-e;return{bridge:K(n,this.bridgePipeline,[this.view,u,d[e],_[t],h[t],p,this.queue,d[t]]),sun:K(n,this.sunPipeline,[u,d[e],f,this.queue,p],1),light:K(n,this.lightPipeline,[u,d[e],f,p,h[t],g[t],h[e],g[e],m[0],_[t],_[e],d[t]],1),water:K(n,this.waterPipeline,[u,d[e],f,h[t],h[e],v[t],y[t],b[t],v[e],y[e],b[e],d[t]],1),filters:this.filterPipelines.map((t,r)=>K(n,t,[this.view,m[r%2],d[e],m[1-r%2]])),present:K(n,this.presentPipeline,[this.view,h[e],g[e],m[0],d[e],null,this.world.info,_[e],v[e],y[e],b[e],x.colour,x.height,this.crowd.sun,S.colour,S.height,this.world.heights,this.repeat,null,this.waves.texture,this.wake.texture,f])}}),this.drops.bind(this.view,f),this.finalGroup=K(n,this.finalPipeline,[null,l.shown,this.clamp,this.screen])}render(e,{time:t,mood:n,lamps:r,feet:i,fires:a,historyLimit:o,cacheRefreshes:s,debugView:c,finished:l,marker:u,haze:d,lakeLevel:f,middle:p}){let{device:m,size:h,world:g,crowd:_}=this,v=this.previous??e,y=!this.previous,b=!y&&(v.focal!==e.focal||v.eye.some((t,n)=>t!==e.eye[n])||v.toEye.some((t,n)=>t!==e.toEye[n]));(y||b||this.detail!==this.plants.detail)&&(this.plants.update(e),this.detail=this.plants.detail,this.plants.total&&m.queue.writeBuffer(this.visible,0,this.plants.ids,0,this.plants.total),this.waterInView=this.plants.wet);let x=this.waterInView&&!y&&this.waterBefore,S=this.waterInView?x?Ta.followed:Ta.new:Ta.none;l||(this.jitter=[Aa(this.frame%64+1,2)-.5,Aa(this.frame%64+1,3)-.5]);let C=m.createCommandEncoder();_.update(),this.wake.update(C,p,Math.min(.1,Math.max(0,t-(this.time??t)))),this.time=t;let w=n.lamp.some(e=>e>0)?r.filter(({feast:e,night:t})=>(!e||n.feast>0)&&(!t||n.night>0)).slice(0,Oa):[],{sky:T}=n,E=this.viewData;E.fill(0),E.set([...e.right,e.focal,...e.up,e.near,...e.toEye,this.frame,...e.eye,+!!b,...v.right,v.focal,...v.up,e.distance,...v.toEye,n.glow,...v.eye,n.feast,...h,...this.jitter,...T.direction,T.radius,...T.sun,y?0:o,...T.zenith,s,...T.horizon,T.exposure,...n.lamp,w.length,t,S,a.length,c,...this.cacheCorner,...d,...u?[...u.position,u.radius,u.strength]:[0,0,0,0],...this.wake.view,...this.#t(e),f,.55,0,0,..._.sphere]),a.slice(0,8).forEach(({x:e,y:t,z:n,strength:r},i)=>E.set([e,t,n,r],84+i*4)),i.slice(0,8).forEach((e,t)=>E.set(e,116+t*4)),w.forEach(({position:e,power:t,radius:r,feast:i,night:a,tint:o=[0,0,0]},s)=>E.set([...e,t*(i?n.feast:1)*(a?n.night:1),a?-r:r,...o],148+s*8)),m.queue.writeBuffer(this.view,0,E);let D=T.sun[2]>0;l||(this.trace(C,this.frameGroups[this.frame%2],this.frame%2),this.previous=e,this.waterBefore=this.waterInView,this.frame++),_.draw(C,this.targets,{reflects:this.waterInView,sunny:D},l?this.timer.begin:void 0);let O=C.beginComputePass(),k=(e,t,n,[r,i])=>{O.setPipeline(e),O.setBindGroup(0,t),O.setBindGroup(1,n),O.dispatchWorkgroups(Math.ceil(r/8),Math.ceil(i/8))};k(this.crowdLightPipeline,this.crowdRayGroup,this.crowdLightGroup,h),this.waterInView&&k(this.crowdMirrorPipeline,this.crowdMirrorRayGroup,this.crowdMirrorGroup,h.map(e=>e>>1)),O.end(),this.waterInView&&this.waves.update(C,t),this.present(C,this.frameGroups[(this.frame+1)%2].present);let A=this.timer.resolve(C);m.queue.submit([C.finish()]),A&&this.timer.read()}get cacheCorner(){return this.corner}centreCache([e,t]){this.corner=[e,t].map(e=>Math.floor(e/vi)-64)}#t(e){let[t,n]=this.size,[r,i,a,o]=[t,n,0,0],s=n*ka;for(let{middle:c,radius:l}of this.crowd.shown){let[u,d,f]=Hr(e,c);if(f<-l)continue;if(f<l*1.5)return[0,0,t,n];let p=l*e.focal/(f-l*.5)+s;r=Math.min(r,u-p),a=Math.max(a,u+p),i=Math.min(i,d-p),o=Math.max(o,d+p)}return[r,i,a,o]}trace(e,t,n){let{device:r,size:i}=this;this.rasterise(e,n);let a=e.beginComputePass(),o=i.map(e=>Math.ceil(e/8)),s=(e,t)=>{a.setPipeline(e),t.forEach((e,t)=>a.setBindGroup(t,e))},c=(e,t,...n)=>{s(e,t),a.dispatchWorkgroups(...n)};r.queue.writeBuffer(this.queue,0,Ea),c(this.bridgePipeline,[t.bridge],...o),s(this.sunPipeline,[this.sunRayGroup,t.sun]),a.dispatchWorkgroupsIndirect(this.queue,0),this.#n(c),c(this.lightPipeline,[this.rayGroup,t.light],...o),this.waterInView&&c(this.waterPipeline,[this.waterRayGroup,t.water],...o),this.filterPipelines.forEach((e,n)=>c(e,[t.filters[n]],...o)),a.end()}#n(e){e(this.cachePipeline,[this.cacheGroup],32,1,32)}rasterise(e,t){let{albedo:n,normal:r,depth:i}=this.targets,a=e=>({view:e.createView(),loadOp:`clear`,storeOp:`store`}),o=e.beginRenderPass({colorAttachments:[a(n),a(r[t])],depthStencilAttachment:{view:i.createView(),depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`store`},timestampWrites:this.timer.begin}),{town:s,species:c,origin:l}=this.world;o.setPipeline(this.rigidPipeline),o.setBindGroup(0,this.rigidGroup),o.setVertexBuffer(0,s.vertices),o.setVertexBuffer(1,this.placement),o.setIndexBuffer(s.indices,`uint32`),o.drawIndexed(s.count),o.setPipeline(this.terrainPipeline),o.setBindGroup(0,this.terrainGroup);for(let{i:e,j:t}of this.plants.chunks)o.draw(Ca,1,0,(t-l[1])*8+e-l[0]);let u=null;this.triangles=0;for(let{species:e,level:t,first:n,count:r}of this.plants.draws){let{kind:i,levels:a}=c[e],s=i===`grass`?this.turfPipeline:this.plantPipeline;s!==u&&(o.setPipeline(u=s),o.setBindGroup(0,i===`grass`?this.turfGroup:this.plantGroup));for(let e of a[t])o.setBindGroup(1,e.group),o.setVertexBuffer(0,e.vertices),o.setIndexBuffer(e.indices,e.format),o.drawIndexed(e.count,r,0,0,n),this.triangles+=e.count/3*r}o.end()}present(e,t){this.fill(e,this.targets.shown.createView(),this.presentPipeline,t,void 0,this.drops),this.fill(e,this.context.getCurrentTexture().createView(),this.finalPipeline,this.finalGroup,this.timer.end)}fill(e,t,n,r,i,a){let o=e.beginRenderPass({colorAttachments:[{view:t,loadOp:`clear`,storeOp:`store`}],timestampWrites:i});o.setPipeline(n),o.setBindGroup(0,r),o.draw(3),a&&!a.isEmpty&&a.draw(o),o.end()}},Ma=14,Na=.0047,Pa=[.1,.17,.33],Fa=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),Ia=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function La({elevation:e,azimuth:t}){let n=Math.sin(e),r=e*180/Math.PI,i=1/(Math.max(0,n)+.15*(Math.max(0,r)+3.885)**-1.253),a=Ia(-.1,.5,n),o=.12+.88*a,s=Ia(.45,.05,n),c=Ia(0,-.2,n),l=Fa([.82,.98,1.2],[2.2,.85,.34],s),u=r<-10,d=u?.72:e;return{direction:[Math.sin(t)*Math.cos(d),Math.sin(d),Math.cos(t)*Math.cos(d)],radius:Na,sun:u?[.085,.14,.32]:Pa.map(e=>Ma*Math.exp(-e*i*(1+.85*s))*(1-c)),zenith:Fa(Fa([.24,.47,1],[.89,.42,.32],s).map(e=>e*o),[.036,.052,.25],c),horizon:Fa(l.map(e=>e*o),[.072,.085,.29],c),exposure:.95/(.3+.7*a)}}var Ra=256,za=12,Ba=14,Va=class e{lens=new Vr;mood={sky:La({elevation:.93,azimuth:4.08}),lamp:[0,0,0],feast:0,glow:1,id:0};lamps=[];feet=[];fires=[];marker=null;haze=[60,.0045];middle=[0,0];lakeLevel=0;debugView=0;settle=128;scale=1;size=null;#e=``;#t=``;#n=0;#r=0;static async create(t){return new e(await Fr(),t)}constructor(e,t){this.device=e,this.canvas=t,this.renderer=new ja(e,t),this.world=new $i(e)}get crowd(){return this.renderer.crowd}get canvasSize(){if(this.size)return this.size;let{canvas:e}=this,t=Math.min(window.devicePixelRatio,1920/e.clientWidth,1200/e.clientHeight);return[e.clientWidth,e.clientHeight].map(e=>Math.max(2,Math.round(e*t)))}render(e=performance.now()/1e3){let{renderer:t,lens:n,mood:r}=this,i=this.canvasSize,a=i.map(e=>2*Math.round(e*this.scale/2));t.resize(a,i);let o=n.project(...a),s=[...o.eye,...o.toEye,o.focal,...a,t.plants.detail,this.debugView].join(),c=[r.id,r.feast,...r.lamp,...r.sky.direction].join(),l=s===this.#e;this.#n=l?this.#n+1:0,this.#r=c===this.#t?this.#r+1:0,this.#e=s,this.#t=c;let u=this.samples>this.settle;return t.render(o,{time:e,finished:u,mood:r,lamps:this.lamps,feet:this.feet,fires:this.fires,marker:this.marker,haze:this.haze,lakeLevel:this.lakeLevel,middle:this.middle,debugView:this.debugView,historyLimit:Math.min(l?Ra:Ba,Math.max(za,this.#r/2)),cacheRefreshes:Math.floor(this.#r/8)}),!u}get samples(){return Math.min(this.#n,this.#r/1.5)+1}pick(e,t){let{canvas:n,lens:r,world:i}=this,a=r.project(n.clientWidth,n.clientHeight),[o,s]=[(e-n.clientWidth/2)/a.focal,(n.clientHeight/2-t)/a.focal],c=[0,1,2].map(e=>a.right[e]*o+a.up[e]*s-a.toEye[e]),l=e=>a.eye.map((t,n)=>t+c[n]*e),u=e=>{let[t,n,r]=l(e);return n>i.height(t,r)},d=a.near;for(;d<220&&u(d);)d+=.35;for(let e=.175;e>.004;e/=2)d+=u(d-e)?0:-e;return l(d)}get stats(){let{renderer:e}=this;return{gpuMilliseconds:e.timer.milliseconds,samples:Math.floor(this.samples),plants:e.plants.total,triangles:Math.round(e.triangles),size:e.size,meshBytes:this.world.meshBytes,textureBytes:this.world.textureBytes,brickBytes:this.world.brickBytes}}},Ha=(e,t,n)=>[-471-(e+n)*Math.SQRT1_2,10.45+t,141+(e-n)*Math.SQRT1_2],Ua=e=>.11+1.52*Math.max(0,1-e*e/25),Wa=[[0,8.55,0,11.9],[-7.4,14,-4,14],[7.4,14,4,14]],Ga=[0,3.9],Ka=[7.8,3.2],qa=[[0,4.9],[10.9,4.9],[10.9,14],[10.9,21.6],[0,21.6],[-10.9,21.6],[-10.9,14],[-10.9,4.9]],Ja=[[-1.8,4.18],[-3.1,21.62],[12.78,14.2],[6.15,3.51]];function Ya(e,t){return Math.abs(t-21.6)<=1.25?Ua(e):.11}var Xa={middle:[-3.12,3.69],half:[.95,.56],floor:.17,level:.68},Za=(e,t,n,r,i,a=!1,o={})=>({x:e,y:t,z:n,power:r,radius:i,feast:a,...o}),Qa={night:!0,tint:[-.42,.02,.9]};function $a(){let e=[Za(1.35,2.95,5.85,1,.31)];for(let t of[-1,1]){e.push(Za(t*2.91,2.8,3.11,.2,.42),Za(t*2.26,1.67,2.62,.26,.3));for(let n of[6.87,10.95,17.22,20.1])e.push(Za(t*11.82,1.36,n,.15,.4));for(let n of[5.5,9.65])e.push(Za(t*n,1.36,22.45,.15,.4));for(let n of[20.57,22.63])e.push(Za(t*4.55,2.64,n,.16,.36));for(let n=0;n<6;n++)e.push(Za(t*(5.1+.87*n),3.48+.07*(n-2.5)**2,5.84,.27,.32,!0))}for(let t of[-1.3,0,1.3])e.push(Za(t,2.69,3.31,.07,.2));for(let t of[12.15,14.9])e.push(Za(t,2.58,13.58,.17,.34));for(let t of[5.6,9.5,13.66])e.push(Za(-14.4,1.36,t,.13,.4));for(let t of[-3.4,3.6])e.push(Za(t,2.3,12.4,.72,1.1,!1,Qa));return e}var eo={bent:390809,birch:4063731,boulder:1841569,bracken:834124,bricks:9123003,buttercup:792234,cocksfoot:104290,"crew-bailong":628480,"crew-feiyu":606872,"crew-grok":606593,"crew-hakimi":591089,"crew-xiaoke":616176,daisy:1053577,dogstail:369715,falsebrome:123573,ground:4945495,hairgrass:74957,hazel:3144042,iris:525306,ladyfern:1944936,land:2144923,lily:715268,oak:7227449,quakinggrass:721413,redfescue:497083,reed:743241,ryegrass:313608,signs:43429,town:532459,trodden:267639,tuftedhairgrass:1228857,vernal:284624,vernalgrass:625863,woodmelick:144540,woodsedge:64363,yorkshirefog:246249,pictures:3065922},to=new URL(`bailong-C7iRSItZ.jpg`,import.meta.url).href,no=new URL(`feiyu-BYED-GPR.jpg`,import.meta.url).href,ro=new URL(`grok-CF5KSYNw.jpg`,import.meta.url).href,io=new URL(`hakimi-DD9Uu7xV.jpg`,import.meta.url).href,ao=new URL(`xiaoke-f5mWmBQh.jpg`,import.meta.url).href,oo=Object.assign({"../assets/crew/bailong.jpg":to,"../assets/crew/feiyu.jpg":no,"../assets/crew/grok.jpg":ro,"../assets/crew/hakimi.jpg":io,"../assets/crew/xiaoke.jpg":ao}),so=[`大肥鱼`,`哈基米`,`小克`,`白龙`,`Grok 娘`],co=(e,t)=>Math.PI*1.25+Math.atan2(e,t);async function lo(e,t,n,r){let{world:i,crowd:a}=e,o=0;return Promise.all([`feiyu`,`hakimi`,`xiaoke`,`bailong`,`grok`].map(async(e,s)=>{let c=`../assets/crew/`+e,[l,u]=await Promise.all([Wi(`./lake/crew-`+e+`.pack`,{signal:t.signal,onBytes:r}),t.bytes(oo[c+`.jpg`],r)]),d=await i.coat(await createImageBitmap(new Blob([u]))),f=Ur.restore(l.info,l.get),p=new ni(f,a.mesh({vertices:l.get(`vertices`).slice().buffer,indices:l.get(`indices`).slice()},{coat:a.coatOf(d)}));if(p.scale=e===`feiyu`?2.3:2.02,p.heading=co(0,1),p.position=Ha(0,.11,4.65),s){let[e,t]=Ja[s-1];p.position=Ha(e,.11,t)}uo(f);let[m,h,g,..._]=[`Head`,`LeftArm`,`RightArm`,`Hips`,`Spine`,`Chest`].map(e=>f.names.indexOf(e)*4),v=(e,t,{direction:n,share:r})=>{let i=_.reduce((t,n)=>t.multiply(new z().fromArray(e,n)),new z),a=new z().fromArray(e,t),o=i.clone().multiply(a),s=new B(0,1,0).applyQuaternion(o);o.premultiply(new z().setFromUnitVectors(s,n)).premultiply(i.invert()),a.slerp(o,r).toArray(e,t)};return f.gesture=e=>{let t=p.tilt??-.145,n=Math.sin(t),r=Math.cos(t),[i,a,o,s]=e.subarray(m,m+4);e.set([i*r+s*n,a*r-o*n,o*r+a*n,s*r-i*n],m);for(let t of[h,g]){let i=t===h?p.liftL:p.liftR;if(!i)continue;let[a,o,s,c]=e.subarray(t,t+4);n=Math.sin(.5*i),r=Math.cos(.5*i),e.set([a*r-o*n,o*r+a*n,s*r+c*n,c*r-s*n],t)}p.reach?.share&&v(e,g,p.reach)},n?.(++o/5,so[s]),p}))}function uo(e){let t=[];for(let[n,r]of[[`LeftLeg`,.61],[`RightLeg`,-.61],[`LeftArm`,-.39],[`RightArm`,.39]]){let i=e.names.indexOf(n),[a,o,s,c]=e.rest.rotation.slice(i*4,i*4+4),l=Float32Array.from({length:33},(e,t)=>t/32),u=new Float32Array(l.length*4);l.forEach((e,t)=>{let n=.5*r*Math.sin(2*Math.PI*e),i=Math.sin(n),l=Math.cos(n);u.set([l*a+i*c,l*o-i*s,l*s+i*o,l*c-i*a],4*t)}),t.push({joint:i,path:`rotation`,times:l,values:u})}e.clips.step={seconds:1,tracks:t}}var fo=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]),po=[[-10.98,10.98,3.99,5.44],[-2.45,2.4,3.62,5.21],[-.91,.91,5.1,8.83],[-11.56,-10.1,4.1,21.87],[10.1,11.56,4.1,21.87],[-11.6,11.6,21,22.19],[-11,-7.32,13.2,14.83],[7.32,14.78,13.2,14.83],[5.02,9.43,2.76,5.11],[12.31,14.75,12,15.12],[-13.97,-10.8,5,5.4],[-13.77,-13.03,5,14.23],[-13.6,-10.9,13.7,14.32]],mo=[[-3.12,3.68,1.14],[7.8,3.2,1],[13.93,14.54,.88],[-1.8,4.18,.64],[6.15,3.51,.62],[12.78,14.2,.57]];function ho(e,t){return po.some(([n,r,i,a])=>e>=n&&e<=r&&t>=i&&t<=a)&&!mo.some(([n,r,i])=>(n-e)**2+(r-t)**2<i*i)}function go(e,t){let n=t[0]-e[0],r=t[1]-e[1];for(let[t,i,a]of mo){let o=Math.max(0,Math.min(1,((t-e[0])*n+(i-e[1])*r)/(n*n+r*r||1)));if(Math.hypot(e[0]+n*o-t,e[1]+r*o-i)<a)return!1}let i=[];for(let[t,a,o,s]of po){if(!n&&(e[0]<t||e[0]>a)||!r&&(e[1]<o||e[1]>s))continue;let c=n?(t-e[0])/n:0,l=n?(a-e[0])/n:1,u=r?(o-e[1])/r:0,d=r?(s-e[1])/r:1,f=Math.max(0,Math.min(c,l),Math.min(u,d)),p=Math.min(1,Math.max(c,l),Math.max(u,d));f<=p&&i.push([f,p])}let a=0;for(let[e,t]of i.sort((e,t)=>e[0]-t[0])){if(e>a)return!1;a=Math.max(a,t)}return a>=1}function _o(e,t){if(go(e,t))return[t];let n=[e],r=[-1],i=new Set,a=0,o=fo(e,t);for(let e=0;e<n.length;e++){let[s,c]=n[e];for(let[l,u]of[[1,0],[-1,0],[0,1],[0,-1]]){let d=Math.round(4*s+l)/4,f=Math.round(4*c+u)/4,p=d*1e3+f;if(i.has(p)||!ho(d,f))continue;i.add(p);let m=fo([d,f],t);m<o&&(a=n.length,o=m),n.push([d,f]),r.push(e)}}let s=[];for(let e=a;e>0;e=r[e])s.unshift(n[e]);let c=[];for(let t=e,n=0;n<s.length;){let e=s.length-1;for(;e>n&&!go(t,s[e]);)e--;t=s[e],c.push(t),n=e+1}return o>1e-5&&o<.42&&ho(...t)&&go(c.at(-1)||e,t)&&c.push(t),c}function vo(e,t,n){let[r,i]=e;return ho(r+t,i+n)?[r+t,i+n]:t&&ho(r+t,i)?[r+t,i]:n&&ho(r,i+n)?[r,i+n]:e}function yo(e,t){return e<-12?-.15:Ya(e,t)}var bo=[{name:`湖畔小鲫鱼`,price:40,colour:`#a8cbb7`,buyer:2},{name:`肥美三文鱼`,price:120,colour:`#fc8066`,buyer:1},{name:`黄金大锦鲤`,price:280,colour:`#ffbc38`,buyer:3},{name:`深湖蓝鳍金枪鱼`,price:450,colour:`#428ac9`,buyer:3},{name:`落水小龙虾 Clawd`,price:666,colour:`#fa492e`,buyer:2}],xo=[[`碳素鱼竿`,240,`锦鲤、金枪鱼、彩蛋的概率翻倍`],[`灯笼霓虹`,480,`点亮栈道两侧的十二盏灯笼`]],So=()=>({basket:[],found:[],money:0,rod:!1,neon:!1,sold:0});function Co(e,t=Math.random()){let n=t/(e?2:1);return n<.025?4:n<.12?3:n<.25?2:+(t<.68)}function wo(e,t){let n=0,r=0,i=0,a=new Set;for(let o of e.basket){let e=bo[o];a.add(e.buyer),n+=e.price,o===t&&(a.add(1),r+=e.price),o>=2&&(a.add(4),i+=88)}return e.sold+=e.basket.length,e.money+=n+r+i,e.basket=[],{base:n,extra:r,tip:i,total:n+r+i,buyers:[...a]}}function To(e,t){let n=[`rod`,`neon`][t],r=xo[t][1];return e[n]||e.money<r?!1:(e.money-=r,e[n]=!0,!0)}var Eo=new URL(`chime-CO6M0Irg.mp3`,import.meta.url).href,Do=new URL(`coin-DWxOgVck.mp3`,import.meta.url).href,Oo=new URL(`coins-BAOTc4Dd.mp3`,import.meta.url).href,ko=new URL(`day-DgPSmYmB.mp3`,import.meta.url).href,Ao=new URL(`drips-C6zh_wtT.mp3`,import.meta.url).href,jo=new URL(`line-em0D78ZK.mp3`,import.meta.url).href,Mo=new URL(`music-D001paYP.mp3`,import.meta.url).href,No=new URL(`nibble-CJFAdSae.mp3`,import.meta.url).href,Po=new URL(`night-DkjUxnPA.mp3`,import.meta.url).href,Fo=new URL(`plop-C5yLtMQS.mp3`,import.meta.url).href,Io=new URL(`reel-DKBO2UNm.mp3`,import.meta.url).href,Lo=new URL(`splash-DTejQXNu.mp3`,import.meta.url).href,Ro=new URL(`step0-CWsR-CyM.mp3`,import.meta.url).href,zo=new URL(`step1-BGiQHYwa.mp3`,import.meta.url).href,Bo=new URL(`step2-B1K3iF6-.mp3`,import.meta.url).href,Vo=new URL(`step3-CZ0n_UIb.mp3`,import.meta.url).href,Ho=new URL(`step4-DEd3B-58.mp3`,import.meta.url).href,Uo=new URL(`step5-F_VE4tNv.mp3`,import.meta.url).href,Wo=new URL(`step6-BxehE-i-.mp3`,import.meta.url).href,Go=new URL(`thrash0--f7Tb0Ph.mp3`,import.meta.url).href,Ko=new URL(`thrash1-CQnDabRW.mp3`,import.meta.url).href,qo=new URL(`thrash2-ALKhy34j.mp3`,import.meta.url).href,Jo=new URL(`whoosh-SxoqDUYF.mp3`,import.meta.url).href,Yo={events:{cast:[[`whoosh`,-11,.235],[`line`,-3.4,.36]],drop:[[`plop`,-5.9,0]],bite:[[`nibble`,-7.6,0]],thrash:[[[`thrash0`,`thrash1`,`thrash2`],-6.6,0]],leap:[[`splash`,-.2,0],[`drips`,-10.9,.42]],catch:[[`chime`,-10.4,0]],foot:[[[`step0`,`step1`,`step2`,`step3`,`step4`,`step5`,`step6`],-13.3,0]],sell:[[`coins`,-4.7,.05],[`coin`,-9.6,.3]],tip:[[`coin`,-7.6,.75]],up:[[`chime`,-6.4,0],[`chime`,-12.4,.9]]},loops:{reel:{gain:-5.5,from:.12,to:3.57},day:{gain:-21,from:.12,to:26.12},night:{gain:-19,from:.12,to:26.12}},music:{gain:-10,seconds:74.9},beds:[[1,0],[.55,.45],[0,1]]},Xo=Object.fromEntries(Object.entries(Object.assign({"../assets/audio/chime.mp3":Eo,"../assets/audio/coin.mp3":Do,"../assets/audio/coins.mp3":Oo,"../assets/audio/day.mp3":ko,"../assets/audio/drips.mp3":Ao,"../assets/audio/line.mp3":jo,"../assets/audio/music.mp3":Mo,"../assets/audio/nibble.mp3":No,"../assets/audio/night.mp3":Po,"../assets/audio/plop.mp3":Fo,"../assets/audio/reel.mp3":Io,"../assets/audio/splash.mp3":Lo,"../assets/audio/step0.mp3":Ro,"../assets/audio/step1.mp3":zo,"../assets/audio/step2.mp3":Bo,"../assets/audio/step3.mp3":Vo,"../assets/audio/step4.mp3":Ho,"../assets/audio/step5.mp3":Uo,"../assets/audio/step6.mp3":Wo,"../assets/audio/thrash0.mp3":Go,"../assets/audio/thrash1.mp3":Ko,"../assets/audio/thrash2.mp3":qo,"../assets/audio/whoosh.mp3":Jo})).map(([e,t])=>[e.match(/(\w+)\.mp3$/)[1],t])),Zo=`feiyu-lake-sound`,Qo=e=>10**(e/20);function $o(){let e,t,n=localStorage.getItem(Zo)!==`off`,r=0,i=!1,a=0,o={},s={},c=[],l=()=>e.currentTime;function u(n,r,{delay:i=0,loop:a,into:o=t}={}){let s=e.createBufferSource(),c=e.createGain();return s.buffer=n,c.gain.value=r,s.connect(c).connect(o),a&&Object.assign(s,{loop:!0,loopStart:a.from,loopEnd:a.to}),s.start(l()+i,a?.from??0),c}async function d(t){let n=await fetch(Xo[t]);if(!n.ok)throw Error(`${t}: HTTP ${n.status}`);o[t]=await e.decodeAudioData(await n.arrayBuffer())}async function f(){let e=e=>d(e).catch(e=>c.push(String(e))),t=[`music`,...Object.keys(Yo.loops)];await Promise.all(Object.keys(Xo).filter(e=>!t.includes(e)).map(e)),await Promise.all(t.map(async t=>{await e(t),o[t]&&(s[t]=u(o[t],0,{loop:Yo.loops[t]??{from:0,to:Yo.music.seconds}}),t===`music`?s.music.gain.setTargetAtTime(Qo(Yo.music.gain),l(),.5):t===`reel`?p(i):m(t,1.2))}))}function p(e){s.reel?.gain.setTargetAtTime(e?Qo(Yo.loops.reel.gain):0,l(),.03)}function m(e,t){let n=Yo.beds[r][e===`day`?0:1];s[e]?.gain.setTargetAtTime(n*Qo(Yo.loops[e].gain),l(),t)}function h(){if(e){e.state===`suspended`&&!document.hidden&&e.resume();return}e=new AudioContext;let r=e.createDynamicsCompressor();Object.assign(r.threshold,{value:-6}),Object.assign(r.ratio,{value:12}),Object.assign(r.attack,{value:.002}),Object.assign(r.release,{value:.12}),t=e.createGain(),t.gain.value=+!!n,t.connect(r).connect(e.destination),document.addEventListener(`visibilitychange`,()=>document.hidden?e.suspend():e.resume()),f()}return{unlock:h,play(t){if(e&&n&&e.state===`running`)for(let[e,n,r]of Yo.events[t]??[]){let t=o[Array.isArray(e)?e[a++%e.length]:e];t&&u(t,Qo(n),{delay:r})}},reel(e){i!==e&&(i=e,p(e))},scene(t){if(r!==t){r=t;for(let t of[`day`,`night`])e&&m(t,.7)}},toggle(){h(),n=!n,localStorage.setItem(Zo,n?`on`:`off`),t.gain.setTargetAtTime(+!!n,l(),.04)},get enabled(){return n},get state(){return{context:e?.state??`locked`,loaded:Object.keys(o).length,of:Object.keys(Xo).length,failed:c,playing:Object.keys(s),master:t?.gain.value}}}}var es=1.35,ts=[[0,0,0],[11,4.5,1.35],[15,6.35,2.05]],ns=[[.93,4.08],[.21,4.19],[-.24,4.1]].map(([e,t])=>La({elevation:e,azimuth:t}));ns[0].exposure*=.87;for(let[e,t,n]of[[1,1.3,1],[2,1.9,1.7]]){for(let n of[`zenith`,`horizon`])ns[e][n]=ns[e][n].map(e=>e*t);ns[e].sun=ns[e].sun.map(e=>e*n)}var rs=ns.map((e,t)=>({sky:e,lamp:ts[t],glow:[1,1.15,1.3][t],night:+(t===2)})),is=[`晴日`,`黄昏`,`月夜`],as=(e,t,n)=>Array.isArray(e)?e.map((e,r)=>e+(t[r]-e)*n):e+(t-e)*n,os=class{#e={...rs[0],feast:0};#t={time:0,feast:!1};#n=1;#r=0;now={...rs[0],feast:0,id:0};update(e,t,n){if((e!==this.#t.time||t!==this.#t.feast)&&(this.#e=this.now,this.#t={time:e,feast:t},this.#n=0),this.#n>=1)return this.now;this.#n=Math.min(1,this.#n+n/es);let r=this.#n*this.#n*(3-2*this.#n),{sky:i,lamp:a,glow:o,night:s}=rs[e],c=Object.fromEntries(Object.keys(i).map(e=>[e,as(this.#e.sky[e],i[e],r)])),l=Math.hypot(...c.direction);return c.direction=c.direction.map(e=>e/l),this.now={sky:c,lamp:as(this.#e.lamp,a,r),glow:as(this.#e.glow,o,r),night:as(this.#e.night,s,r),feast:as(this.#e.feast,+!!t,r),id:++this.#r},this.now}get settled(){return this.#n>=1}},ss=[`低斜角影院`,`钓鱼特写`,`环湖跟拍`,`森林湖全景`],cs=Math.PI*1.25,q=Math.PI/180,ls=e=>Math.atan2(Math.sin(e),Math.cos(e)),us=(e,t,n)=>Math.max(t,Math.min(n,e)),ds=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),fs=([e,t,n],r=0)=>Math.abs(e)<3.9+r&&n>-2.8&&n<2.6+r&&t<3.7||Math.abs(e)<4.6+r&&n>-3.4&&n<3.4+r&&t>2.4-r*.4&&t<6.6,ps=(e,t)=>Math.abs(t-21.6)<1.7&&Math.abs(e)<5.4?Ua(e)+1.35:.42,ms=class{mode=0;turn=0;tilt=0;zoom=1;now=null;constructor(e){this.lens=e}set(e){this.mode=(e+ss.length)%ss.length,this.turn=this.tilt=0,this.zoom=1}next(){this.set(this.mode+1)}orbit(e,t){this.turn=ls(this.turn-e),this.tilt=us(this.tilt+t,-1,1)}wanted({place:e,heading:t,target:n,phase:r,leaping:i,caught:a,reach:o=0}){let[s,c,l]=e,u=i||[`cast`,`wait`,`bite`,`reel`].includes(r),d=[Math.sin(t),0,Math.cos(t)],f=n?Math.atan2(n[0]-s,n[1]-l):t,p=n?[n[0],-.95,n[1]]:[s+d[0]*3,-.95,l+d[2]*3];if(this.mode===0){if(r===`sell`)return{yaw:.24,pitch:24*q,distance:12.5,fov:36*q,focus:[s*.6+.9,1.75,l*.4+2.6]};if(r===`catch`&&!i)return{yaw:.36,pitch:25*q,distance:10.5,fov:36*q,focus:[s,c+1.5,l+.4]};let e=ds([s*.5,1.05,6.3],[s,c+.9,l],u?.42:.4);return{yaw:.36,pitch:34*q,distance:u?17.5:19,fov:36*q,focus:e}}if(this.mode===1)return r===`catch`&&!i&&a===4?{yaw:t+.22,pitch:12*q,distance:4.6,fov:38*q,focus:[s+d[0]*.4-d[2]*.28,c+1,l+d[2]*.4+d[0]*.28]}:r===`catch`&&!i?{yaw:t+.3,pitch:11*q,distance:5.6,fov:38*q,focus:[s+d[0]*.4,c+1.2,l+d[2]*.4]}:r===`sell`?{yaw:.45,pitch:13*q,distance:7,fov:40*q,focus:[s*.7,1.35,l]}:u?{yaw:f+(n[0]>.5?-1:1)*1.02,pitch:16*q,distance:7.6,fov:42*q,focus:ds([s,c+(i?1.7:1.05),l],p,i?.3:.46)}:{yaw:t+.5,pitch:12*q,distance:5.4,fov:38*q,focus:[s,c+1.15,l]};if(this.mode===2){let e=(u?21:19)*q;return{yaw:t+Math.PI+(u?.42:0),pitch:e,distance:u?7:7.6+o,fov:46*q,focus:[s+d[0]*1.1,c+1.45,l+d[2]*1.1],slow:!0}}return{yaw:.3,pitch:46*q,distance:58,fov:34*q,focus:[s*.12,0,11.4+(l-11.4)*.12]}}#e(e){let t=(t,n,r)=>[e.focus[0]+Math.sin(t)*Math.cos(n)*r,e.focus[1]+Math.sin(n)*r,e.focus[2]+Math.cos(t)*Math.cos(n)*r],n=(n,r)=>{for(let i=.8;i<=e.distance;i+=.4)if(fs(t(n,r,i)))return!1;return!fs(t(n,r,e.distance),e.slow?2.2:.8)};if(!n(e.yaw,e.pitch)){let t=!1;if(!this.turn){for(let r of[.35,-.35,.7,-.7,1.05,-1.05,1.4,-1.4,1.75,-1.75])if(n(e.yaw+r,e.pitch)){e.yaw+=r,t=!0;break}}for(let r=e.pitch;!t&&r<1.2;r+=.05)n(e.yaw,r)&&(e.pitch=r,t=!0);for(let r=0;!t&&r<24;r++){e.distance+=.4;for(let r of[1.2,1.3,1.38,1.45])if(n(e.yaw,r)){e.pitch=r,t=!0;break}}}for(let n=0;n<30;n++){let[n,r,i]=t(e.yaw,e.pitch,e.distance);if(r>ps(n,i))break;e.pitch+=.03}return e}update(e,t){let n=this.wanted(t);n.yaw+=this.turn,n.pitch=us(n.pitch+this.tilt,.03,1.45),n.distance=us(n.distance*this.zoom*(t.aspect<1?1.25:1),2.2,95),this.#e(n),this.now||={...n,focus:[...n.focus]};let{now:r}=this,i=1-Math.exp(-e*(this.grabbed?16:n.slow?2.8:4)),a=(e,t)=>Math.abs(t-e)<2e-4?t:e+(t-e)*i;r.yaw=a(r.yaw,r.yaw+ls(n.yaw-r.yaw));for(let e of[`pitch`,`distance`,`fov`])r[e]=a(r[e],n[e]);r.focus=r.focus.map((e,t)=>a(e,n.focus[t])),this.apply()}cut(){this.now=null}apply(){let{lens:e,now:t}=this;e.target=Ha(...t.focus),e.yaw=cs+t.yaw,e.pitch=t.pitch,e.distance=t.distance,e.fov=t.fov}},hs=`#102e31`,gs=`#fff2d1`,_s=`#ffcf73`,vs=`#125653`,ys=`#0f2b2cd9`,bs=`#ffe7b55c`,xs=2*Math.PI,J,Y,Ss,Cs,ws,Ts;function Es(e,t,n,r,i,a,o,s=2){J.beginPath(),J.roundRect(e,t,n,r,i),J.fillStyle=a,J.fill(),o&&(J.strokeStyle=o,J.lineWidth=s,J.stroke())}function Ds(e,t,n,r){J.beginPath(),J.arc(e,t,n,0,xs),J.fillStyle=r,J.fill()}function X(e,t,n,r,i=gs,a=650,o=`center`){J.font=a+` `+r+`px "PingFang SC",system-ui,sans-serif`,J.textBaseline=`middle`,J.textAlign=o,J.fillStyle=i,J.fillText(e,t,n)}function Os(e,t,n,r,i,a,o=ys,s=gs,c=25){Y.buttons.push({id:e,x:t,y:n,w:r,h:i}),Es(t,n,r,i,i/2,o,bs,1.6),X(a,t+r/2,n+i/2+1,c,s)}function ks(e,t,n){Ds(e,t+2,n,`#ac5c22`),Ds(e,t,n,`#ffb733`),Ds(e,t,.78*n,`#ffe38a`),X(`¥`,e,t+.08*n,n*1.23,`#a34d18`,900)}function As(e,t,n,r){let i=Ts?.[e];if(!i?.width)return;let a=r*i.height/i.width;J.drawImage(i,t-r/2,n-a/2,r,a)}var js=[`鲫鱼`,`三文鱼`,`锦鲤`,`金枪鱼`];function Ms(){let e=Ss-32;Es(32,30,ws?420:438,88,26,ys,bs),ks(78,74,25),X(Y.save.money.toLocaleString(`en-US`),116,75,33,_s,800,`left`),As(3,294,74,86),X(`鱼篓 `+Y.save.basket.length,346,75,24,gs,650,`left`),Y.buttons.push({id:`book`,x:32,y:30,w:438,h:88}),Es(32,130,324,54,27,`#fff3d9ec`),As(Y.bounty,80,157,70),X(`今日双倍 · `+js[Y.bounty],126,158,22,hs,700,`left`);let t=ws?212:176,n=e-(ws?2:4)*(t+10)+10;ss.forEach((e,r)=>{let[i,a]=ws?[n+r%2*(t+10),30+Math.floor(r/2)*62]:[n+r*(t+10),30],o=Y.views.mode===r;Os(`view`+r,i,a,t,54,e,o?gs:ys,o?hs:gs,23)});let r=30+(ws?132:66);if(is.forEach((t,n)=>{let i=n===Y.time;Os(`time`+n,e-(3-n)*106+6,r,100,50,t,i?_s:ys,i?hs:gs,22)}),Os(`sound`,e-318-104,r,120,50,Y.audio.enabled?`声音 开`:`声音 关`,Y.audio.enabled?ys:`#a53d30f0`,gs,20),Os(`demo`,e-262,Cs-106,262,72,`▶ 自动体验演示`,`#a53d30f0`,gs,26),Os(`book`,32,Cs-106,172,72,`鱼种图鉴`,ys,gs,25),!ws&&Y.phase===`walk`&&!Y.tab&&X(`V 换视角 · Q/E 或右键拖动环绕 · 滚轮缩放 · WASD 或点击走动 · M 静音`,Ss/2,Cs-26,19,`#fffdf3cc`,600),Y.phase===`walk`&&!Y.tab){let e=Cs-(ws?218:134);Y.near>=0?(Os(`fish`,Ss/2-206,e,412,80,`空格 / 点这里 甩杆`,_s,hs,29),Y.save.basket.length&&Os(`sell`,Ss/2-126,e-78,252,64,`F 回店卖鱼`,vs,gs,25)):Y.atShop?(Os(`sell`,Ss/2-214,e,222,76,Y.save.basket.length?`F 卖鱼`:`F 升级店铺`,_s,hs,27),Os(`fish`,Ss/2+20,e,192,76,`去钓鱼`,vs,gs,27)):Y.save.basket.length?Os(`sell`,Ss/2-146,e,292,76,`F 回日料店卖鱼`,_s,hs,27):Os(`fish`,Ss/2-126,e,252,76,`去钓鱼`,_s,hs,27)}}var Ns=[[2.08,3.05,4.13,3.34],[1.3,1.9,2.75,2.95]];function Ps(){return Ns.map(([e,t,n,r])=>{let i=[-e,e].flatMap(e=>[t,n].map(t=>Y.project(e,t,r)));return i.every(e=>e[2])&&[Math.min(...i.map(e=>e[0])),Math.min(...i.map(e=>e[1])),Math.max(...i.map(e=>e[0])),Math.max(...i.map(e=>e[1]))]}).filter(Boolean)}function Fs(e,t,n){let r=ws?330:Y.demo||Y.clean?30:96,i=Ps(),a=Y.buttons.filter(e=>!e.id.startsWith(`dock`)),o=r=>r>=24&&r+n<Cs-150&&i.every(([i,a,o,s])=>e>o+16||e+t<i-16||r>s+16||r+n<a-16)&&a.every(i=>e>i.x+i.w+8||e+t<i.x-8||r>i.y+i.h+8||r+n<i.y-8);return[r,...i.flatMap(([,e,,t])=>[e-n-20,t+20]).sort((e,t)=>e-t)].find(o)}function Is(){let e=Ss/2,t=Cs-(ws?250:[`reel`,`bite`,`wait`].includes(Y.phase)?88:126);if([`reel`,`bite`,`wait`].includes(Y.phase)&&(Es(e-254,t-61,508,125,32,`#0f2b2ce6`,`#ffecbda0`),X(Y.phase===`wait`?`等一等，浮漂一沉就收线`:Y.phase===`bite`?`上钩了！按住空格或屏幕收线`:`按住或轻点，让指针留在绿色区`,e,t-24,25,Y.phase===`bite`?_s:gs),Es(e-209,t+5,418,20,10,`#99704c`),Es(e-75,t+5,209,20,9,`#6cda96`),Es(e-209+418*Y.tension-6,t-3,12,36,6,gs),Y.progress>0&&Es(e-207,t+42,414*Math.min(1,Y.progress),6,3,_s),Y.buttons.push({id:`fish`,x:e-254,y:t-62,w:508,h:126})),Y.phase===`catch`&&Y.age>Y.leapTime*.7){let n=bo[Y.current],r=Y.current===4?640:540;Es(e-r/2,t-46,r,96,36,`#0f2b2cf0`,_s,3),X(n.name,e-r/2+39,t+2,33,gs,750,`left`),X(`¥`+n.price,e+r/2-37,t+2,37,_s,850,`right`)}if(Y.phase===`sell`&&Y.receipt&&(Es(e-252,t-60,504,124,34,`#0f2b2cf0`,_s,3),ks(e-154,t-12,26),X(`入账  +¥`+Y.receipt.total,e+24,t-12,41,_s,800),X([Y.receipt.extra?`今日双倍 +¥`+Y.receipt.extra:``,Y.receipt.tip?`大鱼小费 +¥`+Y.receipt.tip:``].filter(Boolean).join(`     `)||`今日鲜鱼已售出`,e,t+34,23,gs)),Y.message&&Y.clock<Y.messageEnd){let t=Y.message.length*27+78,n=Math.min(...Y.buttons.filter(e=>e.id.startsWith(`view`)).map(e=>e.x)),r=ws?e:Math.min(e,n-16-t/2),i=Fs(r-t/2,t,60);i!==void 0&&(Es(r-t/2,i,t,60,26,`#0f2b2cf0`,_s,2),X(Y.message,r,i+31,26,_s))}}function Ls(){let e=Ss/2,t=Cs/2,n=Y.tab===`book`?703:535;J.fillStyle=`#061c2088`,J.fillRect(0,0,Ss,Cs),Y.buttons=[],Es(e-397,t-n/2,794,n,42,gs,hs,5),X(Y.tab===`book`?`森林湖 · 鱼种图鉴`:`肥鱼日料店`,e,t-n/2+65,40,hs,850),Os(`close`,e+397-93,t-n/2+31,57,57,`×`,hs,gs,36),Y.tab===`book`?(bo.forEach((r,i)=>{let a=t-n/2+160+i*99;Es(e-355,a-43,710,85,19,`#e8d9b9`),As(i,e-292,a,i===4?96:112),X(r.name,e-226,a-10,27,hs,750,`left`),X((Y.save.found.includes(i)?`已钓获`:`未发现`)+`   ·   篓中 `+Y.save.basket.filter(e=>e===i).length+` 条`,e-226,a+21,19,`#71603d`,500,`left`),X(`¥`+r.price,e+314,a,31,vs,800,`right`)}),X(`已收集 `+Y.save.found.length+` / 5      ·      累计售出 `+Y.save.sold+` 条`,e,t+n/2-45,24,hs)):(X(`可用余额  ¥`+Y.save.money,e,t-136,31,vs,750),xo.forEach(([n,r,i],a)=>{let o=t-26+a*140,s=Y.save[a?`neon`:`rod`];Es(e-357,o-59,714,120,21,`#e9dabc`),X(n,e-324,o-21,32,hs,760,`left`),X(i,e-324,o+23,22,`#685d42`,500,`left`),Os(`buy`+a,e+130,o-32,196,67,s?`已升级`:`升级 ¥`+r,s?`#6c8174`:vs,gs,24)}),X(`点空白处继续垂钓`,e,t+220,22,hs))}function Rs(e,t,n,r,i){J=e,Y=t,Ss=r,Cs=i,ws=Ss<Cs,Ts=n,J.lineJoin=`round`,J.lineCap=`round`,Y.buttons=[],!Y.demo&&!Y.clean&&Y.phase===`walk`&&Wa.forEach(([e,t],n)=>{let[r,i,a]=Y.project(e,.18,t);a&&Y.buttons.push({id:`dock`+n,x:r-54,y:i-54,w:108,h:108})}),!Y.demo&&!Y.clean&&Ms(),Y.demo&&!Y.clean&&!Y.film&&(Os(`demo`,Ss-214,32,182,57,`退出演示`,ys,gs,23),Os(`sound`,Ss-368,32,140,57,Y.audio.enabled?`声音 开`:`声音 关`,Y.audio.enabled?ys:`#a53d30f0`,gs,22)),Y.tab&&Ls(),Y.clean||Is()}var Z=(e=0,t=0,n=0)=>new B(e,t,n),zs=Z(0,1,0),Bs=(e,t)=>new z().setFromUnitVectors(zs,t.clone().sub(e).normalize()),Vs=Math.PI*2,Hs=class{constructor(e=2048){this.count=0,this.indices=[],this.alloc(e)}alloc(e){let t=new ArrayBuffer(e*40);this.data&&new Uint8Array(t).set(new Uint8Array(this.data)),this.data=t,this.f=new Float32Array(t),this.u=new Uint16Array(t),this.b=new Int8Array(t)}point(e,t,n,r,i,a,o,s=0,c=1,l=0){let u=this.count++;u*40>=this.data.byteLength&&this.alloc(u*2);let d=this.f,f=this.b,p=this.u,m=u*10;return d[m]=e,d[m+1]=t,d[m+2]=n,d[m+6]=s,d[m+7]=l,f[u*40+12]=Math.round(r*127),f[u*40+13]=Math.round(i*127),f[u*40+14]=Math.round(a*127),p[u*20+8]=Math.min(65535,o.r*65535*c),p[u*20+9]=Math.min(65535,o.g*65535*c),p[u*20+10]=Math.min(65535,o.b*65535*c),u}geo(e,t,n,r=0,i){i&&e.applyQuaternion(i);let a=this.count,o=new et(n),s=e.attributes.position,c=e.attributes.normal;for(let e=0;e<s.count;e++)this.point(t.x+s.getX(e),t.y+s.getY(e),t.z+s.getZ(e),c.getX(e),c.getY(e),c.getZ(e),o,r);if(e.index)for(let t of e.index.array)this.indices.push(a+t);else for(let e=0;e<s.count;e++)this.indices.push(a+e);return this}shape(e,t,n=0,r=null,i=null){r&&e.applyMatrix4(r),e.attributes.normal||e.computeVertexNormals();let a=this.count,o=e.attributes.position,s=e.attributes.normal,c=typeof t==`function`?null:new et(t),l=i&&e.attributes.uv;for(let e=0;e<o.count;e++){let r=o.getX(e),a=o.getY(e),u=o.getZ(e),d=c||t(r,a,u,e),f=n,p=0;if(i){let[t,o]=i(l?l.getX(e):0,l?l.getY(e):0,r,a,u);f=n+Math.min(.999,Math.max(0,t)),p=o}this.point(r,a,u,s.getX(e),s.getY(e),s.getZ(e),d,f,1,p)}if(e.index)for(let t of e.index.array)this.indices.push(a+t);else for(let e=0;e<o.count;e++)this.indices.push(a+e);return this}ball(e,t,n,r,i,a,o,s=0,c=12){return this.geo(new nr(1,c,Math.max(4,c>>1)).scale(r,i,a),Z(e,t,n),o,s)}box(e,t,n,r,i,a,o,s=0,c=0){return this.geo(new Ft(r,i,a).rotateZ(c),Z(e,t,n),o,s)}bar(e,t,n,r,i,a=0,o=10){return this.geo(new U(r,n,e.distanceTo(t),o),e.clone().lerp(t,.5),i,a,Bs(e,t))}ring(e,t,n,r,i,a=0){return this.geo(new rr(t,n,6,24),e,i,a,new z().setFromUnitVectors(Z(0,0,1),r.clone().normalize()))}finish(){return{vertices:this.data.slice(0,this.count*40),indices:Uint32Array.from(this.indices)}}},Us=40;function Ws(e){let t=e.reduce((e,{mesh:t})=>e+t.vertices.byteLength,0),n=new ArrayBuffer(t),r=new Uint8Array(n),i=[],a=new B,o=0;for(let{mesh:t,matrix:s}of e){r.set(new Uint8Array(t.vertices),o);let e=t.vertices.byteLength/Us;if(s){let[t,r]=[new Float32Array(n,o),new Int8Array(n,o)];for(let n=0;n<e;n++){a.set(t[n*10],t[n*10+1],t[n*10+2]).applyMatrix4(s).toArray(t,n*10);let e=n*Us+12;a.set(r[e],r[e+1],r[e+2]).transformDirection(s),r[e]=a.x*127,r[e+1]=a.y*127,r[e+2]=a.z*127}}for(let e of t.indices)i.push(e+o/Us);o+=t.vertices.byteLength}let s=Gs({vertices:n,indices:Uint32Array.from(i)});o=32;for(let{mesh:t,joint:n=0}of e)for(let e=o+t.vertices.byteLength;o<e;o+=Us)r[o]=n;return s}function Gs(e){let t=new Uint8Array(e.vertices);for(let e=0;e<t.length;e+=Us)t[e+32]=0,t[e+36]=255;return e}function Ks(e,t,n){let r=new Uint8Array(e.vertices),i=new Float32Array(e.vertices);for(let e=0;e<r.length;e+=Us){let a=i[e/4+n],o=0;for(;o<t.length-2&&t[o+1]<a;)o++;let s=Math.min(1,Math.max(0,(a-t[o])/(t[o+1]-t[o])));r[e+32]=o,r[e+33]=o+1,r[e+37]=Math.round(s*255),r[e+36]=255-r[e+37]}return e}function qs(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function Js(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a);return(qs(n,r)*(1-o)+qs(n+1,r)*o)*(1-s)+(qs(n,r+1)*(1-o)+qs(n+1,r+1)*o)*s}var Ys=(e,t,n,r)=>(i,a,o)=>new et(((i*n+o)*26%1+1)%1<r?t:e),Xs={salmon:Ys(0xff6a2e,0xffd9bf,1.4,.22),tuna:(e,t,n)=>new et(0xb0162a).multiplyScalar(.86+.28*Js(e*60,n*60)),hamachi:Ys(0xf2b79d,0xfff0e6,-1.2,.16),ebi:Ys(0xff8a5c,0xfff1e4,2.6,.42),tamago:()=>new et(0xf7c838)};function Zs(e,t,n=new V){let r=(t,r,i,a,o,s=0)=>e.shape(t.translate(i,a,o),r,s,n),i=new nr(1,20,12),a=i.attributes.position;for(let e=0;e<a.count;e++){let t=1+.07*(Js(a.getX(e)*9+4,a.getZ(e)*9+a.getY(e)*7)-.5);a.setXYZ(e,a.getX(e)*t,a.getY(e)*t,a.getZ(e)*t)}r(i.scale(.074,.037,.041),0xf8f5ea,0,.034,0);let o=new nr(1,26,12,0,Vs,0,Math.PI*.62),s=o.attributes.position;for(let e=0;e<s.count;e++){let t=s.getX(e);s.setXYZ(e,t*.093,s.getY(e)*.024-.012*t*t,s.getZ(e)*.05*(1-.12*t))}o.computeVertexNormals(),r(o,Xs[t],0,.058,0),(t===`tamago`||t===`ebi`)&&r(new Ft(.022,.082,.094),1451034,0,.04,0)}var Q=e=>new et(e),Qs=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),$s=(e,t,n)=>{let r=Qs((n-e)/(t-e));return r*r*(3-2*r)},ec=(e,t,n)=>e.clone().lerp(t,Qs(n));function tc(e,t){let n=0;for(;n<e.length-2&&e[n+1][0]<t;)n++;let r=e[Math.max(0,n-1)],i=e[n],a=e[n+1],o=e[Math.min(e.length-1,n+2)],s=Qs((t-i[0])/(a[0]-i[0]||1));return[1,2,3].map(e=>{let t=r[e],n=i[e],c=a[e],l=o[e];return .5*(2*n+(-t+c)*s+(2*t-5*n+4*c-l)*s*s+(-t+3*n-3*c+l)*s*s*s)})}function nc(e,t,n,r,i=64,a=40){let o=[],s=[],c=[];for(let e=0;e<=i;e++){let r=e/i,[c,l,u]=tc(t,r),d=Math.max(.004,c),f=Math.max(.003,l),p=-1+2*r;for(let e=0;e<a;e++){let t=e/a*Vs,i=Math.sin(t),c=Math.cos(t),l=u+d*Math.sign(i)*Math.abs(i)**.92,m=f*Math.sign(c)*Math.abs(c)**.85;o.push(p,l,m),s.push(n(p,l,m,i,r))}}for(let e=0;e<i;e++)for(let t=0;t<a;t++){let n=e*a+t,r=e*a+(t+1)%a,i=(e+1)*a+t,o=(e+1)*a+(t+1)%a;c.push(n,i,r,r,i,o)}let l=o.length/3;o.push(-1,tc(t,0)[2],0),s.push(s[0]);for(let e=0;e<a;e++)c.push(l,e,(e+1)%a);let u=new Pt;u.setAttribute(`position`,new St(o,3)),u.setIndex(c),u.computeVertexNormals(),e.shape(u,(e,t,n,r)=>s[r],r)}function rc(e,t,n,r,i,a=.016,o=!0){let s=new hn;if(s.moveTo(...t[0]),o&&t.length>3){for(let e=1;e<t.length-1;e++){let[n,r]=t[e],[i,a]=t[e+1];s.quadraticCurveTo(n,r,(n+i)/2,(r+a)/2)}s.lineTo(...t.at(-1))}else t.slice(1).forEach(e=>s.lineTo(...e));let c=new Qn(s,{depth:a,bevelEnabled:!1,curveSegments:6});c.translate(0,0,-a/2);let l=c.attributes.position.clone();c.applyMatrix4(n),e.shape(c,(e,t,n,i)=>r(l.getX(i),l.getY(i)),47)}var ic=(e,t,n)=>{let r=t.clone().cross(n).normalize();return new V().makeBasis(t,n,r).setPosition(e)};function ac(e,t,n,r,i=.72){return(a,o)=>{let s=Math.atan2(o-n[1],a-n[0]),c=Math.hypot(a-n[0],o-n[1]),l=.84+.16*Math.cos(s*r);return ec(e,t,$s(.1,.5,c)).multiplyScalar(l*(1-i*.1))}}function oc(e,t,n,r,i,a,o=0xd8b04a){let s=Z(.18,.06,a).normalize();e.ball(t,n,r,i,i,i*.8,0xf4f0e6,39,16);let c=Z(t,n,r).addScaledVector(s,i*.62);e.geo(new rr(i*.55,i*.17,8,20),c,o,12,new z().setFromUnitVectors(Z(0,0,1),s)),e.ball(c.x,c.y,c.z,i*.52,i*.52,i*.36,724240,39,14);let l=c.clone().addScaledVector(s,i*.24).add(Z(i*.18,i*.22,0));e.ball(l.x,l.y,l.z,i*.14,i*.14,i*.1,0xffffff,10,8)}function sc(e,t,n,r,i=.35,a){let[o,s,c]=tc(t,n),l=-1+2*n;for(let t of[-1,1])oc(e,l,c+o*i,t*s*.86,r,t,a)}function cc(e,t,n=2824728,r=.03){let[,,i]=tc(t,.985);e.ball(.985,i-.012,0,.022,r,.045,n,0,10),e.geo(new rr(.04,.012,6,14,Math.PI),Z(.975,i-.01,0),0xd9b6a8,0,new z().setFromAxisAngle(Z(0,1,0),Math.PI/2))}function lc(e,t,n,r){let[i,a,o]=tc(t,n),s=-1+2*n;for(let t of[-1,1]){let n=[];for(let e=0;e<=14;e++){let r=-1.15+2.3*e/14;n.push(Z(s-.05*Math.cos(r*1.3),o+i*.82*Math.sin(r),t*a*Math.cos(r*.92)*1.01))}for(let t=0;t<n.length-1;t++)e.bar(n[t],n[t+1],.011,.011,r,0,5)}}var uc=(e,t)=>{let[n,,r]=tc(e,(t+1)/2);return r+n},dc=(e,t)=>{let[n,,r]=tc(e,(t+1)/2);return r-n},fc=(e,t)=>tc(e,(t+1)/2)[1],pc=e=>ic(e,Z(1,0,0),Z(0,1,0));function mc(e,t,n,r,i,a,o,s=.55,c=.35){for(let l of[-1,1]){let u=fc(t,n)*.9,[d,,f]=tc(t,(n+1)/2);rc(e,i,ic(Z(n,f+d*r,l*u),Z(-1,-c*.4,l*.18).normalize(),Z(0,-c,l*s).normalize()),a,o,.012)}}function hc(e,t,n,r,i,a,o,s,c=.25){let l=[[n,uc(t,n)-.04]];for(let e=0;e<=10;e++){let o=e/10,s=n+(r-n)*o,u=o<a?.5*o/a:.5+.5*(o-a)/(1-a),d=i*Math.max(0,Math.sin(Math.PI*u))**.8;l.push([s-c*d,uc(t,s)+d])}l.push([r,uc(t,r)-.04]),rc(e,l.reverse(),pc(Z(0,0,0)),o,s,.016)}var gc=[{name:`湖畔小鲫鱼`,size:.2,mouthT:.99},{name:`肥美三文鱼`,size:.34,mouthT:.99},{name:`黄金大锦鲤`,size:.31,mouthT:.99},{name:`深湖蓝鳍金枪鱼`,size:.6,mouthT:.99},{name:`落水小龙虾 Clawd`,size:1,mouthT:0,front:!0}];function _c(){let e=new Hs(6e4),t=[[0,.085,.045,0],[.12,.14,.07,0],[.3,.31,.15,.02],[.5,.43,.2,.04],[.66,.45,.21,.04],[.8,.36,.18,.02],[.9,.24,.13,0],[.965,.12,.075,-.02],[1,.01,.01,-.03]],n=Q(4546623),r=Q(0xbcc9c3),i=Q(0xf5f1e3),a=Q(0xd8c27c);nc(e,t,(e,t,o,s,c)=>{let l=s>0?ec(r,n,$s(.25,.85,s)):ec(r,ec(a,i,$s(.7,.95,-s)),$s(.05,.55,-s));return Math.abs(s-.05)<.035&&c>.12&&c<.78&&(l=l.clone().multiplyScalar(.82)),c>.8&&(l=l.clone().multiplyScalar(.93+.07*s)),l},30);let o=Q(0x9d8f80),s=Q(0xd9c9b6);return hc(e,t,-.46,.3,.3,.3,ac(o,s,[-.1,.2],38),30),rc(e,[[-.98,.07],[-1.2,.2],[-1.5,.44],[-1.44,.26],[-1.3,.06],[-1.36,0],[-1.3,-.06],[-1.44,-.26],[-1.5,-.44],[-1.2,-.2],[-.98,-.07]],pc(Z()),ac(o,s,[-1,0],44),30),mc(e,t,.42,-.45,[[0,0],[.25,.05],[.32,.13],[.18,.17],[0,.08]],ac(Q(0xc4a38a),s,[0,0],30),30),mc(e,t,-.05,-.85,[[0,0],[.22,.04],[.26,.12],[.12,.14],[0,.06]],ac(Q(0xc4a38a),s,[0,0],30),30,.3,.8),rc(e,[[-.62,dc(t,-.62)+.04],[-.5,dc(t,-.5)-.18],[-.34,dc(t,-.34)-.16],[-.3,dc(t,-.3)+.04]],pc(Z()),ac(o,s,[-.45,-.2],24),30),sc(e,t,.86,.075,.32),cc(e,t),lc(e,t,.79,9345679),e.finish()}function vc(){let e=new Hs(6e4),t=[[0,.07,.045,0],[.15,.12,.07,0],[.35,.22,.13,.01],[.55,.27,.15,.02],[.72,.265,.15,.02],[.86,.2,.12,0],[.95,.12,.08,-.01],[1,.01,.01,-.02]],n=Q(6258575),r=Q(0xc8d4d8),i=Q(0xec5a32),a=Q(0xfae3d2),o=Q(7308408);nc(e,t,(e,t,s,c,l)=>{let u=c>.25?ec(r,n,$s(.25,.9,c)):c>-.35?ec(i,r,$s(-.05,.3,c)):ec(i,a,$s(-.4,-.85,c));return l>.8&&(u=ec(u,o,$s(.8,.86,l)*$s(-.2,.4,c))),c>.15&&l>.08&&l<.85&&Js(e*11,t*14+s*3)>.74&&(u=Q(1777699)),u},31);let s=Q(8227468),c=Q(0xe0a07c);hc(e,t,-.2,.24,.27,.35,ac(s,c,[0,.2],30),31,.4),rc(e,[[-.62,uc(t,-.62)-.03],[-.56,uc(t,-.56)+.07],[-.47,uc(t,-.47)-.03]],pc(Z()),()=>Q(7045e3),31,.03,!1),rc(e,[[-.98,.065],[-1.22,.2],[-1.46,.38],[-1.42,.2],[-1.32,.04],[-1.34,0],[-1.32,-.04],[-1.42,-.2],[-1.46,-.38],[-1.22,-.2],[-.98,-.065]],pc(Z()),ac(Q(7044228),Q(0xc06a4a),[-1,0],40),31),mc(e,t,.5,-.55,[[0,0],[.26,.04],[.3,.12],[.14,.14],[0,.07]],ac(c,Q(0xf0b896),[0,0],24),31),mc(e,t,-.15,-.85,[[0,0],[.2,.03],[.24,.1],[.1,.12],[0,.05]],ac(c,Q(0xf0b896),[0,0],24),31,.3,.8),rc(e,[[-.6,dc(t,-.6)+.04],[-.5,dc(t,-.5)-.15],[-.36,dc(t,-.36)-.12],[-.32,dc(t,-.32)+.04]],pc(Z()),ac(c,Q(0xf0c0a0),[-.45,-.2],24),31),sc(e,t,.875,.06,.3,0xc9a04a);let[,,l]=tc(t,.99);return e.geo(new It(.035,.09,10),Z(1,l-.05,0),0xb9a69a,0,new z().setFromAxisAngle(Z(0,0,1),-2.2)),cc(e,t,2758678,.025),lc(e,t,.8,5003861),e.finish()}function yc(){let e=new Hs(9e4),t=[[0,.08,.06,0],[.15,.13,.09,0],[.35,.26,.18,.02],[.55,.32,.21,.03],[.72,.31,.2,.02],[.86,.24,.17,0],[.95,.14,.11,-.02],[1,.01,.01,-.03]],n=Q(0xfbf6ee),r=Q(0xe23a1c),i=Q(0xf4c44a),a=Q(0xff7a2a);nc(e,t,(e,t,o,s,c)=>{let l=Js(e*3.2+1.7,t*4+Math.abs(o)*1.5)+.35*s,u=n;return l>.62&&c>.1?u=r:l>.55&&c>.1&&(u=ec(n,a,.6)),c>.86&&s>-.1&&(u=l>.45?r:n),s>.55&&c>.25&&c<.8&&Js(e*9,o*9+t*6)>.6&&(u=i),s<-.55&&(u=ec(u,n,.6)),u},32);let o=Q(0xfff2e4),s=Q(0xffa060),c=(e,t)=>(Js(e*6,t*2)>.58?s:o).clone().multiplyScalar(.9+.1*Math.cos(Math.atan2(t,e+1)*40));hc(e,t,-.5,.32,.26,.3,c,32,.3);let l=[[-.98,.08],[-1.15,.22],[-1.35,.42],[-1.6,.56],[-1.85,.6],[-2.02,.5],[-2.06,.36],[-1.98,.26],[-2,.14],[-1.9,.06]];rc(e,[...l,[-1.8,0],...l.map(([e,t])=>[e,-t]).reverse()],pc(Z()),c,32,.014),mc(e,t,.45,-.5,[[0,0],[.3,.05],[.5,.18],[.38,.3],[.1,.16],[0,.07]],c,32,.7,.4),mc(e,t,-.1,-.85,[[0,0],[.24,.04],[.32,.15],[.14,.18],[0,.07]],c,32,.35,.8),rc(e,[[-.62,dc(t,-.62)+.04],[-.52,dc(t,-.52)-.2],[-.36,dc(t,-.36)-.18],[-.32,dc(t,-.32)+.04]],pc(Z()),c,32),sc(e,t,.87,.065,.26,2894892),cc(e,t,5909026,.035);let[,,u]=tc(t,.97);for(let t of[-1,1]){let n=Z(.95,u-.045,t*.06),r=Z(1.02,u-.12,t*.12),i=Z(1,u-.2,t*.15);e.bar(n,r,.012,.009,0xf3d2b6,0,6),e.bar(r,i,.009,.004,0xf3d2b6,0,6)}return e.finish()}function bc(){let e=new Hs(9e4),t=[[0,.045,.035,0],[.1,.08,.06,0],[.3,.24,.2,0],[.5,.34,.27,0],[.68,.34,.27,0],[.84,.26,.22,0],[.94,.15,.13,-.01],[1,.01,.01,-.02]],n=Q(861008),r=Q(2844592),i=Q(0xdfe6ee),a=Q(0x9aa9b7);nc(e,t,(e,t,o,s,c)=>{let l=s>.35?ec(r,n,$s(.35,.75,s)):s>-.15?ec(a,r,$s(-.15,.35,s)):ec(a,i,$s(-.15,-.6,s));return s<.1&&s>-.55&&c>.18&&c<.72&&Math.abs((e*9%1+1)%1-.5)<.1&&Js(e*30,t*30)>.4&&(l=l.clone().multiplyScalar(1.12)),l},33);let o=Q(1451594),s=Q(0xf2c21e);hc(e,t,.06,.42,.12,.3,ac(o,Q(2899558),[.2,.3],20),33,.2);for(let n of[1,-1]){let r=n>0?uc:dc,i=-.32,a=-.08;rc(e,[[i,r(t,i)-n*.04],[-.34,r(t,i)+n*.18],[-.44,r(t,i)+n*.38],[-.27,r(t,i)+n*.2],[a,r(t,a)+n*.02],[a,r(t,a)-n*.04]],pc(Z()),()=>Q(n>0?2766160:9407082),33,.018);for(let i=0;i<8;i++){let a=-.42-.07*i;if(a<-.95)break;let o=r(t,a);rc(e,[[a+.03,o-n*.02],[a-.015,o+n*.075],[a-.04,o-n*.01]],pc(Z()),()=>s,33,.012,!1)}}rc(e,[[-.98,.04],[-1.12,.14],[-1.3,.42],[-1.46,.66],[-1.38,.4],[-1.24,.06],[-1.24,-.06],[-1.38,-.4],[-1.46,-.66],[-1.3,-.42],[-1.12,-.14],[-.98,-.04]],pc(Z()),ac(n,Q(2966640),[-1.1,0],30),33,.02);for(let t of[-1,1])e.geo(new Ft(.24,.03,.04),Z(-.93,0,t*.04),1846344,0);return mc(e,t,.46,-.3,[[0,0],[.25,.02],[.52,.06],[.3,.1],[0,.06]],()=>Q(1911887),33,.5,.25),mc(e,t,.18,-.88,[[0,0],[.12,.02],[.16,.06],[.06,.08]],()=>Q(0x9aa4b0),33,.3,.8),sc(e,t,.87,.075,.25,6978440),cc(e,t,1909040,.022),lc(e,t,.78,3951722),e.finish()}function xc(){let e=new Hs(8e4),t=Q(0xe84a27),n=Q(0xb32b12),r=Q(0xffa266),i=(e,t)=>(n,i,a)=>ec(r,i>0?t:e,$s(-.07,.04,i)),a=(r,a,o,s,c,l,u=i(t,n),d=34)=>e.shape(new nr(1,22,14).scale(s,c,l),u,d,new V().makeTranslation(r,a,o));a(.07,.02,0,.17,.115,.12),e.shape(new It(.035,.12,10).rotateZ(-Math.PI/2),i(t,n),34,new V().makeTranslation(.25,.05,0)),e.geo(new rr(.105,.012,6,20,Math.PI),Z(0,.03,0),0xc6371b,34,new z().setFromAxisAngle(Z(0,1,0),Math.PI/2));for(let t=0;t<6;t++){let n=-.1-.06*t,r=.01-.012*t*t*.3,i=.095-.009*t;a(n,r,0,.05,i*.85,i),e.geo(new rr(i*.92,.007,5,16,Math.PI),Z(n-.03,r,0),0xa52510,0,new z().setFromAxisAngle(Z(0,1,0),Math.PI/2))}for(let n of[-1,1])e.bar(Z(.15,.08,n*.05),Z(.19,.26,n*.09),.022,.016,t,34,8),oc(e,.2,.3,n*.095,.06,n,2759188);for(let t of[-1,1]){let r=Z(.24,.07,t*.04);for(let i=0;i<7;i++){let a=r.clone().add(Z(.05-.025*i,.04-.012*i,t*.03));e.bar(r,a,.007,.006,n,0,5),r=a}let i=Z(.24,.04,t*.03);for(let r=0;r<4;r++){let r=i.clone().add(Z(.05,.012,t*.02));e.bar(i,r,.005,.004,n,0,5),i=r}}for(let r=0;r<4;r++)for(let i of[-1,1]){let a=Z(.12-.06*r,-.05,i*.09),o=a.clone().add(Z(.02,-.04,i*.08)),s=o.clone().add(Z(.03,-.08,i*.02));e.bar(a,o,.012,.01,t,34,6),e.bar(o,s,.01,.005,n,34,6)}for(let r of[-1,1]){let o=Z(.16,-.01,r*.1),s=Z(.24,0,r*.2),c=Z(.33,.05,r*.2);e.bar(o,s,.03,.025,t,34,10),e.bar(s,c,.028,.024,t,34,10),a(.4,.08,r*.19,.095,.06,.05),e.shape(new It(.033,.15,10).rotateZ(-Math.PI/2-.25),i(t,n),34,new V().makeTranslation(.54,.13,r*.17)),e.shape(new It(.026,.12,10).rotateZ(-Math.PI/2+.3),i(t,n),34,new V().makeTranslation(.52,.04,r*.17));for(let t=0;t<5;t++)e.ball(.36+.03*t,.11,r*(.215+.006*t),.008,.008,.008,0xfff0d0,0,5)}return e.finish()}var Sc=Z(-.43,-.082,0);function Cc(){let e=new Hs(8e3),t=(e,t)=>ec(Q(0xffa266),Q(t>0?0xb32b12:0xe84a27),$s(-.012,.01,t));for(let n=-2;n<=2;n++)e.shape(new nr(1,14,8).scale(.066-.006*Math.abs(n),.011,.03).translate(-.066,0,0),t,34,new V().makeRotationY(n*.4).setPosition(Sc.x,Sc.y-.003*Math.abs(n),0));return e.finish()}var wc=[-1.55,-1.2,-.85,-.5,-.15,.2,.55,1],Tc=new V().makeTranslation(.6,.02,0);function Ec(e){return[...[_c(),vc(),yc(),bc()].map(e=>Ks(e,wc,0)),Ws([{mesh:xc()},{mesh:e,matrix:Tc},{mesh:Cc(),joint:1}])]}var Dc=e=>e===4?Z(.56,.02,0):Z(1,0,0),$=(e,t,n)=>new V().makeTranslation(e,t,n),Oc=(e,t,n)=>e+(t-e)*n,kc=(e,t,n=24)=>new rr(e,t,6,n).rotateX(Math.PI/2);function Ac(e){let t=e===`carbon`,n=t?2.85:2.6,r=.27,i=e=>Oc(t?.0145:.0175,t?.0034:.0048,Math.max(0,(e-r)/(n-r))**.85),a=new Hs(3e4);if(t)a.shape(new U(.025,.027,.03,20),1579291,41,$(0,-.305,0)),a.shape(new U(.023,.025,.26,22),0xc9965e,40,$(0,-.16,0)),a.shape(new U(.021,.021,.014,20),0xd9a640,12,$(0,-.025,0)),a.shape(new U(.0175,.0175,.15,18),1316377,41,$(0,.05,0)),a.shape(new U(.021,.021,.032,20),0xd9a640,12,$(0,.115,0)),a.shape(new U(.018,.021,.13,20),0xc9965e,40,$(0,.195,0)),a.shape(new U(.0165,.0175,.012,18),0xd9a640,12,$(0,.265,0)),a.box(0,.04,-.021,.012,.07,.008,2106150,41),a.bar(Z(0,.04,-.022),Z(0,.03,-.085),.0075,.0065,2106150,41,8),a.ball(0,.02,-.108,.03,.04,.034,1382428,41,18),a.shape(new U(.031,.031,.012,24).rotateZ(Math.PI/2),0xd9a640,12,$(.031,.02,-.108)),a.shape(new U(.034,.034,.05,26),0xd9a640,12,$(0,.085,-.11)),a.shape(new U(.0305,.0305,.036,26),0xf1eee2,0,$(0,.085,-.11)),a.shape(new rr(.043,.0035,6,24,Math.PI).rotateY(Math.PI/2),0xe8c25a,12,$(0,.085,-.11)),a.bar(Z(.035,.02,-.108),Z(.075,0,-.085),.004,.004,2106150,41,6),a.ball(.08,-.004,-.082,.012,.018,.012,0xe9e1cf,0,10);else{a.shape(new U(.027,.028,.03,20),0xb8862f,12,$(0,-.305,0)),a.shape(new U(.026,.027,.27,22),(e,t)=>new et(Math.floor((t+1)/.011)%2?8004632:2758418),0,$(0,-.155,0)),a.shape(new U(.024,.024,.014,20),0xb8862f,12,$(0,-.015,0)),a.shape(new U(.02,.022,.29,20),(e,t)=>new et(Math.abs(t-.12)<.012?9071154:0xc9a45c),42,$(0,.13,0)),a.shape(kc(.0225,.004),0x9a7a3a,42,$(0,.12,0)),a.bar(Z(0,.06,-.02),Z(0,.06,-.066),.006,.006,0xb8862f,12,8);for(let e of[-.027,.027])a.shape(new U(.066,.066,.01,30).rotateZ(Math.PI/2),5911068,4,$(e,.06,-.112));a.shape(new U(.046,.046,.046,26).rotateZ(Math.PI/2),0xefe4c2,0,$(0,.06,-.112)),a.bar(Z(.033,.09,-.14),Z(.05,.09,-.14),.006,.006,0xb8862f,12,8),a.ball(.055,.09,-.14,.011,.016,.011,3809812,4,10)}let o=t?[.78,1.18,1.55,1.88,2.18,2.45,2.68]:[.8,1.24,1.64,1.98,2.28,2.48],s=t?[n*.36,n*.62,n*.82]:[n*.3,n*.55,n*.78],c=[];for(let e=.42;e<n;e+=.27)c.push(e);let l=[];for(let e=0;e<16;e++){let a=r+(n-r)*e/16,u=r+(n-r)*(e+1)/16,d=u-a,f=new Hs(4e3),p=t?(e,t)=>new et(1053463).lerp(new et(1911356),.35+.25*Math.sin((t+a)*60)):(e,t,n)=>{let r=t+a;return new et(c.some(e=>Math.abs(r-e)<.012)?9267759:0xd3ad66).multiplyScalar(.9+.12*Js(e*300+3,r*14))};if(f.shape(new U(i(u),i(a),d,12,2).translate(0,d/2,0),p,t?41:42),!t)for(let e of c)e>=a&&e<u&&f.shape(kc(i(e)*1.02,i(e)*.28,16),0x9a7434,42,$(0,e-a,0));for(let e of s)if(e>=a&&e<u){let n=i(e);f.shape(new U(n*1.32,n*1.32,.024,14),t?0xd9a640:0xb8862f,12,$(0,e-a,0));for(let r of[-.03,.03])f.shape(new U(n*1.15,n*1.15,.02,12),t?9313046:0x9c2a1a,0,$(0,e-a+r,0))}for(let e of o)if(e>=a&&e<u){let r=i(e),o=Oc(.026,.008,(e-.7)/(n-.7)),s=r+o*1.5,c=e-a;f.shape(new U(r*1.18,r*1.18,.034,12),t?0xa81d18:0x9c2a1a,0,$(0,c,0)),f.bar(Z(0,c-.014,-r*.8),Z(0,c,-s),.0026,.0026,t?0xc3c8ce:0xc79a3c,12,5),f.bar(Z(0,c+.014,-r*.8),Z(0,c,-s),.0026,.0026,t?0xc3c8ce:0xc79a3c,12,5),f.shape(kc(o,.0032,18),t?2829875:0xc79a3c,12,$(0,c,-s-o)),t&&f.shape(kc(o*.86,.0022,18),0xd4d8de,12,$(0,c,-s-o))}e===15&&(f.shape(kc(.006,.0022,12),t?0xd4d8de:0xc79a3c,12,$(0,d,-.008)),f.ball(0,d,0,i(n)*1.2,i(n)*1.2,i(n)*1.2,t?0xd9a640:0x9a2a1a,0,8)),l.push({mesh:f.finish(),y0:a,len:d})}let u=Array.from({length:17},(e,t)=>r+(n-r)*t/16);return{kind:e,L:n,start:r,mesh:Ks(Ws([{mesh:a.finish()},...l.map(({mesh:e,y0:t})=>({mesh:e,matrix:$(0,t,0)}))]),u,1),joints:u,run:[...o.map(e=>[e,i(e)+Oc(.026,.008,(e-.7)/(n-.7))*2.5]),[n,.008]]}}var jc=()=>Gs(Mc());function Mc(){let e=new Hs(6e3),t=.075;return e.shape(new nr(t,24,10,0,Vs,0,Math.PI/2),0xe8321f,39),e.shape(new nr(t,24,10,0,Vs,Math.PI/2,Math.PI/2),0xf6f2e8,39),e.shape(kc(t*1.005,.0065,28),1907999,39),e.bar(Z(0,t*.85,0),Z(0,.155,0),.0065,.0055,0xf6f2e8,39,8),e.bar(Z(0,.155,0),Z(0,.245,0),.0055,.0045,0xff3b1f,10,8),e.ball(0,.25,0,.013,.013,.013,0xffc23a,10,10),e.bar(Z(0,-.06375,0),Z(0,-.155,0),.005,.004,2763306,0,6),e.ball(0,-.16,0,.008,.008,.008,0xb8bcc2,12,8),e.finish()}function Nc(e=0xf4efdc){let t=new Hs(192),n=new et(e);for(let e=0;e<32;e++)for(let r=0;r<5;r++){let i=r/5*Vs,a=t.point(Math.cos(i),0,Math.sin(i),Math.cos(i),0,Math.sin(i),n,45);if(e<31){let n=e*5+(r+1)%5;t.indices.push(a,a+5,n,n,a+5,n+5)}}let r=t.finish(),i=new Uint8Array(r.vertices);for(let e=0;e<160;e++)i[e*40+32]=Math.floor(e/5),i[e*40+36]=255;return r}var Pc=()=>Gs(Fc());function Fc(){let e=new Hs(3e3);e.shape(new U(.085,.085,.016,32).rotateX(Math.PI/2),0xffc93a,12),e.shape(new rr(.084,.009,8,32),0xf0a020,12);for(let t of[-.0085,.0085])e.shape(new rr(.05,.0045,6,28),0xffe08a,12,$(0,0,t));e.box(0,0,0,.032,.032,.021,6961676,0);for(let t of[-.0085,.0085])for(let[n,r]of[[0,.07],[0,-.07],[.07,0],[-.07,0]])e.ball(n*.55,r*.55,t,.008,.008,.004,0xffe9a6,12,6);return e.finish()}var Ic=e=>Gs(Lc(e));function Lc(e=0xffd75a){let t=new Hs(400);return t.shape(new tr(1,0).scale(.028,.1,.028),e,10),t.shape(new tr(1,0).scale(.1,.028,.028),e,10),t.shape(new tr(1,0).scale(.028,.028,.08),e,10),t.finish()}var Rc=()=>Gs(zc());function zc(){let e=new Hs(1200);for(let t of[-.036,.036])e.shape(new nr(.05,16,12).scale(1,1,.62),0xff4f7a,46,$(t,.02,0));return e.shape(new It(.073,.1,20).rotateZ(Math.PI).scale(1,1,.62),0xff4f7a,46,$(0,-.045,0)),e.finish()}var Bc=-.95,Vc=Z(0,1,0),Hc=Math.PI*1.25,Uc=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Wc=e=>e*e*(3-2*e),Gc=(e,t,n)=>e+(t-e)*n,Kc=(e,t,n)=>new z().setFromRotationMatrix(new V().makeBasis(e,t,n)),qc=(e,t=Vc)=>{let n=new B().crossVectors(e,t).normalize();return Kc(e,new B().crossVectors(n,e),n)},Jc=Z(-.5,-.15,.86).normalize(),Yc=Z(0,.205,-.045),Xc=Z(-.495,-.065,0),Zc=18,Qc=14,$c=8,el=6;function tl(e,t){let{crowd:n}=e,r=new V().makeRotationY(Hc).setPosition(...Ha(0,0,0)),i=r.clone().invert(),a=([e,t,n])=>Z(e,t,n).applyMatrix4(i),o=e=>e.clone().applyMatrix4(r).toArray(),s=(e,t,n=0)=>e.set(new V().multiplyMatrices(r,t),n),c=(e,{joints:t=1,radius:r=.5,...i}={})=>{let a=new ri(e.count?e:n.mesh(e,i),t);return a.radius=r,a.hidden=!0,n.add(a)},l=[Ac(`bamboo`),Ac(`carbon`)].map(e=>({...e,prop:c(e.mesh,{joints:e.joints.length,radius:3})})),u=n.mesh(Nc()),d=c(u,{joints:32,radius:4}),f=c(u,{joints:32,radius:3}),p=c(jc(),{radius:.4}),m=Ec(t.board).map(e=>n.mesh(e)),h=e=>Object.assign(c(m[e],{joints:e===4?2:wc.length,radius:1}),{kind:e}),g=m.map((e,t)=>h(t)),_=m.flatMap((e,t)=>Array.from({length:t===4?2:4},()=>h(t))),v=[2,1,2,1,2].map(h),y=n.mesh(Pc()),b=n.mesh(Ic(),{casts:!1}),x=n.mesh(Rc(),{casts:!1}),S={coin:Array.from({length:Zc},()=>c(y,{radius:.3})),star:Array.from({length:Qc},()=>c(b,{radius:.3})),heart:Array.from({length:$c},()=>c(x,{radius:.3}))},C=[`salmon`,`tuna`,`ebi`,`hamachi`].map(e=>{let t=new Hs(4e3);return Zs(t,e),c(Gs(t.finish()),{radius:.3})}),w=c(Gs(t.plea),{radius:1.6}),T=(e,t=`Left`,n=.115)=>{let r=e.skeleton.names.indexOf(t+`Arm`)*16,i=e.skeleton.world;return a([0,1,2].map(e=>i[r+12+e]+i[r+4+e]*n))},E=e=>{let t=e.skeleton.names.indexOf(`RightArm`)*16,n=e.skeleton.world;return a([0,1,2].map(r=>n[t+12+r]+(n[t+r]*Yc.x+n[t+4+r]*Yc.y+n[t+8+r]*Yc.z)/e.scale))};function D({prop:e,joints:t,start:n,L:r,run:i},a,c,l,u,d){let p=c.clone().normalize(),m=new B().crossVectors(p,l);m.lengthSq()<1e-4&&(m=Z(1,0,0)),m.normalize();let h=new V().makeScale(1.45,1,1.45),g=[],_=a.clone().addScaledVector(p,n),v=n;t.forEach((t,i)=>{let a=(t-n)/(r-n),o=u*(.12*a+.88*a**2.3),c=p.clone().applyAxisAngle(m,o);_=_.clone().addScaledVector(c,t-v),v=t;let l=new B().crossVectors(m,c),d=new V().makeBasis(m,c,l).setPosition(_);s(e,d.clone().multiply(h).multiply(new V().makeTranslation(0,-t,0)),i),g.push({at:t,p:_,y:c,z:l})}),e.middle=o(g[8].p);let y=(e,t)=>{let n=0;for(;n<g.length-2&&g[n+1].at<e;)n++;let[r,i]=[g[n],g[n+1]],a=Uc((e-r.at)/(i.at-r.at),-8,1);return r.p.clone().lerp(i.p,a).addScaledVector(r.z,-t*1.45)},b=[y(.09,.09),...i.map(([e,t])=>y(e,t))];return O(f,e=>{let t=e*(b.length-1),n=Math.min(b.length-2,Math.floor(t));return b[n].clone().lerp(b[n+1],t-n)},d),b.at(-1)}function O(e,t,n){let r=Array.from({length:32},(e,n)=>t(n/31)),i=r.map((t,i)=>{let a=r[Math.min(31,i+1)].clone().sub(r[Math.max(0,i-1)]),o=n(t),c=new z().setFromUnitVectors(Vc,a.lengthSq()>1e-10?a.normalize():Vc);return s(e,new V().compose(t,c,Z(o,1,o)),i),t});e.middle=o(i[16]),e.radius=i[0].distanceTo(i[31])/2+.3,e.hidden=!1}function k(e,t,n,r,{beat:i=0,swing:a=.3,curl:c=0,held:l=0}){e.hidden=!1,e.radius=r*1.7;let u=new V().compose(t,n,Z(r,r,r));if(e.middle=o(t),e.kind===4){let t=new V().compose(Sc,new z().setFromAxisAngle(Z(0,0,1),a*.7*Math.sin(i)*(1-l)),Z(Gc(1,.6,l),1,Gc(1,.4,l)));return s(e,u),s(e,u.clone().multiply(t).multiply(new V().makeTranslation(-Sc.x,-Sc.y,0)),1)}let[d,f,p]=[wc.at(-1),0,wc.at(-1)];for(let t=wc.length-1;t>=0;t--){let n=Uc((1-wc[t])/2.5),r=a*(.12+.88*n**1.6)*Math.sin(i-n*3.4)+c*n;d-=(p-wc[t])*Math.cos(r),f+=(p-wc[t])*Math.sin(r),p=wc[t];let o=new V().makeRotationY(r).setPosition(d,0,f).multiply(new V().makeTranslation(-wc[t],0,0));s(e,new V().multiplyMatrices(u,o),t)}e.middle=o(t)}let A={tip:Z(),float:Z(),caught:null,plea:w,catches:g,swim:k,put:s,local:a,world:o,fishes:m};return A.update=(e,t,n,r)=>{let o=e.clock,[c]=t,u=e.heading-Hc,f=Z(Math.sin(u),0,Math.cos(u)),m=Z(Math.cos(u),0,-Math.sin(u)),h=a(c.position),y=T(c),b=+!!e.save.rod,x=l[b];l[0].prop.hidden=b!==0,l[1].prop.hidden=b!==1;let j=a(n.eye),M=e=>Math.max(.0032,.62*e.distanceTo(j)/n.focal),N=e.target?Z(e.target[0],Bc,e.target[1]):h.clone().addScaledVector(f,3.2).setY(Bc),P=Z(N.x-h.x,0,N.z-h.z).normalize(),F=Z(),I=.012*Math.sin(o*2.3)+.006*Math.sin(o*3.7+1),L=(e,t=.08)=>P.clone().multiplyScalar(Math.cos(e)).addScaledVector(Vc,Math.sin(e)).addScaledVector(m,t).normalize(),ee=Z(0,-1,0),te,ne,re=0,ie=null,{phase:R}=e;for(let e of g)e.hidden=!0;for(let e of C)e.hidden=!0;if(R===`cast`){let t=Uc(e.age/e.castTime),n=t<.4?Gc(.95,2.1,Wc(t/.4)):t<.62?Gc(2.1,.5,Wc((t-.4)/.22)):.5,r=t<.4?-.25*Math.sin(Math.PI*t/.4):t<.62?-1*Math.sin(Math.PI*(t-.4)/.22):.5*Math.sin((t-.62)*26)*(1-t);if(te=D(x,y,L(n,.12),P.clone().addScaledVector(ee,.6),r,M),t<.52)ne=te.clone().add(Z(0,-.42,0)).addScaledVector(P,-.25*Math.sin(Math.PI*t/.52));else{let e=(t-.52)/.48;ne=te.clone().lerp(N,Wc(e)*.4+e*.6).addScaledVector(Vc,1.5*Math.sin(Math.PI*e)),re=.12*Math.sin(Math.PI*e)}F.copy(ne)}else if(R===`wait`||R===`bite`){let t=R===`bite`,n=t?Math.abs(Math.sin(e.age*9)):0;F.copy(N).setY(Bc+I-(t?.05+.13*n:0)),te=D(x,y,L(.62),F.clone().sub(y).normalize().addScaledVector(ee,.4),t?.5+.45*n:.16+.03*Math.sin(o*1.7),M),ne=F.clone().add(Z(0,.16,0)),re=t?.08:.42}else if(R===`reel`){let t=Uc(e.progress),n=Uc(e.tension),i=h.clone().addScaledVector(P,1.7).setY(Bc),a=Z(Math.sin(o*3.1)*.4,0,Math.cos(o*2.3)*.25).multiplyScalar(1-.6*t);F.copy(N).lerp(i,t*.6).add(a).setY(-1+I+.04*Math.sin(o*9));let s=.07*Math.sin(o*17)+.05*Math.sin(o*31);te=D(x,y,L(1+.2*t),F.clone().sub(y).normalize(),.75+n*1+s,M),ne=F.clone().add(Z(0,.12,0)),re=.01;let c=P.clone().applyAxisAngle(Vc,Math.sin(o*3.1)*.9),{size:l}=gc[e.current],u=F.clone().addScaledVector(c,.2+l*(e.current===4?.5:.95)).setY(Bc-(e.current===4?.02:.03+l*.12)-.05*Math.sin(o*6)),d=qc(c.clone().negate());k(g[e.current],u,d,l,{beat:o*17,swing:.5}),A.fought={place:u.clone(),turn:d,kind:e.current},ie={place:u,kind:e.current},o>(A.next??0)&&(r(F.clone().addScaledVector(c,.6),.35+.3*n),A.next=o+.22)}else if(R===`catch`){let{size:t}=gc[e.current],n=Uc(e.age/e.leapTime),r=e.current===4&&new z().setFromAxisAngle(Vc,u-Math.PI/2-.3+.06*Math.sin(e.age*5.3)).multiply(new z().setFromAxisAngle(Z(0,0,1),.2+.05*Math.sin(e.age*7.1))).multiply(new z().setFromAxisAngle(Z(1,0,0),.09*Math.sin(e.age*11))),a=e.current===4?E(c).sub(Xc.clone().multiplyScalar(t).applyQuaternion(r)):h.clone().addScaledVector(f,.62+.18*t).add(Z(0,.62+.16*t,0)),s=N.clone().lerp(h.clone().addScaledVector(P,1.7).setY(Bc),.6).lerp(a,Wc(n)*.35+n*.65).addScaledVector(Vc,2.5*Math.sin(Math.PI*n)*(1-.2*n));if(n<1){let i=P.clone().negate().multiplyScalar(.9).addScaledVector(Vc,2.3*Math.cos(Math.PI*n)).normalize(),a=e.current===4?qc(P.clone().negate().applyAxisAngle(Vc,.9*(1-n))).slerp(r,Wc(Uc((n-.45)/.55))):qc(i),o=A.fought?.kind===e.current?1-Wc(Uc(e.age/.16)):0;o&&(s.lerp(A.fought.place,o),a.slerp(A.fought.turn,o)),k(g[e.current],s,a,t,{beat:e.age*30,swing:.62,curl:.35*Math.sin(e.age*14),held:Wc(Uc((n-.6)/.4))})}else{e.current!==4&&(s.y+=.16*Math.max(0,Math.sin((e.age-e.leapTime)*7)));let n=e.current===4?r:qc(m.clone().negate().applyAxisAngle(Vc,.12*Math.sin(e.age*9)));k(g[e.current],s,n,t,{beat:e.age*15,swing:.2,curl:.1,held:1})}ie={place:s,kind:e.current};let l=new V().fromArray(g[e.current].matrices,e.current===4?0:(wc.length-1)*16),d=Dc(e.current).applyMatrix4(l).applyMatrix4(i),p=Gc(1.35,1.75,Wc(n));te=D(x,n<1?y:y.clone().addScaledVector(m,.05),L(p,.5*n+.08),d.clone().sub(y).normalize().addScaledVector(ee,.3),Gc(1.5,.35,Wc(n)),M),ne=d,re=Gc(.02,.3,Wc(n));let _=Wc(Uc((e.age-e.leapTime)/.45));_&&(ne=d.clone().lerp(te.clone().add(Z(.06*Math.sin(o*1.9),-.32,.06*Math.cos(o*1.6))),_),re*=1-_),F.copy(te).lerp(ne,Gc(.3,1,_)).addScaledVector(ee,re*.84+Gc(.1,.2,_))}else{let t=e.walking?.06*Math.sin(e.travel*6.04):.02*Math.sin(o*1.3);te=D(x,y,f.clone().multiplyScalar(.3).addScaledVector(Vc,.86).addScaledVector(m,.5+t),f.clone().addScaledVector(ee,.5),.16+(e.walking?.05*Math.sin(e.travel*12):0),M),F.copy(te).add(Z(.06*Math.sin(o*1.9),-.5,.06*Math.cos(o*1.6))),ne=F.clone().add(Z(0,.2,0))}let B=2.2,ae=e=>Math.cosh(B*(2*e-1));O(d,e=>te.clone().lerp(ne,e).addScaledVector(ee,re*((Math.cosh(B)-ae(e))/(Math.cosh(B)-1))),M),p.hidden=!1;let oe=new z().setFromAxisAngle(Z(1,0,0),.09*Math.sin(o*2.1)).multiply(new z().setFromAxisAngle(Z(0,0,1),.09*Math.cos(o*1.7)+(R===`reel`?.5:0)));s(p,new V().compose(F,oe,Z(1.25,1.25,1.25))),A.tip=te,A.float=F,A.caught=ie;let se=[...e.save.basket.slice(-6),0,2,0,1].slice(0,Math.max(4,Math.min(el,e.save.basket.length))),ce=_.slice();for(let e of _)e.hidden=!0;se.forEach((e,t)=>{let n=ce.findIndex(({kind:t})=>t===e);if(n<0)return;let[r]=ce.splice(n,1),i=(.42+.09*t)*(t%2?-1:1),a=o*i+t*1.9,s=[.2,.25,.24,.3,.42][e],[c,l]=Xa.middle;if(e===4)return k(r,Z(c+.4*Math.cos(t*2),Xa.level-.05,l+.12),qc(Z(.3,0,1).normalize()),s,{});k(r,Z(c+.58*Math.cos(a),Xa.level-.12-.05*t+.03*Math.sin(o*1.3+t),l+.26*Math.sin(a)),qc(Z(-.58*Math.sin(a),0,.26*Math.cos(a)).multiplyScalar(Math.sign(i)).normalize()),s,{beat:o*9+t*2,swing:.3,curl:.22*Math.sign(i)})}),v.forEach((e,t)=>{let n=o*(.13+.03*t)*(t%2?-1:1)+t*1.7,[r,i,a,s]=[[-3.2,9.4,2.6,1.6],[3.6,10.6,2.9,2.2],[.4,15.2,4.2,2],[-5.2,11.2,1.5,1],[5.4,17.4,2,1.4]][t];k(e,Z(r+a*Math.cos(n),-1.1199999999999999-.03*t,i+s*Math.sin(n)),qc(Z(-a*Math.sin(n),0,s*Math.cos(n)).multiplyScalar(t%2?-1:1).normalize()),[.24,.36,.38,.22,.34][t],{beat:o*6+t,swing:.28})});let[,,le]=t,ue=le.heading-Hc,de=Z(Math.sin(ue),0,Math.cos(ue)),fe=T(le,`Left`,.12).addScaledVector(de,.1);w.hidden=!1;let pe=.05*Math.sin(o*2.4);s(w,new V().compose(fe.add(Z(0,.18,0)),new z().setFromAxisAngle(Vc,ue).multiply(new z().setFromAxisAngle(Z(0,0,1),pe)),Z(1,1,1))),R===`sell`&&t.slice(1).forEach((t,n)=>{let r=t.heading-Hc,i=Z(Math.sin(r),0,Math.cos(r)),o=.5+.5*Math.sin(e.age*5+n),c=a(t.position).addScaledVector(i,.74).add(Z(0,Gc(.6,.84,o),0));C[n].hidden=!1,s(C[n],new V().compose(c,new z().setFromAxisAngle(Vc,r+.4),Z(1.45,1.45,1.45)))});let me={coin:0,star:0,heart:0};for(let e of Object.values(S))for(let t of e)t.hidden=!0;for(let{kind:t,x:n,y:r,z:i,at:a,dx:c,dy:l,i:u}of e.fx){let e=o-a,d=S[t];if(e<0||!d||me[t]>=d.length)continue;let f=u*2.39996+n,p=Math.abs(c)*.55,m=t===`heart`?r+.55*e:r+l*.7*e-4.6*e*e,h=1-Wc(Uc((e-1.05)/.35));if(h<.03)continue;let g=d[me[t]++];g.hidden=!1;let _=new z().setFromAxisAngle(Vc,e*(t===`heart`?2:10)+u).multiply(new z().setFromAxisAngle(Z(1,0,0),t===`coin`?.4*Math.sin(e*6+u):0)),v=h*{coin:1.9,star:.7,heart:1.5}[t];s(g,new V().compose(Z(n+Math.cos(f)*p*e,Math.max(m,.2),i+Math.sin(f)*p*e),_,Z(v,v,v)))}},A}var nl=`feiyu-lake-2`,rl=Math.PI*1.25,il={a:[-1,0],d:[1,0],w:[0,1],s:[0,-1],arrowleft:[-1,0],arrowright:[1,0],arrowup:[0,1],arrowdown:[0,-1]},al=(e,t,n)=>Math.max(t,Math.min(e,n)),ol=(e,t,n)=>e+(t-e)*n,sl=e=>Math.atan2(Math.sin(e),Math.cos(e)),cl=(e,t)=>{e.phase=t,e.age=0},ll=e=>Wa.findIndex(t=>fo(t,e)<1.39),ul=[.12,4.78],dl=[[-1.8,4.18],[-4.55,4.71],[3.69,4.43],[6.45,4.4]],fl=[null,null,null,[11.45,14.2],[6.2,4.45]];function pl(e,t,n){let r=sl(t-e);return{heading:e+r*(1-Math.exp(-n*17)),pace:al(Math.cos(r)*1.6,0,1)}}function ml(e){let{canvas:t,engine:n,actors:r,stage:i}=e,a=$o(),o=e.views=new ms(n.lens),s=e.moods=new os,c=e.game={save:JSON.parse(localStorage.getItem(nl)||`null`)||So(),bounty:1+Math.floor(Date.now()/864e5)%3,pos:[...ul],route:[],time:0,clock:0,age:0,phase:`walk`,travel:0,heading:co(0,1),castTime:.72,leapTime:.8,demo:!1,held:!1,tab:``,fx:[],buttons:[],audio:a,clean:!1,progress:0,tension:0,events:[]},l=t.getContext(`2d`),u=new Set,d=performance.now(),f,p=``,m=0,h=0,g=0,_=(e,t)=>{c.events.push([Number(c.clock.toFixed(3)),e,t]),c.events.length>100&&c.events.shift()};function v(){c.demo||localStorage.setItem(nl,JSON.stringify(c.save))}function y(e,t=2){c.message=e,c.messageEnd=c.clock+t}function b(){let{view:e,...t}=f;Object.assign(c,t,{demo:!1,tour:!1,tab:``,route:[],fx:[],held:!1,message:``,receipt:null}),o.set(e),p=``,g=c.travel,cl(c,`walk`),u.clear()}function x(){c.demo?b():(f={save:c.save,bounty:c.bounty,time:c.time,pos:c.pos,view:o.mode},g=0,u.clear(),c.tab=``,c.demo=!0,c.demoStart=c.clock,c.demoStage=0,c.message=``,c.held=!1,m=0,c.save=So(),c.bounty=3,c.time=0,c.pos=[...ul],c.fx=[],c.receipt=null,o.set(0),cl(c,`walk`),S(Wa[0].slice(0,2),`cast`),_(`demo`,!0))}function S(e,t=``){p=t,c.route=_o(c.pos,e),c.route.length&&(c.route.at(-1),c.clock),!c.route.length&&p&&C()}function C(){let e=p;p=``,e===`cast`&&D(),e===`sell`&&j(),e===`shop`&&(c.tab=`shop`)}function w(t,r=1){let[i,,a]=Ha(t.x,Bc,t.z),{wake:o,drops:s}=n.renderer;o.mark([i,a],.13+.09*r,{splash:-1.1*r});for(let t=0;t<Math.round(26*r);t++){let n=t*2.39996,o=(.35+Math.random()*.9)*r,c=(1.4+Math.random()*2.6)*Math.sqrt(r);s.throw([i+Math.cos(n)*.1,Ha(0,Bc,0)[1]+.02,a+Math.sin(n)*.1],[Math.cos(n)*o,c,Math.sin(n)*o],Ha(0,Bc,0)[1],e.time,.009+Math.random()*.013)}}function T(e,t,n,r,i){for(let a=0;a<i;a++){let i=.4+Math.random();c.fx.push({kind:e,x:t,y:n,z:r,at:c.clock+a*.02,dx:i*Math.sin(a*2.4)*(e===`coin`?1.72:1),dy:i*(2+Math.random()*2.7),i:a})}}let E=()=>({x:c.target[0],z:c.target[1]});function D(){let e=ll(c.pos);e<0||c.phase!==`walk`||(c.route=[],c.dock=e,c.target=Wa[e].slice(2),c.progress=0,c.tension=.26,c.held=u.has(` `),c.current=c.next??(c.demo?3:Co(c.save.rod)),c.next=void 0,c.biteAfter=c.demo?.9:.8+Math.random()*1.3,cl(c,`cast`),a.play(`cast`),_(`cast`,e))}function O(){c.phase===`bite`&&(cl(c,`reel`),w(E(),.8),_(`reel`,c.dock)),c.held=!0,m=c.clock+.24}function k(){c.held=!1,c.save.basket.push(c.current),c.save.found.includes(c.current)||c.save.found.push(c.current),v(),a.play(`leap`),cl(c,`catch`);let[e,t]=c.pos,n=.4+1.02/fo(c.target,c.pos);w({x:e+(c.target[0]-e)*n,z:t+(c.target[1]-t)*n},1.9),T(`star`,c.pos[0],2.4,c.pos[1],12),_(`caught`,bo[c.current].name)}let A=()=>fo(Ga,c.pos)<=1.48;function j(){A()&&c.phase===`walk`&&(c.route=[],c.save.basket.length?(c.receipt=wo(c.save,c.bounty),v(),cl(c,`sell`),a.play(`sell`),T(`coin`,c.pos[0],2.1,c.pos[1]+.3,16),c.receipt.extra&&T(`heart`,Ja[0][0],2.1,Ja[0][1]+.3,7),c.receipt.tip&&(T(`star`,5.2,2.4,4.3,12),a.play(`tip`)),_(`sale`,c.receipt.total)):c.tab=`shop`)}function M(e){A()&&(To(c.save,e)?(v(),a.play(`up`),y(e?`十二盏灯笼全亮了！看湖面`:`碳素鱼竿到手`),_(`upgrade`,e)):c.save[e?`neon`:`rod`]||y(`还差 ¥`+(xo[e][1]-c.save.money)))}function N(e){e===`demo`?x():e===`sound`?a.toggle():e===`view`?(o.next(),c.viewAt=c.clock):e.startsWith(`view`)?(o.set(+e.slice(-1)),c.viewAt=c.clock):c.demo||(e===`close`?c.tab=``:e===`book`?c.tab=c.tab===`book`?``:`book`:e.startsWith(`time`)?c.time=+e.slice(-1):e.startsWith(`buy`)?M(+e.slice(-1)):c.tab||(e===`fish`&&(c.phase===`bite`||c.phase===`reel`)?O():c.phase===`walk`&&(e===`fish`?ll(c.pos)>=0?D():S(Wa[0].slice(0,2),`cast`):e===`sell`?A()?j():S(Ga,`sell`):e.startsWith(`dock`)&&S(Wa[+e.slice(-1)].slice(0,2),`cast`))))}c.act=N,c.views=o;let P=e=>{let n=t.getBoundingClientRect();return[(e.clientX-n.left)/n.width*t.width/c.unit,(e.clientY-n.top)/n.height*t.height/c.unit]},F=(e,t)=>c.buttons.findLast(n=>e>=n.x&&e<=n.x+n.w&&t>=n.y&&t<=n.y+n.h),I=new Map,L=null,ee=0;t.oncontextmenu=e=>e.preventDefault(),t.onpointermove=e=>{if(I.has(e.pointerId)&&I.set(e.pointerId,[e.clientX,e.clientY]),I.size===2){let[e,t]=[...I.values()],n=fo(e,t);ee&&(o.zoom=al(o.zoom*ee/n,.35,2.6)),ee=n}L&&L.id===e.pointerId&&I.size<2?(o.grabbed=!0,o.orbit((e.clientX-L.x)*.0062,(e.clientY-L.y)*.0042),L.moved+=Math.abs(e.clientX-L.x)+Math.abs(e.clientY-L.y),Object.assign(L,{x:e.clientX,y:e.clientY})):t.style.cursor=F(...P(e))?`pointer`:`default`},t.onpointerdown=e=>{a.unlock(),t.setPointerCapture(e.pointerId),I.set(e.pointerId,[e.clientX,e.clientY]),ee=0;let[n,r]=P(e),i=F(n,r);(e.button===2||e.button===1||!i&&e.pointerType===`touch`&&c.phase===`walk`&&!c.tab)&&(L={id:e.pointerId,x:e.clientX,y:e.clientY,moved:0,touch:e.button===0},e.button)||(i?N(i.id):c.demo||L||(c.tab?c.tab=``:[`bite`,`reel`].includes(c.phase)?O():te(e)))};function te(e){if(c.phase!==`walk`)return;let r=t.getBoundingClientRect(),a=i.local(n.pick(e.clientX-r.left,e.clientY-r.top));Math.abs(a.x)<3.5&&a.z<3.85&&a.z>-3?S(Ga,`sell`):S([a.x,a.z])}t.onlostpointercapture=t.onpointerup=t.onpointercancel=e=>{I.delete(e.pointerId),c.held=!1,ee=0,L?.id===e.pointerId&&(L.touch&&L.moved<9&&!c.demo&&!c.tab&&te(e),L=null,o.grabbed=!1)},t.onwheel=e=>{e.preventDefault(),o.zoom=al(o.zoom*Math.exp(e.deltaY*.0011),.35,2.6)},window.onkeydown=e=>{let t=e.key.toLowerCase();e.repeat||e.metaKey||e.ctrlKey||(a.unlock(),(t in il||t===` `)&&e.preventDefault(),t===` `&&!c.demo&&u.add(` `),t===`q`||t===`e`?u.add(t):t===`v`?N(`view`):t===`r`?o.set(o.mode):t===`escape`?c.demo?b():(c.tab=``,c.route=[],p=``,c.phase!==`sell`&&c.phase!==`catch`&&cl(c,`walk`)):t===`h`?c.clean=!c.clean:t===`m`?N(`sound`):t===`p`?N(`demo`):c.demo||(t in il?(u.add(t),c.route=[],p=``,c.tab=``):t===` `?(N(`fish`),c.held=!0):t===`f`||t===`enter`?N(`sell`):t===`b`?N(`book`):[`1`,`2`,`3`].includes(t)&&N(`time`+(t-1))))},window.onkeyup=e=>{u.delete(e.key.toLowerCase()),e.key===` `&&(c.held=!1)},window.onblur=()=>{u.clear(),c.held=!1},c.keys=u;function ne(e){let[t,r]=c.pos,i=c.tour?6.6:c.demo?3.9:4.35,o=[...u].filter(e=>e in il);if(o.length){let[a,s]=o.reduce(([e,t],n)=>[e+il[n][0],t+il[n][1]],[0,0]),l=n.lens.yaw-rl,u=Math.cos(l)*a-Math.sin(l)*s,d=-Math.sin(l)*a-Math.cos(l)*s;if(a||s){let n=pl(c.heading,co(u,d),e);c.heading=n.heading;let a=e*i*n.pace/Math.hypot(u,d);c.pos=vo(c.pos,u*a,d*a);let[o,s]=[c.pos[0]-t,c.pos[1]-r];Math.hypot(o,s)>1e-4&&Math.abs(sl(co(o,s)-c.heading))>1.4&&(c.pos=[t,r])}}else if(c.route.length){let n=c.route[0],a=fo(c.pos,n);if(a>.001){let o=pl(c.heading,co(n[0]-t,n[1]-r),e);c.heading=o.heading;let s=Math.min(1,i*o.pace*e/a);c.pos=[ol(t,n[0],s),ol(r,n[1],s)]}fo(c.pos,n)<=.004&&(c.pos=c.route.shift(),c.route.length||C())}let s=Math.hypot(c.pos[0]-t,c.pos[1]-r);s>1e-4&&(c.walking=!0,c.travel+=s,c.travel>=g&&(a.play(`foot`),g=c.travel+.56))}function re(){let e=c.clock-c.demoStart;((t,n,r)=>{c.demoStage===t&&e>n&&(c.demoStage++,r())})(0,1.2,()=>o.set(1)),c.demoStage===1&&c.phase===`walk`&&c.save.basket.length&&(c.demoStage=2,o.set(2)),c.demoStage===2&&c.phase===`sell`&&(c.demoStage=3,c.time=1,o.set(0)),c.demoStage===3&&c.phase===`sell`&&c.age>1.5&&(c.demoStage=4,M(1),c.demoMark=e),c.demoStage===4&&e>c.demoMark+1.6&&(c.demoStage=5,c.time=2),c.demoStage===5&&e>c.demoMark+4&&(c.demoStage=6,c.tour=!0,cl(c,`walk`),o.set(2),c.route=[[0,4.99],...qa.slice(1,5).map(([e,t])=>[e,t])]),c.demoStage===6&&e>c.demoMark+8.4&&(c.demoStage=7,o.set(3)),c.demoStage===7&&e>c.demoMark+12&&b()}c.advance=e=>{let t=c.age;if(c.clock+=e,c.age+=e,c.walking=!1,c.fx=c.fx.filter(e=>c.clock-e.at<1.44),c.demo&&re(),u.has(`q`)||u.has(`e`)?(o.turn=sl(o.turn+(u.has(`q`)?-1:1)*1.5*e),o.grabbed=!0):L||(o.grabbed=!1),c.phase===`walk`)ne(e);else if(c.phase===`cast`&&c.age>=c.castTime)cl(c,`wait`),w(E(),.55),a.play(`drop`);else if(c.phase===`wait`&&c.age>=c.biteAfter)cl(c,`bite`),w(E(),.45),a.play(`bite`),_(`bite`,c.dock);else if(c.phase===`bite`&&(c.demo&&c.age>.7||c.held||u.has(` `)))O();else if(c.phase===`reel`){let t=c.demo||c.held||c.clock<m;c.tension=al(c.tension+e*(t?(.61-c.tension)*5+.19*Math.sin(c.clock*8):-.52),.04,.96),c.clock>=h&&(a.play(`thrash`),h=c.clock+.62),c.tension>.32&&c.tension<.82&&(c.progress+=e*(t?.352:.19)),c.progress>=1&&k()}else c.phase===`catch`&&c.age>2.7?(cl(c,`walk`),c.demo?S(Ga,`sell`):y(`鲜鱼已入篓，按 F 回店卖鱼`)):c.phase===`sell`&&!c.demo&&c.age>2.9&&(cl(c,`walk`),c.tab=`shop`);a.reel(c.phase===`reel`&&(c.demo||c.held||c.clock<m)?1:0),a.scene(c.time),c.phase===`catch`&&t<c.leapTime&&c.age>=c.leapTime&&a.play(`catch`),c.near=ll(c.pos),c.atShop=A();let i=[`cast`,`wait`,`bite`,`reel`].includes(c.phase);if(!c.walking&&!c.route.length&&![...u].some(e=>e in il)){let t=i||c.phase===`catch`?co(c.target[0]-c.pos[0],c.target[1]-c.pos[1]):co(0,1),r=c.phase===`catch`&&c.age>c.leapTime*.6?n.lens.yaw+(c.current===4?-.22:-.25):t;c.heading+=sl(r-c.heading)*(1-Math.exp(-e*9))}let l=i||c.phase===`catch`||c.phase===`sell`||c.save.basket.length>0;r.forEach((t,n)=>{let[r,a]=c.pos;if(n){if(t.place??=[...Ja[n-1]],t.ordering!==l&&(t.ordering=l,t.path=n===1||!l&&fo(t.place,Ja[n-1])<.001?[]:n===2?_o(t.place,l?dl[n-1]:Ja[n-1]):l?fo(t.place,Ja[n-1])<.5?[fl[n],..._o(fl[n],dl[n-1])]:_o(t.place,dl[n-1]):[..._o(t.place,fl[n]),Ja[n-1]]),t.moving=!1,t.path.length){let r=t.path[0],i=fo(t.place,r);if(i>.001){let a=pl(t.heading,co(r[0]-t.place[0],r[1]-t.place[1]),e);t.heading=a.heading;let o=Math.min(1,e*(n===2?4.65:3.15)*a.pace/i);t.moving=o*i>5e-4,t.place=t.place.map((e,t)=>ol(e,r[t],o))}fo(t.place,r)<.004&&t.path.shift()}[r,a]=t.place}let[o,,s]=t.position,u=yo(r,a),d=!n&&c.walking?.064*Math.abs(Math.sin(c.travel*6.04)):!n&&c.phase===`catch`&&c.age>c.leapTime?.16*Math.max(0,Math.sin((c.age-c.leapTime)*7)):n&&t.moving?.05*Math.abs(Math.sin((t.stride||0)*6.04)):0;t.position=Ha(r,u+d,a);let f=n===0?c.walking:t.moving;n&&!f&&!t.path.length&&(t.heading+=sl(co([0,.28,.05,-.39,-.37][n],1)-t.heading)*(1-Math.exp(-e*7))),n||(t.heading=c.heading);let p=n?c.phase===`sell`?`talk`:n===3&&!l?`work`:`idle`:c.phase===`catch`&&c.age>c.leapTime?c.current===4?`idle`:`wave`:i||c.phase===`catch`?`work`:c.phase===`sell`?`salute`:`idle`;t.motion=[{clip:p,phase:(n?c.clock+n*.47:c.age)/t.skeleton.clips[p].seconds,weight:1}],f&&(t.stride=(t.stride||0)+Math.hypot(t.position[0]-o,t.position[2]-s),t.motion.push({clip:`step`,phase:t.stride/1.04,weight:14}));let m=n===0&&c.phase===`catch`?al((c.age-c.leapTime*.5)*3,0,1):0,h=c.phase===`cast`?Math.sin(Math.PI*al(c.age/c.castTime,0,1)):0,g=c.phase===`reel`?.3+.35*c.tension:c.phase===`catch`?.55*(1-m):0;if(t.tilt=m?-.19:n===3?-.2:-.145,t.liftL=n===0?m*.9+h*1.17+g+(i?.26:0):n===2?.72:0,t.liftR=n===0?-.9*m:0,!n){let n=+(c.phase===`catch`&&c.current===4&&c.age>c.leapTime*.3),r=ol(t.reach?.share??0,n,1-Math.exp(-e*14));t.reach={direction:Jc,share:r<.002?0:r}}}),n.mood=s.update(c.time,c.save.neon,e),n.feet=r.map(({position:[e,t,n]})=>[e,t,n,.62]);let[d,f]=c.pos;n.middle=(e=>[e[0],e[2]])(Ha(c.target?.[0]??d,0,c.target?.[1]??f+3));let p=c.phase===`walk`&&!c.demo&&!c.clean?c.route.length?c.route.at(-1):c.near<0&&!c.save.basket.length?Wa[0].slice(0,2):null:null;n.marker=p&&{position:(e=>[e[0],e[2]])(Ha(p[0],0,p[1])),radius:.4+.03*Math.sin(c.clock*4),strength:.85}};let ie=()=>({place:[c.pos[0],yo(...c.pos),c.pos[1]],heading:c.heading-rl,target:[`cast`,`wait`,`bite`,`reel`,`catch`].includes(c.phase)?c.target:null,phase:c.phase,caught:c.current,leaping:c.phase===`catch`&&c.age<c.leapTime,aspect:innerWidth/innerHeight});function R(){let e=Math.min(devicePixelRatio,2);t.width=Math.round(innerWidth*e),t.height=Math.round(innerHeight*e),c.unit=Math.max(innerWidth<innerHeight?t.width/1080:Math.min(t.width/1920,t.height/1080),.3*e)}R(),window.onresize=R,c.tick=a=>{e.time=(e.time??0)+a,c.advance(a),o.update(a,ie());let[s,u]=n.canvasSize,d=n.lens.project(s,u);for(let e of r)e.pose();i.update(c,r,d,w),n.render(e.time),c.project=(e,n,r)=>{let[i,a,o]=Hr(d,Ha(e,n,r));return[i/s*t.width/c.unit,a/u*t.height/c.unit,o>0]},l.setTransform(1,0,0,1,0,0),l.clearRect(0,0,t.width,t.height),l.setTransform(c.unit,0,0,c.unit,0,0),Rs(l,c,e.icons,t.width/c.unit,t.height/c.unit)};let z=new URLSearchParams(location.search).has(`full`)?[1]:[1,.82,.66],B=0,ae=0,oe=0,se=0;function ce(e){if(e>250||n.samples>n.settle){ae=oe=0;return}if(ae+=e,oe++,ae<900)return;let t=ae/oe;ae=oe=0,se=t<20?se+1:0,t>42&&B<z.length-1?B++:se>3&&B>0&&(B--,se=0),n.scale=z[B]}function le(t){if(e.paused)d=t;else{let e=al((t-d)/1e3,0,.1);e>.004&&(ce(t-d),d=t,c.tick(e))}e.raf=requestAnimationFrame(le)}return c.run=()=>{d=performance.now(),e.raf=requestAnimationFrame(le)},c}var hl=window.Trial,gl=Object.assign({"../assets/ui/fish-0.webp":e,"../assets/ui/fish-1.webp":t,"../assets/ui/fish-2.webp":n,"../assets/ui/fish-3.webp":r,"../assets/ui/fish-4.webp":i}),_l={absorption:[1.25,.46,.5],tint:[.0022,.0105,.0125],reflectivity:5.6,ripple:.017},vl=26;async function yl(){hl.step(1,`正在唤醒森林湖`),await hl.paint(),await hl.check(`webgpu`);let e=await Va.create(document.getElementById(`lake`));e.device.addEventListener(`uncapturederror`,({error:e})=>hl.fail(e)),e.device.lost.then(e=>hl.fail(e.message||`画面设备断开，请重新加载。`));let{world:t,renderer:n}=e,r=Object.keys(eo).filter(e=>e!==`pictures`&&!e.startsWith(`crew-`)),i=Object.values(eo).reduce((e,t)=>e+t,0),a={bytes:0,built:0,shaders:0,crew:0},o=()=>{let{bytes:e,built:t,shaders:n,crew:o}=a,s=e<i,c=s?`正在下载湖边的树和小店`:o<1?`正在迎接五位客人`:t<r.length?`正在把森林搬上显卡`:`正在准备光线追踪`,l=s?`${(e/1e6).toFixed(0)} / ${(i/1e6).toFixed(0)} MB`:``;hl.step(2+44*Math.min(1,e/i)+16*(t/r.length)+8*o+16*n,c,l)},s,c=e=>{a.bytes+=e,o()},l=async e=>{let n=await Wi(`./lake/${e}.pack`,{signal:hl.signal,onBytes:c});e===`land`?t.setLand(n,_l):e===`bricks`?t.setBricks(n):e===`ground`?await t.setGround(n):e===`town`?t.setTown(n):e===`signs`?s=Object.fromEntries([`board`,`plea`].map(e=>[e,{vertices:n.get(e+`Vertices`).slice().buffer,indices:n.get(e+`Indices`)}])):await t.addSpecies(n),a.built++,o()},u=n.createPipelines(e=>{a.shaders=e,o()}),[d]=await Promise.all([n.ready.crowd.then(()=>lo(e,hl,e=>{a.crew=e,o()},c)),u,...r.map(l)]);hl.signal.throwIfAborted(),hl.step(88,`正在摆好鱼竿、活鱼和寿司`),await hl.paint(),n.setWorld(t,new V().makeRotationY(Math.PI*1.25).setPosition(...Ha(0,0,0)));let[f,,p]=Ha(0,0,8);n.centreCache([f,p]),e.lamps=$a().map(({x:e,y:t,z:n,...r})=>({position:Ha(e,t,n),...r}));let[m,h,g]=Ha(Ka[0],.15,Ka[1]);e.fires=[{x:m,y:h,z:g,strength:1.35}],e.lakeLevel=Ha(0,Bc,0)[1],e.crowd.add(...d);let _=tl(e,s),v=Object.keys(gl).sort().map(e=>Object.assign(new Image,{src:gl[e]})),y=ml(window.lake={engine:e,actors:d,stage:_,icons:v,canvas:document.getElementById(`view`)});e.canvas.hidden=!1;for(let t=0;t<vl;t++)hl.signal.throwIfAborted(),y.tick(1/60),t%4==3&&(await e.device.queue.onSubmittedWorkDone(),hl.step(90+9*t/vl,`第一缕光正在照进森林`,`${t+1} / ${vl}`),await hl.paint());await e.device.queue.onSubmittedWorkDone(),y.run(),await hl.ready()}yl().catch(e=>{hl.fail(e),console.error(e)});