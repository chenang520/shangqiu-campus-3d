const __ph=k=>typeof k==="string"?k.replace(/\.jpg$/,".webp"):undefined;const localImages=new Proxy({},{get:(t,k)=>__ph(k)});const prop=Object.getOwnPropertyDescriptor(Element.prototype,"innerHTML");Object.defineProperty(document.getElementById("panel"),"innerHTML",{set(s){prop.set.call(this,s.replace(/photos\/\w+\.jpg/g,k=>localImages[k]||k))},get(){return prop.get.call(this)}});/*! mp4-muxer 5.2.2
MIT License

Copyright (c) 2023 Vanilagy

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
(()=>{var Ym=0,Rd=1,Zm=2;var Vs=1,Xm=2,eA=3,Nn=0,Mi=1,qe=2,CA=0,La=1,es=2,yd=3,Id=4,Dm=5,XA=100,Hm=101,_m=102,$m=103,tx=104,ex=200,ix=201,nx=202,Ax=203,lc=204,cc=205,ax=206,rx=207,ox=208,sx=209,lx=210,cx=211,ux=212,px=213,dx=214,uc=0,pc=1,dc=2,Wa=3,fc=4,hc=5,mc=6,xc=7,Ns=0,fx=1,hx=2,KA=0,mx=1,xx=2,Ux=3,Ex=4,Mx=5,Tx=6,Sx=7;var Jf=300,Pa=301,Ya=302,Uc=303,Ec=304,vs=306,nn=1e3,_A=1001,Mc=1002,Bi=1003,gx=1004;var So=1005;var jn=1006,Gl=1007;var $A=1008;var AA=1009,Lf=1010,Bf=1011,Vr=1012,ju=1013,ta=1014,Vn=1015,Pr=1016,Vu=1017,Nu=1018,Za=1020,Qf=35902,zf=1021,Wf=1022,En=1023,Pf=1024,Yf=1025,Ba=1026,Xa=1027,vu=1028,Ou=1029,Zf=1030,ku=1031;var Fu=1033,Do=33776,Ho=33777,_o=33778,$o=33779,Tc=35840,Sc=35841,gc=35842,bc=35843,Rc=36196,yc=37492,Ic=37496,Cc=37808,Kc=37809,qc=37810,Gc=37811,jc=37812,Vc=37813,Nc=37814,vc=37815,Oc=37816,kc=37817,Fc=37818,wc=37819,Jc=37820,Lc=37821,ts=36492,Bc=36494,Qc=36495,Xf=36283,zc=36284,Wc=36285,Pc=36286;var is=2300,Yc=2301,jl=2302,Cd=2400,Kd=2401,qd=2402;var bx=3200,wu=3201;var Os=0,Rx=1,IA="",ri="srgb",er="srgb-linear",ks="linear",Ke="srgb";var ga=7680;var Gd=519,yx=512,Ix=513,Cx=514,Df=515,Kx=516,qx=517,Gx=518,jx=519,jd=35044,Hf=35048;var Vd="300 es",iA=2e3,ns=2001,GA=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let A=this._listeners[t];if(A!==void 0){let a=A.indexOf(e);a!==-1&&A.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let A=n.slice(0);for(let a=0,r=A.length;a<r;a++)A[a].call(this,t);t.target=null}}},Ui=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nd=1234567,Cr=Math.PI/180,Nr=180/Math.PI;function aa(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ui[i&255]+Ui[i>>8&255]+Ui[i>>16&255]+Ui[i>>24&255]+"-"+Ui[t&255]+Ui[t>>8&255]+"-"+Ui[t>>16&15|64]+Ui[t>>24&255]+"-"+Ui[e&63|128]+Ui[e>>8&255]+"-"+Ui[e>>16&255]+Ui[e>>24&255]+Ui[n&255]+Ui[n>>8&255]+Ui[n>>16&255]+Ui[n>>24&255]).toLowerCase()}function di(i,t,e){return Math.max(t,Math.min(e,i))}function Ju(i,t){return(i%t+t)%t}function Vx(i,t,e,n,A){return n+(i-t)*(A-n)/(e-t)}function Nx(i,t,e){return i!==t?(e-i)/(t-i):0}function Kr(i,t,e){return(1-e)*i+e*t}function vx(i,t,e,n){return Kr(i,t,1-Math.exp(-e*n))}function Ox(i,t=1){return t-Math.abs(Ju(i,t*2)-t)}function kx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Fx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function wx(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Jx(i,t){return i+Math.random()*(t-i)}function Lx(i){return i*(.5-Math.random())}function Bx(i){i!==void 0&&(Nd=i);let t=Nd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Qx(i){return i*Cr}function zx(i){return i*Nr}function Wx(i){return(i&i-1)===0&&i!==0}function Px(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Yx(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zx(i,t,e,n,A){let a=Math.cos,r=Math.sin,o=a(e/2),s=r(e/2),l=a((t+n)/2),c=r((t+n)/2),u=a((t-n)/2),d=r((t-n)/2),p=a((n-t)/2),f=r((n-t)/2);switch(A){case"XYX":i.set(o*c,s*u,s*d,o*l);break;case"YZY":i.set(s*d,o*c,s*u,o*l);break;case"ZXZ":i.set(s*u,s*d,o*c,o*l);break;case"XZX":i.set(o*c,s*f,s*p,o*l);break;case"YXY":i.set(s*p,o*c,s*f,o*l);break;case"ZYZ":i.set(s*f,s*p,o*c,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+A)}}function Fa(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ri(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var gn={DEG2RAD:Cr,RAD2DEG:Nr,generateUUID:aa,clamp:di,euclideanModulo:Ju,mapLinear:Vx,inverseLerp:Nx,lerp:Kr,damp:vx,pingpong:Ox,smoothstep:kx,smootherstep:Fx,randInt:wx,randFloat:Jx,randFloatSpread:Lx,seededRandom:Bx,degToRad:Qx,radToDeg:zx,isPowerOfTwo:Wx,ceilPowerOfTwo:Px,floorPowerOfTwo:Yx,setQuaternionFromProperEuler:Zx,normalize:Ri,denormalize:Fa},bt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,A=t.elements;return this.x=A[0]*e+A[3]*n+A[6],this.y=A[1]*e+A[4]*n+A[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(di(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),A=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*A+t.x,this.y=a*A+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ae=class i{constructor(t,e,n,A,a,r,o,s,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,A,a,r,o,s,l)}set(t,e,n,A,a,r,o,s,l){let c=this.elements;return c[0]=t,c[1]=A,c[2]=o,c[3]=e,c[4]=a,c[5]=s,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,A=e.elements,a=this.elements,r=n[0],o=n[3],s=n[6],l=n[1],c=n[4],u=n[7],d=n[2],p=n[5],f=n[8],x=A[0],h=A[3],m=A[6],M=A[1],U=A[4],E=A[7],C=A[2],b=A[5],R=A[8];return a[0]=r*x+o*M+s*C,a[3]=r*h+o*U+s*b,a[6]=r*m+o*E+s*R,a[1]=l*x+c*M+u*C,a[4]=l*h+c*U+u*b,a[7]=l*m+c*E+u*R,a[2]=d*x+p*M+f*C,a[5]=d*h+p*U+f*b,a[8]=d*m+p*E+f*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],A=t[2],a=t[3],r=t[4],o=t[5],s=t[6],l=t[7],c=t[8];return e*r*c-e*o*l-n*a*c+n*o*s+A*a*l-A*r*s}invert(){let t=this.elements,e=t[0],n=t[1],A=t[2],a=t[3],r=t[4],o=t[5],s=t[6],l=t[7],c=t[8],u=c*r-o*l,d=o*s-c*a,p=l*a-r*s,f=e*u+n*d+A*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return t[0]=u*x,t[1]=(A*l-c*n)*x,t[2]=(o*n-A*r)*x,t[3]=d*x,t[4]=(c*e-A*s)*x,t[5]=(A*a-o*e)*x,t[6]=p*x,t[7]=(n*s-l*e)*x,t[8]=(r*e-n*a)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,A,a,r,o){let s=Math.cos(a),l=Math.sin(a);return this.set(n*s,n*l,-n*(s*r+l*o)+r+t,-A*l,A*s,-A*(-l*r+s*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Vl.makeScale(t,e)),this}rotate(t){return this.premultiply(Vl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Vl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let A=0;A<9;A++)if(e[A]!==n[A])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Vl=new ae;function _f(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xx(){let i=vr("canvas");return i.style.display="block",i}var vd={};function yr(i){i in vd||(vd[i]=!0,console.warn(i))}function Dx(i,t,e){return new Promise(function(n,A){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:A();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}function Hx(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function _x(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Me={enabled:!0,workingColorSpace:er,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ke&&(i.r=nA(i.r),i.g=nA(i.g),i.b=nA(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ke&&(i.r=Qa(i.r),i.g=Qa(i.g),i.b=Qa(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===IA?ks:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function nA(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Od=[.64,.33,.3,.6,.15,.06],kd=[.2126,.7152,.0722],Fd=[.3127,.329],wd=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jd=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Me.define({[er]:{primaries:Od,whitePoint:Fd,transfer:ks,toXYZ:wd,fromXYZ:Jd,luminanceCoefficients:kd,workingColorSpaceConfig:{unpackColorSpace:ri},outputColorSpaceConfig:{drawingBufferColorSpace:ri}},[ri]:{primaries:Od,whitePoint:Fd,transfer:Ke,toXYZ:wd,fromXYZ:Jd,luminanceCoefficients:kd,outputColorSpaceConfig:{drawingBufferColorSpace:ri}}});var ba,Zc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ba===void 0&&(ba=vr("canvas")),ba.width=t.width,ba.height=t.height;let n=ba.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ba}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let A=n.getImageData(0,0,t.width,t.height),a=A.data;for(let r=0;r<a.length;r++)a[r]=nA(a[r]/255)*255;return n.putImageData(A,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(nA(e[n]/255)*255):e[n]=nA(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$x=0,As=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=aa(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},A=this.data;if(A!==null){let a;if(Array.isArray(A)){a=[];for(let r=0,o=A.length;r<o;r++)A[r].isDataTexture?a.push(Nl(A[r].image)):a.push(Nl(A[r]))}else a=Nl(A);n.url=a}return e||(t.images[this.uuid]=n),n}};function Nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var t1=0,Ii=class i extends GA{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=_A,A=_A,a=jn,r=$A,o=En,s=AA,l=i.DEFAULT_ANISOTROPY,c=IA){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=aa(),this.name="",this.source=new As(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=A,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=s,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nn:t.x=t.x-Math.floor(t.x);break;case _A:t.x=t.x<0?0:1;break;case Mc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nn:t.y=t.y-Math.floor(t.y);break;case _A:t.y=t.y<0?0:1;break;case Mc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ii.DEFAULT_IMAGE=null;Ii.DEFAULT_MAPPING=Jf;Ii.DEFAULT_ANISOTROPY=1;var Oe=class i{constructor(t=0,e=0,n=0,A=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=A}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,A){return this.x=t,this.y=e,this.z=n,this.w=A,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,A=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*A+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*A+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*A+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*A+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,A,a,s=t.elements,l=s[0],c=s[4],u=s[8],d=s[1],p=s[5],f=s[9],x=s[2],h=s[6],m=s[10];if(Math.abs(c-d)<.01&&Math.abs(u-x)<.01&&Math.abs(f-h)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+x)<.1&&Math.abs(f+h)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let U=(l+1)/2,E=(p+1)/2,C=(m+1)/2,b=(c+d)/4,R=(u+x)/4,K=(f+h)/4;return U>E&&U>C?U<.01?(n=0,A=.707106781,a=.707106781):(n=Math.sqrt(U),A=b/n,a=R/n):E>C?E<.01?(n=.707106781,A=0,a=.707106781):(A=Math.sqrt(E),n=b/A,a=K/A):C<.01?(n=.707106781,A=.707106781,a=0):(a=Math.sqrt(C),n=R/a,A=K/a),this.set(n,A,a,e),this}let M=Math.sqrt((h-f)*(h-f)+(u-x)*(u-x)+(d-c)*(d-c));return Math.abs(M)<.001&&(M=1),this.x=(h-f)/M,this.y=(u-x)/M,this.z=(d-c)/M,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xc=class extends GA{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e);let A={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let a=new Ii(A,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];let r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let A=0,a=this.textures.length;A<a;A++)this.textures[A].image.width=t,this.textures[A].image.height=e,this.textures[A].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,A=t.textures.length;n<A;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new As(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends Xc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},as=class extends Ii{constructor(t=null,e=1,n=1,A=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:A},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=_A,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dc=class extends Ii{constructor(t=null,e=1,n=1,A=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:A},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=_A,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class{constructor(t=0,e=0,n=0,A=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=A}static slerpFlat(t,e,n,A,a,r,o){let s=n[A+0],l=n[A+1],c=n[A+2],u=n[A+3],d=a[r+0],p=a[r+1],f=a[r+2],x=a[r+3];if(o===0){t[e+0]=s,t[e+1]=l,t[e+2]=c,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=f,t[e+3]=x;return}if(u!==x||s!==d||l!==p||c!==f){let h=1-o,m=s*d+l*p+c*f+u*x,M=m>=0?1:-1,U=1-m*m;if(U>Number.EPSILON){let C=Math.sqrt(U),b=Math.atan2(C,m*M);h=Math.sin(h*b)/C,o=Math.sin(o*b)/C}let E=o*M;if(s=s*h+d*E,l=l*h+p*E,c=c*h+f*E,u=u*h+x*E,h===1-o){let C=1/Math.sqrt(s*s+l*l+c*c+u*u);s*=C,l*=C,c*=C,u*=C}}t[e]=s,t[e+1]=l,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,A,a,r){let o=n[A],s=n[A+1],l=n[A+2],c=n[A+3],u=a[r],d=a[r+1],p=a[r+2],f=a[r+3];return t[e]=o*f+c*u+s*p-l*d,t[e+1]=s*f+c*d+l*u-o*p,t[e+2]=l*f+c*p+o*d-s*u,t[e+3]=c*f-o*u-s*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,A){return this._x=t,this._y=e,this._z=n,this._w=A,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,A=t._y,a=t._z,r=t._order,o=Math.cos,s=Math.sin,l=o(n/2),c=o(A/2),u=o(a/2),d=s(n/2),p=s(A/2),f=s(a/2);switch(r){case"XYZ":this._x=d*c*u+l*p*f,this._y=l*p*u-d*c*f,this._z=l*c*f+d*p*u,this._w=l*c*u-d*p*f;break;case"YXZ":this._x=d*c*u+l*p*f,this._y=l*p*u-d*c*f,this._z=l*c*f-d*p*u,this._w=l*c*u+d*p*f;break;case"ZXY":this._x=d*c*u-l*p*f,this._y=l*p*u+d*c*f,this._z=l*c*f+d*p*u,this._w=l*c*u-d*p*f;break;case"ZYX":this._x=d*c*u-l*p*f,this._y=l*p*u+d*c*f,this._z=l*c*f-d*p*u,this._w=l*c*u+d*p*f;break;case"YZX":this._x=d*c*u+l*p*f,this._y=l*p*u+d*c*f,this._z=l*c*f-d*p*u,this._w=l*c*u-d*p*f;break;case"XZY":this._x=d*c*u-l*p*f,this._y=l*p*u-d*c*f,this._z=l*c*f+d*p*u,this._w=l*c*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,A=Math.sin(n);return this._x=t.x*A,this._y=t.y*A,this._z=t.z*A,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],A=e[4],a=e[8],r=e[1],o=e[5],s=e[9],l=e[2],c=e[6],u=e[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-s)*p,this._y=(a-l)*p,this._z=(r-A)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(c-s)/p,this._x=.25*p,this._y=(A+r)/p,this._z=(a+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(a-l)/p,this._x=(A+r)/p,this._y=.25*p,this._z=(s+c)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(r-A)/p,this._x=(a+l)/p,this._y=(s+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(di(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let A=Math.min(1,e/n);return this.slerp(t,A),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,A=t._y,a=t._z,r=t._w,o=e._x,s=e._y,l=e._z,c=e._w;return this._x=n*c+r*o+A*l-a*s,this._y=A*c+r*s+a*o-n*l,this._z=a*c+r*l+n*s-A*o,this._w=r*c-n*o-A*s-a*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,A=this._y,a=this._z,r=this._w,o=r*t._w+n*t._x+A*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=A,this._z=a,this;let s=1-o*o;if(s<=Number.EPSILON){let p=1-e;return this._w=p*r+e*this._w,this._x=p*n+e*this._x,this._y=p*A+e*this._y,this._z=p*a+e*this._z,this.normalize(),this}let l=Math.sqrt(s),c=Math.atan2(l,o),u=Math.sin((1-e)*c)/l,d=Math.sin(e*c)/l;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=A*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),A=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(A*Math.sin(t),A*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ld.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ld.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,A=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*A,this.y=a[1]*e+a[4]*n+a[7]*A,this.z=a[2]*e+a[5]*n+a[8]*A,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,A=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*A+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*A+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*A+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*A+a[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,A=this.z,a=t.x,r=t.y,o=t.z,s=t.w,l=2*(r*A-o*n),c=2*(o*e-a*A),u=2*(a*n-r*e);return this.x=e+s*l+r*u-o*c,this.y=n+s*c+o*l-a*u,this.z=A+s*u+a*c-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,A=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*A,this.y=a[1]*e+a[5]*n+a[9]*A,this.z=a[2]*e+a[6]*n+a[10]*A,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,A=t.y,a=t.z,r=e.x,o=e.y,s=e.z;return this.x=A*s-a*o,this.y=a*r-n*s,this.z=n*o-A*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vl.copy(this).projectOnVector(t),this.sub(vl)}reflect(t){return this.sub(vl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(di(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,A=this.z-t.z;return e*e+n*n+A*A}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let A=Math.sin(e)*t;return this.x=A*Math.sin(n),this.y=Math.cos(e)*t,this.z=A*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),A=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=A,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vl=new w,Ld=new An,Ni=class{constructor(t=new w(1/0,1/0,1/0),e=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,hn):hn.fromBufferAttribute(a,r),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),go.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),go.copy(n.boundingBox)),go.applyMatrix4(t.matrixWorld),this.union(go)}let A=t.children;for(let a=0,r=A.length;a<r;a++)this.expandByObject(A[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Mr),bo.subVectors(this.max,Mr),Ra.subVectors(t.a,Mr),ya.subVectors(t.b,Mr),Ia.subVectors(t.c,Mr),TA.subVectors(ya,Ra),SA.subVectors(Ia,ya),BA.subVectors(Ra,Ia);let e=[0,-TA.z,TA.y,0,-SA.z,SA.y,0,-BA.z,BA.y,TA.z,0,-TA.x,SA.z,0,-SA.x,BA.z,0,-BA.x,-TA.y,TA.x,0,-SA.y,SA.x,0,-BA.y,BA.x,0];return!Ol(e,Ra,ya,Ia,bo)||(e=[1,0,0,0,1,0,0,0,1],!Ol(e,Ra,ya,Ia,bo))?!1:(Ro.crossVectors(TA,SA),e=[Ro.x,Ro.y,Ro.z],Ol(e,Ra,ya,Ia,bo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Dn=[new w,new w,new w,new w,new w,new w,new w,new w],hn=new w,go=new Ni,Ra=new w,ya=new w,Ia=new w,TA=new w,SA=new w,BA=new w,Mr=new w,bo=new w,Ro=new w,QA=new w;function Ol(i,t,e,n,A){for(let a=0,r=i.length-3;a<=r;a+=3){QA.fromArray(i,a);let o=A.x*Math.abs(QA.x)+A.y*Math.abs(QA.y)+A.z*Math.abs(QA.z),s=t.dot(QA),l=e.dot(QA),c=n.dot(QA);if(Math.max(-Math.max(s,l,c),Math.min(s,l,c))>o)return!1}return!0}var e1=new Ni,Tr=new w,kl=new w,jA=class{constructor(t=new w,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):e1.setFromPoints(t).getCenter(n);let A=0;for(let a=0,r=t.length;a<r;a++)A=Math.max(A,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(A),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),A=(n-this.radius)*.5;this.center.addScaledVector(Tr,A/n),this.radius+=A}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add(kl)),this.expandByPoint(Tr.copy(t.center).sub(kl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Hn=new w,Fl=new w,yo=new w,gA=new w,wl=new w,Io=new w,Jl=new w,Or=class{constructor(t=new w,e=new w(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hn.copy(this.origin).addScaledVector(this.direction,e),Hn.distanceToSquared(t))}distanceSqToSegment(t,e,n,A){Fl.copy(t).add(e).multiplyScalar(.5),yo.copy(e).sub(t).normalize(),gA.copy(this.origin).sub(Fl);let a=t.distanceTo(e)*.5,r=-this.direction.dot(yo),o=gA.dot(this.direction),s=-gA.dot(yo),l=gA.lengthSq(),c=Math.abs(1-r*r),u,d,p,f;if(c>0)if(u=r*s-o,d=r*o-s,f=a*c,u>=0)if(d>=-f)if(d<=f){let x=1/c;u*=x,d*=x,p=u*(u+r*d+2*o)+d*(r*u+d+2*s)+l}else d=a,u=Math.max(0,-(r*d+o)),p=-u*u+d*(d+2*s)+l;else d=-a,u=Math.max(0,-(r*d+o)),p=-u*u+d*(d+2*s)+l;else d<=-f?(u=Math.max(0,-(-r*a+o)),d=u>0?-a:Math.min(Math.max(-a,-s),a),p=-u*u+d*(d+2*s)+l):d<=f?(u=0,d=Math.min(Math.max(-a,-s),a),p=d*(d+2*s)+l):(u=Math.max(0,-(r*a+o)),d=u>0?a:Math.min(Math.max(-a,-s),a),p=-u*u+d*(d+2*s)+l);else d=r>0?-a:a,u=Math.max(0,-(r*d+o)),p=-u*u+d*(d+2*s)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),A&&A.copy(Fl).addScaledVector(yo,d),p}intersectSphere(t,e){Hn.subVectors(t.center,this.origin);let n=Hn.dot(this.direction),A=Hn.dot(Hn)-n*n,a=t.radius*t.radius;if(A>a)return null;let r=Math.sqrt(a-A),o=n-r,s=n+r;return s<0?null:o<0?this.at(s,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,A,a,r,o,s,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,A=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,A=(t.min.x-d.x)*l),c>=0?(a=(t.min.y-d.y)*c,r=(t.max.y-d.y)*c):(a=(t.max.y-d.y)*c,r=(t.min.y-d.y)*c),n>r||a>A||((a>n||isNaN(n))&&(n=a),(r<A||isNaN(A))&&(A=r),u>=0?(o=(t.min.z-d.z)*u,s=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,s=(t.min.z-d.z)*u),n>s||o>A)||((o>n||n!==n)&&(n=o),(s<A||A!==A)&&(A=s),A<0)?null:this.at(n>=0?n:A,e)}intersectsBox(t){return this.intersectBox(t,Hn)!==null}intersectTriangle(t,e,n,A,a){wl.subVectors(e,t),Io.subVectors(n,t),Jl.crossVectors(wl,Io);let r=this.direction.dot(Jl),o;if(r>0){if(A)return null;o=1}else if(r<0)o=-1,r=-r;else return null;gA.subVectors(this.origin,t);let s=o*this.direction.dot(Io.crossVectors(gA,Io));if(s<0)return null;let l=o*this.direction.dot(wl.cross(gA));if(l<0||s+l>r)return null;let c=-o*gA.dot(Jl);return c<0?null:this.at(c/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class i{constructor(t,e,n,A,a,r,o,s,l,c,u,d,p,f,x,h){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,A,a,r,o,s,l,c,u,d,p,f,x,h)}set(t,e,n,A,a,r,o,s,l,c,u,d,p,f,x,h){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=A,m[1]=a,m[5]=r,m[9]=o,m[13]=s,m[2]=l,m[6]=c,m[10]=u,m[14]=d,m[3]=p,m[7]=f,m[11]=x,m[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,A=1/Ca.setFromMatrixColumn(t,0).length(),a=1/Ca.setFromMatrixColumn(t,1).length(),r=1/Ca.setFromMatrixColumn(t,2).length();return e[0]=n[0]*A,e[1]=n[1]*A,e[2]=n[2]*A,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,A=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),s=Math.cos(A),l=Math.sin(A),c=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){let d=r*c,p=r*u,f=o*c,x=o*u;e[0]=s*c,e[4]=-s*u,e[8]=l,e[1]=p+f*l,e[5]=d-x*l,e[9]=-o*s,e[2]=x-d*l,e[6]=f+p*l,e[10]=r*s}else if(t.order==="YXZ"){let d=s*c,p=s*u,f=l*c,x=l*u;e[0]=d+x*o,e[4]=f*o-p,e[8]=r*l,e[1]=r*u,e[5]=r*c,e[9]=-o,e[2]=p*o-f,e[6]=x+d*o,e[10]=r*s}else if(t.order==="ZXY"){let d=s*c,p=s*u,f=l*c,x=l*u;e[0]=d-x*o,e[4]=-r*u,e[8]=f+p*o,e[1]=p+f*o,e[5]=r*c,e[9]=x-d*o,e[2]=-r*l,e[6]=o,e[10]=r*s}else if(t.order==="ZYX"){let d=r*c,p=r*u,f=o*c,x=o*u;e[0]=s*c,e[4]=f*l-p,e[8]=d*l+x,e[1]=s*u,e[5]=x*l+d,e[9]=p*l-f,e[2]=-l,e[6]=o*s,e[10]=r*s}else if(t.order==="YZX"){let d=r*s,p=r*l,f=o*s,x=o*l;e[0]=s*c,e[4]=x-d*u,e[8]=f*u+p,e[1]=u,e[5]=r*c,e[9]=-o*c,e[2]=-l*c,e[6]=p*u+f,e[10]=d-x*u}else if(t.order==="XZY"){let d=r*s,p=r*l,f=o*s,x=o*l;e[0]=s*c,e[4]=-u,e[8]=l*c,e[1]=d*u+x,e[5]=r*c,e[9]=p*u-f,e[2]=f*u-p,e[6]=o*c,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(i1,t,n1)}lookAt(t,e,n){let A=this.elements;return Ji.subVectors(t,e),Ji.lengthSq()===0&&(Ji.z=1),Ji.normalize(),bA.crossVectors(n,Ji),bA.lengthSq()===0&&(Math.abs(n.z)===1?Ji.x+=1e-4:Ji.z+=1e-4,Ji.normalize(),bA.crossVectors(n,Ji)),bA.normalize(),Co.crossVectors(Ji,bA),A[0]=bA.x,A[4]=Co.x,A[8]=Ji.x,A[1]=bA.y,A[5]=Co.y,A[9]=Ji.y,A[2]=bA.z,A[6]=Co.z,A[10]=Ji.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,A=e.elements,a=this.elements,r=n[0],o=n[4],s=n[8],l=n[12],c=n[1],u=n[5],d=n[9],p=n[13],f=n[2],x=n[6],h=n[10],m=n[14],M=n[3],U=n[7],E=n[11],C=n[15],b=A[0],R=A[4],K=A[8],T=A[12],g=A[1],I=A[5],S=A[9],O=A[13],F=A[2],tt=A[6],P=A[10],At=A[14],L=A[3],ct=A[7],W=A[11],pt=A[15];return a[0]=r*b+o*g+s*F+l*L,a[4]=r*R+o*I+s*tt+l*ct,a[8]=r*K+o*S+s*P+l*W,a[12]=r*T+o*O+s*At+l*pt,a[1]=c*b+u*g+d*F+p*L,a[5]=c*R+u*I+d*tt+p*ct,a[9]=c*K+u*S+d*P+p*W,a[13]=c*T+u*O+d*At+p*pt,a[2]=f*b+x*g+h*F+m*L,a[6]=f*R+x*I+h*tt+m*ct,a[10]=f*K+x*S+h*P+m*W,a[14]=f*T+x*O+h*At+m*pt,a[3]=M*b+U*g+E*F+C*L,a[7]=M*R+U*I+E*tt+C*ct,a[11]=M*K+U*S+E*P+C*W,a[15]=M*T+U*O+E*At+C*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],A=t[8],a=t[12],r=t[1],o=t[5],s=t[9],l=t[13],c=t[2],u=t[6],d=t[10],p=t[14],f=t[3],x=t[7],h=t[11],m=t[15];return f*(+a*s*u-A*l*u-a*o*d+n*l*d+A*o*p-n*s*p)+x*(+e*s*p-e*l*d+a*r*d-A*r*p+A*l*c-a*s*c)+h*(+e*l*u-e*o*p-a*r*u+n*r*p+a*o*c-n*l*c)+m*(-A*o*c-e*s*u+e*o*d+A*r*u-n*r*d+n*s*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let A=this.elements;return t.isVector3?(A[12]=t.x,A[13]=t.y,A[14]=t.z):(A[12]=t,A[13]=e,A[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],A=t[2],a=t[3],r=t[4],o=t[5],s=t[6],l=t[7],c=t[8],u=t[9],d=t[10],p=t[11],f=t[12],x=t[13],h=t[14],m=t[15],M=u*h*l-x*d*l+x*s*p-o*h*p-u*s*m+o*d*m,U=f*d*l-c*h*l-f*s*p+r*h*p+c*s*m-r*d*m,E=c*x*l-f*u*l+f*o*p-r*x*p-c*o*m+r*u*m,C=f*u*s-c*x*s-f*o*d+r*x*d+c*o*h-r*u*h,b=e*M+n*U+A*E+a*C;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/b;return t[0]=M*R,t[1]=(x*d*a-u*h*a-x*A*p+n*h*p+u*A*m-n*d*m)*R,t[2]=(o*h*a-x*s*a+x*A*l-n*h*l-o*A*m+n*s*m)*R,t[3]=(u*s*a-o*d*a-u*A*l+n*d*l+o*A*p-n*s*p)*R,t[4]=U*R,t[5]=(c*h*a-f*d*a+f*A*p-e*h*p-c*A*m+e*d*m)*R,t[6]=(f*s*a-r*h*a-f*A*l+e*h*l+r*A*m-e*s*m)*R,t[7]=(r*d*a-c*s*a+c*A*l-e*d*l-r*A*p+e*s*p)*R,t[8]=E*R,t[9]=(f*u*a-c*x*a-f*n*p+e*x*p+c*n*m-e*u*m)*R,t[10]=(r*x*a-f*o*a+f*n*l-e*x*l-r*n*m+e*o*m)*R,t[11]=(c*o*a-r*u*a-c*n*l+e*u*l+r*n*p-e*o*p)*R,t[12]=C*R,t[13]=(c*x*A-f*u*A+f*n*d-e*x*d-c*n*h+e*u*h)*R,t[14]=(f*o*A-r*x*A-f*n*s+e*x*s+r*n*h-e*o*h)*R,t[15]=(r*u*A-c*o*A+c*n*s-e*u*s-r*n*d+e*o*d)*R,this}scale(t){let e=this.elements,n=t.x,A=t.y,a=t.z;return e[0]*=n,e[4]*=A,e[8]*=a,e[1]*=n,e[5]*=A,e[9]*=a,e[2]*=n,e[6]*=A,e[10]*=a,e[3]*=n,e[7]*=A,e[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],A=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,A))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),A=Math.sin(e),a=1-n,r=t.x,o=t.y,s=t.z,l=a*r,c=a*o;return this.set(l*r+n,l*o-A*s,l*s+A*o,0,l*o+A*s,c*o+n,c*s-A*r,0,l*s-A*o,c*s+A*r,a*s*s+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,A,a,r){return this.set(1,n,a,0,t,1,r,0,e,A,1,0,0,0,0,1),this}compose(t,e,n){let A=this.elements,a=e._x,r=e._y,o=e._z,s=e._w,l=a+a,c=r+r,u=o+o,d=a*l,p=a*c,f=a*u,x=r*c,h=r*u,m=o*u,M=s*l,U=s*c,E=s*u,C=n.x,b=n.y,R=n.z;return A[0]=(1-(x+m))*C,A[1]=(p+E)*C,A[2]=(f-U)*C,A[3]=0,A[4]=(p-E)*b,A[5]=(1-(d+m))*b,A[6]=(h+M)*b,A[7]=0,A[8]=(f+U)*R,A[9]=(h-M)*R,A[10]=(1-(d+x))*R,A[11]=0,A[12]=t.x,A[13]=t.y,A[14]=t.z,A[15]=1,this}decompose(t,e,n){let A=this.elements,a=Ca.set(A[0],A[1],A[2]).length(),r=Ca.set(A[4],A[5],A[6]).length(),o=Ca.set(A[8],A[9],A[10]).length();this.determinant()<0&&(a=-a),t.x=A[12],t.y=A[13],t.z=A[14],mn.copy(this);let l=1/a,c=1/r,u=1/o;return mn.elements[0]*=l,mn.elements[1]*=l,mn.elements[2]*=l,mn.elements[4]*=c,mn.elements[5]*=c,mn.elements[6]*=c,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,e.setFromRotationMatrix(mn),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,A,a,r,o=iA){let s=this.elements,l=2*a/(e-t),c=2*a/(n-A),u=(e+t)/(e-t),d=(n+A)/(n-A),p,f;if(o===iA)p=-(r+a)/(r-a),f=-2*r*a/(r-a);else if(o===ns)p=-r/(r-a),f=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return s[0]=l,s[4]=0,s[8]=u,s[12]=0,s[1]=0,s[5]=c,s[9]=d,s[13]=0,s[2]=0,s[6]=0,s[10]=p,s[14]=f,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(t,e,n,A,a,r,o=iA){let s=this.elements,l=1/(e-t),c=1/(n-A),u=1/(r-a),d=(e+t)*l,p=(n+A)*c,f,x;if(o===iA)f=(r+a)*u,x=-2*u;else if(o===ns)f=a*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return s[0]=2*l,s[4]=0,s[8]=0,s[12]=-d,s[1]=0,s[5]=2*c,s[9]=0,s[13]=-p,s[2]=0,s[6]=0,s[10]=x,s[14]=-f,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let A=0;A<16;A++)if(e[A]!==n[A])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ca=new w,mn=new de,i1=new w(0,0,0),n1=new w(1,1,1),bA=new w,Co=new w,Ji=new w,Bd=new de,Qd=new An,an=class i{constructor(t=0,e=0,n=0,A=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=A}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,A=this._order){return this._x=t,this._y=e,this._z=n,this._order=A,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let A=t.elements,a=A[0],r=A[4],o=A[8],s=A[1],l=A[5],c=A[9],u=A[2],d=A[6],p=A[10];switch(e){case"XYZ":this._y=Math.asin(di(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-di(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(s,l)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(di(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(s,a));break;case"ZYX":this._y=Math.asin(-di(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(s,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(di(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-di(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qd.setFromEuler(this),this.setFromQuaternion(Qd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},A1=0,zd=new w,Ka=new An,_n=new de,Ko=new w,Sr=new w,a1=new w,r1=new An,Wd=new w(1,0,0),Pd=new w(0,1,0),Yd=new w(0,0,1),Zd={type:"added"},o1={type:"removed"},qa={type:"childadded",child:null},Ll={type:"childremoved",child:null},Ze=class i extends GA{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:A1++}),this.uuid=aa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new w,e=new an,n=new An,A=new w(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:A},modelViewMatrix:{value:new de},normalMatrix:{value:new ae}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ka.setFromAxisAngle(t,e),this.quaternion.multiply(Ka),this}rotateOnWorldAxis(t,e){return Ka.setFromAxisAngle(t,e),this.quaternion.premultiply(Ka),this}rotateX(t){return this.rotateOnAxis(Wd,t)}rotateY(t){return this.rotateOnAxis(Pd,t)}rotateZ(t){return this.rotateOnAxis(Yd,t)}translateOnAxis(t,e){return zd.copy(t).applyQuaternion(this.quaternion),this.position.add(zd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wd,t)}translateY(t){return this.translateOnAxis(Pd,t)}translateZ(t){return this.translateOnAxis(Yd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ko.copy(t):Ko.set(t,e,n);let A=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(Sr,Ko,this.up):_n.lookAt(Ko,Sr,this.up),this.quaternion.setFromRotationMatrix(_n),A&&(_n.extractRotation(A.matrixWorld),Ka.setFromRotationMatrix(_n),this.quaternion.premultiply(Ka.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zd),qa.child=t,this.dispatchEvent(qa),qa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(o1),Ll.child=t,this.dispatchEvent(Ll),Ll.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_n.multiply(t.parent.matrixWorld)),t.applyMatrix4(_n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zd),qa.child=t,this.dispatchEvent(qa),qa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,A=this.children.length;n<A;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let A=this.children;for(let a=0,r=A.length;a<r;a++)A[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,t,a1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,r1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,A=e.length;n<A;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,A=e.length;n<A;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,A=e.length;n<A;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let A=this.children;for(let a=0,r=A.length;a<r;a++)A[a].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let A={};A.uuid=this.uuid,A.type=this.type,this.name!==""&&(A.name=this.name),this.castShadow===!0&&(A.castShadow=!0),this.receiveShadow===!0&&(A.receiveShadow=!0),this.visible===!1&&(A.visible=!1),this.frustumCulled===!1&&(A.frustumCulled=!1),this.renderOrder!==0&&(A.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(A.userData=this.userData),A.layers=this.layers.mask,A.matrix=this.matrix.toArray(),A.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(A.matrixAutoUpdate=!1),this.isInstancedMesh&&(A.type="InstancedMesh",A.count=this.count,A.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(A.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(A.type="BatchedMesh",A.perObjectFrustumCulled=this.perObjectFrustumCulled,A.sortObjects=this.sortObjects,A.drawRanges=this._drawRanges,A.reservedRanges=this._reservedRanges,A.visibility=this._visibility,A.active=this._active,A.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),A.maxInstanceCount=this._maxInstanceCount,A.maxVertexCount=this._maxVertexCount,A.maxIndexCount=this._maxIndexCount,A.geometryInitialized=this._geometryInitialized,A.geometryCount=this._geometryCount,A.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(A.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(A.boundingSphere={center:A.boundingSphere.center.toArray(),radius:A.boundingSphere.radius}),this.boundingBox!==null&&(A.boundingBox={min:A.boundingBox.min.toArray(),max:A.boundingBox.max.toArray()}));function a(o,s){return o[s.uuid]===void 0&&(o[s.uuid]=s.toJSON(t)),s.uuid}if(this.isScene)this.background&&(this.background.isColor?A.background=this.background.toJSON():this.background.isTexture&&(A.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(A.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){A.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let s=o.shapes;if(Array.isArray(s))for(let l=0,c=s.length;l<c;l++){let u=s[l];a(t.shapes,u)}else a(t.shapes,s)}}if(this.isSkinnedMesh&&(A.bindMode=this.bindMode,A.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),A.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let s=0,l=this.material.length;s<l;s++)o.push(a(t.materials,this.material[s]));A.material=o}else A.material=a(t.materials,this.material);if(this.children.length>0){A.children=[];for(let o=0;o<this.children.length;o++)A.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){A.animations=[];for(let o=0;o<this.animations.length;o++){let s=this.animations[o];A.animations.push(a(t.animations,s))}}if(e){let o=r(t.geometries),s=r(t.materials),l=r(t.textures),c=r(t.images),u=r(t.shapes),d=r(t.skeletons),p=r(t.animations),f=r(t.nodes);o.length>0&&(n.geometries=o),s.length>0&&(n.materials=s),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=A,n;function r(o){let s=[];for(let l in o){let c=o[l];delete c.metadata,s.push(c)}return s}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let A=t.children[n];this.add(A.clone())}return this}};Ze.DEFAULT_UP=new w(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xn=new w,$n=new w,Bl=new w,tA=new w,Ga=new w,ja=new w,Xd=new w,Ql=new w,zl=new w,Wl=new w,Pl=new Oe,Yl=new Oe,Zl=new Oe,DA=class i{constructor(t=new w,e=new w,n=new w){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,A){A.subVectors(n,e),xn.subVectors(t,e),A.cross(xn);let a=A.lengthSq();return a>0?A.multiplyScalar(1/Math.sqrt(a)):A.set(0,0,0)}static getBarycoord(t,e,n,A,a){xn.subVectors(A,e),$n.subVectors(n,e),Bl.subVectors(t,e);let r=xn.dot(xn),o=xn.dot($n),s=xn.dot(Bl),l=$n.dot($n),c=$n.dot(Bl),u=r*l-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,p=(l*s-o*c)*d,f=(r*c-o*s)*d;return a.set(1-p-f,f,p)}static containsPoint(t,e,n,A){return this.getBarycoord(t,e,n,A,tA)===null?!1:tA.x>=0&&tA.y>=0&&tA.x+tA.y<=1}static getInterpolation(t,e,n,A,a,r,o,s){return this.getBarycoord(t,e,n,A,tA)===null?(s.x=0,s.y=0,"z"in s&&(s.z=0),"w"in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(a,tA.x),s.addScaledVector(r,tA.y),s.addScaledVector(o,tA.z),s)}static getInterpolatedAttribute(t,e,n,A,a,r){return Pl.setScalar(0),Yl.setScalar(0),Zl.setScalar(0),Pl.fromBufferAttribute(t,e),Yl.fromBufferAttribute(t,n),Zl.fromBufferAttribute(t,A),r.setScalar(0),r.addScaledVector(Pl,a.x),r.addScaledVector(Yl,a.y),r.addScaledVector(Zl,a.z),r}static isFrontFacing(t,e,n,A){return xn.subVectors(n,e),$n.subVectors(t,e),xn.cross($n).dot(A)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,A){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[A]),this}setFromAttributeAndIndices(t,e,n,A){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,A),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),xn.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,A,a){return i.getInterpolation(t,this.a,this.b,this.c,e,n,A,a)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,A=this.b,a=this.c,r,o;Ga.subVectors(A,n),ja.subVectors(a,n),Ql.subVectors(t,n);let s=Ga.dot(Ql),l=ja.dot(Ql);if(s<=0&&l<=0)return e.copy(n);zl.subVectors(t,A);let c=Ga.dot(zl),u=ja.dot(zl);if(c>=0&&u<=c)return e.copy(A);let d=s*u-c*l;if(d<=0&&s>=0&&c<=0)return r=s/(s-c),e.copy(n).addScaledVector(Ga,r);Wl.subVectors(t,a);let p=Ga.dot(Wl),f=ja.dot(Wl);if(f>=0&&p<=f)return e.copy(a);let x=p*l-s*f;if(x<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(n).addScaledVector(ja,o);let h=c*f-p*u;if(h<=0&&u-c>=0&&p-f>=0)return Xd.subVectors(a,A),o=(u-c)/(u-c+(p-f)),e.copy(A).addScaledVector(Xd,o);let m=1/(h+x+d);return r=x*m,o=d*m,e.copy(n).addScaledVector(Ga,r).addScaledVector(ja,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},RA={h:0,s:0,l:0},qo={h:0,s:0,l:0};function Xl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let A=t;A&&A.isColor?this.copy(A):typeof A=="number"?this.setHex(A):typeof A=="string"&&this.setStyle(A)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ri){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,A=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.toWorkingColorSpace(this,A),this}setHSL(t,e,n,A=Me.workingColorSpace){if(t=Ju(t,1),e=di(e,0,1),n=di(n,0,1),e===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=Xl(r,a,t+1/3),this.g=Xl(r,a,t),this.b=Xl(r,a,t-1/3)}return Me.toWorkingColorSpace(this,A),this}setStyle(t,e=ri){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let A;if(A=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=A[1],o=A[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(A=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=A[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ri){let n=$f[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=nA(t.r),this.g=nA(t.g),this.b=nA(t.b),this}copyLinearToSRGB(t){return this.r=Qa(t.r),this.g=Qa(t.g),this.b=Qa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ri){return Me.fromWorkingColorSpace(Ei.copy(this),t),Math.round(di(Ei.r*255,0,255))*65536+Math.round(di(Ei.g*255,0,255))*256+Math.round(di(Ei.b*255,0,255))}getHexString(t=ri){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.fromWorkingColorSpace(Ei.copy(this),e);let n=Ei.r,A=Ei.g,a=Ei.b,r=Math.max(n,A,a),o=Math.min(n,A,a),s,l,c=(o+r)/2;if(o===r)s=0,l=0;else{let u=r-o;switch(l=c<=.5?u/(r+o):u/(2-r-o),r){case n:s=(A-a)/u+(A<a?6:0);break;case A:s=(a-n)/u+2;break;case a:s=(n-A)/u+4;break}s/=6}return t.h=s,t.s=l,t.l=c,t}getRGB(t,e=Me.workingColorSpace){return Me.fromWorkingColorSpace(Ei.copy(this),e),t.r=Ei.r,t.g=Ei.g,t.b=Ei.b,t}getStyle(t=ri){Me.fromWorkingColorSpace(Ei.copy(this),t);let e=Ei.r,n=Ei.g,A=Ei.b;return t!==ri?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${A.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(A*255)})`}offsetHSL(t,e,n){return this.getHSL(RA),this.setHSL(RA.h+t,RA.s+e,RA.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(RA),t.getHSL(qo);let n=Kr(RA.h,qo.h,e),A=Kr(RA.s,qo.s,e),a=Kr(RA.l,qo.l,e);return this.setHSL(n,A,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,A=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*A,this.g=a[1]*e+a[4]*n+a[7]*A,this.b=a[2]*e+a[5]*n+a[8]*A,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ei=new Pt;Pt.NAMES=$f;var s1=0,Tn=class extends GA{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=aa(),this.name="",this.blending=La,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lc,this.blendDst=cc,this.blendEquation=XA,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=Wa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ga,this.stencilZFail=ga,this.stencilZPass=ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let A=this[e];if(A===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}A&&A.isColor?A.set(n):A&&A.isVector3&&n&&n.isVector3?A.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==La&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lc&&(n.blendSrc=this.blendSrc),this.blendDst!==cc&&(n.blendDst=this.blendDst),this.blendEquation!==XA&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ga&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ga&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ga&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function A(a){let r=[];for(let o in a){let s=a[o];delete s.metadata,r.push(s)}return r}if(e){let a=A(t.textures),r=A(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let A=e.length;n=new Array(A);for(let a=0;a!==A;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ci=class extends Tn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Ns,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var De=new w,Go=new bt,Ye=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jd,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let A=0,a=this.itemSize;A<a;A++)this.array[t+A]=e.array[n+A];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Go.fromBufferAttribute(this,e),Go.applyMatrix3(t),this.setXY(e,Go.x,Go.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Fa(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ri(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fa(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ri(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fa(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ri(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fa(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ri(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fa(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ri(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ri(e,this.array),n=Ri(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,A){return t*=this.itemSize,this.normalized&&(e=Ri(e,this.array),n=Ri(n,this.array),A=Ri(A,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=A,this}setXYZW(t,e,n,A,a){return t*=this.itemSize,this.normalized&&(e=Ri(e,this.array),n=Ri(n,this.array),A=Ri(A,this.array),a=Ri(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=A,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jd&&(t.usage=this.usage),t}};var rs=class extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var os=class extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Yt=class extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},l1=0,en=new de,Dl=new Ze,Va=new w,Li=new Ni,gr=new Ni,ai=new w,fe=class i extends GA{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=aa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_f(t)?os:rs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new ae().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}let A=this.attributes.tangent;return A!==void 0&&(A.transformDirection(t),A.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,n){return en.makeTranslation(t,e,n),this.applyMatrix4(en),this}scale(t,e,n){return en.makeScale(t,e,n),this.applyMatrix4(en),this}lookAt(t){return Dl.lookAt(t),Dl.updateMatrix(),this.applyMatrix4(Dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Va).negate(),this.translate(Va.x,Va.y,Va.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let A=0,a=t.length;A<a;A++){let r=t[A];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Yt(n,3))}else{for(let n=0,A=e.count;n<A;n++){let a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,A=e.length;n<A;n++){let a=e[n];Li.setFromBufferAttribute(a),this.morphTargetsRelative?(ai.addVectors(this.boundingBox.min,Li.min),this.boundingBox.expandByPoint(ai),ai.addVectors(this.boundingBox.max,Li.max),this.boundingBox.expandByPoint(ai)):(this.boundingBox.expandByPoint(Li.min),this.boundingBox.expandByPoint(Li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jA);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(t){let n=this.boundingSphere.center;if(Li.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){let o=e[a];gr.setFromBufferAttribute(o),this.morphTargetsRelative?(ai.addVectors(Li.min,gr.min),Li.expandByPoint(ai),ai.addVectors(Li.max,gr.max),Li.expandByPoint(ai)):(Li.expandByPoint(gr.min),Li.expandByPoint(gr.max))}Li.getCenter(n);let A=0;for(let a=0,r=t.count;a<r;a++)ai.fromBufferAttribute(t,a),A=Math.max(A,n.distanceToSquared(ai));if(e)for(let a=0,r=e.length;a<r;a++){let o=e[a],s=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)ai.fromBufferAttribute(o,l),s&&(Va.fromBufferAttribute(t,l),ai.add(Va)),A=Math.max(A,n.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(A),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,A=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),o=[],s=[];for(let K=0;K<n.count;K++)o[K]=new w,s[K]=new w;let l=new w,c=new w,u=new w,d=new bt,p=new bt,f=new bt,x=new w,h=new w;function m(K,T,g){l.fromBufferAttribute(n,K),c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,g),d.fromBufferAttribute(a,K),p.fromBufferAttribute(a,T),f.fromBufferAttribute(a,g),c.sub(l),u.sub(l),p.sub(d),f.sub(d);let I=1/(p.x*f.y-f.x*p.y);isFinite(I)&&(x.copy(c).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(I),h.copy(u).multiplyScalar(p.x).addScaledVector(c,-f.x).multiplyScalar(I),o[K].add(x),o[T].add(x),o[g].add(x),s[K].add(h),s[T].add(h),s[g].add(h))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let K=0,T=M.length;K<T;++K){let g=M[K],I=g.start,S=g.count;for(let O=I,F=I+S;O<F;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let U=new w,E=new w,C=new w,b=new w;function R(K){C.fromBufferAttribute(A,K),b.copy(C);let T=o[K];U.copy(T),U.sub(C.multiplyScalar(C.dot(T))).normalize(),E.crossVectors(b,T);let I=E.dot(s[K])<0?-1:1;r.setXYZW(K,U.x,U.y,U.z,I)}for(let K=0,T=M.length;K<T;++K){let g=M[K],I=g.start,S=g.count;for(let O=I,F=I+S;O<F;O+=3)R(t.getX(O+0)),R(t.getX(O+1)),R(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let A=new w,a=new w,r=new w,o=new w,s=new w,l=new w,c=new w,u=new w;if(t)for(let d=0,p=t.count;d<p;d+=3){let f=t.getX(d+0),x=t.getX(d+1),h=t.getX(d+2);A.fromBufferAttribute(e,f),a.fromBufferAttribute(e,x),r.fromBufferAttribute(e,h),c.subVectors(r,a),u.subVectors(A,a),c.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,x),l.fromBufferAttribute(n,h),o.add(c),s.add(c),l.add(c),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(x,s.x,s.y,s.z),n.setXYZ(h,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)A.fromBufferAttribute(e,d+0),a.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,a),u.subVectors(A,a),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ai.fromBufferAttribute(t,e),ai.normalize(),t.setXYZ(e,ai.x,ai.y,ai.z)}toNonIndexed(){function t(o,s){let l=o.array,c=o.itemSize,u=o.normalized,d=new l.constructor(s.length*c),p=0,f=0;for(let x=0,h=s.length;x<h;x++){o.isInterleavedBufferAttribute?p=s[x]*o.data.stride+o.offset:p=s[x]*c;for(let m=0;m<c;m++)d[f++]=l[p++]}return new Ye(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,A=this.attributes;for(let o in A){let s=A[o],l=t(s,n);e.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let s=[],l=a[o];for(let c=0,u=l.length;c<u;c++){let d=l[c],p=t(d,n);s.push(p)}e.morphAttributes[o]=s}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,s=r.length;o<s;o++){let l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let s=this.parameters;for(let l in s)s[l]!==void 0&&(t[l]=s[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let s in n){let l=n[s];t.data.attributes[s]=l.toJSON(t.data)}let A={},a=!1;for(let s in this.morphAttributes){let l=this.morphAttributes[s],c=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];c.push(p.toJSON(t.data))}c.length>0&&(A[s]=c,a=!0)}a&&(t.data.morphAttributes=A,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let A=t.attributes;for(let l in A){let c=A[l];this.setAttribute(l,c.clone(e))}let a=t.morphAttributes;for(let l in a){let c=[],u=a[l];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,c=r.length;l<c;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=t.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dd=new de,zA=new Or,jo=new jA,Hd=new w,Vo=new w,No=new w,vo=new w,Hl=new w,Oo=new w,_d=new w,ko=new w,ee=class extends Ze{constructor(t=new fe,e=new Ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let A=e[n[0]];if(A!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=A.length;a<r;a++){let o=A[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){let n=this.geometry,A=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(A,t);let o=this.morphTargetInfluences;if(a&&o){Oo.set(0,0,0);for(let s=0,l=a.length;s<l;s++){let c=o[s],u=a[s];c!==0&&(Hl.fromBufferAttribute(u,t),r?Oo.addScaledVector(Hl,c):Oo.addScaledVector(Hl.sub(e),c))}e.add(Oo)}return e}raycast(t,e){let n=this.geometry,A=this.material,a=this.matrixWorld;A!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(a),zA.copy(t.ray).recast(t.near),!(jo.containsPoint(zA.origin)===!1&&(zA.intersectSphere(jo,Hd)===null||zA.origin.distanceToSquared(Hd)>(t.far-t.near)**2))&&(Dd.copy(a).invert(),zA.copy(t.ray).applyMatrix4(Dd),!(n.boundingBox!==null&&zA.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zA)))}_computeIntersections(t,e,n){let A,a=this.geometry,r=this.material,o=a.index,s=a.attributes.position,l=a.attributes.uv,c=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let f=0,x=d.length;f<x;f++){let h=d[f],m=r[h.materialIndex],M=Math.max(h.start,p.start),U=Math.min(o.count,Math.min(h.start+h.count,p.start+p.count));for(let E=M,C=U;E<C;E+=3){let b=o.getX(E),R=o.getX(E+1),K=o.getX(E+2);A=Fo(this,m,t,n,l,c,u,b,R,K),A&&(A.faceIndex=Math.floor(E/3),A.face.materialIndex=h.materialIndex,e.push(A))}}else{let f=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let h=f,m=x;h<m;h+=3){let M=o.getX(h),U=o.getX(h+1),E=o.getX(h+2);A=Fo(this,r,t,n,l,c,u,M,U,E),A&&(A.faceIndex=Math.floor(h/3),e.push(A))}}else if(s!==void 0)if(Array.isArray(r))for(let f=0,x=d.length;f<x;f++){let h=d[f],m=r[h.materialIndex],M=Math.max(h.start,p.start),U=Math.min(s.count,Math.min(h.start+h.count,p.start+p.count));for(let E=M,C=U;E<C;E+=3){let b=E,R=E+1,K=E+2;A=Fo(this,m,t,n,l,c,u,b,R,K),A&&(A.faceIndex=Math.floor(E/3),A.face.materialIndex=h.materialIndex,e.push(A))}}else{let f=Math.max(0,p.start),x=Math.min(s.count,p.start+p.count);for(let h=f,m=x;h<m;h+=3){let M=h,U=h+1,E=h+2;A=Fo(this,r,t,n,l,c,u,M,U,E),A&&(A.faceIndex=Math.floor(h/3),e.push(A))}}}};function c1(i,t,e,n,A,a,r,o){let s;if(t.side===Mi?s=n.intersectTriangle(r,a,A,!0,o):s=n.intersectTriangle(A,a,r,t.side===Nn,o),s===null)return null;ko.copy(o),ko.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ko);return l<e.near||l>e.far?null:{distance:l,point:ko.clone(),object:i}}function Fo(i,t,e,n,A,a,r,o,s,l){i.getVertexPosition(o,Vo),i.getVertexPosition(s,No),i.getVertexPosition(l,vo);let c=c1(i,t,e,n,Vo,No,vo,_d);if(c){let u=new w;DA.getBarycoord(_d,Vo,No,vo,u),A&&(c.uv=DA.getInterpolatedAttribute(A,o,s,l,u,new bt)),a&&(c.uv1=DA.getInterpolatedAttribute(a,o,s,l,u,new bt)),r&&(c.normal=DA.getInterpolatedAttribute(r,o,s,l,u,new w),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:s,c:l,normal:new w,materialIndex:0};DA.getNormal(Vo,No,vo,d.normal),c.face=d,c.barycoord=u}return c}var Be=class i extends fe{constructor(t=1,e=1,n=1,A=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:A,heightSegments:a,depthSegments:r};let o=this;A=Math.floor(A),a=Math.floor(a),r=Math.floor(r);let s=[],l=[],c=[],u=[],d=0,p=0;f("z","y","x",-1,-1,n,e,t,r,a,0),f("z","y","x",1,-1,n,e,-t,r,a,1),f("x","z","y",1,1,t,n,e,A,r,2),f("x","z","y",1,-1,t,n,-e,A,r,3),f("x","y","z",1,-1,t,e,n,A,a,4),f("x","y","z",-1,-1,t,e,-n,A,a,5),this.setIndex(s),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(u,2));function f(x,h,m,M,U,E,C,b,R,K,T){let g=E/R,I=C/K,S=E/2,O=C/2,F=b/2,tt=R+1,P=K+1,At=0,L=0,ct=new w;for(let W=0;W<P;W++){let pt=W*I-O;for(let ht=0;ht<tt;ht++){let ft=ht*g-S;ct[x]=ft*M,ct[h]=pt*U,ct[m]=F,l.push(ct.x,ct.y,ct.z),ct[x]=0,ct[h]=0,ct[m]=b>0?1:-1,c.push(ct.x,ct.y,ct.z),u.push(ht/R),u.push(1-W/K),At+=1}}for(let W=0;W<K;W++)for(let pt=0;pt<R;pt++){let ht=d+pt+tt*W,ft=d+pt+tt*(W+1),Y=d+(pt+1)+tt*(W+1),ot=d+(pt+1)+tt*W;s.push(ht,ft,ot),s.push(ft,Y,ot),L+=6}o.addGroup(p,L,T),p+=L,d+=At}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Da(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let A=i[e][n];A&&(A.isColor||A.isMatrix3||A.isMatrix4||A.isVector2||A.isVector3||A.isVector4||A.isTexture||A.isQuaternion)?A.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=A.clone():Array.isArray(A)?t[e][n]=A.slice():t[e][n]=A}}return t}function yi(i){let t={};for(let e=0;e<i.length;e++){let n=Da(i[e]);for(let A in n)t[A]=n[A]}return t}function u1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function th(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var Fs={clone:Da,merge:yi},p1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ti=class extends Tn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=p1,this.fragmentShader=d1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Da(t.uniforms),this.uniformsGroups=u1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let A in this.uniforms){let r=this.uniforms[A].value;r&&r.isTexture?e.uniforms[A]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[A]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[A]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[A]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[A]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[A]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[A]={type:"m4",value:r.toArray()}:e.uniforms[A]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let A in this.extensions)this.extensions[A]===!0&&(n[A]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ss=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=iA}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yA=new w,$d=new bt,tf=new bt,fi=class extends ss{constructor(t=50,e=1,n=.1,A=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=A,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(Cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yA.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yA.x,yA.y).multiplyScalar(-t/yA.z),yA.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yA.x,yA.y).multiplyScalar(-t/yA.z)}getViewSize(t,e){return this.getViewBounds(t,$d,tf),e.subVectors(tf,$d)}setViewOffset(t,e,n,A,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=A,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cr*.5*this.fov)/this.zoom,n=2*e,A=this.aspect*n,a=-.5*A,r=this.view;if(this.view!==null&&this.view.enabled){let s=r.fullWidth,l=r.fullHeight;a+=r.offsetX*A/s,e-=r.offsetY*n/l,A*=r.width/s,n*=r.height/l}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+A,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Na=-90,va=1,Hc=class extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let A=new fi(Na,va,t,e);A.layers=this.layers,this.add(A);let a=new fi(Na,va,t,e);a.layers=this.layers,this.add(a);let r=new fi(Na,va,t,e);r.layers=this.layers,this.add(r);let o=new fi(Na,va,t,e);o.layers=this.layers,this.add(o);let s=new fi(Na,va,t,e);s.layers=this.layers,this.add(s);let l=new fi(Na,va,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,A,a,r,o,s]=e;for(let l of e)this.remove(l);if(t===iA)n.up.set(0,1,0),n.lookAt(1,0,0),A.up.set(0,1,0),A.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(t===ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),A.up.set(0,-1,0),A.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:A}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,s,l,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,A),t.render(e,a),t.setRenderTarget(n,1,A),t.render(e,r),t.setRenderTarget(n,2,A),t.render(e,o),t.setRenderTarget(n,3,A),t.render(e,s),t.setRenderTarget(n,4,A),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,A),t.render(e,c),t.setRenderTarget(u,d,p),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},ls=class extends Ii{constructor(t,e,n,A,a,r,o,s,l,c){t=t!==void 0?t:[],e=e!==void 0?e:Pa,super(t,e,n,A,a,r,o,s,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_c=class extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},A=[n,n,n,n,n,n];this.texture=new ls(A,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:jn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},A=new Be(5,5,5),a=new Ti({name:"CubemapFromEquirect",uniforms:Da(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mi,blending:CA});a.uniforms.tEquirect.value=e;let r=new ee(A,a),o=e.minFilter;return e.minFilter===$A&&(e.minFilter=jn),new Hc(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,A){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,A);t.setRenderTarget(a)}},_l=new w,f1=new w,h1=new ae,Un=class{constructor(t=new w(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,A){return this.normal.set(t,e,n),this.constant=A,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let A=_l.subVectors(n,e).cross(f1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(A,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(_l),A=this.normal.dot(n);if(A===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/A;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||h1.getNormalMatrix(t),A=this.coplanarPoint(_l).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-A.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},WA=new jA,wo=new w,Fr=class{constructor(t=new Un,e=new Un,n=new Un,A=new Un,a=new Un,r=new Un){this.planes=[t,e,n,A,a,r]}set(t,e,n,A,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(A),o[4].copy(a),o[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=iA){let n=this.planes,A=t.elements,a=A[0],r=A[1],o=A[2],s=A[3],l=A[4],c=A[5],u=A[6],d=A[7],p=A[8],f=A[9],x=A[10],h=A[11],m=A[12],M=A[13],U=A[14],E=A[15];if(n[0].setComponents(s-a,d-l,h-p,E-m).normalize(),n[1].setComponents(s+a,d+l,h+p,E+m).normalize(),n[2].setComponents(s+r,d+c,h+f,E+M).normalize(),n[3].setComponents(s-r,d-c,h-f,E-M).normalize(),n[4].setComponents(s-o,d-u,h-x,E-U).normalize(),e===iA)n[5].setComponents(s+o,d+u,h+x,E+U).normalize();else if(e===ns)n[5].setComponents(o,u,x,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),WA.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),WA.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(WA)}intersectsSprite(t){return WA.center.set(0,0,0),WA.radius=.7071067811865476,WA.applyMatrix4(t.matrixWorld),this.intersectsSphere(WA)}intersectsSphere(t){let e=this.planes,n=t.center,A=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<A)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let A=e[n];if(wo.x=A.normal.x>0?t.max.x:t.min.x,wo.y=A.normal.y>0?t.max.y:t.min.y,wo.z=A.normal.z>0?t.max.z:t.min.z,A.distanceToPoint(wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function eh(){let i=null,t=!1,e=null,n=null;function A(a,r){e(a,r),n=i.requestAnimationFrame(A)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(A),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function m1(i){let t=new WeakMap;function e(o,s){let l=o.array,c=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(s,d),i.bufferData(s,l,c),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,s,l){let c=s.array,u=s.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,c);else{u.sort((p,f)=>p.start-f.start);let d=0;for(let p=1;p<u.length;p++){let f=u[d],x=u[p];x.start<=f.start+f.count+1?f.count=Math.max(f.count,x.start+x.count-f.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,f=u.length;p<f;p++){let x=u[p];i.bufferSubData(l,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}s.clearUpdateRanges()}s.onUploadCallback()}function A(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let s=t.get(o);s&&(i.deleteBuffer(s.buffer),t.delete(o))}function r(o,s){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,s));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,s),l.version=o.version}}return{get:A,remove:a,update:r}}var He=class i extends fe{constructor(t=1,e=1,n=1,A=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:A};let a=t/2,r=e/2,o=Math.floor(n),s=Math.floor(A),l=o+1,c=s+1,u=t/o,d=e/s,p=[],f=[],x=[],h=[];for(let m=0;m<c;m++){let M=m*d-r;for(let U=0;U<l;U++){let E=U*u-a;f.push(E,-M,0),x.push(0,0,1),h.push(U/o),h.push(1-m/s)}}for(let m=0;m<s;m++)for(let M=0;M<o;M++){let U=M+l*m,E=M+l*(m+1),C=M+1+l*(m+1),b=M+1+l*m;p.push(U,E,b),p.push(E,C,b)}this.setIndex(p),this.setAttribute("position",new Yt(f,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},x1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,U1=`#ifdef USE_ALPHAHASH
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
#endif`,E1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g1=`#ifdef USE_AOMAP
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
#endif`,b1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R1=`#ifdef USE_BATCHING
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
#endif`,y1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,K1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q1=`#ifdef USE_IRIDESCENCE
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
#endif`,G1=`#ifdef USE_BUMPMAP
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
#endif`,j1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,k1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,F1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,w1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,J1=`#define PI 3.141592653589793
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
} // validated`,L1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,B1=`vec3 transformedNormal = objectNormal;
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
#endif`,Q1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y1="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X1=`#ifdef USE_ENVMAP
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
#endif`,D1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,H1=`#ifdef USE_ENVMAP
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
#endif`,_1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$1=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A0=`#ifdef USE_GRADIENTMAP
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
}`,a0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s0=`uniform bool receiveShadow;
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
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f0=`PhysicalMaterial material;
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
#endif`,h0=`struct PhysicalMaterial {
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
}`,m0=`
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
#endif`,x0=`#if defined( RE_IndirectDiffuse )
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
#endif`,U0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y0=`#if defined( USE_POINTS_UV )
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
#endif`,I0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,q0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,G0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`#ifdef USE_MORPHTARGETS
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
#endif`,V0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,w0=`#ifdef USE_NORMALMAP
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
#endif`,J0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,P0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tU=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eU=`float getShadowMask() {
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
}`,iU=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nU=`#ifdef USE_SKINNING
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
#endif`,AU=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,aU=`#ifdef USE_SKINNING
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
#endif`,rU=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,oU=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sU=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lU=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cU=`#ifdef USE_TRANSMISSION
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
#endif`,uU=`#ifdef USE_TRANSMISSION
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
#endif`,pU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hU=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mU=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xU=`uniform sampler2D t2D;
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
}`,UU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,EU=`#ifdef ENVMAP_TYPE_CUBE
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
}`,MU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TU=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SU=`#include <common>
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
}`,gU=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,bU=`#define DISTANCE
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
}`,RU=`#define DISTANCE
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
}`,yU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,IU=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CU=`uniform float scale;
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
}`,KU=`uniform vec3 diffuse;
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
}`,qU=`#include <common>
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
}`,GU=`uniform vec3 diffuse;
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
}`,jU=`#define LAMBERT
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
}`,VU=`#define LAMBERT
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
}`,NU=`#define MATCAP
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
}`,vU=`#define MATCAP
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
}`,OU=`#define NORMAL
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
}`,kU=`#define NORMAL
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
}`,FU=`#define PHONG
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
}`,wU=`#define PHONG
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
}`,JU=`#define STANDARD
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
}`,LU=`#define STANDARD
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
}`,BU=`#define TOON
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
}`,QU=`#define TOON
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
}`,zU=`uniform float size;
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
}`,WU=`uniform vec3 diffuse;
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
}`,PU=`#include <common>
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
}`,YU=`uniform vec3 color;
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
}`,ZU=`uniform float rotation;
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
}`,XU=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:x1,alphahash_pars_fragment:U1,alphamap_fragment:E1,alphamap_pars_fragment:M1,alphatest_fragment:T1,alphatest_pars_fragment:S1,aomap_fragment:g1,aomap_pars_fragment:b1,batching_pars_vertex:R1,batching_vertex:y1,begin_vertex:I1,beginnormal_vertex:C1,bsdfs:K1,iridescence_fragment:q1,bumpmap_pars_fragment:G1,clipping_planes_fragment:j1,clipping_planes_pars_fragment:V1,clipping_planes_pars_vertex:N1,clipping_planes_vertex:v1,color_fragment:O1,color_pars_fragment:k1,color_pars_vertex:F1,color_vertex:w1,common:J1,cube_uv_reflection_fragment:L1,defaultnormal_vertex:B1,displacementmap_pars_vertex:Q1,displacementmap_vertex:z1,emissivemap_fragment:W1,emissivemap_pars_fragment:P1,colorspace_fragment:Y1,colorspace_pars_fragment:Z1,envmap_fragment:X1,envmap_common_pars_fragment:D1,envmap_pars_fragment:H1,envmap_pars_vertex:_1,envmap_physical_pars_fragment:l0,envmap_vertex:$1,fog_vertex:t0,fog_pars_vertex:e0,fog_fragment:i0,fog_pars_fragment:n0,gradientmap_pars_fragment:A0,lightmap_pars_fragment:a0,lights_lambert_fragment:r0,lights_lambert_pars_fragment:o0,lights_pars_begin:s0,lights_toon_fragment:c0,lights_toon_pars_fragment:u0,lights_phong_fragment:p0,lights_phong_pars_fragment:d0,lights_physical_fragment:f0,lights_physical_pars_fragment:h0,lights_fragment_begin:m0,lights_fragment_maps:x0,lights_fragment_end:U0,logdepthbuf_fragment:E0,logdepthbuf_pars_fragment:M0,logdepthbuf_pars_vertex:T0,logdepthbuf_vertex:S0,map_fragment:g0,map_pars_fragment:b0,map_particle_fragment:R0,map_particle_pars_fragment:y0,metalnessmap_fragment:I0,metalnessmap_pars_fragment:C0,morphinstance_vertex:K0,morphcolor_vertex:q0,morphnormal_vertex:G0,morphtarget_pars_vertex:j0,morphtarget_vertex:V0,normal_fragment_begin:N0,normal_fragment_maps:v0,normal_pars_fragment:O0,normal_pars_vertex:k0,normal_vertex:F0,normalmap_pars_fragment:w0,clearcoat_normal_fragment_begin:J0,clearcoat_normal_fragment_maps:L0,clearcoat_pars_fragment:B0,iridescence_pars_fragment:Q0,opaque_fragment:z0,packing:W0,premultiplied_alpha_fragment:P0,project_vertex:Y0,dithering_fragment:Z0,dithering_pars_fragment:X0,roughnessmap_fragment:D0,roughnessmap_pars_fragment:H0,shadowmap_pars_fragment:_0,shadowmap_pars_vertex:$0,shadowmap_vertex:tU,shadowmask_pars_fragment:eU,skinbase_vertex:iU,skinning_pars_vertex:nU,skinning_vertex:AU,skinnormal_vertex:aU,specularmap_fragment:rU,specularmap_pars_fragment:oU,tonemapping_fragment:sU,tonemapping_pars_fragment:lU,transmission_fragment:cU,transmission_pars_fragment:uU,uv_pars_fragment:pU,uv_pars_vertex:dU,uv_vertex:fU,worldpos_vertex:hU,background_vert:mU,background_frag:xU,backgroundCube_vert:UU,backgroundCube_frag:EU,cube_vert:MU,cube_frag:TU,depth_vert:SU,depth_frag:gU,distanceRGBA_vert:bU,distanceRGBA_frag:RU,equirect_vert:yU,equirect_frag:IU,linedashed_vert:CU,linedashed_frag:KU,meshbasic_vert:qU,meshbasic_frag:GU,meshlambert_vert:jU,meshlambert_frag:VU,meshmatcap_vert:NU,meshmatcap_frag:vU,meshnormal_vert:OU,meshnormal_frag:kU,meshphong_vert:FU,meshphong_frag:wU,meshphysical_vert:JU,meshphysical_frag:LU,meshtoon_vert:BU,meshtoon_frag:QU,points_vert:zU,points_frag:WU,shadow_vert:PU,shadow_frag:YU,sprite_vert:ZU,sprite_frag:XU},It={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Gn={basic:{uniforms:yi([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:yi([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Pt(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:yi([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:yi([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:yi([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Pt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:yi([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:yi([It.points,It.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:yi([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:yi([It.common,It.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:yi([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:yi([It.sprite,It.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:yi([It.common,It.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:yi([It.lights,It.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Gn.physical={uniforms:yi([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Jo={r:0,b:0,g:0},PA=new an,DU=new de;function HU(i,t,e,n,A,a,r){let o=new Pt(0),s=a===!0?0:1,l,c,u=null,d=0,p=null;function f(M){let U=M.isScene===!0?M.background:null;return U&&U.isTexture&&(U=(M.backgroundBlurriness>0?e:t).get(U)),U}function x(M){let U=!1,E=f(M);E===null?m(o,s):E&&E.isColor&&(m(E,1),U=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||U)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function h(M,U){let E=f(U);E&&(E.isCubeTexture||E.mapping===vs)?(c===void 0&&(c=new ee(new Be(1,1,1),new Ti({name:"BackgroundCubeMaterial",uniforms:Da(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,b,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),A.update(c)),PA.copy(U.backgroundRotation),PA.x*=-1,PA.y*=-1,PA.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(PA.y*=-1,PA.z*=-1),c.material.uniforms.envMap.value=E,c.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(DU.makeRotationFromEuler(PA)),c.material.toneMapped=Me.getTransfer(E.colorSpace)!==Ke,(u!==E||d!==E.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,d=E.version,p=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new ee(new He(2,2),new Ti({name:"BackgroundMaterial",uniforms:Da(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),A.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,l.material.toneMapped=Me.getTransfer(E.colorSpace)!==Ke,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,d=E.version,p=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,U){M.getRGB(Jo,th(i)),n.buffers.color.setClear(Jo.r,Jo.g,Jo.b,U,r)}return{getClearColor:function(){return o},setClearColor:function(M,U=1){o.set(M),s=U,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(M){s=M,m(o,s)},render:x,addToRenderList:h}}function _U(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},A=d(null),a=A,r=!1;function o(g,I,S,O,F){let tt=!1,P=u(O,S,I);a!==P&&(a=P,l(a.object)),tt=p(g,O,S,F),tt&&f(g,O,S,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(tt||r)&&(r=!1,E(g,I,S,O),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function s(){return i.createVertexArray()}function l(g){return i.bindVertexArray(g)}function c(g){return i.deleteVertexArray(g)}function u(g,I,S){let O=S.wireframe===!0,F=n[g.id];F===void 0&&(F={},n[g.id]=F);let tt=F[I.id];tt===void 0&&(tt={},F[I.id]=tt);let P=tt[O];return P===void 0&&(P=d(s()),tt[O]=P),P}function d(g){let I=[],S=[],O=[];for(let F=0;F<e;F++)I[F]=0,S[F]=0,O[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:S,attributeDivisors:O,object:g,attributes:{},index:null}}function p(g,I,S,O){let F=a.attributes,tt=I.attributes,P=0,At=S.getAttributes();for(let L in At)if(At[L].location>=0){let W=F[L],pt=tt[L];if(pt===void 0&&(L==="instanceMatrix"&&g.instanceMatrix&&(pt=g.instanceMatrix),L==="instanceColor"&&g.instanceColor&&(pt=g.instanceColor)),W===void 0||W.attribute!==pt||pt&&W.data!==pt.data)return!0;P++}return a.attributesNum!==P||a.index!==O}function f(g,I,S,O){let F={},tt=I.attributes,P=0,At=S.getAttributes();for(let L in At)if(At[L].location>=0){let W=tt[L];W===void 0&&(L==="instanceMatrix"&&g.instanceMatrix&&(W=g.instanceMatrix),L==="instanceColor"&&g.instanceColor&&(W=g.instanceColor));let pt={};pt.attribute=W,W&&W.data&&(pt.data=W.data),F[L]=pt,P++}a.attributes=F,a.attributesNum=P,a.index=O}function x(){let g=a.newAttributes;for(let I=0,S=g.length;I<S;I++)g[I]=0}function h(g){m(g,0)}function m(g,I){let S=a.newAttributes,O=a.enabledAttributes,F=a.attributeDivisors;S[g]=1,O[g]===0&&(i.enableVertexAttribArray(g),O[g]=1),F[g]!==I&&(i.vertexAttribDivisor(g,I),F[g]=I)}function M(){let g=a.newAttributes,I=a.enabledAttributes;for(let S=0,O=I.length;S<O;S++)I[S]!==g[S]&&(i.disableVertexAttribArray(S),I[S]=0)}function U(g,I,S,O,F,tt,P){P===!0?i.vertexAttribIPointer(g,I,S,F,tt):i.vertexAttribPointer(g,I,S,O,F,tt)}function E(g,I,S,O){x();let F=O.attributes,tt=S.getAttributes(),P=I.defaultAttributeValues;for(let At in tt){let L=tt[At];if(L.location>=0){let ct=F[At];if(ct===void 0&&(At==="instanceMatrix"&&g.instanceMatrix&&(ct=g.instanceMatrix),At==="instanceColor"&&g.instanceColor&&(ct=g.instanceColor)),ct!==void 0){let W=ct.normalized,pt=ct.itemSize,ht=t.get(ct);if(ht===void 0)continue;let ft=ht.buffer,Y=ht.type,ot=ht.bytesPerElement,mt=Y===i.INT||Y===i.UNSIGNED_INT||ct.gpuType===ju;if(ct.isInterleavedBufferAttribute){let st=ct.data,$=st.stride,lt=ct.offset;if(st.isInstancedInterleavedBuffer){for(let St=0;St<L.locationSize;St++)m(L.location+St,st.meshPerAttribute);g.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let St=0;St<L.locationSize;St++)h(L.location+St);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let St=0;St<L.locationSize;St++)U(L.location+St,pt/L.locationSize,Y,W,$*ot,(lt+pt/L.locationSize*St)*ot,mt)}else{if(ct.isInstancedBufferAttribute){for(let st=0;st<L.locationSize;st++)m(L.location+st,ct.meshPerAttribute);g.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let st=0;st<L.locationSize;st++)h(L.location+st);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let st=0;st<L.locationSize;st++)U(L.location+st,pt/L.locationSize,Y,W,pt*ot,pt/L.locationSize*st*ot,mt)}}else if(P!==void 0){let W=P[At];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(L.location,W);break;case 3:i.vertexAttrib3fv(L.location,W);break;case 4:i.vertexAttrib4fv(L.location,W);break;default:i.vertexAttrib1fv(L.location,W)}}}}M()}function C(){K();for(let g in n){let I=n[g];for(let S in I){let O=I[S];for(let F in O)c(O[F].object),delete O[F];delete I[S]}delete n[g]}}function b(g){if(n[g.id]===void 0)return;let I=n[g.id];for(let S in I){let O=I[S];for(let F in O)c(O[F].object),delete O[F];delete I[S]}delete n[g.id]}function R(g){for(let I in n){let S=n[I];if(S[g.id]===void 0)continue;let O=S[g.id];for(let F in O)c(O[F].object),delete O[F];delete S[g.id]}}function K(){T(),r=!0,a!==A&&(a=A,l(a.object))}function T(){A.geometry=null,A.program=null,A.wireframe=!1}return{setup:o,reset:K,resetDefaultState:T,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:h,disableUnusedAttributes:M}}function $U(i,t,e){let n;function A(l){n=l}function a(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function r(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let p=0;for(let f=0;f<u;f++)p+=c[f];e.update(p,n,1)}function s(l,c,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<l.length;f++)r(l[f],c[f],d[f]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,c,0,d,0,u);let f=0;for(let x=0;x<u;x++)f+=c[x]*d[x];e.update(f,n,1)}}this.setMode=A,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=s}function t2(i,t,e,n){let A;function a(){if(A!==void 0)return A;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");A=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else A=0;return A}function r(R){return!(R!==En&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let K=R===Pr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==AA&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Vn&&!K)}function s(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",c=s(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),h=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),U=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=f>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:s,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:h,maxAttributes:m,maxVertexUniforms:M,maxVaryings:U,maxFragmentUniforms:E,vertexTextures:C,maxSamples:b}}function e2(i){let t=this,e=null,n=0,A=!1,a=!1,r=new Un,o=new ae,s={value:null,needsUpdate:!1};this.uniform=s,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||A;return A=d,n=u.length,p},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,x=u.clipIntersection,h=u.clipShadows,m=i.get(u);if(!A||f===null||f.length===0||a&&!h)a?c(null):l();else{let M=a?0:n,U=M*4,E=m.clippingState||null;s.value=E,E=c(f,d,U,p);for(let C=0;C!==U;++C)E[C]=e[C];m.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){s.value!==e&&(s.value=e,s.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,d,p,f){let x=u!==null?u.length:0,h=null;if(x!==0){if(h=s.value,f!==!0||h===null){let m=p+x*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(h===null||h.length<m)&&(h=new Float32Array(m));for(let U=0,E=p;U!==x;++U,E+=4)r.copy(u[U]).applyMatrix4(M,o),r.normal.toArray(h,E),h[E+3]=r.constant}s.value=h,s.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,h}}function i2(i){let t=new WeakMap;function e(r,o){return o===Uc?r.mapping=Pa:o===Ec&&(r.mapping=Ya),r}function n(r){if(r&&r.isTexture){let o=r.mapping;if(o===Uc||o===Ec)if(t.has(r)){let s=t.get(r).texture;return e(s,r.mapping)}else{let s=r.image;if(s&&s.height>0){let l=new _c(s.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",A),e(l.texture,r.mapping)}else return null}}return r}function A(r){let o=r.target;o.removeEventListener("dispose",A);let s=t.get(o);s!==void 0&&(t.delete(o),s.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}var cs=class extends ss{constructor(t=-1,e=1,n=1,A=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=A,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,A,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=A,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,A=(this.top+this.bottom)/2,a=n-t,r=n+t,o=A+e,s=A-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=c*this.view.offsetY,s=o-c*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,s,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wa=4,ef=[.125,.215,.35,.446,.526,.582],HA=20,$l=new cs,nf=new Pt,tc=null,ec=0,ic=0,nc=!1,ZA=(1+Math.sqrt(5))/2,Oa=1/ZA,Af=[new w(-ZA,Oa,0),new w(ZA,Oa,0),new w(-Oa,0,ZA),new w(Oa,0,ZA),new w(0,ZA,-Oa),new w(0,ZA,Oa),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)],us=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,A=100){tc=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,A,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(tc,ec,ic),this._renderer.xr.enabled=nc,t.scissorTest=!1,Lo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Pa||t.mapping===Ya?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),tc=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:jn,minFilter:jn,generateMipmaps:!1,type:Pr,format:En,colorSpace:er,depthBuffer:!1},A=af(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=af(t,e,n);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=n2(a)),this._blurMaterial=A2(a,t,e)}return A}_compileMaterial(t){let e=new ee(this._lodPlanes[0],t);this._renderer.compile(e,$l)}_sceneToCubeUV(t,e,n,A){let o=new fi(90,1,e,n),s=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,d=c.toneMapping;c.getClearColor(nf),c.toneMapping=KA,c.autoClear=!1;let p=new Ci({name:"PMREM.Background",side:Mi,depthWrite:!1,depthTest:!1}),f=new ee(new Be,p),x=!1,h=t.background;h?h.isColor&&(p.color.copy(h),t.background=null,x=!0):(p.color.copy(nf),x=!0);for(let m=0;m<6;m++){let M=m%3;M===0?(o.up.set(0,s[m],0),o.lookAt(l[m],0,0)):M===1?(o.up.set(0,0,s[m]),o.lookAt(0,l[m],0)):(o.up.set(0,s[m],0),o.lookAt(0,0,l[m]));let U=this._cubeSize;Lo(A,M*U,m>2?U:0,U,U),c.setRenderTarget(A),x&&c.render(f,o),c.render(t,o)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=d,c.autoClear=u,t.background=h}_textureToCubeUV(t,e){let n=this._renderer,A=t.mapping===Pa||t.mapping===Ya;A?(this._cubemapMaterial===null&&(this._cubemapMaterial=of()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rf());let a=A?this._cubemapMaterial:this._equirectMaterial,r=new ee(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;let s=this._cubeSize;Lo(e,0,0,3*s,2*s),n.setRenderTarget(e),n.render(r,$l)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let A=this._lodPlanes.length;for(let a=1;a<A;a++){let r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Af[(A-a-1)%Af.length];this._blur(t,a-1,a,r,o)}e.autoClear=n}_blur(t,e,n,A,a){let r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,A,"latitudinal",a),this._halfBlur(r,t,n,n,A,"longitudinal",a)}_halfBlur(t,e,n,A,a,r,o){let s=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new ee(this._lodPlanes[A],l),d=l.uniforms,p=this._sizeLods[n]-1,f=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*HA-1),x=a/f,h=isFinite(a)?1+Math.floor(c*x):HA;h>HA&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${HA}`);let m=[],M=0;for(let R=0;R<HA;++R){let K=R/x,T=Math.exp(-K*K/2);m.push(T),R===0?M+=T:R<h&&(M+=2*T)}for(let R=0;R<m.length;R++)m[R]=m[R]/M;d.envMap.value=t.texture,d.samples.value=h,d.weights.value=m,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:U}=this;d.dTheta.value=f,d.mipInt.value=U-n;let E=this._sizeLods[A],C=3*E*(A>U-wa?A-U+wa:0),b=4*(this._cubeSize-E);Lo(e,C,b,3*E,2*E),s.setRenderTarget(e),s.render(u,$l)}};function n2(i){let t=[],e=[],n=[],A=i,a=i-wa+1+ef.length;for(let r=0;r<a;r++){let o=Math.pow(2,A);e.push(o);let s=1/o;r>i-wa?s=ef[r-i+wa-1]:r===0&&(s=0),n.push(s);let l=1/(o-2),c=-l,u=1+l,d=[c,c,u,c,u,u,c,c,u,u,c,u],p=6,f=6,x=3,h=2,m=1,M=new Float32Array(x*f*p),U=new Float32Array(h*f*p),E=new Float32Array(m*f*p);for(let b=0;b<p;b++){let R=b%3*2/3-1,K=b>2?0:-1,T=[R,K,0,R+2/3,K,0,R+2/3,K+1,0,R,K,0,R+2/3,K+1,0,R,K+1,0];M.set(T,x*f*b),U.set(d,h*f*b);let g=[b,b,b,b,b,b];E.set(g,m*f*b)}let C=new fe;C.setAttribute("position",new Ye(M,x)),C.setAttribute("uv",new Ye(U,h)),C.setAttribute("faceIndex",new Ye(E,m)),t.push(C),A>wa&&A--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function af(i,t,e){let n=new Mn(i,t,e);return n.texture.mapping=vs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lo(i,t,e,n,A){i.viewport.set(t,e,n,A),i.scissor.set(t,e,n,A)}function A2(i,t,e){let n=new Float32Array(HA),A=new w(0,1,0);return new Ti({name:"SphericalGaussianBlur",defines:{n:HA,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:A}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:CA,depthTest:!1,depthWrite:!1})}function rf(){return new Ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:CA,depthTest:!1,depthWrite:!1})}function of(){return new Ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:CA,depthTest:!1,depthWrite:!1})}function Lu(){return`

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
	`}function a2(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let s=o.mapping,l=s===Uc||s===Ec,c=s===Pa||s===Ya;if(l||c){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new us(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return l&&p&&p.height>0||c&&p&&A(p)?(e===null&&(e=new us(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",a),u.texture):null}}}return o}function A(o){let s=0,l=6;for(let c=0;c<l;c++)o[c]!==void 0&&s++;return s===l}function a(o){let s=o.target;s.removeEventListener("dispose",a);let l=t.get(s);l!==void 0&&(t.delete(s),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function r2(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let A;switch(n){case"WEBGL_depth_texture":A=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":A=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":A=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":A=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:A=i.getExtension(n)}return t[n]=A,A}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let A=e(n);return A===null&&yr("THREE.WebGLRenderer: "+n+" extension not supported."),A}}}function o2(i,t,e,n){let A={},a=new WeakMap;function r(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let f in d.attributes)t.remove(d.attributes[f]);for(let f in d.morphAttributes){let x=d.morphAttributes[f];for(let h=0,m=x.length;h<m;h++)t.remove(x[h])}d.removeEventListener("dispose",r),delete A[d.id];let p=a.get(d);p&&(t.remove(p),a.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return A[d.id]===!0||(d.addEventListener("dispose",r),A[d.id]=!0,e.memory.geometries++),d}function s(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let f in p){let x=p[f];for(let h=0,m=x.length;h<m;h++)t.update(x[h],i.ARRAY_BUFFER)}}function l(u){let d=[],p=u.index,f=u.attributes.position,x=0;if(p!==null){let M=p.array;x=p.version;for(let U=0,E=M.length;U<E;U+=3){let C=M[U+0],b=M[U+1],R=M[U+2];d.push(C,b,b,R,R,C)}}else if(f!==void 0){let M=f.array;x=f.version;for(let U=0,E=M.length/3-1;U<E;U+=3){let C=U+0,b=U+1,R=U+2;d.push(C,b,b,R,R,C)}}else return;let h=new(_f(d)?os:rs)(d,1);h.version=x;let m=a.get(u);m&&t.remove(m),a.set(u,h)}function c(u){let d=a.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return a.get(u)}return{get:o,update:s,getWireframeAttribute:c}}function s2(i,t,e){let n;function A(d){n=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function s(d,p){i.drawElements(n,p,a,d*r),e.update(p,n,1)}function l(d,p,f){f!==0&&(i.drawElementsInstanced(n,p,a,d*r,f),e.update(p,n,f))}function c(d,p,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,a,d,0,f);let h=0;for(let m=0;m<f;m++)h+=p[m];e.update(h,n,1)}function u(d,p,f,x){if(f===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<d.length;m++)l(d[m]/r,p[m],x[m]);else{h.multiDrawElementsInstancedWEBGL(n,p,0,a,d,0,x,0,f);let m=0;for(let M=0;M<f;M++)m+=p[M]*x[M];e.update(m,n,1)}}this.setMode=A,this.setIndex=o,this.render=s,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function l2(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function A(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:A,update:n}}function c2(i,t,e){let n=new WeakMap,A=new Oe;function a(r,o,s){let l=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=n.get(o);if(d===void 0||d.count!==u){let T=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],U=0;p===!0&&(U=1),f===!0&&(U=2),x===!0&&(U=3);let E=o.attributes.position.count*U,C=1;E>t.maxTextureSize&&(C=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let b=new Float32Array(E*C*4*u),R=new as(b,E,C,u);R.type=Vn,R.needsUpdate=!0;let K=U*4;for(let g=0;g<u;g++){let I=h[g],S=m[g],O=M[g],F=E*C*4*g;for(let tt=0;tt<I.count;tt++){let P=tt*K;p===!0&&(A.fromBufferAttribute(I,tt),b[F+P+0]=A.x,b[F+P+1]=A.y,b[F+P+2]=A.z,b[F+P+3]=0),f===!0&&(A.fromBufferAttribute(S,tt),b[F+P+4]=A.x,b[F+P+5]=A.y,b[F+P+6]=A.z,b[F+P+7]=0),x===!0&&(A.fromBufferAttribute(O,tt),b[F+P+8]=A.x,b[F+P+9]=A.y,b[F+P+10]=A.z,b[F+P+11]=O.itemSize===4?A.w:1)}}d={count:u,texture:R,size:new bt(E,C)},n.set(o,d),o.addEventListener("dispose",T)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)s.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let f=o.morphTargetsRelative?1:1-p;s.getUniforms().setValue(i,"morphTargetBaseInfluence",f),s.getUniforms().setValue(i,"morphTargetInfluences",l)}s.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),s.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function u2(i,t,e,n){let A=new WeakMap;function a(s){let l=n.render.frame,c=s.geometry,u=t.get(s,c);if(A.get(u)!==l&&(t.update(u),A.set(u,l)),s.isInstancedMesh&&(s.hasEventListener("dispose",o)===!1&&s.addEventListener("dispose",o),A.get(s)!==l&&(e.update(s.instanceMatrix,i.ARRAY_BUFFER),s.instanceColor!==null&&e.update(s.instanceColor,i.ARRAY_BUFFER),A.set(s,l))),s.isSkinnedMesh){let d=s.skeleton;A.get(d)!==l&&(d.update(),A.set(d,l))}return u}function r(){A=new WeakMap}function o(s){let l=s.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:a,dispose:r}}var ps=class extends Ii{constructor(t,e,n,A,a,r,o,s,l,c=Ba){if(c!==Ba&&c!==Xa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===Ba&&(n=ta),n===void 0&&c===Xa&&(n=Za),super(null,A,a,r,o,s,c,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Bi,this.minFilter=s!==void 0?s:Bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ih=new Ii,sf=new ps(1,1),nh=new as,Ah=new Dc,ah=new ls,lf=[],cf=[],uf=new Float32Array(16),pf=new Float32Array(9),df=new Float32Array(4);function ir(i,t,e){let n=i[0];if(n<=0||n>0)return i;let A=t*e,a=lf[A];if(a===void 0&&(a=new Float32Array(A),lf[A]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function ei(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ii(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ws(i,t){let e=cf[t];e===void 0&&(e=new Int32Array(t),cf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function p2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function d2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ei(e,t))return;i.uniform2fv(this.addr,t),ii(e,t)}}function f2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ei(e,t))return;i.uniform3fv(this.addr,t),ii(e,t)}}function h2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ei(e,t))return;i.uniform4fv(this.addr,t),ii(e,t)}}function m2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ei(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ii(e,t)}else{if(ei(e,n))return;df.set(n),i.uniformMatrix2fv(this.addr,!1,df),ii(e,n)}}function x2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ei(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ii(e,t)}else{if(ei(e,n))return;pf.set(n),i.uniformMatrix3fv(this.addr,!1,pf),ii(e,n)}}function U2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ei(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ii(e,t)}else{if(ei(e,n))return;uf.set(n),i.uniformMatrix4fv(this.addr,!1,uf),ii(e,n)}}function E2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function M2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ei(e,t))return;i.uniform2iv(this.addr,t),ii(e,t)}}function T2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ei(e,t))return;i.uniform3iv(this.addr,t),ii(e,t)}}function S2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ei(e,t))return;i.uniform4iv(this.addr,t),ii(e,t)}}function g2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function b2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ei(e,t))return;i.uniform2uiv(this.addr,t),ii(e,t)}}function R2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ei(e,t))return;i.uniform3uiv(this.addr,t),ii(e,t)}}function y2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ei(e,t))return;i.uniform4uiv(this.addr,t),ii(e,t)}}function I2(i,t,e){let n=this.cache,A=e.allocateTextureUnit();n[0]!==A&&(i.uniform1i(this.addr,A),n[0]=A);let a;this.type===i.SAMPLER_2D_SHADOW?(sf.compareFunction=Df,a=sf):a=ih,e.setTexture2D(t||a,A)}function C2(i,t,e){let n=this.cache,A=e.allocateTextureUnit();n[0]!==A&&(i.uniform1i(this.addr,A),n[0]=A),e.setTexture3D(t||Ah,A)}function K2(i,t,e){let n=this.cache,A=e.allocateTextureUnit();n[0]!==A&&(i.uniform1i(this.addr,A),n[0]=A),e.setTextureCube(t||ah,A)}function q2(i,t,e){let n=this.cache,A=e.allocateTextureUnit();n[0]!==A&&(i.uniform1i(this.addr,A),n[0]=A),e.setTexture2DArray(t||nh,A)}function G2(i){switch(i){case 5126:return p2;case 35664:return d2;case 35665:return f2;case 35666:return h2;case 35674:return m2;case 35675:return x2;case 35676:return U2;case 5124:case 35670:return E2;case 35667:case 35671:return M2;case 35668:case 35672:return T2;case 35669:case 35673:return S2;case 5125:return g2;case 36294:return b2;case 36295:return R2;case 36296:return y2;case 35678:case 36198:case 36298:case 36306:case 35682:return I2;case 35679:case 36299:case 36307:return C2;case 35680:case 36300:case 36308:case 36293:return K2;case 36289:case 36303:case 36311:case 36292:return q2}}function j2(i,t){i.uniform1fv(this.addr,t)}function V2(i,t){let e=ir(t,this.size,2);i.uniform2fv(this.addr,e)}function N2(i,t){let e=ir(t,this.size,3);i.uniform3fv(this.addr,e)}function v2(i,t){let e=ir(t,this.size,4);i.uniform4fv(this.addr,e)}function O2(i,t){let e=ir(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function k2(i,t){let e=ir(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function F2(i,t){let e=ir(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function w2(i,t){i.uniform1iv(this.addr,t)}function J2(i,t){i.uniform2iv(this.addr,t)}function L2(i,t){i.uniform3iv(this.addr,t)}function B2(i,t){i.uniform4iv(this.addr,t)}function Q2(i,t){i.uniform1uiv(this.addr,t)}function z2(i,t){i.uniform2uiv(this.addr,t)}function W2(i,t){i.uniform3uiv(this.addr,t)}function P2(i,t){i.uniform4uiv(this.addr,t)}function Y2(i,t,e){let n=this.cache,A=t.length,a=ws(e,A);ei(n,a)||(i.uniform1iv(this.addr,a),ii(n,a));for(let r=0;r!==A;++r)e.setTexture2D(t[r]||ih,a[r])}function Z2(i,t,e){let n=this.cache,A=t.length,a=ws(e,A);ei(n,a)||(i.uniform1iv(this.addr,a),ii(n,a));for(let r=0;r!==A;++r)e.setTexture3D(t[r]||Ah,a[r])}function X2(i,t,e){let n=this.cache,A=t.length,a=ws(e,A);ei(n,a)||(i.uniform1iv(this.addr,a),ii(n,a));for(let r=0;r!==A;++r)e.setTextureCube(t[r]||ah,a[r])}function D2(i,t,e){let n=this.cache,A=t.length,a=ws(e,A);ei(n,a)||(i.uniform1iv(this.addr,a),ii(n,a));for(let r=0;r!==A;++r)e.setTexture2DArray(t[r]||nh,a[r])}function H2(i){switch(i){case 5126:return j2;case 35664:return V2;case 35665:return N2;case 35666:return v2;case 35674:return O2;case 35675:return k2;case 35676:return F2;case 5124:case 35670:return w2;case 35667:case 35671:return J2;case 35668:case 35672:return L2;case 35669:case 35673:return B2;case 5125:return Q2;case 36294:return z2;case 36295:return W2;case 36296:return P2;case 35678:case 36198:case 36298:case 36306:case 35682:return Y2;case 35679:case 36299:case 36307:return Z2;case 35680:case 36300:case 36308:case 36293:return X2;case 36289:case 36303:case 36311:case 36292:return D2}}var $c=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=G2(e.type)}},tu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=H2(e.type)}},eu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let A=this.seq;for(let a=0,r=A.length;a!==r;++a){let o=A[a];o.setValue(t,e[o.id],n)}}},Ac=/(\w+)(\])?(\[|\.)?/g;function ff(i,t){i.seq.push(t),i.map[t.id]=t}function _2(i,t,e){let n=i.name,A=n.length;for(Ac.lastIndex=0;;){let a=Ac.exec(n),r=Ac.lastIndex,o=a[1],s=a[2]==="]",l=a[3];if(s&&(o=o|0),l===void 0||l==="["&&r+2===A){ff(e,l===void 0?new $c(o,i,t):new tu(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new eu(o),ff(e,u)),e=u}}}var za=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let A=0;A<n;++A){let a=t.getActiveUniform(e,A),r=t.getUniformLocation(e,a.name);_2(a,r,this)}}setValue(t,e,n,A){let a=this.map[e];a!==void 0&&a.setValue(t,n,A)}setOptional(t,e,n){let A=e[n];A!==void 0&&this.setValue(t,n,A)}static upload(t,e,n,A){for(let a=0,r=e.length;a!==r;++a){let o=e[a],s=n[o.id];s.needsUpdate!==!1&&o.setValue(t,s.value,A)}}static seqWithValue(t,e){let n=[];for(let A=0,a=t.length;A!==a;++A){let r=t[A];r.id in e&&n.push(r)}return n}};function hf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var $2=37297,tE=0;function eE(i,t){let e=i.split(`
`),n=[],A=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=A;r<a;r++){let o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}var mf=new ae;function iE(i){Me._getMatrix(mf,Me.workingColorSpace,i);let t=`mat3( ${mf.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case ks:return[t,"LinearTransferOETF"];case Ke:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function xf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),A=i.getShaderInfoLog(t).trim();if(n&&A==="")return"";let a=/ERROR: 0:(\d+)/.exec(A);if(a){let r=parseInt(a[1]);return e.toUpperCase()+`

`+A+`

`+eE(i.getShaderSource(t),r)}else return A}function nE(i,t){let e=iE(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function AE(i,t){let e;switch(t){case mx:e="Linear";break;case xx:e="Reinhard";break;case Ux:e="Cineon";break;case Ex:e="ACESFilmic";break;case Tx:e="AgX";break;case Sx:e="Neutral";break;case Mx:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bo=new w;function aE(){Me.getLuminanceCoefficients(Bo);let i=Bo.x.toFixed(4),t=Bo.y.toFixed(4),e=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ir).join(`
`)}function oE(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sE(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let A=0;A<n;A++){let a=i.getActiveAttrib(t,A),r=a.name,o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function Ir(i){return i!==""}function Uf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ef(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lE=/^[ \t]*#include +<([\w\d./]+)>/gm;function iu(i){return i.replace(lE,uE)}var cE=new Map;function uE(i,t){let e=se[t];if(e===void 0){let n=cE.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return iu(e)}var pE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mf(i){return i.replace(pE,dE)}function dE(i,t,e,n){let A="";for(let a=parseInt(t);a<parseInt(e);a++)A+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return A}function Tf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function fE(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Vs?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Xm?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===eA&&(t="SHADOWMAP_TYPE_VSM"),t}function hE(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Pa:case Ya:t="ENVMAP_TYPE_CUBE";break;case vs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mE(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ya&&(t="ENVMAP_MODE_REFRACTION"),t}function xE(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ns:t="ENVMAP_BLENDING_MULTIPLY";break;case fx:t="ENVMAP_BLENDING_MIX";break;case hx:t="ENVMAP_BLENDING_ADD";break}return t}function UE(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function EE(i,t,e,n){let A=i.getContext(),a=e.defines,r=e.vertexShader,o=e.fragmentShader,s=fE(e),l=hE(e),c=mE(e),u=xE(e),d=UE(e),p=rE(e),f=oE(a),x=A.createProgram(),h,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ir).join(`
`),h.length>0&&(h+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ir).join(`
`),m.length>0&&(m+=`
`)):(h=[Tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+s:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ir).join(`
`),m=[Tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+s:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==KA?"#define TONE_MAPPING":"",e.toneMapping!==KA?se.tonemapping_pars_fragment:"",e.toneMapping!==KA?AE("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,nE("linearToOutputTexel",e.outputColorSpace),aE(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ir).join(`
`)),r=iu(r),r=Uf(r,e),r=Ef(r,e),o=iu(o),o=Uf(o,e),o=Ef(o,e),r=Mf(r),o=Mf(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,h=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,m=["#define varying in",e.glslVersion===Vd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let U=M+h+r,E=M+m+o,C=hf(A,A.VERTEX_SHADER,U),b=hf(A,A.FRAGMENT_SHADER,E);A.attachShader(x,C),A.attachShader(x,b),e.index0AttributeName!==void 0?A.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&A.bindAttribLocation(x,0,"position"),A.linkProgram(x);function R(I){if(i.debug.checkShaderErrors){let S=A.getProgramInfoLog(x).trim(),O=A.getShaderInfoLog(C).trim(),F=A.getShaderInfoLog(b).trim(),tt=!0,P=!0;if(A.getProgramParameter(x,A.LINK_STATUS)===!1)if(tt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(A,x,C,b);else{let At=xf(A,C,"vertex"),L=xf(A,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+A.getError()+" - VALIDATE_STATUS "+A.getProgramParameter(x,A.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+S+`
`+At+`
`+L)}else S!==""?console.warn("THREE.WebGLProgram: Program Info Log:",S):(O===""||F==="")&&(P=!1);P&&(I.diagnostics={runnable:tt,programLog:S,vertexShader:{log:O,prefix:h},fragmentShader:{log:F,prefix:m}})}A.deleteShader(C),A.deleteShader(b),K=new za(A,x),T=sE(A,x)}let K;this.getUniforms=function(){return K===void 0&&R(this),K};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let g=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=A.getProgramParameter(x,$2)),g},this.destroy=function(){n.releaseStatesOfProgram(this),A.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tE++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=b,this}var ME=0,nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,A=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(A)===!1&&(r.add(A),A.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Au(t),e.set(t,n)),n}},Au=class{constructor(t){this.id=ME++,this.code=t,this.usedTimes=0}};function TE(i,t,e,n,A,a,r){let o=new kr,s=new nu,l=new Set,c=[],u=A.logarithmicDepthBuffer,d=A.vertexTextures,p=A.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return l.add(T),T===0?"uv":`uv${T}`}function h(T,g,I,S,O){let F=S.fog,tt=O.geometry,P=T.isMeshStandardMaterial?S.environment:null,At=(T.isMeshStandardMaterial?e:t).get(T.envMap||P),L=At&&At.mapping===vs?At.image.height:null,ct=f[T.type];T.precision!==null&&(p=A.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let W=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,pt=W!==void 0?W.length:0,ht=0;tt.morphAttributes.position!==void 0&&(ht=1),tt.morphAttributes.normal!==void 0&&(ht=2),tt.morphAttributes.color!==void 0&&(ht=3);let ft,Y,ot,mt;if(ct){let Ie=Gn[ct];ft=Ie.vertexShader,Y=Ie.fragmentShader}else ft=T.vertexShader,Y=T.fragmentShader,s.update(T),ot=s.getVertexShaderID(T),mt=s.getFragmentShaderID(T);let st=i.getRenderTarget(),$=i.state.buffers.depth.getReversed(),lt=O.isInstancedMesh===!0,St=O.isBatchedMesh===!0,Jt=!!T.map,N=!!T.matcap,j=!!At,q=!!T.aoMap,D=!!T.lightMap,v=!!T.bumpMap,k=!!T.normalMap,Q=!!T.displacementMap,it=!!T.emissiveMap,X=!!T.metalnessMap,G=!!T.roughnessMap,y=T.anisotropy>0,J=T.clearcoat>0,B=T.dispersion>0,et=T.iridescence>0,nt=T.sheen>0,Tt=T.transmission>0,Ut=y&&!!T.anisotropyMap,Mt=J&&!!T.clearcoatMap,Zt=J&&!!T.clearcoatNormalMap,Et=J&&!!T.clearcoatRoughnessMap,Ot=et&&!!T.iridescenceMap,Dt=et&&!!T.iridescenceThicknessMap,$t=nt&&!!T.sheenColorMap,kt=nt&&!!T.sheenRoughnessMap,Ue=!!T.specularMap,oe=!!T.specularColorMap,je=!!T.specularIntensityMap,Z=Tt&&!!T.transmissionMap,Kt=Tt&&!!T.thicknessMap,dt=!!T.gradientMap,xt=!!T.alphaMap,Vt=T.alphaTest>0,Gt=!!T.alphaHash,ne=!!T.extensions,We=KA;T.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(We=i.toneMapping);let xi={shaderID:ct,shaderType:T.type,shaderName:T.name,vertexShader:ft,fragmentShader:Y,defines:T.defines,customVertexShaderID:ot,customFragmentShaderID:mt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:St,batchingColor:St&&O._colorsTexture!==null,instancing:lt,instancingColor:lt&&O.instanceColor!==null,instancingMorph:lt&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:er,alphaToCoverage:!!T.alphaToCoverage,map:Jt,matcap:N,envMap:j,envMapMode:j&&At.mapping,envMapCubeUVHeight:L,aoMap:q,lightMap:D,bumpMap:v,normalMap:k,displacementMap:d&&Q,emissiveMap:it,normalMapObjectSpace:k&&T.normalMapType===Rx,normalMapTangentSpace:k&&T.normalMapType===Os,metalnessMap:X,roughnessMap:G,anisotropy:y,anisotropyMap:Ut,clearcoat:J,clearcoatMap:Mt,clearcoatNormalMap:Zt,clearcoatRoughnessMap:Et,dispersion:B,iridescence:et,iridescenceMap:Ot,iridescenceThicknessMap:Dt,sheen:nt,sheenColorMap:$t,sheenRoughnessMap:kt,specularMap:Ue,specularColorMap:oe,specularIntensityMap:je,transmission:Tt,transmissionMap:Z,thicknessMap:Kt,gradientMap:dt,opaque:T.transparent===!1&&T.blending===La&&T.alphaToCoverage===!1,alphaMap:xt,alphaTest:Vt,alphaHash:Gt,combine:T.combine,mapUv:Jt&&x(T.map.channel),aoMapUv:q&&x(T.aoMap.channel),lightMapUv:D&&x(T.lightMap.channel),bumpMapUv:v&&x(T.bumpMap.channel),normalMapUv:k&&x(T.normalMap.channel),displacementMapUv:Q&&x(T.displacementMap.channel),emissiveMapUv:it&&x(T.emissiveMap.channel),metalnessMapUv:X&&x(T.metalnessMap.channel),roughnessMapUv:G&&x(T.roughnessMap.channel),anisotropyMapUv:Ut&&x(T.anisotropyMap.channel),clearcoatMapUv:Mt&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:$t&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:kt&&x(T.sheenRoughnessMap.channel),specularMapUv:Ue&&x(T.specularMap.channel),specularColorMapUv:oe&&x(T.specularColorMap.channel),specularIntensityMapUv:je&&x(T.specularIntensityMap.channel),transmissionMapUv:Z&&x(T.transmissionMap.channel),thicknessMapUv:Kt&&x(T.thicknessMap.channel),alphaMapUv:xt&&x(T.alphaMap.channel),vertexTangents:!!tt.attributes.tangent&&(k||y),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!tt.attributes.uv&&(Jt||xt),fog:!!F,useFog:T.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:$,skinning:O.isSkinnedMesh===!0,morphTargets:tt.morphAttributes.position!==void 0,morphNormals:tt.morphAttributes.normal!==void 0,morphColors:tt.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:ht,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:Jt&&T.map.isVideoTexture===!0&&Me.getTransfer(T.map.colorSpace)===Ke,decodeVideoTextureEmissive:it&&T.emissiveMap.isVideoTexture===!0&&Me.getTransfer(T.emissiveMap.colorSpace)===Ke,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===qe,flipSided:T.side===Mi,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ne&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&T.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return xi.vertexUv1s=l.has(1),xi.vertexUv2s=l.has(2),xi.vertexUv3s=l.has(3),l.clear(),xi}function m(T){let g=[];if(T.shaderID?g.push(T.shaderID):(g.push(T.customVertexShaderID),g.push(T.customFragmentShaderID)),T.defines!==void 0)for(let I in T.defines)g.push(I),g.push(T.defines[I]);return T.isRawShaderMaterial===!1&&(M(g,T),U(g,T),g.push(i.outputColorSpace)),g.push(T.customProgramCacheKey),g.join()}function M(T,g){T.push(g.precision),T.push(g.outputColorSpace),T.push(g.envMapMode),T.push(g.envMapCubeUVHeight),T.push(g.mapUv),T.push(g.alphaMapUv),T.push(g.lightMapUv),T.push(g.aoMapUv),T.push(g.bumpMapUv),T.push(g.normalMapUv),T.push(g.displacementMapUv),T.push(g.emissiveMapUv),T.push(g.metalnessMapUv),T.push(g.roughnessMapUv),T.push(g.anisotropyMapUv),T.push(g.clearcoatMapUv),T.push(g.clearcoatNormalMapUv),T.push(g.clearcoatRoughnessMapUv),T.push(g.iridescenceMapUv),T.push(g.iridescenceThicknessMapUv),T.push(g.sheenColorMapUv),T.push(g.sheenRoughnessMapUv),T.push(g.specularMapUv),T.push(g.specularColorMapUv),T.push(g.specularIntensityMapUv),T.push(g.transmissionMapUv),T.push(g.thicknessMapUv),T.push(g.combine),T.push(g.fogExp2),T.push(g.sizeAttenuation),T.push(g.morphTargetsCount),T.push(g.morphAttributeCount),T.push(g.numDirLights),T.push(g.numPointLights),T.push(g.numSpotLights),T.push(g.numSpotLightMaps),T.push(g.numHemiLights),T.push(g.numRectAreaLights),T.push(g.numDirLightShadows),T.push(g.numPointLightShadows),T.push(g.numSpotLightShadows),T.push(g.numSpotLightShadowsWithMaps),T.push(g.numLightProbes),T.push(g.shadowMapType),T.push(g.toneMapping),T.push(g.numClippingPlanes),T.push(g.numClipIntersection),T.push(g.depthPacking)}function U(T,g){o.disableAll(),g.supportsVertexTextures&&o.enable(0),g.instancing&&o.enable(1),g.instancingColor&&o.enable(2),g.instancingMorph&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),g.dispersion&&o.enable(20),g.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reverseDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),T.push(o.mask)}function E(T){let g=f[T.type],I;if(g){let S=Gn[g];I=Fs.clone(S.uniforms)}else I=T.uniforms;return I}function C(T,g){let I;for(let S=0,O=c.length;S<O;S++){let F=c[S];if(F.cacheKey===g){I=F,++I.usedTimes;break}}return I===void 0&&(I=new EE(i,g,T,a),c.push(I)),I}function b(T){if(--T.usedTimes===0){let g=c.indexOf(T);c[g]=c[c.length-1],c.pop(),T.destroy()}}function R(T){s.remove(T)}function K(){s.dispose()}return{getParameters:h,getProgramCacheKey:m,getUniforms:E,acquireProgram:C,releaseProgram:b,releaseShaderCache:R,programs:c,dispose:K}}function SE(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function A(r,o,s){i.get(r)[o]=s}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:A,dispose:a}}function gE(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Sf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gf(){let i=[],t=0,e=[],n=[],A=[];function a(){t=0,e.length=0,n.length=0,A.length=0}function r(u,d,p,f,x,h){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:f,renderOrder:u.renderOrder,z:x,group:h},i[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=f,m.renderOrder=u.renderOrder,m.z=x,m.group=h),t++,m}function o(u,d,p,f,x,h){let m=r(u,d,p,f,x,h);p.transmission>0?n.push(m):p.transparent===!0?A.push(m):e.push(m)}function s(u,d,p,f,x,h){let m=r(u,d,p,f,x,h);p.transmission>0?n.unshift(m):p.transparent===!0?A.unshift(m):e.unshift(m)}function l(u,d){e.length>1&&e.sort(u||gE),n.length>1&&n.sort(d||Sf),A.length>1&&A.sort(d||Sf)}function c(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:A,init:a,push:o,unshift:s,finish:c,sort:l}}function bE(){let i=new WeakMap;function t(n,A){let a=i.get(n),r;return a===void 0?(r=new gf,i.set(n,[r])):A>=a.length?(r=new gf,a.push(r)):r=a[A],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function RE(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new w,color:new Pt};break;case"SpotLight":e={position:new w,direction:new w,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new w,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new w,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new w,halfWidth:new w,halfHeight:new w};break}return i[t.id]=e,e}}}function yE(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var IE=0;function CE(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function KE(i){let t=new RE,e=yE(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new w);let A=new w,a=new de,r=new de;function o(l){let c=0,u=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,f=0,x=0,h=0,m=0,M=0,U=0,E=0,C=0,b=0,R=0;l.sort(CE);for(let T=0,g=l.length;T<g;T++){let I=l[T],S=I.color,O=I.intensity,F=I.distance,tt=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)c+=S.r*O,u+=S.g*O,d+=S.b*O;else if(I.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(I.sh.coefficients[P],O);R++}else if(I.isDirectionalLight){let P=t.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let At=I.shadow,L=e.get(I);L.shadowIntensity=At.intensity,L.shadowBias=At.bias,L.shadowNormalBias=At.normalBias,L.shadowRadius=At.radius,L.shadowMapSize=At.mapSize,n.directionalShadow[p]=L,n.directionalShadowMap[p]=tt,n.directionalShadowMatrix[p]=I.shadow.matrix,M++}n.directional[p]=P,p++}else if(I.isSpotLight){let P=t.get(I);P.position.setFromMatrixPosition(I.matrixWorld),P.color.copy(S).multiplyScalar(O),P.distance=F,P.coneCos=Math.cos(I.angle),P.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),P.decay=I.decay,n.spot[x]=P;let At=I.shadow;if(I.map&&(n.spotLightMap[C]=I.map,C++,At.updateMatrices(I),I.castShadow&&b++),n.spotLightMatrix[x]=At.matrix,I.castShadow){let L=e.get(I);L.shadowIntensity=At.intensity,L.shadowBias=At.bias,L.shadowNormalBias=At.normalBias,L.shadowRadius=At.radius,L.shadowMapSize=At.mapSize,n.spotShadow[x]=L,n.spotShadowMap[x]=tt,E++}x++}else if(I.isRectAreaLight){let P=t.get(I);P.color.copy(S).multiplyScalar(O),P.halfWidth.set(I.width*.5,0,0),P.halfHeight.set(0,I.height*.5,0),n.rectArea[h]=P,h++}else if(I.isPointLight){let P=t.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),P.distance=I.distance,P.decay=I.decay,I.castShadow){let At=I.shadow,L=e.get(I);L.shadowIntensity=At.intensity,L.shadowBias=At.bias,L.shadowNormalBias=At.normalBias,L.shadowRadius=At.radius,L.shadowMapSize=At.mapSize,L.shadowCameraNear=At.camera.near,L.shadowCameraFar=At.camera.far,n.pointShadow[f]=L,n.pointShadowMap[f]=tt,n.pointShadowMatrix[f]=I.shadow.matrix,U++}n.point[f]=P,f++}else if(I.isHemisphereLight){let P=t.get(I);P.skyColor.copy(I.color).multiplyScalar(O),P.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[m]=P,m++}}h>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;let K=n.hash;(K.directionalLength!==p||K.pointLength!==f||K.spotLength!==x||K.rectAreaLength!==h||K.hemiLength!==m||K.numDirectionalShadows!==M||K.numPointShadows!==U||K.numSpotShadows!==E||K.numSpotMaps!==C||K.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=h,n.point.length=f,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=U,n.pointShadowMap.length=U,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=U,n.spotLightMatrix.length=E+C-b,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=R,K.directionalLength=p,K.pointLength=f,K.spotLength=x,K.rectAreaLength=h,K.hemiLength=m,K.numDirectionalShadows=M,K.numPointShadows=U,K.numSpotShadows=E,K.numSpotMaps=C,K.numLightProbes=R,n.version=IE++)}function s(l,c){let u=0,d=0,p=0,f=0,x=0,h=c.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){let U=l[m];if(U.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(U.matrixWorld),A.setFromMatrixPosition(U.target.matrixWorld),E.direction.sub(A),E.direction.transformDirection(h),u++}else if(U.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(U.matrixWorld),E.position.applyMatrix4(h),E.direction.setFromMatrixPosition(U.matrixWorld),A.setFromMatrixPosition(U.target.matrixWorld),E.direction.sub(A),E.direction.transformDirection(h),p++}else if(U.isRectAreaLight){let E=n.rectArea[f];E.position.setFromMatrixPosition(U.matrixWorld),E.position.applyMatrix4(h),r.identity(),a.copy(U.matrixWorld),a.premultiply(h),r.extractRotation(a),E.halfWidth.set(U.width*.5,0,0),E.halfHeight.set(0,U.height*.5,0),E.halfWidth.applyMatrix4(r),E.halfHeight.applyMatrix4(r),f++}else if(U.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(U.matrixWorld),E.position.applyMatrix4(h),d++}else if(U.isHemisphereLight){let E=n.hemi[x];E.direction.setFromMatrixPosition(U.matrixWorld),E.direction.transformDirection(h),x++}}}return{setup:o,setupView:s,state:n}}function bf(i){let t=new KE(i),e=[],n=[];function A(c){l.camera=c,e.length=0,n.length=0}function a(c){e.push(c)}function r(c){n.push(c)}function o(){t.setup(e)}function s(c){t.setupView(e,c)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:A,state:l,setupLights:o,setupLightsView:s,pushLight:a,pushShadow:r}}function qE(i){let t=new WeakMap;function e(A,a=0){let r=t.get(A),o;return r===void 0?(o=new bf(i),t.set(A,[o])):a>=r.length?(o=new bf(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var wr=class extends Tn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},au=class extends Tn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},GE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jE=`uniform sampler2D shadow_pass;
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
}`;function VE(i,t,e){let n=new Fr,A=new bt,a=new bt,r=new Oe,o=new wr({depthPacking:wu}),s=new au,l={},c=e.maxTextureSize,u={[Nn]:Mi,[Mi]:Nn,[qe]:qe},d=new Ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:GE,fragmentShader:jE}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new fe;f.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ee(f,d),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vs;let m=this.type;this.render=function(b,R,K){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||b.length===0)return;let T=i.getRenderTarget(),g=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),S=i.state;S.setBlending(CA),S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);let O=m!==eA&&this.type===eA,F=m===eA&&this.type!==eA;for(let tt=0,P=b.length;tt<P;tt++){let At=b[tt],L=At.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",At,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;A.copy(L.mapSize);let ct=L.getFrameExtents();if(A.multiply(ct),a.copy(L.mapSize),(A.x>c||A.y>c)&&(A.x>c&&(a.x=Math.floor(c/ct.x),A.x=a.x*ct.x,L.mapSize.x=a.x),A.y>c&&(a.y=Math.floor(c/ct.y),A.y=a.y*ct.y,L.mapSize.y=a.y)),L.map===null||O===!0||F===!0){let pt=this.type!==eA?{minFilter:Bi,magFilter:Bi}:{};L.map!==null&&L.map.dispose(),L.map=new Mn(A.x,A.y,pt),L.map.texture.name=At.name+".shadowMap",L.camera.updateProjectionMatrix()}i.setRenderTarget(L.map),i.clear();let W=L.getViewportCount();for(let pt=0;pt<W;pt++){let ht=L.getViewport(pt);r.set(a.x*ht.x,a.y*ht.y,a.x*ht.z,a.y*ht.w),S.viewport(r),L.updateMatrices(At,pt),n=L.getFrustum(),E(R,K,L.camera,At,this.type)}L.isPointLightShadow!==!0&&this.type===eA&&M(L,K),L.needsUpdate=!1}m=this.type,h.needsUpdate=!1,i.setRenderTarget(T,g,I)};function M(b,R){let K=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Mn(A.x,A.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(R,null,K,d,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(R,null,K,p,x,null)}function U(b,R,K,T){let g=null,I=K.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)g=I;else if(g=K.isPointLight===!0?s:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let S=g.uuid,O=R.uuid,F=l[S];F===void 0&&(F={},l[S]=F);let tt=F[O];tt===void 0&&(tt=g.clone(),F[O]=tt,R.addEventListener("dispose",C)),g=tt}if(g.visible=R.visible,g.wireframe=R.wireframe,T===eA?g.side=R.shadowSide!==null?R.shadowSide:R.side:g.side=R.shadowSide!==null?R.shadowSide:u[R.side],g.alphaMap=R.alphaMap,g.alphaTest=R.alphaTest,g.map=R.map,g.clipShadows=R.clipShadows,g.clippingPlanes=R.clippingPlanes,g.clipIntersection=R.clipIntersection,g.displacementMap=R.displacementMap,g.displacementScale=R.displacementScale,g.displacementBias=R.displacementBias,g.wireframeLinewidth=R.wireframeLinewidth,g.linewidth=R.linewidth,K.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let S=i.properties.get(g);S.light=K}return g}function E(b,R,K,T,g){if(b.visible===!1)return;if(b.layers.test(R.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&g===eA)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,b.matrixWorld);let O=t.update(b),F=b.material;if(Array.isArray(F)){let tt=O.groups;for(let P=0,At=tt.length;P<At;P++){let L=tt[P],ct=F[L.materialIndex];if(ct&&ct.visible){let W=U(b,ct,T,g);b.onBeforeShadow(i,b,R,K,O,W,L),i.renderBufferDirect(K,null,O,W,b,L),b.onAfterShadow(i,b,R,K,O,W,L)}}}else if(F.visible){let tt=U(b,F,T,g);b.onBeforeShadow(i,b,R,K,O,tt,null),i.renderBufferDirect(K,null,O,tt,b,null),b.onAfterShadow(i,b,R,K,O,tt,null)}}let S=b.children;for(let O=0,F=S.length;O<F;O++)E(S[O],R,K,T,g)}function C(b){b.target.removeEventListener("dispose",C);for(let K in l){let T=l[K],g=b.target.uuid;g in T&&(T[g].dispose(),delete T[g])}}}var NE={[uc]:pc,[dc]:mc,[fc]:xc,[Wa]:hc,[pc]:uc,[mc]:dc,[xc]:fc,[hc]:Wa};function vE(i,t){function e(){let Z=!1,Kt=new Oe,dt=null,xt=new Oe(0,0,0,0);return{setMask:function(Vt){dt!==Vt&&!Z&&(i.colorMask(Vt,Vt,Vt,Vt),dt=Vt)},setLocked:function(Vt){Z=Vt},setClear:function(Vt,Gt,ne,We,xi){xi===!0&&(Vt*=We,Gt*=We,ne*=We),Kt.set(Vt,Gt,ne,We),xt.equals(Kt)===!1&&(i.clearColor(Vt,Gt,ne,We),xt.copy(Kt))},reset:function(){Z=!1,dt=null,xt.set(-1,0,0,0)}}}function n(){let Z=!1,Kt=!1,dt=null,xt=null,Vt=null;return{setReversed:function(Gt){if(Kt!==Gt){let ne=t.get("EXT_clip_control");Kt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT);let We=Vt;Vt=null,this.setClear(We)}Kt=Gt},getReversed:function(){return Kt},setTest:function(Gt){Gt?st(i.DEPTH_TEST):$(i.DEPTH_TEST)},setMask:function(Gt){dt!==Gt&&!Z&&(i.depthMask(Gt),dt=Gt)},setFunc:function(Gt){if(Kt&&(Gt=NE[Gt]),xt!==Gt){switch(Gt){case uc:i.depthFunc(i.NEVER);break;case pc:i.depthFunc(i.ALWAYS);break;case dc:i.depthFunc(i.LESS);break;case Wa:i.depthFunc(i.LEQUAL);break;case fc:i.depthFunc(i.EQUAL);break;case hc:i.depthFunc(i.GEQUAL);break;case mc:i.depthFunc(i.GREATER);break;case xc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Gt}},setLocked:function(Gt){Z=Gt},setClear:function(Gt){Vt!==Gt&&(Kt&&(Gt=1-Gt),i.clearDepth(Gt),Vt=Gt)},reset:function(){Z=!1,dt=null,xt=null,Vt=null,Kt=!1}}}function A(){let Z=!1,Kt=null,dt=null,xt=null,Vt=null,Gt=null,ne=null,We=null,xi=null;return{setTest:function(Ie){Z||(Ie?st(i.STENCIL_TEST):$(i.STENCIL_TEST))},setMask:function(Ie){Kt!==Ie&&!Z&&(i.stencilMask(Ie),Kt=Ie)},setFunc:function(Ie,dn,Zn){(dt!==Ie||xt!==dn||Vt!==Zn)&&(i.stencilFunc(Ie,dn,Zn),dt=Ie,xt=dn,Vt=Zn)},setOp:function(Ie,dn,Zn){(Gt!==Ie||ne!==dn||We!==Zn)&&(i.stencilOp(Ie,dn,Zn),Gt=Ie,ne=dn,We=Zn)},setLocked:function(Ie){Z=Ie},setClear:function(Ie){xi!==Ie&&(i.clearStencil(Ie),xi=Ie)},reset:function(){Z=!1,Kt=null,dt=null,xt=null,Vt=null,Gt=null,ne=null,We=null,xi=null}}}let a=new e,r=new n,o=new A,s=new WeakMap,l=new WeakMap,c={},u={},d=new WeakMap,p=[],f=null,x=!1,h=null,m=null,M=null,U=null,E=null,C=null,b=null,R=new Pt(0,0,0),K=0,T=!1,g=null,I=null,S=null,O=null,F=null,tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,At=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(At=parseFloat(/^WebGL (\d)/.exec(L)[1]),P=At>=1):L.indexOf("OpenGL ES")!==-1&&(At=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),P=At>=2);let ct=null,W={},pt=i.getParameter(i.SCISSOR_BOX),ht=i.getParameter(i.VIEWPORT),ft=new Oe().fromArray(pt),Y=new Oe().fromArray(ht);function ot(Z,Kt,dt,xt){let Vt=new Uint8Array(4),Gt=i.createTexture();i.bindTexture(Z,Gt),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<dt;ne++)Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?i.texImage3D(Kt,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,Vt):i.texImage2D(Kt+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Vt);return Gt}let mt={};mt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),st(i.DEPTH_TEST),r.setFunc(Wa),v(!1),k(Rd),st(i.CULL_FACE),q(CA);function st(Z){c[Z]!==!0&&(i.enable(Z),c[Z]=!0)}function $(Z){c[Z]!==!1&&(i.disable(Z),c[Z]=!1)}function lt(Z,Kt){return u[Z]!==Kt?(i.bindFramebuffer(Z,Kt),u[Z]=Kt,Z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Kt),Z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Kt),!0):!1}function St(Z,Kt){let dt=p,xt=!1;if(Z){dt=d.get(Kt),dt===void 0&&(dt=[],d.set(Kt,dt));let Vt=Z.textures;if(dt.length!==Vt.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let Gt=0,ne=Vt.length;Gt<ne;Gt++)dt[Gt]=i.COLOR_ATTACHMENT0+Gt;dt.length=Vt.length,xt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,xt=!0);xt&&i.drawBuffers(dt)}function Jt(Z){return f!==Z?(i.useProgram(Z),f=Z,!0):!1}let N={[XA]:i.FUNC_ADD,[Hm]:i.FUNC_SUBTRACT,[_m]:i.FUNC_REVERSE_SUBTRACT};N[$m]=i.MIN,N[tx]=i.MAX;let j={[ex]:i.ZERO,[ix]:i.ONE,[nx]:i.SRC_COLOR,[lc]:i.SRC_ALPHA,[lx]:i.SRC_ALPHA_SATURATE,[ox]:i.DST_COLOR,[ax]:i.DST_ALPHA,[Ax]:i.ONE_MINUS_SRC_COLOR,[cc]:i.ONE_MINUS_SRC_ALPHA,[sx]:i.ONE_MINUS_DST_COLOR,[rx]:i.ONE_MINUS_DST_ALPHA,[cx]:i.CONSTANT_COLOR,[ux]:i.ONE_MINUS_CONSTANT_COLOR,[px]:i.CONSTANT_ALPHA,[dx]:i.ONE_MINUS_CONSTANT_ALPHA};function q(Z,Kt,dt,xt,Vt,Gt,ne,We,xi,Ie){if(Z===CA){x===!0&&($(i.BLEND),x=!1);return}if(x===!1&&(st(i.BLEND),x=!0),Z!==Dm){if(Z!==h||Ie!==T){if((m!==XA||E!==XA)&&(i.blendEquation(i.FUNC_ADD),m=XA,E=XA),Ie)switch(Z){case La:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case es:i.blendFunc(i.ONE,i.ONE);break;case yd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Id:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case La:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case es:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case yd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Id:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}M=null,U=null,C=null,b=null,R.set(0,0,0),K=0,h=Z,T=Ie}return}Vt=Vt||Kt,Gt=Gt||dt,ne=ne||xt,(Kt!==m||Vt!==E)&&(i.blendEquationSeparate(N[Kt],N[Vt]),m=Kt,E=Vt),(dt!==M||xt!==U||Gt!==C||ne!==b)&&(i.blendFuncSeparate(j[dt],j[xt],j[Gt],j[ne]),M=dt,U=xt,C=Gt,b=ne),(We.equals(R)===!1||xi!==K)&&(i.blendColor(We.r,We.g,We.b,xi),R.copy(We),K=xi),h=Z,T=!1}function D(Z,Kt){Z.side===qe?$(i.CULL_FACE):st(i.CULL_FACE);let dt=Z.side===Mi;Kt&&(dt=!dt),v(dt),Z.blending===La&&Z.transparent===!1?q(CA):q(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),r.setFunc(Z.depthFunc),r.setTest(Z.depthTest),r.setMask(Z.depthWrite),a.setMask(Z.colorWrite);let xt=Z.stencilWrite;o.setTest(xt),xt&&(o.setMask(Z.stencilWriteMask),o.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),o.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),it(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):$(i.SAMPLE_ALPHA_TO_COVERAGE)}function v(Z){g!==Z&&(Z?i.frontFace(i.CW):i.frontFace(i.CCW),g=Z)}function k(Z){Z!==Ym?(st(i.CULL_FACE),Z!==I&&(Z===Rd?i.cullFace(i.BACK):Z===Zm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$(i.CULL_FACE),I=Z}function Q(Z){Z!==S&&(P&&i.lineWidth(Z),S=Z)}function it(Z,Kt,dt){Z?(st(i.POLYGON_OFFSET_FILL),(O!==Kt||F!==dt)&&(i.polygonOffset(Kt,dt),O=Kt,F=dt)):$(i.POLYGON_OFFSET_FILL)}function X(Z){Z?st(i.SCISSOR_TEST):$(i.SCISSOR_TEST)}function G(Z){Z===void 0&&(Z=i.TEXTURE0+tt-1),ct!==Z&&(i.activeTexture(Z),ct=Z)}function y(Z,Kt,dt){dt===void 0&&(ct===null?dt=i.TEXTURE0+tt-1:dt=ct);let xt=W[dt];xt===void 0&&(xt={type:void 0,texture:void 0},W[dt]=xt),(xt.type!==Z||xt.texture!==Kt)&&(ct!==dt&&(i.activeTexture(dt),ct=dt),i.bindTexture(Z,Kt||mt[Z]),xt.type=Z,xt.texture=Kt)}function J(){let Z=W[ct];Z!==void 0&&Z.type!==void 0&&(i.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function B(){try{i.compressedTexImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function et(){try{i.compressedTexImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function nt(){try{i.texSubImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Tt(){try{i.texSubImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Zt(){try{i.texStorage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Et(){try{i.texStorage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ot(){try{i.texImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Dt(){try{i.texImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function $t(Z){ft.equals(Z)===!1&&(i.scissor(Z.x,Z.y,Z.z,Z.w),ft.copy(Z))}function kt(Z){Y.equals(Z)===!1&&(i.viewport(Z.x,Z.y,Z.z,Z.w),Y.copy(Z))}function Ue(Z,Kt){let dt=l.get(Kt);dt===void 0&&(dt=new WeakMap,l.set(Kt,dt));let xt=dt.get(Z);xt===void 0&&(xt=i.getUniformBlockIndex(Kt,Z.name),dt.set(Z,xt))}function oe(Z,Kt){let xt=l.get(Kt).get(Z);s.get(Kt)!==xt&&(i.uniformBlockBinding(Kt,xt,Z.__bindingPointIndex),s.set(Kt,xt))}function je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},ct=null,W={},u={},d=new WeakMap,p=[],f=null,x=!1,h=null,m=null,M=null,U=null,E=null,C=null,b=null,R=new Pt(0,0,0),K=0,T=!1,g=null,I=null,S=null,O=null,F=null,ft.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:st,disable:$,bindFramebuffer:lt,drawBuffers:St,useProgram:Jt,setBlending:q,setMaterial:D,setFlipSided:v,setCullFace:k,setLineWidth:Q,setPolygonOffset:it,setScissorTest:X,activeTexture:G,bindTexture:y,unbindTexture:J,compressedTexImage2D:B,compressedTexImage3D:et,texImage2D:Ot,texImage3D:Dt,updateUBOMapping:Ue,uniformBlockBinding:oe,texStorage2D:Zt,texStorage3D:Et,texSubImage2D:nt,texSubImage3D:Tt,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Mt,scissor:$t,viewport:kt,reset:je}}function Rf(i,t,e,n){let A=OE(n);switch(e){case zf:return i*t;case Pf:return i*t;case Yf:return i*t*2;case vu:return i*t/A.components*A.byteLength;case Ou:return i*t/A.components*A.byteLength;case Zf:return i*t*2/A.components*A.byteLength;case ku:return i*t*2/A.components*A.byteLength;case Wf:return i*t*3/A.components*A.byteLength;case En:return i*t*4/A.components*A.byteLength;case Fu:return i*t*4/A.components*A.byteLength;case Do:case Ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _o:case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sc:case bc:return Math.max(i,16)*Math.max(t,8)/4;case Tc:case gc:return Math.max(i,8)*Math.max(t,8)/2;case Rc:case yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case qc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case vc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Jc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ts:case Bc:case Qc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xf:case zc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Wc:case Pc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function OE(i){switch(i){case AA:case Lf:return{byteLength:1,components:1};case Vr:case Bf:case Pr:return{byteLength:2,components:1};case Vu:case Nu:return{byteLength:2,components:4};case ta:case ju:case Vn:return{byteLength:4,components:1};case Qf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function kE(i,t,e,n,A,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,s=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new bt,c=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(G,y){return p?new OffscreenCanvas(G,y):vr("canvas")}function x(G,y,J){let B=1,et=X(G);if((et.width>J||et.height>J)&&(B=J/Math.max(et.width,et.height)),B<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){let nt=Math.floor(B*et.width),Tt=Math.floor(B*et.height);u===void 0&&(u=f(nt,Tt));let Ut=y?f(nt,Tt):u;return Ut.width=nt,Ut.height=Tt,Ut.getContext("2d").drawImage(G,0,0,nt,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+nt+"x"+Tt+")."),Ut}else return"data"in G&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),G;return G}function h(G){return G.generateMipmaps}function m(G){i.generateMipmap(G)}function M(G){return G.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?i.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function U(G,y,J,B,et=!1){if(G!==null){if(i[G]!==void 0)return i[G];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let nt=y;if(y===i.RED&&(J===i.FLOAT&&(nt=i.R32F),J===i.HALF_FLOAT&&(nt=i.R16F),J===i.UNSIGNED_BYTE&&(nt=i.R8)),y===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(nt=i.R8UI),J===i.UNSIGNED_SHORT&&(nt=i.R16UI),J===i.UNSIGNED_INT&&(nt=i.R32UI),J===i.BYTE&&(nt=i.R8I),J===i.SHORT&&(nt=i.R16I),J===i.INT&&(nt=i.R32I)),y===i.RG&&(J===i.FLOAT&&(nt=i.RG32F),J===i.HALF_FLOAT&&(nt=i.RG16F),J===i.UNSIGNED_BYTE&&(nt=i.RG8)),y===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(nt=i.RG8UI),J===i.UNSIGNED_SHORT&&(nt=i.RG16UI),J===i.UNSIGNED_INT&&(nt=i.RG32UI),J===i.BYTE&&(nt=i.RG8I),J===i.SHORT&&(nt=i.RG16I),J===i.INT&&(nt=i.RG32I)),y===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),J===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),J===i.UNSIGNED_INT&&(nt=i.RGB32UI),J===i.BYTE&&(nt=i.RGB8I),J===i.SHORT&&(nt=i.RGB16I),J===i.INT&&(nt=i.RGB32I)),y===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),J===i.UNSIGNED_INT&&(nt=i.RGBA32UI),J===i.BYTE&&(nt=i.RGBA8I),J===i.SHORT&&(nt=i.RGBA16I),J===i.INT&&(nt=i.RGBA32I)),y===i.RGB&&J===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),y===i.RGBA){let Tt=et?ks:Me.getTransfer(B);J===i.FLOAT&&(nt=i.RGBA32F),J===i.HALF_FLOAT&&(nt=i.RGBA16F),J===i.UNSIGNED_BYTE&&(nt=Tt===Ke?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function E(G,y){let J;return G?y===null||y===ta||y===Za?J=i.DEPTH24_STENCIL8:y===Vn?J=i.DEPTH32F_STENCIL8:y===Vr&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ta||y===Za?J=i.DEPTH_COMPONENT24:y===Vn?J=i.DEPTH_COMPONENT32F:y===Vr&&(J=i.DEPTH_COMPONENT16),J}function C(G,y){return h(G)===!0||G.isFramebufferTexture&&G.minFilter!==Bi&&G.minFilter!==jn?Math.log2(Math.max(y.width,y.height))+1:G.mipmaps!==void 0&&G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?y.mipmaps.length:1}function b(G){let y=G.target;y.removeEventListener("dispose",b),K(y),y.isVideoTexture&&c.delete(y)}function R(G){let y=G.target;y.removeEventListener("dispose",R),g(y)}function K(G){let y=n.get(G);if(y.__webglInit===void 0)return;let J=G.source,B=d.get(J);if(B){let et=B[y.__cacheKey];et.usedTimes--,et.usedTimes===0&&T(G),Object.keys(B).length===0&&d.delete(J)}n.remove(G)}function T(G){let y=n.get(G);i.deleteTexture(y.__webglTexture);let J=G.source,B=d.get(J);delete B[y.__cacheKey],r.memory.textures--}function g(G){let y=n.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),n.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(y.__webglFramebuffer[B]))for(let et=0;et<y.__webglFramebuffer[B].length;et++)i.deleteFramebuffer(y.__webglFramebuffer[B][et]);else i.deleteFramebuffer(y.__webglFramebuffer[B]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[B])}else{if(Array.isArray(y.__webglFramebuffer))for(let B=0;B<y.__webglFramebuffer.length;B++)i.deleteFramebuffer(y.__webglFramebuffer[B]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let B=0;B<y.__webglColorRenderbuffer.length;B++)y.__webglColorRenderbuffer[B]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[B]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let J=G.textures;for(let B=0,et=J.length;B<et;B++){let nt=n.get(J[B]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),r.memory.textures--),n.remove(J[B])}n.remove(G)}let I=0;function S(){I=0}function O(){let G=I;return G>=A.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+G+" texture units while this GPU supports only "+A.maxTextures),I+=1,G}function F(G){let y=[];return y.push(G.wrapS),y.push(G.wrapT),y.push(G.wrapR||0),y.push(G.magFilter),y.push(G.minFilter),y.push(G.anisotropy),y.push(G.internalFormat),y.push(G.format),y.push(G.type),y.push(G.generateMipmaps),y.push(G.premultiplyAlpha),y.push(G.flipY),y.push(G.unpackAlignment),y.push(G.colorSpace),y.join()}function tt(G,y){let J=n.get(G);if(G.isVideoTexture&&Q(G),G.isRenderTargetTexture===!1&&G.version>0&&J.__version!==G.version){let B=G.image;if(B===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(J,G,y);return}}e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+y)}function P(G,y){let J=n.get(G);if(G.version>0&&J.__version!==G.version){Y(J,G,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+y)}function At(G,y){let J=n.get(G);if(G.version>0&&J.__version!==G.version){Y(J,G,y);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+y)}function L(G,y){let J=n.get(G);if(G.version>0&&J.__version!==G.version){ot(J,G,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+y)}let ct={[nn]:i.REPEAT,[_A]:i.CLAMP_TO_EDGE,[Mc]:i.MIRRORED_REPEAT},W={[Bi]:i.NEAREST,[gx]:i.NEAREST_MIPMAP_NEAREST,[So]:i.NEAREST_MIPMAP_LINEAR,[jn]:i.LINEAR,[Gl]:i.LINEAR_MIPMAP_NEAREST,[$A]:i.LINEAR_MIPMAP_LINEAR},pt={[yx]:i.NEVER,[jx]:i.ALWAYS,[Ix]:i.LESS,[Df]:i.LEQUAL,[Cx]:i.EQUAL,[Gx]:i.GEQUAL,[Kx]:i.GREATER,[qx]:i.NOTEQUAL};function ht(G,y){if(y.type===Vn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===jn||y.magFilter===Gl||y.magFilter===So||y.magFilter===$A||y.minFilter===jn||y.minFilter===Gl||y.minFilter===So||y.minFilter===$A)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(G,i.TEXTURE_WRAP_S,ct[y.wrapS]),i.texParameteri(G,i.TEXTURE_WRAP_T,ct[y.wrapT]),(G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY)&&i.texParameteri(G,i.TEXTURE_WRAP_R,ct[y.wrapR]),i.texParameteri(G,i.TEXTURE_MAG_FILTER,W[y.magFilter]),i.texParameteri(G,i.TEXTURE_MIN_FILTER,W[y.minFilter]),y.compareFunction&&(i.texParameteri(G,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(G,i.TEXTURE_COMPARE_FUNC,pt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Bi||y.minFilter!==So&&y.minFilter!==$A||y.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(G,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,A.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ft(G,y){let J=!1;G.__webglInit===void 0&&(G.__webglInit=!0,y.addEventListener("dispose",b));let B=y.source,et=d.get(B);et===void 0&&(et={},d.set(B,et));let nt=F(y);if(nt!==G.__cacheKey){et[nt]===void 0&&(et[nt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,J=!0),et[nt].usedTimes++;let Tt=et[G.__cacheKey];Tt!==void 0&&(et[G.__cacheKey].usedTimes--,Tt.usedTimes===0&&T(y)),G.__cacheKey=nt,G.__webglTexture=et[nt].texture}return J}function Y(G,y,J){let B=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(B=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(B=i.TEXTURE_3D);let et=ft(G,y),nt=y.source;e.bindTexture(B,G.__webglTexture,i.TEXTURE0+J);let Tt=n.get(nt);if(nt.version!==Tt.__version||et===!0){e.activeTexture(i.TEXTURE0+J);let Ut=Me.getPrimaries(Me.workingColorSpace),Mt=y.colorSpace===IA?null:Me.getPrimaries(y.colorSpace),Zt=y.colorSpace===IA||Ut===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let Et=x(y.image,!1,A.maxTextureSize);Et=it(y,Et);let Ot=a.convert(y.format,y.colorSpace),Dt=a.convert(y.type),$t=U(y.internalFormat,Ot,Dt,y.colorSpace,y.isVideoTexture);ht(B,y);let kt,Ue=y.mipmaps,oe=y.isVideoTexture!==!0,je=Tt.__version===void 0||et===!0,Z=nt.dataReady,Kt=C(y,Et);if(y.isDepthTexture)$t=E(y.format===Xa,y.type),je&&(oe?e.texStorage2D(i.TEXTURE_2D,1,$t,Et.width,Et.height):e.texImage2D(i.TEXTURE_2D,0,$t,Et.width,Et.height,0,Ot,Dt,null));else if(y.isDataTexture)if(Ue.length>0){oe&&je&&e.texStorage2D(i.TEXTURE_2D,Kt,$t,Ue[0].width,Ue[0].height);for(let dt=0,xt=Ue.length;dt<xt;dt++)kt=Ue[dt],oe?Z&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,kt.width,kt.height,Ot,Dt,kt.data):e.texImage2D(i.TEXTURE_2D,dt,$t,kt.width,kt.height,0,Ot,Dt,kt.data);y.generateMipmaps=!1}else oe?(je&&e.texStorage2D(i.TEXTURE_2D,Kt,$t,Et.width,Et.height),Z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et.width,Et.height,Ot,Dt,Et.data)):e.texImage2D(i.TEXTURE_2D,0,$t,Et.width,Et.height,0,Ot,Dt,Et.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){oe&&je&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,$t,Ue[0].width,Ue[0].height,Et.depth);for(let dt=0,xt=Ue.length;dt<xt;dt++)if(kt=Ue[dt],y.format!==En)if(Ot!==null)if(oe){if(Z)if(y.layerUpdates.size>0){let Vt=Rf(kt.width,kt.height,y.format,y.type);for(let Gt of y.layerUpdates){let ne=kt.data.subarray(Gt*Vt/kt.data.BYTES_PER_ELEMENT,(Gt+1)*Vt/kt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,Gt,kt.width,kt.height,1,Ot,ne)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,kt.width,kt.height,Et.depth,Ot,kt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,$t,kt.width,kt.height,Et.depth,0,kt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,kt.width,kt.height,Et.depth,Ot,Dt,kt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,$t,kt.width,kt.height,Et.depth,0,Ot,Dt,kt.data)}else{oe&&je&&e.texStorage2D(i.TEXTURE_2D,Kt,$t,Ue[0].width,Ue[0].height);for(let dt=0,xt=Ue.length;dt<xt;dt++)kt=Ue[dt],y.format!==En?Ot!==null?oe?Z&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,kt.width,kt.height,Ot,kt.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,$t,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Z&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,kt.width,kt.height,Ot,Dt,kt.data):e.texImage2D(i.TEXTURE_2D,dt,$t,kt.width,kt.height,0,Ot,Dt,kt.data)}else if(y.isDataArrayTexture)if(oe){if(je&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,$t,Et.width,Et.height,Et.depth),Z)if(y.layerUpdates.size>0){let dt=Rf(Et.width,Et.height,y.format,y.type);for(let xt of y.layerUpdates){let Vt=Et.data.subarray(xt*dt/Et.data.BYTES_PER_ELEMENT,(xt+1)*dt/Et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,Et.width,Et.height,1,Ot,Dt,Vt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,Ot,Dt,Et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$t,Et.width,Et.height,Et.depth,0,Ot,Dt,Et.data);else if(y.isData3DTexture)oe?(je&&e.texStorage3D(i.TEXTURE_3D,Kt,$t,Et.width,Et.height,Et.depth),Z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,Ot,Dt,Et.data)):e.texImage3D(i.TEXTURE_3D,0,$t,Et.width,Et.height,Et.depth,0,Ot,Dt,Et.data);else if(y.isFramebufferTexture){if(je)if(oe)e.texStorage2D(i.TEXTURE_2D,Kt,$t,Et.width,Et.height);else{let dt=Et.width,xt=Et.height;for(let Vt=0;Vt<Kt;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,$t,dt,xt,0,Ot,Dt,null),dt>>=1,xt>>=1}}else if(Ue.length>0){if(oe&&je){let dt=X(Ue[0]);e.texStorage2D(i.TEXTURE_2D,Kt,$t,dt.width,dt.height)}for(let dt=0,xt=Ue.length;dt<xt;dt++)kt=Ue[dt],oe?Z&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Ot,Dt,kt):e.texImage2D(i.TEXTURE_2D,dt,$t,Ot,Dt,kt);y.generateMipmaps=!1}else if(oe){if(je){let dt=X(Et);e.texStorage2D(i.TEXTURE_2D,Kt,$t,dt.width,dt.height)}Z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ot,Dt,Et)}else e.texImage2D(i.TEXTURE_2D,0,$t,Ot,Dt,Et);h(y)&&m(B),Tt.__version=nt.version,y.onUpdate&&y.onUpdate(y)}G.__version=y.version}function ot(G,y,J){if(y.image.length!==6)return;let B=ft(G,y),et=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+J);let nt=n.get(et);if(et.version!==nt.__version||B===!0){e.activeTexture(i.TEXTURE0+J);let Tt=Me.getPrimaries(Me.workingColorSpace),Ut=y.colorSpace===IA?null:Me.getPrimaries(y.colorSpace),Mt=y.colorSpace===IA||Tt===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let Zt=y.isCompressedTexture||y.image[0].isCompressedTexture,Et=y.image[0]&&y.image[0].isDataTexture,Ot=[];for(let xt=0;xt<6;xt++)!Zt&&!Et?Ot[xt]=x(y.image[xt],!0,A.maxCubemapSize):Ot[xt]=Et?y.image[xt].image:y.image[xt],Ot[xt]=it(y,Ot[xt]);let Dt=Ot[0],$t=a.convert(y.format,y.colorSpace),kt=a.convert(y.type),Ue=U(y.internalFormat,$t,kt,y.colorSpace),oe=y.isVideoTexture!==!0,je=nt.__version===void 0||B===!0,Z=et.dataReady,Kt=C(y,Dt);ht(i.TEXTURE_CUBE_MAP,y);let dt;if(Zt){oe&&je&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,Ue,Dt.width,Dt.height);for(let xt=0;xt<6;xt++){dt=Ot[xt].mipmaps;for(let Vt=0;Vt<dt.length;Vt++){let Gt=dt[Vt];y.format!==En?$t!==null?oe?Z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Vt,0,0,Gt.width,Gt.height,$t,Gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Vt,Ue,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Vt,0,0,Gt.width,Gt.height,$t,kt,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Vt,Ue,Gt.width,Gt.height,0,$t,kt,Gt.data)}}}else{if(dt=y.mipmaps,oe&&je){dt.length>0&&Kt++;let xt=X(Ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,Ue,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Et){oe?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Ot[xt].width,Ot[xt].height,$t,kt,Ot[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Ue,Ot[xt].width,Ot[xt].height,0,$t,kt,Ot[xt].data);for(let Vt=0;Vt<dt.length;Vt++){let ne=dt[Vt].image[xt].image;oe?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Vt+1,0,0,ne.width,ne.height,$t,kt,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Vt+1,Ue,ne.width,ne.height,0,$t,kt,ne.data)}}else{oe?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,$t,kt,Ot[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Ue,$t,kt,Ot[xt]);for(let Vt=0;Vt<dt.length;Vt++){let Gt=dt[Vt];oe?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Vt+1,0,0,$t,kt,Gt.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Vt+1,Ue,$t,kt,Gt.image[xt])}}}h(y)&&m(i.TEXTURE_CUBE_MAP),nt.__version=et.version,y.onUpdate&&y.onUpdate(y)}G.__version=y.version}function mt(G,y,J,B,et,nt){let Tt=a.convert(J.format,J.colorSpace),Ut=a.convert(J.type),Mt=U(J.internalFormat,Tt,Ut,J.colorSpace),Zt=n.get(y),Et=n.get(J);if(Et.__renderTarget=y,!Zt.__hasExternalTextures){let Ot=Math.max(1,y.width>>nt),Dt=Math.max(1,y.height>>nt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,nt,Mt,Ot,Dt,y.depth,0,Tt,Ut,null):e.texImage2D(et,nt,Mt,Ot,Dt,0,Tt,Ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,G),k(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,B,et,Et.__webglTexture,0,v(y)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,B,et,Et.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(G,y,J){if(i.bindRenderbuffer(i.RENDERBUFFER,G),y.depthBuffer){let B=y.depthTexture,et=B&&B.isDepthTexture?B.type:null,nt=E(y.stencilBuffer,et),Tt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=v(y);k(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut,nt,y.width,y.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,nt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,nt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,G)}else{let B=y.textures;for(let et=0;et<B.length;et++){let nt=B[et],Tt=a.convert(nt.format,nt.colorSpace),Ut=a.convert(nt.type),Mt=U(nt.internalFormat,Tt,Ut,nt.colorSpace),Zt=v(y);J&&k(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,Mt,y.width,y.height):k(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zt,Mt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $(G,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,G),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let B=n.get(y.depthTexture);B.__renderTarget=y,(!B.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),tt(y.depthTexture,0);let et=B.__webglTexture,nt=v(y);if(y.depthTexture.format===Ba)k(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(y.depthTexture.format===Xa)k(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function lt(G){let y=n.get(G),J=G.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==G.depthTexture){let B=G.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),B){let et=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,B.removeEventListener("dispose",et)};B.addEventListener("dispose",et),y.__depthDisposeCallback=et}y.__boundDepthTexture=B}if(G.depthTexture&&!y.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");$(y.__webglFramebuffer,G)}else if(J){y.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[B]),y.__webglDepthbuffer[B]===void 0)y.__webglDepthbuffer[B]=i.createRenderbuffer(),st(y.__webglDepthbuffer[B],G,!1);else{let et=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=y.__webglDepthbuffer[B];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),st(y.__webglDepthbuffer,G,!1);else{let B=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function St(G,y,J){let B=n.get(G);y!==void 0&&mt(B.__webglFramebuffer,G,G.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&lt(G)}function Jt(G){let y=G.texture,J=n.get(G),B=n.get(y);G.addEventListener("dispose",R);let et=G.textures,nt=G.isWebGLCubeRenderTarget===!0,Tt=et.length>1;if(Tt||(B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture()),B.__version=y.version,r.memory.textures++),nt){J.__webglFramebuffer=[];for(let Ut=0;Ut<6;Ut++)if(y.mipmaps&&y.mipmaps.length>0){J.__webglFramebuffer[Ut]=[];for(let Mt=0;Mt<y.mipmaps.length;Mt++)J.__webglFramebuffer[Ut][Mt]=i.createFramebuffer()}else J.__webglFramebuffer[Ut]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){J.__webglFramebuffer=[];for(let Ut=0;Ut<y.mipmaps.length;Ut++)J.__webglFramebuffer[Ut]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let Ut=0,Mt=et.length;Ut<Mt;Ut++){let Zt=n.get(et[Ut]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=i.createTexture(),r.memory.textures++)}if(G.samples>0&&k(G)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Ut=0;Ut<et.length;Ut++){let Mt=et[Ut];J.__webglColorRenderbuffer[Ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[Ut]);let Zt=a.convert(Mt.format,Mt.colorSpace),Et=a.convert(Mt.type),Ot=U(Mt.internalFormat,Zt,Et,Mt.colorSpace,G.isXRRenderTarget===!0),Dt=v(G);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,Ot,G.width,G.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,J.__webglColorRenderbuffer[Ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),G.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),st(J.__webglDepthRenderbuffer,G,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture),ht(i.TEXTURE_CUBE_MAP,y);for(let Ut=0;Ut<6;Ut++)if(y.mipmaps&&y.mipmaps.length>0)for(let Mt=0;Mt<y.mipmaps.length;Mt++)mt(J.__webglFramebuffer[Ut][Mt],G,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Mt);else mt(J.__webglFramebuffer[Ut],G,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0);h(y)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let Ut=0,Mt=et.length;Ut<Mt;Ut++){let Zt=et[Ut],Et=n.get(Zt);e.bindTexture(i.TEXTURE_2D,Et.__webglTexture),ht(i.TEXTURE_2D,Zt),mt(J.__webglFramebuffer,G,Zt,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,0),h(Zt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Ut=i.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(Ut=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ut,B.__webglTexture),ht(Ut,y),y.mipmaps&&y.mipmaps.length>0)for(let Mt=0;Mt<y.mipmaps.length;Mt++)mt(J.__webglFramebuffer[Mt],G,y,i.COLOR_ATTACHMENT0,Ut,Mt);else mt(J.__webglFramebuffer,G,y,i.COLOR_ATTACHMENT0,Ut,0);h(y)&&m(Ut),e.unbindTexture()}G.depthBuffer&&lt(G)}function N(G){let y=G.textures;for(let J=0,B=y.length;J<B;J++){let et=y[J];if(h(et)){let nt=M(G),Tt=n.get(et).__webglTexture;e.bindTexture(nt,Tt),m(nt),e.unbindTexture()}}}let j=[],q=[];function D(G){if(G.samples>0){if(k(G)===!1){let y=G.textures,J=G.width,B=G.height,et=i.COLOR_BUFFER_BIT,nt=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(G),Ut=y.length>1;if(Ut)for(let Mt=0;Mt<y.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Mt=0;Mt<y.length;Mt++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),Ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Mt]);let Zt=n.get(y[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Zt,0)}i.blitFramebuffer(0,0,J,B,0,0,J,B,et,i.NEAREST),s===!0&&(j.length=0,q.length=0,j.push(i.COLOR_ATTACHMENT0+Mt),G.depthBuffer&&G.resolveDepthBuffer===!1&&(j.push(nt),q.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,j))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ut)for(let Mt=0;Mt<y.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Mt]);let Zt=n.get(y[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,Zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.resolveDepthBuffer===!1&&s){let y=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function v(G){return Math.min(A.maxSamples,G.samples)}function k(G){let y=n.get(G);return G.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Q(G){let y=r.render.frame;c.get(G)!==y&&(c.set(G,y),G.update())}function it(G,y){let J=G.colorSpace,B=G.format,et=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||J!==er&&J!==IA&&(Me.getTransfer(J)===Ke?(B!==En||et!==AA)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),y}function X(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(l.width=G.naturalWidth||G.width,l.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(l.width=G.displayWidth,l.height=G.displayHeight):(l.width=G.width,l.height=G.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=S,this.setTexture2D=tt,this.setTexture2DArray=P,this.setTexture3D=At,this.setTextureCube=L,this.rebindTextures=St,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=D,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=k}function FE(i,t){function e(n,A=IA){let a,r=Me.getTransfer(A);if(n===AA)return i.UNSIGNED_BYTE;if(n===Vu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lf)return i.BYTE;if(n===Bf)return i.SHORT;if(n===Vr)return i.UNSIGNED_SHORT;if(n===ju)return i.INT;if(n===ta)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===Pr)return i.HALF_FLOAT;if(n===zf)return i.ALPHA;if(n===Wf)return i.RGB;if(n===En)return i.RGBA;if(n===Pf)return i.LUMINANCE;if(n===Yf)return i.LUMINANCE_ALPHA;if(n===Ba)return i.DEPTH_COMPONENT;if(n===Xa)return i.DEPTH_STENCIL;if(n===vu)return i.RED;if(n===Ou)return i.RED_INTEGER;if(n===Zf)return i.RG;if(n===ku)return i.RG_INTEGER;if(n===Fu)return i.RGBA_INTEGER;if(n===Do||n===Ho||n===_o||n===$o)if(r===Ke)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Do)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ho)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_o)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$o)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Do)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ho)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_o)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$o)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tc||n===Sc||n===gc||n===bc)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Tc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rc||n===yc||n===Ic)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Rc||n===yc)return r===Ke?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Ic)return r===Ke?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Cc||n===Kc||n===qc||n===Gc||n===jc||n===Vc||n===Nc||n===vc||n===Oc||n===kc||n===Fc||n===wc||n===Jc||n===Lc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Cc)return r===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kc)return r===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qc)return r===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gc)return r===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jc)return r===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vc)return r===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nc)return r===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vc)return r===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oc)return r===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kc)return r===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fc)return r===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wc)return r===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jc)return r===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lc)return r===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ts||n===Bc||n===Qc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===ts)return r===Ke?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xf||n===zc||n===Wc||n===Pc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===ts)return a.COMPRESSED_RED_RGTC1_EXT;if(n===zc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Za?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ru=class extends fi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},oi=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},wE={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let A=null,a=null,r=null,o=this._targetRay,s=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let x of t.hand.values()){let h=e.getJointPose(x,n),m=this._getHandJoint(l,x);h!==null&&(m.matrix.fromArray(h.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=h.radius),m.visible=h!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=c.position.distanceTo(u.position),p=.02,f=.005;l.inputState.pinching&&d>p+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else s!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(s.matrix.fromArray(a.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,a.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(a.linearVelocity)):s.hasLinearVelocity=!1,a.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(a.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(A=e.getPose(t.targetRaySpace,n),A===null&&a!==null&&(A=a),A!==null&&(o.matrix.fromArray(A.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,A.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(A.linearVelocity)):o.hasLinearVelocity=!1,A.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(A.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wE)))}return o!==null&&(o.visible=A!==null),s!==null&&(s.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new oi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},JE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,LE=`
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

}`,ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let A=new Ii,a=t.properties.get(A);a.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=A}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ti({vertexShader:JE,fragmentShader:LE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new He(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},su=class extends GA{constructor(t,e){super();let n=this,A=null,a=1,r=null,o="local-floor",s=1,l=null,c=null,u=null,d=null,p=null,f=null,x=new ou,h=e.getContextAttributes(),m=null,M=null,U=[],E=[],C=new bt,b=null,R=new fi;R.viewport=new Oe;let K=new fi;K.viewport=new Oe;let T=[R,K],g=new ru,I=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ot=U[Y];return ot===void 0&&(ot=new qr,U[Y]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Y){let ot=U[Y];return ot===void 0&&(ot=new qr,U[Y]=ot),ot.getGripSpace()},this.getHand=function(Y){let ot=U[Y];return ot===void 0&&(ot=new qr,U[Y]=ot),ot.getHandSpace()};function O(Y){let ot=E.indexOf(Y.inputSource);if(ot===-1)return;let mt=U[ot];mt!==void 0&&(mt.update(Y.inputSource,Y.frame,l||r),mt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){A.removeEventListener("select",O),A.removeEventListener("selectstart",O),A.removeEventListener("selectend",O),A.removeEventListener("squeeze",O),A.removeEventListener("squeezestart",O),A.removeEventListener("squeezeend",O),A.removeEventListener("end",F),A.removeEventListener("inputsourceschange",tt);for(let Y=0;Y<U.length;Y++){let ot=E[Y];ot!==null&&(E[Y]=null,U[Y].disconnect(ot))}I=null,S=null,x.reset(),t.setRenderTarget(m),p=null,d=null,u=null,A=null,M=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return A},this.setSession=async function(Y){if(A=Y,A!==null){if(m=t.getRenderTarget(),A.addEventListener("select",O),A.addEventListener("selectstart",O),A.addEventListener("selectend",O),A.addEventListener("squeeze",O),A.addEventListener("squeezestart",O),A.addEventListener("squeezeend",O),A.addEventListener("end",F),A.addEventListener("inputsourceschange",tt),h.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(C),A.renderState.layers===void 0){let ot={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(A,e,ot),A.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Mn(p.framebufferWidth,p.framebufferHeight,{format:En,type:AA,colorSpace:t.outputColorSpace,stencilBuffer:h.stencil})}else{let ot=null,mt=null,st=null;h.depth&&(st=h.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=h.stencil?Xa:Ba,mt=h.stencil?Za:ta);let $={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:a};u=new XRWebGLBinding(A,e),d=u.createProjectionLayer($),A.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Mn(d.textureWidth,d.textureHeight,{format:En,type:AA,depthTexture:new ps(d.textureWidth,d.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:h.stencil,colorSpace:t.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(s),l=null,r=await A.requestReferenceSpace(o),ft.setContext(A),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(A!==null)return A.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function tt(Y){for(let ot=0;ot<Y.removed.length;ot++){let mt=Y.removed[ot],st=E.indexOf(mt);st>=0&&(E[st]=null,U[st].disconnect(mt))}for(let ot=0;ot<Y.added.length;ot++){let mt=Y.added[ot],st=E.indexOf(mt);if(st===-1){for(let lt=0;lt<U.length;lt++)if(lt>=E.length){E.push(mt),st=lt;break}else if(E[lt]===null){E[lt]=mt,st=lt;break}if(st===-1)break}let $=U[st];$&&$.connect(mt)}}let P=new w,At=new w;function L(Y,ot,mt){P.setFromMatrixPosition(ot.matrixWorld),At.setFromMatrixPosition(mt.matrixWorld);let st=P.distanceTo(At),$=ot.projectionMatrix.elements,lt=mt.projectionMatrix.elements,St=$[14]/($[10]-1),Jt=$[14]/($[10]+1),N=($[9]+1)/$[5],j=($[9]-1)/$[5],q=($[8]-1)/$[0],D=(lt[8]+1)/lt[0],v=St*q,k=St*D,Q=st/(-q+D),it=Q*-q;if(ot.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(it),Y.translateZ(Q),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),$[10]===-1)Y.projectionMatrix.copy(ot.projectionMatrix),Y.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let X=St+Q,G=Jt+Q,y=v-it,J=k+(st-it),B=N*Jt/G*X,et=j*Jt/G*X;Y.projectionMatrix.makePerspective(y,J,B,et,X,G),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ct(Y,ot){ot===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ot.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(A===null)return;let ot=Y.near,mt=Y.far;x.texture!==null&&(x.depthNear>0&&(ot=x.depthNear),x.depthFar>0&&(mt=x.depthFar)),g.near=K.near=R.near=ot,g.far=K.far=R.far=mt,(I!==g.near||S!==g.far)&&(A.updateRenderState({depthNear:g.near,depthFar:g.far}),I=g.near,S=g.far),R.layers.mask=Y.layers.mask|2,K.layers.mask=Y.layers.mask|4,g.layers.mask=R.layers.mask|K.layers.mask;let st=Y.parent,$=g.cameras;ct(g,st);for(let lt=0;lt<$.length;lt++)ct($[lt],st);$.length===2?L(g,R,K):g.projectionMatrix.copy(R.projectionMatrix),W(Y,g,st)};function W(Y,ot,mt){mt===null?Y.matrix.copy(ot.matrixWorld):(Y.matrix.copy(mt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ot.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ot.projectionMatrix),Y.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Nr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(d===null&&p===null))return s},this.setFoveation=function(Y){s=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(g)};let pt=null;function ht(Y,ot){if(c=ot.getViewerPose(l||r),f=ot,c!==null){let mt=c.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let st=!1;mt.length!==g.cameras.length&&(g.cameras.length=0,st=!0);for(let lt=0;lt<mt.length;lt++){let St=mt[lt],Jt=null;if(p!==null)Jt=p.getViewport(St);else{let j=u.getViewSubImage(d,St);Jt=j.viewport,lt===0&&(t.setRenderTargetTextures(M,j.colorTexture,d.ignoreDepthValues?void 0:j.depthStencilTexture),t.setRenderTarget(M))}let N=T[lt];N===void 0&&(N=new fi,N.layers.enable(lt),N.viewport=new Oe,T[lt]=N),N.matrix.fromArray(St.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(St.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),lt===0&&(g.matrix.copy(N.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),st===!0&&g.cameras.push(N)}let $=A.enabledFeatures;if($&&$.includes("depth-sensing")){let lt=u.getDepthInformation(mt[0]);lt&&lt.isValid&&lt.texture&&x.init(t,lt,A.renderState)}}for(let mt=0;mt<U.length;mt++){let st=E[mt],$=U[mt];st!==null&&$!==void 0&&$.update(st,ot,l||r)}pt&&pt(Y,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),f=null}let ft=new eh;ft.setAnimationLoop(ht),this.setAnimationLoop=function(Y){pt=Y},this.dispose=function(){}}},YA=new an,BE=new de;function QE(i,t){function e(h,m){h.matrixAutoUpdate===!0&&h.updateMatrix(),m.value.copy(h.matrix)}function n(h,m){m.color.getRGB(h.fogColor.value,th(i)),m.isFog?(h.fogNear.value=m.near,h.fogFar.value=m.far):m.isFogExp2&&(h.fogDensity.value=m.density)}function A(h,m,M,U,E){m.isMeshBasicMaterial||m.isMeshLambertMaterial?a(h,m):m.isMeshToonMaterial?(a(h,m),u(h,m)):m.isMeshPhongMaterial?(a(h,m),c(h,m)):m.isMeshStandardMaterial?(a(h,m),d(h,m),m.isMeshPhysicalMaterial&&p(h,m,E)):m.isMeshMatcapMaterial?(a(h,m),f(h,m)):m.isMeshDepthMaterial?a(h,m):m.isMeshDistanceMaterial?(a(h,m),x(h,m)):m.isMeshNormalMaterial?a(h,m):m.isLineBasicMaterial?(r(h,m),m.isLineDashedMaterial&&o(h,m)):m.isPointsMaterial?s(h,m,M,U):m.isSpriteMaterial?l(h,m):m.isShadowMaterial?(h.color.value.copy(m.color),h.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(h,m){h.opacity.value=m.opacity,m.color&&h.diffuse.value.copy(m.color),m.emissive&&h.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(h.map.value=m.map,e(m.map,h.mapTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,e(m.alphaMap,h.alphaMapTransform)),m.bumpMap&&(h.bumpMap.value=m.bumpMap,e(m.bumpMap,h.bumpMapTransform),h.bumpScale.value=m.bumpScale,m.side===Mi&&(h.bumpScale.value*=-1)),m.normalMap&&(h.normalMap.value=m.normalMap,e(m.normalMap,h.normalMapTransform),h.normalScale.value.copy(m.normalScale),m.side===Mi&&h.normalScale.value.negate()),m.displacementMap&&(h.displacementMap.value=m.displacementMap,e(m.displacementMap,h.displacementMapTransform),h.displacementScale.value=m.displacementScale,h.displacementBias.value=m.displacementBias),m.emissiveMap&&(h.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,h.emissiveMapTransform)),m.specularMap&&(h.specularMap.value=m.specularMap,e(m.specularMap,h.specularMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest);let M=t.get(m),U=M.envMap,E=M.envMapRotation;U&&(h.envMap.value=U,YA.copy(E),YA.x*=-1,YA.y*=-1,YA.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(YA.y*=-1,YA.z*=-1),h.envMapRotation.value.setFromMatrix4(BE.makeRotationFromEuler(YA)),h.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=m.reflectivity,h.ior.value=m.ior,h.refractionRatio.value=m.refractionRatio),m.lightMap&&(h.lightMap.value=m.lightMap,h.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,h.lightMapTransform)),m.aoMap&&(h.aoMap.value=m.aoMap,h.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,h.aoMapTransform))}function r(h,m){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,m.map&&(h.map.value=m.map,e(m.map,h.mapTransform))}function o(h,m){h.dashSize.value=m.dashSize,h.totalSize.value=m.dashSize+m.gapSize,h.scale.value=m.scale}function s(h,m,M,U){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,h.size.value=m.size*M,h.scale.value=U*.5,m.map&&(h.map.value=m.map,e(m.map,h.uvTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,e(m.alphaMap,h.alphaMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest)}function l(h,m){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,h.rotation.value=m.rotation,m.map&&(h.map.value=m.map,e(m.map,h.mapTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,e(m.alphaMap,h.alphaMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest)}function c(h,m){h.specular.value.copy(m.specular),h.shininess.value=Math.max(m.shininess,1e-4)}function u(h,m){m.gradientMap&&(h.gradientMap.value=m.gradientMap)}function d(h,m){h.metalness.value=m.metalness,m.metalnessMap&&(h.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,h.metalnessMapTransform)),h.roughness.value=m.roughness,m.roughnessMap&&(h.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,h.roughnessMapTransform)),m.envMap&&(h.envMapIntensity.value=m.envMapIntensity)}function p(h,m,M){h.ior.value=m.ior,m.sheen>0&&(h.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),h.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(h.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,h.sheenColorMapTransform)),m.sheenRoughnessMap&&(h.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,h.sheenRoughnessMapTransform))),m.clearcoat>0&&(h.clearcoat.value=m.clearcoat,h.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(h.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,h.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(h.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Mi&&h.clearcoatNormalScale.value.negate())),m.dispersion>0&&(h.dispersion.value=m.dispersion),m.iridescence>0&&(h.iridescence.value=m.iridescence,h.iridescenceIOR.value=m.iridescenceIOR,h.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(h.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,h.iridescenceMapTransform)),m.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),m.transmission>0&&(h.transmission.value=m.transmission,h.transmissionSamplerMap.value=M.texture,h.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(h.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,h.transmissionMapTransform)),h.thickness.value=m.thickness,m.thicknessMap&&(h.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=m.attenuationDistance,h.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(h.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(h.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=m.specularIntensity,h.specularColor.value.copy(m.specularColor),m.specularColorMap&&(h.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,h.specularColorMapTransform)),m.specularIntensityMap&&(h.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,h.specularIntensityMapTransform))}function f(h,m){m.matcap&&(h.matcap.value=m.matcap)}function x(h,m){let M=t.get(m).light;h.referencePosition.value.setFromMatrixPosition(M.matrixWorld),h.nearDistance.value=M.shadow.camera.near,h.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:A}}function zE(i,t,e,n){let A={},a={},r=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function s(M,U){let E=U.program;n.uniformBlockBinding(M,E)}function l(M,U){let E=A[M.id];E===void 0&&(f(M),E=c(M),A[M.id]=E,M.addEventListener("dispose",h));let C=U.program;n.updateUBOMapping(M,C);let b=t.render.frame;a[M.id]!==b&&(d(M),a[M.id]=b)}function c(M){let U=u();M.__bindingPointIndex=U;let E=i.createBuffer(),C=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,C,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,U,E),E}function u(){for(let M=0;M<o;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let U=A[M.id],E=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,U);for(let b=0,R=E.length;b<R;b++){let K=Array.isArray(E[b])?E[b]:[E[b]];for(let T=0,g=K.length;T<g;T++){let I=K[T];if(p(I,b,T,C)===!0){let S=I.__offset,O=Array.isArray(I.value)?I.value:[I.value],F=0;for(let tt=0;tt<O.length;tt++){let P=O[tt],At=x(P);typeof P=="number"||typeof P=="boolean"?(I.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,S+F,I.__data)):P.isMatrix3?(I.__data[0]=P.elements[0],I.__data[1]=P.elements[1],I.__data[2]=P.elements[2],I.__data[3]=0,I.__data[4]=P.elements[3],I.__data[5]=P.elements[4],I.__data[6]=P.elements[5],I.__data[7]=0,I.__data[8]=P.elements[6],I.__data[9]=P.elements[7],I.__data[10]=P.elements[8],I.__data[11]=0):(P.toArray(I.__data,F),F+=At.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,S,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,U,E,C){let b=M.value,R=U+"_"+E;if(C[R]===void 0)return typeof b=="number"||typeof b=="boolean"?C[R]=b:C[R]=b.clone(),!0;{let K=C[R];if(typeof b=="number"||typeof b=="boolean"){if(K!==b)return C[R]=b,!0}else if(K.equals(b)===!1)return K.copy(b),!0}return!1}function f(M){let U=M.uniforms,E=0,C=16;for(let R=0,K=U.length;R<K;R++){let T=Array.isArray(U[R])?U[R]:[U[R]];for(let g=0,I=T.length;g<I;g++){let S=T[g],O=Array.isArray(S.value)?S.value:[S.value];for(let F=0,tt=O.length;F<tt;F++){let P=O[F],At=x(P),L=E%C,ct=L%At.boundary,W=L+ct;E+=ct,W!==0&&C-W<At.storage&&(E+=C-W),S.__data=new Float32Array(At.storage/Float32Array.BYTES_PER_ELEMENT),S.__offset=E,E+=At.storage}}}let b=E%C;return b>0&&(E+=C-b),M.__size=E,M.__cache={},this}function x(M){let U={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(U.boundary=4,U.storage=4):M.isVector2?(U.boundary=8,U.storage=8):M.isVector3||M.isColor?(U.boundary=16,U.storage=12):M.isVector4?(U.boundary=16,U.storage=16):M.isMatrix3?(U.boundary=48,U.storage=48):M.isMatrix4?(U.boundary=64,U.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),U}function h(M){let U=M.target;U.removeEventListener("dispose",h);let E=r.indexOf(U.__bindingPointIndex);r.splice(E,1),i.deleteBuffer(A[U.id]),delete A[U.id],delete a[U.id]}function m(){for(let M in A)i.deleteBuffer(A[M]);r=[],A={},a={}}return{bind:s,update:l,dispose:m}}var ds=class{constructor(t={}){let{canvas:e=Xx(),context:n=null,depth:A=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let f=new Uint32Array(4),x=new Int32Array(4),h=null,m=null,M=[],U=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ri,this.toneMapping=KA,this.toneMappingExposure=1;let E=this,C=!1,b=0,R=0,K=null,T=-1,g=null,I=new Oe,S=new Oe,O=null,F=new Pt(0),tt=0,P=e.width,At=e.height,L=1,ct=null,W=null,pt=new Oe(0,0,P,At),ht=new Oe(0,0,P,At),ft=!1,Y=new Fr,ot=!1,mt=!1,st=new de,$=new de,lt=new w,St=new Oe,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},N=!1;function j(){return K===null?L:1}let q=n;function D(V,H){return e.getContext(V,H)}try{let V={alpha:!0,depth:A,stencil:a,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Gt,!1),q===null){let H="webgl2";if(q=D(H,V),q===null)throw D(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(V){throw console.error("THREE.WebGLRenderer: "+V.message),V}let v,k,Q,it,X,G,y,J,B,et,nt,Tt,Ut,Mt,Zt,Et,Ot,Dt,$t,kt,Ue,oe,je,Z;function Kt(){v=new r2(q),v.init(),oe=new FE(q,v),k=new t2(q,v,t,oe),Q=new vE(q,v),k.reverseDepthBuffer&&d&&Q.buffers.depth.setReversed(!0),it=new l2(q),X=new SE,G=new kE(q,v,Q,X,k,oe,it),y=new i2(E),J=new a2(E),B=new m1(q),je=new _U(q,B),et=new o2(q,B,it,je),nt=new u2(q,et,B,it),$t=new c2(q,k,G),Et=new e2(X),Tt=new TE(E,y,J,v,k,je,Et),Ut=new QE(E,X),Mt=new bE,Zt=new qE(v),Dt=new HU(E,y,J,Q,nt,p,s),Ot=new VE(E,nt,k),Z=new zE(q,it,k,Q),kt=new $U(q,v,it),Ue=new s2(q,v,it),it.programs=Tt.programs,E.capabilities=k,E.extensions=v,E.properties=X,E.renderLists=Mt,E.shadowMap=Ot,E.state=Q,E.info=it}Kt();let dt=new su(E,q);this.xr=dt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let V=v.get("WEBGL_lose_context");V&&V.loseContext()},this.forceContextRestore=function(){let V=v.get("WEBGL_lose_context");V&&V.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(V){V!==void 0&&(L=V,this.setSize(P,At,!1))},this.getSize=function(V){return V.set(P,At)},this.setSize=function(V,H,at=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=V,At=H,e.width=Math.floor(V*L),e.height=Math.floor(H*L),at===!0&&(e.style.width=V+"px",e.style.height=H+"px"),this.setViewport(0,0,V,H)},this.getDrawingBufferSize=function(V){return V.set(P*L,At*L).floor()},this.setDrawingBufferSize=function(V,H,at){P=V,At=H,L=at,e.width=Math.floor(V*at),e.height=Math.floor(H*at),this.setViewport(0,0,V,H)},this.getCurrentViewport=function(V){return V.copy(I)},this.getViewport=function(V){return V.copy(pt)},this.setViewport=function(V,H,at,rt){V.isVector4?pt.set(V.x,V.y,V.z,V.w):pt.set(V,H,at,rt),Q.viewport(I.copy(pt).multiplyScalar(L).round())},this.getScissor=function(V){return V.copy(ht)},this.setScissor=function(V,H,at,rt){V.isVector4?ht.set(V.x,V.y,V.z,V.w):ht.set(V,H,at,rt),Q.scissor(S.copy(ht).multiplyScalar(L).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(V){Q.setScissorTest(ft=V)},this.setOpaqueSort=function(V){ct=V},this.setTransparentSort=function(V){W=V},this.getClearColor=function(V){return V.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(V=!0,H=!0,at=!0){let rt=0;if(V){let _=!1;if(K!==null){let gt=K.texture.format;_=gt===Fu||gt===ku||gt===Ou}if(_){let gt=K.texture.type,jt=gt===AA||gt===ta||gt===Vr||gt===Za||gt===Vu||gt===Nu,Lt=Dt.getClearColor(),Bt=Dt.getClearAlpha(),te=Lt.r,Ae=Lt.g,Qt=Lt.b;jt?(f[0]=te,f[1]=Ae,f[2]=Qt,f[3]=Bt,q.clearBufferuiv(q.COLOR,0,f)):(x[0]=te,x[1]=Ae,x[2]=Qt,x[3]=Bt,q.clearBufferiv(q.COLOR,0,x))}else rt|=q.COLOR_BUFFER_BIT}H&&(rt|=q.DEPTH_BUFFER_BIT),at&&(rt|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),Mt.dispose(),Zt.dispose(),X.dispose(),y.dispose(),J.dispose(),nt.dispose(),je.dispose(),Z.dispose(),Tt.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",xd),dt.removeEventListener("sessionend",Ud),LA.stop()};function xt(V){V.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Vt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let V=it.autoReset,H=Ot.enabled,at=Ot.autoUpdate,rt=Ot.needsUpdate,_=Ot.type;Kt(),it.autoReset=V,Ot.enabled=H,Ot.autoUpdate=at,Ot.needsUpdate=rt,Ot.type=_}function Gt(V){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",V.statusMessage)}function ne(V){let H=V.target;H.removeEventListener("dispose",ne),We(H)}function We(V){xi(V),X.remove(V)}function xi(V){let H=X.get(V).programs;H!==void 0&&(H.forEach(function(at){Tt.releaseProgram(at)}),V.isShaderMaterial&&Tt.releaseShaderCache(V))}this.renderBufferDirect=function(V,H,at,rt,_,gt){H===null&&(H=Jt);let jt=_.isMesh&&_.matrixWorld.determinant()<0,Lt=zm(V,H,at,rt,_);Q.setMaterial(rt,jt);let Bt=at.index,te=1;if(rt.wireframe===!0){if(Bt=et.getWireframeAttribute(at),Bt===void 0)return;te=2}let Ae=at.drawRange,Qt=at.attributes.position,Te=Ae.start*te,Ve=(Ae.start+Ae.count)*te;gt!==null&&(Te=Math.max(Te,gt.start*te),Ve=Math.min(Ve,(gt.start+gt.count)*te)),Bt!==null?(Te=Math.max(Te,0),Ve=Math.min(Ve,Bt.count)):Qt!=null&&(Te=Math.max(Te,0),Ve=Math.min(Ve,Qt.count));let Ne=Ve-Te;if(Ne<0||Ne===1/0)return;je.setup(_,rt,Lt,at,Bt);let Vi,be=kt;if(Bt!==null&&(Vi=B.get(Bt),be=Ue,be.setIndex(Vi)),_.isMesh)rt.wireframe===!0?(Q.setLineWidth(rt.wireframeLinewidth*j()),be.setMode(q.LINES)):be.setMode(q.TRIANGLES);else if(_.isLine){let zt=rt.linewidth;zt===void 0&&(zt=1),Q.setLineWidth(zt*j()),_.isLineSegments?be.setMode(q.LINES):_.isLineLoop?be.setMode(q.LINE_LOOP):be.setMode(q.LINE_STRIP)}else _.isPoints?be.setMode(q.POINTS):_.isSprite&&be.setMode(q.TRIANGLES);if(_.isBatchedMesh)if(_._multiDrawInstances!==null)be.renderMultiDrawInstances(_._multiDrawStarts,_._multiDrawCounts,_._multiDrawCount,_._multiDrawInstances);else if(v.get("WEBGL_multi_draw"))be.renderMultiDraw(_._multiDrawStarts,_._multiDrawCounts,_._multiDrawCount);else{let zt=_._multiDrawStarts,Xn=_._multiDrawCounts,Re=_._multiDrawCount,fn=Bt?B.get(Bt).bytesPerElement:1,Sa=X.get(rt).currentProgram.getUniforms();for(let wi=0;wi<Re;wi++)Sa.setValue(q,"_gl_DrawID",wi),be.render(zt[wi]/fn,Xn[wi])}else if(_.isInstancedMesh)be.renderInstances(Te,Ne,_.count);else if(at.isInstancedBufferGeometry){let zt=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,Xn=Math.min(at.instanceCount,zt);be.renderInstances(Te,Ne,Xn)}else be.render(Te,Ne)};function Ie(V,H,at){V.transparent===!0&&V.side===qe&&V.forceSinglePass===!1?(V.side=Mi,V.needsUpdate=!0,To(V,H,at),V.side=Nn,V.needsUpdate=!0,To(V,H,at),V.side=qe):To(V,H,at)}this.compile=function(V,H,at=null){at===null&&(at=V),m=Zt.get(at),m.init(H),U.push(m),at.traverseVisible(function(_){_.isLight&&_.layers.test(H.layers)&&(m.pushLight(_),_.castShadow&&m.pushShadow(_))}),V!==at&&V.traverseVisible(function(_){_.isLight&&_.layers.test(H.layers)&&(m.pushLight(_),_.castShadow&&m.pushShadow(_))}),m.setupLights();let rt=new Set;return V.traverse(function(_){if(!(_.isMesh||_.isPoints||_.isLine||_.isSprite))return;let gt=_.material;if(gt)if(Array.isArray(gt))for(let jt=0;jt<gt.length;jt++){let Lt=gt[jt];Ie(Lt,at,_),rt.add(Lt)}else Ie(gt,at,_),rt.add(gt)}),U.pop(),m=null,rt},this.compileAsync=function(V,H,at=null){let rt=this.compile(V,H,at);return new Promise(_=>{function gt(){if(rt.forEach(function(jt){X.get(jt).currentProgram.isReady()&&rt.delete(jt)}),rt.size===0){_(V);return}setTimeout(gt,10)}v.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let dn=null;function Zn(V){dn&&dn(V)}function xd(){LA.stop()}function Ud(){LA.start()}let LA=new eh;LA.setAnimationLoop(Zn),typeof self<"u"&&LA.setContext(self),this.setAnimationLoop=function(V){dn=V,dt.setAnimationLoop(V),V===null?LA.stop():LA.start()},dt.addEventListener("sessionstart",xd),dt.addEventListener("sessionend",Ud),this.render=function(V,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(H),H=dt.getCamera()),V.isScene===!0&&V.onBeforeRender(E,V,H,K),m=Zt.get(V,U.length),m.init(H),U.push(m),$.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Y.setFromProjectionMatrix($),mt=this.localClippingEnabled,ot=Et.init(this.clippingPlanes,mt),h=Mt.get(V,M.length),h.init(),M.push(h),dt.enabled===!0&&dt.isPresenting===!0){let gt=E.xr.getDepthSensingMesh();gt!==null&&ql(gt,H,-1/0,E.sortObjects)}ql(V,H,0,E.sortObjects),h.finish(),E.sortObjects===!0&&h.sort(ct,W),N=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,N&&Dt.addToRenderList(h,V),this.info.render.frame++,ot===!0&&Et.beginShadows();let at=m.state.shadowsArray;Ot.render(at,V,H),ot===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset();let rt=h.opaque,_=h.transmissive;if(m.setupLights(),H.isArrayCamera){let gt=H.cameras;if(_.length>0)for(let jt=0,Lt=gt.length;jt<Lt;jt++){let Bt=gt[jt];Md(rt,_,V,Bt)}N&&Dt.render(V);for(let jt=0,Lt=gt.length;jt<Lt;jt++){let Bt=gt[jt];Ed(h,V,Bt,Bt.viewport)}}else _.length>0&&Md(rt,_,V,H),N&&Dt.render(V),Ed(h,V,H);K!==null&&(G.updateMultisampleRenderTarget(K),G.updateRenderTargetMipmap(K)),V.isScene===!0&&V.onAfterRender(E,V,H),je.resetDefaultState(),T=-1,g=null,U.pop(),U.length>0?(m=U[U.length-1],ot===!0&&Et.setGlobalState(E.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?h=M[M.length-1]:h=null};function ql(V,H,at,rt){if(V.visible===!1)return;if(V.layers.test(H.layers)){if(V.isGroup)at=V.renderOrder;else if(V.isLOD)V.autoUpdate===!0&&V.update(H);else if(V.isLight)m.pushLight(V),V.castShadow&&m.pushShadow(V);else if(V.isSprite){if(!V.frustumCulled||Y.intersectsSprite(V)){rt&&St.setFromMatrixPosition(V.matrixWorld).applyMatrix4($);let jt=nt.update(V),Lt=V.material;Lt.visible&&h.push(V,jt,Lt,at,St.z,null)}}else if((V.isMesh||V.isLine||V.isPoints)&&(!V.frustumCulled||Y.intersectsObject(V))){let jt=nt.update(V),Lt=V.material;if(rt&&(V.boundingSphere!==void 0?(V.boundingSphere===null&&V.computeBoundingSphere(),St.copy(V.boundingSphere.center)):(jt.boundingSphere===null&&jt.computeBoundingSphere(),St.copy(jt.boundingSphere.center)),St.applyMatrix4(V.matrixWorld).applyMatrix4($)),Array.isArray(Lt)){let Bt=jt.groups;for(let te=0,Ae=Bt.length;te<Ae;te++){let Qt=Bt[te],Te=Lt[Qt.materialIndex];Te&&Te.visible&&h.push(V,jt,Te,at,St.z,Qt)}}else Lt.visible&&h.push(V,jt,Lt,at,St.z,null)}}let gt=V.children;for(let jt=0,Lt=gt.length;jt<Lt;jt++)ql(gt[jt],H,at,rt)}function Ed(V,H,at,rt){let _=V.opaque,gt=V.transmissive,jt=V.transparent;m.setupLightsView(at),ot===!0&&Et.setGlobalState(E.clippingPlanes,at),rt&&Q.viewport(I.copy(rt)),_.length>0&&Mo(_,H,at),gt.length>0&&Mo(gt,H,at),jt.length>0&&Mo(jt,H,at),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Md(V,H,at,rt){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[rt.id]===void 0&&(m.state.transmissionRenderTarget[rt.id]=new Mn(1,1,{generateMipmaps:!0,type:v.has("EXT_color_buffer_half_float")||v.has("EXT_color_buffer_float")?Pr:AA,minFilter:$A,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Me.workingColorSpace}));let gt=m.state.transmissionRenderTarget[rt.id],jt=rt.viewport||I;gt.setSize(jt.z,jt.w);let Lt=E.getRenderTarget();E.setRenderTarget(gt),E.getClearColor(F),tt=E.getClearAlpha(),tt<1&&E.setClearColor(16777215,.5),E.clear(),N&&Dt.render(at);let Bt=E.toneMapping;E.toneMapping=KA;let te=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),m.setupLightsView(rt),ot===!0&&Et.setGlobalState(E.clippingPlanes,rt),Mo(V,at,rt),G.updateMultisampleRenderTarget(gt),G.updateRenderTargetMipmap(gt),v.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let Qt=0,Te=H.length;Qt<Te;Qt++){let Ve=H[Qt],Ne=Ve.object,Vi=Ve.geometry,be=Ve.material,zt=Ve.group;if(be.side===qe&&Ne.layers.test(rt.layers)){let Xn=be.side;be.side=Mi,be.needsUpdate=!0,Td(Ne,at,rt,Vi,be,zt),be.side=Xn,be.needsUpdate=!0,Ae=!0}}Ae===!0&&(G.updateMultisampleRenderTarget(gt),G.updateRenderTargetMipmap(gt))}E.setRenderTarget(Lt),E.setClearColor(F,tt),te!==void 0&&(rt.viewport=te),E.toneMapping=Bt}function Mo(V,H,at){let rt=H.isScene===!0?H.overrideMaterial:null;for(let _=0,gt=V.length;_<gt;_++){let jt=V[_],Lt=jt.object,Bt=jt.geometry,te=rt===null?jt.material:rt,Ae=jt.group;Lt.layers.test(at.layers)&&Td(Lt,H,at,Bt,te,Ae)}}function Td(V,H,at,rt,_,gt){V.onBeforeRender(E,H,at,rt,_,gt),V.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,V.matrixWorld),V.normalMatrix.getNormalMatrix(V.modelViewMatrix),_.onBeforeRender(E,H,at,rt,V,gt),_.transparent===!0&&_.side===qe&&_.forceSinglePass===!1?(_.side=Mi,_.needsUpdate=!0,E.renderBufferDirect(at,H,rt,_,V,gt),_.side=Nn,_.needsUpdate=!0,E.renderBufferDirect(at,H,rt,_,V,gt),_.side=qe):E.renderBufferDirect(at,H,rt,_,V,gt),V.onAfterRender(E,H,at,rt,_,gt)}function To(V,H,at){H.isScene!==!0&&(H=Jt);let rt=X.get(V),_=m.state.lights,gt=m.state.shadowsArray,jt=_.state.version,Lt=Tt.getParameters(V,_.state,gt,H,at),Bt=Tt.getProgramCacheKey(Lt),te=rt.programs;rt.environment=V.isMeshStandardMaterial?H.environment:null,rt.fog=H.fog,rt.envMap=(V.isMeshStandardMaterial?J:y).get(V.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&V.envMap===null?H.environmentRotation:V.envMapRotation,te===void 0&&(V.addEventListener("dispose",ne),te=new Map,rt.programs=te);let Ae=te.get(Bt);if(Ae!==void 0){if(rt.currentProgram===Ae&&rt.lightsStateVersion===jt)return gd(V,Lt),Ae}else Lt.uniforms=Tt.getUniforms(V),V.onBeforeCompile(Lt,E),Ae=Tt.acquireProgram(Lt,Bt),te.set(Bt,Ae),rt.uniforms=Lt.uniforms;let Qt=rt.uniforms;return(!V.isShaderMaterial&&!V.isRawShaderMaterial||V.clipping===!0)&&(Qt.clippingPlanes=Et.uniform),gd(V,Lt),rt.needsLights=Pm(V),rt.lightsStateVersion=jt,rt.needsLights&&(Qt.ambientLightColor.value=_.state.ambient,Qt.lightProbe.value=_.state.probe,Qt.directionalLights.value=_.state.directional,Qt.directionalLightShadows.value=_.state.directionalShadow,Qt.spotLights.value=_.state.spot,Qt.spotLightShadows.value=_.state.spotShadow,Qt.rectAreaLights.value=_.state.rectArea,Qt.ltc_1.value=_.state.rectAreaLTC1,Qt.ltc_2.value=_.state.rectAreaLTC2,Qt.pointLights.value=_.state.point,Qt.pointLightShadows.value=_.state.pointShadow,Qt.hemisphereLights.value=_.state.hemi,Qt.directionalShadowMap.value=_.state.directionalShadowMap,Qt.directionalShadowMatrix.value=_.state.directionalShadowMatrix,Qt.spotShadowMap.value=_.state.spotShadowMap,Qt.spotLightMatrix.value=_.state.spotLightMatrix,Qt.spotLightMap.value=_.state.spotLightMap,Qt.pointShadowMap.value=_.state.pointShadowMap,Qt.pointShadowMatrix.value=_.state.pointShadowMatrix),rt.currentProgram=Ae,rt.uniformsList=null,Ae}function Sd(V){if(V.uniformsList===null){let H=V.currentProgram.getUniforms();V.uniformsList=za.seqWithValue(H.seq,V.uniforms)}return V.uniformsList}function gd(V,H){let at=X.get(V);at.outputColorSpace=H.outputColorSpace,at.batching=H.batching,at.batchingColor=H.batchingColor,at.instancing=H.instancing,at.instancingColor=H.instancingColor,at.instancingMorph=H.instancingMorph,at.skinning=H.skinning,at.morphTargets=H.morphTargets,at.morphNormals=H.morphNormals,at.morphColors=H.morphColors,at.morphTargetsCount=H.morphTargetsCount,at.numClippingPlanes=H.numClippingPlanes,at.numIntersection=H.numClipIntersection,at.vertexAlphas=H.vertexAlphas,at.vertexTangents=H.vertexTangents,at.toneMapping=H.toneMapping}function zm(V,H,at,rt,_){H.isScene!==!0&&(H=Jt),G.resetTextureUnits();let gt=H.fog,jt=rt.isMeshStandardMaterial?H.environment:null,Lt=K===null?E.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:er,Bt=(rt.isMeshStandardMaterial?J:y).get(rt.envMap||jt),te=rt.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,Ae=!!at.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Qt=!!at.morphAttributes.position,Te=!!at.morphAttributes.normal,Ve=!!at.morphAttributes.color,Ne=KA;rt.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ne=E.toneMapping);let Vi=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,be=Vi!==void 0?Vi.length:0,zt=X.get(rt),Xn=m.state.lights;if(ot===!0&&(mt===!0||V!==g)){let tn=V===g&&rt.id===T;Et.setState(rt,V,tn)}let Re=!1;rt.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Xn.state.version||zt.outputColorSpace!==Lt||_.isBatchedMesh&&zt.batching===!1||!_.isBatchedMesh&&zt.batching===!0||_.isBatchedMesh&&zt.batchingColor===!0&&_.colorTexture===null||_.isBatchedMesh&&zt.batchingColor===!1&&_.colorTexture!==null||_.isInstancedMesh&&zt.instancing===!1||!_.isInstancedMesh&&zt.instancing===!0||_.isSkinnedMesh&&zt.skinning===!1||!_.isSkinnedMesh&&zt.skinning===!0||_.isInstancedMesh&&zt.instancingColor===!0&&_.instanceColor===null||_.isInstancedMesh&&zt.instancingColor===!1&&_.instanceColor!==null||_.isInstancedMesh&&zt.instancingMorph===!0&&_.morphTexture===null||_.isInstancedMesh&&zt.instancingMorph===!1&&_.morphTexture!==null||zt.envMap!==Bt||rt.fog===!0&&zt.fog!==gt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==Et.numPlanes||zt.numIntersection!==Et.numIntersection)||zt.vertexAlphas!==te||zt.vertexTangents!==Ae||zt.morphTargets!==Qt||zt.morphNormals!==Te||zt.morphColors!==Ve||zt.toneMapping!==Ne||zt.morphTargetsCount!==be)&&(Re=!0):(Re=!0,zt.__version=rt.version);let fn=zt.currentProgram;Re===!0&&(fn=To(rt,H,_));let Sa=!1,wi=!1,Ur=!1,ve=fn.getUniforms(),qn=zt.uniforms;if(Q.useProgram(fn.program)&&(Sa=!0,wi=!0,Ur=!0),rt.id!==T&&(T=rt.id,wi=!0),Sa||g!==V){Q.buffers.depth.getReversed()?(st.copy(V.projectionMatrix),Hx(st),_x(st),ve.setValue(q,"projectionMatrix",st)):ve.setValue(q,"projectionMatrix",V.projectionMatrix),ve.setValue(q,"viewMatrix",V.matrixWorldInverse);let EA=ve.map.cameraPosition;EA!==void 0&&EA.setValue(q,lt.setFromMatrixPosition(V.matrixWorld)),k.logarithmicDepthBuffer&&ve.setValue(q,"logDepthBufFC",2/(Math.log(V.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&ve.setValue(q,"isOrthographic",V.isOrthographicCamera===!0),g!==V&&(g=V,wi=!0,Ur=!0)}if(_.isSkinnedMesh){ve.setOptional(q,_,"bindMatrix"),ve.setOptional(q,_,"bindMatrixInverse");let tn=_.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),ve.setValue(q,"boneTexture",tn.boneTexture,G))}_.isBatchedMesh&&(ve.setOptional(q,_,"batchingTexture"),ve.setValue(q,"batchingTexture",_._matricesTexture,G),ve.setOptional(q,_,"batchingIdTexture"),ve.setValue(q,"batchingIdTexture",_._indirectTexture,G),ve.setOptional(q,_,"batchingColorTexture"),_._colorsTexture!==null&&ve.setValue(q,"batchingColorTexture",_._colorsTexture,G));let Er=at.morphAttributes;if((Er.position!==void 0||Er.normal!==void 0||Er.color!==void 0)&&$t.update(_,at,fn),(wi||zt.receiveShadow!==_.receiveShadow)&&(zt.receiveShadow=_.receiveShadow,ve.setValue(q,"receiveShadow",_.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(qn.envMap.value=Bt,qn.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&H.environment!==null&&(qn.envMapIntensity.value=H.environmentIntensity),wi&&(ve.setValue(q,"toneMappingExposure",E.toneMappingExposure),zt.needsLights&&Wm(qn,Ur),gt&&rt.fog===!0&&Ut.refreshFogUniforms(qn,gt),Ut.refreshMaterialUniforms(qn,rt,L,At,m.state.transmissionRenderTarget[V.id]),za.upload(q,Sd(zt),qn,G)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(za.upload(q,Sd(zt),qn,G),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&ve.setValue(q,"center",_.center),ve.setValue(q,"modelViewMatrix",_.modelViewMatrix),ve.setValue(q,"normalMatrix",_.normalMatrix),ve.setValue(q,"modelMatrix",_.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){let tn=rt.uniformsGroups;for(let EA=0,MA=tn.length;EA<MA;EA++){let bd=tn[EA];Z.update(bd,fn),Z.bind(bd,fn)}}return fn}function Wm(V,H){V.ambientLightColor.needsUpdate=H,V.lightProbe.needsUpdate=H,V.directionalLights.needsUpdate=H,V.directionalLightShadows.needsUpdate=H,V.pointLights.needsUpdate=H,V.pointLightShadows.needsUpdate=H,V.spotLights.needsUpdate=H,V.spotLightShadows.needsUpdate=H,V.rectAreaLights.needsUpdate=H,V.hemisphereLights.needsUpdate=H}function Pm(V){return V.isMeshLambertMaterial||V.isMeshToonMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isShadowMaterial||V.isShaderMaterial&&V.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(V,H,at){X.get(V.texture).__webglTexture=H,X.get(V.depthTexture).__webglTexture=at;let rt=X.get(V);rt.__hasExternalTextures=!0,rt.__autoAllocateDepthBuffer=at===void 0,rt.__autoAllocateDepthBuffer||v.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),rt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(V,H){let at=X.get(V);at.__webglFramebuffer=H,at.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(V,H=0,at=0){K=V,b=H,R=at;let rt=!0,_=null,gt=!1,jt=!1;if(V){let Bt=X.get(V);if(Bt.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(q.FRAMEBUFFER,null),rt=!1;else if(Bt.__webglFramebuffer===void 0)G.setupRenderTarget(V);else if(Bt.__hasExternalTextures)G.rebindTextures(V,X.get(V.texture).__webglTexture,X.get(V.depthTexture).__webglTexture);else if(V.depthBuffer){let Qt=V.depthTexture;if(Bt.__boundDepthTexture!==Qt){if(Qt!==null&&X.has(Qt)&&(V.width!==Qt.image.width||V.height!==Qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(V)}}let te=V.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(jt=!0);let Ae=X.get(V).__webglFramebuffer;V.isWebGLCubeRenderTarget?(Array.isArray(Ae[H])?_=Ae[H][at]:_=Ae[H],gt=!0):V.samples>0&&G.useMultisampledRTT(V)===!1?_=X.get(V).__webglMultisampledFramebuffer:Array.isArray(Ae)?_=Ae[at]:_=Ae,I.copy(V.viewport),S.copy(V.scissor),O=V.scissorTest}else I.copy(pt).multiplyScalar(L).floor(),S.copy(ht).multiplyScalar(L).floor(),O=ft;if(Q.bindFramebuffer(q.FRAMEBUFFER,_)&&rt&&Q.drawBuffers(V,_),Q.viewport(I),Q.scissor(S),Q.setScissorTest(O),gt){let Bt=X.get(V.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+H,Bt.__webglTexture,at)}else if(jt){let Bt=X.get(V.texture),te=H||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Bt.__webglTexture,at||0,te)}T=-1},this.readRenderTargetPixels=function(V,H,at,rt,_,gt,jt){if(!(V&&V.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=X.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&jt!==void 0&&(Lt=Lt[jt]),Lt){Q.bindFramebuffer(q.FRAMEBUFFER,Lt);try{let Bt=V.texture,te=Bt.format,Ae=Bt.type;if(!k.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!k.textureTypeReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=V.width-rt&&at>=0&&at<=V.height-_&&q.readPixels(H,at,rt,_,oe.convert(te),oe.convert(Ae),gt)}finally{let Bt=K!==null?X.get(K).__webglFramebuffer:null;Q.bindFramebuffer(q.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(V,H,at,rt,_,gt,jt){if(!(V&&V.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=X.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&jt!==void 0&&(Lt=Lt[jt]),Lt){let Bt=V.texture,te=Bt.format,Ae=Bt.type;if(!k.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!k.textureTypeReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=V.width-rt&&at>=0&&at<=V.height-_){Q.bindFramebuffer(q.FRAMEBUFFER,Lt);let Qt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Qt),q.bufferData(q.PIXEL_PACK_BUFFER,gt.byteLength,q.STREAM_READ),q.readPixels(H,at,rt,_,oe.convert(te),oe.convert(Ae),0);let Te=K!==null?X.get(K).__webglFramebuffer:null;Q.bindFramebuffer(q.FRAMEBUFFER,Te);let Ve=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Dx(q,Ve,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Qt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,gt),q.deleteBuffer(Qt),q.deleteSync(Ve),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(V,H=null,at=0){V.isTexture!==!0&&(yr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,V=arguments[1]);let rt=Math.pow(2,-at),_=Math.floor(V.image.width*rt),gt=Math.floor(V.image.height*rt),jt=H!==null?H.x:0,Lt=H!==null?H.y:0;G.setTexture2D(V,0),q.copyTexSubImage2D(q.TEXTURE_2D,at,0,0,jt,Lt,_,gt),Q.unbindTexture()},this.copyTextureToTexture=function(V,H,at=null,rt=null,_=0){V.isTexture!==!0&&(yr("WebGLRenderer: copyTextureToTexture function signature has changed."),rt=arguments[0]||null,V=arguments[1],H=arguments[2],_=arguments[3]||0,at=null);let gt,jt,Lt,Bt,te,Ae,Qt,Te,Ve,Ne=V.isCompressedTexture?V.mipmaps[_]:V.image;at!==null?(gt=at.max.x-at.min.x,jt=at.max.y-at.min.y,Lt=at.isBox3?at.max.z-at.min.z:1,Bt=at.min.x,te=at.min.y,Ae=at.isBox3?at.min.z:0):(gt=Ne.width,jt=Ne.height,Lt=Ne.depth||1,Bt=0,te=0,Ae=0),rt!==null?(Qt=rt.x,Te=rt.y,Ve=rt.z):(Qt=0,Te=0,Ve=0);let Vi=oe.convert(H.format),be=oe.convert(H.type),zt;H.isData3DTexture?(G.setTexture3D(H,0),zt=q.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(G.setTexture2DArray(H,0),zt=q.TEXTURE_2D_ARRAY):(G.setTexture2D(H,0),zt=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,H.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,H.unpackAlignment);let Xn=q.getParameter(q.UNPACK_ROW_LENGTH),Re=q.getParameter(q.UNPACK_IMAGE_HEIGHT),fn=q.getParameter(q.UNPACK_SKIP_PIXELS),Sa=q.getParameter(q.UNPACK_SKIP_ROWS),wi=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,Ne.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ne.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Bt),q.pixelStorei(q.UNPACK_SKIP_ROWS,te),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Ae);let Ur=V.isDataArrayTexture||V.isData3DTexture,ve=H.isDataArrayTexture||H.isData3DTexture;if(V.isRenderTargetTexture||V.isDepthTexture){let qn=X.get(V),Er=X.get(H),tn=X.get(qn.__renderTarget),EA=X.get(Er.__renderTarget);Q.bindFramebuffer(q.READ_FRAMEBUFFER,tn.__webglFramebuffer),Q.bindFramebuffer(q.DRAW_FRAMEBUFFER,EA.__webglFramebuffer);for(let MA=0;MA<Lt;MA++)Ur&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,X.get(V).__webglTexture,_,Ae+MA),V.isDepthTexture?(ve&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,X.get(H).__webglTexture,_,Ve+MA),q.blitFramebuffer(Bt,te,gt,jt,Qt,Te,gt,jt,q.DEPTH_BUFFER_BIT,q.NEAREST)):ve?q.copyTexSubImage3D(zt,_,Qt,Te,Ve+MA,Bt,te,gt,jt):q.copyTexSubImage2D(zt,_,Qt,Te,Ve+MA,Bt,te,gt,jt);Q.bindFramebuffer(q.READ_FRAMEBUFFER,null),Q.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else ve?V.isDataTexture||V.isData3DTexture?q.texSubImage3D(zt,_,Qt,Te,Ve,gt,jt,Lt,Vi,be,Ne.data):H.isCompressedArrayTexture?q.compressedTexSubImage3D(zt,_,Qt,Te,Ve,gt,jt,Lt,Vi,Ne.data):q.texSubImage3D(zt,_,Qt,Te,Ve,gt,jt,Lt,Vi,be,Ne):V.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,_,Qt,Te,gt,jt,Vi,be,Ne.data):V.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,_,Qt,Te,Ne.width,Ne.height,Vi,Ne.data):q.texSubImage2D(q.TEXTURE_2D,_,Qt,Te,gt,jt,Vi,be,Ne);q.pixelStorei(q.UNPACK_ROW_LENGTH,Xn),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Re),q.pixelStorei(q.UNPACK_SKIP_PIXELS,fn),q.pixelStorei(q.UNPACK_SKIP_ROWS,Sa),q.pixelStorei(q.UNPACK_SKIP_IMAGES,wi),_===0&&H.generateMipmaps&&q.generateMipmap(zt),Q.unbindTexture()},this.copyTextureToTexture3D=function(V,H,at=null,rt=null,_=0){return V.isTexture!==!0&&(yr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),at=arguments[0]||null,rt=arguments[1]||null,V=arguments[2],H=arguments[3],_=arguments[4]||0),yr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(V,H,at,rt,_)},this.initRenderTarget=function(V){X.get(V).__webglFramebuffer===void 0&&G.setupRenderTarget(V)},this.initTexture=function(V){V.isCubeTexture?G.setTextureCube(V,0):V.isData3DTexture?G.setTexture3D(V,0):V.isDataArrayTexture||V.isCompressedArrayTexture?G.setTexture2DArray(V,0):G.setTexture2D(V,0),Q.unbindTexture()},this.resetState=function(){b=0,R=0,K=null,Q.reset(),je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return iA}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}},fs=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var hs=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var lu=class extends Ii{constructor(t=null,e=1,n=1,A,a,r,o,s,l=Bi,c=Bi,u,d){super(null,r,o,s,l,c,A,a,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jr=class extends Ye{constructor(t,e,n,A=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=A}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ka=new de,yf=new de,Qo=[],If=new Ni,WE=new de,br=new ee,Rr=new jA,aA=class extends ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Jr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let A=0;A<n;A++)this.setMatrixAt(A,WE)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ka),If.copy(t.boundingBox).applyMatrix4(ka),this.boundingBox.union(If)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new jA),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ka),Rr.copy(t.boundingSphere).applyMatrix4(ka),this.boundingSphere.union(Rr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,A=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=A[r+o]}raycast(t,e){let n=this.matrixWorld,A=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(n),t.ray.intersectsSphere(Rr)!==!1))for(let a=0;a<A;a++){this.getMatrixAt(a,ka),yf.multiplyMatrices(n,ka),br.matrixWorld=yf,br.raycast(t,Qo);for(let r=0,o=Qo.length;r<o;r++){let s=Qo[r];s.instanceId=a,s.object=this,e.push(s)}Qo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,A=n.length+1;this.morphTexture===null&&(this.morphTexture=new lu(new Float32Array(A*this.count),A,this.count,vu,Vn));let a=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,s=A*t;a[s]=o,a.set(n,s+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var cu=class extends Tn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cf=new de,uu=new Or,zo=new jA,Wo=new w,ms=class extends Ze{constructor(t=new fe,e=new cu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,A=this.matrixWorld,a=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(A),zo.radius+=a,t.ray.intersectsSphere(zo)===!1)return;Cf.copy(A).invert(),uu.copy(t.ray).applyMatrix4(Cf);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,r.start),p=Math.min(l.count,r.start+r.count);for(let f=d,x=p;f<x;f++){let h=l.getX(f);Wo.fromBufferAttribute(u,h),Kf(Wo,h,s,A,t,e,this)}}else{let d=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let f=d,x=p;f<x;f++)Wo.fromBufferAttribute(u,f),Kf(Wo,f,s,A,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let A=e[n[0]];if(A!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=A.length;a<r;a++){let o=A[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Kf(i,t,e,n,A,a,r){let o=uu.distanceSqToPoint(i);if(o<e){let s=new w;uu.closestPointToPoint(i,s),s.applyMatrix4(n);let l=A.ray.origin.distanceTo(s);if(l<A.near||l>A.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:s,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}var vn=class extends Ii{constructor(t,e,n,A,a,r,o,s,l){super(t,e,n,A,a,r,o,s,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,A=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),a+=n.distanceTo(A),e.push(a),A=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),A=0,a=n.length,r;e?r=e:r=t*n[a-1];let o=0,s=a-1,l;for(;o<=s;)if(A=Math.floor(o+(s-o)/2),l=n[A]-r,l<0)o=A+1;else if(l>0)s=A-1;else{s=A;break}if(A=s,n[A]===r)return A/(a-1);let c=n[A],d=n[A+1]-c,p=(r-c)/d;return(A+p)/(a-1)}getTangent(t,e){let A=t-1e-4,a=t+1e-4;A<0&&(A=0),a>1&&(a=1);let r=this.getPoint(A),o=this.getPoint(a),s=e||(r.isVector2?new bt:new w);return s.copy(o).sub(r).normalize(),s}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new w,A=[],a=[],r=[],o=new w,s=new de;for(let p=0;p<=t;p++){let f=p/t;A[p]=this.getTangentAt(f,new w)}a[0]=new w,r[0]=new w;let l=Number.MAX_VALUE,c=Math.abs(A[0].x),u=Math.abs(A[0].y),d=Math.abs(A[0].z);c<=l&&(l=c,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(A[0],n).normalize(),a[0].crossVectors(A[0],o),r[0].crossVectors(A[0],a[0]);for(let p=1;p<=t;p++){if(a[p]=a[p-1].clone(),r[p]=r[p-1].clone(),o.crossVectors(A[p-1],A[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(di(A[p-1].dot(A[p]),-1,1));a[p].applyMatrix4(s.makeRotationAxis(o,f))}r[p].crossVectors(A[p],a[p])}if(e===!0){let p=Math.acos(di(a[0].dot(a[t]),-1,1));p/=t,A[0].dot(o.crossVectors(a[0],a[t]))>0&&(p=-p);for(let f=1;f<=t;f++)a[f].applyMatrix4(s.makeRotationAxis(A[f],p*f)),r[f].crossVectors(A[f],a[f])}return{tangents:A,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Lr=class extends rn{constructor(t=0,e=0,n=1,A=1,a=0,r=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=A,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=s}getPoint(t,e=new bt){let n=e,A=Math.PI*2,a=this.aEndAngle-this.aStartAngle,r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=A;for(;a>A;)a-=A;a<Number.EPSILON&&(r?a=0:a=A),this.aClockwise===!0&&!r&&(a===A?a=-A:a=a-A);let o=this.aStartAngle+t*a,s=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=s-this.aX,p=l-this.aY;s=d*c-p*u+this.aX,l=d*u+p*c+this.aY}return n.set(s,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},pu=class extends Lr{constructor(t,e,n,A,a,r){super(t,e,n,n,A,a,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Bu(){let i=0,t=0,e=0,n=0;function A(a,r,o,s){i=a,t=o,e=-3*a+3*r-2*o-s,n=2*a-2*r+o+s}return{initCatmullRom:function(a,r,o,s,l){A(r,o,l*(o-a),l*(s-r))},initNonuniformCatmullRom:function(a,r,o,s,l,c,u){let d=(r-a)/l-(o-a)/(l+c)+(o-r)/c,p=(o-r)/c-(s-r)/(c+u)+(s-o)/u;d*=c,p*=c,A(r,o,d,p)},calc:function(a){let r=a*a,o=r*a;return i+t*a+e*r+n*o}}}var Po=new w,ac=new Bu,rc=new Bu,oc=new Bu,Qi=class extends rn{constructor(t=[],e=!1,n="centripetal",A=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=A}getPoint(t,e=new w){let n=e,A=this.points,a=A.length,r=(a-(this.closed?0:1))*t,o=Math.floor(r),s=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:s===0&&o===a-1&&(o=a-2,s=1);let l,c;this.closed||o>0?l=A[(o-1)%a]:(Po.subVectors(A[0],A[1]).add(A[0]),l=Po);let u=A[o%a],d=A[(o+1)%a];if(this.closed||o+2<a?c=A[(o+2)%a]:(Po.subVectors(A[a-1],A[a-2]).add(A[a-1]),c=Po),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),h=Math.pow(d.distanceToSquared(c),p);x<1e-4&&(x=1),f<1e-4&&(f=x),h<1e-4&&(h=x),ac.initNonuniformCatmullRom(l.x,u.x,d.x,c.x,f,x,h),rc.initNonuniformCatmullRom(l.y,u.y,d.y,c.y,f,x,h),oc.initNonuniformCatmullRom(l.z,u.z,d.z,c.z,f,x,h)}else this.curveType==="catmullrom"&&(ac.initCatmullRom(l.x,u.x,d.x,c.x,this.tension),rc.initCatmullRom(l.y,u.y,d.y,c.y,this.tension),oc.initCatmullRom(l.z,u.z,d.z,c.z,this.tension));return n.set(ac.calc(s),rc.calc(s),oc.calc(s)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let A=t.points[e];this.points.push(A.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let A=this.points[e];t.points.push(A.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let A=t.points[e];this.points.push(new w().fromArray(A))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function qf(i,t,e,n,A){let a=(n-t)*.5,r=(A-e)*.5,o=i*i,s=i*o;return(2*e-2*n+a+r)*s+(-3*e+3*n-2*a-r)*o+a*i+e}function PE(i,t){let e=1-i;return e*e*t}function YE(i,t){return 2*(1-i)*i*t}function ZE(i,t){return i*i*t}function Gr(i,t,e,n){return PE(i,t)+YE(i,e)+ZE(i,n)}function XE(i,t){let e=1-i;return e*e*e*t}function DE(i,t){let e=1-i;return 3*e*e*i*t}function HE(i,t){return 3*(1-i)*i*i*t}function _E(i,t){return i*i*i*t}function jr(i,t,e,n,A){return XE(i,t)+DE(i,e)+HE(i,n)+_E(i,A)}var xs=class extends rn{constructor(t=new bt,e=new bt,n=new bt,A=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=A}getPoint(t,e=new bt){let n=e,A=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(jr(t,A.x,a.x,r.x,o.x),jr(t,A.y,a.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},du=class extends rn{constructor(t=new w,e=new w,n=new w,A=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=A}getPoint(t,e=new w){let n=e,A=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(jr(t,A.x,a.x,r.x,o.x),jr(t,A.y,a.y,r.y,o.y),jr(t,A.z,a.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Us=class extends rn{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fu=class extends rn{constructor(t=new w,e=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new w){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new w){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Es=class extends rn{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,A=this.v0,a=this.v1,r=this.v2;return n.set(Gr(t,A.x,a.x,r.x),Gr(t,A.y,a.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends rn{constructor(t=new w,e=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new w){let n=e,A=this.v0,a=this.v1,r=this.v2;return n.set(Gr(t,A.x,a.x,r.x),Gr(t,A.y,a.y,r.y),Gr(t,A.z,a.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ms=class extends rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,A=this.points,a=(A.length-1)*t,r=Math.floor(a),o=a-r,s=A[r===0?r:r-1],l=A[r],c=A[r>A.length-2?A.length-1:r+1],u=A[r>A.length-3?A.length-1:r+2];return n.set(qf(o,s.x,l.x,c.x,u.x),qf(o,s.y,l.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let A=t.points[e];this.points.push(A.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let A=this.points[e];t.points.push(A.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let A=t.points[e];this.points.push(new bt().fromArray(A))}return this}},Ts=Object.freeze({__proto__:null,ArcCurve:pu,CatmullRomCurve3:Qi,CubicBezierCurve:xs,CubicBezierCurve3:du,EllipseCurve:Lr,LineCurve:Us,LineCurve3:fu,QuadraticBezierCurve:Es,QuadraticBezierCurve3:Ha,SplineCurve:Ms}),hu=class extends rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ts[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),A=this.getCurveLengths(),a=0;for(;a<A.length;){if(A[a]>=n){let r=A[a]-n,o=this.curves[a],s=o.getLength(),l=s===0?0:1-r/s;return o.getPointAt(l,e)}a++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,A=this.curves.length;n<A;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let A=0,a=this.curves;A<a.length;A++){let r=a[A],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,s=r.getPoints(o);for(let l=0;l<s.length;l++){let c=s[l];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let A=t.curves[e];this.curves.push(A.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let A=this.curves[e];t.curves.push(A.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let A=t.curves[e];this.curves.push(new Ts[A.type]().fromJSON(A))}return this}},Ss=class extends hu{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Us(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,A){let a=new Es(this.currentPoint.clone(),new bt(t,e),new bt(n,A));return this.curves.push(a),this.currentPoint.set(n,A),this}bezierCurveTo(t,e,n,A,a,r){let o=new xs(this.currentPoint.clone(),new bt(t,e),new bt(n,A),new bt(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ms(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,A,a,r){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(t+o,e+s,n,A,a,r),this}absarc(t,e,n,A,a,r){return this.absellipse(t,e,n,n,A,a,r),this}ellipse(t,e,n,A,a,r,o,s){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,n,A,a,r,o,s),this}absellipse(t,e,n,A,a,r,o,s){let l=new Lr(t,e,n,A,a,r,o,s);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var _a=class i extends fe{constructor(t=1,e=32,n=0,A=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:A},e=Math.max(3,e);let a=[],r=[],o=[],s=[],l=new w,c=new bt;r.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=n+u/e*A;l.x=t*Math.cos(p),l.y=t*Math.sin(p),r.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(r[d]/t+1)/2,c.y=(r[d+1]/t+1)/2,s.push(c.x,c.y)}for(let u=1;u<=e;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(o,3)),this.setAttribute("uv",new Yt(s,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Pe=class i extends fe{constructor(t=1,e=1,n=1,A=32,a=1,r=!1,o=0,s=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:A,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:s};let l=this;A=Math.floor(A),a=Math.floor(a);let c=[],u=[],d=[],p=[],f=0,x=[],h=n/2,m=0;M(),r===!1&&(t>0&&U(!0),e>0&&U(!1)),this.setIndex(c),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(p,2));function M(){let E=new w,C=new w,b=0,R=(e-t)/n;for(let K=0;K<=a;K++){let T=[],g=K/a,I=g*(e-t)+t;for(let S=0;S<=A;S++){let O=S/A,F=O*s+o,tt=Math.sin(F),P=Math.cos(F);C.x=I*tt,C.y=-g*n+h,C.z=I*P,u.push(C.x,C.y,C.z),E.set(tt,R,P).normalize(),d.push(E.x,E.y,E.z),p.push(O,1-g),T.push(f++)}x.push(T)}for(let K=0;K<A;K++)for(let T=0;T<a;T++){let g=x[T][K],I=x[T+1][K],S=x[T+1][K+1],O=x[T][K+1];(t>0||T!==0)&&(c.push(g,I,O),b+=3),(e>0||T!==a-1)&&(c.push(I,S,O),b+=3)}l.addGroup(m,b,0),m+=b}function U(E){let C=f,b=new bt,R=new w,K=0,T=E===!0?t:e,g=E===!0?1:-1;for(let S=1;S<=A;S++)u.push(0,h*g,0),d.push(0,g,0),p.push(.5,.5),f++;let I=f;for(let S=0;S<=A;S++){let F=S/A*s+o,tt=Math.cos(F),P=Math.sin(F);R.x=T*P,R.y=h*g,R.z=T*tt,u.push(R.x,R.y,R.z),d.push(0,g,0),b.x=tt*.5+.5,b.y=P*.5*g+.5,p.push(b.x,b.y),f++}for(let S=0;S<A;S++){let O=C+S,F=I+S;E===!0?c.push(F,F+1,O):c.push(F+1,F,O),K+=3}l.addGroup(m,K,E===!0?1:2),m+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var mu=class i extends fe{constructor(t=[],e=[],n=1,A=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:A};let a=[],r=[];o(A),l(n),c(),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(a.slice(),3)),this.setAttribute("uv",new Yt(r,2)),A===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let U=new w,E=new w,C=new w;for(let b=0;b<e.length;b+=3)p(e[b+0],U),p(e[b+1],E),p(e[b+2],C),s(U,E,C,M)}function s(M,U,E,C){let b=C+1,R=[];for(let K=0;K<=b;K++){R[K]=[];let T=M.clone().lerp(E,K/b),g=U.clone().lerp(E,K/b),I=b-K;for(let S=0;S<=I;S++)S===0&&K===b?R[K][S]=T:R[K][S]=T.clone().lerp(g,S/I)}for(let K=0;K<b;K++)for(let T=0;T<2*(b-K)-1;T++){let g=Math.floor(T/2);T%2===0?(d(R[K][g+1]),d(R[K+1][g]),d(R[K][g])):(d(R[K][g+1]),d(R[K+1][g+1]),d(R[K+1][g]))}}function l(M){let U=new w;for(let E=0;E<a.length;E+=3)U.x=a[E+0],U.y=a[E+1],U.z=a[E+2],U.normalize().multiplyScalar(M),a[E+0]=U.x,a[E+1]=U.y,a[E+2]=U.z}function c(){let M=new w;for(let U=0;U<a.length;U+=3){M.x=a[U+0],M.y=a[U+1],M.z=a[U+2];let E=h(M)/2/Math.PI+.5,C=m(M)/Math.PI+.5;r.push(E,1-C)}f(),u()}function u(){for(let M=0;M<r.length;M+=6){let U=r[M+0],E=r[M+2],C=r[M+4],b=Math.max(U,E,C),R=Math.min(U,E,C);b>.9&&R<.1&&(U<.2&&(r[M+0]+=1),E<.2&&(r[M+2]+=1),C<.2&&(r[M+4]+=1))}}function d(M){a.push(M.x,M.y,M.z)}function p(M,U){let E=M*3;U.x=t[E+0],U.y=t[E+1],U.z=t[E+2]}function f(){let M=new w,U=new w,E=new w,C=new w,b=new bt,R=new bt,K=new bt;for(let T=0,g=0;T<a.length;T+=9,g+=6){M.set(a[T+0],a[T+1],a[T+2]),U.set(a[T+3],a[T+4],a[T+5]),E.set(a[T+6],a[T+7],a[T+8]),b.set(r[g+0],r[g+1]),R.set(r[g+2],r[g+3]),K.set(r[g+4],r[g+5]),C.copy(M).add(U).add(E).divideScalar(3);let I=h(C);x(b,g+0,M,I),x(R,g+2,U,I),x(K,g+4,E,I)}}function x(M,U,E,C){C<0&&M.x===1&&(r[U]=M.x-1),E.x===0&&E.z===0&&(r[U]=C/2/Math.PI+.5)}function h(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},gs=class i extends mu{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,A=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-A,-n,0,-A,n,0,A,-n,0,A,n,-A,-n,0,-A,n,0,A,-n,0,A,n,0,-n,0,-A,n,0,-A,-n,0,A,n,0,A],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var si=class extends Ss{constructor(t){super(t),this.uuid=aa(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,A=this.holes.length;n<A;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let A=t.holes[e];this.holes.push(A.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let A=this.holes[e];t.holes.push(A.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let A=t.holes[e];this.holes.push(new Ss().fromJSON(A))}return this}},$E={triangulate:function(i,t,e=2){let n=t&&t.length,A=n?t[0]*e:i.length,a=rh(i,0,A,e,!0),r=[];if(!a||a.next===a.prev)return r;let o,s,l,c,u,d,p;if(n&&(a=AM(i,t,a,e)),i.length>80*e){o=l=i[0],s=c=i[1];for(let f=e;f<A;f+=e)u=i[f],d=i[f+1],u<o&&(o=u),d<s&&(s=d),u>l&&(l=u),d>c&&(c=d);p=Math.max(l-o,c-s),p=p!==0?32767/p:0}return Br(a,r,e,o,s,p,0),r}};function rh(i,t,e,n,A){let a,r;if(A===hM(i,t,e,n)>0)for(a=t;a<e;a+=n)r=Gf(a,i[a],i[a+1],r);else for(a=e-n;a>=t;a-=n)r=Gf(a,i[a],i[a+1],r);return r&&Js(r,r.next)&&(zr(r),r=r.next),r}function ea(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Js(e,e.next)||Le(e.prev,e,e.next)===0)){if(zr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Br(i,t,e,n,A,a,r){if(!i)return;!r&&a&&lM(i,n,A,a);let o=i,s,l;for(;i.prev!==i.next;){if(s=i.prev,l=i.next,a?eM(i,n,A,a):tM(i)){t.push(s.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),zr(i),i=l.next,o=l.next;continue}if(i=l,i===o){r?r===1?(i=iM(ea(i),t,e),Br(i,t,e,n,A,a,2)):r===2&&nM(i,t,e,n,A,a):Br(ea(i),t,e,n,A,a,1);break}}}function tM(i){let t=i.prev,e=i,n=i.next;if(Le(t,e,n)>=0)return!1;let A=t.x,a=e.x,r=n.x,o=t.y,s=e.y,l=n.y,c=A<a?A<r?A:r:a<r?a:r,u=o<s?o<l?o:l:s<l?s:l,d=A>a?A>r?A:r:a>r?a:r,p=o>s?o>l?o:l:s>l?s:l,f=n.next;for(;f!==t;){if(f.x>=c&&f.x<=d&&f.y>=u&&f.y<=p&&Ja(A,o,a,s,r,l,f.x,f.y)&&Le(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function eM(i,t,e,n){let A=i.prev,a=i,r=i.next;if(Le(A,a,r)>=0)return!1;let o=A.x,s=a.x,l=r.x,c=A.y,u=a.y,d=r.y,p=o<s?o<l?o:l:s<l?s:l,f=c<u?c<d?c:d:u<d?u:d,x=o>s?o>l?o:l:s>l?s:l,h=c>u?c>d?c:d:u>d?u:d,m=xu(p,f,t,e,n),M=xu(x,h,t,e,n),U=i.prevZ,E=i.nextZ;for(;U&&U.z>=m&&E&&E.z<=M;){if(U.x>=p&&U.x<=x&&U.y>=f&&U.y<=h&&U!==A&&U!==r&&Ja(o,c,s,u,l,d,U.x,U.y)&&Le(U.prev,U,U.next)>=0||(U=U.prevZ,E.x>=p&&E.x<=x&&E.y>=f&&E.y<=h&&E!==A&&E!==r&&Ja(o,c,s,u,l,d,E.x,E.y)&&Le(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;U&&U.z>=m;){if(U.x>=p&&U.x<=x&&U.y>=f&&U.y<=h&&U!==A&&U!==r&&Ja(o,c,s,u,l,d,U.x,U.y)&&Le(U.prev,U,U.next)>=0)return!1;U=U.prevZ}for(;E&&E.z<=M;){if(E.x>=p&&E.x<=x&&E.y>=f&&E.y<=h&&E!==A&&E!==r&&Ja(o,c,s,u,l,d,E.x,E.y)&&Le(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function iM(i,t,e){let n=i;do{let A=n.prev,a=n.next.next;!Js(A,a)&&oh(A,n,n.next,a)&&Qr(A,a)&&Qr(a,A)&&(t.push(A.i/e|0),t.push(n.i/e|0),t.push(a.i/e|0),zr(n),zr(n.next),n=i=a),n=n.next}while(n!==i);return ea(n)}function nM(i,t,e,n,A,a){let r=i;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&pM(r,o)){let s=sh(r,o);r=ea(r,r.next),s=ea(s,s.next),Br(r,t,e,n,A,a,0),Br(s,t,e,n,A,a,0);return}o=o.next}r=r.next}while(r!==i)}function AM(i,t,e,n){let A=[],a,r,o,s,l;for(a=0,r=t.length;a<r;a++)o=t[a]*n,s=a<r-1?t[a+1]*n:i.length,l=rh(i,o,s,n,!1),l===l.next&&(l.steiner=!0),A.push(uM(l));for(A.sort(aM),a=0;a<A.length;a++)e=rM(A[a],e);return e}function aM(i,t){return i.x-t.x}function rM(i,t){let e=oM(i,t);if(!e)return t;let n=sh(e,i);return ea(n,n.next),ea(e,e.next)}function oM(i,t){let e=t,n=-1/0,A,a=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=a&&d>n&&(n=d,A=e.x<e.next.x?e:e.next,d===a))return A}e=e.next}while(e!==t);if(!A)return null;let o=A,s=A.x,l=A.y,c=1/0,u;e=A;do a>=e.x&&e.x>=s&&a!==e.x&&Ja(r<l?a:n,r,s,l,r<l?n:a,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(a-e.x),Qr(e,i)&&(u<c||u===c&&(e.x>A.x||e.x===A.x&&sM(A,e)))&&(A=e,c=u)),e=e.next;while(e!==o);return A}function sM(i,t){return Le(i.prev,i,t.prev)<0&&Le(t.next,i,i.next)<0}function lM(i,t,e,n){let A=i;do A.z===0&&(A.z=xu(A.x,A.y,t,e,n)),A.prevZ=A.prev,A.nextZ=A.next,A=A.next;while(A!==i);A.prevZ.nextZ=null,A.prevZ=null,cM(A)}function cM(i){let t,e,n,A,a,r,o,s,l=1;do{for(e=i,i=null,a=null,r=0;e;){for(r++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(s=l;o>0||s>0&&n;)o!==0&&(s===0||!n||e.z<=n.z)?(A=e,e=e.nextZ,o--):(A=n,n=n.nextZ,s--),a?a.nextZ=A:i=A,A.prevZ=a,a=A;e=n}a.nextZ=null,l*=2}while(r>1);return i}function xu(i,t,e,n,A){return i=(i-e)*A|0,t=(t-n)*A|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function uM(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ja(i,t,e,n,A,a,r,o){return(A-r)*(t-o)>=(i-r)*(a-o)&&(i-r)*(n-o)>=(e-r)*(t-o)&&(e-r)*(a-o)>=(A-r)*(n-o)}function pM(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!dM(i,t)&&(Qr(i,t)&&Qr(t,i)&&fM(i,t)&&(Le(i.prev,i,t.prev)||Le(i,t.prev,t))||Js(i,t)&&Le(i.prev,i,i.next)>0&&Le(t.prev,t,t.next)>0)}function Le(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Js(i,t){return i.x===t.x&&i.y===t.y}function oh(i,t,e,n){let A=Zo(Le(i,t,e)),a=Zo(Le(i,t,n)),r=Zo(Le(e,n,i)),o=Zo(Le(e,n,t));return!!(A!==a&&r!==o||A===0&&Yo(i,e,t)||a===0&&Yo(i,n,t)||r===0&&Yo(e,i,n)||o===0&&Yo(e,t,n))}function Yo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Zo(i){return i>0?1:i<0?-1:0}function dM(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&oh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Qr(i,t){return Le(i.prev,i,i.next)<0?Le(i,t,i.next)>=0&&Le(i,i.prev,t)>=0:Le(i,t,i.prev)<0||Le(i,i.next,t)<0}function fM(i,t){let e=i,n=!1,A=(i.x+t.x)/2,a=(i.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&A<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function sh(i,t){let e=new Uu(i.i,i.x,i.y),n=new Uu(t.i,t.x,t.y),A=i.next,a=t.prev;return i.next=t,t.prev=i,e.next=A,A.prev=e,n.next=e,e.prev=n,a.next=n,n.prev=a,n}function Gf(i,t,e,n){let A=new Uu(i,t,e);return n?(A.next=n.next,A.prev=n,n.next.prev=A,n.next=A):(A.prev=A,A.next=A),A}function zr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Uu(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function hM(i,t,e,n){let A=0;for(let a=t,r=e-n;a<e;a+=n)A+=(i[r]-i[a])*(i[a+1]+i[r+1]),r=a;return A}var qA=class i{static area(t){let e=t.length,n=0;for(let A=e-1,a=0;a<e;A=a++)n+=t[A].x*t[a].y-t[a].x*t[A].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],A=[],a=[];jf(t),Vf(n,t);let r=t.length;e.forEach(jf);for(let s=0;s<e.length;s++)A.push(r),r+=e[s].length,Vf(n,e[s]);let o=$E.triangulate(n,A);for(let s=0;s<o.length;s+=3)a.push(o.slice(s,s+3));return a}};function jf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Vf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var on=class i extends fe{constructor(t=new si([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,A=[],a=[];for(let o=0,s=t.length;o<s;o++){let l=t[o];r(l)}this.setAttribute("position",new Yt(A,3)),this.setAttribute("uv",new Yt(a,2)),this.computeVertexNormals();function r(o){let s=[],l=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,h=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:mM,U,E=!1,C,b,R,K;m&&(U=m.getSpacedPoints(c),E=!0,d=!1,C=m.computeFrenetFrames(c,!1),b=new w,R=new w,K=new w),d||(h=0,p=0,f=0,x=0);let T=o.extractPoints(l),g=T.shape,I=T.holes;if(!qA.isClockWise(g)){g=g.reverse();for(let N=0,j=I.length;N<j;N++){let q=I[N];qA.isClockWise(q)&&(I[N]=q.reverse())}}let O=qA.triangulateShape(g,I),F=g;for(let N=0,j=I.length;N<j;N++){let q=I[N];g=g.concat(q)}function tt(N,j,q){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(j,q)}let P=g.length,At=O.length;function L(N,j,q){let D,v,k,Q=N.x-j.x,it=N.y-j.y,X=q.x-N.x,G=q.y-N.y,y=Q*Q+it*it,J=Q*G-it*X;if(Math.abs(J)>Number.EPSILON){let B=Math.sqrt(y),et=Math.sqrt(X*X+G*G),nt=j.x-it/B,Tt=j.y+Q/B,Ut=q.x-G/et,Mt=q.y+X/et,Zt=((Ut-nt)*G-(Mt-Tt)*X)/(Q*G-it*X);D=nt+Q*Zt-N.x,v=Tt+it*Zt-N.y;let Et=D*D+v*v;if(Et<=2)return new bt(D,v);k=Math.sqrt(Et/2)}else{let B=!1;Q>Number.EPSILON?X>Number.EPSILON&&(B=!0):Q<-Number.EPSILON?X<-Number.EPSILON&&(B=!0):Math.sign(it)===Math.sign(G)&&(B=!0),B?(D=-it,v=Q,k=Math.sqrt(y)):(D=Q,v=it,k=Math.sqrt(y/2))}return new bt(D/k,v/k)}let ct=[];for(let N=0,j=F.length,q=j-1,D=N+1;N<j;N++,q++,D++)q===j&&(q=0),D===j&&(D=0),ct[N]=L(F[N],F[q],F[D]);let W=[],pt,ht=ct.concat();for(let N=0,j=I.length;N<j;N++){let q=I[N];pt=[];for(let D=0,v=q.length,k=v-1,Q=D+1;D<v;D++,k++,Q++)k===v&&(k=0),Q===v&&(Q=0),pt[D]=L(q[D],q[k],q[Q]);W.push(pt),ht=ht.concat(pt)}for(let N=0;N<h;N++){let j=N/h,q=p*Math.cos(j*Math.PI/2),D=f*Math.sin(j*Math.PI/2)+x;for(let v=0,k=F.length;v<k;v++){let Q=tt(F[v],ct[v],D);st(Q.x,Q.y,-q)}for(let v=0,k=I.length;v<k;v++){let Q=I[v];pt=W[v];for(let it=0,X=Q.length;it<X;it++){let G=tt(Q[it],pt[it],D);st(G.x,G.y,-q)}}}let ft=f+x;for(let N=0;N<P;N++){let j=d?tt(g[N],ht[N],ft):g[N];E?(R.copy(C.normals[0]).multiplyScalar(j.x),b.copy(C.binormals[0]).multiplyScalar(j.y),K.copy(U[0]).add(R).add(b),st(K.x,K.y,K.z)):st(j.x,j.y,0)}for(let N=1;N<=c;N++)for(let j=0;j<P;j++){let q=d?tt(g[j],ht[j],ft):g[j];E?(R.copy(C.normals[N]).multiplyScalar(q.x),b.copy(C.binormals[N]).multiplyScalar(q.y),K.copy(U[N]).add(R).add(b),st(K.x,K.y,K.z)):st(q.x,q.y,u/c*N)}for(let N=h-1;N>=0;N--){let j=N/h,q=p*Math.cos(j*Math.PI/2),D=f*Math.sin(j*Math.PI/2)+x;for(let v=0,k=F.length;v<k;v++){let Q=tt(F[v],ct[v],D);st(Q.x,Q.y,u+q)}for(let v=0,k=I.length;v<k;v++){let Q=I[v];pt=W[v];for(let it=0,X=Q.length;it<X;it++){let G=tt(Q[it],pt[it],D);E?st(G.x,G.y+U[c-1].y,U[c-1].x+q):st(G.x,G.y,u+q)}}}Y(),ot();function Y(){let N=A.length/3;if(d){let j=0,q=P*j;for(let D=0;D<At;D++){let v=O[D];$(v[2]+q,v[1]+q,v[0]+q)}j=c+h*2,q=P*j;for(let D=0;D<At;D++){let v=O[D];$(v[0]+q,v[1]+q,v[2]+q)}}else{for(let j=0;j<At;j++){let q=O[j];$(q[2],q[1],q[0])}for(let j=0;j<At;j++){let q=O[j];$(q[0]+P*c,q[1]+P*c,q[2]+P*c)}}n.addGroup(N,A.length/3-N,0)}function ot(){let N=A.length/3,j=0;mt(F,j),j+=F.length;for(let q=0,D=I.length;q<D;q++){let v=I[q];mt(v,j),j+=v.length}n.addGroup(N,A.length/3-N,1)}function mt(N,j){let q=N.length;for(;--q>=0;){let D=q,v=q-1;v<0&&(v=N.length-1);for(let k=0,Q=c+h*2;k<Q;k++){let it=P*k,X=P*(k+1),G=j+D+it,y=j+v+it,J=j+v+X,B=j+D+X;lt(G,y,J,B)}}}function st(N,j,q){s.push(N),s.push(j),s.push(q)}function $(N,j,q){St(N),St(j),St(q);let D=A.length/3,v=M.generateTopUV(n,A,D-3,D-2,D-1);Jt(v[0]),Jt(v[1]),Jt(v[2])}function lt(N,j,q,D){St(N),St(j),St(D),St(j),St(q),St(D);let v=A.length/3,k=M.generateSideWallUV(n,A,v-6,v-3,v-2,v-1);Jt(k[0]),Jt(k[1]),Jt(k[3]),Jt(k[1]),Jt(k[2]),Jt(k[3])}function St(N){A.push(s[N*3+0]),A.push(s[N*3+1]),A.push(s[N*3+2])}function Jt(N){a.push(N.x),a.push(N.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return xM(e,n,t)}static fromJSON(t,e){let n=[];for(let a=0,r=t.shapes.length;a<r;a++){let o=e[t.shapes[a]];n.push(o)}let A=t.options.extrudePath;return A!==void 0&&(t.options.extrudePath=new Ts[A.type]().fromJSON(A)),new i(n,t.options)}},mM={generateTopUV:function(i,t,e,n,A){let a=t[e*3],r=t[e*3+1],o=t[n*3],s=t[n*3+1],l=t[A*3],c=t[A*3+1];return[new bt(a,r),new bt(o,s),new bt(l,c)]},generateSideWallUV:function(i,t,e,n,A,a){let r=t[e*3],o=t[e*3+1],s=t[e*3+2],l=t[n*3],c=t[n*3+1],u=t[n*3+2],d=t[A*3],p=t[A*3+1],f=t[A*3+2],x=t[a*3],h=t[a*3+1],m=t[a*3+2];return Math.abs(o-c)<Math.abs(r-l)?[new bt(r,1-s),new bt(l,1-u),new bt(d,1-f),new bt(x,1-m)]:[new bt(o,1-s),new bt(c,1-u),new bt(p,1-f),new bt(h,1-m)]}};function xM(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,A=i.length;n<A;n++){let a=i[n];e.shapes.push(a.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var bs=class i extends fe{constructor(t=.5,e=1,n=32,A=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:A,thetaStart:a,thetaLength:r},n=Math.max(3,n),A=Math.max(1,A);let o=[],s=[],l=[],c=[],u=t,d=(e-t)/A,p=new w,f=new bt;for(let x=0;x<=A;x++){for(let h=0;h<=n;h++){let m=a+h/n*r;p.x=u*Math.cos(m),p.y=u*Math.sin(m),s.push(p.x,p.y,p.z),l.push(0,0,1),f.x=(p.x/e+1)/2,f.y=(p.y/e+1)/2,c.push(f.x,f.y)}u+=d}for(let x=0;x<A;x++){let h=x*(n+1);for(let m=0;m<n;m++){let M=m+h,U=M,E=M+n+1,C=M+n+2,b=M+1;o.push(U,E,b),o.push(E,C,b)}}this.setIndex(o),this.setAttribute("position",new Yt(s,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},$a=class i extends fe{constructor(t=new si([new bt(0,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],A=[],a=[],r=[],o=0,s=0;if(Array.isArray(t)===!1)l(t);else for(let c=0;c<t.length;c++)l(t[c]),this.addGroup(o,s,c),o+=s,s=0;this.setIndex(n),this.setAttribute("position",new Yt(A,3)),this.setAttribute("normal",new Yt(a,3)),this.setAttribute("uv",new Yt(r,2));function l(c){let u=A.length/3,d=c.extractPoints(e),p=d.shape,f=d.holes;qA.isClockWise(p)===!1&&(p=p.reverse());for(let h=0,m=f.length;h<m;h++){let M=f[h];qA.isClockWise(M)===!0&&(f[h]=M.reverse())}let x=qA.triangulateShape(p,f);for(let h=0,m=f.length;h<m;h++){let M=f[h];p=p.concat(M)}for(let h=0,m=p.length;h<m;h++){let M=p[h];A.push(M.x,M.y,0),a.push(0,0,1),r.push(M.x,M.y)}for(let h=0,m=x.length;h<m;h++){let M=x[h],U=M[0]+u,E=M[1]+u,C=M[2]+u;n.push(U,E,C),s+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return UM(e,t)}static fromJSON(t,e){let n=[];for(let A=0,a=t.shapes.length;A<a;A++){let r=e[t.shapes[A]];n.push(r)}return new i(n,t.curveSegments)}};function UM(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let A=i[e];t.shapes.push(A.uuid)}else t.shapes.push(i.uuid);return t}var Si=class i extends fe{constructor(t=1,e=32,n=16,A=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:A,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let s=Math.min(r+o,Math.PI),l=0,c=[],u=new w,d=new w,p=[],f=[],x=[],h=[];for(let m=0;m<=n;m++){let M=[],U=m/n,E=0;m===0&&r===0?E=.5/e:m===n&&s===Math.PI&&(E=-.5/e);for(let C=0;C<=e;C++){let b=C/e;u.x=-t*Math.cos(A+b*a)*Math.sin(r+U*o),u.y=t*Math.cos(r+U*o),u.z=t*Math.sin(A+b*a)*Math.sin(r+U*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),h.push(b+E,1-U),M.push(l++)}c.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let U=c[m][M+1],E=c[m][M],C=c[m+1][M],b=c[m+1][M+1];(m!==0||r>0)&&p.push(U,E,b),(m!==n-1||s<Math.PI)&&p.push(E,C,b)}this.setIndex(p),this.setAttribute("position",new Yt(f,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ki=class i extends fe{constructor(t=1,e=.4,n=12,A=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:A,arc:a},n=Math.floor(n),A=Math.floor(A);let r=[],o=[],s=[],l=[],c=new w,u=new w,d=new w;for(let p=0;p<=n;p++)for(let f=0;f<=A;f++){let x=f/A*a,h=p/n*Math.PI*2;u.x=(t+e*Math.cos(h))*Math.cos(x),u.y=(t+e*Math.cos(h))*Math.sin(x),u.z=e*Math.sin(h),o.push(u.x,u.y,u.z),c.x=t*Math.cos(x),c.y=t*Math.sin(x),d.subVectors(u,c).normalize(),s.push(d.x,d.y,d.z),l.push(f/A),l.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=A;f++){let x=(A+1)*p+f-1,h=(A+1)*(p-1)+f-1,m=(A+1)*(p-1)+f,M=(A+1)*p+f;r.push(x,h,M),r.push(h,m,M)}this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(s,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var sn=class i extends fe{constructor(t=new Ha(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),e=64,n=1,A=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:A,closed:a};let r=t.computeFrenetFrames(e,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new w,s=new w,l=new bt,c=new w,u=[],d=[],p=[],f=[];x(),this.setIndex(f),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(p,2));function x(){for(let U=0;U<e;U++)h(U);h(a===!1?e:0),M(),m()}function h(U){c=t.getPointAt(U/e,c);let E=r.normals[U],C=r.binormals[U];for(let b=0;b<=A;b++){let R=b/A*Math.PI*2,K=Math.sin(R),T=-Math.cos(R);s.x=T*E.x+K*C.x,s.y=T*E.y+K*C.y,s.z=T*E.z+K*C.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=c.x+n*s.x,o.y=c.y+n*s.y,o.z=c.z+n*s.z,u.push(o.x,o.y,o.z)}}function m(){for(let U=1;U<=e;U++)for(let E=1;E<=A;E++){let C=(A+1)*(U-1)+(E-1),b=(A+1)*U+(E-1),R=(A+1)*U+E,K=(A+1)*(U-1)+E;f.push(C,b,K),f.push(b,R,K)}}function M(){for(let U=0;U<=e;U++)for(let E=0;E<=A;E++)l.x=U/e,l.y=E/A,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ts[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Rs=class extends Tn{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new Pt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var ia=class extends Tn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Os,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var qi=class extends Tn{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new Pt(16777215),this.specular=new Pt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Os,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Ns,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ce=class extends Tn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Os,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Ns,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Xo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function EM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var tr=class{constructor(t,e,n,A){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=A!==void 0?A:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,A=e[n],a=e[n-1];i:{t:{let r;e:{n:if(!(t<A)){for(let o=n+2;;){if(A===void 0){if(t<a)break n;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=A,A=e[++n],t<A)break t}r=e.length;break e}if(!(t>=a)){let o=e[1];t<o&&(n=2,a=o);for(let s=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===s)break;if(A=a,a=e[--n-1],t>=a)break t}r=n,n=0;break e}break i}for(;n<r;){let o=n+r>>>1;t<e[o]?r=o:n=o+1}if(A=e[n],a=e[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(A===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,A)}return this.interpolate_(n,a,t,A)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,A=this.valueSize,a=t*A;for(let r=0;r!==A;++r)e[r]=n[a+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Eu=class extends tr{constructor(t,e,n,A){super(t,e,n,A),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cd,endingEnd:Cd}}intervalChanged_(t,e,n){let A=this.parameterPositions,a=t-2,r=t+1,o=A[a],s=A[r];if(o===void 0)switch(this.getSettings_().endingStart){case Kd:a=t,o=2*e-n;break;case qd:a=A.length-2,o=e+A[a]-A[a+1];break;default:a=t,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Kd:r=t,s=2*n-e;break;case qd:r=1,s=n+A[1]-A[0];break;default:r=t-1,s=e}let l=(n-e)*.5,c=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(s-n),this._offsetPrev=a*c,this._offsetNext=r*c}interpolate_(t,e,n,A){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,s=t*o,l=s-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-e)/(A-e),x=f*f,h=x*f,m=-d*h+2*d*x-d*f,M=(1+d)*h+(-1.5-2*d)*x+(-.5+d)*f+1,U=(-1-p)*h+(1.5+p)*x+.5*f,E=p*h-p*x;for(let C=0;C!==o;++C)a[C]=m*r[c+C]+M*r[l+C]+U*r[s+C]+E*r[u+C];return a}},Mu=class extends tr{constructor(t,e,n,A){super(t,e,n,A)}interpolate_(t,e,n,A){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,s=t*o,l=s-o,c=(n-e)/(A-e),u=1-c;for(let d=0;d!==o;++d)a[d]=r[l+d]*u+r[s+d]*c;return a}},Tu=class extends tr{constructor(t,e,n,A){super(t,e,n,A)}interpolate_(t){return this.copySampleValue_(t-1)}},Sn=class{constructor(t,e,n,A){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xo(e,this.TimeBufferType),this.values=Xo(n,this.ValueBufferType),this.setInterpolation(A||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Xo(t.times,Array),values:Xo(t.values,Array)};let A=t.getInterpolation();A!==t.DefaultInterpolation&&(n.interpolation=A)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Tu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Mu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Eu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case is:e=this.InterpolantFactoryMethodDiscrete;break;case Yc:e=this.InterpolantFactoryMethodLinear;break;case jl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return is;case this.InterpolantFactoryMethodLinear:return Yc;case this.InterpolantFactoryMethodSmooth:return jl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,A=e.length;n!==A;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,A=e.length;n!==A;++n)e[n]*=t}return this}trim(t,e){let n=this.times,A=n.length,a=0,r=A-1;for(;a!==A&&n[a]<t;)++a;for(;r!==-1&&n[r]>e;)--r;if(++r,a!==0||r!==A){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,A=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let s=n[o];if(typeof s=="number"&&isNaN(s)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,s),t=!1;break}if(r!==null&&r>s){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,s,r),t=!1;break}r=s}if(A!==void 0&&EM(A))for(let o=0,s=A.length;o!==s;++o){let l=A[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),A=this.getInterpolation()===jl,a=t.length-1,r=1;for(let o=1;o<a;++o){let s=!1,l=t[o],c=t[o+1];if(l!==c&&(o!==1||l!==t[0]))if(A)s=!0;else{let u=o*n,d=u-n,p=u+n;for(let f=0;f!==n;++f){let x=e[u+f];if(x!==e[d+f]||x!==e[p+f]){s=!0;break}}}if(s){if(o!==r){t[r]=t[o];let u=o*n,d=r*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++r}}if(a>0){t[r]=t[a];for(let o=a*n,s=r*n,l=0;l!==n;++l)e[s+l]=e[o+l];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,A=new n(this.name,t,e);return A.createInterpolant=this.createInterpolant,A}};Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Yc;var na=class extends Sn{constructor(t,e,n){super(t,e,n)}};na.prototype.ValueTypeName="bool";na.prototype.ValueBufferType=Array;na.prototype.DefaultInterpolation=is;na.prototype.InterpolantFactoryMethodLinear=void 0;na.prototype.InterpolantFactoryMethodSmooth=void 0;var Su=class extends Sn{};Su.prototype.ValueTypeName="color";var gu=class extends Sn{};gu.prototype.ValueTypeName="number";var bu=class extends tr{constructor(t,e,n,A){super(t,e,n,A)}interpolate_(t,e,n,A){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,s=(n-e)/(A-e),l=t*o;for(let c=l+o;l!==c;l+=4)An.slerpFlat(a,0,r,l-o,r,l,s);return a}},ys=class extends Sn{InterpolantFactoryMethodLinear(t){return new bu(this.times,this.values,this.getValueSize(),t)}};ys.prototype.ValueTypeName="quaternion";ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends Sn{constructor(t,e,n){super(t,e,n)}};Aa.prototype.ValueTypeName="string";Aa.prototype.ValueBufferType=Array;Aa.prototype.DefaultInterpolation=is;Aa.prototype.InterpolantFactoryMethodLinear=void 0;Aa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ru=class extends Sn{};Ru.prototype.ValueTypeName="vector";var Nf={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},yu=class{constructor(t,e,n){let A=this,a=!1,r=0,o=0,s,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){o++,a===!1&&A.onStart!==void 0&&A.onStart(c,r,o),a=!0},this.itemEnd=function(c){r++,A.onProgress!==void 0&&A.onProgress(c,r,o),r===o&&(a=!1,A.onLoad!==void 0&&A.onLoad())},this.itemError=function(c){A.onError!==void 0&&A.onError(c)},this.resolveURL=function(c){return s?s(c):c},this.setURLModifier=function(c){return s=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],f=l[u+1];if(p.global&&(p.lastIndex=0),p.test(c))return f}return null}}},MM=new yu,Wr=class{constructor(t){this.manager=t!==void 0?t:MM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(A,a){n.load(t,A,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Wr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Iu=class extends Wr{constructor(t){super(t)}load(t,e,n,A){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let a=this,r=Nf.get(t);if(r!==void 0)return a.manager.itemStart(t),setTimeout(function(){e&&e(r),a.manager.itemEnd(t)},0),r;let o=vr("img");function s(){c(),Nf.add(t,this),e&&e(this),a.manager.itemEnd(t)}function l(u){c(),A&&A(u),a.manager.itemError(t),a.manager.itemEnd(t)}function c(){o.removeEventListener("load",s,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",s,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(t),o.src=t,o}};var Is=class extends Wr{constructor(t){super(t)}load(t,e,n,A){let a=new Ii,r=new Iu(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){a.image=o,a.needsUpdate=!0,e!==void 0&&e(a)},n,A),a}},Cs=class extends Ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ks=class extends Cs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},sc=new de,vf=new w,Of=new w,Cu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fr,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;vf.setFromMatrixPosition(t.matrixWorld),e.position.copy(vf),Of.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Of),e.updateMatrixWorld(),sc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ku=class extends Cu{constructor(){super(new cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qs=class extends Cs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Ku}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Gs=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=kf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=kf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function kf(){return performance.now()}var Qu="\\[\\]\\.:\\/",TM=new RegExp("["+Qu+"]","g"),zu="[^"+Qu+"]",SM="[^"+Qu.replace("\\.","")+"]",gM=/((?:WC+[\/:])*)/.source.replace("WC",zu),bM=/(WCOD+)?/.source.replace("WCOD",SM),RM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zu),yM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zu),IM=new RegExp("^"+gM+bM+RM+yM+"$"),CM=["material","materials","bones","map"],qu=class{constructor(t,e,n){let A=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,A)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,A=this._bindings[n];A!==void 0&&A.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let A=this._targetGroup.nCachedObjects_,a=n.length;A!==a;++A)n[A].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(TM,"")}static parseTrackName(t){let e=IM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},A=n.nodeName&&n.nodeName.lastIndexOf(".");if(A!==void 0&&A!==-1){let a=n.nodeName.substring(A+1);CM.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,A),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===e||o.uuid===e)return o;let s=n(o.children);if(s)return s}return null},A=n(t.children);if(A)return A}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let A=0,a=n.length;A!==a;++A)t[e++]=n[A]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let A=0,a=n.length;A!==a;++A)n[A]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let A=0,a=n.length;A!==a;++A)n[A]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let A=0,a=n.length;A!==a;++A)n[A]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,A=e.propertyName,a=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[A];if(r===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+A+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let s=this.BindingType.Direct;if(a!==void 0){if(A==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}s=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(s=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(s=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=A;this.getValue=this.GetterByBindingType[s],this.setValue=this.SetterByBindingTypeAndVersioning[s][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=qu;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var IS=new Float32Array(1);var Ff=new de,js=class{constructor(t,e,n=0,A=1/0){this.ray=new Or(t,e),this.near=n,this.far=A,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ff.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ff),this}intersectObject(t,e=!0,n=[]){return Gu(t,this,n,e),n.sort(wf),n}intersectObjects(t,e=!0,n=[]){for(let A=0,a=t.length;A<a;A++)Gu(t[A],this,n,e);return n.sort(wf),n}};function wf(i,t){return i.distance-t.distance}function Gu(i,t,e,n){let A=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(A=!1),A===!0&&n===!0){let a=i.children;for(let r=0,o=a.length;r<o;r++)Gu(a[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var{sin:Wu,cos:Yr,PI:nr}=Math,Ar=i=>-179+14*Wu(i*.012+1.6)+8*Wu(i*.004);function lh({part:i,materials:t,box:e,round:n,leaf:A,plane:a,sign:r,canvas:o,tex:s,quarter:l,night:c,images:u,hip:d,obstacles:p,trees:f,tree:x,limb:h,sprayGeo:m,roadPaint:M,groups:U}){let E=w,C=new Pe(.44,.75,1,10),b="#e6decb",R="#92887c",K="#343d42",T="#842434",g="#713934",I="#485944";function S(N,j,q,D,v,k,Q,it,X=0){i(N,(j+v)*.5,q,(D+k)*.5,Math.hypot(v-j,k-D)+.05,Q,it,Math.atan2(k-D,v-j),X)}let O=(N,j,q,D,v,k,Q,it=e)=>i(N,553+D,q,1066-j,v,k,Q,-nr/2,0,it),F=(N,j,q,D,v,k,Q)=>r(N,553+D,q,1066-j,v,k,-nr/2,Q),tt=new qi({color:3557208,shininess:74,specular:11716569});t.foodGlass=tt,tt.onBeforeCompile=N=>{N.uniforms.skyMap={value:u.sky},N.uniforms.dark=c,N.fragmentShader=`uniform sampler2D skyMap;uniform float dark;
`+N.fragmentShader.replace("#include <emissivemap_fragment>",`
   vec3 eye=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
   vec3 ray=reflect(-eye,inverseTransformDirection(normal,viewMatrix));
   vec3 clouds=texture2D(skyMap,vec2(.192+atan(ray.z,ray.x)*.15915,.51+asin(clamp(ray.y,-1.,1.))*.31831)).rgb;
   vec3 loc=cameraPosition-eye*length(vViewPosition);
   float bay=sin(floor((loc.z+1.)/5.)*71.531);
   float b=.6+.33*bay+.06*cos(loc.z*9.);
   diffuseColor.rgb*=.32;
   totalEmissiveRadiance+=mix(clouds*vec3(.135,.18,.24),vec3(.87,.49,.15)*smoothstep(.1,8.,loc.y),dark)*b;`)},O("brick",0,4.96,-.55,69,9.8,39),O("foodGlass",0,4.08,19.1,68.7,7.61,.38);for(let[N,j,q,D,v]of[[.31,70,40.62,R,.39],[7.86,70,41.2,b,.22],[8.62,70,41,T,1.29],[9.34,70,42.09,b,.28],[9.75,56,42.5,"#463933",.68],[10.33,57,44,b,.53],[10.67,56,43,"#847a71",.26]])O(D,0,N,0,j,v,q);O(R,0,10.04,21.32,56,.2,.67),O(T,0,8.55,20.93,29,1.58,.23),F("\u6E56  \u7554  \u98DF  \u574A  \u6B22  \u8FCE  \u4F60",0,8.57,21.09,25.62,1.35,"#ffce78");for(let N of[-1,1]){F(N<0?"\u519C\u5BB6\u6263\u7897   \u610F\u8309\u62AB\u8428   \u94C1\u677F\u7092\u996D":"\u7C73\u7EBF   \u7802\u9505   \u7279\u8272\u5C0F\u5403",N*24.44,8.6,20.55,17,1.09,"#f2c476");for(let j of[4.84,18.2,27.51,34.22])O("#603634",j*N,4.19,19.54,.86,8.38,.94);for(let j=0;j<16;j++)O(K,N*(j+.5)*2.13,4.04,19.39,.105,7.62,.19);for(let j of[14,23,4.6])O("#453e3d",N*j,10.87,20.6,.83,.5,.45),O("#f5f3da",N*j,10.95,20.86,.61,.29,.07);for(let j=0;j<2;j++){let q=N*(5.56+j*1.74);O("#253238",q,3.34,19.81,1.78,6.38,.14),O("foodGlass",q,3.46,19.91,1.63,5.94,.11),O("#b6bdbb",q+N*(j?-.52:.52),2.98,20.05,.083,1.41,.1)}}for(let[N,j]of[[-22,"\u7279\u8272\u5C0F\u7092"],[-11.3,"\u4E94\u8C37\u6E14\u7C89\u571F\u8C46\u7C89"],[.42,"\u6E56\u7554\u98DF\u574A"],[12,"\u624B\u5DE5\u6C34\u997A  \u6CB3\u5357\u70E9\u9762"],[23,"\u94C1\u677F\u7092\u996D"]])F(j,-N,6.78,19.61,Math.min(8.8,j.length*.98),.96,"#eef4ff");for(let N of[.4,6.07,7.53])O(K,0,N,19.51,68.95,.14,.26);let P=o(384,512);P.fillStyle="#d6cfc2",P.fillRect(0,0,384,512);let At=153,L=()=>(At=Math.imul(1664525,At)+1013904223>>>0)/4294967296;for(let N=0;N<490;N++){let j=L()*384,q=L()*512,D=["#908674","#69604e","#b1a790","#aaa799"][N%4];for(let v=0;v<7;v++)P.fillStyle=D,P.beginPath(),P.ellipse(j+L()*23,q+L()*21,L()*13,L()*15,.34,0,2*nr),P.fill()}t.planeTree=new ce({map:s(P)});for(let N=-3;N<=3;N++){let q=1066+10.8*N+1.42,D=7.15+L()*1.54;f.push([591,q,5.5,4]),i("#73685b",591,.161,q,3.3,.06,3.3,0,1);for(let k=-6;k<=6;k++)i("#3e423b",591+.232*k,.21,q,.068,.053,3.11,0,1);i("planeTree",591,1,q,.62,1.9,.62,0,1,C);let v=new E(591+.39*L(),D,q+.21);h(new E(591,.27,q),v,.436,"planeTree");for(let k=0;k<4;k++){let Q=nr*.5*k+N*1.43,it=Yr(Q),X=Wu(Q),G=new E(591+it*2.34,D+3.14+L(),q+X*2.48),y=new E(591+it*3.1,D+8+3.3*L(),q+X*3.18);h(v,G,.242,"planeTree"),h(G,y,.145,"planeTree");for(let J of[-1,1]){let B=y.x+X*J*1.54,et=y.z+it*J*1.56;h(G.clone().lerp(y,.61),new E(B,y.y+1,et),.07,"planeTree"),i("tree4",B,y.y+1.16,et,6.7,9,4,Q,1,m)}}}for(let N=0;N<13;N++){i("#e1c082",610,.175,1030+N*6,.17,.039,6,0,2);for(let j of[-1,1])i("#eeeeea",610+j*6,.179,1030+N*6,.21,.04,2.71,0,2)}for(let N of[-1,1]){i("stone",577+32*N,.21,2279,.61,.27,40,0,2);for(let j of[2263,2276,2289,2332,2345]){let q=577+N*(j>2320?43:38);i("#82725c",q,.245,j,3.28,.15,4,0,2)}}for(let N of[647.45,656.55])for(let j of[2223,2237,2263])p.push({x:N,z:j,w:.83,d:.83,a:0});for(let N=0;N<10;N++)i("#eeebdb",736.9+N*2.43,.184,2272,1.18,.03,6.2,0,2);for(let N of[-1,1])i("#debd65",748+N*.31,.19,2167,.146,.045,230,0,2);i("#833135",643.14,5.84,2287.51,.19,2.29,3.81),r("1 \u53F7\u697C",643,5.84,2287.51,3.13,1.39,nr*.5,"#f6da8c");function ct(N,j,q,D,v=3.61){let k=Math.ceil(Math.hypot(q-N,D-j)/5.8);S("#8c6f5a",N,.47,j,q,D,.75,.66);for(let Q of[1.04,v-.56,v-.12])S("#324943",N,Q,j,q,D,.125,.18);for(let Q=0;Q<=k*9;Q++){let it=Q/k/9,X=N+(q-N)*it,G=j+(D-j)*it;Q%9===0?(i("brick",X,v*.51,G,.79,v+.3,.79),i("#e8dbb8",X,v+.78,G,1.12,.34,1.12)):i("#2c4240",X,v*.5+.43,G,.081,v-.55,.081)}}for(let N of[[14,717,14,827],[14,717,242,717],[242,717,242,827],[14,827,123,827],[133,827,242,827]])ct(...N);for(let N of[-1,1]){let j=128+4.89*N;i("brick",j,3.16,827,1.4,6.32,1.39),i(b,j,6.42,827,1.93,.39,1.93),i("#354b40",j-N*.86,2.45,825,.15,4.65,4.41);for(let q=0;q<5;q++)i("#607263",j-N*.86,2.41,822.98+q,.23,4.86,.14)}i("#37493f",128,6.3,827,11,1.68,.74),r("\u6559\u5E08\u5BB6\u5C5E\u9662",128,6.3,827.4,8.88,1.42,0,"#f0d9aa");for(let N=0;N<13;N++){let j=22+17.65*N;if(Math.abs(j-128)>10){for(let q of[725,768,817])x(j,q,3.66+L(),N%6);for(let q of[832,878,918])x(j,q,4.7+L(),(N+1)%6)}}i("#747b81",-32.25,.115,899,88.5,.083,13,0,5);for(let N of[-1,1]){S("#cbc4b8",-53,.167,899+N*8,12,899+N*8,.163,3,5);for(let j=0;j<10;j++)x(274+55*L(),699+N*(12+71*L()),4+L()*2,j%5)}for(let[N,j,q,D]of[[68,611,204,611],[204,611,204,669],[204,669,68,669],[68,669,68,611]]){for(let k of[.55,1.29])S("#7c5638",N,k,j,q,D,.15,.21);let v=Math.ceil(Math.hypot(q-N,D-j)/5);for(let k=0;k<=v;k++)i("#5b4836",N+(q-N)*k/v,.89,j+(D-j)*k/v,.17,1.64,.17,0,0,n)}p.push({x:136,z:640,w:68,d:29,a:0});for(let N=0;N<34;N++){let j=70+L()*132,q=613+L()*23;x(j,q,4.11+L()*3.1,N%6)}for(let N=0;N<12;N++)x(36+N*20,580+L()*7,5+L()*3,N%6);for(let N of[75,173]){for(let j of[-1,1])for(let q of[-1,1])i(g,N+j*8,4.19,637+6*q,.41,8.38,.41,0,0,n);i("#825938",N,8.42,637,22,.45,16),i("#926739",N,8.58,637,22,4.65,16,0,0,d)}for(let N=0;N<60;N++){let j=76+127*L(),q=644+21*L();Math.abs(j-119)<13||i("#809651",j,.54,q,1.3,.7,1.12,0,1,A)}i("#3a534a",103,2.36,670,7.32,2.14,.38);for(let N of[-1,1])i(g,103+2.88*N,1.34,670,.25,2.68,.29);r("\u52A8\u7269\u56ED",103,2.39,670.21,6.1,1.71,0,"#f9deb0");for(let N=0;N<23;N++)i(N%2?"#936f54":"#977559",654+.53*N,.245,1375,.513,.27,14.5,0,2);for(let N of[-1,1]){for(let j=0;j<=4;j++)i(b,654+2.79*j,1.26,1375+N*7.12,.31,2.04,.33,0,2);S(b,654,2.18,1375+N*7.12,665.2,1375+N*7.12,.189,.22,2)}function W(N){return Ar(N)}let pt=new si;for(let N=0;N<=160;N++){let j=-160+10*N;pt[N?"lineTo":"moveTo"](j,-W(j))}for(let N=160;N>=0;N--){let j=-160+10*N;pt.lineTo(j,-W(j)+94+13*Yr(j*.009))}let ht=new ee(new $a(pt).rotateX(-nr*.5),new ce({color:3768203}));ht.position.y=.072,ht.receiveShadow=!0,U[5].add(ht);let ft=new ce({map:u.grass,color:10992518});ft.map=u.grass.clone(),ft.map.repeat.set(32,9),ft.map.needsUpdate=!0,ft.onBeforeCompile=N=>{N.uniforms.seas=l,N.fragmentShader=`uniform float seas;
`+N.fragmentShader.replace("#include <map_fragment>",`
   float leafTone=texture2D(map,vMapUv).g;
   diffuseColor.rgb*=clamp(.4+1.64*leafTone,.54,1.27);
   if(seas>2.5)diffuseColor.rgb=vec3(.765,.83,.89)+.19*leafTone;
   else if(seas>1.5)diffuseColor.rgb*=vec3(1.1,.84,.67);`)};let Y=[],ot=[],mt=[];for(let N=0;N<2;N++)for(let j=0;j<=160;j++){let q=j*10-160,D=W(q),v=Y.length/3;for(let k of N?[D-94-13*Yr(.009*q),-358]:[-2,D])Y.push(q,.029,k),ot.push(q/1480,k/350);j&&mt.push(v-2,v,v+1,v+1,v-1,v-2)}let st=new fe;st.setAttribute("position",new Yt(Y,3)),st.setAttribute("uv",new Yt(ot,2)),st.setIndex(mt),st.computeVertexNormals();let $=new ee(st,ft);$.receiveShadow=!0,U[5].add($);let lt=(N,j,q,D,v,k,Q,it=0,X=e)=>i(N,j,q,D,v,k,Q,it,5,X);t.promWalk=new ce({map:u.slab,color:16770493}),t.promWalk.onBeforeCompile=N=>{N.fragmentShader=N.fragmentShader.replace("#include <map_fragment>",`
    float grain=texture2D(map,vMapUv*.76).g;
    vec2 cells=abs(fract(vMapUv*vec2(5.,3.)+.5)-.5);
    float cut=1.-smoothstep(.004,.035,min(cells.x,cells.y));
    diffuseColor.rgb*=(.36+grain*.73)*(1.-.28*cut);
   `)};for(let N=0;N<160;N++){let j=N*10-160,q=W(j),D=W(j+10);if(S("#b7ae97",j,.17,q,j+10,D,.48,1.27,5),S("promWalk",j,.13,q+6.9,j+10,D+6.9,.16,6.61,5),j<512||j>575){for(let v of[.9,1.82])S(K,j,v,q+1.5,j+10,D+1.5,.145,.165,5);for(let v=0;v<3;v++)lt(K,j+v*10/3,1,W(j+v*10/3)+1.5,.16,2.26,.18)}N%2===0&&(x(j,W(j)-107-13*Yr(.009*j)-9*L(),5.6+4*L(),N%5),x(j+3,W(j)-126-13*Yr(.009*j),6.55+5*L(),Math.floor(6*L())))}for(let[N]of M)if(N[1]<0||N[0]===1320)for(let j=2;j<N.length;j+=2)S("#b79779",N[j-2],.137,N[j-1],N[j],N[j+1],.171,7.8,5);let St=(N,j)=>{lt("#71777c",655,.082,N,1512,.084,j),lt("#c8beab",655,.16,N,1512,.113,1.41);for(let q of[-1,1]){lt("#d6d0ba",655,.169,N+q*(j/2+2.91),1512,.213,6.13),lt("#dfcc89",655,.166,N+q*1.2,1512,.037,.22);for(let D=-70;D<1400;D+=14)lt("#e7e3d7",D,.156,N+q*j*.25,7,.05,.26),!(Math.abs(D-1357)<12||Math.abs(D-555)<12)&&N>-100&&x(D,N+q*(j*.5+8),4.79+L()*2.28,Math.abs(D*19+800)%6)}};St(-56,44),St(-394,48);for(let N=0;N<15;N++)lt("#f4f3db",1357,.231,-77+N*3,10,.09,1.54);for(let N=0;N<43;N++){let j=15+31*N;if([555,361,699,1022].some(D=>Math.abs(j-D)<18))continue;let q=W(j)+15;x(j,q,4.8+2*L(),N%6);for(let D=0;D<5;D++)lt(D===3?"#b77445":"#668849",j+5*L(),1.15,q+L()*5,1.24,1.31,1.14,0,A);if(!(N%2)){for(let D of[-91,-23])lt("#545951",j,6,D,.142,12,.142,0,n),lt("#e8dfc9",j,12.11,D,1.03,.58,1.03),lt("#44433f",j,12.55,D,1.35,.41,1.35);for(let D of[-1,1])lt("#444843",j+D*1.76,.68,W(j)+11,.39,.94,1.41);for(let D=0;D<4;D++)lt("#986749",j,1.16,W(j)+10.37+D*.38,5.47,.146,.33)}}for(let N of[361,699,1022]){let j=W(N)+22;lt("stone",N,.41,j,20,.87,19);for(let q of[-1,1])for(let D of[-1,1])lt("#83352d",N+q*6.87,5.72,j+D*6.87,.426,10.03,.426,0,n);for(let q of[-1,1])lt("#355550",N,10.53,j+q*6.9,16,1.26,1.17);lt("#702f1c",N,11.2,j,21.85,.69,21.85),lt("#bbb192",N,11.58,j,22.33,.26,22.33),lt("#4a525e",N,11.69,j,22,5.84,22,0,d);for(let q of[-1,1])lt("#355550",N+q*6.9,10.53,j,1.17,1.26,16),lt("#805942",N+q*6.9,1.81,j,1.71,.48,12.7);lt("#4c5764",N,17.58,j,13.9,.54,.82),S("#cab590",N,.11,j+9,N,-114,.17,4.7,5)}let Jt=W(555);for(let N=0;N<150;N++)lt(N%2?"#93664a":"#a27357",555,.261,Jt+14-N*.862,11.4,.295,.83);for(let N of[-1,1]){let j=555+5.47*N;S(g,j,2.21,Jt+14,j,Jt-115,.17,.19,5);for(let q=0;q<28;q++)lt("#764638",j,1.23,Jt+14-q*4.77,.25,2.14,.31)}lt("#3c6151",758,2.62,-145,9.34,3.09,.81),lt("#696056",758,.68,-145,10.1,1.3,1.33),r("\u8FD0\u6CB3\u516C\u56ED",758,2.67,-144.55,7.7,2.19,0,"#e9d8af"),U[5].add(U[0].children.at(-1))}function bn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),A=new Set(Object.keys(i[0].morphAttributes)),a={},r={},o=i[0].morphTargetsRelative,s=new fe,l=0;for(let c=0;c<i.length;++c){let u=i[c],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!A.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;s.addGroup(l,p,c),l+=p}}if(e){let c=0,u=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let f=0;f<p.count;++f)u.push(p.getX(f)+c);c+=i[d].attributes.position.count}s.setIndex(u)}for(let c in a){let u=ch(a[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;s.setAttribute(c,u)}for(let c in r){let u=r[c][0].length;if(u===0)break;s.morphAttributes=s.morphAttributes||{},s.morphAttributes[c]=[];for(let d=0;d<u;++d){let p=[];for(let x=0;x<r[c].length;++x)p.push(r[c][x][d]);let f=ch(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;s.morphAttributes[c].push(f)}}return s}function ch(i){let t,e,n,A=-1,a=0;for(let l=0;l<i.length;++l){let c=i[l];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(A===-1&&(A=c.gpuType),A!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=c.count*e}let r=new t(a),o=new Ye(r,e,n),s=0;for(let l=0;l<i.length;++l){let c=i[l];if(c.isInterleavedBufferAttribute){let u=s/e;for(let d=0,p=c.count;d<p;d++)for(let f=0;f<e;f++){let x=c.getComponent(d,f);o.setComponent(d+u,f,x)}}else r.set(c.array,s);s+=c.count*e}return A!==void 0&&(o.gpuType=A),o}var{sin:On,cos:Zr,PI:kS}=Math,KM=w;function qM(i){let t=[];function e(d,p){let f=d.index?d.toNonIndexed():d,x=f.attributes;f.deleteAttribute("uv");let h=new Float32Array(x.position.count*3),m=new Pt(p);for(let M=0;M<h.length;M+=3)m.toArray(h,M);f.setAttribute("color",new Ye(h,3)),t.push(f)}function n(d,p,f,x,h,m,M,U=0,E=0,C=0){e(new Si(1,14,10).scale(h,m,M).rotateX(U).rotateY(E).rotateZ(C).translate(p,f,x),d)}function A(d,p,f,x=16){let h=new Qi(p.map(m=>new KM(...m)));e(new sn(h,x,f,8),d)}let a="#171d25",r="#303746",o="#d33732",s="#f4eee0",l="#0d0f16",c="#1650a8",u="#027979";if(i==="swan"){n(a,0,.33,0,.532,.456,1.03),n(a,0,.46,-.91,.339,.193,.52,.41);for(let d of[-1,1]){n("#1b1e24",d*.33,.56,-.16,.253,.29,.814,.27);for(let p=0;p<10;p++){let f=p*.21;n(p%2?"#292d33":"#111a26",d*(.34+.14*Zr(f)),.61+.121*On(f),.19-p*.102,.096,.129,.343,.48+.62*On(f),-.17*d)}n("#50565d",d*.27,.685,-.71,.103,.13,.37,.51)}A(a,[[0,.37,.62],[0,.84,.81],[0,1.28,.72],[.05,1.78,.78],[.12,1.93,1.05],[.14,1.8,1.27]],.113),n(a,0,.62,.736,.194,.396,.204),n(a,.14,1.81,1.26,.153,.17,.24,.36),n(o,.14,1.653,1.47,.105,.092,.215,.55),n(s,.14,1.59,1.575,.081,.069,.049,.55);for(let d of[-1,1])n("#d78062",.14+d*.139,1.831,1.304,.017,.026,.031)}else if(i==="ostrich"){let d="#cfab8c";for(let p of[-1,1]){let f=p*.41;A("#b59772",[[p*.24,1.88,.18],[p*.34,1.18,-.23+f],[p*.36,.53,-.08+f],[p*.36,.14,.08+f]],.082),n("#b2967c",p*.34,1.18,-.23+f,.112,.151,.129),n(d,p*.36,.089,.21+f,.121,.076,.264),n(a,p*.265,1.78,.09,.242,.593,.273,-.17)}n(a,0,2.285,-.061,.68,.733,1.091,-.17);for(let p of[-1,1])for(let f=0;f<10;f++)n(f<3?s:f%2?a:r,p*(.566-.014*f),2.32+.048*f,-.63+.12*f,.17,.24,.62,.14+f*.041);for(let p=-6;p<=6;p++)n(p%3?s:r,p*.055,2.35,-1.03,.14,.198,.483,.61,-p*.064);A(d,[[0,2.32,.666],[0,2.99,.99],[.03,3.71,.84],[0,4.444,1.04]],.135),n("#b8a08a",0,4.476,1.08,.222,.228,.3),n("#eeaa77",0,4.394,1.386,.143,.079,.192,.085);for(let p of[-1,1])n(l,p*.201,4.518,1.164,.054,.078,.071),n(s,p*.243,4.541,1.18,.014,.018,.022)}else{for(let d=0;d<3;d++){let p=19-4*d,f=2.17-d*.42;for(let x=-p;x<=p;x++){let h=x/p*1.457+(d%2?.032:0),m=(M,U,E,C,b,R)=>n(M,U*On(h),.62+U*Zr(h),E+.15*d,C,b,R,0,0,-h);m(x%2?"#27755c":"#427e47",.52*f,-.38,.149,f*.56,.043),m("#97aa4c",.49*f,-.338,.016,f*.46,.015),m("#d3a248",f*.943,-.33,.121,.163,.029),m("#00a8a0",f*.94,-.304,.09,.121,.025),m("#152462",f*.927,-.278,.063,.074,.022)}}for(let d of[-1,1])A("#957446",[[d*.081,.55,0],[d*.122,.1,.071],[d*.13,.041,.24]],.038),n(u,d*.21,.689,.008,.119,.207,.387);n(c,0,.656,.072,.28,.31,.426),A(c,[[0,.642,.23],[0,1.081,.38],[.029,1.412,.27]],.124),n(c,.022,1.432,.311,.149,.163,.2),n("#dfb462",.02,1.39,.535,.085,.055,.115);for(let d of[-1,1])n(s,.02+d*.133,1.452,.355,.019,.069,.109),n(l,.02+d*.153,1.464,.371,.023,.032,.039);for(let d=-2;d<=2;d++)A(u,[[0,1.56,.3],[d*.055,1.766,.24]],.009,4),n(c,d*.055,1.779,.24,.036,.044,.031)}return bn(t)}function uh(i){let t={},e=new ia({vertexColors:!0,roughness:.75,metalness:.06}),n=new Ci({color:"#dfefec",transparent:!0,opacity:.56,depthWrite:!1,side:qe}),A=new bs(.961,1,44,1,.28,5.73).rotateX(-Math.PI/2),a=[];function r(o,s,l,c,u,d){let p=new ee(t[o]??=qM(o),e);p.name={peacock:"\u5B54\u96C0",ostrich:"\u9E35\u9E1F",swan:"\u9ED1\u5929\u9E45"}[o],p.castShadow=!0,p.receiveShadow=!0,p.scale.setScalar(c),i.add(p);let f=[];if(o==="swan")for(let x=0;x<2;x++){let h=new ee(A,n);i.add(h),f.push(h)}a.push({b:p,type:o,x:s,z:l,angle:u,phase:d,rings:f})}for(let[o,s,l,c]of[[114.2,661,.55,0],[126,659,-.43,2.1],[145,651,.75,1.72]])r("ostrich",o,s,1.11,l,c);for(let[o,s,l,c]of[[119,665,0,0],[123.6,663,-.31,.95],[110,654,.41,2],[684,1144,-1.2,1.3]])r("peacock",o,s,1.15,l,c);for(let[o,s,l,c]of[[675,1378,-2.84,0],[675.86,1373.5,-.34,1.03],[691,1381,-2.5,2.9],[678,1075,1.6,1.8],[680,1078,.59,2.8],[754,1094,-1.71,.6],[470,574,2.1,.7]])r("swan",o,s,1.05,l,c);return(o,s)=>{for(let{b:l,x:c,z:u,type:d,phase:p,angle:f,rings:x}of a){l.visible=(s.x-c)**2+(s.z-u)**2<420*420;for(let h of x)h.visible=l.visible;if(l.visible)if(d==="swan"){let h=f+.32*On(.252*o+p),m=.123*o+p;l.position.set(c+2.37*On(m),.172+.032*Zr(o*2.1+p),u+1.02*On(.189*o+p)),l.rotation.set(.02*Zr(o*1.4),h,.035*On(o+p)),x.forEach((M,U)=>{let E=(o*.37+U*.5+p)%1;M.position.set(l.position.x-.57*On(h),.207,l.position.z-.57*Zr(h)),M.rotation.y=h,M.scale.set(.67+E*1.39,1,1.13+E*1.98)})}else l.position.set(c,d==="peacock"&&c>300?.56:.128,u),l.rotation.y=f+.16*On(o*.57+p),l.rotation.z=.014*On(o*1.3+p)}}}function ph(i,t,e){let n=(M,U,E)=>new w(M,U,E),A=Math.PI,a=[];function r(M){let U=M.index?M.toNonIndexed():M;U.deleteAttribute("uv"),a.push(U)}function o(M,U,E,C,b,R,K=0,T=0){r(new Si(1,14,10).scale(C,b,R).rotateZ(K).rotateY(T).translate(M,U,E))}function s(M,U=.02){r(new sn(new Qi(M.map(E=>n(...E))),M.length*3,U,6,!1))}function l(M,U=0,E=16){let C=[],b=[],R=n(0,0,1);for(let g=0;g<M.length;g++){let[I,S,O,F,tt=F]=M[g],P=n(I,S,O),At=n(...M[Math.min(g+1,M.length-1)]).sub(n(...M[Math.max(0,g-1)])).normalize();Math.abs(At.dot(R))>.988&&(R=n(0,1,0));let L=At.clone().cross(R).normalize();R=L.clone().cross(At).normalize();for(let ct=0;ct<E;ct++){let W=ct*2*A/E,pt=1+U*(.53*Math.sin(5*W+.9*g)+.46*Math.sin(W*8-1.57*g)+.33*Math.sin(2*W+.6*g)),ht=P.clone().addScaledVector(L,Math.cos(W)*F*pt).addScaledVector(R,Math.sin(W)*tt*pt);if(C.push(ht.x,ht.y,ht.z),g){let ft=g*E+ct,Y=g*E+(ct+1)%E;b.push(ft-E,ft,Y,Y,Y-E,ft-E)}}}let K=(M.length-1)*E;for(let g=1;g<E-1;g++)b.push(0,g,g+1,K,K+g+1,K+g);let T=new fe;T.setAttribute("position",new Yt(C,3)),T.setIndex(b),T.computeVertexNormals(),r(T)}function c(M,U,E){return E.map(([C,...b])=>[...n(...M).lerp(n(...U),C).toArray(),...b])}function u([M,U,E],C,b){let R=a.length;o(0,.055,0,.297,.37,.3),l([[0,-.33,.106,.115,.125],[0,-.269,.075,.205,.208],[0,-.14,.036,.268,.26],[0,0,0,.285,.29],[0,.17,0,.278,.263]]);for(let K of[-1,1])o(K*.293,-.04,0,.057,.102,.058),o(K*.128,.037,.25,.128,.036,.065,-K*.14),o(K*.116,-.038,.247,.079,.019,.038,K*.11),o(K*.157,-.096,.223,.104,.051,.054,-K*.15);l([[0,-.123,.3,.066,.038],[0,-.09,.32,.061,.061],[0,.042,.26,.027,.05]]),o(0,-.186,.277,.089,.015,.031),o(0,-.221,.268,.078,.019,.029),o(0,.235,-.036,.31,.237,.314);for(let K=0;K<23;K++){let T=K*2.4,g=.19+.037*Math.sin(3*K);o(g*Math.cos(T),.31+.047*Math.sin(K*14),g*Math.sin(T)-.04,.104,.144,.106,.44)}for(let K=R;K<a.length;K++)a[K].rotateX(-b).rotateY(C).translate(M,U,E)}function d(M,U,E,C){let[b,R,K]=U,[T,g,I]=E;l(c(M,U,[[0,.47,.33],[.09,.51,.334],[.15,.445,.312],[.225,.478,.34],[.34,.448,.31],[.42,.477,.29],[.57,.535,.339],[.7,.588,.377],[.82,.625,.395],[.926,.643,.321],[1,.56,.27],[1.061,.319,.213]]),.073,24),l(c(U,E,[[0,.239],[.39,.186],[.72,.19],[.81,.24]])),s([[b-.37,R+.094,K+.112],[b-.245,R,K+.235],[b,R-.165,K+.331],[b+.25,R,K+.252],[b+.34,R+.051,K+.145]],.034);for(let S=0;S<3;S++){let O=n(...M).lerp(n(...U),.245+S*.16);s([[O.x-.365,O.y-.136,O.z+.186],[O.x-.155,O.y-.019,O.z+.3],[O.x+.245,O.y+.11,O.z+.286]],.021)}u(E,C,.32)}function p(M,U,E,C,b=!1){o(...M,.238,.248,.235),l(c(M,U,[[0,.215],[.198,.225],[.418,.188],[.581,.192],[.8,.146],[1,.13]]),.027),o(...U,.134,.139,.13),l(c(U,E,[[0,.126],[.22,.163],[.44,.138],[.76,.096],[1,.084]]));let R=n(Math.sin(C),Math.cos(C),0),K=n(R.y,-R.x,0),T=n(...E);o(...T.clone().addScaledVector(R,.112).toArray(),.11,.154,.067,-C);for(let g=-2;g<=2;g++){let I=T.clone().addScaledVector(R,g===-2?.105:.189).addScaledVector(K,g*.042),S=I.clone().addScaledVector(R,.22-.021*g*g).addScaledVector(K,g*(b?.038:.056));S.z-=b?.125:.038;let O=I.clone().lerp(S,.62);O.z+=.032,s([I.toArray(),O.toArray(),S.toArray()],g===-2?.031:.023)}}function f(M,U,E,C){l(c(M,U,[[0,.303,.359],[.21,.36,.379],[.48,.351,.315],[.71,.308,.322],[.85,.32,.301],[.895,.332,.313],[.92,.21,.202]]),.082,22),l(c(M,U,[[.68,.216],[.93,.178],[1,.168]])),o(...U,.178,.195,.191),l(c(U,E,[[0,.164],[.16,.17],[.3,.189],[.49,.153],[.78,.117],[.95,.099],[1,.115]]),.025);let b=a.length;o(0,-.012,.121,.159,.133,.327),o(0,-.078,.115,.168,.061,.371),o(0,.081,-.017,.159,.159,.182);for(let R=0;R<3;R++)o(0,.106-.021*R,.144+.05*R,.123,.018,.024);for(let R=b;R<a.length;R++)a[R].rotateX(-.07).rotateY(C).translate(...E)}d([-2.12,2.76,-.28],[-2.69,4.04,-.31],[-2.94,4.61,-.26],.83),f([-2.33,2.8,-.28],[-2.3,1.31,.24],[-3.02,.14,-.12],-.98),f([-1.91,2.77,-.25],[-1.57,1.26,-.04],[-2.11,.15,-.64],-.7),p([-3.23,3.99,-.3],[-3.37,5.16,-.2],[-3.45,6.27,-.25],.065),p([-2.18,4.27,-.23],[-1.86,5.21,.013],[-1.33,6.24,.12],.41),d([2.25,2.955,-.47],[2.12,4.42,-.37],[2.14,5.02,-.32],-.61),f([2.48,2.98,-.52],[2.69,1.54,-.82],[2.79,.15,-1],-.23),f([2,2.99,-.41],[1.88,1.94,.584],[1.97,.94,.16],-.85),p([1.56,4.38,-.34],[.86,5.28,-.43],[1.18,6.29,-.39],.39),p([2.63,4.36,-.38],[3.34,5.23,-.34],[3.01,6.185,-.22],-.59),d([-1.04,4.166,.31],[-.28,5.82,.36],[.075,6.48,.327],.71),f([-1.21,4.16,.23],[-1.63,2.8,-.022],[-.71,1.81,-.889],-.37),f([-.83,4.17,.48],[-.55,2.85,1.06],[.729,2.137,.75],-.73),p([-.78,5.61,.38],[-1.46,4.83,.34],[-1.95,3.91,.49],-2.91),p([.225,5.93,.32],[1.2,6.417,.37],[2.008,7.26,.365],.45,!0);let x=n(1.863,7.61,.324);o(...x.toArray(),.447,.447,.447);for(let M of[-1,0,1])r(new Ki(.447,.009,5,56).rotateY(M*1.01).rotateZ(.47).translate(...x.toArray()));r(new Ki(.447,.009,5,56).rotateX(A/2).rotateZ(.47).translate(...x.toArray()));let h=new ee(bn(a),e);h.position.set(1236.9,5.07,788),h.name="\u4E89\u7403 \xB7 \u4E09\u4EBA\u94DC\u50CF",h.castShadow=!0,h.receiveShadow=!0;let m=new ee(new Be(13.95,4.96,7.56),t);m.position.set(1237,2.59,788),m.receiveShadow=m.castShadow=!0,i.add(m,h)}function dh({groups:i,part:t,box:e,canvas:n,tex:A,materials:a,night:r,images:o,plane:s}){let l=i[0],c="#e7dfd3",u="#baa49a",d="#968a80",p="#394d54",f="arenaBrick",x=(I,S,O,F,tt,P,At,L=e)=>t(I,1224+S,O,744.5+F,tt,P,At,0,0,L);function h(I,S,O,F,tt,P,At=!1){let L=new ce({map:A(I),alphaTest:.24});At&&(L.emissiveMap=L.map,L.emissive.set("#ffd791"),L.emissiveIntensity=.31);let ct=new ee(s,L);ct.position.set(1224+S,O,744.5+F),ct.scale.set(tt,P,1),l.add(ct)}let m=n(768,768);m.fillStyle="#73463d",m.fillRect(0,0,768,768);for(let I=0;I<56;I++)for(let S=-1;S<20;S++){let O=11*Math.sin(I*47+S*80);m.fillStyle="rgb("+(131+O)+","+(78+O)+","+(69+O)+")",m.fillRect((S+I%2*.5)*38.4,I*768/56,37.4,12.7)}a[f]=new ce({map:A(m)}),a[f].map.wrapS=a[f].map.wrapT=nn,a[f].map.repeat.set(2,2);let M=n(256,192);for(let I=0;I<256;I++){let S=178+20*Math.sin(.4*I+.29*Math.cos(I*.16))+10*Math.cos(.21*I);M.fillStyle="rgb("+S+","+(S+16)+","+(S+16)+")",M.fillRect(I,0,1,192)}a.curtain=new ce({map:A(M)});let U=n(2048,256);U.fillStyle="#a72430",U.fillRect(0,0,2048,256),U.fillStyle="#ffe09b",U.textAlign="center",U.textBaseline="middle",U.font="bold 136px Georgia,serif",U.fillText("SHANGQIU UNIVERSITY",926,134,1756),U.save(),U.translate(1910,128),U.rotate(Math.PI/2),U.lineWidth=6,U.strokeStyle="#fff1c5",U.beginPath(),U.moveTo(-77,-86),U.lineTo(77,-86),U.quadraticCurveTo(74,51,0,86),U.quadraticCurveTo(-74,51,-77,-86),U.stroke(),U.fillStyle="#fff1c5",U.font="bold 28px Georgia",U.fillText("\u2605 \u2605 \u2605",0,-51),U.fillText("2002",0,32),U.fillRect(-48,-24,44,23),U.fillRect(4,-24,44,23),U.restore(),a.streamer=new ce({map:A(U)});let E=new He(1,1).rotateZ(Math.PI/2);a.gymGlass=new qi({color:"#809fa8",shininess:68,specular:"#92aebf"}),a.gymGlass.onBeforeCompile=I=>{I.uniforms.skyDay={value:o.sky},I.uniforms.dark=r,I.fragmentShader=`uniform sampler2D skyDay;uniform float dark;
`+I.fragmentShader.replace("#include <emissivemap_fragment>",`
   vec3 eyeDirection=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
   vec3 reflected=reflect(-eyeDirection,inverseTransformDirection(normal,viewMatrix));
   vec2 uvS=vec2(.5+atan(reflected.z,reflected.x)*.159155,.5+asin(clamp(reflected.y,-1.,1.))*.31831);
   vec3 light=texture2D(skyDay,uvS).rgb;
   float rim=1.-max(0.,dot(normal,normalize(vViewPosition)));
   diffuseColor.rgb*=.36;
   vec2 facade=(cameraPosition-eyeDirection*length(vViewPosition)).xy-vec2(1224.,0.);
   bool entrance=abs(facade.x)<9.;
   vec2 cell=entrance ? (facade-vec2(0.,1.04))/vec2(2.05,2.87) : (facade-vec2(sign(facade.x)*16.18,1.14))/vec2(2.01,2.648);
   float pane=.5+.5*sin(dot(floor(cell),vec2(32.871,13.918)));
   float glow=.35+.57*pow(fract(cell.y),2.)+.11*pane;
   float bay=.61+.38*cos(floor(abs(facade.x)/8.1)*3.52);
   float insideLight=(entrance?.82:bay)*glow*(.61+.33*cos(.42*facade.y-1.76));
   totalEmissiveRadiance+=(1.-dark)*mix(vec3(.012,.032,.036),light*vec3(.45,.58,.61),.15+pane*.063+rim*rim*.76);
   totalEmissiveRadiance+=dark*vec3(1.18,.678,.273)*insideLight;`)},x("brick",0,13,-47.96,110,26,94.08),x(c,0,26.06,-47.48,110.8,.63,95);for(let I of[-1,1]){for(let S=0;S<10;S++){let O=I*(16.18+4.02*S);x("gymGlass",O,8.33,-.406,3.974,15.76,.12),x(p,O,8.33,-.318,.082,15.76,.16),x(p,O+2.01*I,8.33,-.318,.12,15.76,.16),x("curtain",O,20,-.19,3.62,2.51,.32),x(p,O+1.89*I,20,-.11,.15,2.76,.44);for(let F=0;F<2;F++)x(p,O+I*(F-.5)*1.218,20,.003,.062,2.6,.14)}for(let S=0;S<6;S++)x(p,34.6*I,1.14+S*2.648,-.253,40.5,.089,.161);for(let S=0;S<5;S++){let O=I*(17.66+S*8.1);x(c,O,8.2,-.08,2.32,16.4,1.16),x(u,O,1.64,.3,2.48,3.15,1.5);for(let F of[.33,2.85,3.26])x(c,O,F,.34,2.68,.235,1.56);x("streamer",O,9.79,1.159,2.34,12.79,1,E),x(c,O,16.87,.06,.87,1.54,1.41),x(p,O,23.44,-.14,1.19,4.5,2.87),x("#77878c",O,24.14,1.54,.83,3.13,3.56)}x(f,I*34.6,17.46,-.71,41,2.99,.58);for(let S of[16.17,17.55,18.59,21.36])x(c,I*34.6,S,.07,41.5,.5,1.42);x("#405058",I*34.6,23.64,-.68,40.5,4.14,.64),x("#cbd2d3",I*34.6,25.97,1.56,41.5,.81,5.94);for(let S=0;S<10;S++){let O=-6.03-S*9.3;x(c,I*55.04,12.49,O+4.36,1.35,24.72,1);for(let F=0;F<3;F++)x("window2",I*55.08,5.83+F*6.21,O,.54,5.42,7.94)}for(let S=0;S<6;S++)for(let O=0;O<4;O++)x("window2",I*(4.5+9*S),3.35+O*6.35,-95.17,7.1,4.8,.57);for(let S=0;S<4;S++)x(c,55.19*I,1.51+S*6.28,-47.5,1.46,.49,95.8)}function C(I,S,O,F,tt,P,At=!1){let L=new si;L.moveTo(-I,0),At?(L.lineTo(-I,23.4),L.lineTo(I,23.4)):(L.lineTo(-I,O),L.absarc(0,O,I,Math.PI,0,!0)),L.lineTo(I,0),L.lineTo(S,0),L.lineTo(S,O),L.absarc(0,O,S,0,Math.PI,!1),L.lineTo(-S,0),L.closePath();let ct=new on(L,{depth:tt,bevelEnabled:!1,curveSegments:44});if(P===f){let W=ct.attributes.uv;for(let pt=0;pt<W.count;pt++)W.setXY(pt,W.getX(pt)*.046,W.getY(pt)*.046)}x(P,0,0,F,1,1,1,ct)}C(12.32,8.71,13.24,.1,2.78,f,!0),C(8.99,7.71,13.24,-.23,3.54,"#d7c8b6"),C(9.065,8.89,13.24,3.24,.33,c),C(8.72,8.62,13.24,3.25,.27,d),C(7.86,7.67,13.24,3.28,.21,"#d2c5b7"),x("gymGlass",0,10.84,-.44,17.34,21.37,.24);for(let I=-4;I<=4;I++)x(p,I*1.928,10.58,-.204,.128,21.05,.185);for(let I=0;I<=7;I++)x(p,0,1.04+I*2.87,-.166,16.47,.106,.16);for(let I of[-1,1]){let S=I*12.79;x(u,S,11.91,1.58,4.94,23.77,4.36),x("#d7c8bd",S,17.95,3.63,4.02,10.74,1.18),x("#99857b",S+I*.48,18.05,4.269,.19,10.37,.13);for(let[O,F,tt]of[[.46,.72,5.43],[6.9,.32,5.31],[7.49,.43,5.42],[8.36,.49,5.97],[12.73,.16,5]])x(c,S,O,1.66,5.24,F,tt);for(let O=0;O<3;O++)x(p,I*(1.96+O*1.84),3.01,.06,.136,5.5,.16);x("#deb747",I*3.72,2.82,.15,7.28,.094,.09)}for(let I=0;I<5;I++)x("#d8cec1",0,.19+I*.12,4.87-.52*I,17,.16,.83);for(let[I,S,O,F,tt]of[[23.24,32,6.12,1.2,c],[24,32.5,6.28,.21,d],[24.28,32.94,6.67,.32,c],[26.3,29.68,4.84,3.91,u],[28.19,30.17,5.28,.32,c]])x(tt,0,I,1.23,S,F,O);x("#d5c7b7",0,21.48,3.75,1.85,1.92,1),x("#e5d8c6",0,22.26,3.8,2.14,.46,1.1);let b=n(1536,256);b.fillStyle="#fcdb8a",b.font="bold 231px STXingkai,KaiTi",b.textAlign="center",b.textBaseline="middle",b.shadowColor="#755938",b.shadowBlur=7,b.shadowOffsetY=5,[..."\u4F53\u80B2\u9986"].forEach((I,S)=>b.fillText(I,292+S*476,130)),h(b,0,26.19,3.701,19.1,3.47,!0);let R=n(1024,224),K=R.createLinearGradient(0,0,0,224);K.addColorStop(0,"#efddc4"),K.addColorStop(.76,"#f8e9d2"),K.addColorStop(1,"#a01e20"),R.fillStyle=K,R.fillRect(0,0,1024,224),R.textAlign="center",R.fillStyle="#a32625",R.font="bold 81px STKaiti,KaiTi",R.fillText("\u52A0 \u5FEB \u5EFA \u8BBE \u4F53 \u80B2 \u5F3A \u56FD",512,109),R.font="bold 32px Microsoft YaHei",R.fillText("\u5168 \u6C11 \u5065 \u8EAB     \u4F53 \u80B2 \u5F3A \u56FD",512,163),h(R,0,7.6,.107,15.12,3.24);let T=new ia({map:o.slab,roughness:.96,color:"#e2e1db"});T.onBeforeCompile=I=>{I.fragmentShader=I.fragmentShader.replace("#include <map_fragment>",`
  vec3 clay=texture2D(map,vMapUv*vec2(1.7,.76)).rgb;
  float crease=texture2D(map,vec2(vMapUv.x*2.1,vMapUv.y*.124)).g;
  float trail=texture2D(map,vec2(vMapUv.x*4.+.018*clay.r,vMapUv.y*.073)).r;
  float stain=(1.-smoothstep(.124,.24,trail+.21*crease))*smoothstep(.05,.99,vMapUv.y);
  float fine=texture2D(map,vMapUv*vec2(22.,4.)).g;
  float damp=1.-smoothstep(.012,.11,vMapUv.y+.044*clay.g);
  diffuseColor.rgb*=mix(vec3(.56,.54,.529),clay*1.39,.54)*(.98+.15*smoothstep(.0,.33,vMapUv.y)+.53*(fine-.3)-.49*stain-.36*damp);
  `)};let g=new ia({color:"#625547",roughness:.59,metalness:.26});g.onBeforeCompile=I=>{I.uniforms.weathered={value:o.slab},I.uniforms.dark=r,I.vertexShader=`varying vec3 localPos;
`+I.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localPos=position;`),I.fragmentShader=`uniform sampler2D weathered;uniform float dark;varying vec3 localPos;
`+I.fragmentShader.replace("#include <color_fragment>",`
   vec2 plane=localPos.xy+.3*localPos.zz;
   float patina=texture2D(weathered,plane*.51).g;
   diffuseColor.rgb=mix(vec3(.072,.052,.036),vec3(.042,.104,.086),smoothstep(.12,.32,patina))*(.7+1.7*patina);`).replace("#include <emissivemap_fragment>",`
   vec3 nWorld=inverseTransformDirection(normal,viewMatrix);
   float upLight=max(0.,dot(nWorld,normalize(vec3(-.48,-.78,.94))));
   float crest=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
   totalEmissiveRadiance+=dark*vec3(.19,.103,.043)*(.035+.87*upLight*upLight+crest*.4)*(.8+patina);
  `)},ph(l,T,g)}function fh({part:i,box:t,plane:e,hip:n,groups:A,canvas:a,tex:r,materials:o,obstacles:s}){let l="#883c31",c="#582f2b",u="#365a4c",d="#4f705c",p="#784039",f=(R,K,T,g,I,S,O,F=t)=>i(R,355+K,T,861+g,I,S,O,0,0,F);function x(R,K,T,g,I,S,O){let F=[],tt=[],P=[],At=Math.round(T*1.89)*6,L=20;for(let ft of[-1,1])for(let Y=0;Y<=L;Y++)for(let ot=0;ot<=At;ot++){let mt=ot/At*2-1,st=Y/L,$=mt<0?S:O,lt=Math.abs(mt)**6*$,St=F.length/3,Jt=.087*(.5+.5*Math.cos(2*Math.PI*ot/6));if(F.push(mt*(T*.5-(1-st)*$*1.98),g*Math.pow(1-st,1.68)+lt*(1.92*st*st+.47*(1-st))+Jt,ft*st*I*.5),P.push(ot/At,Y/L),Y&&ot){let N=St-At-2,j=N+1,q=St-1;ft===1?tt.push(N,q,j,j,q,St):tt.push(N,j,q,j,St,q)}}let ct=new fe;ct.setAttribute("position",new Yt(F,3)),ct.setAttribute("uv",new Yt(P,2)),ct.setIndex(tt),ct.computeVertexNormals(),f("glaze",R,K,0,1,1,1,ct);let W=[];for(let ft of[-1,1]){let Y=[];for(let mt=0;mt<=At/6;mt++){let st=mt*12/At-1,$=(st<0?S:O)*Math.abs(st)**6;Y.push(new w(st*T*.5,$*1.92-.068,ft*I/2)),f(d,R+st*T/2,K+$*1.92-.065,ft*I/2,.145,.137,.165,h)}if(W.push(new sn(new Qi(Y),56,.12,6)),!!(ft<0?S:O))for(let mt of[-1,1]){let st=[];for(let $=0;$<=12;$++){let lt=$/12;st.push(new w(ft*(T/2-1.98*(1-lt)),g*(1-lt)**1.68+1.92*lt*lt+.47*(1-lt)+.116,mt*lt*I*.5))}W.push(new sn(new Qi(st),28,.15,8)),f(u,R+ft*(T/2-.05),K+2.22,mt*I*.5,.21,.6,.22),f(u,R+ft*(T/2+.019),K+2.52,mt*I*.5,.32,.16,.36)}}f(u,R,K,0,1,1,1,bn(W));let pt=T-1.98*(S+O),ht=(S-O)*.99;f(u,R+ht,K+g+.1,0,pt,.4,.43),f(d,R+ht,K+g+.35,0,pt+.17,.18,.44),f(c,R,K-.18,0,T-2.01*(S+O),.29,I-.67),f(u,R,K-.309,0,T-2.35*(S+O),.16,I-.88);for(let ft=0;ft<T*1.98;ft++){let Y=(ft+.5)/Math.ceil(T*1.98)*2-1,ot=(Y<0?S:O)*Math.abs(Y)**6;ot<.26&&f(ft%2?u:p,R+Y*T*.5,K-.19+ot*1.92,0,.19,.18,I-.25)}}let h=new Si(1,10,7);o.glaze=new qi({color:"#426653",side:qe,shininess:29,specular:"#718477"});function m(R,K){let T=a(1536,168);T.fillStyle=K?"#1f4390":"#0d5358",T.fillRect(0,0,1536,168);for(let g=0;g<4;g++)T.strokeStyle=["#cb854a","#f1d07a","#327365","#e7c779"][g],T.lineWidth=3,T.strokeRect(3+6*g,3+6*g,1530-12*g,162-12*g);T.save(),T.translate(768,84);for(let g of[-1,1]){T.save(),T.scale(g,1);for(let I=0;I<6;I++)T.beginPath(),T.moveTo(360+I*25,-58),T.lineTo(321+I*25,0),T.lineTo(360+I*25,58),T.strokeStyle=["#dfce94","#56a79b","#e4e5be"][I%3],T.lineWidth=12,T.stroke();for(let I=0;I<4;I++){T.strokeStyle=I%2?"#efbf5c":"#dfdaba",T.lineWidth=6,T.beginPath();for(let S=0;S<=66;S++){let O=S*.16,F=2+S*.74;T.lineTo(492+I*64+F*Math.sin(O),F*Math.cos(O))}T.stroke()}T.restore()}T.beginPath(),T.moveTo(-333,-53),T.lineTo(333,-53),T.lineTo(303,53),T.lineTo(-303,53),T.closePath(),T.fillStyle=K?"#d0bb85":"#994931",T.fill(),T.strokeStyle="#f6cb5e",T.stroke(),T.clip();for(let g=0;g<3;g++){T.strokeStyle=K?["#577476","#456058","#304441"][g]:["#ffd569","#fce5ae","#f89939"][g],T.lineWidth=6,T.beginPath();for(let I=-350;I<=350;I++){let S=Math.sin(I*.023+g)*20+Math.cos(I*.057)*10+Math.sin(I*.087)*5+g*19-12;T.lineTo(I,S),K&&I%3===0&&(T.lineTo(I,70),T.moveTo(I,S))}T.stroke()}T.restore(),o[R]=new ce({map:r(T),side:qe})}m("westFrieze",!0),m("westScroll",!1);let M=a(1536,212);M.fillStyle="#193579",M.fillRect(0,0,1536,212),M.fillStyle="#e7eef5",M.fillRect(0,9,1536,4),M.fillRect(0,199,1536,4),M.fillStyle="#fdf8e9",M.font="bold 142px Microsoft YaHei",M.textAlign="center",M.fillText("\u5546\u4E18\u5B66\u9662\u8B66\u52A1\u5BA4",768,156),o.police=new ce({map:r(M)});let U=a(512,512);U.fillStyle="#d9d9cc",U.fillRect(0,0,512,512);for(let R=0;R<512;R+=16)U.fillStyle="#a4a399",U.fillRect(R,0,1,512),U.fillRect(0,R,512,1);o.westTile=new ce({map:r(U)}),f("stone",0,.104,0,59,.12,20);let E=new Ki(.42,.096,8,18).rotateY(Math.PI/2),C=new Pe(.32,.32,.17,16).rotateZ(Math.PI/2);function b(R,K,T,g){let I=(S,O,F,tt,P,At,L,ct=t)=>i(S,355+R+O*Math.cos(T)-tt*Math.sin(T),F,861+K+tt*Math.cos(T)+O*Math.sin(T),P,At,L,T,0,ct);for(let S of[-1,1])I("#222729",0,.688,1.03*S,1,1,1,E),I("#999fa3",0,.69,1.03*S,1,1,1,C),I("#383c3d",S*.168,1,1.03,.083,.77,.12),I("#323c41",S*.48,2.37,1.024,.04,.69,.05),I("#222426",S*.49,2.7,1.024,.191,.103,.086,h);I(g,0,.84,0,.83,.23,2.02),I(g,0,1.17,-.69,.51,.47,.73,h),I("#272729",0,1.57,-.68,.48,.177,.824,h),I(g,0,1.49,1,.55,.73,.264,h),I("#242829",0,2.14,1,1.52,.092,.135),I("#e5e5ce",0,1.88,1.22,.253,.172,.087,h),s.push({x:355+R,z:861+K,w:.67,d:1.55,a:T})}for(let R of[-1,1]){b(R*8.39,3.26,.215*R,R===1?"#eae9e3":"#454d54"),b(R*10.31,3.53,-.26*R,R===1?"#5f7375":"#ebe5db");let K="#89877e",T=R*11.87;f("stone",T,.94,.11,1.76,1.78,1.83),f("#a49e92",T,1.88,.11,1.98,.31,1.96),f(K,T,2.74,.1,.72,1.04,.86,h),f(K,T,3.72,.26,.73,.69,.75,h),f("#a49d90",T,3.51,.9,.4,.216,.22,h);for(let S=0;S<13;S++){let O=.49*S;f(K,T+.64*Math.cos(O),3.69+.65*Math.sin(O),.53,.221,.215,.218,h)}for(let S of[-1,1])f("#57554d",T+.235*S,3.85,.96,.065,.069,.044,h),f("#999387",T+S*.294,2.43,.72,.185,.52,.23,h);s.push({x:355+T,z:861,w:1,d:1,a:0}),f(l,6.07*R,7.4,0,1.56,14.8,2),f(c,6.07*R,3.19,0,1.63,.25,2.08),f("#79726a",6.07*R,.42,0,1.82,.56,2.26),f("#b91e1d",6.07*R,3.31,1.036,.91,1.62,.04),f("#ffd76c",6.07*R,3.53,1.077,.36,.34,.07,h);for(let S=0;S<3;S++)f("#ffe19d",6.07*R,3.06-.133*S,1.07,.74,.054,.04);for(let S=0;S<4;S++)f(S%2?c:u,R*5.39,9.22+S*.2,0,.55+S*.39,.22,1.57+S*.16);let g=R*10.6;f("#a9977e",R*13.2,4.9,0,1.31,9.8,2.33);for(let S of[6.82,9.37])f(c,g,S,0,7.78,.97,1.36),f(S>8?"westFrieze":"westScroll",g,S,.692,7.66,.93,1,e),f("westScroll",g,S,-.692,7.66,.87,1,e);for(let S=0;S<3;S++)f(S%2?"#376f73":"#bc9265",R*13,7.8+S*.47,0,1.57+S*.47,.5,2.6+S*.17);x(10.81*R,10.14,10.19,3.36,6.42,R<0?1:0,R>0?1:0);let I=R*21.87;f("westTile",I,3.58,0,16.3,7.14,9.8),f("#823e36",I,7.27,0,16.67,.34,10.29),f("#8b483b",I,7.41,0,16.87,1.1,10.25,n),f("#4d8d8f",I,6.97,4.98,16.64,.11,.3);for(let S=0;S<4;S++){let O=R*(15.92+S*3.93);if(f(p,O,2.56,4.97,2.6,4.73,.18),S===0){f("#6e3b32",O,2.46,5.19,2.32,4.38,.25),f("#c7b688",O+.7,2.42,5.36,.125,.56,.12),f("#71493d",O,2.06,5.345,1.82,3.21,.086),f("window2",O,4.28,5.35,2.02,.73,.097);for(let F=-4;F<=4;F++)f(p,O+.222*F,4.28,5.43,.043,.744,.063);continue}(S===1||S===3)&&(f(p,O,5.67,5.51,3.03,.36,1.21),f("#427887",O,5.43,6.05,3.12,.17,.14)),f("window2",O,3.46,5.12,2.57,2.82,.18),f("westTile",O,1.07,5.06,2.71,1.79,.21),f(p,O,2.01,5.16,2.81,.26,.28);for(let F=-3;F<=3;F++)f("#8e9c98",O+F*.349,3.59,5.28,.042,2.81,.075)}R<0&&f("police",I,7.23,5.23,16.43,2.04,1,e)}f(l,0,11.52,0,11.4,4.95,1.9);for(let R of[-1,1])f("westFrieze",0,13.64,1.04*R,11.43,1.09,1,e),f("westScroll",0,9.64,1.074*R,11.33,1.04,1,e),f("#315782",0,11.65,1.02*R,10.77,2.91,.21),f("#bf784a",0,11.65,1.142*R,10.06,2.39,.18),f("#6a362e",0,11.65,1.249*R,9.72,2.14,.16);x(0,14.58,19.46,3.32,7,1,1);for(let R of[-1,1]){let K=Array.from({length:31},(T,g)=>new w((.44+g*.092)*R,.18+.185*Math.cos(.55*g),0));f("#624639",0,18.47,0,1,1,1,new sn(new Qi(K),40,.129,7)),f("#664739",R*.73,18.93,0,.37,.245,.24,h)}f("#745745",0,18.76,0,.28,1.33,.35)}var GM=new Pe(.5,.5,1,12).rotateZ(Math.PI/2),Ls=new Pe(1,1,1,48),Pu=new Map;function jM(i){if(Pu.has(i))return Pu.get(i);let t=[],e=[],n=[],A=i*4;for(let r of[-1,1])for(let o=0;o<=12;o++)for(let s=0;s<=A;s++){let l=2*s/A-1,c=o/12,u=Math.abs(l)**8,d=(1-c)**1.47+u*(.08+.18*c*c)+(.014+.014*Math.cos(Math.PI*s/2)),p=t.length/3;t.push(l*(.468+.032*c),d,r*c*.5),n.push(.5-.5*Math.cos(Math.PI*s/2)),o&&s&&(r===1?e.push(p,p-A-2,p-1,p,p-A-1,p-A-2):e.push(p,p-1,p-A-2,p,p-A-2,p-A-1))}let a=new fe;return a.setAttribute("position",new Yt(t,3)),a.setAttribute("driftMask",new Yt(n,1)),a.setIndex(e),a.computeVertexNormals(),Pu.set(i,a),a}var VM=(()=>{let i=new si;return i.moveTo(-.5,0),i.quadraticCurveTo(-.18,.34,0,.98),i.quadraticCurveTo(.18,.34,.5,0),i.closePath(),new on(i,{depth:1,bevelEnabled:!1}).translate(0,0,-.5).rotateY(Math.PI/2)})();function hh({x:i,z:t,blocks:e,p:n,piece:A,plate:a,round:r,box:o,leaf:s}){let l="#802e24",c="#ad3e2b",u="#343946",d="#e3b963",p="#174848",f="#285278";e.pop(),n.h=13;function x(U,E,C,b,R){e.push({x:i+U,z:t+E,w:C,d:b,h:R,a:0,p:n})}function h(U,E,C=0){return(b,R,K,T,g,I,S,O=o,F=0)=>A(b,U+R*Math.cos(C)-T*Math.sin(C),K,E+R*Math.sin(C)+T*Math.cos(C),g,I,S,O,C+F)}function m(U,E,C,b,R,K,T){let g=h(U,E,C);g(u,0,K,0,b,T,R,jM(b>25?96:b>13?41:23)),g("#41464a",0,K+T+.13,0,b*.95,.42,.51,GM),g("#493832",0,K-.18,0,b*.94,.33,R*.95);for(let I of[-1,1]){g("#515353",I*b*.46,K+T+.42,0,.42,.93,.58),g(u,I*b*.468,K+T+.96,0,.63,.34,.48),g("#39393a",0,K-.1,I*R*.47,b*.93,.2,.24);for(let S=-5;S<=5;S++){let O=b*.071*S;g("#482c24",O,K-.28,I*R*.469,.25,.22,.33),g(d,O,K-.28,I*R*.48,.119,.095,.17)}}}function M(U,E,C,b,R,K){let T=h(U,E,C),g=7.34;x(U,E,C?R:b,C?b:R,12),T("stone",0,.53,0,b+.78,.83,R+3.4),T("greyBrick",0,4.09,0,b,6.29,R),T("greyBrick",0,g-.12,0,b-.3,4.17,R+.12,VM),m(U,E,C,b+2.3,R+5.7,g,4.38);for(let I of K){let S=U===0,O=R*.5,F=b>32?7:5,tt=(b-1.46)/F;for(let At=0;At<F;At++){let L=(At-(F-1)/2)*tt,ct=!S&&At===(F-1)/2;T(l,L,4,O*I,tt,6.22,.25),T(ct?"#56231d":"#324453",L,4.19,(O+.15)*I,tt-.59,4.88,.13);for(let W=-2;W<=2;W++)T(l,L+W*tt*.158,4.07,I*(O+.29),.113,5.25,.16);for(let W of[1.77,2.13,4.91,5.44,5.92,6.51])T(l,L,W,I*(O+.29),tt-.35,.119,.14);if(ct)for(let W of[-1,1])T(d,L+W*.36,3.43,I*(O+.4),.104,.73,.14);S&&T("greyBrick",L,1.56,I*(O+.2),tt,1.28,.41)}let P=O+1.28;for(let At=0;At<=F;At++){let L=(At-F*.5)*tt;T(c,L,3.79,I*P,.242,5.93,.242,r),T("#b1a395",L,1.08,I*P,.39,.44,.39,r),T(p,L,6.43,I*P,.89,.47,.81),T(f,L,6.72,I*P,1.32,.28,1.18)}T(f,0,6.78,I*P,b,.54,.5);for(let At of[6.52,7.03])T(d,0,At,I*(P+.25),b,.054,.09);if(!S)for(let At=0;At<3;At++)T("#a49c8f",0,.8-At*.22,I*(O+1.94+.46*At),7.29,.22,.55)}}M(0,1.7,Math.PI/2,36.4,10.4,[-1,1]);for(let U of[-1,1]){let E=30*U;M(58*U,1.7,Math.PI/2,36.4,10.4,[U]),M(E,-16.65,0,48,10.9,[1]),A("stone",E,.198,2,47,.132,34.8);let C=3.6;for(let R of[-1,1])for(let K of[-1,1]){let T=E+10.68*R,g=C+K*6.81;A("#958c79",T,.306,g,17.75,.12,10.3),A("#729245",T,.399,g,17.23,.1,9.85)}A("#8f877b",E,.28,C,4.65,.064,4.65,Ls),A("#b6ab98",E,.311,C,4.42,.051,4.42,Ls),A("#655e57",E,.318,C,1.07,.068,1.07,Ls),A("#afa592",E,.364,C,.91,.053,.91,Ls);for(let R of[-1,1]){let T=E+R*14.56;x(T,19.1,20.91,1.36,6.48),A("greyBrick",T,3.23,19.1,20.91,6.26,1.36),A("#605e59",T,.73,19.1,20.91,1.04,1.48),m(T,19.1,0,20.91+.12,3,6.36,1.02)}let b=h(E,19.1);for(let R of[-1,1]){let K=R*4.39;b(l,K,4,0,.96,7.86,3.36),b("#6f2a20",K-R*.27,3.49,-1.83,.36,6.22,3.66);for(let T of[1.04,5.84,6.5])b(d,K,T,1.72,.75,.089,.11);for(let T of[2.07,3.39,4.71])b(d,K,T,1.78,.096,.104,.06,s);b("#88847c",K,1.2,2.36,.57,1.54,.55,r),b("#aaa397",K,1.97,2.36,.54,.5,.53,s);for(let T=0;T<4;T++)b([l,p,f,l][T],K,6.66+T*.58,0,1.04+T*.64,.54,4.28+T*.42)}for(let R=0;R<5;R++)b([l,p,f,p,l][R],0,6.94+R*.51,.06,10.65+R*.59,.56,3.72+R*.49);for(let R of[-1,1])for(let K=-8;K<=8;K++)b(K%2?p:f,K*.701,9.39,R*2.04,.45,.59,2.25),b(d,K*.701,9.34,R*3.17,.22,.21,.093);m(E,19.1,0,16.46,9.16,9.88,3.24),U<0&&(b(d,0,8.18,3.13,8.98,2.48,.29),b("#113b32",0,8.18,3.31,8.64,2.16,.16),a("\u6625\u6765\u5B66\u9662",E,8.18,22.54,10.21,2.08,"#f5c569"));for(let R=0;R<4;R++)b("#a49c91",0,.78-R*.155,1.76+R*.67,8.52,.23,.74);b("stone",0,.485,-.6,8.47,.54,4.4)}}var Xr=[["\u6625\u6765\u5B66\u9662 \xB7 \u5341\u5B57\u5EAD\u9662","garden","00:26.93",36,[918,54,1973.57],[918,0,1973.6],45,"\u5341\u5B57\u77F3\u8DEF\u628A\u5EAD\u9662\u5206\u6210\u56DB\u5757\uFF0C\u8DEF\u53E3\u56F4\u7740\u4E00\u5708\u5706\u77F3\u3002"],["\u6625\u6765\u5B66\u9662 \xB7 \u7EA2\u67F1\u7070\u74E6","court","00:23.37",42,[901,24,1988],[921,4,1966],49,"\u6A90\u4E0B\u662F\u6731\u7EA2\u8272\u5ECA\u67F1\u3002\u4E24\u9662\u4E4B\u95F4\u6CA1\u6709\u95E8\uFF0C\u53EA\u6709\u5DE6\u9662\u5165\u53E3\u6302\u533E\u3002"],["\u9636\u68AF\u6559\u5BA4 \xB7 \u5357\u533A","halls","00:06.30",38,[574,105,2198],[573,5,2053],55,"\u56DB\u7EC4\u76F8\u5BF9\u7684\u5F27\u9876\u6559\u5B66\u697C\uFF0C\u671D\u6797\u836B\u9053\u7684\u4E00\u4FA7\u80FD\u770B\u5230\u5BA4\u5916\u659C\u68AF\u3002"],["\u4E1C\u95E8 \xB7 \u884C\u653F\u697C\u524D","east","00:03.00",18,[1213,68,1200],[1006,6,1200],41,"\u4E2D\u8F74\u8349\u576A\u4E24\u4FA7\u662F\u9053\u8DEF\uFF0C\u8DEF\u8FB9\u4F7F\u7528\u591A\u7403\u706F\u3002"],["H \u5EA7 \xB7 \u6E56\u8FB9\u8FDE\u5ECA","wings","00:13.47",45,[1113,104,1146],[961,18,1045],42,"\u7EA2\u7816\u697C\u6CBF\u6E56\u6392\u5217\uFF0C\u6D45\u8272\u8FDE\u5ECA\u8FDE\u63A5\u76F8\u90BB\u6559\u5B66\u697C\u3002"],["\u56FE\u4E66\u9986 \xB7 \u897F\u7ACB\u9762","library","00:17.47",1,[710,68,1177],[848,16,1177],37,"\u9762\u5411\u6E56\u6C34\u7684\u5165\u53E3\u5F00\u62F1\u95E8\uFF0C\u4E24\u4FA7\u4E3A\u957F\u6761\u73BB\u7483\u5E55\u5899\u3002"],["\u540E\u82B1\u56ED \xB7 \u6E56\u5FC3\u5C9B","lake","00:20.60",46,[1058,83,1973],[1007,3,1816],50,"\u4E00\u5708\u7EA2\u8272\u6B65\u9053\u56F4\u7ED5\u5C9B\u4E0A\u6811\u4E1B\uFF0C\u6B65\u6865\u8DE8\u8FC7\u6C34\u9762\u3002"]];function mh({renderer:i,camera:t,begin:e,finish:n,draw:A,visit:a,photo:r}){let o=b=>document.getElementById(b),s=o("rephoto"),l=o("rpPlace"),c=o("rpCut"),u=o("rpImage"),d=i.domElement,p=o("referencePhoto"),f=!1,x,h=document.createElement("div");h.id="rpStrip",h.setAttribute("role","group"),h.setAttribute("aria-label","\u9009\u62E9\u822A\u62CD\u753B\u9762"),o("rpBottom").append(h),Xr.forEach(([b,R,K],T)=>{l.add(new Option(T+1+" / "+Xr.length+"\u3000"+b,T));let g=document.createElement("button"),I=new Image;I.alt="",I.loading="lazy",I.src=r("snow"+R),g.setAttribute("aria-label",b+" "+K),g.append(I,["\u5341\u5B57\u5EAD\u9662","\u7EA2\u67F1\u7070\u74E6","\u9636\u68AF\u6559\u5BA4","\u4E1C\u95E8","\u6E56\u8FB9\u8FDE\u5ECA","\u56FE\u4E66\u9986","\u540E\u82B1\u56ED"][T]),g.onclick=()=>U(T),h.append(g)});function m(){u.style.setProperty("--position",c.value+"%"),o("rpBefore").hidden=c.value<22,o("rpAfter").hidden=c.value>78}c.oninput=m;function M(){if(!f)return;let b=o("rpSpace").getBoundingClientRect(),R=Math.min(b.width,b.height*16/9),K=R*9/16;Object.assign(u.style,{width:R+"px",height:K+"px"});let T=u.getBoundingClientRect();Object.assign(d.style,{width:R+"px",height:K+"px",left:T.x+"px",top:T.y+"px"})}function U(b){let R=(b+Xr.length)%Xr.length;l.selectedIndex=R,x=Xr[R],Array.from(h.children).forEach((K,T)=>K.setAttribute("aria-pressed",R===T)),p.src=r("snow"+x[1]),o("rpNote").textContent=x[2]+"\u3000"+x[7],c.value=49,m(),M()}function E(b=0){f||(f=!0,e(),document.body.classList.add("aligning"),s.hidden=!1,i.setPixelRatio(1),i.setSize(1280,720,!1),t.aspect=16/9,U(b))}function C(){if(f){f=!1,s.hidden=!0,document.body.classList.remove("aligning");for(let b of["left","top","width","height"])d.style.removeProperty(b);n()}}return o("reveal").onclick=()=>E(),o("rpPrev").onclick=()=>U(l.selectedIndex-1),o("rpNext").onclick=()=>U(l.selectedIndex+1),l.onchange=()=>U(l.selectedIndex),o("rpVisit").onclick=()=>{C(),a(x[3])},o("rpClose").onclick=C,new ResizeObserver(M).observe(o("rpSpace")),addEventListener("resize",M),document.addEventListener("keydown",b=>{f&&(b.key==="Escape"&&C(),b.stopImmediatePropagation())},!0),{open:E,get active(){return f},frame(b){t.position.fromArray(x[4]),t.lookAt(...x[5]),t.fov=x[6],t.updateProjectionMatrix(),A(b,x[5])}}}var ln=[["\u6625\u6765\u5B66\u9662",42,948,1986,49,"#b54335","\u7070\u74E6\u8FDE\u5ECA"],["\u660E\u5FB7\u9910\u5385",37,685,1886,26,"#ac6522","\u7A97\u524D\u98DF\u5149"],["\u5929\u9E45\u6E56",27,661,1375,22,"#196967","\u6E56\u4E0A\u9ED1\u5929\u9E45"],["\u56FE\u4E66\u9986",1,781,1188,43,"#355c96","\u6E56\u7554\u4E66\u9999"],["\u4F53\u80B2\u9986\u5E7F\u573A\u96D5\u5851",19,1233,802,30,"#905681","\u8DC3\u8D77\u77AC\u95F4"],["\u6B27\u6D32\u5C0F\u9547",21,466,503,45,"#227078","\u98CE\u8F66\u5E7F\u573A"]],xh="sqxy:walkbook:1",_e=i=>document.getElementById(i),Yu='"Microsoft YaHei","PingFang SC",sans-serif',NM=["M-31 1Q-16 2 0-13Q16 2 31 1L23 8H-23ZM-27 14H27M-21 14V38M21 14V38M-28 38H28M-10 37V21H10V37M0-13V-19","M-30 31H30M-26 25V-9H26V25M-29-13H29M-14 4A6 6 0 1 1-2 4A6 6 0 1 1-14 4M4 4A6 6 0 1 1 16 4A6 6 0 1 1 4 4M-7 30V18H7V30M-31 14H31","M-28 10Q-17-3 1 10C20 15 4-16 17-16Q24-17 25-11L30-8L21-8C16-8 31 28 4 26Q-15 26-28 10M-13 11Q-3 18 5 15M-32 33Q-26 29-16 33T0 33T16 33T32 33","M0-3Q-12-14-30-11V23Q-10 20 0 30Q10 20 30 23V-11Q12-14 0-3V30M-22 0L-7 4M-22 9L-7 13M22 0L7 4M22 9L7 13","M-21-6A24 24 0 1 0 21 18A24 24 0 1 0-21-6M-12 27L12-15M-21-6L21 18M-24 5Q-8 8-6-17M24 7Q8 5 6 29","M-15 36L-10 10H10L15 36ZM-20 36H20M0 4L-23-14L-17-20L0 4L22-15L28-8L0 4L23 21L18 27L0 4L-21 23L-28 16L0 4"];function Uh(i,t,e,n,A,a){let[r,,,,,o]=ln[t];i.save(),i.translate(e,n),i.scale(A/66,A/66),i.rotate((t%3-1)*.075),i.strokeStyle=i.fillStyle=a?o:"#98a4af";function s(l){i.beginPath(),i.arc(0,0,l,0,Math.PI*2),i.stroke()}a||i.setLineDash([4,4]),i.lineWidth=2.8,s(63),i.setLineDash([]),i.lineWidth=1,s(58),i.lineWidth=3.2,i.lineJoin="round",i.lineCap="round",i.stroke(new Path2D(NM[t])),i.textAlign="center",i.font="bold 15px "+Yu,i.fillText(t===4?"\u4F53\u80B2\u9986":r,0,-26,79),i.font="bold 11px sans-serif",i.fillText("SQ  0"+(t+1),0,50);for(let l of[-1,1])i.fillRect(46*l-2,1,4,4);i.restore()}function Eh({screen:i,spot:t,position:e,navigateTo:n,label:A}){let a={},r=0,o=null,s=-1,l=!1;try{let h=JSON.parse(localStorage.getItem(xh)||"{}");for(let m=0;m<ln.length;m++)h?.[m]?.image?.startsWith("data:image/jpeg;base64,")&&(a[m]=h[m])}catch{l=!0}let c=document.createElement("dialog");c.id="walkBook",c.setAttribute("aria-label","\u6821\u56ED\u96C6\u7AE0\u518C"),c.innerHTML=`<div class="bookTop"><div><strong>\u6821\u56ED\u96C6\u7AE0\u518C</strong><small id="bookTotal"></small></div><button id="bookClose" aria-label="\u5408\u4E0A\u96C6\u7AE0\u518C">\xD7</button></div>
 <div id="bookGrid"></div>
 <section id="nextStamp"><b></b><small></small></section>
 <div class="bookActions"><button id="bookJump">\u76F4\u8FBE\u89C2\u666F\u70B9</button><button id="bookRoute">\u6B65\u884C\u5BFC\u822A</button></div>
 <button id="stampNow">\u76D6\u7AE0\u5E76\u62CD\u7167</button>
 <button id="bookSave">\u4FDD\u5B58\u7EAA\u5FF5\u660E\u4FE1\u7247</button>
 <small id="bookNote"></small>`,document.body.append(c);let u=()=>Object.keys(a).length;function d(){let h=e();return h?ln.findIndex(([,,m,M,U])=>Math.hypot(m-h.x,M-h.z)<=U):-1}function p(){let h=u();_e("stampCount").textContent=h+"/6",_e("bookTotal").textContent=h===6?"\u516D\u666F\u5168\u6536\u96C6":h+" / 6 \u666F",_e("bookSave").hidden=!h,_e("bookNote").textContent=l?"\u4EC5\u5728\u672C\u6B21\u6253\u5F00\u65F6\u4FDD\u7559\uFF0C\u8BF7\u53CA\u65F6\u4FDD\u5B58\u660E\u4FE1\u7247\u3002":"\u5728\u7F51\u9875\u4E2D\u8D70\u5230\u666F\u70B9\u6216\u76F4\u63A5\u524D\u5F80\uFF0C\u8C03\u6574\u89C6\u89D2\u540E\u76D6\u7AE0\u3002\u7167\u7247\u548C\u8FDB\u5EA6\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002";let m=d();for(let[E,C]of[..._e("bookGrid").children].entries()){C.setAttribute("aria-pressed",E===r),C.querySelector("span").textContent=E===m?"\u5DF2\u5230\u573A":a[E]?"\u5DF2\u6536\u96C6":ln[E][6];let b=C.firstChild.getContext("2d");b.clearRect(0,0,180,180),Uh(b,E,90,90,83,!!a[E]||E===r)}let M=_e("nextStamp"),U=a[r];M.firstChild.textContent=ln[r][0],M.lastChild.textContent=U?U.date+" \xB7 "+U.when:m===r?"\u53EF\u4EE5\u76D6\u7AE0\u4E86":"\u5C1A\u672A\u6253\u5361",_e("stampNow").hidden=m!==r,_e("stampNow").textContent=U?"\u91CD\u65B0\u62CD\u6444\u8FD9\u4E00\u666F":"\u76D6\u7AE0\u5E76\u62CD\u7167"}ln.forEach(([h],m)=>{let M=document.createElement("button");M.innerHTML='<canvas width="180" height="180"></canvas><span></span>',M.setAttribute("aria-label",h),M.onclick=()=>{r=m,p()},_e("bookGrid").append(M)});function f(){let h=d();h>=0&&(r=h),p(),c.showModal()}_e("passport").onclick=f,_e("bookClose").onclick=()=>c.close(),c.addEventListener("keydown",h=>h.stopPropagation()),c.onclick=h=>{h.target===c&&(h.clientX<c.offsetLeft||h.clientX>c.offsetLeft+c.clientWidth||h.clientY<c.offsetTop||h.clientY>c.offsetTop+c.clientHeight)&&c.close()},_e("bookJump").onclick=()=>{c.close(),t(ln[r][1])},_e("bookRoute").onclick=()=>{c.close(),n(ln[r][0])},_e("stampNow").onclick=()=>{d()===r&&(o=r,c.close())},_e("bookSave").onclick=async()=>{let h=a[r]?r:+Object.keys(a).sort((K,T)=>a[T].ts-a[K].ts)[0],m=a[h],M=new Image;M.src=m.image,await M.decode();let U=document.createElement("canvas"),E=U.getContext("2d"),C=1200,b=Math.round(C*M.naturalHeight/M.naturalWidth);U.width=1280,U.height=b+390,E.fillStyle="#faf6ed",E.fillRect(0,0,1280,U.height),E.drawImage(M,40,40,C,b),E.fillStyle="#243e4e",E.font="bold 43px "+Yu,E.fillText("\u5546\u4E18\u5B66\u9662  /  "+ln[h][0],49,b+115),E.font="26px "+Yu,E.textAlign="right",E.fillText(m.date+"   \xB7   "+m.when+"    "+u()+" / 6",1230,b+110),E.strokeStyle="#b8b09e",E.setLineDash([7,8]),E.beginPath(),E.moveTo(45,b+149),E.lineTo(1236,b+149),E.stroke(),E.setLineDash([]),ln.forEach((K,T)=>Uh(E,T,138+201*T,b+265,89,!!a[T]));let R=document.createElement("a");R.download="\u5546\u4E18\u5B66\u9662-"+ln[h][0]+"-\u96C6\u7AE0\u660E\u4FE1\u7247.png",R.href=U.toDataURL("image/png"),R.click()};function x(){let h=d();if(h!==s||o!==null){s=h;let C=h>=0&&!a[h];_e("passport").classList.toggle("ready",C),_e("passport").title=C?"\u5DF2\u5230\u8FBE"+ln[h][0]+"\uFF0C\u53EF\u4EE5\u76D6\u7AE0":"\u6253\u5F00\u6821\u56ED\u96C6\u7AE0\u518C",_e("stampCount").textContent=C?"\u53EF\u76D6\u7AE0":u()+"/6"}if(o===null)return;let m=o;if(o=null,h!==m)return;let M=document.createElement("canvas"),U=Math.min(1280/i.width,1480/i.height);M.width=Math.round(i.width*U),M.height=Math.round(i.height*U),M.getContext("2d").drawImage(i,0,0,M.width,M.height);let E=new Date;a[m]={image:M.toDataURL("image/jpeg",.87),ts:E.getTime(),date:E.toLocaleDateString("zh-CN"),when:A()};try{localStorage.setItem(xh,JSON.stringify(a))}catch{l=!0}f(),_e("bookGrid").children[m].animate?.([{transform:"scale(1.25) rotate(-9deg)"},{transform:"scale(.95)"},{transform:"none"}],350),_e("bookNote").textContent=(u()===6?"\u516D\u666F\u5DF2\u96C6\u9F50\uFF01":"\u5DF2\u76D6\u7AE0\u3002")+"\u9009\u62E9\u5DF2\u6536\u96C6\u7684\u666F\u70B9\uFF0C\u53EF\u7528\u90A3\u91CC\u7684\u7167\u7247\u4FDD\u5B58\u660E\u4FE1\u7247\u3002"+(l?"\u8FDB\u5EA6\u4EC5\u5728\u672C\u6B21\u6253\u5F00\u65F6\u4FDD\u7559\u3002":"")}return p(),{afterFrame:x}}var Mh=new _a(1,48),vM=new Ki(1,.048,6,48),OM=new Ki(1,.021,6,48),Th=new Be(1,1,1).scale(1,.4,23.34).rotateX(.3),oa="#d7d1c6",ra="#b9b8af",Zu="#3b4041";function Sh({piece:i,materials:t,night:e}){if(!t.shopGlow){let n=t.shopGlow=new ce({color:16774362,emissive:16766342,emissiveIntensity:.42});n.onBeforeCompile=A=>{A.uniforms.shopNight=e,A.fragmentShader=`uniform float shopNight;
`+A.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance*=.48+shopNight*1.23;`)}}return(n,A,a,r,o,s,l=1,c=!1,u=!1)=>{u?i("shopFront",n,A,a+.12,r+.06,o,.04):i("#1e2425",n,A,a,r+.25,o+.23,.23);for(let d=0;d<s;d++){let p=r/s,f=n-r/2+p*(d+.5);u||i("window"+(d+3)%6,f,A,a+l*.12,p-.1,o-.1,.085),i(Zu,f-p/2,A,a+l*.26,.118,o+.08,.12),c&&(i("#b5ab8c",f,A-.31,a+l*.22,p-.19,.092,.05),i("#c1bfb2",f+(d%2?-1:1)*(p*.5-.42),A-.43,a+l*.32,.075,1.54,.088))}for(let d of[-1,1])i(Zu,n+d*r/2,A,a+l*.23,.15,o+.2,.15);i(Zu,n,A+o*.25,a+l*.23,r,.16,.18),i(ra,n,A-o*.5-.115,a+l*.17,r+.56,.19,.54)}}function gh(i){let{piece:t,plate:e,round:n,p:A,blocks:a,materials:r}=i,o=Sh(i);r.shopFront=new qi({color:2638675,specular:9217199,shininess:24,opacity:.52,transparent:!0,depthWrite:!1}),a.at(-1).h=A.h=19.28,t("brick",0,9.06,-6.12,107.7,17.82,34.7),t("brick",0,13.11,15.4,107.7,10.27,8.47),t("#575150",0,4.63,11.36,107.8,6.72,.2),t("#aaa299",0,1.39,15.4,107.8,.33,8.46),t("#48443e",0,7.86,15.4,107.98,.34,8.82),t("stone",0,.83,21.85,107.9,1.48,5.91);for(let s=0;s<6;s++)t("#938e87",0,1.41-.22*s,25+s*.57,106.6,.23,.61),t("#bcb6ac",0,1.54-s*.22,25.26+.57*s,106.6,.068,.13);for(let s=0;s<9;s++){let l=(s-4)*11.71;t("#787470",l,7.32,19.37,11.73,1.27,.46);let c=s===2||s===5||s===7;o(l,c?4.21:4.59,19.67,10.91,c?5.48:4.64,c?4:3,1,c,!0),c||t("#625e5b",l,1.91,19.51,11.8,.74,.5),t("shopGlow",l,7.47,14.7,8.6,.12,.44),t("#ac9c86",l,2.38,12.86,10.8,1.63,1.27),t("#d7c4aa",l,3.22,12.95,11.12,.13,1.53);for(let u=-1;u<=1;u++){let d=l+u*3.38;t("#4e4033",d,5.14,11.8,3.34,1.89,.16),t(["#dc813f","#ebce7e","#c65539"][(s+u+1)%3],d,5.14,11.91,3.02,1.58,.12);for(let p=0;p<3;p++)t("shopGlow",d,5.6-.4*p,12.02,2.05-.24*p,.093,.04);if(!c){t("#342f2e",d,2.19,16.6,.13,1.37,.13),t("#ad8257",d,2.94,16.6,2.46,.17,1.2);for(let p of[-1,1])t("#433b34",d+p*.63,2.03,17.62,.83,.86,.76),t("#966744",d+p*.63,2.68,17.92,.82,.79,.16)}}s!==8&&t("#d1ccc0",l+5.85,4.74,21.3,.71,6.68,3.93),t("shopGlow",l,7.61,21.68,7.35,.092,.25)}for(let s of[-53.1,-29.3,-5.85,17.53,40.95,53.1])t("stone",s,4.87,23,1.04,6.77,1.32),t("#716962",s,2.08,23.02,1.16,1.05,1.45);t("#707170",0,7.99,22,108.65,.46,6.6),t(oa,0,8.23,25.24,108.86,.34,.32),t("#473d39",0,8.03,25.42,108.61,.081,.11),t("#682e2c",11.62,6.99,22.99,11.6,1.57,1.13),t("#aa342a",11.62,7.01,23.58,11.29,1.34,.086),e("\u660E\u5FB7\u9910\u5385\u4E00\u697C\u6B22\u8FCE\u60A8",11.62,7,23.656,9.77,1.13,"#fff4dc"),t("#2b2826",35.45,7.31,23.56,23.51,2.03,3.97),t("#347c3f",30,8.1,25.67,3.27,3.29,.21),e("D",30,8.11,25.8,2.32,2.78,"white"),e("\u5FB7 \u514B \u58EB",37,7.62,25.611,8.17,1.68,"#eeeae0");for(let s of[28,35,42])t("shopGlow",s,6.29,23.62,5.8,.08,.27);t("brick",0,13.35,20.59,107.64,9.99,2.88);for(let s of[-43.5,-30.77,17.8,31.12,44.44]){t("#453b38",s,13.39,22.07,3.32+.28,3.32+.28,1,Mh),t("#2e4350",s,13.39,22.12,3.32,3.32,1,Mh),t("#ebe2ce",s,13.39,22.21,3.32+.06,3.32+.06,3,vM),t("#888072",s,13.39,22.28,3.32-.21,3.32-.21,1.92,OM);for(let u=-1;u<=1;u++)t("#1d2425",s+u*1.55,13.39,22.17,.12,u?5.27:6.21,.09);for(let u of[-1.43,1.24])t("#202c31",s,13.39+u,22.18,5.56,.13,.103);t("#58717b",s,15.14,22.15,3.53,.11,.025)}o(-6.1,13.33,22.1,31.8,8.32,8);for(let s of[-52.3,-24.44,10.96,51.5]){t("#cdc2b7",s,13.46,22.31,.35,10.2,.31,n);for(let l of[9.21,13.66,17.83])t("#807974",s,l,22.31,.41,.15,.4,n)}for(let s=0;s<38;s++)t("#a6a5a1",-51.8+2.8*s,9.44,24.66,.074,2.09,.074);for(let s=0;s<4;s++)t("#adaeaa",0,8.81+s*.57,24.66,104.11,.071,.092);for(let s=0;s<4;s++)e("\u660E\u5FB7\u9910\u5385"[s],1.12+6.92*s,9.94,24.83,2.53,2.71,"#b22f24");t("#696967",0,18.33,-.62,109.06,.67,46.56),t(oa,0,18.64,22.68,109.5,.67,1.17),t("#898480",0,18.84,-23.55,109.2,.87,.49);for(let s of[-1,1]){t(oa,s*54.25,18.81,-.43,.59,.94,46.73),t("brick",s*53.45,9.34,-.37,1.01,18.11,45.2);for(let l=-2;l<3;l++)for(let c of[4.49,13.27])t("window2",s*54.01,c,l*8.38,.28,5.5,6.71),t(ra,s*54.12,c-2.83,l*8.38,.44,.21,7.32);for(let l=0;l<4;l++)o(s*(7.13+l*13.15),13,-23.58,10.02,5.98,4,-1);for(let l=0;l<4;l++)o(s*(7.13+l*13.15),4.48,-23.58,10.02,5.61,4,-1)}for(let s=0;s<8;s++)t("#92908c",0,18.69,-20+s*5.57,106,.06,.1);for(let s=0;s<6;s++)t("#c2c4c0",-42+s*3.88,19.48,-17,3.01,1.67,3.53),t("#414948",-42+s*3.88,20.34,-17,1.24,.09,1.24,n);t("#9c9690",-46,19.91,4,10.51,2.56,24),t("#63645f",-46,21.36,4,11,.39,24.67)}var Xu=new Map;function kM(i){if(Xu.has(i))return Xu.get(i);let t=r=>17.9-4.38*r*r,e=51.3;function n(r,o){let s=new si;s.moveTo(i*3.5,t(0));for(let l=1;l<=28;l++)s.lineTo(i*(3.5+e*l/28),t(l/28));for(let l=28;l>=0;l--)s.lineTo(i*(3.5+e*l/28),t(l/28)-o);return s.closePath(),new on(s,{depth:r,bevelEnabled:!1,curveSegments:4}).translate(0,0,-r*.5)}let A=new si;A.moveTo(i*4,12.19);for(let r=0;r<=28;r++)A.lineTo(i*(4+49*r/28),t(r/28)-.47);A.lineTo(i*53,12.19),A.closePath();let a={cap:n(41.82,.56),edge:n(.29,.52),rib:n(.093,.094),spandrel:new on(A,{depth:37.8,bevelEnabled:!1}).translate(0,0,-18.9)};return Xu.set(i,a),a}function bh(i){let{piece:t,plate:e,box:n,p:A,blocks:a}=i,r=Sh(i),o=Number(A.name.match(/\d+/)[0]);A.h=a.at(-1).h=18;let s="#784337",l="#9c3641";for(let c of[-1,1]){let u=28.33*c,d=kM(c);t("brick",u,6.34,0,49.91,12.32,37.92),t("#603b36",0,0,0,1,1,1,d.spandrel),t(l,0,0,0,1,1,1,d.cap);for(let p=-14;p<15;p++)t("#b45253",0,.07,p*1.42,1,1,1,d.rib);for(let p of[-1,1]){t("#e4d9c9",0,-.01,21*p,1,1,1,d.edge),t("#363a3c",u,1.02,19.03*p,49.85,1.81,.56),t(oa,u,6.86,p*19.34,50.21,.4,1.05);for(let f=-3;f<=3;f++){let x=u+f*6.5;for(let h=0;h<2;h++){let m=3.91+h*6.34;t("#3c3934",x,m,19.08*p,5.31,4.54,.25),t("window"+(o+f+h+5)%6,x,m,19.22*p,4.9,4.23,.22),t(ra,x,m-2.19,19.36*p,5.49,.19,.51)}t(f%3===0?oa:s,x+3.28,6.81,19.35*p,.41,12.66,.91)}for(let f=0;f<10;f++){let x=6+4.69*f;t("#30393c",x*c,13.13,19.06*p,4.26,.91,.17),t(ra,x*c,12.51,19.12*p,4.38,.18,.36)}for(let f of[4.38,52.76])t(oa,f*c,6.69,19.18*p,1.09,13.15,.96)}for(let p=-2;p<=2;p++)t("window4",c*53.44,9.15,p*6.18,.34,4.53,4.17),t(p===0?"window2":"#69514d",c*53.45,3.38,p*6.18,.31,5.88,4.11);t(ra,c*54.62,6.55,0,5.81,.41,15.5);for(let p=0;p<5;p++)t("#a6a399",c*(53.67+.61*p),1.04-p*.18,0,1.08,.25,13.19);t("#80313b",c*54.92,13.28,0,.41,.61,41.6),a.push({x:A.x+c*56,z:A.z-2.2,w:5.3,d:27.4,h:7,a:0,p:A}),t("#c7c4bb",u,6.67,20.09,50.14,.43,2.47),t("#e2dad2",u,7.11,21.3,50.32,.62,.24);for(let p=0;p<16;p++)t("#747576",u-23.72+3.15*p,7.77,21.3,.081,.91,.079);t("#777d82",u,8.19,21.31,50.2,.078,.08);for(let p=0;p<22;p++){let f=10.82-p*1.01,x=.27+p*.309;t("#b8b5aa",c*56.02,x,f,4.58,.36,1.06),p%3===0&&t("#555a5d",c*58.35,x+1.16,f,.081,2.24,.08)}for(let p of[53.84,58.35])t("#dad5c6",p*c,3.75,.22,.36,2.19,1,Th),t("#5e6265",p*c,5.69,.22,.13,.35,1,Th);t("#bab7ad",56*c,6.76,-13.37,5.28,.36,5.11),t("window1",53.5*c,9.34,-13.2,.45,5.01,4.68)}t("#555656",0,7.48,0,8.26,14.72,38.27),t("#31495b",0,15.32,0,7.41,.36,39.26);for(let c=-7;c<=7;c++)t(ra,0,15.55,c*2.7,7.31,.22,.19);for(let c of[-1,1]){r(0,10.43,c*19.35,7.66,7.4,3,c),r(0,3.49,c*19.4,7.93,5.17,4,c,!0),t(oa,0,6.51,c*20.5,12.51,.43,5.18),t("#43382f",0,6.25,c*22.98,12.31,.32,.18);for(let u=0;u<4;u++)t("#a8a499",0,.79-u*.17,c*(20+u*.95),11.76,.205,1.16);for(let u of[-1,1])t(ra,5.1*u,3.4,c*21.55,.52,6.09,.51,n)}t("#304a4a",0,7.67,21.6,12.26,1.88,.49),t("#c0af81",0,8.58,21.87,12.22,.057,.05),e("\u9636\u68AF\u6559\u5BA4 "+o+"\u2013"+(o+3),0,7.68,21.88,10.91,1.57,"#f2e8ce")}var rp=(i,t,e)=>{if(!t.has(i))throw TypeError("Cannot "+e)},z=(i,t,e)=>(rp(i,t,"read from private field"),e?e.call(i):t.get(i)),le=(i,t,e)=>{if(t.has(i))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(i):t.set(i,e)},ci=(i,t,e,n)=>(rp(i,t,"write to private field"),n?n.call(i,e):t.set(i,e),e),FM=(i,t,e,n)=>({set _(A){ci(i,t,A,e)},get _(){return z(i,t,n)}}),he=(i,t,e)=>(rp(i,t,"access private method"),e),Ee=new Uint8Array(8),Jn=new DataView(Ee.buffer),ni=i=>[(i%256+256)%256],Se=i=>(Jn.setUint16(0,i,!1),[Ee[0],Ee[1]]),wM=i=>(Jn.setInt16(0,i,!1),[Ee[0],Ee[1]]),yh=i=>(Jn.setUint32(0,i,!1),[Ee[1],Ee[2],Ee[3]]),Nt=i=>(Jn.setUint32(0,i,!1),[Ee[0],Ee[1],Ee[2],Ee[3]]),JM=i=>(Jn.setInt32(0,i,!1),[Ee[0],Ee[1],Ee[2],Ee[3]]),da=i=>(Jn.setUint32(0,Math.floor(i/2**32),!1),Jn.setUint32(4,i,!1),[Ee[0],Ee[1],Ee[2],Ee[3],Ee[4],Ee[5],Ee[6],Ee[7]]),op=i=>(Jn.setInt16(0,2**8*i,!1),[Ee[0],Ee[1]]),Fn=i=>(Jn.setInt32(0,2**16*i,!1),[Ee[0],Ee[1],Ee[2],Ee[3]]),Du=i=>(Jn.setInt32(0,2**30*i,!1),[Ee[0],Ee[1],Ee[2],Ee[3]]),cn=(i,t=!1)=>{let e=Array(i.length).fill(null).map((n,A)=>i.charCodeAt(A));return t&&e.push(0),e},Ys=i=>i&&i[i.length-1],sp=i=>{let t;for(let e of i)(!t||e.presentationTimestamp>t.presentationTimestamp)&&(t=e);return t},wn=(i,t,e=!0)=>{let n=i*t;return e?Math.round(n):n},Ih=i=>{let t=i*(Math.PI/180),e=Math.cos(t),n=Math.sin(t);return[e,n,0,-n,e,0,0,0,1]},Ch=Ih(0),Kh=i=>[Fn(i[0]),Fn(i[1]),Du(i[2]),Fn(i[3]),Fn(i[4]),Du(i[5]),Fn(i[6]),Fn(i[7]),Du(i[8])],_r=i=>!i||typeof i!="object"?i:Array.isArray(i)?i.map(_r):Object.fromEntries(Object.entries(i).map(([t,e])=>[t,_r(e)])),sr=i=>i>=0&&i<2**32,$e=(i,t,e)=>({type:i,contents:t&&new Uint8Array(t.flat(10)),children:e}),ke=(i,t,e,n,A)=>$e(i,[ni(t),yh(e),n??[]],A),LM=i=>{let t=512;return i.fragmented?$e("ftyp",[cn("iso5"),Nt(t),cn("iso5"),cn("iso6"),cn("mp41")]):$e("ftyp",[cn("isom"),Nt(t),cn("isom"),i.holdsAvc?cn("avc1"):[],cn("mp41")])},Hu=i=>({type:"mdat",largeSize:i}),BM=i=>({type:"free",size:i}),Bs=(i,t,e=!1)=>$e("moov",null,[QM(t,i),...i.map(n=>zM(n,t)),e?TT(i):null]),QM=(i,t)=>{let e=wn(Math.max(0,...t.filter(r=>r.samples.length>0).map(r=>{let o=sp(r.samples);return o.presentationTimestamp+o.duration})),tp),n=Math.max(...t.map(r=>r.id))+1,A=!sr(i)||!sr(e),a=A?da:Nt;return ke("mvhd",+A,0,[a(i),a(i),Nt(tp),a(e),Fn(1),op(1),Array(10).fill(0),Kh(Ch),Array(24).fill(0),Nt(n)])},zM=(i,t)=>$e("trak",null,[WM(i,t),PM(i,t)]),WM=(i,t)=>{let e=sp(i.samples),n=wn(e?e.presentationTimestamp+e.duration:0,tp),A=!sr(t)||!sr(n),a=A?da:Nt,r;return i.info.type==="video"?r=typeof i.info.rotation=="number"?Ih(i.info.rotation):i.info.rotation:r=Ch,ke("tkhd",+A,3,[a(t),a(t),Nt(i.id),Nt(0),a(n),Array(8).fill(0),Se(0),Se(0),op(i.info.type==="audio"?1:0),Se(0),Kh(r),Fn(i.info.type==="video"?i.info.width:0),Fn(i.info.type==="video"?i.info.height:0)])},PM=(i,t)=>$e("mdia",null,[YM(i,t),ZM(i.info.type==="video"?"vide":"soun"),XM(i)]),YM=(i,t)=>{let e=sp(i.samples),n=wn(e?e.presentationTimestamp+e.duration:0,i.timescale),A=!sr(t)||!sr(n),a=A?da:Nt;return ke("mdhd",+A,0,[a(t),a(t),Nt(i.timescale),a(n),Se(21956),Se(0)])},ZM=i=>ke("hdlr",0,0,[cn("mhlr"),cn(i),Nt(0),Nt(0),Nt(0),cn("mp4-muxer-hdlr",!0)]),XM=i=>$e("minf",null,[i.info.type==="video"?DM():HM(),_M(),eT(i)]),DM=()=>ke("vmhd",0,1,[Se(0),Se(0),Se(0),Se(0)]),HM=()=>ke("smhd",0,0,[Se(0),Se(0)]),_M=()=>$e("dinf",null,[$M()]),$M=()=>ke("dref",0,0,[Nt(1)],[tT()]),tT=()=>ke("url ",0,1),eT=i=>{let t=i.compositionTimeOffsetTable.length>1||i.compositionTimeOffsetTable.some(e=>e.sampleCompositionTimeOffset!==0);return $e("stbl",null,[iT(i),hT(i),mT(i),xT(i),UT(i),ET(i),t?MT(i):null])},iT=i=>ke("stsd",0,0,[Nt(1)],[i.info.type==="video"?nT(GT[i.info.codec],i):pT(VT[i.info.codec],i)]),nT=(i,t)=>$e(i,[Array(6).fill(0),Se(1),Se(0),Se(0),Array(12).fill(0),Se(t.info.width),Se(t.info.height),Nt(4718592),Nt(4718592),Nt(0),Se(1),Array(32).fill(0),Se(24),wM(65535)],[jT[t.info.codec](t),t.info.decoderConfig.colorSpace?oT(t):null]),AT={bt709:1,bt470bg:5,smpte170m:6},aT={bt709:1,smpte170m:6,"iec61966-2-1":13},rT={rgb:0,bt709:1,bt470bg:5,smpte170m:6},oT=i=>$e("colr",[cn("nclx"),Se(AT[i.info.decoderConfig.colorSpace.primaries]),Se(aT[i.info.decoderConfig.colorSpace.transfer]),Se(rT[i.info.decoderConfig.colorSpace.matrix]),ni((i.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),sT=i=>i.info.decoderConfig&&$e("avcC",[...new Uint8Array(i.info.decoderConfig.description)]),lT=i=>i.info.decoderConfig&&$e("hvcC",[...new Uint8Array(i.info.decoderConfig.description)]),cT=i=>{if(!i.info.decoderConfig)return null;let t=i.info.decoderConfig;if(!t.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let e=t.codec.split("."),n=Number(e[1]),A=Number(e[2]),o=(Number(e[3])<<4)+(0<<1)+Number(t.colorSpace.fullRange);return ke("vpcC",1,0,[ni(n),ni(A),ni(o),ni(2),ni(2),ni(2),Se(0)])},uT=()=>{let e=(1<<7)+1;return $e("av1C",[e,0,0,0])},pT=(i,t)=>$e(i,[Array(6).fill(0),Se(1),Se(0),Se(0),Nt(0),Se(t.info.numberOfChannels),Se(16),Se(0),Se(0),Fn(t.info.sampleRate)],[NT[t.info.codec](t)]),dT=i=>{let t=new Uint8Array(i.info.decoderConfig.description);return ke("esds",0,0,[Nt(58753152),ni(32+t.byteLength),Se(1),ni(0),Nt(75530368),ni(18+t.byteLength),ni(64),ni(21),yh(0),Nt(130071),Nt(130071),Nt(92307584),ni(t.byteLength),...t,Nt(109084800),ni(1),ni(2)])},fT=i=>{let t=3840,e=0,n=i.info.decoderConfig?.description;if(n){if(n.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let A=ArrayBuffer.isView(n)?new DataView(n.buffer,n.byteOffset,n.byteLength):new DataView(n);t=A.getUint16(10,!0),e=A.getInt16(14,!0)}return $e("dOps",[ni(0),ni(i.info.numberOfChannels),Se(t),Nt(i.info.sampleRate),op(e),ni(0)])},hT=i=>ke("stts",0,0,[Nt(i.timeToSampleTable.length),i.timeToSampleTable.map(t=>[Nt(t.sampleCount),Nt(t.sampleDelta)])]),mT=i=>{if(i.samples.every(e=>e.type==="key"))return null;let t=[...i.samples.entries()].filter(([,e])=>e.type==="key");return ke("stss",0,0,[Nt(t.length),t.map(([e])=>Nt(e+1))])},xT=i=>ke("stsc",0,0,[Nt(i.compactlyCodedChunkTable.length),i.compactlyCodedChunkTable.map(t=>[Nt(t.firstChunk),Nt(t.samplesPerChunk),Nt(1)])]),UT=i=>ke("stsz",0,0,[Nt(0),Nt(i.samples.length),i.samples.map(t=>Nt(t.size))]),ET=i=>i.finalizedChunks.length>0&&Ys(i.finalizedChunks).offset>=2**32?ke("co64",0,0,[Nt(i.finalizedChunks.length),i.finalizedChunks.map(t=>da(t.offset))]):ke("stco",0,0,[Nt(i.finalizedChunks.length),i.finalizedChunks.map(t=>Nt(t.offset))]),MT=i=>ke("ctts",0,0,[Nt(i.compositionTimeOffsetTable.length),i.compositionTimeOffsetTable.map(t=>[Nt(t.sampleCount),Nt(t.sampleCompositionTimeOffset)])]),TT=i=>$e("mvex",null,i.map(ST)),ST=i=>ke("trex",0,0,[Nt(i.id),Nt(1),Nt(0),Nt(0),Nt(0)]),Rh=(i,t)=>$e("moof",null,[gT(i),...t.map(bT)]),gT=i=>ke("mfhd",0,0,[Nt(i)]),qh=i=>{let t=0,e=0,n=0,A=0,a=i.type==="delta";return e|=+a,a?t|=1:t|=2,t<<24|e<<16|n<<8|A},bT=i=>$e("traf",null,[RT(i),yT(i),IT(i)]),RT=i=>{let t=0;t|=8,t|=16,t|=32,t|=131072;let e=i.currentChunk.samples[1]??i.currentChunk.samples[0],n={duration:e.timescaleUnitsToNextSample,size:e.size,flags:qh(e)};return ke("tfhd",0,t,[Nt(i.id),Nt(n.duration),Nt(n.size),Nt(n.flags)])},yT=i=>ke("tfdt",1,0,[da(wn(i.currentChunk.startTimestamp,i.timescale))]),IT=i=>{let t=i.currentChunk.samples.map(x=>x.timescaleUnitsToNextSample),e=i.currentChunk.samples.map(x=>x.size),n=i.currentChunk.samples.map(qh),A=i.currentChunk.samples.map(x=>wn(x.presentationTimestamp-x.decodeTimestamp,i.timescale)),a=new Set(t),r=new Set(e),o=new Set(n),s=new Set(A),l=o.size===2&&n[0]!==n[1],c=a.size>1,u=r.size>1,d=!l&&o.size>1,p=s.size>1||[...s].some(x=>x!==0),f=0;return f|=1,f|=4*+l,f|=256*+c,f|=512*+u,f|=1024*+d,f|=2048*+p,ke("trun",1,f,[Nt(i.currentChunk.samples.length),Nt(i.currentChunk.offset-i.currentChunk.moofOffset||0),l?Nt(n[0]):[],i.currentChunk.samples.map((x,h)=>[c?Nt(t[h]):[],u?Nt(e[h]):[],d?Nt(n[h]):[],p?JM(A[h]):[]])])},CT=i=>$e("mfra",null,[...i.map(KT),qT()]),KT=(i,t)=>ke("tfra",1,0,[Nt(i.id),Nt(63),Nt(i.finalizedChunks.length),i.finalizedChunks.map(n=>[da(wn(n.startTimestamp,i.timescale)),da(n.moofOffset),Nt(t+1),Nt(1),Nt(1)])]),qT=()=>ke("mfro",0,0,[Nt(0)]),GT={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},jT={avc:sT,hevc:lT,vp9:cT,av1:uT},VT={aac:"mp4a",opus:"Opus"},NT={aac:dT,opus:fT};var $s=class{},lp=class extends $s{constructor(){super(...arguments),this.buffer=null}},Gh=class extends $s{constructor(i){if(super(),this.options=i,typeof i!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(i.onData){if(typeof i.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(i.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(i.chunked!==void 0&&typeof i.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(i.chunkSize!==void 0&&(!Number.isInteger(i.chunkSize)||i.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},vT=class extends $s{constructor(i,t){if(super(),this.stream=i,this.options=t,!(i instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(t!==void 0&&typeof t!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(t&&t.chunkSize!==void 0&&(!Number.isInteger(t.chunkSize)||t.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},sa,ar,jh=class{constructor(){this.pos=0,le(this,sa,new Uint8Array(8)),le(this,ar,new DataView(z(this,sa).buffer)),this.offsets=new WeakMap}seek(i){this.pos=i}writeU32(i){z(this,ar).setUint32(0,i,!1),this.write(z(this,sa).subarray(0,4))}writeU64(i){z(this,ar).setUint32(0,Math.floor(i/2**32),!1),z(this,ar).setUint32(4,i,!1),this.write(z(this,sa).subarray(0,8))}writeAscii(i){for(let t=0;t<i.length;t++)z(this,ar).setUint8(t%8,i.charCodeAt(t)),t%8===7&&this.write(z(this,sa));i.length%8!==0&&this.write(z(this,sa).subarray(0,i.length%8))}writeBox(i){if(this.offsets.set(i,this.pos),i.contents&&!i.children)this.writeBoxHeader(i,i.size??i.contents.byteLength+8),this.write(i.contents);else{let t=this.pos;if(this.writeBoxHeader(i,0),i.contents&&this.write(i.contents),i.children)for(let A of i.children)A&&this.writeBox(A);let e=this.pos,n=i.size??e-t;this.seek(t),this.writeBoxHeader(i,n),this.seek(e)}}writeBoxHeader(i,t){this.writeU32(i.largeSize?1:t),this.writeAscii(i.type),i.largeSize&&this.writeU64(t)}measureBoxHeader(i){return 8+(i.largeSize?8:0)}patchBox(i){let t=this.pos;this.seek(this.offsets.get(i)),this.writeBox(i),this.seek(t)}measureBox(i){if(i.contents&&!i.children)return this.measureBoxHeader(i)+i.contents.byteLength;{let t=this.measureBoxHeader(i);if(i.contents&&(t+=i.contents.byteLength),i.children)for(let e of i.children)e&&(t+=this.measureBox(e));return t}}};sa=new WeakMap;ar=new WeakMap;var Qs,pa,no,Dr,zs,_u,OT=class extends jh{constructor(i){super(),le(this,zs),le(this,Qs,void 0),le(this,pa,new ArrayBuffer(2**16)),le(this,no,new Uint8Array(z(this,pa))),le(this,Dr,0),ci(this,Qs,i)}write(i){he(this,zs,_u).call(this,this.pos+i.byteLength),z(this,no).set(i,this.pos),this.pos+=i.byteLength,ci(this,Dr,Math.max(z(this,Dr),this.pos))}finalize(){he(this,zs,_u).call(this,this.pos),z(this,Qs).buffer=z(this,pa).slice(0,Math.max(z(this,Dr),this.pos))}};Qs=new WeakMap;pa=new WeakMap;no=new WeakMap;Dr=new WeakMap;zs=new WeakSet;_u=function(i){let t=z(this,pa).byteLength;for(;t<i;)t*=2;if(t===z(this,pa).byteLength)return;let e=new ArrayBuffer(t),n=new Uint8Array(e);n.set(z(this,no),0),ci(this,pa,e),ci(this,no,n)};var kT=2**24,FT=2,$r,la,Hr,oA,Pi,Zs,$u,cp,Vh,up,Nh,to,Xs,pp=class extends jh{constructor(i){super(),le(this,Zs),le(this,cp),le(this,up),le(this,to),le(this,$r,void 0),le(this,la,[]),le(this,Hr,void 0),le(this,oA,void 0),le(this,Pi,[]),ci(this,$r,i),ci(this,Hr,i.options?.chunked??!1),ci(this,oA,i.options?.chunkSize??kT)}write(i){z(this,la).push({data:i.slice(),start:this.pos}),this.pos+=i.byteLength}flush(){if(z(this,la).length===0)return;let i=[],t=[...z(this,la)].sort((e,n)=>e.start-n.start);i.push({start:t[0].start,size:t[0].data.byteLength});for(let e=1;e<t.length;e++){let n=i[i.length-1],A=t[e];A.start<=n.start+n.size?n.size=Math.max(n.size,A.start+A.data.byteLength-n.start):i.push({start:A.start,size:A.data.byteLength})}for(let e of i){e.data=new Uint8Array(e.size);for(let n of z(this,la))e.start<=n.start&&n.start<e.start+e.size&&e.data.set(n.data,n.start-e.start);z(this,Hr)?(he(this,Zs,$u).call(this,e.data,e.start),he(this,to,Xs).call(this)):z(this,$r).options.onData?.(e.data,e.start)}z(this,la).length=0}finalize(){z(this,Hr)&&he(this,to,Xs).call(this,!0)}};$r=new WeakMap;la=new WeakMap;Hr=new WeakMap;oA=new WeakMap;Pi=new WeakMap;Zs=new WeakSet;$u=function(i,t){let e=z(this,Pi).findIndex(o=>o.start<=t&&t<o.start+z(this,oA));e===-1&&(e=he(this,up,Nh).call(this,t));let n=z(this,Pi)[e],A=t-n.start,a=i.subarray(0,Math.min(z(this,oA)-A,i.byteLength));n.data.set(a,A);let r={start:A,end:A+a.byteLength};if(he(this,cp,Vh).call(this,n,r),n.written[0].start===0&&n.written[0].end===z(this,oA)&&(n.shouldFlush=!0),z(this,Pi).length>FT){for(let o=0;o<z(this,Pi).length-1;o++)z(this,Pi)[o].shouldFlush=!0;he(this,to,Xs).call(this)}a.byteLength<i.byteLength&&he(this,Zs,$u).call(this,i.subarray(a.byteLength),t+a.byteLength)};cp=new WeakSet;Vh=function(i,t){let e=0,n=i.written.length-1,A=-1;for(;e<=n;){let a=Math.floor(e+(n-e+1)/2);i.written[a].start<=t.start?(e=a+1,A=a):n=a-1}for(i.written.splice(A+1,0,t),(A===-1||i.written[A].end<t.start)&&A++;A<i.written.length-1&&i.written[A].end>=i.written[A+1].start;)i.written[A].end=Math.max(i.written[A].end,i.written[A+1].end),i.written.splice(A+1,1)};up=new WeakSet;Nh=function(i){let e={start:Math.floor(i/z(this,oA))*z(this,oA),data:new Uint8Array(z(this,oA)),written:[],shouldFlush:!1};return z(this,Pi).push(e),z(this,Pi).sort((n,A)=>n.start-A.start),z(this,Pi).indexOf(e)};to=new WeakSet;Xs=function(i=!1){for(let t=0;t<z(this,Pi).length;t++){let e=z(this,Pi)[t];if(!(!e.shouldFlush&&!i)){for(let n of e.written)z(this,$r).options.onData?.(e.data.subarray(n.start,n.end),e.start+n.start);z(this,Pi).splice(t--,1)}}};var wT=class extends pp{constructor(i){super(new Gh({onData:(t,e)=>i.stream.write({type:"write",data:t,position:e}),chunked:!0,chunkSize:i.options?.chunkSize}))}},tp=1e3,JT=["avc","hevc","vp9","av1"],LT=["aac","opus"],BT=2082844800,QT=["strict","offset","cross-track-offset"],Wt,Ht,Ds,Wi,hi,li,rr,or,dp,ca,ua,eo,ep,vh,ip,Oh,fp,kh,np,Fh,hp,wh,Ws,Ap,kn,rA,mp,Jh,io,Hs,_s,xp,lr,Ao,Ps,ap,Lh=class{constructor(i){if(le(this,ep),le(this,ip),le(this,fp),le(this,np),le(this,hp),le(this,Ws),le(this,kn),le(this,mp),le(this,io),le(this,_s),le(this,lr),le(this,Ps),le(this,Wt,void 0),le(this,Ht,void 0),le(this,Ds,void 0),le(this,Wi,void 0),le(this,hi,null),le(this,li,null),le(this,rr,Math.floor(Date.now()/1e3)+BT),le(this,or,[]),le(this,dp,1),le(this,ca,[]),le(this,ua,[]),le(this,eo,!1),he(this,ep,vh).call(this,i),i.video=_r(i.video),i.audio=_r(i.audio),i.fastStart=_r(i.fastStart),this.target=i.target,ci(this,Wt,{firstTimestampBehavior:"strict",...i}),i.target instanceof lp)ci(this,Ht,new OT(i.target));else if(i.target instanceof Gh)ci(this,Ht,new pp(i.target));else if(i.target instanceof vT)ci(this,Ht,new wT(i.target));else throw new Error(`Invalid target: ${i.target}`);he(this,np,Fh).call(this),he(this,ip,Oh).call(this)}addVideoChunk(i,t,e,n){if(!(i instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(t&&typeof t!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(e!==void 0&&(!Number.isFinite(e)||e<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(n!==void 0&&!Number.isFinite(n))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let A=new Uint8Array(i.byteLength);i.copyTo(A),this.addVideoChunkRaw(A,i.type,e??i.timestamp,i.duration,t,n)}addVideoChunkRaw(i,t,e,n,A,a){if(!(i instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(t!=="key"&&t!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(e)||e<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(n)||n<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(A&&typeof A!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(a!==void 0&&!Number.isFinite(a))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(he(this,Ps,ap).call(this),!z(this,Wt).video)throw new Error("No video track declared.");if(typeof z(this,Wt).fastStart=="object"&&z(this,hi).samples.length===z(this,Wt).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${z(this,Wt).fastStart.expectedVideoChunks}).`);let r=he(this,Ws,Ap).call(this,z(this,hi),i,t,e,n,A,a);if(z(this,Wt).fastStart==="fragmented"&&z(this,li)){for(;z(this,ua).length>0&&z(this,ua)[0].decodeTimestamp<=r.decodeTimestamp;){let o=z(this,ua).shift();he(this,kn,rA).call(this,z(this,li),o)}r.decodeTimestamp<=z(this,li).lastDecodeTimestamp?he(this,kn,rA).call(this,z(this,hi),r):z(this,ca).push(r)}else he(this,kn,rA).call(this,z(this,hi),r)}addAudioChunk(i,t,e){if(!(i instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(t&&typeof t!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(e!==void 0&&(!Number.isFinite(e)||e<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let n=new Uint8Array(i.byteLength);i.copyTo(n),this.addAudioChunkRaw(n,i.type,e??i.timestamp,i.duration,t)}addAudioChunkRaw(i,t,e,n,A){if(!(i instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(t!=="key"&&t!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(e)||e<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(n)||n<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(A&&typeof A!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(he(this,Ps,ap).call(this),!z(this,Wt).audio)throw new Error("No audio track declared.");if(typeof z(this,Wt).fastStart=="object"&&z(this,li).samples.length===z(this,Wt).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${z(this,Wt).fastStart.expectedAudioChunks}).`);let a=he(this,Ws,Ap).call(this,z(this,li),i,t,e,n,A);if(z(this,Wt).fastStart==="fragmented"&&z(this,hi)){for(;z(this,ca).length>0&&z(this,ca)[0].decodeTimestamp<=a.decodeTimestamp;){let r=z(this,ca).shift();he(this,kn,rA).call(this,z(this,hi),r)}a.decodeTimestamp<=z(this,hi).lastDecodeTimestamp?he(this,kn,rA).call(this,z(this,li),a):z(this,ua).push(a)}else he(this,kn,rA).call(this,z(this,li),a)}finalize(){if(z(this,eo))throw new Error("Cannot finalize a muxer more than once.");if(z(this,Wt).fastStart==="fragmented"){for(let t of z(this,ca))he(this,kn,rA).call(this,z(this,hi),t);for(let t of z(this,ua))he(this,kn,rA).call(this,z(this,li),t);he(this,_s,xp).call(this,!1)}else z(this,hi)&&he(this,io,Hs).call(this,z(this,hi)),z(this,li)&&he(this,io,Hs).call(this,z(this,li));let i=[z(this,hi),z(this,li)].filter(Boolean);if(z(this,Wt).fastStart==="in-memory"){let t;for(let n=0;n<2;n++){let A=Bs(i,z(this,rr)),a=z(this,Ht).measureBox(A);t=z(this,Ht).measureBox(z(this,Wi));let r=z(this,Ht).pos+a+t;for(let o of z(this,or)){o.offset=r;for(let{data:s}of o.samples)r+=s.byteLength,t+=s.byteLength}if(r<2**32)break;t>=2**32&&(z(this,Wi).largeSize=!0)}let e=Bs(i,z(this,rr));z(this,Ht).writeBox(e),z(this,Wi).size=t,z(this,Ht).writeBox(z(this,Wi));for(let n of z(this,or))for(let A of n.samples)z(this,Ht).write(A.data),A.data=null}else if(z(this,Wt).fastStart==="fragmented"){let t=z(this,Ht).pos,e=CT(i);z(this,Ht).writeBox(e);let n=z(this,Ht).pos-t;z(this,Ht).seek(z(this,Ht).pos-4),z(this,Ht).writeU32(n)}else{let t=z(this,Ht).offsets.get(z(this,Wi)),e=z(this,Ht).pos-t;z(this,Wi).size=e,z(this,Wi).largeSize=e>=2**32,z(this,Ht).patchBox(z(this,Wi));let n=Bs(i,z(this,rr));if(typeof z(this,Wt).fastStart=="object"){z(this,Ht).seek(z(this,Ds)),z(this,Ht).writeBox(n);let A=t-z(this,Ht).pos;z(this,Ht).writeBox(BM(A))}else z(this,Ht).writeBox(n)}he(this,lr,Ao).call(this),z(this,Ht).finalize(),ci(this,eo,!0)}};Wt=new WeakMap;Ht=new WeakMap;Ds=new WeakMap;Wi=new WeakMap;hi=new WeakMap;li=new WeakMap;rr=new WeakMap;or=new WeakMap;dp=new WeakMap;ca=new WeakMap;ua=new WeakMap;eo=new WeakMap;ep=new WeakSet;vh=function(i){if(typeof i!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(i.target instanceof $s))throw new TypeError("The target must be provided and an instance of Target.");if(i.video){if(!JT.includes(i.video.codec))throw new TypeError(`Unsupported video codec: ${i.video.codec}`);if(!Number.isInteger(i.video.width)||i.video.width<=0)throw new TypeError(`Invalid video width: ${i.video.width}. Must be a positive integer.`);if(!Number.isInteger(i.video.height)||i.video.height<=0)throw new TypeError(`Invalid video height: ${i.video.height}. Must be a positive integer.`);let t=i.video.rotation;if(typeof t=="number"&&![0,90,180,270].includes(t))throw new TypeError(`Invalid video rotation: ${t}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(t)&&(t.length!==9||t.some(e=>typeof e!="number")))throw new TypeError(`Invalid video transformation matrix: ${t.join()}`);if(i.video.frameRate!==void 0&&(!Number.isInteger(i.video.frameRate)||i.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${i.video.frameRate}. Must be a positive integer.`)}if(i.audio){if(!LT.includes(i.audio.codec))throw new TypeError(`Unsupported audio codec: ${i.audio.codec}`);if(!Number.isInteger(i.audio.numberOfChannels)||i.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${i.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(i.audio.sampleRate)||i.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${i.audio.sampleRate}. Must be a positive integer.`)}if(i.firstTimestampBehavior&&!QT.includes(i.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${i.firstTimestampBehavior}`);if(typeof i.fastStart=="object"){if(i.video){if(i.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(i.fastStart.expectedVideoChunks)||i.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(i.audio){if(i.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(i.fastStart.expectedAudioChunks)||i.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(i.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(i.minFragmentDuration!==void 0&&(!Number.isFinite(i.minFragmentDuration)||i.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};ip=new WeakSet;Oh=function(){if(z(this,Ht).writeBox(LM({holdsAvc:z(this,Wt).video?.codec==="avc",fragmented:z(this,Wt).fastStart==="fragmented"})),ci(this,Ds,z(this,Ht).pos),z(this,Wt).fastStart==="in-memory")ci(this,Wi,Hu(!1));else if(z(this,Wt).fastStart!=="fragmented"){if(typeof z(this,Wt).fastStart=="object"){let i=he(this,fp,kh).call(this);z(this,Ht).seek(z(this,Ht).pos+i)}ci(this,Wi,Hu(!0)),z(this,Ht).writeBox(z(this,Wi))}he(this,lr,Ao).call(this)};fp=new WeakSet;kh=function(){if(typeof z(this,Wt).fastStart!="object")return;let i=0,t=[z(this,Wt).fastStart.expectedVideoChunks,z(this,Wt).fastStart.expectedAudioChunks];for(let e of t)e&&(i+=8*Math.ceil(2/3*e),i+=4*e,i+=12*Math.ceil(2/3*e),i+=4*e,i+=8*e);return i+=4096,i};np=new WeakSet;Fh=function(){if(z(this,Wt).video&&ci(this,hi,{id:1,info:{type:"video",codec:z(this,Wt).video.codec,width:z(this,Wt).video.width,height:z(this,Wt).video.height,rotation:z(this,Wt).video.rotation??0,decoderConfig:null},timescale:z(this,Wt).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),z(this,Wt).audio&&(ci(this,li,{id:z(this,Wt).video?2:1,info:{type:"audio",codec:z(this,Wt).audio.codec,numberOfChannels:z(this,Wt).audio.numberOfChannels,sampleRate:z(this,Wt).audio.sampleRate,decoderConfig:null},timescale:z(this,Wt).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),z(this,Wt).audio.codec==="aac")){let i=he(this,hp,wh).call(this,2,z(this,Wt).audio.sampleRate,z(this,Wt).audio.numberOfChannels);z(this,li).info.decoderConfig={codec:z(this,Wt).audio.codec,description:i,numberOfChannels:z(this,Wt).audio.numberOfChannels,sampleRate:z(this,Wt).audio.sampleRate}}};hp=new WeakSet;wh=function(i,t,e){let A=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(t),a=e,r="";r+=i.toString(2).padStart(5,"0"),r+=A.toString(2).padStart(4,"0"),A===15&&(r+=t.toString(2).padStart(24,"0")),r+=a.toString(2).padStart(4,"0");let o=Math.ceil(r.length/8)*8;r=r.padEnd(o,"0");let s=new Uint8Array(r.length/8);for(let l=0;l<r.length;l+=8)s[l/8]=parseInt(r.slice(l,l+8),2);return s};Ws=new WeakSet;Ap=function(i,t,e,n,A,a,r){let o=n/1e6,s=(n-(r??0))/1e6,l=A/1e6,c=he(this,mp,Jh).call(this,o,s,i);return o=c.presentationTimestamp,s=c.decodeTimestamp,a?.decoderConfig&&(i.info.decoderConfig===null?i.info.decoderConfig=a.decoderConfig:Object.assign(i.info.decoderConfig,a.decoderConfig)),{presentationTimestamp:o,decodeTimestamp:s,duration:l,data:t,size:t.byteLength,type:e,timescaleUnitsToNextSample:wn(l,i.timescale)}};kn=new WeakSet;rA=function(i,t){z(this,Wt).fastStart!=="fragmented"&&i.samples.push(t);let e=wn(t.presentationTimestamp-t.decodeTimestamp,i.timescale);if(i.lastTimescaleUnits!==null){let A=wn(t.decodeTimestamp,i.timescale,!1),a=Math.round(A-i.lastTimescaleUnits);if(i.lastTimescaleUnits+=a,i.lastSample.timescaleUnitsToNextSample=a,z(this,Wt).fastStart!=="fragmented"){let r=Ys(i.timeToSampleTable);r.sampleCount===1?(r.sampleDelta=a,r.sampleCount++):r.sampleDelta===a?r.sampleCount++:(r.sampleCount--,i.timeToSampleTable.push({sampleCount:2,sampleDelta:a}));let o=Ys(i.compositionTimeOffsetTable);o.sampleCompositionTimeOffset===e?o.sampleCount++:i.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:e})}}else i.lastTimescaleUnits=0,z(this,Wt).fastStart!=="fragmented"&&(i.timeToSampleTable.push({sampleCount:1,sampleDelta:wn(t.duration,i.timescale)}),i.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:e}));i.lastSample=t;let n=!1;if(!i.currentChunk)n=!0;else{let A=t.presentationTimestamp-i.currentChunk.startTimestamp;if(z(this,Wt).fastStart==="fragmented"){let a=z(this,hi)??z(this,li),r=z(this,Wt).minFragmentDuration??1;i===a&&t.type==="key"&&A>=r&&(n=!0,he(this,_s,xp).call(this))}else n=A>=.5}n&&(i.currentChunk&&he(this,io,Hs).call(this,i),i.currentChunk={startTimestamp:t.presentationTimestamp,samples:[]}),i.currentChunk.samples.push(t)};mp=new WeakSet;Jh=function(i,t,e){let n=z(this,Wt).firstTimestampBehavior==="strict",A=e.lastDecodeTimestamp===-1;if(n&&A&&t!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${t}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(z(this,Wt).firstTimestampBehavior==="offset"||z(this,Wt).firstTimestampBehavior==="cross-track-offset"){e.firstDecodeTimestamp===void 0&&(e.firstDecodeTimestamp=t);let r;z(this,Wt).firstTimestampBehavior==="offset"?r=e.firstDecodeTimestamp:r=Math.min(z(this,hi)?.firstDecodeTimestamp??1/0,z(this,li)?.firstDecodeTimestamp??1/0),t-=r,i-=r}if(t<e.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${e.lastDecodeTimestamp*1e6} to ${t*1e6}).`);return e.lastDecodeTimestamp=t,{presentationTimestamp:i,decodeTimestamp:t}};io=new WeakSet;Hs=function(i){if(z(this,Wt).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(i.currentChunk){if(i.finalizedChunks.push(i.currentChunk),z(this,or).push(i.currentChunk),(i.compactlyCodedChunkTable.length===0||Ys(i.compactlyCodedChunkTable).samplesPerChunk!==i.currentChunk.samples.length)&&i.compactlyCodedChunkTable.push({firstChunk:i.finalizedChunks.length,samplesPerChunk:i.currentChunk.samples.length}),z(this,Wt).fastStart==="in-memory"){i.currentChunk.offset=0;return}i.currentChunk.offset=z(this,Ht).pos;for(let t of i.currentChunk.samples)z(this,Ht).write(t.data),t.data=null;he(this,lr,Ao).call(this)}};_s=new WeakSet;xp=function(i=!0){if(z(this,Wt).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let t=[z(this,hi),z(this,li)].filter(o=>o&&o.currentChunk);if(t.length===0)return;let e=FM(this,dp)._++;if(e===1){let o=Bs(t,z(this,rr),!0);z(this,Ht).writeBox(o)}let n=z(this,Ht).pos,A=Rh(e,t);z(this,Ht).writeBox(A);{let o=Hu(!1),s=0;for(let c of t)for(let u of c.currentChunk.samples)s+=u.size;let l=z(this,Ht).measureBox(o)+s;l>=2**32&&(o.largeSize=!0,l=z(this,Ht).measureBox(o)+s),o.size=l,z(this,Ht).writeBox(o)}for(let o of t){o.currentChunk.offset=z(this,Ht).pos,o.currentChunk.moofOffset=n;for(let s of o.currentChunk.samples)z(this,Ht).write(s.data),s.data=null}let a=z(this,Ht).pos;z(this,Ht).seek(z(this,Ht).offsets.get(A));let r=Rh(e,t);z(this,Ht).writeBox(r),z(this,Ht).seek(a);for(let o of t)o.finalizedChunks.push(o.currentChunk),z(this,or).push(o.currentChunk),o.currentChunk=null;i&&he(this,lr,Ao).call(this)};lr=new WeakSet;Ao=function(){z(this,Ht)instanceof pp&&z(this,Ht).flush()};Ps=new WeakSet;ap=function(){if(z(this,eo))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var Ln=[["\u5357\u533A \xB7 \u5F27\u9876\u6559\u5BA4",[538,237,1690],[612,169,1772],[581,9,1970],41,75],["\u660E\u5FB7\u9910\u5385",[682,4.3,1908],[687.6,4,1901],[684.5,8.35,1861],40,73],["\u6E56\u7554\u98CE\u8F66",[491,7,533],[475,5,536],[464,14.2,489],52],["\u6625\u6765\u5B66\u9662",[880,73,2075],[969,57,2051],[948,5.1,1971],45,76],["\u5929\u9E45\u6E56",[662.8,2.65,1374],[664.55,1.86,1375.4],[675,1.6,1375.65],49,79],["\u4E1C\u95E8\u6797\u836B\u8DEF",[1093,4.6,1160],[1146,3.4,1160],[1320,8,1160],55],["\u6625\u6765\u5B66\u9662\u95E8\u533E",[927,4.7,2010],[919.4,4.3,2007.5],[918,7.44,1992.2],53,69],["\u9636\u68AF\u6559\u5BA4\u5165\u53E3",[684,4.2,2083],[674,3.15,2082],[669,7.31,2056],54],["\u6E56\u7554\u98DF\u574A",[638,3.52,1060],[637,3.22,1069],[581,5.46,1066],43],["\u56FE\u4E66\u9986\u4E0E\u6E56\u533A",[477,216,1340],[488,160,1198],[826,14,1181],43],["\u8001\u4E3B\u697C",[566,8.5,2325],[579,7.5,2292],[578,14,2199],46],["\u6821\u56ED\u5168\u666F",[1396,954,2728],[1130,850,2508],[723,0,1200],49],["\u8FD0\u6CB3\u516C\u56ED",[616,66,-76],[761,33,-84],[784,3,-201],47],["\u6625\u6765\u5B66\u9662 \xB7 \u5165\u9662",[918,3.87,1999],[918,3.87,1976],[918,4.07,1960],65,83],["\u6625\u6765\u5B66\u9662 \xB7 \u4FEF\u77B0",[918,41,1973.4],[918,93,1970],[918,0,1973.6],50,78]];function Bh({renderer:i,camera:t,begin:e,finish:n,draw:A}){let a=j=>document.getElementById(j),r=a("studio"),o=i.domElement,s=a("filmSeek"),l=a("clipList"),c=a("filmSize"),u=a("clipLength"),d=a("newShot"),p=a("filmStatus"),f=a("saveFilm"),x=!1,h=[0,1,2,3,4],m=0,M=!1,U=null,E=0,C=-1,b=!1,R=()=>h.length*Number(u.value),K=()=>Math.min(h.length-1,Math.floor(m/Number(u.value))),T="\u53EF\u8C03\u6574\u987A\u5E8F\uFF0C\u6700\u591A 10 \u955C\u3002\u53EA\u5F55\u5236\u4E09\u7EF4\u753B\u9762\uFF0C\u65E0\u58F0\u3002",g=["video/mp4;codecs=avc1.42001f","video/mp4","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"],I=window.MediaRecorder&&o.captureStream&&g.find(j=>MediaRecorder.isTypeSupported(j)),S=25,O=!!(window.VideoEncoder&&window.VideoFrame),F=!1,tt=I||O?T:"\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u89C6\u9891\u5F55\u5236\uFF0C\u53EF\u4FDD\u5B58\u7167\u7247\u6216\u4F7F\u7528\u652F\u6301\u5F55\u5236\u7684\u65B0\u7248\u6D4F\u89C8\u5668\u3002",P=Ln.length,At=0;function L(){let j=K();if(j!==C){C=j;for(let[q,D]of[...l.children].entries())D.classList.toggle("active",q===j);M&&l.children[j]?.scrollIntoView({block:"nearest"})}s.value=m,a("filmTime").textContent=m.toFixed(1)+" / "+R()+" s",a("filmPlay").textContent=M?"\u2161 \u6682\u505C":"\u25B6 \u9884\u89C8"}function ct(j=0){M=!1,m=Math.min(R(),Math.max(j,0)),L()}function W(){f.hidden||(URL.revokeObjectURL(f.href),f.removeAttribute("href"),f.hidden=!0),p.textContent=tt}function pt(j=0){W(),C=-1,l.replaceChildren(),a("clipTotal").textContent=h.length+" \u955C \xB7 "+R()+" \u79D2",a("addShot").disabled=h.length>=10,s.max=R(),h.forEach((q,D)=>{let v=document.createElement("div");function k(X,G,y,J=!1){let B=document.createElement("button");B.textContent=X,B.setAttribute("aria-label",G),B.title=G,B.disabled=J,B.onclick=()=>{U||y()},v.append(B)}let Q=()=>ct((D+.4)*u.value);k(String(D+1).padStart(2,"0")+"\u3000"+Ln[q][0],Ln[q][0],Q);let it=X=>{[h[D],h[X]]=[h[X],h[D]],pt(X)};k("\u2191","\u5411\u524D\u79FB",()=>it(D-1),!D),k("\u2193","\u5411\u540E\u79FB",()=>it(D+1),D===h.length-1),k("\xD7","\u79FB\u9664\u955C\u5934",()=>{h.splice(D,1),pt(Math.min(D,h.length-1))},h.length===1),l.append(v)}),ct(j*u.value),l.children[j]?.scrollIntoView({block:"nearest"})}let ht=()=>c.value==="wide";function ft(){if(!x)return;let j=ht()?1280:720,q=ht()?720:1280,D=a("stage").getBoundingClientRect(),v=Math.min(D.width/j,D.height/q);Object.assign(o.style,{width:j*v+"px",height:q*v+"px",left:D.left+(D.width-j*v)*.5+"px",top:D.top+(D.height-q*v)*.5+"px"})}function Y(){let j=ht()?1280:720,q=ht()?720:1280;i.setPixelRatio(1),i.setSize(j,q,!1),t.aspect=j/q,ft()}addEventListener("resize",ft),new ResizeObserver(ft).observe(a("stage")),a("openStudio").onclick=()=>{if(x)return;let j=t.position.toArray(),q=t.getWorldDirection(t.position.clone());Ln[P]=["\u8FDB\u5165\u7247\u573A\u65F6\u7684\u89C6\u89D2",j,j,j.map((D,v)=>D+q.getComponent(v)*55),t.fov],d.replaceChildren();for(let[D,[v]]of Ln.slice(0,P+1).entries())d.add(new Option(v,D));d.value=String(P),e(),x=!0,document.body.classList.add("studio-open"),r.hidden=!1,Y(),a("makeFilm").disabled=!(I||O&&!F),pt()};function ot(){if(x){if(U){$();return}W(),x=M=b=!1,r.hidden=!0,document.body.classList.remove("studio-open");for(let j of["width","height","left","top"])o.style.removeProperty(j);n()}}a("studioBack").onclick=ot,c.onchange=()=>{ct(m),W(),Y()},u.onchange=()=>pt(C),a("addShot").onclick=()=>{if(h.length>=10||U)return;let j=+d.value;j===P&&(j=Ln.findIndex((q,D)=>D>P&&!h.includes(D)),j===-1&&(j=Ln.length),Ln[j]=["\u81EA\u9009\u89C6\u89D2 "+ ++At,...Ln[P].slice(1)]),h.push(j),pt(h.length-1)},a("filmPlay").onclick=()=>{if(!U){if(M){ct(m);return}m>=R()&&(m=0),E=performance.now()-m*1e3,M=!0,L()}},s.oninput=()=>ct(+s.value),a("takeStill").onclick=()=>{ct(m),b=!0};function mt(j){for(let q of r.querySelectorAll("button,select,input"))q.id!=="makeFilm"&&(j?(q.dataset.wasDisabled=q.disabled?"1":"0",q.disabled=!0):q.disabled=q.dataset.wasDisabled==="1");a("makeFilm").textContent=j?"\u53D6\u6D88\u751F\u6210":"\u751F\u6210\u77ED\u7247"}function st(){if(U){if(U.offline){lt(U);return}U.rec.state!=="inactive"?U.rec.stop():U.started||lt(U)}}function $(){U&&(U.cancelled=!0,st())}function lt(j){if(U!==j)return;if(j.encoder&&j.encoder.state!=="closed"&&j.encoder.close(),j.stream?.getTracks().forEach(v=>v.stop()),mt(!1),U=null,ct(m),j.cancelled){p.textContent="\u5DF2\u53D6\u6D88\uFF0C\u53EF\u91CD\u65B0\u5F00\u59CB\u3002";return}if(j.offline&&j.error){F=!0,p.textContent=I?"\u8BBE\u5907\u672A\u80FD\u9010\u5E27\u7F16\u7801\uFF0C\u91CD\u65B0\u70B9\u51FB\u751F\u6210\u5C06\u6539\u7528\u5B9E\u65F6\u5F55\u5236\u3002":"\u5F53\u524D\u8BBE\u5907\u4E0D\u652F\u6301\u7F16\u7801\uFF0C\u53EF\u4FDD\u5B58\u7167\u7247\u3002",a("makeFilm").disabled=!I;return}let q=j.offline?new Blob([j.target.buffer],{type:"video/mp4"}):new Blob(j.parts,{type:j.rec.mimeType||I});if(!q.size||j.error){p.textContent="\u5F55\u5236\u672A\u5B8C\u6210\uFF0C\u8BF7\u66F4\u6362\u6D4F\u89C8\u5668\u6216\u7F29\u77ED\u7247\u957F\u3002";return}let D=q.type.includes("mp4")?"mp4":"webm";f.href=URL.createObjectURL(q),f.download="\u5546\u4E18\u5B66\u9662-"+(ht()?"\u6A2A\u5C4F":"\u7AD6\u5C4F")+"-"+Date.now()+"."+D,f.textContent="\u4E0B\u8F7D\u6210\u7247 \xB7 "+D.toUpperCase()+"\u3000"+(q.size/1048576).toFixed(1)+" MB",p.textContent=(j.offline?"\u5DF2\u751F\u6210 "+j.index+" \u5E27 \xB7 25 \u5E27/\u79D2\u3002":"\u5DF2\u5B9E\u65F6\u5F55\u5236\u3002")+"\u8BF7\u5728\u79BB\u5F00\u524D\u4E0B\u8F7D\u3002",f.hidden=!1}function St(){if(!I){p.textContent="\u6B64\u8BBE\u5907\u65E0\u6CD5\u5F55\u5236\uFF0C\u4ECD\u53EF\u4FDD\u5B58\u7167\u7247\u3002";return}let j;try{j=o.captureStream(30);let q=new MediaRecorder(j,{mimeType:I,videoBitsPerSecond:75e5}),D={stream:j,rec:q,parts:[],started:!1};q.ondataavailable=v=>{v.data.size&&D.parts.push(v.data)},q.onstop=()=>lt(D),q.onerror=()=>{D.error=!0,lt(D)},mt(!0),U=D,p.textContent="\u6B63\u5728\u5B9E\u65F6\u5F55\u5236\uFF0C\u8BF7\u4FDD\u6301\u9875\u9762\u5728\u524D\u53F0\u3002"}catch{j?.getTracks().forEach(q=>q.stop()),p.textContent="\u6B64\u6D4F\u89C8\u5668\u65E0\u6CD5\u542F\u52A8\u5F55\u5236\uFF0C\u4ECD\u53EF\u9884\u89C8\u548C\u4FDD\u5B58\u7167\u7247\u3002"}}a("makeFilm").onclick=async()=>{if(U){$();return}if(W(),ct(0),!O||F){St();return}let j=o.width,q=o.height,D={codec:"avc1.42001f",width:j,height:q,framerate:S,bitrate:75e5,latencyMode:"realtime",avc:{format:"avc"}},v={offline:!0,index:0,count:S*R(),ready:!1},k=()=>{v.error=!0,lt(v)};U=v,mt(!0),p.textContent="\u6B63\u5728\u51C6\u5907\u89C6\u9891\u7F16\u7801\u5668\u2026";try{let Q=await VideoEncoder.isConfigSupported(D);if(U!==v)return;if(!Q.supported){U=null,F=!0,mt(!1),St();return}v.target=new lp,v.mux=new Lh({target:v.target,video:{codec:"avc",width:j,height:q,frameRate:S},fastStart:"in-memory"}),v.encoder=new VideoEncoder({output(it,X){if(U===v)try{v.mux.addVideoChunk(it,X)}catch{k()}},error:k}),v.encoder.configure(D),v.ready=!0}catch{k()}};function Jt(j){let q;try{let D=1e6/S;q=new VideoFrame(o,{timestamp:j.index*D,duration:D,alpha:"discard"}),j.encoder.encode(q,{keyFrame:j.index%(S*u.value)===0}),j.index++,p.textContent="\u9010\u5E27\u751F\u6210\u4E2D \xB7 "+Math.floor(j.index/j.count*100)+"%\u3000"+j.index+" / "+j.count+" \u5E27",j.index===j.count&&(j.ready=!1,j.encoder.flush().then(()=>{U===j&&(j.mux.finalize(),m=R(),lt(j))}).catch(()=>{j.error=!0,lt(j)}))}catch{j.error=!0,lt(j)}finally{q?.close()}}document.addEventListener("visibilitychange",()=>{!x||!document.hidden||U?.offline||(U?$():M&&ct(m))}),document.addEventListener("keydown",j=>{x&&(j.key==="Escape"?ot():j.code==="Space"&&!["BUTTON","SELECT","INPUT","A"].includes(j.target.tagName)&&(j.preventDefault(),a("filmPlay").click()),j.stopImmediatePropagation())},!0);function N(j){if(U?.offline){if(!U.ready||U.encoder.encodeQueueSize>4)return;U.index===0&&(U.start=j),m=U.index/S,j=U.start+m}M&&(m=Math.min(R(),Math.max(0,(performance.now()-E)*.001)));let q=K(),D=m/u.value-q,v=D*D*(3-2*D),[,k,Q,it,X,G]=Ln[h[q]],y=k.map((J,B)=>J+(Q[B]-J)*v);if(t.fov=(ht()||h[q]>=P?X:G||Math.min(84,X*1.38))*(1-v*.054),t.position.fromArray(y),t.lookAt(...it),t.updateProjectionMatrix(),A(j,it),b&&(b=!1,o.toBlob(J=>{if(!J){p.textContent="\u7167\u7247\u751F\u6210\u5931\u8D25\uFF0C\u8BF7\u91CD\u65B0\u62CD\u6444\u3002";return}let B=document.createElement("a");B.href=URL.createObjectURL(J),B.download="\u5546\u4E18\u5B66\u9662-"+Date.now()+".png",B.click(),setTimeout(()=>URL.revokeObjectURL(B.href),3e4)},"image/png")),U?.offline){Jt(U),L();return}if(U&&!U.started)try{U.rec.start(),U.started=!0,E=performance.now(),M=!0}catch{U.error=!0,lt(U)}M&&m>=R()&&(M=!1,st()),L()}return{frame:N,get active(){return x}}}function Qh({groups:i,part:t,box:e,canvas:n,tex:A,materials:a,obstacles:r}){let l=n(384,256);l.fillStyle="#efe5b7",l.fillRect(0,0,384,256);for(let h=0;h<384;h+=8)l.fillStyle="#bcb391",l.fillRect(h,0,2,256),l.fillStyle="#fff7de",l.fillRect(h+2,0,1,256);a.millWood=new ce({map:A(l)});let c=(h,m,M,U,E)=>t(h,464,m,489,1,1,1,0,0,new Pe(M,U,E,8).rotateY(Math.PI/8));c("stone",.56,8.2,8.66,1.02),c("#973f35",4.7,7.1,7.84,7.81),c("#f0e6d8",6.58,7.46,7.57,.7),c("#772c28",8.91,7.29,7.39,2.41),c("millWood",14.01,4.82,7.16,8.1),c("#5b5651",18.14,5.21,5.21,.39),c("#548398",19.55,.32,5.54,2.55),c("#625a4b",20.96,.24,.24,.6);for(let h=0;h<8;h++){let m=h*Math.PI/4,M=464-Math.sin(m)*7.04,U=489+Math.cos(m)*7.04;if(h===0){t("#513126",M,2.62,U,3.06,4.92,.35,m),t("#955437",M,2.53,U+.21,2.51,4.42,.23);continue}t("#ece3cc",M,3.86,U,2.75,3.18,.44,m),t("window2",M-.27*Math.sin(m),3.86,U+.27*Math.cos(m),2.28,2.78,.16,m)}let u=new oi;u.name="\u6B27\u6D32\u5C0F\u9547 \xB7 \u56DB\u53F6\u683C\u6805\u98CE\u8F66",u.position.set(464,17.4,489+7.89);let d=[],p=[];function f(h,m,M,U,E,C,b){h.push(new Be(U,E,C).translate(m,M,0).rotateZ(b))}for(let h=0;h<4;h++){let m=h*Math.PI/2;f(d,0,7.41,.3,14.82,.35,m),f(d,-.27,8.49,.32,12.58,.22,m);for(let M=0;M<4;M++)f(p,-.39-M*1.05,8.73,.095,12.35,.13,m);for(let M=0;M<12;M++)f(p,-1.94,2.57+M*1.116,3.29,.087,.14,m)}function x(h,m){let M=new ee(h,new qi({color:m,shininess:8}));M.castShadow=!0,u.add(M)}x(bn(d),"#b99b54"),x(bn(p),"#594f38"),x(new Pe(.77,1.1,4.04,18).rotateX(Math.PI/2).translate(0,0,-1.3),"#565248"),x(new Si(.56,16,12).translate(0,0,.69),"#cd8c43"),i[0].add(u);for(let h=0;h<9;h++){let m=498+h*8;t("#eeeeea",m,.204,476,.17,.08,13,0,2)}zT(t,e,a,r);for(let h=0;h<4;h++){let m=402+h*17;t("#8b4834",m,5.21,507,.21,10.39,.21,0,2),t("#fff4c7",m,10.15,507,.84,1.24,.84,0,2,new Pe(.82,.31,1,8)),t("#465350",m,10.92,507,2.11,.14,2.11,0,2)}return h=>{u.rotation.z=.56+.148*h+.032*Math.sin(.61*h)}}function zT(i,t,e,n){let A=c=>{let u=[],d=[];for(let[x,h,m,M]of c){let U=u.length/3;for(let[E,C]of[[-.84,0],[-1,.24],[-.99,.72],[-.88,.93],[-.7,1],[.7,1],[.88,.93],[.99,.72],[1,.24],[.84,0]])u.push(h*E,m+C*(M-m),x);if(U)for(let E=0;E<10;E++){let C=U+E,b=U+(E+1)%10;d.push(C-10,C,b,b,b-10,C-10)}}let p=u.length/3-10;for(let x=1;x<9;x++)d.push(0,x,x+1,p,p+x+1,p+x);let f=new fe;return f.setAttribute("position",new Yt(u,3)),f.setIndex(d),f.computeVertexNormals(),f},a=A([[-3.87,1.32,.58,1.39],[-3.55,1.49,.49,1.57],[-2.31,1.57,.48,1.6],[2.37,1.58,.48,1.55],[3.69,1.5,.55,1.42],[3.96,1.28,.64,1.26]]),r=A([[-3.4,1.35,1.41,1.63],[-2.64,1.22,1.46,2.45],[-1.78,1.28,1.46,2.56],[.58,1.28,1.44,2.55],[1.22,1.27,1.42,2.34],[2.49,1.31,1.42,1.6]]),o=A([[-2.91,1.14,2.36,2.48],[-2.25,1.19,2.41,2.6],[.6,1.12,2.46,2.6],[1.08,1.1,2.34,2.46]]),s=new Pe(1,1,1,18).rotateZ(Math.PI/2);e.autoGlass=new qi({color:"#314952",specular:"#a2c4de",shininess:32});let l=[0,1,3,4,5,7].map(c=>[c,502+8*c,477+.41*Math.sin(c*39)]);l.push([0,581,1045],[3,581,1055],[1,581,1093]);for(let[c,u,d]of l){let p=c%3===1?1.06:.93,f=["#f3f0ea","#dadbd9","#bbb5a9","#354452"][c%4],x=(h,m,M,U,E,C,b,R=t)=>i(h,u+m,M,d+U,E,C,b,0,0,R);x(f,0,.054,0,1,1,1,a),x("autoGlass",0,.091+(1-p)*1.44,0,1,p,1,r),x(f,0,.096+(1-p)*1.44,0,1,p,1,o),x("#2f353b",0,.68,0,2.61,.31,7.55),x("#1e292e",0,1,3.96,1.38,.6,.08);for(let h of[-1,1]){for(let m of[-2.45,2.47])x("#242629",1.45*h,.692,m,.56,.38,.56,s),x("#adb2b7",1.64*h,.692,m,.37,.06,.37,s),x("#657078",1.68*h,.692,m,.16,.04,.16,s);x(f,1.26*h,1.98,-.54,.083,1.01,.159),x(f,1.52*h,1.74,1.59,.41,.25,.28),x("#d34439",1.09*h,1.28,-3.82,.51,.32,.17),x("#f5f4db",.98*h,1.19,3.935,.61,.217,.13);for(let m of[-1.6,.2])x("#bdbebb",1.54*h,1.35,m,.063,.076,.4)}for(let h=0;h<4;h++)x("#9c9fa4",0,.81+.135*h,4.017,1.32,.036,.04);x("#416186",0,.918,4.05,.67,.207,.038),n.push({x:u,z:d,w:1.66,d:3.99,a:0})}}var fa=[];function Up(i,t,e,n){for(let A=0;A<e;A++)for(let a=0;a<n;a++)fa.push([i+16.5+A*34,t+26+a*53])}for(let i of[655,770])for(let t of[1542,1668])Up(i,t,2,2);Up(818,39,6,3);Up(1139,364,4,3);function Ep(i){let t=i;t.save(),t.scale(t.canvas.width/33,t.canvas.height/52),t.translate(16.5,26),t.fillStyle="#438980",t.fillRect(-16.5,-26,33,52),t.fillStyle="#b85f4c",t.fillRect(-13.5,-24,27,48),t.lineWidth=.184,t.strokeStyle="#f9f6e7",t.strokeRect(-13.5,-24,27,48),t.beginPath(),t.moveTo(-13.5,0),t.lineTo(13.5,0),t.stroke(),t.beginPath(),t.arc(0,0,3.1,0,Math.PI*2),t.stroke();for(let e=0;e<2;e++){t.fillStyle="#47837e",t.fillRect(-4.3,-24,8.6,10.02),t.strokeRect(-4.3,-24,8.6,10.02),t.beginPath(),t.arc(0,-13.98,3.1,0,Math.PI),t.stroke(),t.setLineDash([.7,.48]),t.beginPath(),t.arc(0,-13.98,3.1,Math.PI,Math.PI*2),t.stroke(),t.setLineDash([]),t.beginPath(),t.moveTo(11.77,-24),t.arc(0,-21.14,11.94,.169,Math.PI-.169),t.lineTo(-11.77,-24),t.stroke(),t.beginPath(),t.arc(0,-21.14,2.09,0,Math.PI),t.stroke();for(let n of[-1,1])for(let A=0;A<4;A++)t.beginPath(),t.moveTo(n*4.3,-20.92+A*1.74),t.lineTo(n*4.68,-20.92+A*1.74),t.stroke();t.rotate(Math.PI)}t.restore()}function zh({part:i,box:t,canvas:e,tex:n,materials:A,obstacles:a,groups:r,images:o}){let s=e(660,1040);Ep(s);let l=n(s);A.acrylic=new ce({map:l,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),A.acrylic.onBeforeCompile=C=>{C.uniforms.dust={value:o.asphalt},C.fragmentShader=`uniform sampler2D dust;
`+C.fragmentShader.replace("#include <map_fragment>",`
   #include <map_fragment>
   float k=texture2D(dust,vMapUv*vec2(6.,9.)).r;
   float macro=texture2D(dust,vMapUv*.74).g;
   diffuseColor.rgb*=clamp(.51+1.32*k+.69*macro,.6,1.29);`)},A.backboard=new qi({color:13169919,transparent:!0,opacity:.54,shininess:93,depthWrite:!1});let c=e(256,128);c.strokeStyle="#fffdf6",c.lineWidth=3.4;for(let C=-60;C<315;C+=16){c.beginPath(),c.moveTo(C,0);for(let b=1;b<=5;b++)c.lineTo(C+(b%2?8:0),b*25.6);c.moveTo(C,0);for(let b=1;b<=5;b++)c.lineTo(C-(b%2?8:0),b*25.6);c.stroke()}A.netting=new ce({map:n(c),side:qe,alphaTest:.21});let u="#0b594b",d="#116c70",p="#f5f9ef",f="#dd4621",x=new Ki(.411,.036,7,36).rotateX(-Math.PI/2),h=new Pe(.39,.211,.73,24,1,!0),m=new He(33,52).rotateX(-Math.PI/2),M=new Be(.24,4.06,.27).rotateX(-.235),U=new Be(.116,.14,3.02).rotateX(.42),E=new Be(.08,1.2,.074).rotateX(-.62);for(let[C,b]of fa){i("acrylic",C,.163,b,1,1,1,0,0,m);for(let R of[-1,1]){let K=(T,g,I,S,O,F,tt,P=t)=>i(T,C+g,I,b+R*S,O,F,tt,R<0?Math.PI:0,0,P);a.push({x:C,z:b+R*25.14,w:.83,d:.81,a:0}),K(u,0,.39,25.09,1.54,.47,1.54),K(d,0,1.74,25.06,.93,2.97,.91),K(p,0,2.83,25.06,.954,.09,.927),K(u,0,4.26,25.12,.41,2.65,.44),K(u,0,5.57,23.63,.49,.32,3.46);for(let T of[-1,1])K(u,T*.246,3.32,25.67,1,1,1,M),K(u,T*.177,4.77,23.73,1,1,1,U),K(u,T*.182,6,22.39,1,1,1,E);K("backboard",0,5.98,22.07,3.27,2.06,.069);for(let T of[-1,1])K(p,T*1.632,5.98,22.07,.104,2.13,.119),K(p,0,5.98+T*1.024,22.07,3.34,.09,.127),K(p,T*.531,5.91,22.01,.075,.818,.044),K(p,0,5.91+T*.399,22.01,1.11,.081,.048);K(d,0,4.876,22.07,3.41,.148,.19),K(f,0,5.43,21.896,.276,.19,.318),K(f,0,5.47,21.337,1,1,1,x),K("netting",0,5.088,21.337,1,1,1,h)}}r[0].userData.baskets=fa.length*2}var Wh={"sky": "textures/sky.webp", "brick": "textures/brick.webp", "plaster": "textures/plaster.webp", "slab": "textures/slab.webp", "asphalt": "textures/asphalt.webp", "grass": "textures/grass.webp", "bark": "textures/bark.webp"};function Ph(i){let t=new Is,e={};for(let[n,A]of Object.entries(Wh)){let a=t.load(A,()=>{i.shadowMap.needsUpdate=!0});a.wrapS=nn,n!=="sky"&&(a.wrapT=nn),a.colorSpace=ri,a.anisotropy=n==="sky"?2:4,e[n]=a}return e}function Yh(i,t,e,n){i.material.onBeforeCompile=A=>{A.uniforms.grain={value:n},A.uniforms.seasonNow=e;for(let a of["grass","slab","asphalt"])A.uniforms[a]={value:t[a]};A.fragmentShader=`uniform sampler2D grass,slab,asphalt,grain;uniform float seasonNow;
`+A.fragmentShader.replace("#include <map_fragment>",`
   vec2 coord=vMapUv*vec2(1340.,2400.);
   vec4 base=texture2D(map,vMapUv);
   float grit=texture2D(grain,coord*.074).r;
   float macro=texture2D(grain,coord*.0017).r;
   float turf=smoothstep(.045,.133,base.g-base.r)*smoothstep(.055,.165,base.g-base.b);
   float concrete=smoothstep(.28,.58,base.r)*(1.-smoothstep(.115,.24,abs(base.g-base.r)));
   float street=(1.-smoothstep(.175,.33,base.r))*smoothstep(.054,.106,base.r)*(1.-smoothstep(.052,.11,abs(base.b-base.r)));
   vec2 tile=coord*vec2(.45,.29);
   vec2 line=abs(fract(tile-.5)-.5)/max(fwidth(tile),vec2(.014));
   float cut=(1.-smoothstep(.05,.61,min(line.x,line.y)))*(1.-smoothstep(.2,.97,fwidth(tile).y));
   float weight=texture2D(slab,coord*.0541).g;
   float paver=clamp(.731+weight*1.05+.109*grit+.029*sin(floor(tile.y)*1.19+floor(tile.x)*2.03)-.28*cut,.49,1.4);
   float road=texture2D(asphalt,coord*.174).g;
   float lawn=texture2D(grass,coord*.0224).g;
   vec3 color=base.rgb*(.52+.62*grit);
   color=mix(color,base.rgb*clamp(.376+road*3.34+.083*macro,.45,1.65),street);
   color=mix(color,base.rgb*paver,concrete);
   float broad=texture2D(grass,coord*.00447).r;
   color=mix(color,base.rgb*vec3(.82,.871,.71)*clamp(.425+1.53*lawn+.87*broad+.083*grit,.52,1.48),turf);
   if(seasonNow>2.5&&base.b>base.r&&base.b>.61)color=base.rgb*(.915+.10*grit);
   diffuseColor.rgb*=color;
  `)}}function Zh(i,t,e){i.bark.map=t.bark,i.bark.color.set("#d3c8b5");for(let n of["stone","brick","clay","sand"]){let A=i[n],a=A.onBeforeCompile,r=n==="brick"||n==="clay",o=n==="clay"?1:0;A.onBeforeCompile=s=>{a(s),s.uniforms.masonry={value:r?t.brick:t.plaster},s.uniforms.mottle={value:t.slab},s.uniforms.wallType={value:r?1+o:0},s.fragmentShader=`uniform sampler2D masonry,mottle;uniform float wallType;
`+s.fragmentShader.replace("#include <map_fragment>",`
    vec2 f=vMapUv*vec2(10.,5.);
    vec3 tile=texture2D(map,vMapUv).rgb;
    float grain=texture2D(mottle,f*.113).g;
    vec3 brick=texture2D(masonry,f*.227).rgb;
    vec3 body;
    if(wallType>.5){
     float k=dot(brick,vec3(.27,.57,.16));
     body=mix(tile,vec3(.279,.099,.066)+vec3(.57,.297,.239)*(k-.197),.78);
     body=mix(body,brick*vec3(.872,.613,.49),.19);
     if(wallType>1.5)body*=vec3(1.115,1.28,1.19);
     body*=.887+.48*grain;
    }else{
     float b=texture2D(masonry,f*vec2(.155,.191)).r;
     body=tile*(.619+1.57*b+.492*grain);
    }
    diffuseColor.rgb*=max(body,vec3(.024));
   `)}}for(let n=0;n<6;n++){let A=i["window"+n],a=A.onBeforeCompile;A.onBeforeCompile=r=>{a(r),r.uniforms.cloudMap={value:t.sky},r.fragmentShader=`uniform sampler2D cloudMap;
`+r.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 gaze=normalize(vViewPosition);
    vec3 dir=inverseTransformDirection(reflect(-gaze,normal),viewMatrix);
    vec2 uvSky=vec2(.192+atan(dir.z,dir.x)*.159155,.5+asin(clamp(dir.y,-1.,1.))*.31831);
    vec3 skyCol=texture2D(cloudMap,uvSky).rgb;
    float rim=pow(1.-abs(dot(normal,gaze)),3.);
    outgoingLight=mix(outgoingLight,skyCol*vec3(.64,.78,.89),(.113+.364*rim)*(1.-isNight)*frame);
    #include <opaque_fragment>`)}}}function Xh(i,t){let n=i(768,768),A=i(768,768),a=i(768,768),r=874689;function o(){return(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296}let s=Math.PI;function l(u,d,p,f,x,h){let m=u+f*Math.sin(p),M=d-f*Math.cos(p);if(A.lineCap="round",A.lineWidth=x,A.strokeStyle=h>2?"#584c3e":"#6f6252",A.beginPath(),A.moveTo(u,d),A.quadraticCurveTo(.5*(u+m)+2*o(),(d+M)*.5-4,m,M),A.stroke(),h){if(h===1&&o()<.43)return;l(m,M,p*.83+.54*o()-.24,f*(.752+o()*.1),x*.693,h-1);for(let U of[-1,1])l(m,M,p*.74+U*(.39+.68*o()),f*(.525+.262*o()),x*.569,h-1)}else{let U=179+40*o()+(350-M)*.21;for(let E=0;E<15;E++){let C=o()*s*2,b=o()**.59*51,R=m+Math.cos(C)*b,K=M+Math.sin(C)*b*.82,T=o()*2.9,g=Math.min(255,Math.floor(U+62*o()-35-(K-M)*1.22));n.fillStyle="rgb("+g+","+g+","+g+")",n.beginPath(),n.ellipse(R,K,3+o()*7,1.7+o()*3,T,0,s*2),n.fill()}}}for(let u=-3;u<=3;u++)l(384,569-o()*40,.53*u,u===0?110:81+o()*19,4.5,5);for(let u of[-1,1])l(384,572,u*1.74,77,3.5,5);for(let u=0;u<351;u++){let d=o()*s*2,p=o()**.68*(.9+.068*Math.sin(d*7)+.046*Math.sin(d*12)+.05*o()),f=384+Math.cos(d)*p*292,x=388+Math.sin(d)*p*249,h=159+63*o()+(384-x)*.25;for(let m=0;m<21;m++){let M=f+o()*66-33,U=x+o()*45-21,E=h+(x-U)*1.4;a.fillStyle="rgb("+E+","+E+","+E+")",a.beginPath(),a.ellipse(M,U,4+o()*10,2+o()*5,o()*s,0,s*2),a.fill()}}n.globalCompositeOperation="destination-over",n.drawImage(A.canvas,0,0);let c=[n,a,A].map(u=>t(u));for(let u of c)u.anisotropy=2;return c}function Dh(i){i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`
  mat3 basis=mat3(instanceMatrix);
  vec3 anchor=instanceMatrix[3].xyz;
  vec3 toEye=normalize(cameraPosition-anchor+vec3(.0001));
  vec3 tangent=normalize(vec3(toEye.z+.00001,0.,-toEye.x));
  vec3 up=cross(toEye,tangent);
  float roll=.38*basis[0].x/length(basis[0]);
  float sn=sin(roll),cs=cos(roll);
  mat3 axis=mat3(tangent*cs+up*sn,up*cs-tangent*sn,toEye);
  vec3 branchScale=vec3(length(basis[0]),length(basis[1]),length(basis[2]));
  vec3 transformed=transpose(basis)*(axis*(position*branchScale))/(branchScale*branchScale);
 `).replace("#include <project_vertex>",`
  #include <project_vertex>
  #if !defined(FLAT_SHADED) && defined(LAMBERT)
   vec3 sunward=normalize(axis*vec3(position.xy*1.72,.38)+vec3(0.,.55,0.));
   vNormal=normalize(normalMatrix*sunward);
  #endif
 `)}var ao=[["\u5546\u4E18\u5B66\u9662 \xB7 \u5168\u666F",6,[791,1220,4,1515,.69,.71],[854,1185,12,1030,1.05,.55]],["\u4E1C\u95E8 \xB7 \u5F27\u5F62\u95E8\u697C",5,[1321,1200,13,164,1.89,.11],[1317,1201,15,111,1.425,.31]],["\u65B0\u4E3B\u697C \xB7 \u65D7\u53F0",6,[1036,1200,17,214,1.72,.252],[1041,1200,18,88,1.43,.132]],["\u4F53\u80B2\u9986 \xB7 \u5E7F\u573A",5,[1207,767,10,242,-.26,.67],[1222,774,11,126,.31,.34]],["\u53CC\u521B\u697C \xB7 \u5546\u4E1A\u8857",5,[632,772,14,210,.64,.591],[625,766,15,153,.913,.26]],["H \u81F3 K \u5EA7 \xB7 \u8FDE\u5ECA",5,[968,952,15,453,-.8,1.133],[1011,895,18,339,-.257,.832]],["\u5B54\u96C0\u5C9B \xB7 \u56FE\u4E66\u9986",6,[856,1171,16,249,-1.929,.405],[858,1190,17,153,-1.41,.12]],["\u5357\u7530\u5F84\u573A \xB7 \u897F\u770B\u53F0",6,[548,1607,5,473,.72,.957],[506,1620,10,243,1.64,.399]],["\u8001\u4E3B\u697C \xB7 \u5357\u95E8",5,[578,2210,13,179,-.28,.39],[578,2194,15,121,.206,.186]],["\u6559\u5B66\u533A \xB7 \u73AF\u6E56\u697C\u7FA4",6,[1034,1384,8,584,1.038,.897],[983,1157,4,1102,1.65,.78]],["\u5546\u4E18\u5B66\u9662 \xB7 \u8FDC\u773A",6,[731,1257,16,1409,.412,.501],[705,1220,14,1980,.12,.733]]],Bn=0;for(let i of ao)i.push(Bn),Bn+=i[1];function Hh(i,t){let e=ao.findLastIndex(x=>x[4]<=i);e<0&&(e=0);let[n,A,a,r,o]=ao[e],s=Math.min(1,Math.max(0,(i-o)/A));s=.64*s+.36*s*s*(3-2*s);let[l,c,u,d,p,f]=a.map((x,h)=>x+(r[h]-x)*s);return d*=Math.max(1,Math.min(1.95,Math.pow(1.29/t,.69))),{x:l,z:c,h:u,d,a:p,b:f,index:e,name:n}}function _h(i,t){let e=x=>document.getElementById(x),n=e("flightPanel"),A=e("chapter"),a=e("seek"),r={active:!1,time:0,speed:1,paused:!1},o=-1,s,l=x=>Math.floor(x/60)+":"+("0"+Math.floor(x%60)).slice(-2);ao.forEach(([x,,,,h],m)=>A.add(new Option(String(m+1).padStart(2,"0")+"  "+x,h))),a.max=Bn;function c(){let x=ao.findLastIndex(h=>h[4]<=r.time);x!==o&&(A.selectedIndex=x,o=x),e("timing").textContent=l(r.time)+" / "+l(Bn),a.value=r.time,a.style.setProperty("--position",100*r.time/Bn+"%"),e("pauseFlight").textContent=r.paused?r.time>=Bn?"\u91CD\u64AD":"\u64AD\u653E":"\u6682\u505C"}function u(){clearTimeout(s),n.hidden=!0,document.body.classList.add("cleanFlight")}function d(){clearTimeout(s),n.hidden=!1,document.body.classList.remove("cleanFlight"),!r.paused&&!n.matches(":hover")&&!n.contains(document.activeElement)&&(s=setTimeout(u,3800))}function p(){r.time>=Bn?(r.time=0,r.paused=!1):r.paused=!r.paused,d(),c()}function f(){r.active&&(r.active=!1,u(),document.body.classList.remove("flying","cleanFlight"),t())}return e("drone").onclick=()=>{i(),r.active=!0,r.paused=!1,r.time=0,document.body.classList.add("flying"),c(),d()},e("endFlight").onclick=f,e("clean").onclick=u,e("pauseFlight").onclick=p,e("flightSpeed").onchange=x=>{r.speed=+x.target.value},A.onchange=()=>{r.time=+A.value,c(),d()},a.oninput=()=>{r.time=+a.value,c(),d()},n.onpointerenter=()=>clearTimeout(s),n.onpointerleave=()=>{r.paused||(s=setTimeout(u,3500))},document.addEventListener("keydown",x=>{r.active&&(x.code==="Escape"?(x.preventDefault(),f()):x.code==="KeyH"?n.hidden?d():u():x.code==="Space"&&x.target.tagName!=="SELECT"?(x.preventDefault(),p()):x.target.tagName!=="SELECT"&&x.target!==a&&["ArrowRight","ArrowLeft"].includes(x.code)&&(x.preventDefault(),r.time=Math.max(0,Math.min(Bn,r.time+(x.code==="ArrowRight"?3:-3))),d(),c()),x.stopImmediatePropagation())},!0),r.tap=()=>n.hidden?d():u(),r.tick=x=>{!r.paused&&!document.hidden&&(r.time=Math.min(Bn,r.time+x*r.speed),r.time===Bn&&(r.paused=!0,d()),n.hidden||c())},r}var{sin:ha,cos:$h,PI:ro}=Math;function Mp(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));let A=new vn(n);return A.colorSpace=ri,A.anisotropy=4,A}function tm(i){let t="#ffdf29";function e(o,s,l,c,u){o.beginPath();for(let d=0;d<10;d++){let p=u+d*ro/5,f=d%2?c*.382:c;o.lineTo(s+f*$h(p),l+f*ha(p))}o.closePath(),o.fillStyle=t,o.fill()}let n=Mp(900,600,o=>{o.fillStyle="#ed1624",o.fillRect(0,0,900,600),e(o,150,150,90,-ro/2);for(let[s,l]of[[10,2],[12,4],[12,7],[10,9]])e(o,s*30,l*30,30,Math.atan2(5-l,5-s))}),A=Mp(900,600,o=>{o.fillStyle="#1c4490",o.fillRect(0,0,900,600),o.fillStyle="#f8fafb",o.beginPath(),o.moveTo(0,255),o.quadraticCurveTo(275,577,900,390),o.lineTo(900,600),o.lineTo(0,600),o.fill(),o.fillStyle="#dc3635",o.beginPath(),o.moveTo(0,245),o.quadraticCurveTo(240,490,720,424),o.quadraticCurveTo(240,550,0,310),o.fill(),o.fillStyle="#ffefba",o.font="bold 137px KaiTi,serif",o.fillText("\u5546\u4E18\u5B66\u9662",101,221),o.fillStyle="white",o.font="600 32px Georgia,serif",o.fillText("SHANGQIU  UNIVERSITY",117,300)}),a=[];function r(o,s,l,c,u,d,p){let f=new He(1,1,34,12),x=new ee(f,new ce({map:d?n:A,side:qe,emissive:1444619}));x.position.set(o,s,l),x.rotation.y=u,x.frustumCulled=!1,i.add(x),a.push({geo:f,width:c,phase:p})}for(let o=-1;o<=1;o++)r(1065,o?24.4:26.2,1200+o*7.8,o?6.55:7.45,ro/2,!o,o*1.16);return r(597,25.55,2234,6.9,0,!0,0),o=>{if(i.visible)for(let{geo:s,width:l,phase:c}of a){let{uv:u,position:d}=s.attributes,p=ha(o*1.7+c);for(let f=0;f<d.count;f++){let x=u.getX(f),h=1-u.getY(f),m=8.9*x-o*4.67+.73*h+c,M=x*(.72+.18*p);d.setXYZ(f,x*l*(.93+.02*ha(m)),-h*l*2/3-x*(.47-.16*p)+M*(.22*ha(m)+.1*$h(2*m)),M*(1.28*ha(m)+.36*ha(m*2.12-.94*h)+.83*ha(o*1.54+c))+.14*x)}d.needsUpdate=!0,s.computeVertexNormals()}}}function em(i,t,e){let n=4950,A=new fe,a=new Float32Array(n*3);for(let c=0;c<a.length;c++)a[c]=Math.random();A.setAttribute("position",new Ye(a,3));let r={value:0},o={value:1},s={value:1},l=new ms(A,new Ti({uniforms:{time:r,pixel:o,radius:s,night:t,season:e},vertexShader:`
   uniform float time,pixel,radius,night,season;
   varying float a,alpha,kind;
   void main(){
    float r=position.z;kind=r;
    bool snow=season>2.5, summer=abs(season-1.)<.5;
    float speed=snow?2.6:1.56;
    float v=time*speed*(.71+.57*r);
    float span=110.*radius;

    vec3 pos=position*vec3(span,50.*radius,span);
    pos.x+=v*.52+sin(v*.89+39.*r)*(snow?.47:2.2);
    pos.z+=cos(v+18.*r)*(snow?.46:1.59);
    pos.y-=v;
    pos.xz=mod(pos.xz-cameraPosition.xz+span*.5,span)-span*.5+cameraPosition.xz;
    pos.y=mod(pos.y,50.*radius)+.33+max(0.,cameraPosition.y-33.*radius);
    if(summer)pos.y=1.2+6.*r+sin(v*.56+r*50.);
    vec4 view=viewMatrix*vec4(pos,1.);
    float d=-view.z;
    gl_Position=projectionMatrix*view;
    a=8.*r+v*(snow?.2:1.54);
    alpha=smoothstep(.6,4.,d)*(1.-smoothstep(.27*span,.51*span,d));
    float size=snow?.17:(summer?.255:(season>1.5?.416:.242));
    gl_PointSize=clamp(size*pixel*radius*(.63+.68*r)/max(1.,d),1.4,snow?9.:27.);
   }`,fragmentShader:`
   uniform float season,night;
   varying float a,alpha,kind;
   void main(){
    vec2 p=gl_PointCoord*2.-1.;
    vec3 c=vec3(.95,.975,1.);
    float k=alpha;
    if(season>2.5){
     k*=.9*(1.-smoothstep(.25,1.,length(p)));
    }else if(season>0.5&&season<1.5){
     c=night>.5?vec3(1.,.87,.21):vec3(.99,1.,.68);
     k*=(.64+.35*sin(a*2.))*(1.-smoothstep(.1,1.,length(p)));
    }else{
     p=mat2(cos(a),sin(a),-sin(a),cos(a))*p;
     p.x/=max(.17,abs(cos(a*.79)));
     float edge=season<.5?length(p*vec2(1.33,1.)):abs(p.x)*1.39+pow(abs(p.y),1.54);
     k*=1.-smoothstep(.77,.98,edge);
     c=season<.5?mix(vec3(1.,.36,.54),vec3(1.,.94,.85),kind):mix(vec3(.86,.085,.018),vec3(1.,.75,.053),kind);
     if(abs(p.x)<.029)c*=.52;
    }
    gl_FragColor=vec4(c*(1.-night*.22),k);
    #include <colorspace_fragment>
   }`,transparent:!0,depthWrite:!1}));return l.frustumCulled=!1,l.renderOrder=9,i.add(l),(c,u,d)=>{s.value=Math.min(9,Math.max(1,u.position.y/32)),r.value=c,o.value=d/(2*Math.tan(u.fov*ro/360)),l.visible=u.position.y<850,A.setDrawRange(0,[865,t.value?260:0,1100,n][e.value])}}function im(i,t){let e=new oi;i.add(e);let n=Mp(128,128,A=>{let a=A.createRadialGradient(64,64,0,64,64,64);for(let[r,o]of[[0,1],[.09,.88],[.23,.32],[.5,.11],[1,0]])a.addColorStop(r,"rgba(255,255,255,"+o+")");A.fillStyle=a,A.fillRect(0,0,128,128)});for(let A of[!0,!1]){let a=new Ci({color:A?16760425:16768151,map:n,blending:es,transparent:!0,opacity:A?.52:1,depthWrite:!1,fog:!0}),r=new He(A?37:11,A?37:11);A?r.rotateX(-ro/2):a.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <project_vertex>",`
    vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
    mvPosition.xyz+=vec3(transformed.xy*clamp(-mvPosition.z/230.,1.,4.),1.);
    gl_Position=projectionMatrix*mvPosition;`)};let o=new aA(r,a,t.length);t.forEach(([s,l],c)=>o.setMatrixAt(c,new de().makeTranslation(s,A?.36:11.83,l))),e.add(o)}return e}function nm(i,t){i.onBeforeCompile=e=>{e.uniforms.isNight=t,e.vertexShader=`varying vec2 seedWindow;
`+e.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vec3 pt=instanceMatrix[3].xyz;
   seedWindow=fract(sin(vec2(dot(floor(pt*.039),vec3(11.46,31.42,18.33)),dot(pt,vec3(3.73,1.85,7.31))))*2431.54);`),e.fragmentShader=`uniform float isNight; varying vec2 seedWindow;
`+e.fragmentShader.replace("#include <emissivemap_fragment>",`
   #include <emissivemap_fragment>
   float lamp=step(.46+seedWindow.x*.39,seedWindow.y)*isNight;
   vec2 uvW=fract(vMapUv);
   float frame=step(.093,fract(uvW.x*3.))*step(.031,uvW.y)*step(.056,abs(uvW.y-.756))*step(uvW.y,.932);
   vec3 light=mix(vec3(1.,.51,.19),vec3(1.,.87,.63),fract(seedWindow.x*4.));
   totalEmissiveRadiance+=lamp*frame*light*(.42+.57*uvW.y)*(.8+.2*sin(uvW.x*19.));`)}}var oo=new w;function un(i,t,e,n,A,a){let r=2*Math.PI*A/4,o=Math.max(a-2*A,0),s=Math.PI/4;oo.copy(t),oo[n]=0,oo.normalize();let l=.5*r/(r+o),c=1-oo.angleTo(i)/s;return Math.sign(oo[e])===1?c*l:o/(r+o)+l+l*(1-c)}var tl=class extends Be{constructor(t=1,e=1,n=1,A=2,a=.1){if(A=A*2+1,a=Math.min(t/2,e/2,n/2,a),super(1,1,1,A,A,A),A===1)return;let r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;let o=new w,s=new w,l=new w(t,e,n).divideScalar(2).subScalar(a),c=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=c.length/6,f=new w,x=.5/A;for(let h=0,m=0;h<c.length;h+=3,m+=2)switch(o.fromArray(c,h),s.copy(o),s.x-=Math.sign(s.x)*x,s.y-=Math.sign(s.y)*x,s.z-=Math.sign(s.z)*x,s.normalize(),c[h+0]=l.x*Math.sign(o.x)+s.x*a,c[h+1]=l.y*Math.sign(o.y)+s.y*a,c[h+2]=l.z*Math.sign(o.z)+s.z*a,u[h+0]=s.x,u[h+1]=s.y,u[h+2]=s.z,Math.floor(h/p)){case 0:f.set(1,0,0),d[m+0]=un(f,s,"z","y",a,n),d[m+1]=1-un(f,s,"y","z",a,e);break;case 1:f.set(-1,0,0),d[m+0]=1-un(f,s,"z","y",a,n),d[m+1]=1-un(f,s,"y","z",a,e);break;case 2:f.set(0,1,0),d[m+0]=1-un(f,s,"x","z",a,t),d[m+1]=un(f,s,"z","x",a,n);break;case 3:f.set(0,-1,0),d[m+0]=1-un(f,s,"x","z",a,t),d[m+1]=1-un(f,s,"z","x",a,n);break;case 4:f.set(0,0,1),d[m+0]=1-un(f,s,"x","y",a,t),d[m+1]=1-un(f,s,"y","x",a,e);break;case 5:f.set(0,0,-1),d[m+0]=un(f,s,"x","y",a,t),d[m+1]=1-un(f,s,"y","x",a,e);break}}};var{sin:vi,cos:sA,PI:Rn}=Math,so=w;var Am="#28243a",cr="#fffaf2";var WT="#fcc369",Sp=new ce({vertexColors:!0,side:qe}),am={value:0};Sp.onBeforeCompile=i=>{i.uniforms.bounce=am,i.fragmentShader=`uniform float bounce;
`+i.fragmentShader.replace("#include <emissivemap_fragment>",`
  #include <emissivemap_fragment>
  totalEmissiveRadiance+=diffuseColor.rgb*bounce;
 `)};var Qn=(i,t=0,e=0,n=0)=>{let A=new oi;return A.position.set(t,e,n),i.add(A),A};function Tp(i,t=!1,e=0,n=!1){let A=new oi,a=Qn(A,0,1.55),r=Qn(a,0,.12),o=Qn(r,0,1.292,-.048),s=(i?["#fff0dc","#cb6472","#7088a6","#ffd481"]:["#3475c3","#397869","#cf814b","#475282"])[e],l=i?"#983950":"#142e56",c=i?"#493238":"#22242d",u=i?"#624242":"#35373d",d=i?"#6a392f":"#19304a",p=i?"#391f36":"#161831",f=[],x=new Map,h=t?7:18;function m(W,pt,ht,ft,Y,ot,mt=1,st=1,$=1,lt=0,St=0,Jt=0){ht.index&&(ht=ht.toNonIndexed()),ht.scale(mt,st,$).rotateX(lt).rotateY(St).rotateZ(Jt).translate(ft,Y,ot),ht.deleteAttribute("uv");let N=new Pt(pt),j=new Float32Array(ht.attributes.position.count*3);for(let q=0;q<j.length;q+=3)N.toArray(j,q);ht.setAttribute("color",new Ye(j,3)),x.has(W)||x.set(W,[]),x.get(W).push(ht)}function M(W,pt,ht,ft,Y,...ot){m(W,pt,new Si(1,h,t?5:12),ht,ft,Y,...ot)}function U(W,pt,ht,ft,Y,ot,mt,st,$=.04){m(W,pt,t?new Be(ot,mt,st):new tl(ot,mt,st,1,$),ht,ft,Y)}function E(W,pt,ht,ft,Y,ot,mt,st,$=1,lt=0){m(W,pt,new Pe(ot,mt,st,h),ht,ft,Y,1,1,$,0,0,lt)}function C(W,pt,ht,...ft){t||m(W,pt,new sn(new Qi(ft.map(Y=>new so(...Y))),10,ht,5),0,0,0)}function b(W,pt,ht,ft,Y,ot,mt){let st=[],$=[],lt=t?4:10,St=t?4:10,Jt=new Ha(...[ht,ft,Y].map(j=>new so(...j)));for(let j=0;j<=lt;j++){let q=j/lt,D=Jt.getPoint(q),v=Math.pow(1-q,.64)*(.72+1.05*vi(q*Rn));for(let k=0;k<St;k++){let Q=j*St+k,it=j*St+(k+1)%St,X=k*2*Rn/St;st.push(D.x+ot*v*sA(X),D.y,D.z+mt*v*vi(X)),j<lt&&$.push(Q,Q+St,it,it,Q+St,it+St)}}let N=new fe;N.setAttribute("position",new Yt(st,3)),N.setIndex($),N.computeVertexNormals(),m(W,pt,N,0,0,0)}let R=i?e===2?"#aaa69c":"#3e4a63":e===1?"#777669":"#273448",K=i?["#f2dfd0","#91748a","#5d7e98","#e8b887"][e]:["#456594","#4b756a","#864832","#505669"][e],T=i?"#51312b":"#22212a",g=i?"#8b5549":"#314875";function I(W,pt,ht,ft=0,Y=0){let ot=[],mt=[],st=t?8:20;for(let lt=0;lt<ht.length;lt++){let[St,Jt,N,j=0,q=0]=ht[lt];for(let D=0;D<st;D++){let v=2*Rn*D/st,k=lt*st+D,Q=lt*st+(D+1)%st;ot.push(ft+q+vi(v)*Jt,St,Y+j+sA(v)*N),lt&&mt.push(k-st,Q-st,Q,Q,k,k-st)}}let $=new fe;$.setAttribute("position",new Yt(ot,3)),$.setIndex(mt),$.computeVertexNormals(),m(W,pt,$,0,0,0)}function S(W,pt,ht,ft,Y){let ot=new so(...ht),mt=new so(...ft),st=mt.clone().sub(ot),$=mt.clone().lerp(ot,.5),lt=new Pe(Y,Y,st.length(),t?6:10);lt.applyQuaternion(new An().setFromUnitVectors(new so(0,1,0),st.normalize())),m(W,pt,lt,...$.toArray())}let O=["#eab598","#dfac90","#c88e71","#f2c8a3"][e];I(o,O,[[-.266,.04,.058,-.114],[-.245,.098,.115,-.08],[-.18,.152,.164,-.043],[-.116,.187,.192,-.022],[-.062,.202,.208,-.006],[.008,.2,.212],[.09,.206,.219],[.17,.183,.209],[.246,.109,.152],[.276,.014,.013]]),M(o,O,0,-.081,-.211,.028,.051,.035,-.27),M(o,O,0,-.111,-.232,.033,.021,.025);for(let W of[-1,1])M(o,O,.198*W,-.064,0,.032,.066,.037,-.22),M(o,"#f5ece4",W*.083,-.036,-.194,.045,.018,.013,0,-.403*W),M(o,"#32252a",W*.083,-.035,-.205,.017,.017,.009,0,-W*.39),t||(M(o,"#fff9ed",W*.083-.006,-.031,-.214,.0045,.004,.003),C(o,T,.005,[W*.041,-.034,-.214],[W*.084,-.018,-.207],[W*.124,-.031,-.17]),C(o,T,.009,[W*.038,.006,-.211],[W*.097,.023,-.19],[W*.143,.012,-.156]),M(o,"#c8866c",W*.205,-.068,-.018,.017,.042,.019));C(o,i?"#ac534b":"#9e5d4f",.008,[-.059,-.161,-.193],[0,-.171,-.207],[.059,-.161,-.193]),M(o,T,0,.063,.066,.221,.248,.204),M(o,c,0,.177,0,.23,.161,.253);for(let W of[-1,1])M(o,T,W*.199,.064,-.035,.044,.137,.138,.17),b(o,c,[W*.14,.229,-.142],[W*.229,.172,-.122],[W*.196,i?-.208:-.092,-.093],.04,.043);for(let W=-3;W<=3;W++){let pt=W*.046;b(o,W%3?c:u,[pt-.035,.287,-.092],[pt+.05,.219,-.263+Math.abs(pt)*.44],[pt+.051,(i?.115:.053)+.047*sA(W*2),-.213+Math.abs(pt)*.3],.057,.033)}let F=Qn(o,0,.108,.214);if(i?(M(F,T,0,.04,.062,.12,.123,.115),M(F,"#ba7561",0,.043,.125,.117,.098,.045),b(F,c,[0,.093,.14],[.114,.032,.349],[.071,-.628,.295],.132,.099),b(F,T,[-.052,.085,.142],[-.12,-.05,.239],[-.081,-.544,.324],.071,.093)):M(o,c,-.054,.219,-.032,.19,.124,.212,.09,0,-.14),E(r,O,0,1.046,-.017,.111,.139,.336),I(r,K,[[-.033,0,0],[0,.345,.22],[.088,.355,.222],[.31,.31,.194],[.56,.336,.205],[.762,i?.345:.388,.225,-.028],[.914,i?.37:.425,.194],[.991,.297,.158],[1.036,.174,.132],[1.04,0,0]]),M(r,cr,0,.963,-.123,.166,.113,.053),C(r,cr,.015,[0,.932,-.177],[0,.791,-.255],[0,.46,-.202],[0,.035,-.223]),!t)for(let W of[-1,1])C(r,g,.008,[W*.126,.234,-.19],[W*.274,.364,-.112]),C(r,cr,.017,[W*.145,1.024,-.055],[W*.154,.936,-.172],[W*.101,.828,-.239]),W===-1&&U(r,cr,-.189,.741,-.226,.09,.048,.019);if(!t||e!==1){U(r,d,0,.57,.245,.571,.77,.348,.12),U(r,i?"#995b48":"#3e5166",0,.384,.415,.457,.293,.111,.061),U(r,"#dbbc8e",0,.769,.418,.129,.073,.026),U(r,WT,.132,.51,.476,.016,.057,.016);for(let W of[-1,1])C(r,d,.039,[W*.25,.366,.213],[W*.294,.458,-.104],[W*.27,.84,-.172],[W*.252,1.018,-.013],[W*.25,.872,.245])}I(a,R,[[-.17,.177,.112],[-.076,.33,.199],[.099,.323,.203],[.153,.267,.177]]);for(let W of[-1,1]){let pt=Qn(a,W*.169,0,0),ht=Qn(pt,0,-.84,0),ft=Qn(r,W*(i?.361:.406),.896,0),Y=Qn(ft,0,-.606,0);if(f.push({leg:pt,knee:ht,arm:ft,elbow:Y,side:W}),I(pt,R,[[-.877,.109,.108],[-.78,.126,.137],[-.644,.132,.122],[-.36,.147,.166],[-.183,.16,.191],[0,.156,.165],[.091,.118,.104]]),M(ht,R,0,0,0,.127,.123,.128),I(ht,R,[[-.816,.102,.101],[-.779,.112,.126],[-.681,.093,.107],[-.31,.126,.135,.024],[-.192,.121,.137,.013],[0,.118,.12]]),M(ht,cr,0,-.883,-.069,.119,.124,.235,-.14),U(ht,"#d3d7da",0,-.961,-.076,.245,.069,.459,.032),U(ht,g,0,-.853,.098,.195,.077,.056),C(ht,g,.014,[W*.114,-.892,-.006],[W*.121,-.913,-.09],[W*.098,-.908,-.183]),M(ft,K,0,-.043,0,.127,.135,.147),E(ft,K,0,-.323,0,.126,.101,.563),M(Y,K,0,0,0,.103,.104,.107),E(Y,K,0,-.227,0,.104,.075,.46),E(Y,g,0,-.46,0,.082,.081,.097),M(Y,O,0,-.61,0,.058,.147,.09,.072),!t){M(Y,O,-W*.049,-.599,-.069,.031,.094,.031,.39);for(let ot=0;ot<4;ot++)M(Y,O,0,-.701,.05-ot*.036,.037,.078,.018);C(ft,cr,.011,[W*.12,-.04,0],[W*.112,-.331,0],[W*.099,-.592,0])}}let P=[],At;if(n){let W="#3d4954",pt="#b7bbc0",ht=e?"#1b8995":"#de8939";for(let $ of[-1,1]){let lt=Qn(A,0,.663,$*1.043);P.push(lt),m(lt,"#28323b",new Ki(.612,.049,6,32),0,0,0,1,1,1,0,Rn/2),m(lt,pt,new Ki(.564,.02,4,32),0,0,0,1,1,1,0,Rn/2);for(let St=0;St<9;St++)S(lt,pt,[0,-.55*sA(St*Rn/9),-.55*vi(St*Rn/9)],[0,.55*sA(St*Rn/9),.55*vi(St*Rn/9)],.0075)}let ft=[0,.665,1.043],Y=[0,.736,-.165],ot=[0,1.839,.215],mt=[0,1.731,-.871],st=[0,.663,-1.043];for(let[$,lt]of[[ft,Y],[Y,ot],[ot,ft],[Y,mt],[mt,st],[ot,mt]])S(A,ht,$,lt,.043);U(A,Am,0,1.88,.215,.268,.105,.421),S(A,W,mt,[0,2.164,-1.016],.041),S(A,W,[-.51,2.164,-1.016],[.51,2.164,-1.016],.037),At=Qn(A,0,Y[1],Y[2]);for(let $ of[-1,1])S(At,W,[$*.151,0,0],[$*.151,$*.307,0],.034),S(At,Am,[$*.127,$*.307,0],[$*.289,$*.307,0],.043)}let L=[];for(let[W,pt]of x){let ht=new ee(bn(pt),Sp);W.add(ht),L.push(ht)}x.clear();function ct(W,pt,ht,ft=0){let Y=vi(pt)*ht;if(a.position.set(0,n?2.013:1.835+.061*Math.abs(Y)+.006*vi(W*2),n?.206:0),a.rotation.y=n?0:.086*Y,r.rotation.set(n?-.414:-.057*ht,n?0:-.176*Y,.027*Y),o.rotation.set(n?.347:.045*ht+.014*sA(W*3),.056*Y+.096*vi(W*1.5)*(1-ht),-.024*vi(W*2)),F.rotation.set(.08+.096*ht*vi(pt*2),0,.079*vi(W*2)+.132*Y),n){At.rotation.x=-ft/1.33;for(let ot of P)ot.rotation.x=-ft/.661}for(let{leg:ot,knee:mt,arm:st,elbow:$,side:lt}of f)if(n){let St=-.165+lt*.307*vi(At.rotation.x)+.094-.206,Jt=2.013-(.736+lt*.307*sA(At.rotation.x)+.145),N=Math.acos(gn.clamp(Math.hypot(St,Jt)/1.68,0,1));ot.rotation.x=Math.atan2(-St,Jt)+N,mt.rotation.x=-2*N,st.rotation.set(.937,0,.02*lt),$.rotation.x=.621}else ot.rotation.x=lt*Y*.432+.073*ht,mt.rotation.x=-.033-.638*ht*Math.max(0,sA(pt)*lt),st.rotation.set(-lt*Y*.41-.087,0,lt*(.087+.017*vi(W*1.7))),$.rotation.x=.19+.178*ht*(1-lt*Y)}return ct(0,0,0),{root:A,pieces:L,pose:ct}}function rm(){let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"#101525b0"),e.addColorStop(1,"#10152500"),t.fillStyle=e,t.fillRect(0,0,64,64),new Ci({map:new vn(i),transparent:!0,depthWrite:!1})}var om=new He(2.48,1.54).rotateX(-Math.PI/2);function sm(){let i=new oi,t=[Tp(!1),Tp(!0)],e=0,n=0,A=0,a=new ee(om,rm());return i.add(a),t.forEach(({root:r},o)=>{i.add(r),r.visible=!o,r.scale.setScalar(o?.967:1)}),{root:i,light(r){am.value=r*.32},choose(r){e=r,t.forEach((o,s)=>o.root.visible=s===r)},animate(r,o,s,l,c){s>1e-4&&(A+=Math.min(.97,s*1.12)),n+=((s>1e-4?1:0)-n)*(1-Math.exp(-o*14)),i.rotation.y+=Math.atan2(vi(l-i.rotation.y),sA(l-i.rotation.y))*(1-Math.exp(-o*13)),i.position.y=c+.018,t[e].pose(r,A,n)}}}function lm(i,t,e){let n=[],A=new Ze,a=rm();for(let l=0;l<10;l++){let c=Tp(l%2===1,!0,(l>>1)%4,l>=8),u=[...c.pieces.map(d=>d.geometry),om].map((d,p)=>{let f=new aA(d,p===c.pieces.length?a:Sp,32);return f.instanceMatrix.setUsage(Hf),f.frustumCulled=!1,f.count=0,i.add(f),f});n.push({...c,meshes:u})}let r=[],o=714,s=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296;for(let[l,c,u]of t){let d=c.x-l.x,p=c.z-l.z,f=Math.hypot(d,p);if(u<6||f<37||l.x<442&&l.z>1400)continue;d/=f,p/=f;let x=Math.ceil(f/38)+(l.z>2200||l.x===1045||l.x===774?2:0);for(let h=0;h<x;h++){let m=(h%2?1:-1)*(u*.5-.62-s()*1.34),M=l.x-p*m,U=l.z+d*m,E=!0;for(let C=7;C<f-6;C+=3)if(e(M+d*C,U+p*C,.93)){E=!1;break}E&&r.push({u:M,v:U,x:d,z:p,L:f-14,offset:(h+s())/x+(s()<.5?1:0),rate:1.94+s()*1.5,outfit:n[r.length%8],size:.9+s()*.128})}if(u>=10&&f>=72){let h=Math.ceil(f/158);for(let m=0;m<h;m++)r.push({u:l.x,v:l.z,x:d,z:p,L:f-14,offset:(m+s())/h+(s()<.5?1:0),rate:6.4+s()*2.19,outfit:n[8+r.length%2],size:.96+s()*.07,bike:!0,lane:Math.max(1.95,u*.23)})}}return(l,c,u)=>{for(let{meshes:d}of n)for(let p of d)p.count=0;if(!(!i.visible||!u)){for(let{u:d,v:p,x:f,z:x,L:h,offset:m,rate:M,outfit:U,size:E,bike:C,lane:b}of r){let R=(m+l*M/h)%2,K=7+(1-Math.abs(R-1))*h,T=Math.min(1,(K-7)/5,(h+7-K)/5),g=C?b*(R<1?1:-1)*Math.sin(T*Rn/2):0,I=d+f*K-x*g,S=p+x*K+f*g,O=(I-c.x)**2+(S-c.z)**2;if(O>u*u||O<2||C&&e(I,S,1.12))continue;let{root:F,pose:tt,pieces:P,meshes:At}=U;if(At[0].count>=32)continue;let L=C?5:1.3,ct=Math.atan2(-f,-x)+Math.PI*(R<1?0:1)+(R<1?1:-1)*Math.sign(K-7-h/2)*Math.max(0,1-Math.min(K-7,h+7-K)/L)*Rn*.5;F.position.set(I,.235,S),F.scale.setScalar(E),F.rotation.y=ct,tt(l+m,m*3+l*M*2.36,.84,l*M/E),F.updateMatrixWorld(),A.scale.set(1,1,C?2.4:1),A.position.set(I,.327,S),A.rotation.y=ct,A.updateMatrix(),At.forEach((W,pt)=>W.setMatrixAt(W.count++,P[pt]?.matrixWorld||A.matrix))}for(let{meshes:d}of n)for(let p of d)p.count&&(p.instanceMatrix.needsUpdate=!0)}}}var el=class extends ee{constructor(t,e={}){super(t),this.isWater=!0;let n=this,A=e.textureWidth!==void 0?e.textureWidth:512,a=e.textureHeight!==void 0?e.textureHeight:512,r=e.clipBias!==void 0?e.clipBias:0,o=e.alpha!==void 0?e.alpha:1,s=e.time!==void 0?e.time:0,l=e.waterNormals!==void 0?e.waterNormals:null,c=e.sunDirection!==void 0?e.sunDirection:new w(.70707,.70707,0),u=new Pt(e.sunColor!==void 0?e.sunColor:16777215),d=new Pt(e.waterColor!==void 0?e.waterColor:8355711),p=e.eye!==void 0?e.eye:new w(0,0,0),f=e.distortionScale!==void 0?e.distortionScale:20,x=e.side!==void 0?e.side:Nn,h=e.fog!==void 0?e.fog:!1,m=new Un,M=new w,U=new w,E=new w,C=new de,b=new w(0,0,-1),R=new Oe,K=new w,T=new w,g=new Oe,I=new de,S=new fi,O=new Mn(A,a),F={name:"MirrorShader",uniforms:Fs.merge([It.fog,It.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new de},sunColor:{value:new Pt(8355711)},sunDirection:{value:new w(.70707,.70707,0)},eye:{value:new w},waterColor:{value:new Pt(5592405)}}]),vertexShader:`
				uniform mat4 textureMatrix;
				uniform float time;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				#include <common>
				#include <fog_pars_vertex>
				#include <shadowmap_pars_vertex>
				#include <logdepthbuf_pars_vertex>

				void main() {
					mirrorCoord = modelMatrix * vec4( position, 1.0 );
					worldPosition = mirrorCoord.xyzw;
					mirrorCoord = textureMatrix * mirrorCoord;
					vec4 mvPosition =  modelViewMatrix * vec4( position, 1.0 );
					gl_Position = projectionMatrix * mvPosition;

				#include <beginnormal_vertex>
				#include <defaultnormal_vertex>
				#include <logdepthbuf_vertex>
				#include <fog_vertex>
				#include <shadowmap_vertex>
			}`,fragmentShader:`
				uniform sampler2D mirrorSampler;
				uniform float alpha;
				uniform float time;
				uniform float size;
				uniform float distortionScale;
				uniform sampler2D normalSampler;
				uniform vec3 sunColor;
				uniform vec3 sunDirection;
				uniform vec3 eye;
				uniform vec3 waterColor;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				vec4 getNoise( vec2 uv ) {
					vec2 uv0 = ( uv / 103.0 ) + vec2(time / 17.0, time / 29.0);
					vec2 uv1 = uv / 107.0-vec2( time / -19.0, time / 31.0 );
					vec2 uv2 = uv / vec2( 8907.0, 9803.0 ) + vec2( time / 101.0, time / 97.0 );
					vec2 uv3 = uv / vec2( 1091.0, 1027.0 ) - vec2( time / 109.0, time / -113.0 );
					vec4 noise = texture2D( normalSampler, uv0 ) +
						texture2D( normalSampler, uv1 ) +
						texture2D( normalSampler, uv2 ) +
						texture2D( normalSampler, uv3 );
					return noise * 0.5 - 1.0;
				}

				void sunLight( const vec3 surfaceNormal, const vec3 eyeDirection, float shiny, float spec, float diffuse, inout vec3 diffuseColor, inout vec3 specularColor ) {
					vec3 reflection = normalize( reflect( -sunDirection, surfaceNormal ) );
					float direction = max( 0.0, dot( eyeDirection, reflection ) );
					specularColor += pow( direction, shiny ) * sunColor * spec;
					diffuseColor += max( dot( sunDirection, surfaceNormal ), 0.0 ) * sunColor * diffuse;
				}

				#include <common>
				#include <packing>
				#include <bsdfs>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <lights_pars_begin>
				#include <shadowmap_pars_fragment>
				#include <shadowmask_pars_fragment>

				void main() {

					#include <logdepthbuf_fragment>
					vec4 noise = getNoise( worldPosition.xz * size );
					vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );

					vec3 diffuseLight = vec3(0.0);
					vec3 specularLight = vec3(0.0);

					vec3 worldToEye = eye-worldPosition.xyz;
					vec3 eyeDirection = normalize( worldToEye );
					sunLight( surfaceNormal, eyeDirection, 100.0, 2.0, 0.5, diffuseLight, specularLight );

					float distance = length(worldToEye);

					vec2 distortion = surfaceNormal.xz * ( 0.001 + 1.0 / distance ) * distortionScale;
					vec3 reflectionSample = vec3( texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ) );

					float theta = max( dot( eyeDirection, surfaceNormal ), 0.0 );
					float rf0 = 0.3;
					float reflectance = rf0 + ( 1.0 - rf0 ) * pow( ( 1.0 - theta ), 5.0 );
					vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * waterColor;
					vec3 albedo = mix( ( sunColor * diffuseLight * 0.3 + scatter ) * getShadowMask(), ( vec3( 0.1 ) + reflectionSample * 0.9 + reflectionSample * specularLight ), reflectance);
					vec3 outgoingLight = albedo;
					gl_FragColor = vec4( outgoingLight, alpha );

					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <fog_fragment>	
				}`},tt=new Ti({name:F.name,uniforms:Fs.clone(F.uniforms),vertexShader:F.vertexShader,fragmentShader:F.fragmentShader,lights:!0,side:x,fog:h});tt.uniforms.mirrorSampler.value=O.texture,tt.uniforms.textureMatrix.value=I,tt.uniforms.alpha.value=o,tt.uniforms.time.value=s,tt.uniforms.normalSampler.value=l,tt.uniforms.sunColor.value=u,tt.uniforms.waterColor.value=d,tt.uniforms.sunDirection.value=c,tt.uniforms.distortionScale.value=f,tt.uniforms.eye.value=p,n.material=tt,n.onBeforeRender=function(P,At,L){if(U.setFromMatrixPosition(n.matrixWorld),E.setFromMatrixPosition(L.matrixWorld),C.extractRotation(n.matrixWorld),M.set(0,0,1),M.applyMatrix4(C),K.subVectors(U,E),K.dot(M)>0)return;K.reflect(M).negate(),K.add(U),C.extractRotation(L.matrixWorld),b.set(0,0,-1),b.applyMatrix4(C),b.add(E),T.subVectors(U,b),T.reflect(M).negate(),T.add(U),S.position.copy(K),S.up.set(0,1,0),S.up.applyMatrix4(C),S.up.reflect(M),S.lookAt(T),S.far=L.far,S.updateMatrixWorld(),S.projectionMatrix.copy(L.projectionMatrix),I.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),I.multiply(S.projectionMatrix),I.multiply(S.matrixWorldInverse),m.setFromNormalAndCoplanarPoint(M,U),m.applyMatrix4(S.matrixWorldInverse),R.set(m.normal.x,m.normal.y,m.normal.z,m.constant);let ct=S.projectionMatrix;g.x=(Math.sign(R.x)+ct.elements[8])/ct.elements[0],g.y=(Math.sign(R.y)+ct.elements[9])/ct.elements[5],g.z=-1,g.w=(1+ct.elements[10])/ct.elements[14],R.multiplyScalar(2/R.dot(g)),ct.elements[2]=R.x,ct.elements[6]=R.y,ct.elements[10]=R.z+1-r,ct.elements[14]=R.w,p.setFromMatrixPosition(L.matrixWorld);let W=P.getRenderTarget(),pt=P.xr.enabled,ht=P.shadowMap.autoUpdate;n.visible=!1,P.xr.enabled=!1,P.shadowMap.autoUpdate=!1,P.setRenderTarget(O),P.state.buffers.depth.setMask(!0),P.autoClear===!1&&P.clear(),P.render(At,S),n.visible=!0,P.xr.enabled=pt,P.shadowMap.autoUpdate=ht,P.setRenderTarget(W);let ft=L.viewport;ft!==void 0&&P.state.viewport(ft)}}};var il={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var cm=([i,t,e])=>{let n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(t).forEach(A=>{n.setAttribute(A,String(t[A]))}),e?.length&&e.forEach(A=>{let a=cm(A);n.appendChild(a)}),n},um=(i,t={})=>{let n={...il,...t};return cm(["svg",n,i])};var pm=(...i)=>{let t=new Set;for(let e of i)if(typeof e=="string")for(let n of e.split(/\s+/))n&&t.add(n);return[...t].join(" ")};var gp=i=>{if(i==null||typeof i!="object")return!1;for(let t in i)if(Object.prototype.hasOwnProperty.call(i,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&i[t]!=null)return!0;return!1};var dm=i=>{let t="",e=!1;for(let n of i){if(n==="-"||n==="_"||n<=" "){e=t.length>0;continue}t.length===0?t+=n.toLowerCase():t+=e?n.toUpperCase():n,e=!1}return t};var fm=i=>{let t=dm(i);return t.charAt(0).toUpperCase()+t.slice(1)};var PT=i=>Array.from(i.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),hm=i=>typeof i=="string"?i.split(" ").filter(Boolean):!i||!i.class?[]:i.class&&typeof i.class=="string"?i.class.split(" ").filter(Boolean):i.class&&Array.isArray(i.class)?i.class.filter(Boolean):[],bp=(i,{nameAttr:t,icons:e,attrs:n})=>{let A=i.getAttribute(t);if(A==null)return;let a=fm(A),r=e[a];if(!r)return console.warn(`${i.outerHTML} icon name was not found in the provided icons object.`);let o=PT(i),s=gp(o)||gp(n)?{}:{"aria-hidden":"true"},l={...il,"data-lucide":A,...s,...n,...o},c=hm(o),u=hm(n),d=pm("lucide",`lucide-${A}`,...c,...u);d&&Object.assign(l,{class:d});let p=um(r,l);return i.parentNode?.replaceChild(p,i)};var Rp=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];var nl=[["path",{d:"M10 12h4"}],["path",{d:"M10 8h4"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"}]];var yp=[["path",{d:"m6 9 6 6 6-6"}]];var lo=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];var Ip=[["path",{d:"M10 21H2"}],["path",{d:"M10 3H7a2 2 0 0 0-2 2v16"}],["path",{d:"M14 12h.01"}],["path",{d:"M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z"}],["path",{d:"M22 21h-3"}]];var Cp=[["path",{d:"m15 15 6 6"}],["path",{d:"m15 9 6-6"}],["path",{d:"M21 16v5h-5"}],["path",{d:"M21 8V3h-5"}],["path",{d:"M3 16v5h5"}],["path",{d:"m3 21 6-6"}],["path",{d:"M3 8V3h5"}],["path",{d:"M9 9 3 3"}]];var Kp=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M12 10v12"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5"}]];var qp=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];var Gp=[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"}],["path",{d:"M22 10v6"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5"}]];var jp=[["path",{d:"M10 18v-7"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];var Al=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];var Vp=[["path",{d:"M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20"}],["path",{d:"M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13"}]];var Np=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];var vp=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];var Op=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}]];var kp=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152"}],["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];var al=[["path",{d:"M12 8v6"}],["path",{d:"m16 21-.59-1.27A32.6 32.6 0 0 0 12 14a32.6 32.6 0 0 0-3.41 5.73L8 21"}],["path",{d:"M5 6s3.5 2 7 2 7-2 7-2"}],["circle",{cx:"12",cy:"4",r:"1",fill:"currentColor"}]];var rl=[["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M16.472 7.528A5 10 0 1 0 13 21.798"}],["path",{d:"M21.798 11A10 5 0 1 0 19 15.57"}]];var Fp=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];var wp=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];var Jp=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];var Lp=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];var Bp=[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0"}],["path",{d:"M7 16v6"}],["path",{d:"M13 19v3"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"}]];var Qp=[["path",{d:"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2"}],["path",{d:"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2"}],["path",{d:"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3"}],["path",{d:"M4 22h16"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"}],["path",{d:"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3"}]];var ol=[["circle",{cx:"12",cy:"8",r:"5"}],["path",{d:"M20 21a8 8 0 0 0-16 0"}]];var sl=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"}],["path",{d:"M7 2v20"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7"}]];var zp=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var Wp=({icons:i={},nameAttr:t="data-lucide",attrs:e={},root:n=document,inTemplates:A}={})=>{if(!Object.values(i).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof n>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(n.querySelectorAll(`[${t}]`)).forEach(r=>bp(r,{nameAttr:t,icons:i,attrs:e})),A&&Array.from(n.querySelectorAll("template")).forEach(o=>Wp({icons:i,nameAttr:t,attrs:e,root:o.content,inTemplates:A})),t==="data-lucide"){let r=n.querySelectorAll("[icon-name]");r.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(r).forEach(o=>bp(o,{nameAttr:"icon-name",icons:i,attrs:e})))}};var YT={Moon:vp,UserRound:ol,Rotate3D:rl,Landmark:jp,Search:wp,ChevronDown:yp,Maximize:Np,Scan:Fp,CircleHelp:lo,Expand:Cp,Flower2:Kp,Sun:Lp,Leaf:Vp,Snowflake:Jp,Orbit:kp,Footprints:qp,PersonStanding:al,Layers:Al,Navigation:Op,BookOpen:Rp,Trees:Bp,Utensils:sl,Building2:nl,Trophy:Qp,DoorOpen:Ip,X:zp,GraduationCap:Gp},qt=i=>document.getElementById(i),ye=w,Ft=Math.PI,Rt=Math.cos,yt=Math.sin,Ge=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),Qe=new hs,Xt=new fi(46,1,.4,6500),gi=new ds({antialias:!0}),dr=Ph(gi),pi=gi.domElement;document.body.append(pi);onresize=()=>{document.body.matches(".studio-open,.aligning")||(Xt.aspect=innerWidth/innerHeight,Xt.updateProjectionMatrix(),gi.setPixelRatio(Math.min(devicePixelRatio,1.6)),gi.setSize(innerWidth,innerHeight))};onresize();Qe.background=new Pt(12378623);Qe.fog=new fs(15004154,6e-4);var Oi=new qs(16773593,2.05),cl=new Ks(16776959,13490671,1.82);Oi.position.set(-500,800,350);Qe.add(Oi,cl);var bi={value:0},pn={value:1},Mm=[],Tm=[],ZT=[16773096,16773593,16768171,15069951],Pp=53,_t=()=>(Pp=Math.imul(Pp,1664525)+1013904223>>>0)/4294967296;function ji(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e.getContext("2d")}function mr(i){let t=new vn(i.canvas);return t.colorSpace=ri,t.anisotropy=8,t}var vt=ji(2680,4800),fo=[],hA=[],ki=[],Ai=[],Ma=[],Xe=Array.from({length:6},()=>new oi);Qe.add(...Xe);vt.scale(2,2);function ie(i,t,e,n,A){vt.fillStyle=A,vt.fillRect(i,t,e,n)}function Yi(i,t,e,n,A){vt.fillStyle=A,vt.beginPath(),vt.ellipse(i,t,e,n,0,0,Ft*2),vt.fill()}function cA(i,t){vt.strokeStyle=i,vt.lineWidth=t,vt.stroke()}function co(i){vt.beginPath();for(let t=0;t<i.length;t+=2)vt.lineTo(i[t],i[t+1])}var dl=[];function Ct(i,t=14,e=1){dl.push([i,t]);let n;for(let A=0;A<i.length;A+=2){let a=i[A],r=i[A+1],o=fo.find(s=>s.x===a&&s.z===r);o||(o={x:a,z:r,near:[],penalty:new Map},fo.push(o)),n&&(n.near.push(o),o.near.push(n),hA.push([o,n,t]),o.penalty.set(n,e),n.penalty.set(o,e)),n=o}}var Tl=new ee(new He(8e3,8e3),new Ci);Tl.rotation.x=-Ft/2;Qe.add(Tl);var Zi=ji(280,204),pA=new ee(new He(1340,2400),new Ci);pA.rotation.x=-Ft/2;pA.position.set(670,.12,1200);Qe.add(pA);function lA(i,t,e,n,A=0){Ma.push({x:i,z:t,w:e,d:n,angle:A}),vt.save(),vt.translate(i,t),vt.rotate(A),vt.beginPath();for(let r=0;r<=100;r++){let o=2*Ft*r/100,s=1+.056*yt(5*o)+.04*Rt(7*o);vt.lineTo(e*Rt(o)*s,n*yt(o)*s)}vt.closePath(),cA("#d8d8bb",9),cA("#72bba8",5),vt.clip();let a=vt.createLinearGradient(0,-n,0,n);a.addColorStop(0,"#22858e"),a.addColorStop(.55,"#45afbf"),a.addColorStop(1,"#79cbd0"),ie(-e*2,-n*2,e*4,n*4,a);for(let r=0;r<e*n*.3;r++)ie(_t()*2*e-e,_t()*2*n-n,_t()*8,.55,"#ffffff30");vt.restore()}function mm(i,t){vt.save(),vt.translate(i,t);for(let e=0;e<8;e++){let n=92-e*3.6;vt.beginPath(),vt.roundRect(-n,-n-64,2*n,2*n+128,n),vt.fillStyle=e===7?"#57a360":"#d56a51",vt.fill(),cA("#fff5d9",.6)}for(let e=0;e<12;e++)ie(-51,-98+e*16.33,102,16.4,e%2?"#63ac5a":"#71bb63");vt.strokeStyle="white",vt.lineWidth=1,vt.strokeRect(-51,-98,102,196),vt.strokeRect(-51,-98,102,98);for(let e of[-1,1])vt.strokeRect(-28,e*98,56,-e*23),vt.strokeRect(-12,e*98,24,-e*8);vt.beginPath(),vt.arc(0,0,14,0,7),vt.stroke(),vt.restore()}var Sm=ji(330,520);Ep(Sm);function _p(i){Pp=23,dl.length=0,fo=[],hA=[],Ma=[];let t=["#a4ca75","#87b966","#c6b46e","#e6eef2"][i];Tl.material.color.set(t).multiplyScalar(bi.value?.086:1),ie(0,0,1340,2400,t);for(let e=0;e<16e4;e++)ie(_t()*1340,_t()*2400,_t()*5,_t()*4,_t()<.5?"#3b5f3414":"#ffffdd1c");lA(705,1091,60,150,.11),lA(727,1370,64,98,-.32),lA(785,844,51,40),lA(1194,1012,72,124,.52),lA(1205,1392,68,75,-.55),lA(1208,1657,61,90,.32),lA(998,1845,102,97),lA(1015,605,60,20),lA(450,575,65,27);for(let[e,n,A,a]of[[711,1e3,24,20],[693,1161,23,33],[1024,1840,67,47],[794,839,15,14]])Yi(e,n,A,a,t);mm(538,1623),mm(1186,173),ie(651,1537,192,242,"#879794"),ie(815,36,209,165,"#498578"),ie(1136,361,141,164,"#498578");for(let[e,n]of fa)vt.drawImage(Sm.canvas,e-16.5,n-26,33,52);ie(1157,748,130,81,"#d8d3c5"),ie(328,841,68,58,"#d1cdc2"),ie(375,432,210,78,"#cec7b7"),ie(568,1029,63,76,"#c7c3b9"),ie(22,722,225,100,"#a6ae88"),ie(22,814,223,13,"#c1b496"),Yi(128,644,81,39,i===3?"#e6e6dd":"#b1b574"),ie(883,1947,130,46,"#bab6a9"),Yi(464,489,16,13,"#c7bb9e"),ie(1042,1142,298,116,"#d4d0c4"),ie(1072,1178,205,44,t),ie(815,1075,217,223,"#dbd7c9"),ie(425,2150,320,120,"#dfdbca"),ie(414,2364,340,36,"#aaa9a5"),ie(529,2300,96,85,"#c6c0b4"),Ct([577,2392,547,2377,547,2360,547,2344,577,2327],10),Ct([577,2392,607,2377,607,2360,607,2344,577,2327],10),Ct([577,2327,577,2311,577,2250],18),Ct([607,2344,607,2330,616,2311],12),Ct([577,2311,616,2311,725,2311,738,2309,746,2301,748,2289],20),Ct([748,2289,748,2250,748,2227,748,2140,748,2120,748,2082,748,2016,748,1984,748,1891,748,1795],23),Ct([577,2250,486,2250,486,2140,577,2140],7,1.52),Ct([577,2140,577,2082,577,1984,577,1891,577,1795],10,1.16);for(let e of[1984,2082]){Ct([415,e,496,e,577,e,669,e,748,e],5,1.18);for(let n of[496,669])Ct([n,e,n,e===2082?2062:1963],4)}Ct([577,1891,686,1891,748,1891],6,1.2),Ct([686,1891,686,1874],5),Ct([577,1795,635,1795,748,1795,861,1795,861,1659,861,1520,861,1350,1045,1307,1045,1240]),Ct([1045,1160,1045,1100,1088,958,1180,873,1300,829,1300,791,1300,556,1300,260,1300,18]),Ct([577,2250,652,2250,710,2250,748,2250],5,2.35),Ct([710,2250,710,2140],6,1.8),Ct([710,2140,748,2140],10),Ct([748,1795,748,1659],16),Ct([748,1659,843,1659,861,1659],8),Ct([748,1659,748,1623,748,1520],16),Ct([861,1520,1038,1700,1211,1780,1300,1800,1300,1520,1300,1240,1300,1160,1300,829]),Ct([577,2140,710,2140]),Ct([861,2016,918,2016,978,2016,1100,2016,1200,1910,1211,1780],9);for(let e of[918,978])Ct([e,2016,e,2e3,e,1974],4.6,1.15);Ct([861,1795,861,2016,748,2016],10,1.14),Ct([415,2350,415,2140,415,2082,415,1984,415,1795,395,1795,395,1732,395,1512,415,1398,415,847,355,847,355,699,355,618,355,524,355,479,355,422,355,260,355,25]),Ct([415,2140,486,2140]),Ct([415,1795,538,1795,577,1795]),Ct([415,1398,610,1398,610,1375,610,1254]),Ct([610,1254,610,1066,610,956],24),Ct([610,956,705,898,705,879,705,841,705,816,705,775,705,618,705,422,705,260,705,25]),Ct([610,1254,774,1254,770,1120,790,967,821,898,901,775,906,645,906,422,906,260,1090,260]),Ct([774,1254,797,1370,861,1520,748,1520,643,1520,646,1480,646,1461,638,1449,619,1443,610,1433,610,1398]),Ct([610,1375,658,1375],4),Ct([643,1520,643,1623,643,1732,635,1795],8),Ct([538,1795,538,1784,538,1781],4),Ct([444,1512,444,1623,444,1721,457,1740,481,1764,507,1777,538,1781,570,1776,596,1763,616,1743,629,1716,632,1688,632,1623,635,1623,643,1623],3.1);for(let e of[536,573])ie(e-18,1403,36,56,"#537e66"),ie(e-14,1407,28,48,"#4c85a1"),vt.strokeStyle="white",vt.lineWidth=.5,vt.strokeRect(e-14,1407,28,48),vt.strokeRect(e-11,1407,22,48),vt.strokeRect(e-11,1418,22,26),vt.strokeRect(e-11,1418,11,26);for(let e=0;e<8;e++)ie(446+e*3.6,1666,3.6,.55,"#fff"),ie(446+e*3.6,1561+e*3,3.6,.55,"#fff");ie(407,1516,4,214,"#dad2c0"),Ct([1045,1240,1045,1200,1045,1160],22),Ct([1045,1200,1032,1200],6),Ct([1045,1200,1059,1200],5);for(let e of[-1,1]){let n=1200+e*40;Ct([1045,n,1270,n,1300,n],25),Ct([1270,n,1281,1200+e*38,1290,1200+e*31,1295,1200+e*24,1298,1200+e*11,1310,1200],16)}Ct([1310,1200,1320,1200],16),Ct([1300,1240,1295,1224,1295,1176,1300,1160],14),Ct([1055,645,1091,679,1131,725,1160,756,1179,790,1180,873],7),Ct([1179,790,1203,790,1224,768,1252,790,1300,791],5),Ct([1203,790,1224,810,1252,790],5),Ct([1045,1240,1080,1355,1130,1440,1210,1497,1300,1520],19),Ct([1038,1700,1210,1497],11),Ct([901,775,953,715,1055,645,1116,618,1300,556]),Ct([906,645,1055,645],10),Ct([705,898,821,898]),Ct([705,775,901,775],9),Ct([128,827,128,847,256,847,355,847],10),Ct([415,847,643,847,663,838,686,833,705,841],12),Ct([643,847,651,861,670,872,690,878,705,879],12),co([655,849,672,844,688,842,695,849,695,866,687,868,670,863,657,856,655,849]),cA("#dfd6bc",3),vt.fillStyle="#789a42",vt.fill(),Ct([355,847,355,861,355,896],10),Ct([355,896,304,896,232,893,146,896,54,899,10,899],13),Ct([128,827,128,819,128,773],5),Ct([355,699,290,699,256,699,164,699,113,699,113,683],8),Ct([256,699,256,847],7),Ct([355,618,285,618,242,618,242,679,256,699],6),Ct([242,618,170,598,100,598,51,615,51,683,113,683,174,683,221,674,242,679],5),Ct([1320,1200,1357,1200,1357,20,1357,-56,1357,-118],6),Ct([1357,-118,1210,-114,1060,-117,973,-131,855,-139,769,-135,664,-127,555,-120,422,-128,255,-142,56,-136],6),Ct([769,-135,769,-185],5),Ct([355,618,705,618]),Ct([45,524,355,524],9),Ct([355,422,705,422],9),Ct([355,479,394,479,435,479,448,472,464,470,505,470,559,470],5),Ct([464,470,478,474,479,490,468,503,448,500,435,479],4),Ct([20,260,164,260,355,260,705,260,906,260,1090,260,1116,342,1116,618],19),Ct([164,260,164,25,355,25,705,25,1090,25],10),Ct([861,1795,1024,1840,1100,2016],6),vt.lineJoin=vt.lineCap="round";for(let e=0;e<3;e++)for(let[n,A]of dl)co(n[0]===577&&n[1]===2311?[627,2311,...n.slice(4)]:n),!(n[1]<0||n[0]===1320||A===5&&n[0]>1150&&n[1]<880||n[1]===479||n[1]===470)&&(e===0?cA("#d8d3c8",A+(A<5?.45:6.2)):e===1?cA(A<6?"#b0aca4":"#737980",A):A>=14&&(vt.setLineDash([5.5,6]),cA("#fffde7",.37),vt.setLineDash([])));for(let[e,n,A]of[[577,2271,0],[777,1254,0],[861,1541,0],[705,805,0],[1072,1160,Ft/2],[1072,1240,Ft/2],[705,296,0]]){vt.save(),vt.translate(e,n),vt.rotate(A);for(let a=-6;a<7;a+=2)ie(a,-3,1.1,6,"#efeee1");vt.restore()}for(let[e,n]of[[705,260],[861,1520]])Yi(e,n,17,17,"#d9d6cb"),Yi(e,n,12,12,"#57aead"),Yi(e,n,7,7,"#bce8ec");ie(536,2223,82,47,"#c4bfb6"),ie(545,2269,64,39,"#c9c4b9"),ie(545,2321,64,20,"#c9c4b9"),ie(545,2301,67,20,"#c9c4b9"),ie(536,2341,82,41,"#c4c0ba"),co([607,2381,607,2332]),vt.quadraticCurveTo(607,2311,627,2311),vt.lineTo(725,2311),cA("#85888b",17),co([607,2377,607,2332]),vt.quadraticCurveTo(607,2311,627,2311),vt.lineTo(725,2311),cA("#dec188",.51);for(let e=0;e<6;e++)ie(626+e*17,2316,8,.32,"#f1f1ea");for(let e=0;e<9;e++)ie(629,2303+1.92*e,4.2,.84,"#eeeae0");for(let e of[918,978])ie(e-5.7,1991,11.4,20,"#d9d4c9");ie(406,2382,352,18,"#85878b");for(let e=0;e<17;e++)ie(418+e*20,2391,9,.45,"#fcf5dd");ie(411,818,236,20,"#d0cbc3"),co([541,822,579,777,639,730,680,739,685,820,646,838,550,838]),vt.fillStyle="#cec9be",vt.fill();for(let e=0;e<11;e++)ie(608+6*e,802,.29,21,"#beb8ad");if(ie(790,1164,39,45,"#d7d0be"),ie(616,1864,113,28,"#c9c5b9"),Xe[0].visible)for(let e of Ai){vt.save(),vt.translate(e.x,e.z),vt.rotate(e.a),ie(-e.w/2-5,-e.d/2-5,e.w+10,e.d+10,"#d3d0bd");for(let n=1;n<=12;n++)ie(-e.w/2+e.h*n*.055,-e.d/2-e.h*n*.04,e.w,e.d,"#16294021");vt.restore()}if(Xe[1].visible)for(let[e,n,A]of $i)Yi(e+A*.64,n-A*.53,A*1.27,A*.94,"#23333948"),Yi(e,n,A,A,"#172f332f");if(Xe[1].visible&&i!==1){for(let[e,n,A,a]of $i)if(!(i===0&&a!==1&&a!==2))if(i===3)Yi(e+.61,n,A*.89,A*.74,"#b1c5d455"),Yi(e,n,A*.77,A*.69,"#fcfeffbd");else for(let r=0;r<43;r++){let o=_t()*Ft*2,s=_t()*A*2.18;Yi(e+Rt(o)*s,n+yt(o)*s,.26+_t()*.48,.19+_t()*.18,i===0?"#ffdfec":["#cc6128","#eb9c2d","#ad5124","#f6cc5d"][r%4])}if(i===3)for(let[e,n,A]of hA){let a=Ge(e,n),r=(e.x-n.x)/a,o=(e.z-n.z)/a;for(let s of[-1,1])for(let l=4;l<a-4;l+=1.85){let c=s*(A*.5+.8+_t()*.58);Yi(n.x+r*l-o*c,n.z+o*l+r*c,1+_t()*1.46,1+_t(),"#f2f8ffe3")}}}if(i===3)for(let[e,n,A,a]of[[577,2302,43,106],[790,1185,39,45],[1065,1199,67,125],[953,2012,67,33]])for(let r=0;r<340;r++){let o=_t()*Ft*2,s=_t()*.48;Yi(e+Rt(o)*s*A,n+yt(o)*s*a,1+_t()*3,.7+_t()*1.6,"#f8fcff54")}pA.material.map||(pA.material.map=mr(vt)),pA.material.map.needsUpdate=!0,Zi.fillStyle="#dbe8c7",Zi.fillRect(0,0,280,204),Zi.drawImage(vt.canvas,32.8,25.2,214.4,177.6),Zi.fillStyle="#82945b",Zi.fillRect(32.8,1.6,214.4,23.6),Zi.fillStyle="#85888b",Zi.fillRect(32.8,19.7,214.4,3.1),Zi.beginPath();for(let e=0;e<=1340;e+=10)Zi.lineTo(32.8+e*.16,25.2+(Ar(e)-47)*.074);Zi.strokeStyle="#46adbe",Zi.lineWidth=6,Zi.stroke()}var Yp=["\u6559\u5B66\u79D1\u7814","\u751F\u6D3B\u670D\u52A1","\u81EA\u7136\u666F\u89C2","\u8FD0\u52A8\u573A\u9986","\u51FA\u5165\u53E3","\u5B66\u751F\u516C\u5BD3"],gm=["graduation-cap","utensils","trees","trophy","door-open","building-2"],bm=["#2973ed","#ef8733","#14a379","#8857db","#226bf1","#5275b0"],Rm=[],ym=[],$i=[],Ea=new Map,zn=new Be,Fe=new gs(1,0),yn=new Ze,$p=new Si(1,10,7);{let i=$p.attributes.position;for(let t=0;t<i.count;t++){let e=i.getX(t),n=i.getY(t),A=i.getZ(t),a=1+.048*yt(19*e+73*A+28*n);i.setXYZ(t,a*e,a*n*(1-.12*n*n),a*A)}}function ut(i,t,e,n,A,a,r,o=0,s=0,l=zn,c=-1){l===Fe&&s===1&&A>.48&&(l=$p);let d=(i.startsWith("#")&&i!=="#343946"&&i!=="#fef1c5"?"tint":i)+":"+s+l.uuid+(c>=0?":H":"");Ea.has(d)||Ea.set(d,{geo:l,group:s,list:[]}),yn.position.set(t,e,n),yn.rotation.set(0,-o,0),yn.scale.set(A,a,r),yn.updateMatrix(),Ea.get(d).list.push([yn.matrix.clone(),i,c])}function ge(i,t,e,n=0,A=0,a=0,r="",o=""){let s={name:i,x:t,z:e,type:n,h:A,rank:a,desc:r,photo:o};return ki.push(s),s}var Sl=new He,FA=new fe,Ce=new Pe(1,1,1,12),ze={};FA.setAttribute("position",new Yt([-.5,0,-.5,.5,0,-.5,.5,0,.5,-.5,0,.5,-.31,1,0,.31,1,0],3));FA.setIndex([0,4,1,1,4,5,1,5,2,2,5,3,3,5,4,3,4,0]);FA.computeVertexNormals();function xr(i,t,e={}){let n=mr(t);n.wrapS=n.wrapT=nn,ze[i]=new ce({map:n,...e})}for(let[i,t]of Object.entries({brick:"#a14c36",clay:"#b66b52",sand:"#c89965",stone:"#d9ceba",tile:"#43515a"})){let e=ji(512,512);e.fillStyle=t,e.fillRect(0,0,512,512);let n=i==="tile"?32:i==="sand"||i==="stone"?5:19;for(let A=0;A<n;A++)for(let a=-1;a<n;a++){let r=512/n,o=r,s=r*a+(A%2&&n===19?r/2:0),l=A*o;e.fillStyle=_t()<.5?"#fff2ce16":"#10000014",e.fillRect(s,l,r,o),e.strokeStyle="#37241466",e.lineWidth=n===32?4:1.4,e.strokeRect(s,l,r,o),e.strokeStyle="#ffffef50",e.beginPath(),e.moveTo(s,l+2),e.lineTo(s+r,l+2),e.stroke()}xr(i,e),ze[i].onBeforeCompile=A=>{A.vertexShader=A.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vec3 dims=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
 vMapUv=uv*vec2(abs(normal.x)>.5?dims.z:dims.x,abs(normal.y)>.5?dims.z:dims.y)/vec2(10.,5.);`)}}for(let i=0;i<6;i++){let t=ji(192,192),e=t.createLinearGradient(0,0,0,192);e.addColorStop(0,["#95bfd4","#6292ac","#405a69","#b6d2db","#406983","#38616b"][i]),e.addColorStop(.6,"#345266"),e.addColorStop(1,"#132e36"),t.fillStyle=e,t.fillRect(0,0,192,192);for(let n=0;n<3;n++){t.fillStyle=n===i?"#eadbc77a":"#11253430",t.fillRect(n*64,0,64,192);for(let A=0;A<15;A++)t.fillStyle="#bad5cd15",t.fillRect(n*64,A*8,64,2)}t.fillStyle="#14222f88",t.fillRect(0,0,192,13);for(let n of[0,62,126,187])t.fillStyle="#dce2dc",t.fillRect(n,0,5,192),t.fillStyle="#283b49",t.fillRect(n+5,0,2,192);for(let n of[0,45,186])t.fillStyle="#dae0df",t.fillRect(0,n,192,5);xr("window"+i,t),nm(ze["window"+i],bi)}function mA(i,t,e,n,A,a,r,o="#f7d17e"){let s=ji(i.length===1?128:768,128);s.font="bold 98px Microsoft YaHei",s.textAlign="center",s.textBaseline="middle",s.fillStyle=o,s.shadowBlur=5,s.shadowColor="#241c18",s.fillText(i,i.length===1?64:384,66,i.length===1?120:746);let l=new ee(Sl,new Ci({map:mr(s),transparent:!0,depthWrite:!1}));l.scale.set(A,a,1),l.position.set(t,e,n),l.rotation.y=-r,Xe[0].add(l)}function JA(i,t,e,n,A,a=5,r=0,o=0,s=0,l="",c=""){typeof i=="string"&&(i.startsWith("\u9636\u68AF")||i==="\u660E\u5FB7\u9910\u5385")&&(a=2),t===441&&(a=1.35);let u=a*6.6,d=r*Ft/180,p=typeof i=="object"?i:ge(i,t,e,o,u,s,l,c);Ai.push({x:t,z:e,w:n,d:A,h:u,a:d,p});let f=e>2100&&t<750||p.name==="5\u53F7\u697C",x=p.name==="\u8001\u4E3B\u697C",h=t===858,m=p.name==="\u6625\u6765\u5B66\u9662",M=o===5,U=o===3,E=A>n,C=Math.max(n,A),b=Math.min(n,A),R=d+(E?Ft/2:0),K="#f1e9d8",T="#394652",g=x?"brick":f?"stone":M?"clay":"brick";function I(v,k){return[t+v*Rt(R)-k*yt(R),e+v*yt(R)+k*Rt(R)]}function S(v,k,Q,it,X,G,y,J=zn,B=0){let[et,nt]=I(k,it);if(p.name!=="H\u5EA7\u6559\u5B66\u697C")return ut(v,et,Q,nt,X,G,y,R+B,0,J);if(G>6.6&&J===zn)for(let Tt=0;Tt<6;Tt++){let Ut=Math.max(Tt*6.6,Q-G/2),Mt=Math.min(Tt===5?1/0:(Tt+1)*6.6,Q+G/2);Mt-Ut>.001&&ut(v,et,(Ut+Mt)/2,nt,X,Mt-Ut,y,R+B,0,J,Tt)}else ut(v,et,Q,nt,X,G,y,R+B,0,J,Math.max(0,Math.min(5,Math.floor((Q+.005)/6.6))))}function O(v,k,Q,it,X,G){S(T,v,k,Q,it,1,X),S(m?"#475058":"#95434a",v,k+.4,Q,it,G,X,FA),S(T,v,k+G+.5,Q,it*.67,.65,.8)}let F=p.name,tt=F.startsWith("\u65B0\u4E3B\u697C"),P=F==="\u521B\u65B0\u521B\u4E1A\u5927\u697C",At=F.startsWith("\u9636\u68AF"),L=/座教学楼|座实验楼|^G座/.test(F),ct=F.includes("\u9910\u5385"),W=F==="\u660E\u5FB7\u9910\u5385",pt=F.includes("\u5B9E\u8BAD"),ht=t===926,ft="#e3e4df",Y="#a1abb1",ot="#284652",mt="#77777a",st="#993545",$=b/2;function lt(v,k,Q,it,X,G,y){let[J,B]=I(k,it);mA(v,J,Q,B,X,G,R,y),F==="H\u5EA7\u6559\u5B66\u697C"&&ym.push(Xe[0].children.at(-1))}function St(v,k,Q,it,X,G){S("#68323b",v,k-.35,Q,it-2,.6,X-2),S(ft,v,k,Q,it,.65,X),S(st,v,k+.3,Q,it,G,X,FA),S("#f2ded2",v,k+G+.32,Q,it*.66,.45,.52);for(let y of[-1,1])S(ft,v+y*it*.31,k+G+.57,Q,.67,1,.67)}function Jt(v,k,Q,it,X,G=4){let y=Math.ceil(it/G),J=Math.ceil(X/G);for(let B=0;B<=y;B++)S(ft,v-it/2+it*B/y,k,Q,.31,.42,X);for(let B=0;B<=J;B++)S(ft,v,k,Q-X/2+X*B/J,it,.42,.31)}function N(v,k,Q,it,X,G,y){S(ot,v,Q+X/2,k,it,X,.58);for(let J=0;J<G;J++){let B=v-it/2+(J+.5)*it/G;S(J%3?"#345466":"#3e6070",B,Q+X/2,k+.34,it/G-.18,X,.14),S(Y,B-it/G/2,Q+X/2,k+.5,.105,X,.21)}for(let J=0;J<=y;J++)S(Y,v,Q+X*J/y,k+.5,it,.13,.19)}function j(v,k,Q,it=6){for(let X=0;X<it;X++)S("#c5c1bc",v,.16+X*.14,k+it*.59-X*.59,Q-X*.12,.38+X*.28,.64)}function q(v,k,Q){S(mt,0,v+.14,0,k,.31,Q);for(let it of[-1,1])S(ft,0,v+.66,it*Q/2,k,1.4,.5),S(ft,it*k/2,v+.66,0,.5,1.4,Q)}function D(){for(let v of[-1,1]){for(let k=0;k<a;k++){for(let Q=-1;Q<=1;Q++)S("window2",v*(C/2+.16),k*6.6+3.8,Q*b*.21,.48,3.95,b*.142);S(K,v*C/2,k*6.6,0,1,.42,b)}for(let k of[-1,1])S("brick",v*(C/2+.4),u*.5,k*b*.41,1.6,u,3)}}if(F==="\u4F53\u80B2\u9986")return p.h=36,p.photo="sportarch",p.desc="\u5357\u7ACB\u9762\u4EE5\u62F1\u95E8\u4E3A\u4E2D\u5FC3\uFF0C\u4E24\u4FA7\u73BB\u7483\u5E55\u5899\u524D\u6302\u6709\u7EA2\u8272\u6821\u540D\u7AD6\u5E45\u3002\u7BEE\u7403\u7FA4\u96D5\u4F4D\u4E8E\u95E8\u524D\u5E7F\u573A\u3002",Ai[Ai.length-1].h=36,p;if(h){S("brick",0,16,0,C,32,b),S("stone",0,4,0,C+1,8,b+1),q(32,C,b);for(let X of[-1,1]){let G=X*61;N(G,$+.64,8,63,20,22,5),S(ft,G,28.5,$+.6,66,1,2);for(let y=0;y<14;y++)S("window2",G-29+y*4.45,4.1,$+.7,3.24,4.9,.65);S("brick",X*24,21,$+2,16,27,6);for(let y of[-5,-2,2,5])S(ot,X*24+y,22,$+5.15,1.36,19,.35);S(K,X*24,34.6,$+2,17,.64,7);for(let y=0;y<16;y++)S("window2",X*(8+y*5.4),17,-$-.2,5.1,19,.6);for(let y=0;y<5;y++)S(ft,0,8+y*4.5,-$-.6,C,.22,.48);for(let y=-3;y<=3;y++)S("window1",X*(C/2+.34),18,y*8,.75,18,7);Jt(G,34.6,10,58,8,3);for(let y=0;y<9;y++)S(Y,G-28+y*7,33.65,10,.42,2,.42)}S("brick",0,36,1,68,9,55),N(0,28.6,32,66,8,21,2),S("#626367",0,40.8,1,73,1,61),Jt(0,44,1,69,55,9);for(let X of[-1,1])for(let G=-3;G<=3;G++)S(Y,X*34,42.5,1+G*9,.52,3,.52);for(let X of[-1,1])for(let G of[-1,1])S(ft,X*34,42,G*27,.55,2.1,.55);N(0,$+1,1,24,29,9,6);let v=new si;v.moveTo(-15,0),v.lineTo(-15,34),v.lineTo(15,34),v.lineTo(15,0),v.lineTo(10,0),v.lineTo(10,16),v.absarc(0,16,10,0,Ft,!1),v.lineTo(-10,0),v.closePath();let k=new ee(new on(v,{depth:4,bevelSize:.14,bevelThickness:.12,curveSegments:32}),new ce({color:15916991})),[Q,it]=I(0,$+2);k.position.set(Q,0,it),k.rotation.y=-R,Xe[0].add(k);for(let X of[-1,1])S("#cfbeaa",X*14,16.65,$+6.3,.31,33,.35);S(K,0,34.5,$+4,31,1,6);for(let X=-1;X<=1;X++)lt("\u56FE\u4E66\u9986"[X+1],X*6,30,$+6.45,4.2,4.6,"#c18b28");return S("#9a3735",0,17,$+2,19,.86,.28),j(0,$+6,34,8),p}if(ht){S("brick",0,u/2,0,C,u,b),q(u,C,b),S("#7596a6",0,u+.62,0,C-6,.8,b-7),Jt(0,u+1.18,0,C-6,b-7,4);for(let v of[-1,1])for(let k=0;k<a;k++){S("window1",0,3.4+k*6.6,v*($+.31),C-4,4,.6);for(let Q=-5;Q<6;Q++)S("brick",Q*7,3.3+k*6.6,v*($+.61),1.1,6.6,1)}return p}if(x||tt){S("brick",0,u/2,0,C,u,b),q(u,C,b),D();let v=x?42:53;for(let k of[-1,1]){for(let Q=0;Q<a;Q++){let it=3.55+Q*6.6;for(let X=-12;X<=12;X++){let G=X*C/26;k===1&&Math.abs(G)<v/2||(S("window"+(x?"2":"1"),G,it,k*($+.25),x?3.5:4.97,x?3.36:4.2,.64),x||S(ft,G,it-2.18,k*($+.64),5.4,.29,.44))}S(K,0,6.6*Q,k*($+.26),C,.38,1.08)}for(let Q of[-1,1]){let it=Q*(v/2+5),X=u+(x?1:10);if(S("brick",it,X/2,k*($+1),12,X,6),x)for(let G=0;G<a;G++)S("window2",it,3.6+6.6*G,k*($+4.1),5,3.5,.5);else{S(ot,it,u*.5,k*($+4.2),9,u-2,.6);for(let G=1;G<a;G++)S(K,it,G*6.6,k*($+4.7),9.6,1.13,1.2)}}}S("brick",0,(u+3)/2,$+2,v,u+3,5);for(let k=0;k<a;k++)for(let Q=-2;Q<=2;Q++)S("window2",Q*v*.18,k*6.6+3.4,$+4.6,v*.14,4,.42);if(x){for(let k of[-1,1]){St(k*61,u+1,0,48,b+3,6);for(let Q=0;Q<3;Q++){let it=k*(10+Q*5);S("brick",it,8.3,$+9,2.8,16.6,4),S(ft,it,16.8,$+9,3.3,.62,4.5),S("brick",it,16.2,$+5,2.6,1.5,10)}}St(0,u+1,-1,130,b+6,5),S("brick",0,u+4,7,49,11,b);for(let k=-2;k<=2;k++)S("window2",k*9,u+6,-$+6.8,6.7,3,.5);for(let k=-2;k<=2;k++)S("window2",k*9,u+4,$+7.15,7,4,.56);St(0,u+10,6,58,b+8,4),S("brick",0,u+16,6,34,6,24);for(let k of[-1,1])for(let Q=-4;Q<=4;Q++)S("window2",Q*3.5,u+16.8,6+k*12.2,3.1,2.9,.61);St(0,u+19,6,42,32,6);for(let k of[-1,1])S(ft,k*12,u+26,6,1.7,2.3,1.7);S("#792d30",0,10,$+8,24,2,9)}else{for(let k of[-1,1])S(ft,k*12,u*.7,$+5,1.1,u*.78,1),S("brick",k*(C/2-6),u/2,$+1,12,u,4),lt(k<0?"E":"G",k*(C/2-6),u*.61,$+3.1,4,6,"#f0d2ac");S("#383f47",0,u*.68,$+5.4,21,10,.75),S(ft,0,u+3,$+4,v,1,4);for(let k=-5;k<=5;k++)S(ft,k*4.7,u-2.2,$+5,.27,8.7,.34);for(let k of[-1,1])for(let Q=0;Q<5;Q++){let it=k*(36+Q*7.05);for(let X=1;X<a;X++)S("#c7c1b7",it,6.6*X+1.1,$+.7,1.86,1.16,1.26)}S("#485568",0,8,$+7,v,1,9);for(let k of[-1,1])for(let Q=0;Q<4;Q++)S("#a2b3c0",k*(34+Q*8),u+1.8,0,6,2.2,5);Jt(0,u+4,0,v,b-5,7)}return N(0,$+5,1,19,7,7,2),lt(x?"\u5546 \u4E18 \u5B66 \u9662":"\u884C \u653F \u697C",0,x?10:8.3,$+12.7,17,2.1),j(0,$+6,v,8),p}if(At)return bh({piece:S,plate:lt,box:zn,round:Ce,materials:ze,night:bi,x:t,z:e,p,blocks:Ai}),p;if(P){let v=function(k,Q,it,X,G){let y=X-R,J=k-t,B=Q-e;Ai.push({x:k,z:Q,w:it,d:36,h:u,a:X,p});function et(nt,Tt,Ut,Mt,Zt,Et,Ot){S(nt,J*Rt(R)+B*yt(R)+Tt*Rt(y)-Mt*yt(y),Ut,-J*yt(R)+B*Rt(R)+Tt*yt(y)+Mt*Rt(y),Zt,Et,Ot,zn,y)}et("brick",0,u/2,0,it,u,36),et(mt,0,u+.2,0,it,.45,36);for(let nt of[-1,1]){for(let Mt=0;Mt<=5;Mt++)et(K,0,Mt*6.6+.55,nt*18.13,it,.42,1.1);let Tt=Math.round(it/7),Ut=it/Tt;for(let Mt=0;Mt<Tt;Mt++){let Zt=Ut*(Mt+.5)-it/2;for(let Et=1;Et<5;Et++)et("window2",Zt,Et*6.6+3.6,nt*18.28,Ut-1.3,4.8,.5);et(K,Zt-Ut*.5,17,nt*18.32,.58,31,1.16),et("window1",Zt,3.24,nt*18.48,Ut-.4,5.74,.63),G&&nt===1&&(et(["#1a5c53","#b54636","#365489","#a4623c"][Math.floor(Mt/3)%4],Zt,6.08,19.4,Ut,1.57,1.42),et("#f0d8ac",Zt,5.12,20.2,Ut,.17,3.3))}}for(let nt=-2;nt<=2;nt++)et(Y,nt*it*.153,u+1,0,6,1.5,5)};v(493,795,202,0,!1),v(654,687,105,-Ft/2,!0),S("brick",0,u*.51,0,C,u*1.02,b),S(mt,0,u+.78,0,C,.52,b),S("brick",0,u*.6,0,39,u*1.2,b+9);for(let k of[-1,1]){let Q=k*31;N(Q,$+.5,1,18,u-5,5,5);for(let it of[-1,1])S(K,Q+9.5*it,(u-4)/2,$+1.16,.96,u-4,1.22);S(K,Q,u-4,$+1.16,20,1.14,1.22),S(K,k*17.2,u*.546,$+5.9,1.3,u*1.09,1.52);for(let it=0;it<5;it++)S("window2",k*42,it*6.6+3.7,-$-.35,5,4.2,.53)}S(K,0,u*1.09,$+5.9,35,.96,1.52),N(0,$+5,1,34,u*1.044,12,6);for(let k of[-1,1])S("brick",k*5.5,u*.64,$+6,2.4,u*.87,1.5);return S("#364855",0,7,$+8,43,.66,8),S("#a4252a",0,8.37,$+11.74,42,2.8,.8),lt("\u521B\u65B0\u521B\u4E1A\u5927\u697C",0,8.35,$+12.21,23,2.46),j(0,$+5,42),S(mt,0,u+6.7,0,39.45,.56,b+9),S("brick",0,u+8,0,13,4,8),p}if(W)return gh({piece:S,plate:lt,box:zn,round:Ce,materials:ze,night:bi,p,blocks:Ai}),p;if(M||L){let v=parseInt(F)||0,k=C<95,Q=F.includes("\u5B9E\u9A8C"),it=M&&(v===14||v===15),X=it?"#814139":M?k?"clay":v<17?"#844f45":"#995546":Q?"#873f35":"brick";if(S(X,0,u/2,0,C,u,b),q(u,C,b),D(),F==="H\u5EA7\u6559\u5B66\u697C")for(let B=0;B<6;B++)S(ft,0,B*6.6+.21,0,C+1,.42,b+2),S("#bdc2bf",0,B*6.6+6.46,0,C+.4,.3,b+.4);let G=Math.max(5,Math.round(C/(M?6.6:7.4))),y=C/G,J=Math.floor(G/2);for(let B of[-1,1]){let et=B*$;for(let Tt=0;Tt<G;Tt++){let Ut=-C/2+(Tt+.5)*y;if(Tt===J||!k&&Tt===(v%2?1:G-2)){S("brick",Ut,u/2+1,et+B*.62,y+.8,u+2,2.3);for(let Mt=0;Mt<a;Mt++)S("window4",Ut,3.7+Mt*6.6,et+B*1.92,y-.75,5.1,.29),S(ft,Ut,6.6*Mt,et+B*2,y,.62,.68);S(ft,Ut,u+2,et+B*1.2,y+2,.6,4);continue}for(let Mt=0;Mt<a;Mt++){let Zt=Mt*6.6;if(S("window"+(Tt+Mt+v)%3,Ut,Zt+3.65,et+B*.24,y*(M?.76:.72),M?4.53:4,.56),it&&B===(v===14?-1:1)){S("#d5d3c8",Ut+y*.36,Zt+2.27,et+B*.9,1.45,1.22,1.07);for(let Et=0;Et<3;Et++)S("#676662",Ut+y*.36,Zt+2.04+Et*.226,et+B*1.46,1.22,.078,.08)}else M&&Mt&&B===1&&(S("#a9b4ba",Ut,Zt+1.84,et+B*2.4,y-.42,1.46,.14),S("#455866",Ut,Zt+2.64,et+B*2.4,y,.16,.24),Tt%2===0&&S("#cccac5",Ut+y*.29,Zt+1.82,et+B*1.12,1.72,1.4,1.05));M||S(K,Ut,Zt+1.47,et+B*.54,y*.8,.26,.56)}(Tt%2===0||M)&&S(M?ft:"clay",Ut-y*.5,u/2,et+B*(it?.33:.97),M?.42:1.2,u,it?.61:M?3.1:2.4)}for(let Tt=0;Tt<a;Tt++)S(ft,0,Tt*6.6+.88,et+B*(it?.34:.92),C,.48,it?.72:M?3.38:1.84),B<0&&M&&S(Y,0,Tt*6.6+2.31,et-1.68,C,.21,.27);for(let Tt of[-1,1]){let Ut=Tt*(C/2-3);S("brick",Ut,u/2+.8,et+B*.8,6,u+1.6,2.5);for(let Mt=0;Mt<a;Mt++)S("window2",Ut,3.65+6.6*Mt,et+B*2.2,3.35,4.85,.52)}let nt=-C/2+(J+.5)*y;S("#294458",nt,3.3,et+B*2.2,8,6.4,.62),S(K,nt,6.66,et+B*3,15,.57,6),S("#6f382f",nt,7.9,et+B*2.73,13,2.13,.41),B>0&&(lt(F,nt,7.94,et+3,11,2.17),j(nt,et+3,14,4))}for(let B of[-1,1]){let et=B*($-4.8);Jt(0,u+3.6,et,C-2,8,M?3.1:4.7);for(let nt=0;nt<=G;nt+=2)S(ft,-C*.48+nt*y*.96,u+2,et,.42,3.4,.42);S(Y,0,u+.5,et,C-3,.44,1.7)}if(!k&&M){let B=v>=17?-1:1;S("brick",B*C/2,u*.55,0,2.45,u+2,12),S(K,B*(C/2+1.1),u+2,0,2,.54,12.5);for(let et=0;et<a;et++)S("window4",B*(C/2+1.32),et*6.6+3.5,0,.34,4,6)}for(let B of k?[0]:[-.33,.33])S("brick",B*C,u+2.18,0,9,4.3,b*.39),S(K,B*C,u+4.43,0,10,.42,b*.39+1);if(!M)for(let B=-3;B<=3;B++)S("#8ea5b3",B*3.5,u+.8,0,3.28,.87,5);return p}if(pt&&t===441){S("stone",0,1.4,0,C,2.8,b*.6),S("#93aebe",0,5,0,C,5,b*.6);for(let v of[-1,1]){S("#abc3d2",0,8,v*b*.145,C,1,b*.294);for(let k=-9;k<=9;k++)S(ft,k*7.3,4,v*b*.302,.43,8,.43)}Jt(0,8.7,0,C,b*.6,7);for(let v of[-1,1])for(let k=-2;k<=2;k++)for(let Q=-2;Q<=2;Q++)S(Q%2?"#66883b":"#976f4d",k*26,.4,v*(b*.45+Q*2),24,.58,1.7);return lt("\u667A\u80FD\u5B9E\u8BAD\u57FA\u5730",0,4.4,$*.63,23,3),p}if(m)return hh({x:t,z:e,p,blocks:Ai,piece:S,plate:lt,round:Ce,box:zn,leaf:Fe}),p;if(F==="\u4E13\u5BB6\u697C"||F==="\u6559\u5E08\u5BB6\u5C5E\u697C")for(let v of[-1,1])for(let k=1;k<a;k++)S(K,v*C*.31,6.6*k,$+1.8,C*.26,.48,3.6),S("#687f8c",v*C*.31,6.6*k+1.1,$+3.5,C*.26,1.7,.2);else if(F==="\u8001\u62A5\u544A\u5385"||F==="B\u5EA7\u62A5\u544A\u5385"){for(let v=-3;v<=3;v++)S("stone",v*C*.113,u*.43,$+2.1,1.4,u*.86,3.9);S(ft,0,u*.86,$+2,C*.87,1.3,5)}else if(U)for(let v of[-1,1])for(let k=-5;k<=5;k++)S(ft,k*C/12,u/2,v*$,1.1,u+1,3.6),S(Y,k*C/12,u+1,0,.48,.7,b);else if(pt)for(let v=-2;v<=2;v++)S("#708e99",v*C/5,u+1.55,0,C*.11,2.1,b*.8);else if(ct||F.includes("\u8D85\u5E02")||F==="\u5546\u4E1A\u8857"){S("#804137",0,6.4,$+2,C,1.1,4.4);for(let v=-4;v<=4;v++)S(ft,v*C/10,3.2,$+3.7,.38,6.3,.38)}else if(F.includes("\u5B66\u9662")&&!m){for(let v=-2;v<=2;v++)S("brick",v*C/6,u/2,$+.8,1.7,u,2.6);Jt(0,u+4,0,C*.65,b*.65,7)}if(S(g,0,u/2,0,C,u,b),S("stone",0,2.7,0,C+1,5.4,b+1),S(K,0,u,0,C+2,1,b+2),S("#79878f",0,u+.63,0,C-.5,.3,b-.5),!f&&!m&&!U&&C>74){for(let v of[-1,1]){let k=v*(C*.5-10),Q=b*.24,it=x?9:5.6;if(S(g,k,u+it/2,Q,15,it,12),S("window2",k,u+2.6,Q+6.1,11,3.2,.26),S(K,k,u+it,Q,17,.7,14),S("#667989",k,u+it+.5,Q,15,.42,12),!M&&b<55){S(g,k,u/2,b*.5+1,12,u,5);for(let X=0;X<a;X++)S("window0",k,3.65+6.6*X,b*.5+3.62,8,5.6,.28),S(K,k,6.6*X,b*.5+3.8,9,.56,1);S(K,k,u,b*.5+1,15,1.2,7)}}for(let v=-1;v<=1;v++)S("#b9c3c2",0,u+.97,v*b*.17,C*.6,.3,.24);for(let v=0;v<6;v++)S("#bdc6c7",-C*.27+v*4,u+1.66,-b*.28,3,1.8,3),S("#525f66",-C*.27+v*4,u+2.61,-b*.28,1,.15,1,Ce)}if(f||m)O(0,u+1,0,C+5,b+5,6);else if(!U){for(let v of[-1,1])S(K,0,u+1,v*b/2,C,1.4,.65),S(K,v*C/2,u+1,0,.65,1.4,b);for(let v=0;v<Math.floor(C/47);v++){let k=(v+.5)*C/Math.floor(C/47)-C/2;S("stone",k,u+2.3,-b*.22,10,4,7),S("#e2ded0",k,u+4.5,-b*.22,11,.5,8);for(let Q=-1;Q<2;Q++)S("#3e5868",k,u+1.35,b*.15+Q*3.2,16,.45,2.9)}}for(let v of[-1,1]){let k=v*b/2,Q=Math.floor(C/(U?9:7)),it=C/Q,X=Math.min(24,C*.28),G=v===1;for(let J=0;J<Q;J++){let B=(J+.5)*it-C/2;if(Math.abs(B)<X*.45)continue;let et=U||ct;for(let nt=0;nt<a;nt++)S("window"+Math.floor(_t()*6),B,3.82+nt*6.6,k+v*.38,it*(et?.91:.72),et?5.4:4.15,.23);(J%4===0||U)&&S(K,B-it*.46,u/2,k+v*.82,1.15,u,2)}for(let J=1;J<a;J++)S(K,0,J*6.6,k+v*.55,C,.49,1.5);for(let J=0;J<a;J++)for(let B=-1;B<=1;B++)S("window2",v*(C/2+.5),3.8+J*6.6,B*b*.21,.26,4.1,Math.min(5,b*.16));for(let J of[-1,1]){let B=J*(C/2-4.6);S(g,B,u*.51,k+v*1,9,u*1.02,3);for(let et=0;et<a;et++)S("window1",B,3.7+et*6.6,k+v*2.6,5.9,4.7,.3);S(K,B,u*1.02,k+v*1.5,10,.8,4)}let y=u+4;S(g,0,y/2,k+v*1.6,X+4,y,4);for(let J=0;J<a;J++)for(let B=-1;B<2;B++)S("window"+(J%2?1:4),B*X/3,J*6.6+3.5,k+v*3.8,X/3-.18,6.45,.3);for(let J of[-1,1])S("stone",J*X*.52,y/2,k+v*4,1.5,y,2);S(K,0,y,k+v*2,X+6,.85,7),m&&O(0,y+.6,k+v*1.8,X+11,14,4),S("#576672",0,7.4,k+v*6,X+3,.7,6);for(let J of[-1,1])S(K,J*(X*.45),3.7,k+v*8,.38,7,.38,Ce);for(let J=0;J<4;J++)S("stone",0,.26+J*.23,k+v*(9-J*.55),X+3-J,.48,1.4);if(G){let[J,B]=I(0,k+4.95);S("#56362d",0,9,k+4.3,X,2.85,.68),mA(p.name,J,9,B,X*.92,2.62,R)}}return p}{let i=ji(256,256);for(let e=0;e<16;e++)for(let n=-1;n<5;n++)i.fillStyle=["#89877f","#8b887e","#93918a","#87837a"][(e*5+n*3+4)%4],i.fillRect(n*64+e%2*32,e*16,64,16),i.fillStyle="#736f68",i.fillRect(n*64+e%2*32,e*16,64,1.8),i.fillRect(n*64+e%2*32,e*16,1.4,16);xr("greyBrick",i),ze.greyBrick.onBeforeCompile=ze.brick.onBeforeCompile,ze["#343946"]=new ce({color:"#39404a",side:qe});let t=ze["#343946"];t.userData.snow=!0,t.onBeforeCompile=e=>{e.uniforms.quarter=pn,e.vertexShader=`attribute float driftMask; varying float tileSnow;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    float line=.20+.054*sin(position.x*19.)+.023*cos(position.x*33.);
    tileSnow=mix(.034+.81*driftMask*driftMask,.977,smoothstep(line,line+.19,abs(position.z)));`),e.fragmentShader=`varying float tileSnow;uniform float quarter;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    if(quarter>2.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.83,.902,.986),tileSnow);`)}}var td=JA("\u56FE\u4E66\u9986",858,1186,65,189,6,0,0,10,"\u4F4D\u4E8E\u5B54\u96C0\u5C9B\u4E1C\u4FA7\uFF0C\u4E0E\u65B0\u4E3B\u697C\u76F8\u8FDE\u3002\u53EF\u4ECE\u4E1C\u95E8\u5E7F\u573A\u524D\u5F80\u9605\u89C8\u533A\u3002","ref30");JA(td,926,1190,81,71,6);JA("\u65B0\u4E3B\u697C \xB7 F\u5EA7",996,1198,53,154,6,180,0,8,"\u884C\u653F\u697C\u897F\u63A5\u56FE\u4E66\u9986\uFF0C\u4E1C\u4FA7\u6A2A\u8DEF\u5BF9\u9762\u662F\u65D7\u53F0\u548C\u4E2D\u592E\u8349\u576A\u3002");JA("E\u5EA7\u6559\u5B66\u697C",939,1266,69,23,5);for(let i of[["A\u5EA7\u6559\u5B66\u697C",1108,1550,160,29,5,-48],["B\u5EA7\u6559\u5B66\u697C",1050,1501,150,30,5,-39,0,6,"\u897F\u4FA7\u8FDE\u63A5 B \u5EA7\u62A5\u544A\u5385\uFF0C\u5E73\u9762\u56FE\u6807\u6CE8\u4E8C\u697C\u6709\u9636\u68AF\u6559\u5BA4 21\u300122\u3002"],["C\u5EA7\u6559\u5B66\u697C",999,1432,159,25,5,-30],["D\u5EA7\u6559\u5B66\u697C",952,1358,161,25,5,-23],["\u534E\u5B87\u9910\u5385",917,1445,34,82,4,-27,1],["B\u5EA7\u62A5\u544A\u5385",983,1554,47,146,4,-39],["G\u5EA7",997,1096,28,52,5],["H\u5EA7\u6559\u5B66\u697C",916,1047,176,32,6,21,0,11,"\u516D\u5C42\u6559\u5B66\u697C\uFF0C\u4E1C\u897F\u4E24\u7AEF\u8FDE\u63A5 I \u5EA7\u3002\u53EF\u5C55\u5F00\u697C\u5C42\u67E5\u770B\u5916\u89C2\u3002"],["I\u5EA7\u6559\u5B66\u697C",967,945,166,31,5,21],["J\u5EA7\u5B9E\u9A8C\u697C",1012,865,136,32,5,40],["K\u5EA7\u5B9E\u9A8C\u697C",1090,800,140,33,5,48,0,6],["\u4F53\u80B2\u9986",1224,697,110,95,4,0,3,7],["\u5BA4\u5185\u4F53\u80B2\u9986",1192,2212,113,190,3,0,3],["\u82B1\u56ED\u9910\u5385",808,710,139,92,3,0,1,7],["\u521B\u65B0\u521B\u4E1A\u5927\u697C",625,766,92,40,5,-45,0,6,"\u4E0E\u5546\u4E1A\u8857\u5171\u7528\u8F6C\u89D2\u697C\u4F53\uFF0C\u4E3B\u5165\u53E3\u671D\u4E1C\u5357\u4FA7\u8DEF\u53E3\u3002","352179dcd77965cc"],["\u827A\u672F\u4E0E\u4F20\u5A92\u5B66\u9662",650,527,58,151,5,0,0,5],["\u4E13\u5BB6\u697C",792,353,105,33,4,10],["\u667A\u80FD\u5B9E\u8BAD\u57FA\u5730",441,723,135,74,2],["\u5B9E\u8BAD\u57FA\u5730",85,474,81,54,3],["\u8D85\u5E02",220,465,73,26,2,0,1],["\u660E\u5FB7\u9910\u5385",673,1840,108,47,2,0,1,7,"\u5357\u533A\u7BEE\u7403\u573A\u548C\u9636\u68AF\u6559\u5BA4\u4E4B\u95F4\u7684\u7B2C\u4E09\u9910\u5385\u3002\u5165\u53E3\u4E0A\u65B9\u4E3A\u5916\u5ECA\u4E0E\u5706\u7A97\uFF0C\u5E97\u94FA\u4F9D\u7167\u5B9E\u62CD\u65F6\u7684\u6837\u5B50\u5448\u73B0\u3002","airming"],["5\u53F7\u697C",494,1837,108,38,4],["\u6625\u6765\u5B66\u9662",948,1970,126,44,1,0,0,8,"\u540E\u82B1\u56ED\u5357\u4FA7\uFF0C\u4E24\u5EA7\u5355\u5C42\u9662\u843D\u76F8\u63A5\u3002\u9762\u5411\u5EFA\u7B51\uFF0C\u5DE6\u4FA7\u95E8\u4E0A\u60AC\u6709\u6625\u6765\u5B66\u9662\u533E\u989D\uFF0C\u53F3\u4FA7\u65E0\u533E\u3002\u4E2D\u95F4\u662F\u4E24\u9662\u5171\u7528\u7684\u53A2\u623F\u3002","2112843c93740d52"],["\u8001\u4E3B\u697C",578,2194,168,44,4,0,0,9,"\u5357\u95E8\u6B63\u5BF9\u7684\u6821\u56ED\u5EFA\u7B51\uFF0C\u897F\u4FA7\u4E3A\u8001\u62A5\u544A\u5385\u3002","oldhall"],["\u8001\u62A5\u544A\u5385",454,2193,49,42,3],["1\u53F7\u697C",686,2282,85,23,4,0,0,6,"\u5317\u63A5\u8001\u4E3B\u697C\uFF0C\u8FDE\u5ECA\u4E0B\u53EF\u4EE5\u6B65\u884C\u3002\u5357\u4FA7\u8F66\u9053\u5411\u4E1C\u63A5\u67AB\u6797\u9910\u5385\u4E00\u7EBF\u7684\u5357\u5317\u4E3B\u8DEF\u3002"],["2\u53F7\u697C",474,2282,83,23],["3\u53F7\u697C",435,2321,21,52],["4\u53F7\u697C",690,2109,71,26],["\u67AB\u6797\u9910\u5385\u2460",810,2227,68,31,2,0,1],["\u67AB\u6797\u9910\u5385\u2461",810,2120,68,28,2,0,1],["\u751F\u6D3B\u8D85\u5E02",810,2052,68,34,2,0,1]])JA(...i);function gl(i,t,e,n,A,a=8.4){let r=Math.atan2(n-t,e-i),o=Math.hypot(e-i,n-t),s=(i+e)/2,l=(t+n)/2;function c(d,p,f,x,h=0){ut(d,s-yt(r)*h,p,l+Rt(r)*h,o,f,x,r)}let u=Math.ceil(o/6);for(let d=1;d<=A;d++){let p=6.6*d;c("#e7e2d7",p,.7,a+.55);for(let f of[-1,1]){let x=f*(a/2-.3);if(c("#784234",p-.51,.4,.58,x),d!==A){c("#bbcec9",p+1.18,1.63,.22,x),c("#f9f1de",p+2.05,.22,.46,x),c("#496372",p+2.32,.13,.18,x);for(let h=1;h<u;h++){let m=o*h/u;ut(h%3===0?"brick":"#ebe2d6",i+m*Rt(r)-yt(r)*x,p+3.3,t+m*yt(r)+Rt(r)*x,h%3===0?1.16:.39,6.6,.59,r)}}}}c("#596773",A*6.6+.46,.26,a+1);for(let d of[-1,1])c("#f4ede1",A*6.6+.79,.47,.3,d*(a/2+.16))}function xm(i,t,e){let n=Ai.find(a=>a.p.name.startsWith(i+"\u5EA7")),A=t*(n.w/2-e);return[n.x+A*Rt(n.a),n.z+A*yt(n.a)]}for(let[i,t]of["AB","BC","CD","HI","IJ","JK"])for(let e of[-1,1]){let n=e<0&&"ABC".includes(i)?35:10;gl(...xm(i,e,n),...xm(t,e,n),5)}gl(992,1260,1021,1336,4);gl(997,1095,1014,1063,4);for(let i=0;i<4;i++)JA("\u9636\u68AF\u6559\u5BA4 "+(13-i*4)+"\u2013"+(16-i*4),i%2?669:496,i<2?1937:2036,108,38,2,0,0,4,"\u8001\u6559\u5B66\u533A\u7684\u53CC\u8DE8\u5F27\u5F62\u7EA2\u9876\u6559\u5BA4\u3002\u5C4B\u9876\u4E0E\u7EC4\u56E2\u4F4D\u7F6E\u53C2\u8003\u5357\u533A\u822A\u62CD\uFF0C\u95E8\u7A97\u3001\u5165\u53E3\u4E0E\u5BA4\u53F7\u5E03\u5C40\u4E3A\u793A\u610F\u3002","airred");function xo(i,t,e,n=140,A=31){JA(i+"\u53F7\u5BBF\u820D\u697C",t,e,n,A,6,0,5,[12,18,27,8].includes(i)?5:0)}[2334,2299,2265,2191,2160,2087,1985,1936,1880,1834].forEach((i,t)=>xo(t+1,810,i,65,22));[1353,1289,1185,1118,1014,948,887].forEach((i,t)=>xo(t===6?25:t+11,506,i,138));[602,523,444].forEach((i,t)=>xo(17+t,809,i));[547,481,404,312].forEach((i,t)=>xo(20+t,1016,i));for(let i of[[26,263,166],[27,263,69],[28,221,318,94],[29,98,318,100],[30,180,415,166],[31,82,69,108],[32,310,415,53],[33,311,318,49]])xo(...i);ge("\u5929\u9E45\u6E56",724,1371,2,0,10,"\u4F4D\u4E8E\u5357\u64CD\u573A\u4E0E\u6559\u5B66\u533A\u4E4B\u95F4\uFF0C\u6CBF\u6E56\u5411\u5317\u53EF\u5230\u5B54\u96C0\u5C9B\u3002","d5e56dabba6999aa");ge("\u5B54\u96C0\u5C9B",701,1084,2,3,9,"\u56FE\u4E66\u9986\u897F\u4FA7\u7684\u6E56\u5FC3\u666F\u89C2\uFF0C\u5BFC\u822A\u7EC8\u70B9\u8BBE\u5728\u5CB8\u8FB9\u3002");ge("\u5357\u64CD\u573A",539,1623,3,0,9,"\u573A\u5730\u56DB\u5468\u6709\u56F4\u7F51\uFF0C\u897F\u4FA7\u4E3A\u7530\u5F84\u573A\u770B\u53F0\u3002\u53EF\u4ECE\u64CD\u573A\u5357\u95E8\u548C\u4E1C\u95E8\u8FDB\u5165\u3002","rostrum");ge("\u5317\u64CD\u573A",1187,175,3,0,8);ge("\u5357\u533A\u7BEE\u7403\u573A",748,1659,3,0,5,"\u5357\u7530\u5F84\u573A\u4EE5\u4E1C\u7684\u5F00\u653E\u5F0F\u7BEE\u7403\u573A\u3002");ge("\u64CD\u573A\u5357\u95E8",538,1784,3,7,3,"\u5357\u7530\u5F84\u573A\u5357\u4FA7\u5165\u53E3\u3002");ge("\u64CD\u573A\u4E1C\u95E8",635,1623,3,7,3,"\u5357\u7530\u5F84\u573A\u4E1C\u4FA7\u5165\u53E3\u3002");ge("\u5317\u533A\u7BEE\u7403\u573A",897,133,3,5,4,"\u5317\u64CD\u573A\u897F\u4FA7\u7684\u5BA4\u5916\u7403\u573A\u3002");ge("\u4E1C\u5317\u7BEE\u7403\u573A",1204,442,3,5,3,"\u5317\u64CD\u573A\u5357\u4FA7\u7684\u5BA4\u5916\u7BEE\u7403\u533A\u3002");ge("\u5546\u4E1A\u8857",678,698,1,18,4,"\u521B\u65B0\u521B\u4E1A\u5927\u697C\u6CBF\u8857\u5546\u4E1A\u90E8\u5206\u3002","352179dcd77965cc");ge("25\u53F7\u697C\u4E1C\u8F6C\u76D8",678,856,4,5,2,"25\u53F7\u5BBF\u820D\u697C\u4E1C\u5317\u65B9\u5411\u7684\u5F02\u5F62\u5BFC\u6D41\u5C9B\uFF0C\u8DEF\u8FB9\u6709\u9650\u901F\u63D0\u9192\u3002");var Im=ge("\u4F53\u80B2\u9986\u5E7F\u573A\u96D5\u5851",1237,788,3,13,6,"\u957F\u65B9\u5F62\u6DF7\u51DD\u571F\u57FA\u5EA7\u4E0A\u6709\u4E09\u540D\u7403\u5458\uFF0C\u4E00\u4EBA\u6301\u7403\u8DC3\u8D77\uFF0C\u4E24\u4EBA\u4E3E\u81C2\u9632\u5B88\u3002","sportbronze");ge("\u52A8\u7269\u56ED",113,655,2,4,6,"\u6CBF\u897F\u95E8\u5185\u4FA7\u9053\u8DEF\u5411\u897F\u5317\u8D70\uFF0C\u89C2\u8D4F\u533A\u6709\u9E35\u9E1F\u548C\u5B54\u96C0\u3002");ge("\u9ED1\u5929\u9E45\u89C2\u666F\u53F0",658,1375,2,2,4,"\u5929\u9E45\u6E56\u897F\u5CB8\u89C2\u8D4F\u70B9\uFF0C\u4E34\u6C34\u53EF\u770B\u5230\u7ED3\u4F34\u6E38\u52A8\u7684\u9ED1\u5929\u9E45\u3002","ref47");ge("\u8FD0\u6CB3\u516C\u56ED",769,-150,2,9,8,"\u6821\u56ED\u5317\u4FA7\u9053\u8DEF\u4EE5\u5317\uFF0C\u6CBF\u5468\u5546\u6C38\u8FD0\u6CB3\u5E03\u7F6E\u3002\u6A21\u578B\u4ECE\u4E1C\u95E8\u5916\u6CBF\u6821\u754C\u6B65\u9053\u524D\u5F80\uFF0C\u5B9E\u9645\u901A\u884C\u8BF7\u4EE5\u73B0\u573A\u4E3A\u51C6\u3002");ge("\u6821\u56ED\u5317\u4FA7\u9053\u8DEF",1070,-56,4,3,3,"\u5B66\u6821\u5317\u5899\u548C\u8FD0\u6CB3\u516C\u56ED\u4E4B\u95F4\u7684\u9053\u8DEF\u3002\u8DEF\u540D\u548C\u8F66\u9053\u6570\u6CA1\u6709\u73B0\u573A\u6838\u5B9E\u3002");ge("\u897F\u95E8\u5916\u8DEF",151,896,4,2,3,"\u6CBF\u5BB6\u5C5E\u9662\u5357\u5899\u5916\u5411\u897F\u5EF6\u4F38\uFF0C\u548C\u56F4\u680F\u5185\u7684\u9053\u8DEF\u5206\u5F00\u3002");ge("\u5BB6\u5C5E\u9662\u5C0F\u95E8",128,827,4,6,4,"\u897F\u95E8\u5185\u6CBF\u56F4\u680F\u5411\u897F\u5230\u8DEF\u5C3D\u5934\uFF0C\u901A\u5F80\u6559\u5E08\u5BB6\u5C5E\u9662\u3002");var Cm=ge("\u6559\u5E08\u5BB6\u5C5E\u9662",128,775,5,33,6,"\u5BB6\u5C5E\u9662\u5357\u9762\u6709\u72EC\u7ACB\u5C0F\u95E8\uFF0C\u9662\u5185\u697C\u680B\u6570\u91CF\u3001\u95F4\u8DDD\u548C\u5C42\u9AD8\u6309\u793A\u610F\u6392\u5E03\u3002");for(let i of[744,796])for(let t of[70,186])JA(Cm,t,i,94,24,5,0,5);var XT=ge("\u6E56\u7554\u9910\u5385",555,1066,1,11,8,"14 \u53F7\u548C 15 \u53F7\u5BBF\u820D\u697C\u4E4B\u95F4\uFF0C\u73BB\u7483\u95E8\u9762\u671D\u5411\u5B54\u96C0\u5C9B\u548C\u5BF9\u5CB8\u56FE\u4E66\u9986\u3002\u62DB\u724C\u5199\u7740\u201C\u6E56\u7554\u98DF\u574A\u6B22\u8FCE\u4F60\u201D\u3002","lakesidedining");Ai.push({x:553,z:1066,w:40,d:69,h:10.6,a:0,p:XT});ge("1\u53F7\u697C\u524D\u4E3B\u8DEF",686,2311,4,1,3,"\u4ECE\u5357\u95E8\u5411\u4E1C\u7ECF 1 \u53F7\u697C\u95E8\u524D\uFF0C\u5728\u67AB\u6797\u9910\u5385\u4E00\u4FA7\u8F6C\u5411\u5317\u3002");ge("\u8001\u4E3B\u697C\u8FDE\u5ECA",652,2250,0,24,3,"\u8FDE\u63A5\u8001\u4E3B\u697C\u548C 1 \u53F7\u697C\uFF0C\u5E95\u5C42\u7559\u6709\u6B65\u884C\u901A\u9053\u3002");gl(652,2214,652,2272,4,10);for(let i of[2223,2237,2263])for(let t of[647.45,656.55])ut("stone",t,3.27,i,1.28,6.57,1.28),ut("#977873",t,.63,i,1.77,1.16,1.77);ge("\u4E1C\u95E8",1320,1200,4,15,9,"\u5F27\u5F62\u4E09\u8DE8\u95E8\u697C\uFF0C\u6821\u540D\u4F4D\u4E8E\u6B63\u4E2D\u3002\u6CBF\u4E2D\u592E\u8349\u576A\u4E24\u4FA7\u53EF\u5230\u8FBE\u65B0\u4E3B\u697C\u3002","east");function DT(){let i=ji(512,256);i.fillStyle="#c5927e",i.fillRect(0,0,512,256);for(let r=0;r<4;r++)for(let o=0;o<4;o++)i.fillStyle=["#dfb49e","#d8ad98","#d2a693","#d6a993"][(r+3*o)%4],i.fillRect(r*128+2,o*64+2,125,61);xr("roseStone",i),ze.roseStone.onBeforeCompile=ze.brick.onBeforeCompile;let t="#ca9c84",e="#955f4d",n="#d9bba6";function A(r,o=0){return[1320+r*r*.00575+o,1200-r]}function a(r,o,s,l,c,u,d){let[p,f]=A(o,l),x=-Ft/2+Math.atan(.0115*o);ut(r==="sand"?"roseStone":r,p,s,f,c*Math.hypot(1,.0115*o),u,d,x)}for(let r=-16;r<=16;r++){let o=r*3.6;for(let s of[0,-16]){a("sand",o,21.8,s,3.69,7.8,5),a(n,o,25.83,s,3.76,.43,5.51),a(e,o,18.09,s,3.74,.33,5.37);for(let l=0;l<4;l++)a(e,o,19.4+l*1.61,s+2.53,3.72,.065,.08)}if(r%2===0){let[s,l]=A(o,-8);ut(n,s,22.7,l,14,.69,.72)}Math.abs(r)>=12&&a("#334350",o,22.77,3.36,1.25,2.93,.19)}for(let r of[-1,1]){for(let l of[r*20,r*51]){let c=Math.abs(l)===20?6.6:17;for(let p of[-16,0]){a("sand",l,9,p,c,18,6.4);for(let f=0;f<10;f++)a(e,l,1.69+f*1.71,p+3.24,c,.08,.11);a(t,l,1,p,c+1,2,7.7)}let[u,d]=A(l,-8);ut("roseStone",u,10,d,15,20,c*.84)}for(let l=-3;l<=3;l++)for(let c=0;c<3;c++){let[u,d]=A(50*r+l*2,4.9);ut("tree4",u+.61,4.5+c*5.6+2.4*yt(l*1.8),d,6.44,9.25,1,-Ft/2+.502*r,1,Sl)}let[o,s]=A(20*r,7.3);for(let l=0;l<3;l++)ut("stone",o,.48+l*.79,s,6.5-l,.88,5.5-l*.54);ut("#ede3d5",o,4,s,1.97,2.37,1.53,0,0,Fe),ut("#f0e8de",o+.8,6.42,s,1.92,1.83,1.77,0,0,Fe);for(let l of[-1,1])ut("stone",o+1.65,3.1,s+l*.94,1.22,1.93,.92),ut("#f7f1e5",o+.8,7.73,s+l*1.21,.52,.68,.43,0,0,Fe),ut("#675752",o+2.27,6.7,s+l*.52,.16,.16,.16,0,0,Fe);ut("#bf242a",o+1.89,5.16,s,1.11,.88,.92,0,0,Fe)}for(let r=0;r<4;r++){let o=-22.5+15*r,[s,l]=A(o,3.04);mA("\u5546\u4E18\u5B66\u9662"[r],s,21.8,l,6.47,7.22,-Ft/2+Math.atan(.0115*o),"#b52720")}}DT();var HT={south:"news/contents/349/27559.html",stands:"squ_tyxy/contents/3680/26763.html",rostrum:"news/contents/343/30127.html",east:"news/contents/343/30894.html",oldhall:"news/contents/343/30892.html",ref30:"squ_zsbtest/channels/3370.html"};function Km(i){return"https://www.sqxy.edu.cn/"+(HT[i]||"contents/108/7273.html")}function _T(){let i=ge("\u5357\u95E8",577,2360,4,5,10,"\u5317\u6D77\u4E1C\u8DEF\u4E00\u4FA7\u7684\u5165\u53E3\uFF0C\u6CBF\u6821\u540D\u5899\u4E24\u4FA7\u901A\u9053\u5411\u5317\u53EF\u5230\u8001\u4E3B\u697C\u3002\u7167\u7247\u4E2D\u7684\u7EA2\u8272\u62F1\u95E8\u4E3A\u8FCE\u65B0\u5E03\u7F6E\u3002","south");Ai.push({x:577,z:2360,w:43,d:3,h:5,a:0,p:i}),ut("stone",577,2.48,2360,43,4.96,3),ut("#e1dfd6",577,5,2360,43.6,.25,3.26),ut("#979289",577,.4,2360,44,.7,3.8);for(let t=0;t<4;t++)mA("\u5546\u4E18\u5B66\u9662"[t],562+t*10,2.75,2361.62,4.5,4.25,0,"#dfaf42");for(let t of[-1,1]){let e=577+t*48;Ai.push({x:e,z:2358,w:14,d:12,h:7,a:0,p:i}),ut("stone",e,3.45,2358,14,6.9,12),ut("window1",e,4.14,2364.1,12,3.7,.3),ut("window2",e-t*7,4,2358,.35,3.7,10),ut("#4a565b",e,7,2358,16,.48,14),ut("tile",e,7.2,2358,16,2,14,FA);let n=577+t*38;for(let A=0;A<7;A++)ut("#889599",n+.65*A*t,1.68,2361,.16,3.2,.32),ut("#303940",n+.65*A*t,.35,2361,.47,.54,.58);for(let A of[1,2.7])ut("#b4c4ca",n+2*t,A,2361,4.3,.19,.26);for(let A=0;A<26;A++){let a=577+t*(55+A*3.8);ut("#465259",a,1.97,2360,.17,3.8,.18),A%5===0&&ut("stone",a,2,2360,1.5,4,1.5)}for(let A of[.8,3.5])ut("#425359",577+t*103,A,2360,96,.24,.24);for(let A=0;A<8;A++)ut("#e8cb7b",577+t*23,1.2,2345+A*1.9,.14,2,.14,0,2,Ce)}for(let t=0;t<120;t++){let e=_t()*Ft,n=Math.sqrt(_t());ut(t%4?"#708e40":"#9bba4a",577+Rt(e)*n*21,.55,2362+yt(e)*n*3.6,1.6,.66,1,0,1,Fe)}}_T();var ed=ge("\u7530\u5F84\u573A\u770B\u53F0",426,1623,3,21,9,"\u5357\u64CD\u573A\u897F\u4FA7\u3002\u4E2D\u592E\u4E3A\u4E3B\u5E2D\u53F0\uFF0C\u767D\u8272\u819C\u9876\u4E24\u4FA7\u662F\u9732\u5929\u5EA7\u5E2D\u3002\u5BFC\u822A\u901A\u5F80\u8DD1\u9053\u65C1\u7684\u770B\u53F0\u5165\u53E3\u3002","stands");ge("\u83DC\u9E1F\u9A7F\u7AD9",412,1690,1,4,3,"\u7B2C\u4E00\u5F20\u8865\u5145\u56FE\u6807\u5728\u770B\u53F0\u897F\u5357\u4FA7\uFF0C\u5B9E\u9645\u53D6\u4EF6\u70B9\u8BF7\u4EE5\u73B0\u573A\u4E3A\u51C6\u3002");var Zp=ge("\u897F\u95E8",355,861,4,17,7,"\u4E2D\u95F4\u95E8\u697C\u9AD8\uFF0C\u4E24\u4FA7\u4F4E\u3002\u7EFF\u8272\u74E6\u9876\u4E0B\u6709\u5F69\u7ED8\u6A2A\u6881\u548C\u6731\u7EA2\u95E8\u67F1\uFF0C\u95E8\u65C1\u662F\u8B66\u52A1\u5BA4\u3002","westgate");ge("\u7F51\u7403\u573A",554,1431,3,1,2,"\u4F4D\u4E8E\u5357\u64CD\u573A\u5317\u4FA7\u3002");ge("\u540E\u82B1\u56ED",1024,1840,2,3,5,"\u4F4D\u4E8E\u6559\u5B66\u533A\u4E1C\u5357\u4FA7\uFF0C\u6CBF\u6B65\u6865\u53EF\u5230\u6E56\u5FC3\u7EFF\u5730\u3002");var qm=ge("\u6B27\u6D32\u5C0F\u9547",464,489,2,24,7,"\u827A\u672F\u697C\u897F\u4FA7\u7684\u6E56\u8FB9\uFF0C\u7EA2\u8272\u5854\u8EAB\u4E0A\u6709\u56DB\u7247\u683C\u6805\u53F6\u7247\uFF0C\u73B0\u72B6\u6309\u98CE\u8F66\u3001\u505C\u8F66\u533A\u548C\u5F00\u655E\u7684\u6E56\u7554\u5E7F\u573A\u5C55\u793A\u3002");function $T(i,t){return id(i,t)?.64:!Xe[0].visible||i<412||i>441||Math.abs(t-1623)>96?0:Math.abs(t-1623)<31?Math.min(3.5,(441-i)*.5):1+Math.floor((441-i)/2.05)*.81}function tS(){for(let i of[-1,1]){let t=1623+i*63.5;for(let e=0;e<14;e++){let n=440-e*2.05,A=1+e*.81;ut("#bdc3c4",n,A/2,t,2.08,A,65),ut("#e5e2da",n,A,t,2.05,.16,65);for(let a=0;a<50;a++){if(a%16<3)continue;let r=t-31.8+a*1.3,o=e<2||e===7?"#e4e9ec":a%16===3?"#77afda":"#467fac";ut(o,n,A+.41,r,1.16,.23,1.15),ut(o,n-.52,A+.9,r,.19,1.1,1.16),ut("#394957",n,A+.21,r,.56,.4,.52)}}ut("brick",412,5.95,t,1.3,11.9,65);for(let e=0;e<=13;e++)ut("#526066",412,13,t-32+e*4.95,.17,2.4,.17);for(let e of[12.65,14])ut("#56676e",412,e,t,.16,.15,65);for(let e=0;e<5;e++)ut("window2",411.22,5,t-24+12*e,.32,5.1,8)}ut("stone",423,1.75,1623,22,3.5,62);for(let i=0;i<10;i++)ut("#d3d1cc",440.65-i*.72,(i+1)*.175,1623,.75,(i+1)*.35,62);ut("brick",414,6.8,1623,2,10,60),mA("\u5546  \u4E18  \u5B66  \u9662",415.1,9,1623,26,4,-Ft/2);for(let i=-12;i<=12;i++)ut("#245984",425,4.6,1623+i*2,1.1,1.92,1.78),ut("#23507a",424.4,5.5,1623+i*2,.3,1.7,1.78);ut("#78503a",427,4.36,1623,1.65,1.7,52);for(let i=0;i<=6;i++){let t=1592+i*62/6;if(ut("#f0eee6",414,12,t,.33,19,.33,0,0,Ce),ut("#dddeda",425,16.6,t,27,.41,.42),i===6)break;let e=t+31/6,n=new He(27,62/6,20,14),A=n.attributes.position;for(let r=0;r<A.count;r++){let o=A.getX(r),s=A.getY(r),l=Math.pow(Math.max(0,1-Math.abs(s)*6/31),1.5)*Math.pow(1-Math.abs(o)/13.5,1.15);A.setXYZ(r,o,16.8+l*8+.6*Rt(s*.61),s)}n.computeVertexNormals();let a=new ee(n,new ce({color:16776690,side:qe}));a.position.set(425,0,e),a.castShadow=!0,Xe[0].add(a),ut("#e9e5db",425,21.5,e,.16,12,.16,0,0,Ce)}for(let i=-9;i<=9;i++)ut("#627780",433,4.54,1623+i*3.3,.12,2.14,.12);for(let i of[4.48,5.55])ut("#70828c",433,i,1623,.14,.14,60);for(let i of[-1,1]){let t=1623+i*98;for(let e of[-1,1])ut("#f5f6f0",538+e*7.8,2.42,t,.18,4.68,.18,0,2,Ce);ut("#ffffff",538,4.74,t,15.96,.23,.23,0,2);for(let e=-15;e<=15;e++)ut("#e9eee9",538+e*.51,2.4,t+i*3,.045,4.5,.045,0,2);for(let e=0;e<10;e++)ut("#fbffff",538,.28+e*.49,t+i*3,15.6,.048,.048,0,2)}for(let i of[536,573]){ut("#f7f7f7",i,.99,1431,32,1.64,.11,0,2);for(let t of[-1,1])ut("#404c47",i+t*16,1,1431,.21,2,.21,0,2)}for(let i of[455,621])for(let t of[1510,1736]){ut("#8d999f",i,17,t,.31,34,.31,0,2,Ce);for(let e=-2;e<=2;e++)for(let n=0;n<2;n++)ut("#49545e",i+e*1.5,33+n*1.4,t,1.4,1.31,.73,0,2),ut("#fff9e4",i+e*1.5,33+n*1.4,t+(t<1600?.39:-.39),1.18,1.1,.1,0,2)}}tS();Ai.push({x:464,z:489,w:15.2,d:15.2,h:23,a:0,p:qm},{x:1237,z:788,w:14,d:7.6,h:13.2,a:0,p:Im});for(let i of[-1,1])Ai.push({x:355+6.07*i,z:861,w:1.62,d:2.06,h:14.6,a:0,p:Zp}),Ai.push({x:355+21.87*i,z:861,w:16.3,d:9.8,h:8.6,a:0,p:Zp});_p(1);function Gm(i,t,e,n=0){let A=t-i.x,a=e-i.z;return Math.abs(A*Rt(i.a)+a*yt(i.a))<i.w+n&&Math.abs(a*Rt(i.a)-A*yt(i.a))<i.d+n}var bl=Ai.map(i=>({...i,w:i.w/2,d:i.d/2}));for(let i of[-1,1])for(let t of[20,51])bl.push({x:1312+.00575*t*t,z:1200+i*t,w:11,d:t===20?3.4:8.5,a:0});bl.push({x:1224,z:747,w:15.5,d:2.17,a:0},{x:1065,z:1200,w:3,d:12,a:0},{x:677,z:855,w:13,d:7,a:.17});var jm=[[407,1462,635,1462],[407,1462,407,1784],[407,1784,531,1784],[545,1784,635,1784],[635,1462,635,1616],[635,1630,635,1784]],eS=[...jm,[14,717,242,717],[14,717,14,827],[242,717,242,827],[14,827,123,827],[133,827,242,827],[0,861,325,861],[0,1,1334,1],[1333,1,1333,1116],[1333,1286,1333,2390]];function id(i,t){return i<861||i>1100||t<1792||t>2016?!1:((i-1024)/61)**2+((t-1840)/42)**2<1?!0:Math.abs((i-861)*45-(t-1795)*163)<3.25*169&&i<=1024||Math.abs((i-1024)*176-(t-1840)*76)<3.25*192&&t>=1840}function ho(i,t,e){if(t<0){let n=Ar(i);if(t<n+e&&t>n-94-13*Rt(i*.009)-e&&Math.abs(i-555)>5.1)return!0}return eS.some(([n,A,a,r])=>i>=n-e&&i<=a+e&&t>=A-e&&t<=r+e)||bl.some(n=>Gm(n,i,t,e))?!0:i>=653&&i<=665.3&&Math.abs(t-1375)<6.5||id(i,t)?!1:Ma.some(n=>(((i-n.x)*Rt(n.angle)+(t-n.z)*yt(n.angle))/n.w)**2+(((t-n.z)*Rt(n.angle)-(i-n.x)*yt(n.angle))/n.d)**2<1.04)}function nd(i,t,e){let n=e.x-t.x,A=e.z-t.z,a=Math.max(0,Math.min(1,((i.x-t.x)*n+(i.z-t.z)*A)/(n*n+A*A)));return{x:t.x+a*n,z:t.z+a*A}}var Vm=Xh(ji,mr);ze.bark=new ce({map:dr.bark});for(let i=0;i<6;i++)ze["tree"+i]=new ce({map:Vm[i%3===2?1:0],side:qe,alphaTest:.38});function uo(i,t,e,n="bark",A=1){let a=i.clone().lerp(t,.5),r=t.clone().sub(i);ut(n,a.x,a.y,a.z,e,r.length(),e,0,A,Ce);let o=Ea.get(n+":"+A+Ce.uuid).list.at(-1)[0],s=r.length();o.compose(a,new An().setFromUnitVectors(new ye(0,1,0),r.normalize()),new ye(e,s,e))}var Wn=new He(1,1,3,2);{let i=Wn.attributes.position;for(let t=0;t<i.count;t++){let e=i.getX(t),n=i.getY(t);i.setZ(t,.15-.43*e*e-.39*n*n+.077*e)}Wn.computeVertexNormals()}function xA(i,t,e,n){let A=4.63+e*(1.055+.264*yt(i*2.1+t)),a=.27*e*yt(i*.98+t);uo(new ye(i,0,t),new ye(i+a*.16,A*.68,t),e*.083),uo(new ye(i+a*.16,A*.65,t),new ye(i+a,A+e*.41,t+.11*e),e*.057),ut("#e1dfd5",i,1.32,t,e*.087,2.64,e*.087,0,1,Ce);let r=_t()*Ft;for(let s=0;s<3;s++){let l=r+s*2.094,c=Rt(l)*e*.654,u=yt(l)*e*.654,d=new ye(i+c,A+e*.53,t+u);uo(new ye(i+a*.16,A*.64,t),d,e*.043),uo(new ye(i+a*.043+c*.729,A*.903+e*.385,t+u*.729),new ye(i+c*.62+u*.285,A+e*.64,t+u*.66-c*.31),e*.018);for(let p of[-1,1]){let f=_t(),x=1.59+_t()*.46;ut("tree"+n,i+c*(.63+.38*f),A+e*(.19+f*.68),t+u*(.63+.38*f),x*e,e*(1.91+.59*f),e,l+p*.81,1,Wn);let h=Ea.get("tree"+n+":1"+Wn.uuid).list.at(-1)[0];yn.rotation.set(.63*(f-.29),-l-p*.81,.34*p*f,"YXZ"),yn.updateMatrix(),h.copy(yn.matrix)}}ut("tree"+n,i+a*.43,A+e*.97,t,e*1.92,1.98*e,e,r,1,Wn);let o=Ea.get("tree"+n+":1"+Wn.uuid).list.at(-1)[0];yn.rotation.set(-1.13,r,0,"YXZ"),yn.updateMatrix(),o.copy(yn.matrix)}function Ad(i,t,e=!1){if(!(i>874&&i<1024&&t>1930&&t<2028)&&!(!e&&i>1024&&i<1375&&t>1118&&t<1280)&&!(i>430&&i<734&&t>1812&&t<2094)&&!(i>524&&t>2199&&i<767||i>545&&i<646&&t>1011&&t<1123||i<350&&t>577&&t<903)&&!(i>321&&i<391&&t>826&&t<911||i>386&&i<583&&t>435&&t<513)&&!(i>1145&&t>737&&t<834||i>625&&i<738&&t>790&&t<895||i>1025&&i<1085&&t>1130&&t<1260||i>404&&i<649&&t>1440&&t<1808)&&!fa.some(([n,A])=>Math.abs(i-n)<17.5&&Math.abs(t-A)<27)&&!(t>1533&&t<1789&&i>645&&i<867||i>921&&i<975&&t>1936&&t<2027)){if(Mm.push([i,t]),e){ut("#dfdfd3",i,6,t,.133,11.99,.133,0,2,Ce),ut("#a49467",i,.96,t,.32,1.86,.32,0,2,Ce);for(let n of[1.89,9.85,10.71])ut("#ad985b",i,n,t,.26,.38,.26,0,2,Ce);for(let n=0;n<4;n++){let A=n*Ft*.5,a=i+1.33*Rt(A),r=t+1.33*yt(A);ut("#af9145",(i+a)/2,10.35,(t+r)/2,1.44,.117,.117,A,2),ut("#b09344",a,10.83,r,.078,1.08,.078,0,2,Ce),ut("#fef1c5",a,11.66,r,.469,.47,.469,0,2,Fe)}ut("#fef1c5",i,12.45,t,.621,.633,.621,0,2,Fe);return}ut("#39464c",i,6,t,.16,12,.16,0,2,Ce),ut("#324350",i,.8,t,.4,1.6,.4,0,2,Ce),ut("#fef1c5",i,11.8,t,.64,1.1,.64,0,2,Ce),ut("#34404a",i,12.45,t,1.25,.24,1.25,0,2,Ce),ut("#465258",i,12.7,t,.8,.34,.8,0,2,Ce)}}function iS(){for(let e=0;e<24;e++){let n=e*Ft/12;ut(e%3?"#537531":"#91a94c",678+Rt(n)*15,.82,855+yt(n)*7+Rt(n)*4,2.5,.98,1.82,n,1,Fe)}let i=ji(256,256);i.fillStyle="white",i.beginPath(),i.arc(128,128,126,0,2*Ft),i.fill(),i.strokeStyle="#d22c2e",i.lineWidth=19,i.beginPath(),i.arc(128,128,115,0,2*Ft),i.stroke(),i.fillStyle="#212731",i.font="bold 80px Microsoft YaHei",i.fillText("\u9650\u901F",48,156);let t=new ee(new He(4.4,4.4),new ce({map:mr(i),alphaTest:.4,side:qe}));t.position.set(660,6.35,853),t.rotation.y=-Ft*.57,Xe[2].add(t),ut("#8a999d",660,3.16,853,.13,6.24,.13,0,2,Ce),mA("\u5546\u4E1A\u8857",674.03,6.1,691,12.4,1.53,-Ft/2,"#fff3dd");for(let e=0;e<3;e++)ut(e===2?"#868182":"#bdb6aa",1065,.38+e*.29,1200,6-e*.93,.41,24-e*.87,0,2);for(let e=-1;e<=1;e++){let n=1200+7.8*e,A=e?24.75:26.55;ut("#c9cfd2",1065,A*.5,n,.158,A,.158,0,2,Ce),ut("#d8af57",1065,A+.2,n,.302,.31,.302,0,2,Fe),ut("#7f7978",1065,1.55,n,1.24,1.22,1.24,0,2)}for(let[e,n,A]of hA){let a=Ge(e,n),r=Math.atan2(n.z-e.z,n.x-e.x),o=Rt(r),s=yt(r);if(!(e.z<0||n.z<0||a<30||A<8||e.z>=2250&&n.z>=2250||e.x===355&&n.x===355&&e.z>846&&n.z>846))for(let l of[-1,1]){let c=e.x-s*l*(A/2+.24),u=e.z+o*l*(A/2+.24);ut("#d1c9b9",c+o*a/2,.21,u+s*a/2,a-23,.29,.55,r,2),ut("stone",c+o*a/2-s*l*1.7,.177,u+s*a/2+o*l*1.7,a-25,.26,3,r,2);for(let d=21;d<a-15;d+=35){let p=c+o*d-s*l*4.6,f=u+s*d+o*l*4.6;if(!(p>565&&p<641&&f>1014&&f<1118)&&!(p>1130&&f>740&&f<840||p>582&&p<720&&f>757&&f<901||p>1027&&p<1087&&f>1130&&f<1260||f>1533&&f<1788&&p>646&&p<851||f>1982&&f<2029&&p>921&&p<975||Math.abs(f-1190)<18&&p<850||f>2210&&Math.abs(p-585)<45||ho(p,f,3)||hA.some(([x,h,m])=>Ge({x:p,z:f},nd({x:p,z:f},x,h))<m*.5+3)))if(d%105===21){for(let x=-2;x<=2;x++)ut("#976242",p+s*l*x*.32,1,f-o*l*x*.32,4.4,.14,.27,r,2);for(let x of[-1,1])ut("#344453",p+o*x*1.6,.57,f+s*x*1.6,.24,.92,1.4,r,2);for(let x of[0,1,2])ut("#84432b",p-s*l*.79,1.36+x*.31,f+o*l*.79,4.4,.25,.14,r,2)}else for(let x=-4;x<5;x++)ut(x%2?"#538338":"#61923c",p+o*x*2,.83,f+s*x*2,1.8,1.04,1.42,r,1,Fe)}}}for(let e of Ma){let n=[],A=Math.ceil((e.w+e.d)*.8);for(let a=0;a<A;a++){let r=2*Ft*a/A,o=1+.056*yt(5*r)+.04*Rt(7*r),s=(e.w*o+1.25)*Rt(r),l=(e.d*o+1.25)*yt(r);n.push(new ye(e.x+s*Rt(e.angle)-l*yt(e.angle),.29,e.z+s*yt(e.angle)+l*Rt(e.angle)))}n.forEach((a,r)=>{let o=n[(r+1)%A],s=a.clone().lerp(o,.5),l=Math.atan2(o.z-a.z,o.x-a.x);if(!(Ge(s,vA(s))<6||Math.abs(s.z-1190)<15||Math.abs(s.z-1375)<15))if(ut("stone",s.x,.28,s.z,a.distanceTo(o)+.5,.45,1.35,l,2),r%19<13){ut("#e9e5d7",a.x,1.13,a.z,.32,2,.32,l,2);for(let c of[1,1.94])ut("#dadfda",s.x,c,s.z,a.distanceTo(o)+.2,.15,.18,l,2);for(let c=1;c<5;c++){let u=a.clone().lerp(o,c/5);ut("#dedfd6",u.x,1.18,u.z,.09,1.52,.09,l,2)}}else for(let c=0;c<12;c++)ut("#739447",s.x+_t()*3-1,1,s.z+_t()*3-1,.09,1+_t()*2,.1,l,1)})}}function nS(){return!Yn.active&&wt?re:pe}function AS(){let i=ji(512,512),t=i.createImageData(512,512);for(let f=0;f<t.data.length;f+=4){let x=135+_t()*116;t.data.set([x,x,x,255],f)}i.putImageData(t,0,0);let e=new vn(i.canvas);e.wrapS=e.wrapT=nn,e.anisotropy=8,Yh(pA,dr,pn,e);let n={value:0},A=new ee(new Si(4500,48,28),new Ti({side:Mi,depthWrite:!1,uniforms:{drift:n,dayPhoto:{value:dr.sky},grain:{value:e},nightMode:bi,winter:pn},vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D grain,dayPhoto;uniform float nightMode,winter,drift; varying vec3 dir;
 void main(){vec3 p=normalize(dir); float h=max(p.y,0.);
 vec3 sunDir=normalize(vec3(-.63,.78,.44));
 float light=max(0.,dot(sunDir,p));
 vec3 col=mix(vec3(.86,.914,.946),vec3(.04,.261,.652),smoothstep(-.08,1.,pow(h,.47)));
 col+=vec3(1.,.86,.68)*(.28*pow(light,6.)+.56*pow(light,55.)+3.*smoothstep(.9994,.99978,light));
 vec2 uv=p.xz/(.18+h)*.004+vec2(.21+drift*.000034,.04);
 float n=0.;float w=.5;for(int i=0;i<6;i++){n+=texture2D(grain,uv).r*w;w*=.53;uv=mat2(1.61,-1.28,1.28,1.61)*uv;}
 float cloud=smoothstep(.815,.927,n)*smoothstep(.015,.135,h);
 vec3 cover=mix(vec3(.62,.737,.86),vec3(1.,.986,.956),smoothstep(.813,.948,n));
 col=mix(col,cover+pow(light,4.)*.14,cloud*.96);
 vec2 photoUV=vec2(.192+atan(p.z,p.x)*.159155+drift*.000126,.5+asin(clamp(p.y,0.,1.))*.31831);
 vec2 dx=dFdx(photoUV),dy=dFdy(photoUV);
 dx.x-=floor(dx.x+.5);dy.x-=floor(dy.x+.5);
 vec3 clouds=textureGrad(dayPhoto,photoUV,dx,dy).rgb;
 col=mix(vec3(.715,.81,.897),clouds*1.12+vec3(.028,.032,.041),smoothstep(-.035,.103,h));
 if(winter>2.5)col=mix(col,vec3(.76,.82,.9),.62);
 if(nightMode>.5){
  col=mix(vec3(.057,.107,.193),vec3(.004,.009,.037),pow(h,.42));
  vec2 xy=p.xz/(p.y+1.15)*330.;
  float r=fract(sin(dot(floor(xy),vec2(58.2,94.1)))*9435.);
  float stars=step(.987,r)*(1.-smoothstep(.03,.36,length(fract(xy)-.5)))*smoothstep(.08,.36,h);
  float moon=length(p-normalize(vec3(-.52,.54,-1.)));
  col+=vec3(.64,.78,1.)*(stars*.78+.16*exp(-moon*7.)+1.-smoothstep(.044,.046,moon));
  col+=vec3(.052,.064,.11)*smoothstep(.84,.97,n)*smoothstep(.05,.2,h);
 }
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`}));Qe.add(A);let a=Ma.map(f=>{let x=new si;for(let h=0;h<100;h++){let m=2*Ft*h/100,M=1+.056*yt(5*m)+.04*Rt(7*m),U=f.w*M*Rt(m),E=f.d*M*yt(m);x[h?"lineTo":"moveTo"](f.x+U*Rt(f.angle)-E*yt(f.angle),-f.z-U*yt(f.angle)-E*Rt(f.angle))}return x}),r=new si;for(let f=0;f<=160;f++){let x=-160+f*10;r[f?"lineTo":"moveTo"](x,-Ar(x))}for(let f=160;f>=0;f--){let x=-160+f*10;r.lineTo(x,-Ar(x)+94+13*Math.cos(.009*x))}a.push(r);let o=ji(256,256),s=o.createImageData(256,256);for(let f=0;f<256*256;f++){let x=f%256*Ft/128,h=(f>>8)*Ft/128;s.data.set([128+37*Rt(9*x+yt(13*h))+14*yt(23*x+8*h),128+41*yt(17*h+2*Rt(7*x))+18*Rt(19*x+31*h),245,255],f*4)}o.putImageData(s,0,0);let l=new vn(o.canvas);l.wrapS=l.wrapT=nn;let c=new el(new $a(a),{textureWidth:512,textureHeight:512,waterNormals:l,sunDirection:Oi.position.clone().normalize(),sunColor:16774101,waterColor:2650229,distortionScale:.72,alpha:.78});c.material.transparent=!0,c.rotation.x=-Ft/2,c.position.y=.175,c.material.uniforms.size.value=2.4,Qe.add(c);for(let[f,x,h,m]of[[711,1e3,24,20],[693,1161,23,33],[1024,1840,67,47],[794,839,15,14]]){let M=new ee(new Pe(.94,1,1,40),new ce({color:8825430}));M.position.set(f,.08,x),M.scale.set(h,1,m),Qe.add(M),Tm.push(M)}let u=new ee(pA.geometry,new Rs({opacity:.29}));u.rotation.x=-Ft/2,u.position.set(670,.19,1200),u.receiveShadow=!0,Qe.add(u),gi.shadowMap.enabled=!0,gi.shadowMap.type=Vs,gi.shadowMap.autoUpdate=!1,Oi.castShadow=!0,Oi.shadow.mapSize.set(2048,2048),Object.assign(Oi.shadow.camera,{left:-145,right:145,bottom:-145,top:145,near:1,far:650}),Oi.shadow.camera.updateProjectionMatrix(),Oi.shadow.normalBias=.055,Oi.shadow.bias=-18e-5,Qe.add(Oi.target);let d=new ye(-1e3,0,0),p="";return()=>{A.position.copy(Xt.position),n.value=Yn.active||hr.active||Ta.active?md:NA.elapsedTime,rS(n.value),sS(n.value,nS());let f=!Yn.active&&wt||ue<490,x=!Yn.active&&wt?re:pe;u.visible=!!f&&!bi.value,c.visible=!!f&&(x.z<145||Ma.some(h=>Ge(x,h)<Math.max(h.w,h.d)+(wt?275:480))),c.material.uniforms.time.value=n.value*.6,c.material.uniforms.waterColor.value.set(bi.value?729148:pn.value===3?5604758:2650229),c.material.uniforms.sunColor.value.set(bi.value?6586020:16774101),f&&(Ge(x,d)>48||p!==Cn.join())&&(d.copy(x),p=Cn.join(),Oi.target.position.copy(x),Oi.position.copy(x).add(new ye(-150,240,105)),gi.shadowMap.needsUpdate=!0)}}function Nm(i,t,e){if(i>890&&i<1102&&t>1785&&t<1945||i<346&&t>590&&t<935||i>514&&i<654&&t>1011&&t<1124||t>2200&&i>517&&i<771||i>313&&i<399&&t>825&&t<901||i>377&&i<589&&t>428&&t<520||fa.some(([A,a])=>Math.abs(i-A)<19&&Math.abs(t-a)<30)||i>1139&&t>727&&t<854||i>572&&i<723&&t>753&&t<912||t>1934&&t<2027&&i>871&&i<1024||t>1532&&t<1788&&i>643&&i<853||i>389&&i<594&&t>816&&t<866||i>610&&i<733&&t>1855&&t<1921||(i>433&&i<558||i>607&&i<730)&&(t>1950&&t<1993||t>2050&&t<2092)||i>1010&&t>1135&&t<1264||i>795&&i<833&&t>1140&&t<1226||i>398&&i<655&&t>1399&&t<1789||i>518&&i<637&&t>2220||i>627&&i<686&&t>1350&&t<1396||i>556&&i<609&&t>1044&&t<1100||i>593&&i<824&&t>1170&&t<1210||t>2212&&i>547&&i<633||i>801&&i<831&&t>1080&&t<1295||i<8||t<8||i>1334||t>2380||ho(i,t,3)||Gm({x:1188,z:173,w:98,d:167,a:0},i,t)||i>432&&i<860&&t>1462&&t<1788||i>800&&i<1034&&t<200||i>1132&&t>350&&t<532||i>1030&&t>1140&&t<1260||hA.some(([A,a,r])=>Ge({x:i,z:t},nd({x:i,z:t},A,a))<r/2+2))return;let n=Math.floor(_t()*6);ho(i,t,e*.96)&&(e*=.7),!$i.some(([A,a,r])=>(i-A)**2+(t-a)**2<(.69*(r+e))**2)&&($i.push([i,t,e,n]),xA(i,t,e,n))}for(let[i,t,e]of hA)if(i.z>=0&&t.z>=0&&i.x<1341&&t.x<1341)for(let n=6,A=Ge(i,t);n<A;n+=15)for(let a of[-1,1]){let r=(t.x-i.x)/A,o=(t.z-i.z)/A,s=a*(e/2+6);if(!(i.z===847&&t.z===847||i.z===1795&&t.z===1795)&&!(i.z>=2250&&t.z>=2250||i.x<455&&i.z>1450&&i.z<1780)&&(Nm(i.x+r*n+o*s,i.z+o*n-r*s,(e>=18?5.8:4.5)+_t()*1.9),a===1&&n%60===6&&!(Math.abs(1190-(i.z+o*n))<16&&i.x<802))){let l=i.x+r*n+o*(s-4),c=i.z+o*n-r*(s-4);Ad(l,c)}}for(let i=0;i<4700;i++)Nm(_t()*1340,_t()*2380,3.1+_t()**1.53*6.35);for(let[i,t]of[[711,1e3],[693,1161],[794,839]])for(let e=0;e<16;e++){let n=_t()*6,A=_t()*(i===794?9:17);$i.push([i+A*Rt(n),t+A*yt(n),8]),xA(i+A*Rt(n),t+A*yt(n),7,2)}for(let i=0;i<56;i++){let t=i*Ft/28,e=(i+1)*Ft/28,n=54*(Rt(e)-Rt(t)),A=36*(yt(e)-yt(t)),a=1024+27*(Rt(t)+Rt(e)),r=1840+18*(yt(t)+yt(e));ut("#985847",a,.615,r,Math.hypot(n,A)+.58,.086,5.1,Math.atan2(A,n),2)}for(let i=0;i<41;i++){let t=i*2.4,e=Math.sqrt((i+.5)/41),n=1024+46*e*Rt(t),A=1840+29*e*yt(t);if(Math.abs((n-861)*45-(A-1795)*163)<1183&&n<1030||Math.abs((n-1024)*176-(A-1840)*76)<1344&&A>1834)continue;let a=4.6+2.8*_t(),r=i%3===0?2:4;$i.push([n,A,a,r]),xA(n,A,a,r)}for(let i of[1178,1186,1194,1257,1265,1273]){ut("stone",i,.554,818,4.67,.89,1.96,0,2),ut("#b6ab99",i,.947,818,4.82,.23,2.12,0,2),ut("#583625",i,1.08,818,4.39,.09,1.79,0,2);for(let t=0;t<23;t++){let e=i+1.91*yt(45*t),n=818+.54*Rt(8*t);ut("tree4",e,1.42,n,1.18,1.31,1,t*2.48,1,Wn),ut(t%2?"#efd2cc":"#db9a48",e,1.81+yt(t)*.16,n,.12,.119,.12,0,1,Fe)}}for(let[i,t,e,n]of[[1224,697,112,97],[1192,2212,115,192]]){let A=o=>(t<1e3?28:26)+12*Math.cos(o/12*1.51),a=new si;a.moveTo(-e/2,25);for(let o=-12;o<=12;o++)a.lineTo(o*e/24,A(o));a.lineTo(e/2,25),a.closePath();let r=new on(a,{depth:n,bevelEnabled:!1});ut(t<1e3?"#778992":"#b7c5c9",i,0,t-n/2,1,1,1,0,0,r);for(let o=-12;o<12;o++){let s=A(o+1)-A(o),l=e/24,c=new Be(Math.hypot(l,s)+.08,.61,n+1.4).rotateZ(Math.atan2(s,l));ut(o%3?"#e0e5e5":"#c7d1d4",i+(o+.5)*l,A(o)+s*.5,t,1,1,1,0,0,c),ut("#9da8ae",i+o*l,A(o)+.27,t,.14,.44,n+1.7)}}for(let i of[-1,1]){for(let t of[1105,1175,1245])Ad(t,1200+i*25,!0);for(let t=0;t<12;t++){let e=1084+t*16,n=1200+i*59,A=5.2+t%3*.45;$i.push([e,n,A,2]),xA(e,n,A,2)}}for(let i=0;i<7;i++){ut("#639133",1087+i*29,.48,1200,29,.88,34,0,1);for(let t of[-1,1])ut("#e3af48",1087+i*29,.65,1200+t*16,28,1.12,1.5,0,1)}for(let i=0;i<2;i++){let t=i?1024:861,e=i?1840:1795,n=i?1100:1024,A=i?2016:1840,a=Math.atan2(A-e,n-t),r=Math.hypot(n-t,A-e),o=i?42:25,s=i?113:r-59;ut("#a46550",(t+n)/2,.385,(e+A)/2,r,.53,7.82,a,2);for(let l of[-1,1]){let c=t-l*yt(a)*4,u=e+l*Rt(a)*4;for(let p of[1.49,2.48])ut("#ead9bf",c+Rt(a)*(o+s)/2,p,u+yt(a)*(o+s)/2,s-o,.24,.32,a,2);let d=Math.ceil((s-o)/6);for(let p=0;p<=d;p++){let f=o+(s-o)*p/d;ut("#ece4d3",c+Rt(a)*f,1.54,u+yt(a)*f,.54,2.28,.54,a,2)}}}function aS(){let i="#125b51",t=ji(256,256);t.strokeStyle="#23594e",t.lineWidth=2.1;for(let e=-256;e<512;e+=16)t.beginPath(),t.moveTo(e,0),t.lineTo(e+256,256),t.moveTo(e,0),t.lineTo(e-256,256),t.stroke();xr("chainlink",t,{side:qe,transparent:!0,opacity:.79,depthWrite:!1});for(let[e,n,A,a]of jm){let r=A===e?Ft/2:0,o=Math.hypot(A-e,a-n),s=Math.ceil(o/8);for(let l=0;l<=s;l++){let c=e+(A-e)*l/s,u=n+(a-n)*l/s;ut(i,c,4.33,u,.146,8.6,.146,r,0,Ce),l<s&&ut("chainlink",c+(A-e)/(2*s),4.36,u+(a-n)/(2*s),o/s,8,1,r,0,Sl)}for(let l of[.47,4.34,8.42])ut(i,(e+A)/2,l,(n+a)/2,o,.144,.144,r)}for(let[e,n,A,a]of[[538,1784,0,"\u64CD\u573A\u5357\u95E8"],[635,1623,-Ft/2,"\u64CD\u573A\u4E1C\u95E8"]]){for(let r of[-1,1])ut(i,e+r*7*Rt(A),4.8,n+r*7*yt(A),.64,9.6,.64,A),ut("#dfefdc",e+r*7*Rt(A),9.8,n+r*7*yt(A),.95,.31,.95,A);ut(i,e,8.46,n,14,2.2,.52,A),mA(a,e-yt(A)*.29,8.48,n+Rt(A)*.29,9.7,1.93,A,"#fffde8")}}aS();var Uo={part:ut,canvas:ji,tex:mr,materials:ze,box:zn,hip:FA,groups:Xe,plane:Sl,images:dr,night:bi,obstacles:bl,sign:mA};dh(Uo);fh(Uo);var rS=Qh(Uo);for(let i of[918,978])for(let[t,e,n,A]of[[-11,-3.6,3.54,3],[11,-3.6,2.38,0],[-11,10.35,2.88,2],[11,10.35,2.7,4]])$i.push([i+t,1970+e,n,A]),xA(i+t,1970+e,n,A);zh(Uo);for(let[i,t]of[[1879,[624,638,653,670,695,714,727]],[1972,[449,461,522,545,621,640,708,721]],[2071,[449,461,522,545,621,640,708,721]],[446,[391,415,437,462,486,510,534,558]]])for(let e of t){let n=i===446?5.2:i===1879?5.7:4.8;$i.push([e,i,n,3]),xA(e,i,n,3),i!==446&&ut("#766656",e,.161,i,3.45,.06,3.45,0,2)}for(let[i,t,e,n]of[[334,878,6,4],[381,871,7,2],[326,842,7,0],[401,506,5,2],[489,507,4,5],[444,503,4,2],[539,502,4,1]])$i.push([i,t,e,n]),xA(i,t,e,n);ut("stone",1363,.01,1200,74,.25,145,0,2);for(let i of[-1,1])for(let[t,e]of[2263,2276,2289,2332,2345].entries()){let n=577+(e>2320?43:38)*i;xA(n,e,5.6+t%2*.87,t%3===1?1:3),$i.push([n,e,5.6+t%2*.87,t%3===1?1:3]);for(let A=-3;A<=3;A++)ut("#57842f",n+A*.12,.84,e+2*A,1.45,1.03,1.77,0,1,Fe)}for(let[i,t,e]of[[798,1146,40],[798,1230,38],[530,2240,32],[639,2229,21],[644,1344,20],[640,1212,15]])for(let n=0;n<e*6;n++){let A=i+_t()*4-2,a=t+(_t()-.5)*e;ut("#527f30",A,.59,a,.54,.68,.58,0,1,Fe),ut(["#ef6e99","#faf0dd","#efbb36","#c74069"][n%4],A,1.01+_t()*.56,a,.27,.28,.29,0,1,Fe)}for(let i of[-1,0,1])ut("#d2dbdf",597+i*5,13,2234,.134,26,.134,0,2,Ce),ut("#b2afb1",597+i*5,.63,2234,2.6,1.14,2.6,0,2);var ad=tm(Xe[2]),rd=em(Qe,bi,pn);iS();function oS(){let i=48211,t=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;function e(A,a,r,o,s,l,c,u=0,d=zn){if(d===Fe&&s>=4){let p=Math.abs(Math.floor(a*55+o*33))%6,f=Math.max(s,c)*2.18,x=l*1.68,h=Math.max(r,x*.567);ut("bark",a,h*.475,o,s*.058,h,s*.058,0,5,Ce);for(let m of[0,1.571])ut("tree"+p,a,h,o,f,x,s,a+o+m,5,Wn)}else ut(A,a,r,o,s,l,c,u,5,d)}for(let A=0;A<4;A++){let a=ji(256,512);a.fillStyle=["#c3b59e","#d8d4cb","#b69785","#c2bfc0"][A],a.fillRect(0,0,256,512);for(let r=0;r<512;r+=32){a.fillStyle="#857f7c",a.fillRect(0,r,256,3);for(let o=0;o<256;o+=32)a.fillStyle=t()<.35?"#587184":"#526274",a.fillRect(o+3,r+5,21,20),a.fillStyle="#90acbc",a.fillRect(o+4,r+6,17,4),a.fillStyle="#bbb9b1",a.fillRect(o+11,r+5,2,20),o%96===0&&(a.fillStyle="#777d7c",a.fillRect(o,r+15,28,13),a.fillStyle="#eeeeed",a.fillRect(o,r+15,28,2))}xr("district"+A,a),ze["district"+A].onBeforeCompile=r=>{r.uniforms.dark=bi,r.fragmentShader=`uniform float dark;
`+r.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
    vec2 cell=floor(vMapUv*vec2(8.,16.));
    float light=step(.79,fract(sin(dot(cell,vec2(12.55,39.9)))*3668.7));
    if(diffuseColor.b>diffuseColor.r && diffuseColor.b<.53)totalEmissiveRadiance+=dark*light*vec3(.49,.29,.12);`)}}for(let A=-1900;A<3400;A+=184)for(let a=-1440;a<3700;a+=170){if(A>-290&&A<1650&&a>-510&&a<2600)continue;e("#929891",A,-.093,a+20,185,.225,171),e("#9aac81",A,.033,a+20,159,.103,146),e("#747c82",A+92,.049,a+20,21,.032,171),e("#797d80",A,.054,a+105,184,.035,15),e("#b6b39f",A+92,.077,a+20,.94,.012,170);let r=t()<.28;for(let s=0;s<(r?15:7);s++){let l=t()*6+6;e(s%3?"#567544":"#69834b",A-65+t()*130,l*.64,r?a-44+t()*125:a+78+t()*6,l,l*1.14,l,0,Fe)}if(r)continue;let o=20+t()**1.62*138;for(let s of[-1,1]){let l=A+s*43,c=a+t()*54,u=47+24*t(),d=32+t()*22,p=o*(.79+t()*.28);e("district"+(t()*4|0),l,p/2,c,u,p,d),e("#a3a4a4",l,p,c,u+2,2,d+2),e("#656b68",l+p*.091,.121,c-p*.067,u+.207*p,.038,d+.17*p),e("#a7a09a",l,p+3,c,u*.4,6,d*.52),e("#aaa9a2",l,.08,c,u+17,.2,d+16)}}function n(A,a,r,o){function s(l,c,u,d,p,f,x,h=zn){e(l,A+c*Rt(o)-d*yt(o),u,a+c*yt(o)+d*Rt(o),p,f,x,o,h)}s("#777e83",0,.041,0,r,.15,66);for(let l of[-1,1]){s("#e7e0cd",0,.131,l*.6,r,.025,.24),s("#dedecf",0,.132,l*27,r,.033,.39),s("#d1c9ba",0,.153,l*32,r,.08,9);for(let c=-r/2;c<r/2;c+=17){for(let d=1;d<3;d++)s("#eeeede",c,.134,d*l*9,8,.03,.34);if(Math.abs(c)<95)continue;s("#66594d",c,4.6,l*33,.36,9,.36,Ce);let u=5+t()*3;s(t()<.5?"#507b41":"#628b44",c,11.3,l*33,u,u*1.31,u,Fe)}}}n(1416,1200,2800,Ft/2),n(600,2440,1560,0),n(-87,427,940,Ft/2),n(342,1670,1473,Ft/2);for(let A=0;A<45;A++){let a=1584+A*35,r=133+A*51;if(e("#808982",a,0,1119,34,.14,55),A%5===0)for(let o=0;o<5;o++)e("#406935",1538+9*o,9,r,10,9+o*.96,11,0,Fe)}for(let A=0;A<54;A++){let a=960+A*26;e("#699055",268,7,a,12,10,13,0,Fe),A%8===0&&e("#878884",138,.087,a,322,.09,13)}for(let A=-143;A<=2440;A+=16)for(let a of[1477,-158]){let r=7+t()*8;e("#567940",a,r*.45,A,12,r,13,0,Fe)}for(let A=995;A<2320;A+=122)for(let a of[16,153]){let r=20+23*t();e("district2",a,r/2,A,105,r,39),e("#7b5653",a,r,A,112,11,43,0,FA),e("#d2caba",a,.13,A,133,.23,81)}for(let[A,a,r,o]of[[0,1,1334,0],[0,1,842,Ft/2],[0,861,328,0],[401,863,1525,Ft/2],[411,2385,98,0],[634,2385,702,0],[1333,1,1115,Ft/2],[1333,1286,1097,Ft/2]]){let s=A+r*.5*Rt(o),l=a+r*.5*yt(o);e("#98664f",s,1.28,l,r,2.5,.93,o),e("#ded2bc",s,2.61,l,r,.27,1.11,o);for(let c=0;c<r;c+=13)e("#b18c73",A+c*Rt(o),1.56,a+c*yt(o),1.49,3.1,1.46,o)}for(let A=0;A<24;A++){let a=1371,r=1104+A*8.14;if(!(Math.abs(r-1200)<59)){e(["#627481","#dde1e3","#444b58","#978279"][A%4],1+a,1.14,r,8,1.79,3.57),e("#526575",a,2.33,r,4.8,1.01,3.22);for(let o of[-1,1])for(let s of[-1,1])e("#27272a",a+1+o*2.59,.78,r+1.68*s,.78,.74,.38,0,Fe)}}}oS();lh({...Uo,tree:xA,trees:$i,sign:mA,round:Ce,leaf:Fe,sprayGeo:Wn,quarter:pn,streetLight:Ad,limb:uo,roadPaint:dl});var sS=uh(Xe[1]),lS=im(Xe[2],Mm),od=new oi;Xe[1].add(od);{let i=new _a(1,14,.16,5.97).rotateX(-Ft/2),t=new Si(1,6,5),e=[],n=[],A=new Ze;for(let[a,r]of[[753,1190],[747,1205],[663,1359],[750,1308],[713,1086],[836,846],[1171,1090],[992,1913]])for(let o=0;o<30;o++){let s=a+_t()*16-8,l=r+_t()*13-6;if(!Ma.some(u=>(((s-u.x)*Rt(u.angle)+(l-u.z)*yt(u.angle))/u.w)**2+(((l-u.z)*Rt(u.angle)-(s-u.x)*yt(u.angle))/u.d)**2<.875))continue;let c=.42+_t()*.67;if(A.position.set(s,.27+_t()*.06,l),A.rotation.set(0,_t()*6,0),A.scale.set(c,1,c),A.updateMatrix(),e.push(A.matrix.clone()),!(o%5))for(let u=0;u<6;u++){let d=u*Ft/3;A.position.set(s+.159*Rt(d),.559,l+.159*yt(d)),A.rotation.set(0,-d,-.57,"YXZ"),A.scale.set(.126,.325,.104),A.updateMatrix(),n.push(A.matrix.clone())}}for(let[a,r,o]of[[i,"#64a847",e],[t,"#ffb2c5",n]]){let s=new aA(a,new ce({color:r}),o.length);o.forEach((l,c)=>s.setMatrixAt(c,l)),od.add(s)}}Zh(ze,dr,bi);ze.bulb=ze["#fef1c5"]=new ce({color:"#fef1c5"});var sd=AS(),fl=[];for(let{geo:i,group:t,list:e}of Ea.values()){let n=e[0][1],A=new aA(i,ze[n]||new ce,e.length);if(A.castShadow=!["chainlink","backboard","acrylic"].includes(n),A.receiveShadow=t===0||n==="stone",n==="acrylic"&&(A.name="\u7BEE\u7403\u573A \xB7 "+e.length+" \u7247"),i===$p)A.receiveShadow=!0,A.material.onBeforeCompile=a=>{a.uniforms.hedgeGrain={value:dr.grass},a.uniforms.quarter=pn,a.vertexShader=`varying vec3 localBush;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localBush=position;`),a.fragmentShader=`varying vec3 localBush;uniform sampler2D hedgeGrain;uniform float quarter;
`+a.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec2 uvH=localBush.xy*vec2(.67,.43)+localBush.z*vec2(-.39,.35);
    float speck=texture2D(hedgeGrain,uvH*.77).g;
    float variation=texture2D(hedgeGrain,uvH*.14).g;
    diffuseColor.rgb*=clamp(.27+1.77*speck+1.19*variation,.44,1.51)*(.84+.21*localBush.y);
    if(quarter>2.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85,.91,.96),smoothstep(.36,.67,localBush.y+.35*speck));
   `)};else if((t===0||t===1&&n.startsWith("#"))&&!["acrylic","backboard","netting","streamer","gymGlass"].includes(n)&&!n.startsWith("window")&&n!=="chainlink"&&n!=="greyBrick"&&!A.material.userData.snow){let a=A.material,r=a.onBeforeCompile;a.userData.snow=!0,a.onBeforeCompile=o=>{r.call(a,o),o.uniforms.quarter=pn,o.vertexShader=`varying float snowTop;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   snowTop=step(.47,normal.y)*step(.32,max(instanceMatrix[3].y,position.y-1.));
   `),o.fragmentShader=`varying float snowTop;uniform float quarter;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   if(quarter>2.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.91,.98),snowTop*.91);`)},a.customProgramCacheKey=()=>r.toString()+"winter"}n.startsWith("tree")&&(A.customDepthMaterial=new wr({depthPacking:wu,map:ze[n].map,alphaTest:.5,side:qe}),i===Wn&&(A.material=A.material.clone(),A.material.onBeforeCompile=A.customDepthMaterial.onBeforeCompile=Dh)),e.forEach(([a,r,o],s)=>{A.setMatrixAt(s,a),o>=0&&Rm.push({mesh:A,i:s,m:a,floor:o}),r.startsWith("tree")?fl.push([A,+r[4]]):ze[r]||A.setColorAt(s,new Pt(r))}),Xe[t].add(A)}fl=[...new Map(fl)];var cS=["#86bf46 #e899ae #ffced9 #6eb845 #4c9b4e #b0d961","#477735 #6f903f #3a6940 #77974b #557c35 #335f36","#cd5731 #f29832 #efb935 #a94a30 #937a23 #739046","#c0d4dc #eaf4ff #ffffff #9daebe #68868a #dbe7ed"];function hl(i){bi.value=i;let t=pn.value;document.body.classList.toggle("night",!!i),Oi.color.set(i?10666751:ZT[t]),Oi.intensity=i?.57:2.32,cl.color.set(i?11257599:15398143),cl.groundColor.set(i?7693700:13490671),cl.intensity=i?.81:1.64,Qe.fog.color.set(i?3164012:t===3?14280174:12176868),Qe.background.set(i?1583950:12378623),pA.material.color.set(i?5333892:16777215),Tl.material.color.set(["#a4ca75","#87b966","#c6b46e","#e6eef2"][t]).multiplyScalar(i?.086:1),lS.visible=!!i,Il.light(i),ze.bulb&&ze.bulb.emissive.set(i?16768404:0),[...qt("daytime").children].forEach((e,n)=>{e.classList.toggle("active",n===i),e.setAttribute("aria-pressed",n===i)})}function ml(i){pn.value=i,od.visible=i===1,fl.forEach(([t,e])=>{let n=i===3&&e%3!==2;t.material.map=t.customDepthMaterial.map=Vm[n?2:e%3===2?1:0],t.material.alphaTest=n?.215:.41,t.material.color.set(n?"#d5d3cd":cS[i].split(" ")[e])}),gi.shadowMap.needsUpdate=!0,Tm.forEach(t=>t.material.color.set([9944424,8825430,11768646,14872049][i])),_p(i),hl(bi.value),[...qt("seasons").children].forEach((t,e)=>{t.classList.toggle("active",i===e),t.setAttribute("aria-pressed",i===e)})}var Rl=i=>'<i data-lucide="'+i+'"></i>',mi=qt("panel"),uS=qt("dock"),ld=qt("mini"),kA=qt("q"),OA=qt("tip"),vm=qt("pad"),Om=()=>Wp({icons:YT});function yl(i,t,e){t.forEach(([n,A,a],r)=>{let o=document.createElement("button");o.innerHTML=Rl(n)+A,o.style.setProperty("--c",a),o.onclick=()=>e(r),qt(i).append(o)})}yl("daytime",[["sun","\u767D\u5929"],["moon","\u591C\u665A"]],hl);yl("seasons",[["flower-2","\u6625","#ec79a7"],["sun","\u590F","#ff9d21"],["leaf","\u79CB","#e57a24"],["snowflake","\u51AC","#42afff"]],ml);yl("dock",[["orbit","\u9E1F\u77B0"],["footprints","\u7B2C\u4E00\u4EBA\u79F0"],["person-standing","\u7B2C\u4E09\u4EBA\u79F0"],["layers","\u56FE\u5C42"],["navigation","\u5BFC\u822A"]],i=>i<3?fd(i):i===3?mS():ud());var wt=0,Fi=null,me=null,Gi=!1,Cn=[!0,!0,!0,!0,!0,!0],Xp=!1,pe=new ye,re=new ye,xe,ti,ue,ui={},mo=0,Il=sm(),Pn=Il.root,pS=[[1181,763,1275,763],[1186,802,1210,759],[1240,820,1268,762],[642,825,676,776],[598,826,664,819],[591,823,658,799],[787,1150,787,1233],[790,1185,831,1185],[1029,1152,1029,1242],[557,2248,602,2248],[567,2258,568,2328]].map(([i,t,e,n])=>[{x:i,z:t},{x:e,z:n},7]),cd=lm(Xe[4],[...hA,...pS],ho);Qe.add(Pn);var Dp=0,ur=!1,ul=0;function km(i){Il.choose(i),[...qt("guide").querySelectorAll("button")].slice(0,2).forEach((t,e)=>{t.classList.toggle("active",e===i),t.setAttribute("aria-pressed",e===i)})}yl("guide",[["user-round","\u7537\u751F"],["user-round","\u5973\u751F"],["rotate-3-d","\u6B63\u9762"]],i=>{i<2?km(i):(ur=!ur,qt("guide").lastChild.lastChild.textContent=ur?"\u8DDF\u968F":"\u6B63\u9762",qt("guide").lastChild.setAttribute("aria-pressed",ur))});km(0);function vA(i){let t=1/0,e;for(let[n,A]of hA){let a=nd(i,n,A),r=Ge(a,i);r<t&&(t=r,e={...a,a:n,b:A,weight:n.penalty.get(A)||1})}return e}function dS(i,t){let e={\u660E\u5FB7\u9910\u5385:[686,1874],"\u9636\u68AF\u6559\u5BA4 1\u20134":[669,2062],"\u9636\u68AF\u6559\u5BA4 5\u20138":[496,2062],"\u9636\u68AF\u6559\u5BA4 9\u201312":[669,1963],"\u9636\u68AF\u6559\u5BA4 13\u201316":[496,1963]},n={\u6E56\u7554\u9910\u5385:[610,1066],"1\u53F7\u697C":[686,2311],"\u67AB\u6797\u9910\u5385\u2460":[748,2227],"\u67AB\u6797\u9910\u5385\u2461":[748,2120],\u6559\u5E08\u5BB6\u5C5E\u9662:[128,827],\u52A8\u7269\u56ED:[113,683],\u8FD0\u6CB3\u516C\u56ED:[769,-185],\u6821\u56ED\u5317\u4FA7\u9053\u8DEF:[1357,-56],\u9ED1\u5929\u9E45\u89C2\u666F\u53F0:[658,1375],\u5929\u9E45\u6E56:[658,1375],\u6625\u6765\u5B66\u9662:[918,2e3],\u8001\u4E3B\u697C:[577,2250]},A=u=>n[u.name]?vA({x:n[u.name][0],z:n[u.name][1]}):u===Im?vA({x:1236,z:799}):u===qm?vA({x:468,z:503}):u.name==="\u5317\u533A\u7BEE\u7403\u573A"?vA({x:897,z:25}):u.name==="\u4E1C\u5317\u7BEE\u7403\u573A"?vA({x:1300,z:442}):vA(u.name==="\u5357\u95E8"?{x:607,z:2360}:u===ed||u.name==="\u5357\u64CD\u573A"?{x:444,z:1623}:u);Object.assign(n,e);let a=A(i),r=A(t),o=new Set(fo);for(let u of fo)u.cost=1/0,u.prev=null;for(let u of[a.a,a.b])u.cost=Ge(a,u)*a.weight;for(;o.size;){let u;for(let d of o)(!u||d.cost<u.cost)&&(u=d);o.delete(u);for(let d of u.near){let p=u.cost+Ge(u,d)*u.penalty.get(d);d.cost>p&&(d.cost=p,d.prev=u)}}let s=[r.a,r.b].sort((u,d)=>u.cost-d.cost+(Ge(u,r)-Ge(d,r))*r.weight)[0],l=[r];if(!Number.isFinite(s.cost))return null;if(a.a!==r.a||a.b!==r.b)for(;s;)l.unshift(s),s=s.prev;l.unshift(a);for(let u=l.length-1;u>0&&l.length>2;u--)Ge(l[u],l[u-1])<.001&&l.splice(u,1);let c=0;for(let u=1;u<l.length;u++)c+=Ge(l[u-1],l[u]);return{pts:l,length:c,t}}function fS(){let i=qt("routeMap");if(i.hidden=!me||!!wt,i.style.display=i.hidden?"none":"block",i.hidden)return;let e=me.pts.map(A=>new ye(A.x,.4,A.z).project(Xt)).map(A=>[(A.x+1)*innerWidth*.5,(1-A.y)*innerHeight*.5]),n=e.map(([A,a],r)=>(r?"L":"M")+A.toFixed(2)+" "+a.toFixed(2)).join("");if(i.firstElementChild.getAttribute("d")!==n){for(let A of i.querySelectorAll("path"))A.setAttribute("d",n);i.querySelectorAll("g").forEach((A,a)=>{let[r,o]=a?e.at(-1):e[0];A.setAttribute("transform","translate("+r+" "+o+")")})}}var _i=new oi;Qe.add(_i);function dA(){qt("progress").hidden=!0,document.body.classList.remove("routing"),me=null,Gi=!1;for(let i of _i.children)i.geometry.dispose(),i.material.dispose();_i.clear(),OA.hidden=!0}function hS(){let i=Gi&&!!me&&!!wt;if(qt("progress").hidden=!i,!i)return;OA.hidden=!0;let{pts:t,index:e,length:n,t:A}=me,a=Ge(re,t[e]),r=a,o=a,s="\u2191",l="\u6CBF\u8DEF\u7EBF\u76F4\u884C";for(let u=e;u<t.length-1;u++){let d=t[u-1],p=t[u],f=t[u+1];if(r+=Ge(p,f),s!=="\u2191")continue;let x=Math.atan2((p.x-d.x)*(f.z-p.z)-(p.z-d.z)*(f.x-p.x),(p.x-d.x)*(f.x-p.x)+(p.z-d.z)*(f.z-p.z));Math.abs(x)>.38&&o<105&&(s=x>0?"\u21B1":"\u21B0",l=Math.round(o*.59)+" \u7C73\u540E"+(x>0?"\u53F3\u8F6C":"\u5DE6\u8F6C")),o+=Ge(p,f)}r<21&&(l="\u5373\u5C06\u5230\u8FBE",s="\u25C9");let c=l+" \xB7 \u5269\u4F59 "+Math.ceil(r*.59)+" \u7C73";qt("turnText").textContent!==c&&(qt("turnText").textContent=c,qt("turnIcon").textContent=s,qt("targetName").textContent=A.name),qt("bar").style.transform="scaleX("+Math.max(0,1-r/Math.max(.001,n))+")"}qt("quit").onclick=()=>{dA(),UA()};function Fm(i,t){if(dA(),Fi=t,me=dS(i,t),!me||me.length<.1){Di("\u6821\u56ED\u5BFC\u822A",me?"\u5DF2\u7ECF\u5728\u7EC8\u70B9\u9644\u8FD1\u3002":"\u6682\u65F6\u6CA1\u6709\u8FDE\u901A\u7684\u6B65\u884C\u8DEF\u7EBF\u3002"),dA();return}let e=new Ni;me.pts.forEach((d,p)=>{let f=new ye(d.x,1,d.z);if(e.expandByPoint(f),p){let x=me.pts[p-1],h=Ge(x,d);for(let m of[0,1]){let M=new ee(new Be(m?1.65:2.2,.1,h+3),new Ci({color:m?552191:16777215})),U=(d.x+x.x)/2,E=(d.z+x.z)/2;M.position.set(U,(id(U,E)?.83:.4)+m*.07,E),M.rotation.y=Math.atan2(d.x-x.x,d.z-x.z),_i.add(M)}}}),wt=0,e.getCenter(pe);let n=e.getSize(new ye),A=innerWidth>740?328:0,a=innerWidth>740?119:143,r=innerWidth>740?137:282,o=Math.max(120,innerWidth-A-168),s=Math.max(80,innerHeight-a-r);ue=Math.max(124,Math.max(n.x/o,n.z/s)*innerHeight/.826),pe.x-=A*.5*ue*.847/innerHeight,pe.z+=(r-a)*.5*ue*.847/innerHeight,ti=1.557,xe=0,UA(),document.body.classList.add("routing");let l=Math.round(me.length*.59),u=me.pts.some(d=>d.z===2311)&&me.pts.some(d=>d.x===748&&d.z===2227)?me.pts[0].z>me.pts.at(-1).z?"\u7ECF 1 \u53F7\u697C\u524D\u4E3B\u8DEF\uFF0C\u5728\u67AB\u6797\u9910\u5385\u4E00\u4FA7\u5411\u5317":"\u6CBF\u67AB\u6797\u9910\u5385\u4E00\u4FA7\u5411\u5357\uFF0C\u7ECF 1 \u53F7\u697C\u524D\u4E3B\u8DEF":t===Cm?"\u7EC8\u70B9\u4E3A\u5BB6\u5C5E\u9662\u5C0F\u95E8":t.name==="\u8FD0\u6CB3\u516C\u56ED"?"\u9014\u7ECF\u4E1C\u95E8\u5916\u4FA7\u6B65\u9053\uFF0C\u8FC7\u8857\u8BF7\u4EE5\u73B0\u573A\u4E3A\u51C6":"";Di("\u6B65\u884C\u8DEF\u7EBF","<b>"+i.name+" \u2192 "+t.name+"</b>"+(u?'<p class="routeHint">'+u+"</p>":"")+"<p>\u7EA6 "+l+" \u7C73 \xB7 \u6B65\u884C\u7EA6 "+Math.max(1,Math.ceil(l/75))+' \u5206\u949F<br><small>\u6309\u793A\u610F\u8DEF\u7F51\u4F30\u7B97\uFF0C\u7EC8\u70B9\u4E3A\u9644\u8FD1\u9053\u8DEF\u3002</small></p><button class="primary" id="go">\u5F00\u59CB\u81EA\u52A8\u5DE1\u6E38</button><button id="cancel">\u6E05\u9664\u8DEF\u7EBF</button>'),mi.insertBefore(qt("guide"),qt("go")),qt("guide").hidden=!1,qt("go").onclick=()=>{let d=me.pts[0],p=me.pts.find(f=>Ge(d,f)>.1)||t;re.set(d.x,0,d.z),xe=Math.atan2(d.x-p.x,d.z-p.z),Gi=!0,me.index=1,fd(2)},qt("cancel").onclick=()=>{dA(),Eo()}}function wm(){let i=qt("guide");i.parentElement!==document.body&&document.body.append(i),i.hidden=wt!==2}function Eo(){Jm(),wm(),In.hidden=!0,mi.hidden=!0,kA.value=""}function Di(i,t){Jm(),wm(),In.hidden=!0,mi.hidden=!1,mi.scrollTop=0,mi.innerHTML="<h3>"+i+'<button title="\u5173\u95ED">'+Rl("x")+"</button></h3>"+t,mi.querySelector("button").onclick=Eo,Om()}function ud(i){let t=ki.map((e,n)=>'<option value="'+n+'">'+e.name+"</option>").join("");Di("\u6821\u56ED\u5BFC\u822A",'\u8D77\u70B9<select id="from">'+t+'</select>\u7EC8\u70B9<select id="to">'+t+'</select><button class="primary" id="plan">\u89C4\u5212\u6B65\u884C\u8DEF\u7EBF</button>'+(me?'<button id="stop">\u7ED3\u675F\u5BFC\u822A</button>':"")),qt("from").value=ki.findIndex(e=>e.name==="\u5357\u95E8"),qt("to").value=ki.indexOf(i||Fi||td),wt&&(qt("from").add(new Option("\u5F53\u524D\u5DE1\u6E38\u4F4D\u7F6E","-1",!0,!0)),qt("from").value=-1),qt("plan").onclick=()=>{let e=ki[qt("from").value]||{x:re.x,z:re.z,name:"\u5F53\u524D\u4F4D\u7F6E"},n=ki[qt("to").value];if(e===n){qt("plan").textContent="\u8BF7\u9009\u62E9\u4E0D\u540C\u7684\u8D77\u70B9\u548C\u7EC8\u70B9";return}Fm(e,n)},me&&(qt("stop").onclick=()=>{dA(),UA()})}function mS(){Di("\u5730\u56FE\u56FE\u5C42",["\u6821\u56ED\u5EFA\u7B51","\u6811\u6728\u690D\u88AB","\u9053\u8DEF\u706F\u5177\u4E0E\u65D7\u5E1C","\u5730\u70B9\u6807\u6CE8","\u6821\u56ED\u884C\u4EBA\u4E0E\u5355\u8F66","\u5468\u8FB9\u8857\u533A"].map((i,t)=>'<label class="row">'+i+'<input type="checkbox" '+(Cn[t]?"checked":"")+"></label>").join("")),mi.querySelectorAll("input").forEach((i,t)=>i.onchange=()=>{Xe[t].visible=Cn[t]=i.checked,t<2&&_p([...qt("seasons").children].findIndex(e=>e.classList.contains("active")))})}var pr=[["\u56FE\u4E66\u9986","library","111 \xB7 00:14.1","\u897F\u7ACB\u9762\u6D45\u77F3\u8272\u95E8\u6846\u3001\u62F1\u6D1E\u3001\u7EA2\u7816\u7AD6\u7A97\u548C\u4E24\u7FFC\u73BB\u7483\u5E55\u5899\u3002",858,1186,19,191,-1.57,.27],["\u56FE\u4E66\u9986","atrium","222 \xB7 00:09.6","\u4E2D\u5EAD\u5929\u7A97\u3001\u5C4B\u9876\u683C\u67B6\u4E0E\u4E24\u7FFC\u7684\u8BBE\u5907\u5E26\u3002",907,1186,24,283,-1.57,.78],["\u65B0\u4E3B\u697C \xB7 F\u5EA7","new","111 \xB7 00:11.4","\u7EA2\u7816\u697C\u68AF\u5854\u3001\u6A2A\u5411\u7A97\u5E26\u548C\u5165\u53E3\u5927\u6311\u6A90\u3002",997,1198,18,183,Ft/2,.21],["\u8001\u4E3B\u697C","old","111 \xB7 00:30.5","\u4E2D\u592E\u91CD\u6A90\u3001\u7EA2\u74E6\u7FFC\u697C\u548C\u51F8\u51FA\u95E8\u5ECA\u3002",578,2194,20,177,.04,.265],["\u660E\u5FB7\u9910\u5385","ming","111 \xB7 00:16.4","\u5916\u5ECA\u3001\u73BB\u7483\u95E8\u9762\u3001\u4E8C\u5C42\u5706\u7A97\u53C2\u7167\u5165\u53E3\u8FD1\u666F\uFF0C\u5E73\u5C4B\u9876\u53C2\u7167\u5357\u533A\u822A\u62CD\uFF0C\u4FA7\u9762\u7EC6\u8282\u4E3A\u4F30\u7B97\u3002",673,1840,8,95,.05,.105],["\u521B\u65B0\u521B\u4E1A\u5927\u697C","innovation","111 \xB7 00:21.4","\u8F6C\u6298\u5F0F\u4E24\u7FFC\u3001\u4E2D\u95F4\u51F8\u8D77\u7684\u95E8\u5385\u548C\u6D45\u8272\u6846\u7EBF\u3002",625,766,18,218,.785,.33],["12\u53F7\u5BBF\u820D\u697C","dorm","222 \xB7 00:42.6","\u5BBF\u820D\u533A\u5171\u7528\u53C2\u8003\u3002\u53EF\u89C1\u5C4B\u9876\u6761\u5F62\u683C\u67B6\u3001\u7AEF\u90E8\u697C\u68AF\u95F4\u548C\u9633\u53F0\u5206\u9694\uFF0C\u697C\u53F7\u4EE5\u5E73\u9762\u56FE\u4E3A\u51C6\u3002",502,1172,15,351,.45,.62],["B\u5EA7\u6559\u5B66\u697C","wings","222 \xB7 00:20.5","\u6559\u5B66\u533A\u56F4\u5408\u5EAD\u9662\uFF0C\u8F6C\u89D2\u548C\u8FDE\u5ECA\u6309\u822A\u62CD\u4E0E\u5E73\u9762\u56FE\u4F30\u8BA1\u3002",994,1432,13,377,1.04,.89],["\u9636\u68AF\u6559\u5BA4 13\u201316","red","222 \xB7 01:00","\u6BCF\u7EC4\u4E3A\u4E24\u7247\u76F8\u5BF9\u7684\u7EA2\u8272\u5F27\u9876\uFF0C\u4E2D\u95F4\u8BBE\u91C7\u5149\u5E26\u3002\u5916\u5899\u3001\u697C\u68AF\u4E0E\u95E8\u7A97\u6309\u540C\u7C7B\u5EFA\u7B51\u63A8\u5B9A\u3002",580,1966,10,330,Ft,.68],["\u667A\u80FD\u5B9E\u8BAD\u57FA\u5730","house","222 \xB7 00:25","\u53CC\u521B\u697C\u65C1\u7684\u683C\u67B6\u6E29\u5BA4\u548C\u79CD\u690D\u533A\uFF0C\u529F\u80FD\u540D\u79F0\u6CBF\u7528\u5E73\u9762\u56FE\u3002",458,719,6,194,.58,.63],["\u4E1C\u95E8","east","111 \xB7 00:07.8","\u5F27\u5F62\u95E8\u697C\u3001\u5F00\u653E\u5F0F\u9876\u6881\u548C\u4E2D\u8F74\u8349\u576A\u3002",1318,1200,12,149,Ft/2,.23],["\u7530\u5F84\u573A\u770B\u53F0","track","222 \xB7 00:52","\u897F\u4FA7\u6709\u906E\u7BF7\u7684\u770B\u53F0\uFF0C\u5357\u7AEF\u4E3A\u7EA2\u9876\u6559\u5B66\u697C\u3002",526,1623,6,390,Ft,.74]];function xS(i){return i.name==="\u5546\u4E1A\u8857"?5:i.type===5?6:i.name.startsWith("\u9636\u68AF")?8:/座教学楼|座实验楼|^G座/.test(i.name)?7:pr.findIndex(t=>t[0]===i.name)}var In=document.createElement("section");In.id="aerial";In.className="glass";In.hidden=!0;document.body.append(In);function xl(i,t){dA(),wt=0,UA(),Fi=null,i=(i+pr.length)%pr.length;let[e,n,A,a,r,o,s,l,c,u]=pr[i];if(t&&t.name!==e){e=t.name,r=t.x,o=t.z,l=215,s=t.h/2,u=.52;let x=Ai.find(h=>h.p===t);c=.38-(x?x.a+(x.d>x.w?Ft/2:0):0),a="\u540C\u533A\u57DF\u822A\u62CD\u53C2\u8003\uFF0C\u5355\u680B\u95E8\u7A97\u548C\u80CC\u9762\u7EC6\u8282\u4E3A\u63A8\u5B9A\u3002"}ue=l/Math.min(1,Xt.aspect/1.45),xe=c,ti=u,n==="innovation"&&innerWidth<740&&(ti=.93),pe.set(r,s,o),innerWidth>740?(pe.x-=Rt(c)*ue*102/innerHeight,pe.z+=yt(c)*ue*102/innerHeight):pe.y+=ue*.085,In.hidden=!1,In.innerHTML="<div><b>"+e+'</b><button aria-label="\u5173\u95ED\u5BF9\u7167">\xD7</button></div><img src="'+(typeof localImages>"u"?"photos/air"+n+".jpg":localImages["photos/air"+n+".jpg"])+'" alt="\u822A\u62CD\u53C2\u8003"><small>\u822A\u62CD '+A+"\u3000\xB7\u3000"+(i+1)+" / "+pr.length+"</small><p>"+a+"</p><div><button>\u2039 \u4E0A\u4E00\u5904</button><button>\u4E0B\u4E00\u5904 \u203A</button></div>";let[d,p,f]=In.querySelectorAll("button");d.onclick=()=>In.hidden=!0,p.onclick=()=>xl(i-1),f.onclick=()=>xl(i+1)}qt("air").onclick=()=>xl(0);var pd=qt("floormarks"),ll=new de,fr=!1,Xi=-1,uA=0,xa=!0;function dd(i){uA=i;for(let{mesh:t,i:e,m:n,floor:A}of Rm)t.frustumCulled=!1,ll.copy(n),Xi>=0&&A!==Xi?ll.makeTranslation(0,-200,0):ll.elements[13]+=Xi<0?(A+1.55)*uA:21-A*6.6,t.setMatrixAt(e,ll),t.instanceMatrix.needsUpdate=!0;for(let t of ym)t.visible=Xi===-1||Xi===1,t.position.y=7.94+(Xi===-1?2.55*uA:14.4);gi.shadowMap.needsUpdate=!0}function Jm(){fr&&(fr=!1,Xi=-1,dd(0),pd.replaceChildren(),document.body.classList.remove("inspect"))}function US(i){fr=!0,xa=!0,Xi=-1,document.body.classList.add("inspect");let t=innerWidth<=740;xe=-21*Ft/180,ti=.32,ue=Math.max(212,238/(.84*(innerWidth-(t?0:397))/innerHeight));let e=t?0:ue*130/innerHeight;pe.set(i.x-e*Rt(xe),t?67-ue*.093:67,i.z+e*yt(xe));let n=document.createElement("div");n.className="floors",n.innerHTML='<div><button id="spread">\u5168\u90E8\u5C55\u5F00</button><button id="stack">\u5408\u62E2</button></div><div id="level"></div>',mi.querySelector("h3").after(n);function A(a,r=!0){Xi=a,xa=r,qt("spread").classList.toggle("active",a<0&&xa),qt("stack").classList.toggle("active",!xa),[...qt("level").children].forEach((o,s)=>o.classList.toggle("active",s===a)),a>=0&&dd(0),pe.y=(a<0&&xa?67:23)-(t?ue*.093:0)}qt("spread").onclick=()=>A(-1),qt("stack").onclick=()=>A(-1,!1);for(let a=0;a<6;a++){let r=document.createElement("button");r.textContent=a+1+"F",qt("level").append(r);let o=r.cloneNode(!0);pd.append(o),o.onclick=r.onclick=()=>A(a)}A(-1)}function ES(i){if(!fr)return;let t=xa&&Xi<0?12:0;uA!==t&&dd(Math.abs(t-uA)<.02?t:uA+(t-uA)*(1-Math.exp(-i*7)));let e=21*Ft/180;[...pd.children].forEach((n,A)=>{let a=-97,r=14,o=new ye(916+a*Rt(e)-r*yt(e),Xi<0?3.4+uA*1.55+(6.6+uA)*A:24,1047+a*yt(e)+r*Rt(e)).project(Xt);n.hidden=!xa||Xi>=0&&Xi!==A||o.z>1,n.style.left=(o.x+1)*50+"%",n.style.top=(1-o.y)*50+"%"})}var Hp={snowwings:"\u51AC\u5B63\u822A\u62CD \xB7 00:13.47\uFF0C\u6E56\u8FB9\u6559\u5B66\u533A\u4E0E\u8FDE\u5ECA\u3002",snowlake:"\u51AC\u5B63\u822A\u62CD \xB7 00:20.60\uFF0C\u540E\u82B1\u56ED\u6E56\u9762\u4E0E\u6B65\u6865\u3002",snowcourt:"\u672C\u6B21\u51AC\u5B63\u822A\u62CD \xB7 00:23.37\uFF0C\u7EA2\u67F1\u3001\u5ECA\u6A90\u548C\u4E1C\u897F\u53A2\u623F\u3002",snowgarden:"\u672C\u6B21\u51AC\u5B63\u822A\u62CD \xB7 00:26.93\uFF0C\u5341\u5B57\u77F3\u8DEF\u548C\u56DB\u5757\u9662\u5185\u7EFF\u5730\u3002",df684d135619e39b:"\u6821\u65B9\u5386\u53F2\u7167\u7247 \xB7 \u4EC5\u4F5C\u98CE\u8F66\u53C2\u8003\uFF0C\u5E7F\u573A\u73B0\u72B6\u4E0D\u8BBE\u623F\u5C4B\u3002",airming:"\u660E\u5FB7\u9910\u5385\u5165\u53E3 \xB7 \u6821\u56ED\u89C6\u9891 111\uFF0C00:16.4\u3002\u95E8\u9762\u6309\u62CD\u6444\u65F6\u7684\u6837\u5B50\u5448\u73B0\u3002",airred:"\u5357\u533A\u5168\u666F \xB7 \u6821\u56ED\u89C6\u9891 222\uFF0C01:00\u3002\u753B\u9762\u4E2D\u95F4\u7684\u56DB\u7EC4\u7EA2\u9876\u4E3A\u9636\u68AF\u6559\u5BA4\u3002",lakesidedining:"\u6E56\u7554\u98DF\u574A\u6B63\u9762 \xB7 \u6821\u56ED\u5B9E\u62CD",lakesideside:"\u6E56\u7554\u98DF\u574A\u659C\u4FA7\u9762 \xB7 \u6821\u56ED\u5B9E\u62CD",sportarch:"\u4F53\u80B2\u9986\u5357\u7ACB\u9762 \xB7 \u6821\u56ED\u5B9E\u62CD",sportbronze:"\u4F53\u80B2\u9986\u524D\u7684\u7BEE\u7403\u7FA4\u96D5 \xB7 \u6821\u56ED\u5B9E\u62CD",westgate:"\u897F\u95E8\u724C\u697C\u4E0E\u8B66\u52A1\u5BA4 \xB7 \u6821\u56ED\u5B9E\u62CD"};function MS(i){return Hp[i]||'\u5B9E\u666F\u6765\u6E90 \xB7 <a target="_blank" href="'+Km(i)+'">\u5546\u4E18\u5B66\u9662\u5B98\u7F51</a>'}function Ul(i){dA(),wt=0,UA(),Fi=i,pe.set(i.x,0,i.z),xe=.52,ti=.71,ue=innerWidth<740?510:410,innerWidth<740&&(pe.z-=100);let t=ki.filter(A=>A!==i).sort((A,a)=>Ge(A,i)-Ge(a,i)).slice(0,3);Di(i.name,(i.photo?'<img src="photos/'+i.photo+'.jpg"><small>'+MS(i.photo)+"</small>":"")+"<p>"+Yp[i.type]+" \xB7 "+(i.z<850?"\u5317\u90E8":i.z>1520?"\u5357\u90E8":"\u4E2D\u90E8")+"<br>"+i.desc+"</p><p>\u9644\u8FD1\u6709 "+t.map(A=>A.name).join("\u3001")+'</p><button class="primary" id="dest">\u5BFC\u822A\u5230\u8FD9\u91CC</button><button id="visit">\u5728\u9644\u8FD1\u6F2B\u6B65</button>'),i.name==="H\u5EA7\u6559\u5B66\u697C"&&US(i);let e={\u6B27\u6D32\u5C0F\u9547:[34,"\u8D70\u5230\u98CE\u8F66\u5E7F\u573A"],\u6625\u6765\u5B66\u9662:[42,"\u8FD1\u770B\u5DE6\u4FA7\u95E8\u533E"],\u6E56\u7554\u9910\u5385:[35,"\u6362\u5230\u4FA7\u9762\u770B\u5E97\u94FA"],"1\u53F7\u697C":[31,"\u67E5\u770B\u8FDE\u5ECA\u4E0B\u65B9"],\u897F\u95E8:[29,"\u67E5\u770B\u897F\u95E8\u5916\u8DEF"],\u52A8\u7269\u56ED:[27,"\u53BB\u5929\u9E45\u6E56\u770B\u9ED1\u5929\u9E45"]}[i.name];if(e){let A=document.createElement("button");A.textContent=e[1],A.onclick=()=>Kn(e[0]),mi.append(A)}if(i.name==="\u6625\u6765\u5B66\u9662")for(let[A,a]of[["\u770B\u4E24\u9662\u6B63\u9762",()=>Kn(44)],["\u5BF9\u7167\u96EA\u666F\u822A\u62CD",()=>Ta.open(0)]]){let r=document.createElement("button");r.textContent=A,r.onclick=a,mi.append(r)}let n=xS(i);if(n>=0){let A=document.createElement("button");A.className="airLink",A.textContent="\u67E5\u770B\u822A\u62CD\u5BF9\u7167",A.onclick=()=>xl(n,i),mi.querySelector("h3").after(A)}qt("dest").onclick=()=>ud(i),qt("visit").onclick=()=>fd(1)}function TS(){let i=n=>n.toLowerCase().replace(/\s+/g,"").replace(/阶梯(?=\d)/g,"\u9636\u68AF\u6559\u5BA4").replace(/[—–~至－]/g,"-"),t=kA.value.trim().match(/^阶梯(?:教室)?\s*(\d{1,2})号?$/),e=ki.filter(n=>{if(t&&n.name.startsWith("\u9636\u68AF")){let[A,a]=n.name.match(/\d+/g).map(Number);return+t[1]>=A&&+t[1]<=a}return i(n.name+Yp[n.type]+({\u6E56\u7554\u9910\u5385:"\u6E56\u7554\u98DF\u574A\u6E56\u7554\u98DF\u5802",\u6559\u5E08\u5BB6\u5C5E\u9662:"\u6559\u5E08\u5BB6\u5C5E\u697C\u5BB6\u5C5E\u533A\u5BB6\u5C5E\u697C\u6559\u5E08\u516C\u5BD3",\u52A8\u7269\u56ED:"\u9E35\u9E1F\u5B54\u96C0\u52A8\u7269\u56ED",\u8FD0\u6CB3\u516C\u56ED:"\u5317\u8FB9\u5468\u5546\u6C38\u8FD0\u6CB3\u6CB3\u8FB9","1\u53F7\u697C\u524D\u4E3B\u8DEF":"\u5357\u95E8\u4E3B\u8DEF\u8F66\u9053",\u8001\u4E3B\u697C\u8FDE\u5ECA:"\u4E00\u53F7\u697C\u901A\u9053",\u6B27\u6D32\u5C0F\u9547:"\u5927\u98CE\u8F66\u98CE\u8F66",\u897F\u95E8:"\u724C\u697C\u8B66\u52A1\u5BA4",\u4F53\u80B2\u9986\u5E7F\u573A\u96D5\u5851:"\u7BEE\u7403\u94DC\u50CF\u7FA4\u96D5\u4E89\u7403",\u5357\u533A\u7BEE\u7403\u573A:"\u7BEE\u7403\u6746\u7BEE\u677F\u7BEE\u67B6\u7BEE\u7403\u67B6",H\u5EA7\u6559\u5B66\u697C:"H\u697CH\u680B\u5206\u5C42\u516D\u5C42",\u7530\u5F84\u573A\u770B\u53F0:"\u89C2\u793C\u53F0\u4E3B\u5E2D\u53F0\u5357\u64CD\u573A",\u5BA4\u5185\u4F53\u80B2\u9986:"\u8001\u4F53\u80B2\u9986",\u660E\u5FB7\u9910\u5385:"\u4E09\u9910",\u827A\u672F\u4E0E\u4F20\u5A92\u5B66\u9662:"\u827A\u672F\u5B66\u9662",\u667A\u80FD\u5B9E\u8BAD\u57FA\u5730:"\u98CE\u666F\u56ED\u6797\u5B66\u9662\u5B9E\u8BAD\u57FA\u5730",\u534E\u5B87\u9910\u5385:"\u534E\u5B87\u5C45"}[n.name]||"")).includes(i(kA.value.trim()))}).sort((n,A)=>A.rank-n.rank);if(Di("\u6821\u56ED\u5730\u70B9 \xB7 "+e.length,e.map(n=>'<div class="row" style="--c:'+bm[n.type]+'">'+Rl(gm[n.type])+n.name+"<small>"+Yp[n.type]+"</small></div>").join("")||"\u6CA1\u6709\u627E\u5230\u76F8\u5173\u5730\u70B9"),mi.querySelectorAll(".row").forEach((n,A)=>n.onclick=()=>Ul(e[A])),!kA.value.trim()){let n=document.createElement("section");n.className="nearViews",n.innerHTML="<b>\u7B2C\u4E00\u4EBA\u79F0\u8FD1\u770B</b>"+[37,38,21,36,24,26,27,25,28,30,19,14,20,29].map(a=>'<button data-spot="'+a+'">'+Ua[a][0]+"</button>").join("");let A=document.createElement("button");A.className="southRoute",A.textContent="\u5357\u95E8\u7ECF 1 \u53F7\u697C\u3001\u67AB\u6797\u9910\u5385\u5411\u5317 \u2192",A.onclick=()=>Fm(ki.find(a=>a.name==="\u5357\u95E8"),ki.find(a=>a.name==="\u5357\u533A\u7BEE\u7403\u573A")),n.querySelectorAll("button").forEach(a=>a.onclick=()=>Kn(+a.dataset.spot)),mi.querySelector("h3").after(n),n.append(A)}mi.scrollTop=0}kA.onfocus=kA.oninput=qt("find").onclick=TS;kA.onkeydown=i=>{i.key==="Enter"&&mi.querySelector(".row")?.click()};var SS=["south","stands","rostrum","east","oldhall","ref30","ref34","ref24","ref45","ref43","ref44","ref0","ref1","ref31","ref85","ref35","ref47","af3f1c703ca6fb98","df684d135619e39b","d5e56dabba6999aa","352179dcd77965cc","7c54d5df46bc80d9","b082c2d028624b38","60b3602502bd9e71","2112843c93740d52","5dda9291112767f6"],gS="\u5357\u95E8\u8FCE\u65B0 \u7530\u5F84\u573A\u770B\u53F0 \u4E3B\u5E2D\u53F0 \u4E1C\u95E8\u822A\u62CD \u8001\u4E3B\u697C \u56FE\u4E66\u9986\u6B63\u9762 \u6559\u5B66\u533A\u822A\u62CD \u6797\u836B\u9053 \u4E3B\u697C\u5E7F\u573A \u6821\u95E8 \u6559\u5B66\u5EFA\u7B51 \u6E56\u7554\u822A\u62CD \u5929\u9E45\u96D5\u5851 \u6625\u65E5\u6C34\u5CB8 \u77F3\u62F1\u6865 \u79CB\u5B63\u6E56\u533A \u9ED1\u5929\u9E45 \u56FE\u4E66\u9986 \u6B27\u6D32\u5C0F\u9547\u65E7\u7167 \u5929\u9E45\u6E56 \u521B\u65B0\u521B\u4E1A\u5927\u697C \u5B9E\u8BAD\u697C \u5BBF\u820D\u697C \u8001\u4E3B\u697C \u6625\u6765\u5B66\u9662 \u56DB\u9762\u949F".split(" ");qt("help").onclick=()=>Di("\u63A2\u7D22\u5546\u4E18\u5B66\u9662",'<p>\u70B9\u51FB\u300C\u5B9E\u666F\u5BF9\u7167\u300D\uFF0C\u5DE6\u53F3\u62D6\u52A8\u767D\u7EBF\uFF0C\u5BF9\u6BD4\u4E03\u4E2A\u96EA\u666F\u822A\u62CD\u753B\u9762\u4E0E\u6A21\u578B\u3002\u70B9\u300C\u53BB\u73B0\u573A\u300D\u53EF\u5728\u9644\u8FD1\u6B65\u884C\u3002</p><p>\u70B9\u51FB\u300C\u96C6\u7AE0\u300D\u9009\u62E9\u4E00\u666F\uFF0C\u6B65\u884C\u5BFC\u822A\u6216\u76F4\u8FBE\u89C2\u666F\u70B9\u3002\u9009\u597D\u89C6\u89D2\u540E\u518D\u6B21\u6253\u5F00\u96C6\u7AE0\u518C\uFF0C\u62CD\u7167\u76D6\u7AE0\u5E76\u4FDD\u5B58\u660E\u4FE1\u7247\u3002\u8FDB\u5EA6\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002</p><p>\u62D6\u52A8\u5E73\u79FB\uFF0C\u53F3\u952E\u62D6\u52A8\u6216 Shift \u52A0\u62D6\u52A8\u65CB\u8F6C\u3002\u89E6\u5C4F\u53CC\u6307\u7F29\u653E\u3001\u626D\u8F6C\u6216\u4E0A\u4E0B\u6ED1\u52A8\u8C03\u6574\u4FEF\u89D2\u3002\u641C\u7D22 H \u697C\u53EF\u67E5\u770B\u697C\u5C42\u3002\u5728\u5730\u56FE\u548C\u6B65\u884C\u6A21\u5F0F\u6309 H \u53EF\u9690\u85CF\u6216\u6062\u590D\u754C\u9762\uFF0C\u65B9\u4FBF\u5F55\u5C4F\u3002</p><p>\u70B9\u51FB\u300C\u822A\u62CD\u5DE1\u6E38\u300D\u81EA\u52A8\u98DE\u8D8A\u6821\u56ED\u3002\u70B9\u51FB\u753B\u9762\u6216\u6309 H \u9690\u85CF\u6216\u663E\u793A\u63A7\u5236\u6761\uFF0C\u7A7A\u683C\u6682\u505C\uFF0CEsc \u9000\u51FA\u3002\u53EF\u5728\u8D77\u98DE\u524D\u5207\u6362\u5B63\u8282\u548C\u663C\u591C\u3002\u70B9\u51FB\u5C0F\u5730\u56FE\u67E5\u770B\u5168\u6821\u3002</p><p>\u6B65\u884C\u65F6\u62D6\u52A8\u8F6C\u5411\uFF0C\u4F7F\u7528 WASD\u3001\u65B9\u5411\u952E\u6216\u5C4F\u5E55\u6309\u94AE\u79FB\u52A8\u3002\u81EA\u52A8\u5DE1\u6E38\u65F6\u53EF\u5207\u6362\u89C6\u89D2\uFF0C\u624B\u52A8\u79FB\u52A8\u53EF\u63A5\u7BA1\u3002\u7B2C\u4E09\u4EBA\u79F0\u53EF\u5207\u6362\u7537\u751F\u548C\u5973\u751F\uFF0C\u70B9\u51FB\u300C\u6B63\u9762\u300D\u67E5\u770B\u89D2\u8272\uFF0C\u518D\u70B9\u300C\u8DDF\u968F\u300D\u56DE\u5230\u8EAB\u540E\u3002</p><p>\u672C\u6A21\u578B\u53C2\u8003\u5B66\u6821\u5B9E\u62CD\u4E0E\u6821\u56ED\u793A\u610F\u56FE\uFF0C\u697C\u9AD8\u3001\u9053\u8DEF\u3001\u8DDD\u79BB\u548C\u516C\u56ED\u5185\u8BBE\u65BD\u5747\u6709\u4F30\u7B97\uFF0C\u901A\u884C\u8BF7\u4EE5\u73B0\u573A\u4E3A\u51C6\u3002</p><p>\u5317\u4FA7\u5468\u5546\u6C38\u8FD0\u6CB3\u4E0E\u6821\u56ED\u8FB9\u754C\u53C2\u8003 <a target="_blank" rel="noopener" href="https://www.openstreetmap.org/way/1010486305">OpenStreetMap \u5546\u4E18\u5B66\u9662\u5730\u56FE</a> \xB7 <a target="_blank" rel="noopener" href="https://www.openstreetmap.org/copyright">\xA9 OpenStreetMap \u8D21\u732E\u8005</a>\u3002</p><a target="_blank" href="https://www.sqxy.edu.cn/contents/108/7273.html">\u5B66\u6821\u5B98\u7F51\u5B9E\u666F</a> \xB7 <a target="_blank" href="https://www.sqxy.edu.cn/squ_zsbtest/channels/3370.html">\u62DB\u751F\u7F51\u76F8\u518C</a><p>\u6821\u56ED\u76F8\u518C \xB7 \u5546\u4E18\u5B66\u9662\u5B98\u7F51</p>'+SS.map((i,t)=>'<img loading="lazy" src="photos/'+i+'.jpg"><p>'+gS[t]+"</p>").join(""));function UA(){document.body.classList.toggle("routing",!!me&&!wt),document.body.classList.toggle("walking",!!wt),qt("tour")&&(qt("tour").hidden=wt!==1||Gi),Eo(),Xp=!1,vm.hidden=!wt,ld.hidden=!!wt,Pn.visible=wt===2,_i.visible=!!wt,[...uS.children].forEach((i,t)=>i.classList.toggle("active",wt===t)),OA.hidden=!wt,OA.textContent=Gi?"\u81EA\u52A8\u5DE1\u6E38\u4E2D \xB7 "+me.t.name+" \xB7 \u79FB\u52A8\u53EF\u63A5\u7BA1":"WASD \u79FB\u52A8 \xB7 \u62D6\u52A8\u8F6C\u5411"}function fd(i){if(i===1&&!wt&&!Gi&&!Fi&&ue>650)return Kn(0);if(i===1&&!wt&&!Gi&&Fi){let t={\u7530\u5F84\u573A\u770B\u53F0:8,\u5357\u64CD\u573A:9,\u56FE\u4E66\u9986:1,\u5357\u95E8:7,\u8001\u4E3B\u697C:3,\u5929\u9E45\u6E56:4,\u4E1C\u95E8:5,"\u65B0\u4E3B\u697C \xB7 F\u5EA7":10,\u6625\u6765\u5B66\u9662:11,\u64CD\u573A\u5357\u95E8:12,\u64CD\u573A\u4E1C\u95E8:13,\u5357\u533A\u7BEE\u7403\u573A:14,\u4F53\u80B2\u9986:15,\u521B\u65B0\u521B\u4E1A\u5927\u697C:16,\u5546\u4E1A\u8857:16,"25\u53F7\u697C\u4E1C\u8F6C\u76D8":17,\u4F53\u80B2\u9986\u5E7F\u573A\u96D5\u5851:19,\u897F\u95E8:20,\u6B27\u6D32\u5C0F\u9547:21,\u5317\u533A\u7BEE\u7403\u573A:22,\u4E1C\u5317\u7BEE\u7403\u573A:23,\u6E56\u7554\u9910\u5385:24,\u5BB6\u5C5E\u9662\u5C0F\u95E8:25,\u6559\u5E08\u5BB6\u5C5E\u9662:25,\u52A8\u7269\u56ED:26,\u9ED1\u5929\u9E45\u89C2\u666F\u53F0:27,\u8FD0\u6CB3\u516C\u56ED:28,\u897F\u95E8\u5916\u8DEF:29,"1\u53F7\u697C":30,"1\u53F7\u697C\u524D\u4E3B\u8DEF":30,\u8001\u4E3B\u697C\u8FDE\u5ECA:31,"\u67AB\u6797\u9910\u5385\u2460":32,"\u67AB\u6797\u9910\u5385\u2461":32,\u6821\u56ED\u5317\u4FA7\u9053\u8DEF:33,\u660E\u5FB7\u9910\u5385:37,"\u9636\u68AF\u6559\u5BA4 1\u20134":38,"\u9636\u68AF\u6559\u5BA4 5\u20138":39,"\u9636\u68AF\u6559\u5BA4 9\u201312":40,"\u9636\u68AF\u6559\u5BA4 13\u201316":41,H\u5EA7\u6559\u5B66\u697C:45,\u540E\u82B1\u56ED:46}[Fi.name];if(t!==void 0)return Kn(t)}if(i&&!wt&&!Gi){let t=Fi||pe,e=vA(t);re.set(e.x,0,e.z),xe=Math.atan2(e.x-t.x,e.z-t.z)}if(!i){if(wt)pe.copy(re),ue=465,ti=.8;else{Cl();return}Gi=!1}i===2&&wt!==2&&(Dp=Pn.rotation.y=xe,ur=!1,ul=0,qt("guide").lastChild.lastChild.textContent="\u6B63\u9762",qt("guide").lastChild.setAttribute("aria-pressed","false")),wt=i,Xt.fov=i?70:46,Xt.updateProjectionMatrix(),mo=0,UA()}function Cl(){dA(),Fi=null,pe.set(770,0,1220),xe=.38,ti=.78,ue=innerWidth<740?1080:931,wt=0,UA()}qt("home").onclick=Cl;ld.onclick=()=>{if(Xp)return Cl();wt=0,UA(),pe.set(670,0,1055),xe=0,ti=1.569,ue=Math.max(3850,1800/Xt.aspect),Xp=!0};qt("north").onclick=()=>xe=0;function Kl(i){wt?(Xt.fov=gn.clamp(Xt.fov*i,30,90),Xt.updateProjectionMatrix()):ue=gn.clamp(ue*i,75,4700)}qt("plus").onclick=()=>Kl(.78);qt("minus").onclick=()=>Kl(1.28);qt("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();var fA=new Map,Hi,El=!1;function hd(i,t){pe.x=gn.clamp(pe.x+i*Rt(xe)+t*yt(xe),0,1340),pe.z=gn.clamp(pe.z-i*yt(xe)+t*Rt(xe),-365,2400)}function Ml(i,t){let e=Math.tan(46*Ft/360),n=(2*i-innerWidth)/innerHeight*e,A=(1-t*2/innerHeight)*e,a=ue/Math.max(.12,yt(ti)-A*Rt(ti));return{x:n*a*yt(ti),z:-A*a}}function Lm(i){if(!(hr.active||Ta.active)){if(Yn.active){Yn.tap();return}i.preventDefault(),pi.setPointerCapture(i.pointerId),fA.set(i.pointerId,i),Hi=fA.size===1?i:null,El=!Hi,pi.classList.add("dragging")}}pi.oncontextmenu=i=>i.preventDefault();pi.onpointerdown=Lm;pi.onpointermove=i=>{let t=fA.get(i.pointerId);if(!t||!El&&Hi&&Math.hypot(i.clientX-Hi.clientX,i.clientY-Hi.clientY)<4)return;El=!0;let e=i.clientX-t.clientX,n=i.clientY-t.clientY;fA.set(i.pointerId,i);let A=[...fA.values()].find(a=>a!==i);if(A){let a=A.clientX-t.clientX,r=A.clientY-t.clientY,o=a-e,s=r-n;Kl(Math.hypot(a,r)/Math.max(1,Math.hypot(o,s))),wt||(xe+=Math.atan2(a*s-o*r,a*o+r*s),ti=gn.clamp(ti+n*.002,.17,1.569))}else if(!wt&&!(i.buttons&2)&&!i.shiftKey&&!i.ctrlKey){let a=Ml(t.clientX,t.clientY),r=Ml(i.clientX,i.clientY),o=a.x-r.x,s=a.z-r.z,l=Math.min(1,2.5*ue*Math.hypot(e,n)/innerHeight/Math.max(.001,Math.hypot(o,s)));hd(o*l,s*l)}else Gi||(xe-=e*.005,wt?mo=gn.clamp(mo+n*.004,-1,1):ti=gn.clamp(ti+n*.004,.17,1.569))};function Bm(i){fA.delete(i.pointerId),fA.size||pi.classList.remove("dragging")}pi.onpointercancel=pi.onlostpointercapture=i=>{Bm(i),Hi=null};pi.onpointerup=i=>{if(Bm(i),!El&&Hi&&Math.hypot(i.clientX-Hi.clientX,i.clientY-Hi.clientY)<5&&i.button===0){let t=Hi.target.closest(".tag");if(Hi=null,t)return Ul(ki.find(n=>n.el===t));if(document.body.classList.contains("captureOnly"))return;if(!mi.hidden)return Eo();let e=new js;if(e.setFromCamera({x:i.clientX/innerWidth*2-1,y:1-i.clientY/innerHeight*2},Xt),Cn[0]){let n=1/0,A;for(let o of Ai){let s=e.ray.clone();s.origin.sub(new ye(o.x,0,o.z)),s.applyMatrix4(new de().makeRotationY(o.a));let l=s.intersectBox(new Ni(new ye(-o.w/2,0,-o.d/2),new ye(o.w/2,o.h,o.d/2)),new ye);l&&l.distanceTo(s.origin)<n&&(n=l.distanceTo(s.origin),A=o.p)}let a=e.ray.intersectBox(new Ni(new ye(411,0,1527),new ye(441,15,1719)),new ye);a&&a.distanceTo(Xt.position)<n&&(A=ed,n=a.distanceTo(Xt.position));let r=e.ray.intersectBox(new Ni(new ye(339,9,858),new ye(371,17,864)),new ye);r&&r.distanceTo(Xt.position)<n&&(A=Zp),A&&Ul(A)}}};pi.onwheel=i=>{if(Yn.active||hr.active||Ta.active)return;i.preventDefault();let t=Ml(i.clientX,i.clientY);if(Kl(Math.exp(gn.clamp(i.deltaY*(i.deltaMode?16:1)*.001,-.5,.5))),!wt){let e=Ml(i.clientX,i.clientY);hd(t.x-e.x,t.z-e.z)}};onkeydown=i=>{if(i.key==="Escape"){document.body.classList.contains("captureOnly")?document.body.classList.remove("captureOnly"):Eo();return}if(!(i.target===kA||i.target.tagName==="SELECT")){if(i.code==="KeyH"&&!i.ctrlKey&&!i.altKey&&!i.metaKey&&!i.repeat){document.body.classList.toggle("captureOnly");return}ui[i.key.toLowerCase()]=!0}};onkeyup=i=>ui[i.key.toLowerCase()]=!1;onblur=()=>{ui={},fA.clear(),Hi=null,pi.classList.remove("dragging")};["a","w","s","d"].forEach((i,t)=>{let e=document.createElement("button");e.textContent="\u2190\u2191\u2193\u2192"[t],e.onpointerdown=n=>{e.setPointerCapture(n.pointerId),ui[i]=!0},e.onlostpointercapture=()=>ui[i]=!1,vm.append(e)});for(let i of ki){let t=document.createElement("button");t.className="tag",t.innerHTML=Rl(i===td?"book-open":gm[i.type])+i.name,t.style.setProperty("--c",bm[i.type]),t.onpointerdown=Lm,t.onclick=e=>{e.detail||Ul(i)},t.onwheel=pi.onwheel,t.oncontextmenu=pi.oncontextmenu,qt("labels").append(t),i.el=t}Om();ml(1);Cl();var Je=ld.querySelector("canvas").getContext("2d");function bS(){let i=[],t=innerWidth,e=innerHeight,n=wt?0:t<=353?211:t<=740?168:154;for(let A of[...ki].sort((a,r)=>(r===Fi?99:r.rank)-(a===Fi?99:a.rank))){let a=new ye(A.x,A.h+3,A.z).project(Xt),r=(a.x+1)*t/2,o=(1-a.y)*e/2,s=A.name.length*7+26;if(!wt&&A.rank>=9&&o>129&&i.some(c=>Math.abs(r-c.x)<s+c.w+9&&Math.abs(o-c.y)<61)){let c=i.filter(d=>Math.abs(r-d.x)<s+d.w+9&&Math.abs(o-d.y)<61),u=Math.max(...c.map(d=>d.y))+63;u-o<21&&(o=u)}let l=!fr&&(!me||wt)&&In.hidden&&(!wt||Ge(A,re)>122)&&!(wt&&(A===ed||A.name==="\u5357\u95E8"||A.name==="\u5357\u64CD\u573A")&&Ge(re,A)<130)&&(!wt||A===Fi||A.rank>=7)&&!(r>t-105&&o>e-315)&&!(!wt&&r+s>t-150&&o<205)&&Cn[3]&&(A.rank||A===Fi||ue<540||wt)&&a.z<1&&a.z>0&&r>s&&r<t-s&&o>135&&o<e-55&&(!wt||Ge(A,re)<190)&&!i.some(c=>Math.abs(r-c.x)<s+c.w+9&&Math.abs(o-c.y)<61);o<n&&(t<=740||r+s>t-532)&&(l=!1),A.el.hidden=!l,l&&(i.push({x:r,y:o,w:s}),A.el.style.left=r+"px",A.el.style.top=o+"px")}if(qt("north").firstChild.style.transform="rotate("+-xe+"rad)",fS(),!(wt||me||fr)){if(Je.drawImage(Zi.canvas,0,0),Je.save(),Je.translate(32.8,25.2),Je.scale(.16,.074),Je.fillStyle="#f7f8f9",Cn[0])for(let A of Ai)Je.save(),Je.translate(A.x,A.z),Je.rotate(A.a),Je.fillRect(-A.w/2,-A.d/2,A.w,A.d),Je.restore();Je.translate(pe.x,pe.z),Je.rotate(-xe),Je.fillStyle="#1673ff",Je.strokeStyle="white",Je.lineWidth=20,Je.beginPath(),Je.moveTo(0,-90),Je.lineTo(64,66),Je.lineTo(0,38),Je.lineTo(-64,66),Je.closePath(),Je.stroke(),Je.fill(),Je.restore()}}var Ua=[["\u56FE\u4E66\u9986\u6E56\u666F",640,1190,-Ft/2,-.062,"ref30"],["\u56FE\u4E66\u9986\u6B63\u95E8",767,1190,-Ft/2,-.344,"ref30"],["\u5357\u95E8\u6797\u836B\u9053",577,2341,0,-.038,"ref24"],["\u8001\u4E3B\u697C\u5E7F\u573A",578,2295,0,-.245,"oldhall"],["\u5929\u9E45\u6E56\u7554",658,1375,-1.49,.066,"ref0"],["\u4E1C\u95E8",1395,1200,Ft/2,-.127,"east"],["\u5BBF\u820D\u533A",567,1076,.93,-.232,"b082c2d028624b38"],["\u5357\u95E8\u5165\u53E3",577,2399,0,-.09,"south"],["\u7530\u5F84\u573A\u770B\u53F0",532,1623,Ft/2,-.105,"stands"],["\u4E3B\u5E2D\u53F0\u89C6\u89D2",430,1623,-Ft/2,.045,"rostrum"],["\u884C\u653F\u697C\u65D7\u53F0",1100,1199,Ft/2,-.36,"airnew"],["\u6625\u6765\u5B66\u9662",937,2025,.357,-.072,"2112843c93740d52"],["\u64CD\u573A\u5357\u95E8",538,1799,0,-.19,"airtrack"],["\u64CD\u573A\u4E1C\u95E8",653,1623,Ft/2,-.17,"airtrack"],["\u5357\u533A\u7BEE\u7403\u573A",699,1735,-.624,-.157,"airtrack"],["\u4F53\u80B2\u9986\u5E7F\u573A",1224,827,0,-.185,"sportarch"],["\u521B\u65B0\u521B\u4E1A\u5927\u697C",680,826,.75,-.2,"airinnovation"],["25\u53F7\u697C\u4E1C\u8F6C\u76D8",636,847,-1.78,-.075,"airinnovation"],["\u4E1C\u95E8\u6797\u836B\u8DEF",1088,1160,-Ft/2,-.046,"east"],["\u4F53\u80B2\u9986\u5E7F\u573A\u96D5\u5851",1223,811,-.263,-.206,"sportbronze"],["\u897F\u95E8\u724C\u697C",348,895,-.075,-.17,"westgate"],["\u6B27\u6D32\u5C0F\u9547\u98CE\u8F66",483,533,.43,-.196,"df684d135619e39b"],["\u5317\u533A\u7BEE\u7403\u573A",842,58,.466,-.135,"airtrack"],["\u4E1C\u5317\u7BEE\u7403\u573A",1215,437,-.57,-.17,"airtrack"],["\u6E56\u7554\u9910\u5385",636,1066,Ft/2,-.082,"lakesidedining"],["\u6559\u5E08\u5BB6\u5C5E\u9662",128,853,0,-.181,""],["\u52A8\u7269\u56ED",119,674,-.037,.041,""],["\u5929\u9E45\u6E56\u9ED1\u5929\u9E45",663,1376,-1.48,.127,"ref47"],["\u8FD0\u6CB3\u516C\u56ED",769,-185,1.469,.015,""],["\u897F\u95E8\u5916\u8DEF",322,895,1.415,-.046,"westgate"],["1\u53F7\u697C\u524D\u4E3B\u8DEF",602,2310,-1.186,-.103,"airold"],["\u8001\u4E3B\u697C\u8FDE\u5ECA",610,2250,-1.543,-.19,"airold"],["\u67AB\u6797\u9910\u5385\u4E3B\u8DEF",748,2296,-.06,-.098,""],["\u6821\u56ED\u5317\u4FA7\u9053\u8DEF",1354,-86,1.54,-.034,""],["\u98CE\u8F66\u6E56\u7554\u5E7F\u573A",426,503,-1.224,-.211,"df684d135619e39b"],["\u6E56\u7554\u98DF\u574A\u4FA7\u9762",636,1037,1.99,-.069,"lakesideside"],["\u6625\u6765\u5B66\u9662\u5185\u9662",917.8,1983.91,0,-.042,"snowcourt"],["\u660E\u5FB7\u9910\u5385",686,1904,-.046,-.126,"airming"],["\u9636\u68AF\u6559\u5BA4 1\u20134",691,2081,.486,-.171,"airred"],["\u9636\u68AF\u6559\u5BA4 5\u20138",475,2081,-.44,-.171,"airred"],["\u9636\u68AF\u6559\u5BA4 9\u201312",691,1982,.486,-.171,"airred"],["\u9636\u68AF\u6559\u5BA4 13\u201316",475,1982,-.44,-.171,"airred"],["\u6625\u6765\u5B66\u9662\u5DE6\u95E8",919,2007,.062,-.267,"2112843c93740d52"],["\u6625\u6765\u5B66\u9662\u53F3\u9662",976,1983.92,-.124,-.096,"snowgarden"],["\u6625\u6765\u5B66\u9662\u4E24\u9662",948,2032,0,-.057,"snowcourt"],["H \u5EA7\u6E56\u8FB9\u8FDE\u5ECA",1052,1037,1.66,-.21,"snowwings"],["\u540E\u82B1\u56ED\u6B65\u6865",892,1803.56,-1.84,-.057,"snowlake"]],wA=document.createElement("div");wA.className="glass";wA.id="tour";document.body.append(wA);wA.innerHTML='<button id="prevSpot" title="\u4E0A\u4E00\u666F">\u2039</button><select aria-label="\u6821\u56ED\u89C2\u666F\u70B9" id="viewpoint">'+Ua.map(([i],t)=>'<option value="'+t+'">'+i+"</option>").join("")+'</select><button id="nextSpot" title="\u4E0B\u4E00\u666F">\u203A</button><button id="compare">\u5B9E\u666F</button>';function Kn(i){if(i=(i+Ua.length)%Ua.length,dA(),Fi=null,wt=1,UA(),Xt.fov=70,Xt.updateProjectionMatrix(),innerWidth>=innerHeight){let r={14:57,15:54,19:44,20:59,21:54,22:57,23:54,24:44,25:60,26:55,27:48,28:59,29:55,30:61,31:56,32:57,33:61,34:60,35:48,11:53,36:77,37:39,38:56,39:56,40:56,41:56,42:56,43:76,44:79};Xt.fov=r[i]||70,Xt.updateProjectionMatrix()}let[t,e,n,A,a]=Ua[i];innerWidth<innerHeight&&(i===11||i===42)&&(e=918,n=i===11?2022:2015,A=0,a=i===11?-.12:-.19),innerWidth<innerHeight&&i===37&&(e=686,n=1906,A=-.051,a=-.092,Xt.fov=79,Xt.updateProjectionMatrix()),innerWidth<innerHeight&&i===24&&(e=640,n=1065,a=-.056),innerWidth<innerHeight&&i===26&&(e=118,n=679,A=.098,a=.035),innerWidth<innerHeight&&i===27&&(e=658,n=1376,A=-1.54,a=.074),innerWidth<innerHeight&&i===19&&(e=1235.43,n=812,A=.016,a=-.19),innerWidth<innerHeight&&i===20&&(e=355,n=900,A=0,a=-.167),innerWidth<innerHeight&&i===21&&(e=491,n=534,A=.61,a=-.225),re.set(e,0,n),xe=A,mo=a,qt("viewpoint").value=i,qt("compare").textContent=Ua[i][5]?"\u5B9E\u666F":"\u4ECB\u7ECD",wA.hidden=!1}qt("prevSpot").onclick=()=>Kn(+qt("viewpoint").value-1);qt("nextSpot").onclick=()=>Kn(+qt("viewpoint").value+1);qt("viewpoint").onchange=i=>Kn(+i.target.value);qt("compare").onclick=()=>{let[i,,,,,t]=Ua[+qt("viewpoint").value];if(!t){Di(i,"<p>"+{25:"\u6CBF\u9662\u5916\u56F4\u680F\u8D70\u5230\u8DEF\u5C3D\u5934\u53EF\u89C1\u5C0F\u95E8\uFF0C\u56DB\u680B\u697C\u7684\u4F4D\u7F6E\u548C\u7ACB\u9762\u4E3A\u793A\u610F\u3002",26:"\u89C2\u8D4F\u533A\u8BBE\u6709\u9E35\u9E1F\u4E0E\u5B54\u96C0\u3002\u6B65\u884C\u53EF\u6CBF\u5916\u4FA7\u5C0F\u5F84\u770B\u52A8\u7269\u3002",28:"\u516C\u56ED\u5728\u6821\u56ED\u5317\u4FA7\u9053\u8DEF\u4EE5\u5317\u3002\u6CB3\u9053\u53C2\u8003\u5468\u5546\u6C38\u8FD0\u6CB3\u7684\u8D70\u5411\uFF0C\u56ED\u8DEF\u3001\u4EAD\u6865\u548C\u6811\u79CD\u6309\u666F\u89C2\u793A\u610F\u5E03\u7F6E\u3002",32:"\u4ECE\u5357\u95E8\u7ED5\u8FC7 1 \u53F7\u697C\u6B63\u9762\u540E\uFF0C\u6CBF\u67AB\u6797\u9910\u5385\u897F\u4FA7\u76F4\u884C\u5411\u5317\u3002",33:"\u5357\u4FA7\u662F\u5B66\u6821\u5317\u5899\uFF0C\u5317\u4FA7\u4E3A\u8FD0\u6CB3\u516C\u56ED\u3002\u6821\u5317\u9053\u8DEF\u7684\u5BBD\u5EA6\u548C\u8F66\u9053\u6570\u6309\u793A\u610F\u5EFA\u6A21\u3002"}[qt("viewpoint").value]+"</p>");return}if(t==="airtrack"&&+qt("viewpoint").value>=22){Di(i+" \xB7 \u540C\u7C7B\u7403\u573A\u53C2\u8003",'<img src="photos/airtrack.jpg"><p>\u8FD9\u5F20\u822A\u62CD\u5C55\u793A\u7684\u662F\u5357\u533A\u8FD0\u52A8\u573A\u3002\u5317\u533A\u7403\u573A\u7684\u6392\u5217\u53C2\u8003\u6821\u56ED\u5E73\u9762\u56FE\uFF0C\u7403\u67B6\u7684\u9020\u578B\u4E0E\u989C\u8272\u6309\u540C\u7C7B\u8BBE\u65BD\u4F30\u8BA1\u3002</p>');return}if(Hp[t]){Di(i+" \xB7 \u5B9E\u666F\u53C2\u8003",'<img src="photos/'+t+'.jpg"><p>'+Hp[t]+"</p>");return}if(t.startsWith("air")){let e=pr.find(n=>"air"+n[1]===t);Di(i+" \xB7 \u822A\u62CD\u53C2\u8003",'<img src="photos/'+t+'.jpg"><p>\u6821\u56ED\u822A\u62CD '+e[2]+"<br>\u76F8\u5173\u533A\u57DF\u53C2\u8003\u753B\u9762\uFF0C\u4E0E\u5F53\u524D\u673A\u4F4D\u4E0D\u540C\u3002</p><p>"+e[3]+"</p>");return}Di(i+" \xB7 \u5B9E\u666F\u53C2\u8003",'<img src="photos/'+t+'.jpg"><p>\u540C\u7C7B\u573A\u666F\u53C2\u8003\uFF0C\u62CD\u6444\u4F4D\u7F6E\u4E0E\u6A21\u578B\u89C6\u89D2\u53EF\u80FD\u4E0D\u540C\u3002</p><p><a target="_blank" href="'+Km(t)+'">\u7167\u7247\u51FA\u5904 \xB7 \u5546\u4E18\u5B66\u9662</a></p><a target="_blank" href="https://www.sqxy.edu.cn/squ_zsbtest/channels/3370.html">\u5546\u4E18\u5B66\u9662\u62DB\u751F\u7F51</a> \xB7 <a target="_blank" href="https://www.sqxy.edu.cn/contents/108/7273.html">\u5B66\u6821\u98CE\u5149</a>')};wA.hidden=!0;function Qm(){let i={gym:15,bronze:19,west:20,windmill:21,basketball:14,northcourt:22,dining:24,family:25,zoo:26,swans:27,canal:28,westroad:29,southroad:30,passage:31,fenglin:32,northroad:33,village:34,chunlai:36,mingde:37,lecture1:38,lecture5:39,lecture9:40,lecture13:41,plaque:42,rightcourt:43,courtyards:44}[location.hash.slice(1)];i!==void 0&&Kn(i)}var NA=new Gs,Um=0,md=0,VA,Yn=_h(()=>{VA={yaw:xe,pitch:ti,focus:pe.clone(),zoom:ue,fov:Xt.fov,visible:Pn.visible,people:Xe[4].visible,lines:_i.visible},Pn.visible=!1,_i.visible=!1,ui={}},()=>{xe=VA.yaw,ti=VA.pitch,pe.copy(VA.focus),ue=VA.zoom,Xt.fov=VA.fov,Xt.updateProjectionMatrix(),_i.visible=VA.lines,Pn.visible=VA.visible,ui={},gi.shadowMap.needsUpdate=!0}),ma,pl={renderer:gi,camera:Xt,begin(){ma={mode:wt,focus:pe.clone(),zoom:ue,fov:Xt.fov,visible:Pn.visible,lines:_i.visible},wt=0,Pn.visible=!1,_i.visible=!1,ui={},fA.clear(),Hi=null},draw(i,t){md=i,pe.fromArray(t),ue=Xt.position.distanceTo(pe),Qe.fog.density=.53/Math.max(695,ue*1.15),Xt.updateMatrixWorld(),ad(i),rd(i,Xt,pi.height),cd(i,pe,ue<680?Math.min(280,Math.max(123,ue*.91)):0),sd(),gi.render(Qe,Xt)},finish(){wt=ma.mode,pe.copy(ma.focus),ue=ma.zoom,Xt.fov=ma.fov,Pn.visible=ma.visible,_i.visible=ma.lines,ui={},gi.shadowMap.needsUpdate=!0,onresize()}},hr=Bh(pl),Em,Ta=mh({...pl,visit:Kn,photo:i=>typeof localImages>"u"?"photos/"+i+".jpg":localImages["photos/"+i+".jpg"],begin(){pl.begin(),Em={season:pn.value,night:bi.value,layers:Cn.slice()};for(let i of[0,1,2])Xe[i].visible=Cn[i]=!0;ml(3),hl(0)},finish(){let{season:i,night:t,layers:e}=Em;e.forEach((n,A)=>{Xe[A].visible=Cn[A]=n}),ml(i),hl(t),pl.finish()}}),RS=Eh({screen:pi,show:Di,panel:mi,spot:Kn,position:()=>wt&&!Gi?re:null,navigateTo:i=>ud(ki.find(t=>t.name===i)),label:()=>["\u6625","\u590F","\u79CB","\u51AC"][pn.value]+(bi.value?"\u591C":"\u65E5")});addEventListener("hashchange",()=>{!hr.active&&!Ta.active&&Qm()});Qm();function yS(i){let{x:t,z:e,h:n,d:A,a,b:r}=Hh(i,Xt.aspect);md=i,ue=A,pe.set(t,n,e),Xt.fov=42,Xt.updateProjectionMatrix(),Xt.position.set(yt(a)*Rt(r),yt(r),Rt(a)*Rt(r)).multiplyScalar(A).add(pe),Xt.lookAt(pe),Xt.updateMatrixWorld(),Qe.fog.density=.53/Math.max(695,A*1.15),ad(i),rd(i,Xt,pi.height),cd(i,pe,A<680?Math.min(302,A*.91):0),sd(),gi.render(Qe,Xt)}function po(){let i=NA.getDelta();if(Ta.active){Ta.frame(NA.elapsedTime),requestAnimationFrame(po);return}if(hr.active){hr.frame(NA.elapsedTime),requestAnimationFrame(po);return}if(Yn.active){Yn.tick(Math.min(.16,i)),yS(Yn.time),requestAnimationFrame(po);return}let t=Math.min(.09,i),e=(ui.w||ui.arrowup?1:0)-(ui.s||ui.arrowdown?1:0),n=(ui.d||ui.arrowright?1:0)-(ui.a||ui.arrowleft?1:0);if(!wt)Xt.fov!==46&&(Xt.fov=46,Xt.updateProjectionMatrix()),hd(n*t*ue*.48,-e*t*ue*.48),Xt.position.set(yt(xe)*Rt(ti),yt(ti),Rt(xe)*Rt(ti)).multiplyScalar(ue).add(pe),Xt.lookAt(pe),Qe.fog.density=.55/Math.max(ue,850);else{Qe.fog.density=.00142;let A=re.x,a=re.z;if(Gi&&(e||n)&&(Gi=!1,OA.hidden=!1,wA.hidden=wt!==1,OA.textContent="\u5DF2\u5207\u6362\u4E3A\u624B\u52A8\u6F2B\u6B65"),Gi){let d=me.pts[me.index];if(Ge(d,re)<t*(wt===1?7:8.8))re.set(d.x,0,d.z),++me.index===me.pts.length&&(Gi=!1,OA.hidden=!1,wA.hidden=wt!==1,OA.textContent="\u5DF2\u5230\u8FBE "+me.t.name+" \u9644\u8FD1",me.t.name==="\u6625\u6765\u5B66\u9662"?xe=0:Ge(re,me.t)>2&&(xe=Math.atan2(re.x-me.t.x,re.z-me.t.z)));else{let f=Math.atan2(re.x-d.x,re.z-d.z),x=Math.atan2(yt(f-xe),Rt(f-xe));xe+=x*(1-Math.exp(-t*6));let h=wt===1?7:8.8;re.x-=yt(f)*t*h,re.z-=Rt(f)*t*h}}else if(e||n){let d=t*(ui.shift?20:7.2),p=re.x+d*(n*Rt(xe)-e*yt(xe)),f=re.z-d*(n*yt(xe)+e*Rt(xe));p>0&&(p<1340||p<1374&&f<1272||p<1412&&Math.abs(f-1200)<72)&&f>-310&&f<2400&&(!Cn[1]||!$i.some(([x,h,m])=>(p-x)**2+(f-h)**2<(m*.09+.48)**2))&&!ho(p,f,1)&&re.set(p,0,f)}let r=Math.hypot(re.x-A,re.z-a);r>1e-4&&(Um+=r*1.48,Dp=Math.atan2(A-re.x,a-re.z));let o=$T(re.x,re.z);if(wt===2){let d=o+(me&&_i.visible&&_i.children.some(p=>p.visible&&p.geometry.type==="BoxGeometry"&&Math.abs((re.x-p.position.x)*Rt(p.rotation.y)-(re.z-p.position.z)*yt(p.rotation.y))<1.1&&Math.hypot(re.x-p.position.x,re.z-p.position.z)<p.geometry.parameters.depth/2)?.53:.24);Pn.position.copy(re),Il.animate(NA.elapsedTime,t,r,Dp,d),ul+=((ur?Ft:0)-ul)*(1-Math.exp(-t*7))}let s=wt===2?ul:0,l=xe+s,c=wt===2?7.35-(innerWidth<=740?.58:1.08)*(1-Rt(s)):0,u=wt===2?3.92+.92*Rt(s):3.03+(r?.045*yt(Um*2):0);Xt.position.set(re.x+yt(l)*c,o+u,re.z+Rt(l)*c),Xt.rotation.set(-mo-(wt===2?Math.atan2(u-2.31,c):0),l,0,"YXZ")}hS(),cd(NA.elapsedTime,wt?re:pe,wt?154:ue<550?Math.min(230,ue*.83):0),Xt.updateMatrixWorld(),ES(t),ad(NA.elapsedTime),rd(NA.elapsedTime,Xt,pi.height),sd(),bS(),gi.render(Qe,Xt),RS.afterFrame(),requestAnimationFrame(po)}po();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

lucide/dist/esm/defaultAttributes.mjs:
lucide/dist/esm/createElement.mjs:
lucide/dist/esm/shared/src/utils/mergeClasses.mjs:
lucide/dist/esm/shared/src/utils/hasA11yProp.mjs:
lucide/dist/esm/shared/src/utils/toCamelCase.mjs:
lucide/dist/esm/shared/src/utils/toPascalCase.mjs:
lucide/dist/esm/replaceElement.mjs:
lucide/dist/esm/icons/book-open.mjs:
lucide/dist/esm/icons/building-complex.mjs:
lucide/dist/esm/icons/chevron-down.mjs:
lucide/dist/esm/icons/circle-question-mark.mjs:
lucide/dist/esm/icons/door-open.mjs:
lucide/dist/esm/icons/expand.mjs:
lucide/dist/esm/icons/flower-2.mjs:
lucide/dist/esm/icons/footprints.mjs:
lucide/dist/esm/icons/graduation-cap.mjs:
lucide/dist/esm/icons/landmark.mjs:
lucide/dist/esm/icons/layers.mjs:
lucide/dist/esm/icons/leaf.mjs:
lucide/dist/esm/icons/maximize.mjs:
lucide/dist/esm/icons/moon.mjs:
lucide/dist/esm/icons/navigation.mjs:
lucide/dist/esm/icons/orbit.mjs:
lucide/dist/esm/icons/person-arms-spread.mjs:
lucide/dist/esm/icons/rotate-3d.mjs:
lucide/dist/esm/icons/scan.mjs:
lucide/dist/esm/icons/search.mjs:
lucide/dist/esm/icons/snowflake.mjs:
lucide/dist/esm/icons/sun.mjs:
lucide/dist/esm/icons/trees.mjs:
lucide/dist/esm/icons/trophy.mjs:
lucide/dist/esm/icons/user-round.mjs:
lucide/dist/esm/icons/utensils.mjs:
lucide/dist/esm/icons/x.mjs:
lucide/dist/esm/lucide.mjs:
  (**
   * @license lucide v1.92.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/

