(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Ga="160",_h=0,gc=1,vh=2,au=1,cu=2,qn=3,Mi=0,qe=1,Oe=2,pi=0,Us=1,_c=2,vc=3,xc=4,xh=5,Fi=100,Mh=101,yh=102,Mc=103,yc=104,Sh=200,Eh=201,bh=202,Th=203,wa=204,Aa=205,wh=206,Ah=207,Rh=208,Ch=209,Ph=210,Lh=211,Uh=212,Dh=213,Ih=214,Nh=0,Fh=1,Oh=2,vo=3,Bh=4,zh=5,Gh=6,Hh=7,Ro=0,kh=1,Vh=2,mi=0,Wh=1,Xh=2,qh=3,Yh=4,jh=5,Zh=6,lu=300,Fs=301,Os=302,Ra=303,Ca=304,Co=306,Pa=1e3,wn=1001,La=1002,Ve=1003,Sc=1004,qo=1005,_n=1006,$h=1007,xr=1008,gi=1009,Jh=1010,Kh=1011,Ha=1012,uu=1013,ci=1014,li=1015,Mr=1016,hu=1017,fu=1018,zi=1020,Qh=1021,An=1023,tf=1024,ef=1025,Gi=1026,Bs=1027,nf=1028,du=1029,sf=1030,pu=1031,mu=1033,Yo=33776,jo=33777,Zo=33778,$o=33779,Ec=35840,bc=35841,Tc=35842,wc=35843,gu=36196,Ac=37492,Rc=37496,Cc=37808,Pc=37809,Lc=37810,Uc=37811,Dc=37812,Ic=37813,Nc=37814,Fc=37815,Oc=37816,Bc=37817,zc=37818,Gc=37819,Hc=37820,kc=37821,Jo=36492,Vc=36494,Wc=36495,rf=36283,Xc=36284,qc=36285,Yc=36286,_u=3e3,Hi=3001,of=3200,af=3201,Po=0,cf=1,Mn="",xe="srgb",Jn="srgb-linear",ka="display-p3",Lo="display-p3-linear",xo="linear",se="srgb",Mo="rec709",yo="p3",ns=7680,jc=519,lf=512,uf=513,hf=514,vu=515,ff=516,df=517,pf=518,mf=519,Zc=35044,Va=35048,$c="300 es",Ua=1035,jn=2e3,So=2001;class ks{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Jc=1234567;const lr=Math.PI/180,yr=180/Math.PI;function Ki(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[i&255]+De[i>>8&255]+De[i>>16&255]+De[i>>24&255]).toLowerCase()}function Ae(n,t,e){return Math.max(t,Math.min(e,n))}function Wa(n,t){return(n%t+t)%t}function gf(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function _f(n,t,e){return n!==t?(e-n)/(t-n):0}function ur(n,t,e){return(1-e)*n+e*t}function vf(n,t,e,i){return ur(n,t,1-Math.exp(-e*i))}function xf(n,t=1){return t-Math.abs(Wa(n,t*2)-t)}function Mf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function yf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Sf(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Ef(n,t){return n+Math.random()*(t-n)}function bf(n){return n*(.5-Math.random())}function Tf(n){n!==void 0&&(Jc=n);let t=Jc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wf(n){return n*lr}function Af(n){return n*yr}function Da(n){return(n&n-1)===0&&n!==0}function Rf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Eo(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Cf(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),u=o((t+i)/2),h=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*u,c*h,c*d,a*l);break;case"YZY":n.set(c*d,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*d,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ys(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function He(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const xu={DEG2RAD:lr,RAD2DEG:yr,generateUUID:Ki,clamp:Ae,euclideanModulo:Wa,mapLinear:gf,inverseLerp:_f,lerp:ur,damp:vf,pingpong:xf,smoothstep:Mf,smootherstep:yf,randInt:Sf,randFloat:Ef,randFloatSpread:bf,seededRandom:Tf,degToRad:wf,radToDeg:Af,isPowerOfTwo:Da,ceilPowerOfTwo:Rf,floorPowerOfTwo:Eo,setQuaternionFromProperEuler:Cf,normalize:He,denormalize:ys};class ft{constructor(t=0,e=0){ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Yt{constructor(t,e,i,s,r,o,a,c,l){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],v=s[1],x=s[4],E=s[7],w=s[2],b=s[5],S=s[8];return r[0]=o*_+a*v+c*w,r[3]=o*m+a*x+c*b,r[6]=o*p+a*E+c*S,r[1]=l*_+u*v+h*w,r[4]=l*m+u*x+h*b,r[7]=l*p+u*E+h*S,r[2]=d*_+f*v+g*w,r[5]=d*m+f*x+g*b,r[8]=d*p+f*E+g*S,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,g=e*h+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(s*l-u*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(u*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ko.makeScale(t,e)),this}rotate(t){return this.premultiply(Ko.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ko.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ko=new Yt;function Mu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Sr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pf(){const n=Sr("canvas");return n.style.display="block",n}const Kc={};function hr(n){n in Kc||(Kc[n]=!0,console.warn(n))}const Qc=new Yt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),tl=new Yt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),zr={[Jn]:{transfer:xo,primaries:Mo,toReference:n=>n,fromReference:n=>n},[xe]:{transfer:se,primaries:Mo,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Lo]:{transfer:xo,primaries:yo,toReference:n=>n.applyMatrix3(tl),fromReference:n=>n.applyMatrix3(Qc)},[ka]:{transfer:se,primaries:yo,toReference:n=>n.convertSRGBToLinear().applyMatrix3(tl),fromReference:n=>n.applyMatrix3(Qc).convertLinearToSRGB()}},Lf=new Set([Jn,Lo]),ee={enabled:!0,_workingColorSpace:Jn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Lf.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;const i=zr[t].toReference,s=zr[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return zr[n].primaries},getTransfer:function(n){return n===Mn?xo:zr[n].transfer}};function Ds(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let is;class yu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{is===void 0&&(is=Sr("canvas")),is.width=t.width,is.height=t.height;const i=is.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=is}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Sr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ds(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ds(e[i]/255)*255):e[i]=Ds(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Uf=0;class Su{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Ki(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ta(s[o].image)):r.push(ta(s[o]))}else r=ta(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function ta(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?yu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Df=0;class Ye extends ks{constructor(t=Ye.DEFAULT_IMAGE,e=Ye.DEFAULT_MAPPING,i=wn,s=wn,r=_n,o=xr,a=An,c=gi,l=Ye.DEFAULT_ANISOTROPY,u=Mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Ki(),this.name="",this.source=new Su(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(hr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Hi?xe:Mn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pa:t.x=t.x-Math.floor(t.x);break;case wn:t.x=t.x<0?0:1;break;case La:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pa:t.y=t.y-Math.floor(t.y);break;case wn:t.y=t.y<0?0:1;break;case La:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return hr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===xe?Hi:_u}set encoding(t){hr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Hi?xe:Mn}}Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=lu;Ye.DEFAULT_ANISOTROPY=1;class Re{constructor(t=0,e=0,i=0,s=1){Re.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,E=(f+1)/2,w=(p+1)/2,b=(u+d)/4,S=(h+_)/4,R=(g+m)/4;return x>E&&x>w?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=b/i,r=S/i):E>w?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=b/s,r=R/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=S/r,s=R/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-_)/v,this.z=(d-u)/v,this.w=Math.acos((l+f+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class If extends ks{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);const s={width:t,height:e,depth:1};i.encoding!==void 0&&(hr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Hi?xe:Mn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Ye(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Su(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xi extends If{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Eu extends Ye{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Nf extends Ye{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kn{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(h!==_||c!==d||l!==f||u!==g){let m=1-a;const p=c*d+l*f+u*g+h*_,v=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const w=Math.sqrt(x),b=Math.atan2(w,p*v);m=Math.sin(m*b)/w,a=Math.sin(a*b)/w}const E=a*v;if(c=c*m+d*E,l=l*m+f*E,u=u*m+g*E,h=h*m+_*E,m===1-a){const w=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=w,l*=w,u*=w,h*=w}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+u*h+c*f-l*d,t[e+1]=c*g+u*d+l*h-a*f,t[e+2]=l*g+u*f+a*d-c*h,t[e+3]=u*g-a*h-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),d=c(i/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],d=i+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>h){const f=2*Math.sqrt(1+i-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-i-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,d=Math.sin(e*u)/l;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,i=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(el.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(el.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ea.copy(this).projectOnVector(t),this.sub(ea)}reflect(t){return this.sub(ea.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ea=new F,el=new Kn;class Qi{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Sn):Sn.fromBufferAttribute(r,o),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Gr.copy(i.boundingBox)),Gr.applyMatrix4(t.matrixWorld),this.union(Gr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(js),Hr.subVectors(this.max,js),ss.subVectors(t.a,js),rs.subVectors(t.b,js),os.subVectors(t.c,js),ti.subVectors(rs,ss),ei.subVectors(os,rs),wi.subVectors(ss,os);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-wi.z,wi.y,ti.z,0,-ti.x,ei.z,0,-ei.x,wi.z,0,-wi.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-wi.y,wi.x,0];return!na(e,ss,rs,os,Hr)||(e=[1,0,0,0,1,0,0,0,1],!na(e,ss,rs,os,Hr))?!1:(kr.crossVectors(ti,ei),e=[kr.x,kr.y,kr.z],na(e,ss,rs,os,Hr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Gn=[new F,new F,new F,new F,new F,new F,new F,new F],Sn=new F,Gr=new Qi,ss=new F,rs=new F,os=new F,ti=new F,ei=new F,wi=new F,js=new F,Hr=new F,kr=new F,Ai=new F;function na(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ai.fromArray(n,r);const a=s.x*Math.abs(Ai.x)+s.y*Math.abs(Ai.y)+s.z*Math.abs(Ai.z),c=t.dot(Ai),l=e.dot(Ai),u=i.dot(Ai);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Ff=new Qi,Zs=new F,ia=new F;class Vs{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Ff.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zs.subVectors(t,this.center);const e=Zs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Zs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ia.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zs.copy(t.center).add(ia)),this.expandByPoint(Zs.copy(t.center).sub(ia))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Hn=new F,sa=new F,Vr=new F,ni=new F,ra=new F,Wr=new F,oa=new F;class Of{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hn.copy(this.origin).addScaledVector(this.direction,e),Hn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){sa.copy(t).add(e).multiplyScalar(.5),Vr.copy(e).sub(t).normalize(),ni.copy(this.origin).sub(sa);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Vr),a=ni.dot(this.direction),c=-ni.dot(Vr),l=ni.lengthSq(),u=Math.abs(1-o*o);let h,d,f,g;if(u>0)if(h=o*c-a,d=o*a-c,g=r*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(sa).addScaledVector(Vr,d),f}intersectSphere(t,e){Hn.subVectors(t.center,this.origin);const i=Hn.dot(this.direction),s=Hn.dot(Hn)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Hn)!==null}intersectTriangle(t,e,i,s,r){ra.subVectors(e,t),Wr.subVectors(i,t),oa.crossVectors(ra,Wr);let o=this.direction.dot(oa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ni.subVectors(this.origin,t);const c=a*this.direction.dot(Wr.crossVectors(ni,Wr));if(c<0)return null;const l=a*this.direction.dot(ra.cross(ni));if(l<0||c+l>o)return null;const u=-a*ni.dot(oa);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,e,i,s,r,o,a,c,l,u,h,d,f,g,_,m){re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,u,h,d,f,g,_,m)}set(t,e,i,s,r,o,a,c,l,u,h,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/as.setFromMatrixColumn(t,0).length(),r=1/as.setFromMatrixColumn(t,1).length(),o=1/as.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const d=o*u,f=o*h,g=a*u,_=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*u,f=c*h,g=l*u,_=l*h;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*u,f=c*h,g=l*u,_=l*h;e[0]=d-_*a,e[4]=-o*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*u,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*u,f=o*h,g=a*u,_=a*h;e[0]=c*u,e[4]=g*l-f,e[8]=d*l+_,e[1]=c*h,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*u,e[4]=_-d*h,e[8]=g*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=f*h+g,e[10]=d-_*h}else if(t.order==="XZY"){const d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=d*h+_,e[5]=o*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bf,t,zf)}lookAt(t,e,i){const s=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ii.crossVectors(i,nn),ii.lengthSq()===0&&(Math.abs(i.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ii.crossVectors(i,nn)),ii.normalize(),Xr.crossVectors(nn,ii),s[0]=ii.x,s[4]=Xr.x,s[8]=nn.x,s[1]=ii.y,s[5]=Xr.y,s[9]=nn.y,s[2]=ii.z,s[6]=Xr.z,s[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],v=i[3],x=i[7],E=i[11],w=i[15],b=s[0],S=s[4],R=s[8],M=s[12],y=s[1],C=s[5],U=s[9],B=s[13],L=s[2],I=s[6],O=s[10],V=s[14],k=s[3],H=s[7],Y=s[11],q=s[15];return r[0]=o*b+a*y+c*L+l*k,r[4]=o*S+a*C+c*I+l*H,r[8]=o*R+a*U+c*O+l*Y,r[12]=o*M+a*B+c*V+l*q,r[1]=u*b+h*y+d*L+f*k,r[5]=u*S+h*C+d*I+f*H,r[9]=u*R+h*U+d*O+f*Y,r[13]=u*M+h*B+d*V+f*q,r[2]=g*b+_*y+m*L+p*k,r[6]=g*S+_*C+m*I+p*H,r[10]=g*R+_*U+m*O+p*Y,r[14]=g*M+_*B+m*V+p*q,r[3]=v*b+x*y+E*L+w*k,r[7]=v*S+x*C+E*I+w*H,r[11]=v*R+x*U+E*O+w*Y,r[15]=v*M+x*B+E*V+w*q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*h-s*l*h-r*a*d+i*l*d+s*a*f-i*c*f)+_*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*u-r*c*u)+m*(+e*l*h-e*a*f-r*o*h+i*o*f+r*a*u-i*l*u)+p*(-s*a*u-e*c*h+e*a*d+s*o*h-i*o*d+i*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],v=h*m*l-_*d*l+_*c*f-a*m*f-h*c*p+a*d*p,x=g*d*l-u*m*l-g*c*f+o*m*f+u*c*p-o*d*p,E=u*_*l-g*h*l+g*a*f-o*_*f-u*a*p+o*h*p,w=g*h*c-u*_*c-g*a*d+o*_*d+u*a*m-o*h*m,b=e*v+i*x+s*E+r*w;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/b;return t[0]=v*S,t[1]=(_*d*r-h*m*r-_*s*f+i*m*f+h*s*p-i*d*p)*S,t[2]=(a*m*r-_*c*r+_*s*l-i*m*l-a*s*p+i*c*p)*S,t[3]=(h*c*r-a*d*r-h*s*l+i*d*l+a*s*f-i*c*f)*S,t[4]=x*S,t[5]=(u*m*r-g*d*r+g*s*f-e*m*f-u*s*p+e*d*p)*S,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*S,t[7]=(o*d*r-u*c*r+u*s*l-e*d*l-o*s*f+e*c*f)*S,t[8]=E*S,t[9]=(g*h*r-u*_*r-g*i*f+e*_*f+u*i*p-e*h*p)*S,t[10]=(o*_*r-g*a*r+g*i*l-e*_*l-o*i*p+e*a*p)*S,t[11]=(u*a*r-o*h*r-u*i*l+e*h*l+o*i*f-e*a*f)*S,t[12]=w*S,t[13]=(u*_*s-g*h*s+g*i*d-e*_*d-u*i*m+e*h*m)*S,t[14]=(g*a*s-o*_*s-g*i*c+e*_*c+o*i*m-e*a*m)*S,t[15]=(o*h*s-u*a*s+u*i*c-e*h*c-o*i*d+e*a*d)*S,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,g=r*h,_=o*u,m=o*h,p=a*h,v=c*l,x=c*u,E=c*h,w=i.x,b=i.y,S=i.z;return s[0]=(1-(_+p))*w,s[1]=(f+E)*w,s[2]=(g-x)*w,s[3]=0,s[4]=(f-E)*b,s[5]=(1-(d+p))*b,s[6]=(m+v)*b,s[7]=0,s[8]=(g+x)*S,s[9]=(m-v)*S,s[10]=(1-(d+_))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=as.set(s[0],s[1],s[2]).length();const o=as.set(s[4],s[5],s[6]).length(),a=as.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],En.copy(this);const l=1/r,u=1/o,h=1/a;return En.elements[0]*=l,En.elements[1]*=l,En.elements[2]*=l,En.elements[4]*=u,En.elements[5]*=u,En.elements[6]*=u,En.elements[8]*=h,En.elements[9]*=h,En.elements[10]*=h,e.setFromRotationMatrix(En),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=jn){const c=this.elements,l=2*r/(e-t),u=2*r/(i-s),h=(e+t)/(e-t),d=(i+s)/(i-s);let f,g;if(a===jn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===So)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=jn){const c=this.elements,l=1/(e-t),u=1/(i-s),h=1/(o-r),d=(e+t)*l,f=(i+s)*u;let g,_;if(a===jn)g=(o+r)*h,_=-2*h;else if(a===So)g=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const as=new F,En=new re,Bf=new F(0,0,0),zf=new F(1,1,1),ii=new F,Xr=new F,nn=new F,nl=new re,il=new Kn;class We{constructor(t=0,e=0,i=0,s=We.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return nl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return il.setFromEuler(this),this.setFromQuaternion(il,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}We.DEFAULT_ORDER="XYZ";class bu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Gf=0;const sl=new F,cs=new Kn,kn=new re,qr=new F,$s=new F,Hf=new F,kf=new Kn,rl=new F(1,0,0),ol=new F(0,1,0),al=new F(0,0,1),Vf={type:"added"},Wf={type:"removed"};class Me extends ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Me.DEFAULT_UP.clone();const t=new F,e=new We,i=new Kn,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Yt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=Me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(rl,t)}rotateY(t){return this.rotateOnAxis(ol,t)}rotateZ(t){return this.rotateOnAxis(al,t)}translateOnAxis(t,e){return sl.copy(t).applyQuaternion(this.quaternion),this.position.add(sl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rl,t)}translateY(t){return this.translateOnAxis(ol,t)}translateZ(t){return this.translateOnAxis(al,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?qr.copy(t):qr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt($s,qr,this.up):kn.lookAt(qr,$s,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(kn),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Vf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wf)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,Hf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,kf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++){const r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++){const a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Me.DEFAULT_UP=new F(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new F,Vn=new F,aa=new F,Wn=new F,ls=new F,us=new F,cl=new F,ca=new F,la=new F,ua=new F;let Yr=!1;class Tn{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),bn.subVectors(t,e),s.cross(bn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){bn.subVectors(s,e),Vn.subVectors(i,e),aa.subVectors(t,e);const o=bn.dot(bn),a=bn.dot(Vn),c=bn.dot(aa),l=Vn.dot(Vn),u=Vn.dot(aa),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getUV(t,e,i,s,r,o,a,c){return Yr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Yr=!0),this.getInterpolation(t,e,i,s,r,o,a,c)}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Wn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Wn.x),c.addScaledVector(o,Wn.y),c.addScaledVector(a,Wn.z),c)}static isFrontFacing(t,e,i,s){return bn.subVectors(i,e),Vn.subVectors(t,e),bn.cross(Vn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),bn.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Tn.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return Yr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Yr=!0),Tn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return Tn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;ls.subVectors(s,i),us.subVectors(r,i),ca.subVectors(t,i);const c=ls.dot(ca),l=us.dot(ca);if(c<=0&&l<=0)return e.copy(i);la.subVectors(t,s);const u=ls.dot(la),h=us.dot(la);if(u>=0&&h<=u)return e.copy(s);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(ls,o);ua.subVectors(t,r);const f=ls.dot(ua),g=us.dot(ua);if(g>=0&&f<=g)return e.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(us,a);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return cl.subVectors(r,s),a=(h-u)/(h-u+(f-g)),e.copy(s).addScaledVector(cl,a);const p=1/(m+_+d);return o=_*p,a=d*p,e.copy(i).addScaledVector(ls,o).addScaledVector(us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},jr={h:0,s:0,l:0};function ha(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Ot{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ee.workingColorSpace){if(t=Wa(t,1),e=Ae(e,0,1),i=Ae(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ha(o,r,t+1/3),this.g=ha(o,r,t),this.b=ha(o,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=xe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xe){const i=Tu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}copyLinearToSRGB(t){return this.r=Qo(t.r),this.g=Qo(t.g),this.b=Qo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xe){return ee.fromWorkingColorSpace(Ie.copy(this),t),Math.round(Ae(Ie.r*255,0,255))*65536+Math.round(Ae(Ie.g*255,0,255))*256+Math.round(Ae(Ie.b*255,0,255))}getHexString(t=xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Ie.copy(this),e);const i=Ie.r,s=Ie.g,r=Ie.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=xe){ee.fromWorkingColorSpace(Ie.copy(this),t);const e=Ie.r,i=Ie.g,s=Ie.b;return t!==xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(jr);const i=ur(si.h,jr.h,e),s=ur(si.s,jr.s,e),r=ur(si.l,jr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ie=new Ot;Ot.NAMES=Tu;let Xf=0;class ts extends ks{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=Us,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wa,this.blendDst=Aa,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=vo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(i.blending=this.blending),this.side!==Mi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wa&&(i.blendSrc=this.blendSrc),this.blendDst!==Aa&&(i.blendDst=this.blendDst),this.blendEquation!==Fi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==vo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Fn extends ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ge=new F,Zr=new ft;class tn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Zc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Zr.fromBufferAttribute(this,e),Zr.applyMatrix3(t),this.setXY(e,Zr.x,Zr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ys(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=He(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ys(e,this.array)),e}setX(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ys(e,this.array)),e}setY(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ys(e,this.array)),e}setZ(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ys(e,this.array)),e}setW(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),i=He(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),i=He(i,this.array),s=He(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),i=He(i,this.array),s=He(s,this.array),r=He(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zc&&(t.usage=this.usage),t}}class wu extends tn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Au extends tn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Wt extends tn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let qf=0;const fn=new re,fa=new Me,hs=new F,sn=new Qi,Js=new Qi,Te=new F;class me extends ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mu(t)?Au:wu)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,i){return fn.makeTranslation(t,e,i),this.applyMatrix4(fn),this}scale(t,e,i){return fn.makeScale(t,e,i),this.applyMatrix4(fn),this}lookAt(t){return fa.lookAt(t),fa.updateMatrix(),this.applyMatrix4(fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(t){const e=[];for(let i=0,s=t.length;i<s;i++){const r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Wt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new F,1/0);return}if(t){const i=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Js.setFromBufferAttribute(a),this.morphTargetsRelative?(Te.addVectors(sn.min,Js.min),sn.expandByPoint(Te),Te.addVectors(sn.max,Js.max),sn.expandByPoint(Te)):(sn.expandByPoint(Js.min),sn.expandByPoint(Js.max))}sn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Te.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Te));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Te.fromBufferAttribute(a,l),c&&(hs.fromBufferAttribute(t,l),Te.add(hs)),s=Math.max(s,i.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*a),4));const c=this.getAttribute("tangent").array,l=[],u=[];for(let y=0;y<a;y++)l[y]=new F,u[y]=new F;const h=new F,d=new F,f=new F,g=new ft,_=new ft,m=new ft,p=new F,v=new F;function x(y,C,U){h.fromArray(s,y*3),d.fromArray(s,C*3),f.fromArray(s,U*3),g.fromArray(o,y*2),_.fromArray(o,C*2),m.fromArray(o,U*2),d.sub(h),f.sub(h),_.sub(g),m.sub(g);const B=1/(_.x*m.y-m.x*_.y);isFinite(B)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-_.y).multiplyScalar(B),v.copy(f).multiplyScalar(_.x).addScaledVector(d,-m.x).multiplyScalar(B),l[y].add(p),l[C].add(p),l[U].add(p),u[y].add(v),u[C].add(v),u[U].add(v))}let E=this.groups;E.length===0&&(E=[{start:0,count:i.length}]);for(let y=0,C=E.length;y<C;++y){const U=E[y],B=U.start,L=U.count;for(let I=B,O=B+L;I<O;I+=3)x(i[I+0],i[I+1],i[I+2])}const w=new F,b=new F,S=new F,R=new F;function M(y){S.fromArray(r,y*3),R.copy(S);const C=l[y];w.copy(C),w.sub(S.multiplyScalar(S.dot(C))).normalize(),b.crossVectors(R,C);const B=b.dot(u[y])<0?-1:1;c[y*4]=w.x,c[y*4+1]=w.y,c[y*4+2]=w.z,c[y*4+3]=B}for(let y=0,C=E.length;y<C;++y){const U=E[y],B=U.start,L=U.count;for(let I=B,O=B+L;I<O;I+=3)M(i[I+0]),M(i[I+1]),M(i[I+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,u=new F,h=new F;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new tn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new me,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=t(d,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ll=new re,Ri=new Of,$r=new Vs,ul=new F,fs=new F,ds=new F,ps=new F,da=new F,Jr=new F,Kr=new ft,Qr=new ft,to=new ft,hl=new F,fl=new F,dl=new F,eo=new F,no=new F;class ye extends Me{constructor(t=new me,e=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Jr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(da.fromBufferAttribute(h,t),o?Jr.addScaledVector(da,u):Jr.addScaledVector(da.sub(e),u))}e.add(Jr)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$r.copy(i.boundingSphere),$r.applyMatrix4(r),Ri.copy(t.ray).recast(t.near),!($r.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere($r,ul)===null||Ri.origin.distanceToSquared(ul)>(t.far-t.near)**2))&&(ll.copy(r).invert(),Ri.copy(t.ray).applyMatrix4(ll),!(i.boundingBox!==null&&Ri.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ri)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let E=v,w=x;E<w;E+=3){const b=a.getX(E),S=a.getX(E+1),R=a.getX(E+2);s=io(this,p,t,i,l,u,h,b,S,R),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const v=a.getX(m),x=a.getX(m+1),E=a.getX(m+2);s=io(this,o,t,i,l,u,h,v,x,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let E=v,w=x;E<w;E+=3){const b=E,S=E+1,R=E+2;s=io(this,p,t,i,l,u,h,b,S,R),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const v=m,x=m+1,E=m+2;s=io(this,o,t,i,l,u,h,v,x,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Yf(n,t,e,i,s,r,o,a){let c;if(t.side===qe?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Mi,a),c===null)return null;no.copy(a),no.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(no);return l<e.near||l>e.far?null:{distance:l,point:no.clone(),object:n}}function io(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,fs),n.getVertexPosition(c,ds),n.getVertexPosition(l,ps);const u=Yf(n,t,e,i,fs,ds,ps,eo);if(u){s&&(Kr.fromBufferAttribute(s,a),Qr.fromBufferAttribute(s,c),to.fromBufferAttribute(s,l),u.uv=Tn.getInterpolation(eo,fs,ds,ps,Kr,Qr,to,new ft)),r&&(Kr.fromBufferAttribute(r,a),Qr.fromBufferAttribute(r,c),to.fromBufferAttribute(r,l),u.uv1=Tn.getInterpolation(eo,fs,ds,ps,Kr,Qr,to,new ft),u.uv2=u.uv1),o&&(hl.fromBufferAttribute(o,a),fl.fromBufferAttribute(o,c),dl.fromBufferAttribute(o,l),u.normal=Tn.getInterpolation(eo,fs,ds,ps,hl,fl,dl,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new F,materialIndex:0};Tn.getNormal(fs,ds,ps,h.normal),u.face=h}return u}class Ei extends me{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(h,2));function g(_,m,p,v,x,E,w,b,S,R,M){const y=E/S,C=w/R,U=E/2,B=w/2,L=b/2,I=S+1,O=R+1;let V=0,k=0;const H=new F;for(let Y=0;Y<O;Y++){const q=Y*C-B;for(let ut=0;ut<I;ut++){const W=ut*y-U;H[_]=W*v,H[m]=q*x,H[p]=L,l.push(H.x,H.y,H.z),H[_]=0,H[m]=0,H[p]=b>0?1:-1,u.push(H.x,H.y,H.z),h.push(ut/S),h.push(1-Y/R),V+=1}}for(let Y=0;Y<R;Y++)for(let q=0;q<S;q++){const ut=d+q+I*Y,W=d+q+I*(Y+1),X=d+(q+1)+I*(Y+1),ot=d+(q+1)+I*Y;c.push(ut,W,ot),c.push(W,X,ot),k+=6}a.addGroup(f,k,M),f+=k,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ei(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function zs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ke(n){const t={};for(let e=0;e<n.length;e++){const i=zs(n[e]);for(const s in i)t[s]=i[s]}return t}function jf(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ru(n){return n.getRenderTarget()===null?n.outputColorSpace:ee.workingColorSpace}const Zf={clone:zs,merge:ke};var $f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qn extends ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$f,this.fragmentShader=Jf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=jf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Cu extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=jn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class vn extends Cu{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(lr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(lr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ms=-90,gs=1;class Kf extends Me{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new vn(ms,gs,t,e);s.layers=this.layers,this.add(s);const r=new vn(ms,gs,t,e);r.layers=this.layers,this.add(r);const o=new vn(ms,gs,t,e);o.layers=this.layers,this.add(o);const a=new vn(ms,gs,t,e);a.layers=this.layers,this.add(a);const c=new vn(ms,gs,t,e);c.layers=this.layers,this.add(c);const l=new vn(ms,gs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===So)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Pu extends Ye{constructor(t,e,i,s,r,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:Fs,super(t,e,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Qf extends Xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(hr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Hi?xe:Mn),this.texture=new Pu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:_n}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ei(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qe,blending:pi});r.uniforms.tEquirect.value=e;const o=new ye(s,r),a=e.minFilter;return e.minFilter===xr&&(e.minFilter=_n),new Kf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}const pa=new F,td=new F,ed=new Yt;class Ii{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=pa.subVectors(i,e).cross(td.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(pa),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||ed.getNormalMatrix(t),s=this.coplanarPoint(pa).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ci=new Vs,so=new F;class Xa{constructor(t=new Ii,e=new Ii,i=new Ii,s=new Ii,r=new Ii,o=new Ii){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=jn){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],v=s[13],x=s[14],E=s[15];if(i[0].setComponents(c-r,d-l,m-f,E-p).normalize(),i[1].setComponents(c+r,d+l,m+f,E+p).normalize(),i[2].setComponents(c+o,d+u,m+g,E+v).normalize(),i[3].setComponents(c-o,d-u,m-g,E-v).normalize(),i[4].setComponents(c-a,d-h,m-_,E-x).normalize(),e===jn)i[5].setComponents(c+a,d+h,m+_,E+x).normalize();else if(e===So)i[5].setComponents(a,h,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(t){return Ci.center.set(0,0,0),Ci.radius=.7071067811865476,Ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(so.x=s.normal.x>0?t.max.x:t.min.x,so.y=s.normal.y>0?t.max.y:t.min.y,so.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(so)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Lu(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function nd(n,t){const e=t.isWebGL2,i=new WeakMap;function s(l,u){const h=l.array,d=l.usage,f=h.byteLength,g=n.createBuffer();n.bindBuffer(u,g),n.bufferData(u,h,d),l.onUploadCallback();let _;if(h instanceof Float32Array)_=n.FLOAT;else if(h instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)_=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=n.SHORT;else if(h instanceof Uint32Array)_=n.UNSIGNED_INT;else if(h instanceof Int32Array)_=n.INT;else if(h instanceof Int8Array)_=n.BYTE;else if(h instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function r(l,u,h){const d=u.array,f=u._updateRange,g=u.updateRanges;if(n.bindBuffer(h,l),f.count===-1&&g.length===0&&n.bufferSubData(h,0,d),g.length!==0){for(let _=0,m=g.length;_<m;_++){const p=g[_];e?n.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):n.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}u.clearUpdateRanges()}f.count!==-1&&(e?n.bufferSubData(h,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):n.bufferSubData(h,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),u.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const u=i.get(l);u&&(n.deleteBuffer(u.buffer),i.delete(l))}function c(l,u){if(l.isGLBufferAttribute){const d=i.get(l);(!d||d.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);const h=i.get(l);if(h===void 0)i.set(l,s(l,u));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,l,u),h.version=l.version}}return{get:o,remove:a,update:c}}class Gs extends me{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=t/a,d=e/c,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){const v=p*d-o;for(let x=0;x<l;x++){const E=x*h-r;g.push(E,-v,0),_.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){const x=v+l*p,E=v+l*(p+1),w=v+1+l*(p+1),b=v+1+l*p;f.push(x,E,b),f.push(E,w,b)}this.setIndex(f),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gs(t.width,t.height,t.widthSegments,t.heightSegments)}}var id=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sd=`#ifdef USE_ALPHAHASH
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
#endif`,rd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,od=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ad=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,cd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ld=`#ifdef USE_AOMAP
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
#endif`,ud=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hd=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,fd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,dd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,md=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gd=`#ifdef USE_IRIDESCENCE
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
#endif`,_d=`#ifdef USE_BUMPMAP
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
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Td=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,wd=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Ad=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rd=`vec3 transformedNormal = objectNormal;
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
#endif`,Cd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ld=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ud=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Id=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Nd=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Fd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Od=`#ifdef USE_ENVMAP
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
#endif`,Bd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zd=`#ifdef USE_ENVMAP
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
#endif`,Gd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wd=`#ifdef USE_GRADIENTMAP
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
}`,Xd=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,qd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zd=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,$d=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Jd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e1=`PhysicalMaterial material;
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
#endif`,n1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,i1=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,s1=`#if defined( RE_IndirectDiffuse )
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
#endif`,r1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,l1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,u1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d1=`#if defined( USE_POINTS_UV )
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
#endif`,p1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g1=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,v1=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,x1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,M1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,y1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,T1=`#ifdef USE_NORMALMAP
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
#endif`,w1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,U1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,z1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,G1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,k1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V1=`#ifdef USE_SKINNING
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
#endif`,W1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X1=`#ifdef USE_SKINNING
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
#endif`,q1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z1=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,$1=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,J1=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,K1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const np=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ip=`uniform sampler2D t2D;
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
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ap=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cp=`#include <common>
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
}`,lp=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,up=`#define DISTANCE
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
}`,hp=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pp=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mp=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gp=`#include <common>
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
}`,_p=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,vp=`#define LAMBERT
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
}`,xp=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Mp=`#define MATCAP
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
}`,yp=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Sp=`#define NORMAL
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
}`,Ep=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bp=`#define PHONG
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
}`,Tp=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,wp=`#define STANDARD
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
}`,Ap=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Rp=`#define TOON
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
}`,Cp=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Pp=`uniform float size;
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
}`,Lp=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Up=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Dp=`uniform vec3 color;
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
}`,Ip=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Np=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Vt={alphahash_fragment:id,alphahash_pars_fragment:sd,alphamap_fragment:rd,alphamap_pars_fragment:od,alphatest_fragment:ad,alphatest_pars_fragment:cd,aomap_fragment:ld,aomap_pars_fragment:ud,batching_pars_vertex:hd,batching_vertex:fd,begin_vertex:dd,beginnormal_vertex:pd,bsdfs:md,iridescence_fragment:gd,bumpmap_pars_fragment:_d,clipping_planes_fragment:vd,clipping_planes_pars_fragment:xd,clipping_planes_pars_vertex:Md,clipping_planes_vertex:yd,color_fragment:Sd,color_pars_fragment:Ed,color_pars_vertex:bd,color_vertex:Td,common:wd,cube_uv_reflection_fragment:Ad,defaultnormal_vertex:Rd,displacementmap_pars_vertex:Cd,displacementmap_vertex:Pd,emissivemap_fragment:Ld,emissivemap_pars_fragment:Ud,colorspace_fragment:Dd,colorspace_pars_fragment:Id,envmap_fragment:Nd,envmap_common_pars_fragment:Fd,envmap_pars_fragment:Od,envmap_pars_vertex:Bd,envmap_physical_pars_fragment:$d,envmap_vertex:zd,fog_vertex:Gd,fog_pars_vertex:Hd,fog_fragment:kd,fog_pars_fragment:Vd,gradientmap_pars_fragment:Wd,lightmap_fragment:Xd,lightmap_pars_fragment:qd,lights_lambert_fragment:Yd,lights_lambert_pars_fragment:jd,lights_pars_begin:Zd,lights_toon_fragment:Jd,lights_toon_pars_fragment:Kd,lights_phong_fragment:Qd,lights_phong_pars_fragment:t1,lights_physical_fragment:e1,lights_physical_pars_fragment:n1,lights_fragment_begin:i1,lights_fragment_maps:s1,lights_fragment_end:r1,logdepthbuf_fragment:o1,logdepthbuf_pars_fragment:a1,logdepthbuf_pars_vertex:c1,logdepthbuf_vertex:l1,map_fragment:u1,map_pars_fragment:h1,map_particle_fragment:f1,map_particle_pars_fragment:d1,metalnessmap_fragment:p1,metalnessmap_pars_fragment:m1,morphcolor_vertex:g1,morphnormal_vertex:_1,morphtarget_pars_vertex:v1,morphtarget_vertex:x1,normal_fragment_begin:M1,normal_fragment_maps:y1,normal_pars_fragment:S1,normal_pars_vertex:E1,normal_vertex:b1,normalmap_pars_fragment:T1,clearcoat_normal_fragment_begin:w1,clearcoat_normal_fragment_maps:A1,clearcoat_pars_fragment:R1,iridescence_pars_fragment:C1,opaque_fragment:P1,packing:L1,premultiplied_alpha_fragment:U1,project_vertex:D1,dithering_fragment:I1,dithering_pars_fragment:N1,roughnessmap_fragment:F1,roughnessmap_pars_fragment:O1,shadowmap_pars_fragment:B1,shadowmap_pars_vertex:z1,shadowmap_vertex:G1,shadowmask_pars_fragment:H1,skinbase_vertex:k1,skinning_pars_vertex:V1,skinning_vertex:W1,skinnormal_vertex:X1,specularmap_fragment:q1,specularmap_pars_fragment:Y1,tonemapping_fragment:j1,tonemapping_pars_fragment:Z1,transmission_fragment:$1,transmission_pars_fragment:J1,uv_pars_fragment:K1,uv_pars_vertex:Q1,uv_vertex:tp,worldpos_vertex:ep,background_vert:np,background_frag:ip,backgroundCube_vert:sp,backgroundCube_frag:rp,cube_vert:op,cube_frag:ap,depth_vert:cp,depth_frag:lp,distanceRGBA_vert:up,distanceRGBA_frag:hp,equirect_vert:fp,equirect_frag:dp,linedashed_vert:pp,linedashed_frag:mp,meshbasic_vert:gp,meshbasic_frag:_p,meshlambert_vert:vp,meshlambert_frag:xp,meshmatcap_vert:Mp,meshmatcap_frag:yp,meshnormal_vert:Sp,meshnormal_frag:Ep,meshphong_vert:bp,meshphong_frag:Tp,meshphysical_vert:wp,meshphysical_frag:Ap,meshtoon_vert:Rp,meshtoon_frag:Cp,points_vert:Pp,points_frag:Lp,shadow_vert:Up,shadow_frag:Dp,sprite_vert:Ip,sprite_frag:Np},vt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Dn={basic:{uniforms:ke([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:ke([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:ke([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:ke([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:ke([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:ke([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:ke([vt.points,vt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:ke([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:ke([vt.common,vt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:ke([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:ke([vt.sprite,vt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:ke([vt.common,vt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:ke([vt.lights,vt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Dn.physical={uniforms:ke([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const ro={r:0,b:0,g:0};function Fp(n,t,e,i,s,r,o){const a=new Ot(0);let c=r===!0?0:1,l,u,h=null,d=0,f=null;function g(m,p){let v=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?e:t).get(x)),x===null?_(a,c):x&&x.isColor&&(_(x,1),v=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Co)?(u===void 0&&(u=new ye(new Ei(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:zs(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,b,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,u.material.toneMapped=ee.getTransfer(x.colorSpace)!==se,(h!==x||d!==x.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,h=x,d=x.version,f=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ye(new Gs(2,2),new Qn({name:"BackgroundMaterial",uniforms:zs(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=ee.getTransfer(x.colorSpace)!==se,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,f=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function _(m,p){m.getRGB(ro,Ru(n)),i.buffers.color.setClear(ro.r,ro.g,ro.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),c=p,_(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,_(a,c)},render:g}}function Op(n,t,e,i){const s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},c=m(null);let l=c,u=!1;function h(L,I,O,V,k){let H=!1;if(o){const Y=_(V,O,I);l!==Y&&(l=Y,f(l.object)),H=p(L,V,O,k),H&&v(L,V,O,k)}else{const Y=I.wireframe===!0;(l.geometry!==V.id||l.program!==O.id||l.wireframe!==Y)&&(l.geometry=V.id,l.program=O.id,l.wireframe=Y,H=!0)}k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(H||u)&&(u=!1,R(L,I,O,V),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function f(L){return i.isWebGL2?n.bindVertexArray(L):r.bindVertexArrayOES(L)}function g(L){return i.isWebGL2?n.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function _(L,I,O){const V=O.wireframe===!0;let k=a[L.id];k===void 0&&(k={},a[L.id]=k);let H=k[I.id];H===void 0&&(H={},k[I.id]=H);let Y=H[V];return Y===void 0&&(Y=m(d()),H[V]=Y),Y}function m(L){const I=[],O=[],V=[];for(let k=0;k<s;k++)I[k]=0,O[k]=0,V[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:V,object:L,attributes:{},index:null}}function p(L,I,O,V){const k=l.attributes,H=I.attributes;let Y=0;const q=O.getAttributes();for(const ut in q)if(q[ut].location>=0){const X=k[ut];let ot=H[ut];if(ot===void 0&&(ut==="instanceMatrix"&&L.instanceMatrix&&(ot=L.instanceMatrix),ut==="instanceColor"&&L.instanceColor&&(ot=L.instanceColor)),X===void 0||X.attribute!==ot||ot&&X.data!==ot.data)return!0;Y++}return l.attributesNum!==Y||l.index!==V}function v(L,I,O,V){const k={},H=I.attributes;let Y=0;const q=O.getAttributes();for(const ut in q)if(q[ut].location>=0){let X=H[ut];X===void 0&&(ut==="instanceMatrix"&&L.instanceMatrix&&(X=L.instanceMatrix),ut==="instanceColor"&&L.instanceColor&&(X=L.instanceColor));const ot={};ot.attribute=X,X&&X.data&&(ot.data=X.data),k[ut]=ot,Y++}l.attributes=k,l.attributesNum=Y,l.index=V}function x(){const L=l.newAttributes;for(let I=0,O=L.length;I<O;I++)L[I]=0}function E(L){w(L,0)}function w(L,I){const O=l.newAttributes,V=l.enabledAttributes,k=l.attributeDivisors;O[L]=1,V[L]===0&&(n.enableVertexAttribArray(L),V[L]=1),k[L]!==I&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,I),k[L]=I)}function b(){const L=l.newAttributes,I=l.enabledAttributes;for(let O=0,V=I.length;O<V;O++)I[O]!==L[O]&&(n.disableVertexAttribArray(O),I[O]=0)}function S(L,I,O,V,k,H,Y){Y===!0?n.vertexAttribIPointer(L,I,O,k,H):n.vertexAttribPointer(L,I,O,V,k,H)}function R(L,I,O,V){if(i.isWebGL2===!1&&(L.isInstancedMesh||V.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();const k=V.attributes,H=O.getAttributes(),Y=I.defaultAttributeValues;for(const q in H){const ut=H[q];if(ut.location>=0){let W=k[q];if(W===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(W=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(W=L.instanceColor)),W!==void 0){const X=W.normalized,ot=W.itemSize,nt=e.get(W);if(nt===void 0)continue;const lt=nt.buffer,yt=nt.type,St=nt.bytesPerElement,Mt=i.isWebGL2===!0&&(yt===n.INT||yt===n.UNSIGNED_INT||W.gpuType===uu);if(W.isInterleavedBufferAttribute){const Pt=W.data,D=Pt.stride,et=W.offset;if(Pt.isInstancedInterleavedBuffer){for(let j=0;j<ut.locationSize;j++)w(ut.location+j,Pt.meshPerAttribute);L.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Pt.meshPerAttribute*Pt.count)}else for(let j=0;j<ut.locationSize;j++)E(ut.location+j);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let j=0;j<ut.locationSize;j++)S(ut.location+j,ot/ut.locationSize,yt,X,D*St,(et+ot/ut.locationSize*j)*St,Mt)}else{if(W.isInstancedBufferAttribute){for(let Pt=0;Pt<ut.locationSize;Pt++)w(ut.location+Pt,W.meshPerAttribute);L.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Pt=0;Pt<ut.locationSize;Pt++)E(ut.location+Pt);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let Pt=0;Pt<ut.locationSize;Pt++)S(ut.location+Pt,ot/ut.locationSize,yt,X,ot*St,ot/ut.locationSize*Pt*St,Mt)}}else if(Y!==void 0){const X=Y[q];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv(ut.location,X);break;case 3:n.vertexAttrib3fv(ut.location,X);break;case 4:n.vertexAttrib4fv(ut.location,X);break;default:n.vertexAttrib1fv(ut.location,X)}}}}b()}function M(){U();for(const L in a){const I=a[L];for(const O in I){const V=I[O];for(const k in V)g(V[k].object),delete V[k];delete I[O]}delete a[L]}}function y(L){if(a[L.id]===void 0)return;const I=a[L.id];for(const O in I){const V=I[O];for(const k in V)g(V[k].object),delete V[k];delete I[O]}delete a[L.id]}function C(L){for(const I in a){const O=a[I];if(O[L.id]===void 0)continue;const V=O[L.id];for(const k in V)g(V[k].object),delete V[k];delete O[L.id]}}function U(){B(),u=!0,l!==c&&(l=c,f(l.object))}function B(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:h,reset:U,resetDefaultState:B,dispose:M,releaseStatesOfGeometry:y,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:E,disableUnusedAttributes:b}}function Bp(n,t,e,i){const s=i.isWebGL2;let r;function o(u){r=u}function a(u,h){n.drawArrays(r,u,h),e.update(h,r,1)}function c(u,h,d){if(d===0)return;let f,g;if(s)f=n,g="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,u,h,d),e.update(h,r,d)}function l(u,h,d){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(u[g],h[g]);else{f.multiDrawArraysWEBGL(r,u,0,h,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function zp(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const S=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext";let a=e.precision!==void 0?e.precision:"highp";const c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);const l=o||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,E=o||t.has("OES_texture_float"),w=x&&E,b=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:v,vertexTextures:x,floatFragmentTextures:E,floatVertexTextures:w,maxSamples:b}}function Gp(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new Ii,a=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{const v=r?0:i,x=v*4;let E=p.clippingState||null;c.value=E,E=u(g,d,x,f);for(let w=0;w!==x;++w)E[w]=e[w];p.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,d,f,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,E=f;x!==_;++x,E+=4)o.copy(h[x]).applyMatrix4(v,a),o.normal.toArray(m,E),m[E+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Hp(n){let t=new WeakMap;function e(o,a){return a===Ra?o.mapping=Fs:a===Ca&&(o.mapping=Os),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ra||a===Ca)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Qf(c.height/2);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class Uu extends Cu{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Es=4,pl=[.125,.215,.35,.446,.526,.582],Oi=20,ma=new Uu,ml=new Ot;let ga=null,_a=0,va=0;const Ni=(1+Math.sqrt(5))/2,_s=1/Ni,gl=[new F(1,1,1),new F(-1,1,1),new F(1,1,-1),new F(-1,1,-1),new F(0,Ni,_s),new F(0,Ni,-_s),new F(_s,0,Ni),new F(-_s,0,Ni),new F(Ni,_s,0),new F(-Ni,_s,0)];class _l{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){ga=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),va=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ml(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ga,_a,va),t.scissorTest=!1,oo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fs||t.mapping===Os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ga=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),va=this._renderer.getActiveMipmapLevel();const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:Mr,format:An,colorSpace:Jn,depthBuffer:!1},s=vl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vl(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kp(r)),this._blurMaterial=Vp(r,t,e)}return s}_compileMaterial(t){const e=new ye(this._lodPlanes[0],t);this._renderer.compile(e,ma)}_sceneToCubeUV(t,e,i,s){const a=new vn(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(ml),u.toneMapping=mi,u.autoClear=!1;const f=new Fn({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),g=new ye(new Ei,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(ml),_=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):v===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const x=this._cubeSize;oo(s,v*x,p>2?x:0,x,x),u.setRenderTarget(s),_&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Fs||t.mapping===Os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ml()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ye(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;oo(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,ma)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=gl[(s-1)%gl.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new ye(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Oi-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):Oi;m>Oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Oi}`);const p=[];let v=0;for(let S=0;S<Oi;++S){const R=S/_,M=Math.exp(-R*R/2);p.push(M),S===0?v+=M:S<m&&(v+=2*M)}for(let S=0;S<p.length;S++)p[S]=p[S]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-i;const E=this._sizeLods[s],w=3*E*(s>x-Es?s-x+Es:0),b=4*(this._cubeSize-E);oo(e,w,b,3*E,2*E),c.setRenderTarget(e),c.render(h,ma)}}function kp(n){const t=[],e=[],i=[];let s=n;const r=n-Es+1+pl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Es?c=pl[o-n+Es-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,_=3,m=2,p=1,v=new Float32Array(_*g*f),x=new Float32Array(m*g*f),E=new Float32Array(p*g*f);for(let b=0;b<f;b++){const S=b%3*2/3-1,R=b>2?0:-1,M=[S,R,0,S+2/3,R,0,S+2/3,R+1,0,S,R,0,S+2/3,R+1,0,S,R+1,0];v.set(M,_*g*b),x.set(d,m*g*b);const y=[b,b,b,b,b,b];E.set(y,p*g*b)}const w=new me;w.setAttribute("position",new tn(v,_)),w.setAttribute("uv",new tn(x,m)),w.setAttribute("faceIndex",new tn(E,p)),t.push(w),s>Es&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function vl(n,t,e){const i=new Xi(n,t,e);return i.texture.mapping=Co,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function oo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Vp(n,t,e){const i=new Float32Array(Oi),s=new F(0,1,0);return new Qn({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qa(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function xl(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qa(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Ml(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function qa(){return`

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
	`}function Wp(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ra||c===Ca,u=c===Fs||c===Os;if(l||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let h=t.get(a);return e===null&&(e=new _l(n)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),t.set(a,h),h.texture}else{if(t.has(a))return t.get(a).texture;{const h=a.image;if(l&&h&&h.height>0||u&&h&&s(h)){e===null&&(e=new _l(n));const d=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Xp(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){const s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function qp(n,t,e,i){const s={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(h){const d=h.attributes;for(const g in d)t.update(d[g],n.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],n.ARRAY_BUFFER)}}function l(h){const d=[],f=h.index,g=h.attributes.position;let _=0;if(f!==null){const v=f.array;_=f.version;for(let x=0,E=v.length;x<E;x+=3){const w=v[x+0],b=v[x+1],S=v[x+2];d.push(w,b,b,S,S,w)}}else if(g!==void 0){const v=g.array;_=g.version;for(let x=0,E=v.length/3-1;x<E;x+=3){const w=x+0,b=x+1,S=x+2;d.push(w,b,b,S,S,w)}}else return;const m=new(Mu(d)?Au:wu)(d,1);m.version=_;const p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Yp(n,t,e,i){const s=i.isWebGL2;let r;function o(f){r=f}let a,c;function l(f){a=f.type,c=f.bytesPerElement}function u(f,g){n.drawElements(r,g,a,f*c),e.update(g,r,1)}function h(f,g,_){if(_===0)return;let m,p;if(s)m=n,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,f*c,_),e.update(g,r,_)}function d(f,g,_){if(_===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<_;p++)this.render(f[p]/c,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,f,0,_);let p=0;for(let v=0;v<_;v++)p+=g[v];e.update(p,r,1)}}this.setMode=o,this.setIndex=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=d}function jp(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Zp(n,t){return n[0]-t[0]}function $p(n,t){return Math.abs(t[1])-Math.abs(n[1])}function Jp(n,t,e){const i={},s=new Float32Array(8),r=new WeakMap,o=new Re,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,u,h){const d=l.morphTargetInfluences;if(t.isWebGL2===!0){const f=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=f!==void 0?f.length:0;let _=r.get(u);if(_===void 0||_.count!==g){let L=function(){U.dispose(),r.delete(u),u.removeEventListener("dispose",L)};_!==void 0&&_.texture.dispose();const v=u.morphAttributes.position!==void 0,x=u.morphAttributes.normal!==void 0,E=u.morphAttributes.color!==void 0,w=u.morphAttributes.position||[],b=u.morphAttributes.normal||[],S=u.morphAttributes.color||[];let R=0;v===!0&&(R=1),x===!0&&(R=2),E===!0&&(R=3);let M=u.attributes.position.count*R,y=1;M>t.maxTextureSize&&(y=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const C=new Float32Array(M*y*4*g),U=new Eu(C,M,y,g);U.type=li,U.needsUpdate=!0;const B=R*4;for(let I=0;I<g;I++){const O=w[I],V=b[I],k=S[I],H=M*y*4*I;for(let Y=0;Y<O.count;Y++){const q=Y*B;v===!0&&(o.fromBufferAttribute(O,Y),C[H+q+0]=o.x,C[H+q+1]=o.y,C[H+q+2]=o.z,C[H+q+3]=0),x===!0&&(o.fromBufferAttribute(V,Y),C[H+q+4]=o.x,C[H+q+5]=o.y,C[H+q+6]=o.z,C[H+q+7]=0),E===!0&&(o.fromBufferAttribute(k,Y),C[H+q+8]=o.x,C[H+q+9]=o.y,C[H+q+10]=o.z,C[H+q+11]=k.itemSize===4?o.w:1)}}_={count:g,texture:U,size:new ft(M,y)},r.set(u,_),u.addEventListener("dispose",L)}let m=0;for(let v=0;v<d.length;v++)m+=d[v];const p=u.morphTargetsRelative?1:1-m;h.getUniforms().setValue(n,"morphTargetBaseInfluence",p),h.getUniforms().setValue(n,"morphTargetInfluences",d),h.getUniforms().setValue(n,"morphTargetsTexture",_.texture,e),h.getUniforms().setValue(n,"morphTargetsTextureSize",_.size)}else{const f=d===void 0?0:d.length;let g=i[u.id];if(g===void 0||g.length!==f){g=[];for(let x=0;x<f;x++)g[x]=[x,0];i[u.id]=g}for(let x=0;x<f;x++){const E=g[x];E[0]=x,E[1]=d[x]}g.sort($p);for(let x=0;x<8;x++)x<f&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(Zp);const _=u.morphAttributes.position,m=u.morphAttributes.normal;let p=0;for(let x=0;x<8;x++){const E=a[x],w=E[0],b=E[1];w!==Number.MAX_SAFE_INTEGER&&b?(_&&u.getAttribute("morphTarget"+x)!==_[w]&&u.setAttribute("morphTarget"+x,_[w]),m&&u.getAttribute("morphNormal"+x)!==m[w]&&u.setAttribute("morphNormal"+x,m[w]),s[x]=b,p+=b):(_&&u.hasAttribute("morphTarget"+x)===!0&&u.deleteAttribute("morphTarget"+x),m&&u.hasAttribute("morphNormal"+x)===!0&&u.deleteAttribute("morphNormal"+x),s[x]=0)}const v=u.morphTargetsRelative?1:1-p;h.getUniforms().setValue(n,"morphTargetBaseInfluence",v),h.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function Kp(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class Du extends Ye{constructor(t,e,i,s,r,o,a,c,l,u){if(u=u!==void 0?u:Gi,u!==Gi&&u!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Gi&&(i=ci),i===void 0&&u===Bs&&(i=zi),super(null,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ve,this.minFilter=c!==void 0?c:Ve,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Iu=new Ye,Nu=new Du(1,1);Nu.compareFunction=vu;const Fu=new Eu,Ou=new Nf,Bu=new Pu,yl=[],Sl=[],El=new Float32Array(16),bl=new Float32Array(9),Tl=new Float32Array(4);function Ws(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=yl[s];if(r===void 0&&(r=new Float32Array(s),yl[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Se(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ee(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Uo(n,t){let e=Sl[t];e===void 0&&(e=new Int32Array(t),Sl[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Qp(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function t0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;n.uniform2fv(this.addr,t),Ee(e,t)}}function e0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;n.uniform3fv(this.addr,t),Ee(e,t)}}function n0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;n.uniform4fv(this.addr,t),Ee(e,t)}}function i0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Se(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(Se(e,i))return;Tl.set(i),n.uniformMatrix2fv(this.addr,!1,Tl),Ee(e,i)}}function s0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Se(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(Se(e,i))return;bl.set(i),n.uniformMatrix3fv(this.addr,!1,bl),Ee(e,i)}}function r0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Se(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(Se(e,i))return;El.set(i),n.uniformMatrix4fv(this.addr,!1,El),Ee(e,i)}}function o0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function a0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;n.uniform2iv(this.addr,t),Ee(e,t)}}function c0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;n.uniform3iv(this.addr,t),Ee(e,t)}}function l0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;n.uniform4iv(this.addr,t),Ee(e,t)}}function u0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function h0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;n.uniform2uiv(this.addr,t),Ee(e,t)}}function f0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;n.uniform3uiv(this.addr,t),Ee(e,t)}}function d0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;n.uniform4uiv(this.addr,t),Ee(e,t)}}function p0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);const r=this.type===n.SAMPLER_2D_SHADOW?Nu:Iu;e.setTexture2D(t||r,s)}function m0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ou,s)}function g0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Bu,s)}function _0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Fu,s)}function v0(n){switch(n){case 5126:return Qp;case 35664:return t0;case 35665:return e0;case 35666:return n0;case 35674:return i0;case 35675:return s0;case 35676:return r0;case 5124:case 35670:return o0;case 35667:case 35671:return a0;case 35668:case 35672:return c0;case 35669:case 35673:return l0;case 5125:return u0;case 36294:return h0;case 36295:return f0;case 36296:return d0;case 35678:case 36198:case 36298:case 36306:case 35682:return p0;case 35679:case 36299:case 36307:return m0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return _0}}function x0(n,t){n.uniform1fv(this.addr,t)}function M0(n,t){const e=Ws(t,this.size,2);n.uniform2fv(this.addr,e)}function y0(n,t){const e=Ws(t,this.size,3);n.uniform3fv(this.addr,e)}function S0(n,t){const e=Ws(t,this.size,4);n.uniform4fv(this.addr,e)}function E0(n,t){const e=Ws(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function b0(n,t){const e=Ws(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function T0(n,t){const e=Ws(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function w0(n,t){n.uniform1iv(this.addr,t)}function A0(n,t){n.uniform2iv(this.addr,t)}function R0(n,t){n.uniform3iv(this.addr,t)}function C0(n,t){n.uniform4iv(this.addr,t)}function P0(n,t){n.uniform1uiv(this.addr,t)}function L0(n,t){n.uniform2uiv(this.addr,t)}function U0(n,t){n.uniform3uiv(this.addr,t)}function D0(n,t){n.uniform4uiv(this.addr,t)}function I0(n,t,e){const i=this.cache,s=t.length,r=Uo(e,s);Se(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Iu,r[o])}function N0(n,t,e){const i=this.cache,s=t.length,r=Uo(e,s);Se(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ou,r[o])}function F0(n,t,e){const i=this.cache,s=t.length,r=Uo(e,s);Se(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Bu,r[o])}function O0(n,t,e){const i=this.cache,s=t.length,r=Uo(e,s);Se(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Fu,r[o])}function B0(n){switch(n){case 5126:return x0;case 35664:return M0;case 35665:return y0;case 35666:return S0;case 35674:return E0;case 35675:return b0;case 35676:return T0;case 5124:case 35670:return w0;case 35667:case 35671:return A0;case 35668:case 35672:return R0;case 35669:case 35673:return C0;case 5125:return P0;case 36294:return L0;case 36295:return U0;case 36296:return D0;case 35678:case 36198:case 36298:case 36306:case 35682:return I0;case 35679:case 36299:case 36307:return N0;case 35680:case 36300:case 36308:case 36293:return F0;case 36289:case 36303:case 36311:case 36292:return O0}}class z0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=v0(e.type)}}class G0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=B0(e.type)}}class H0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const xa=/(\w+)(\])?(\[|\.)?/g;function wl(n,t){n.seq.push(t),n.map[t.id]=t}function k0(n,t,e){const i=n.name,s=i.length;for(xa.lastIndex=0;;){const r=xa.exec(i),o=xa.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){wl(e,l===void 0?new z0(a,n,t):new G0(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new H0(a),wl(e,h)),e=h}}}class _o{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);k0(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Al(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const V0=37297;let W0=0;function X0(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function q0(n){const t=ee.getPrimaries(ee.workingColorSpace),e=ee.getPrimaries(n);let i;switch(t===e?i="":t===yo&&e===Mo?i="LinearDisplayP3ToLinearSRGB":t===Mo&&e===yo&&(i="LinearSRGBToLinearDisplayP3"),n){case Jn:case Lo:return[i,"LinearTransferOETF"];case xe:case ka:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Rl(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+X0(n.getShaderSource(t),o)}else return s}function Y0(n,t){const e=q0(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function j0(n,t){let e;switch(t){case Wh:e="Linear";break;case Xh:e="Reinhard";break;case qh:e="OptimizedCineon";break;case Yh:e="ACESFilmic";break;case Zh:e="AgX";break;case jh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Z0(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(bs).join(`
`)}function $0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(bs).join(`
`)}function J0(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function K0(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function bs(n){return n!==""}function Cl(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Pl(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Q0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ia(n){return n.replace(Q0,em)}const tm=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function em(n,t){let e=Vt[t];if(e===void 0){const i=tm.get(t);if(i!==void 0)e=Vt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ia(e)}const nm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ll(n){return n.replace(nm,im)}function im(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ul(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function sm(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===au?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===cu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===qn&&(t="SHADOWMAP_TYPE_VSM"),t}function rm(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Fs:case Os:t="ENVMAP_TYPE_CUBE";break;case Co:t="ENVMAP_TYPE_CUBE_UV";break}return t}function om(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Os&&(t="ENVMAP_MODE_REFRACTION"),t}function am(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ro:t="ENVMAP_BLENDING_MULTIPLY";break;case kh:t="ENVMAP_BLENDING_MIX";break;case Vh:t="ENVMAP_BLENDING_ADD";break}return t}function cm(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function lm(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=sm(e),l=rm(e),u=om(e),h=am(e),d=cm(e),f=e.isWebGL2?"":Z0(e),g=$0(e),_=J0(r),m=s.createProgram();let p,v,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(bs).join(`
`),p.length>0&&(p+=`
`),v=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(bs).join(`
`),v.length>0&&(v+=`
`)):(p=[Ul(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bs).join(`
`),v=[f,Ul(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?Vt.tonemapping_pars_fragment:"",e.toneMapping!==mi?j0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,Y0("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bs).join(`
`)),o=Ia(o),o=Cl(o,e),o=Pl(o,e),a=Ia(a),a=Cl(a,e),a=Pl(a,e),o=Ll(o),a=Ll(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===$c?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const E=x+p+o,w=x+v+a,b=Al(s,s.VERTEX_SHADER,E),S=Al(s,s.FRAGMENT_SHADER,w);s.attachShader(m,b),s.attachShader(m,S),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function R(U){if(n.debug.checkShaderErrors){const B=s.getProgramInfoLog(m).trim(),L=s.getShaderInfoLog(b).trim(),I=s.getShaderInfoLog(S).trim();let O=!0,V=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,b,S);else{const k=Rl(s,b,"vertex"),H=Rl(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+B+`
`+k+`
`+H)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(L===""||I==="")&&(V=!1);V&&(U.diagnostics={runnable:O,programLog:B,vertexShader:{log:L,prefix:p},fragmentShader:{log:I,prefix:v}})}s.deleteShader(b),s.deleteShader(S),M=new _o(s,m),y=K0(s,m)}let M;this.getUniforms=function(){return M===void 0&&R(this),M};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,V0)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=W0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=S,this}let um=0;class hm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new fm(t),e.set(t,i)),i}}class fm{constructor(t){this.id=um++,this.code=t,this.usedTimes=0}}function dm(n,t,e,i,s,r,o){const a=new bu,c=new hm,l=[],u=s.isWebGL2,h=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return M===0?"uv":`uv${M}`}function m(M,y,C,U,B){const L=U.fog,I=B.geometry,O=M.isMeshStandardMaterial?U.environment:null,V=(M.isMeshStandardMaterial?e:t).get(M.envMap||O),k=V&&V.mapping===Co?V.image.height:null,H=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const Y=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,q=Y!==void 0?Y.length:0;let ut=0;I.morphAttributes.position!==void 0&&(ut=1),I.morphAttributes.normal!==void 0&&(ut=2),I.morphAttributes.color!==void 0&&(ut=3);let W,X,ot,nt;if(H){const oe=Dn[H];W=oe.vertexShader,X=oe.fragmentShader}else W=M.vertexShader,X=M.fragmentShader,c.update(M),ot=c.getVertexShaderID(M),nt=c.getFragmentShaderID(M);const lt=n.getRenderTarget(),yt=B.isInstancedMesh===!0,St=B.isBatchedMesh===!0,Mt=!!M.map,Pt=!!M.matcap,D=!!V,et=!!M.aoMap,j=!!M.lightMap,it=!!M.bumpMap,J=!!M.normalMap,Et=!!M.displacementMap,dt=!!M.emissiveMap,A=!!M.metalnessMap,T=!!M.roughnessMap,z=M.anisotropy>0,st=M.clearcoat>0,at=M.iridescence>0,tt=M.sheen>0,bt=M.transmission>0,xt=z&&!!M.anisotropyMap,wt=st&&!!M.clearcoatMap,Ut=st&&!!M.clearcoatNormalMap,Bt=st&&!!M.clearcoatRoughnessMap,ct=at&&!!M.iridescenceMap,Zt=at&&!!M.iridescenceThicknessMap,Q=tt&&!!M.sheenColorMap,rt=tt&&!!M.sheenRoughnessMap,gt=!!M.specularMap,mt=!!M.specularColorMap,At=!!M.specularIntensityMap,Ct=bt&&!!M.transmissionMap,zt=bt&&!!M.thicknessMap,Dt=!!M.gradientMap,ht=!!M.alphaMap,N=M.alphaTest>0,pt=!!M.alphaHash,_t=!!M.extensions,Rt=!!I.attributes.uv1,Lt=!!I.attributes.uv2,Qt=!!I.attributes.uv3;let jt=mi;return M.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(jt=n.toneMapping),{isWebGL2:u,shaderID:H,shaderType:M.type,shaderName:M.name,vertexShader:W,fragmentShader:X,defines:M.defines,customVertexShaderID:ot,customFragmentShaderID:nt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:St,instancing:yt,instancingColor:yt&&B.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:lt===null?n.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Jn,map:Mt,matcap:Pt,envMap:D,envMapMode:D&&V.mapping,envMapCubeUVHeight:k,aoMap:et,lightMap:j,bumpMap:it,normalMap:J,displacementMap:d&&Et,emissiveMap:dt,normalMapObjectSpace:J&&M.normalMapType===cf,normalMapTangentSpace:J&&M.normalMapType===Po,metalnessMap:A,roughnessMap:T,anisotropy:z,anisotropyMap:xt,clearcoat:st,clearcoatMap:wt,clearcoatNormalMap:Ut,clearcoatRoughnessMap:Bt,iridescence:at,iridescenceMap:ct,iridescenceThicknessMap:Zt,sheen:tt,sheenColorMap:Q,sheenRoughnessMap:rt,specularMap:gt,specularColorMap:mt,specularIntensityMap:At,transmission:bt,transmissionMap:Ct,thicknessMap:zt,gradientMap:Dt,opaque:M.transparent===!1&&M.blending===Us,alphaMap:ht,alphaTest:N,alphaHash:pt,combine:M.combine,mapUv:Mt&&_(M.map.channel),aoMapUv:et&&_(M.aoMap.channel),lightMapUv:j&&_(M.lightMap.channel),bumpMapUv:it&&_(M.bumpMap.channel),normalMapUv:J&&_(M.normalMap.channel),displacementMapUv:Et&&_(M.displacementMap.channel),emissiveMapUv:dt&&_(M.emissiveMap.channel),metalnessMapUv:A&&_(M.metalnessMap.channel),roughnessMapUv:T&&_(M.roughnessMap.channel),anisotropyMapUv:xt&&_(M.anisotropyMap.channel),clearcoatMapUv:wt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Ut&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Bt&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Zt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:rt&&_(M.sheenRoughnessMap.channel),specularMapUv:gt&&_(M.specularMap.channel),specularColorMapUv:mt&&_(M.specularColorMap.channel),specularIntensityMapUv:At&&_(M.specularIntensityMap.channel),transmissionMapUv:Ct&&_(M.transmissionMap.channel),thicknessMapUv:zt&&_(M.thicknessMap.channel),alphaMapUv:ht&&_(M.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(J||z),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,vertexUv1s:Rt,vertexUv2s:Lt,vertexUv3s:Qt,pointsUvs:B.isPoints===!0&&!!I.attributes.uv&&(Mt||ht),fog:!!L,useFog:M.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:B.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:ut,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:jt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Mt&&M.map.isVideoTexture===!0&&ee.getTransfer(M.map.colorSpace)===se,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Oe,flipSided:M.side===qe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:_t&&M.extensions.derivatives===!0,extensionFragDepth:_t&&M.extensions.fragDepth===!0,extensionDrawBuffers:_t&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:_t&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:_t&&M.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function p(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const C in M.defines)y.push(C),y.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(v(y,M),x(y,M),y.push(n.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function v(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function x(M,y){a.disableAll(),y.isWebGL2&&a.enable(0),y.supportsVertexTextures&&a.enable(1),y.instancing&&a.enable(2),y.instancingColor&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.skinning&&a.enable(4),y.morphTargets&&a.enable(5),y.morphNormals&&a.enable(6),y.morphColors&&a.enable(7),y.premultipliedAlpha&&a.enable(8),y.shadowMapEnabled&&a.enable(9),y.useLegacyLights&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function E(M){const y=g[M.type];let C;if(y){const U=Dn[y];C=Zf.clone(U.uniforms)}else C=M.uniforms;return C}function w(M,y){let C;for(let U=0,B=l.length;U<B;U++){const L=l[U];if(L.cacheKey===y){C=L,++C.usedTimes;break}}return C===void 0&&(C=new lm(n,y,M,r),l.push(C)),C}function b(M){if(--M.usedTimes===0){const y=l.indexOf(M);l[y]=l[l.length-1],l.pop(),M.destroy()}}function S(M){c.remove(M)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:E,acquireProgram:w,releaseProgram:b,releaseShaderCache:S,programs:l,dispose:R}}function pm(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function mm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Dl(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Il(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,d,f,g,_,m){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},n[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),t++,p}function a(h,d,f,g,_,m){const p=o(h,d,f,g,_,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(h,d,f,g,_,m){const p=o(h,d,f,g,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,d){e.length>1&&e.sort(h||mm),i.length>1&&i.sort(d||Dl),s.length>1&&s.sort(d||Dl)}function u(){for(let h=t,d=n.length;h<d;h++){const f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function gm(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Il,n.set(i,[o])):s>=r.length?(o=new Il,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function _m(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Ot};break;case"SpotLight":e={position:new F,direction:new F,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function vm(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let xm=0;function Mm(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ym(n,t){const e=new _m,i=vm(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new F);const r=new F,o=new re,a=new re;function c(u,h){let d=0,f=0,g=0;for(let U=0;U<9;U++)s.probe[U].set(0,0,0);let _=0,m=0,p=0,v=0,x=0,E=0,w=0,b=0,S=0,R=0,M=0;u.sort(Mm);const y=h===!0?Math.PI:1;for(let U=0,B=u.length;U<B;U++){const L=u[U],I=L.color,O=L.intensity,V=L.distance,k=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=I.r*O*y,f+=I.g*O*y,g+=I.b*O*y;else if(L.isLightProbe){for(let H=0;H<9;H++)s.probe[H].addScaledVector(L.sh.coefficients[H],O);M++}else if(L.isDirectionalLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity*y),L.castShadow){const Y=L.shadow,q=i.get(L);q.shadowBias=Y.bias,q.shadowNormalBias=Y.normalBias,q.shadowRadius=Y.radius,q.shadowMapSize=Y.mapSize,s.directionalShadow[_]=q,s.directionalShadowMap[_]=k,s.directionalShadowMatrix[_]=L.shadow.matrix,E++}s.directional[_]=H,_++}else if(L.isSpotLight){const H=e.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(I).multiplyScalar(O*y),H.distance=V,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,s.spot[p]=H;const Y=L.shadow;if(L.map&&(s.spotLightMap[S]=L.map,S++,Y.updateMatrices(L),L.castShadow&&R++),s.spotLightMatrix[p]=Y.matrix,L.castShadow){const q=i.get(L);q.shadowBias=Y.bias,q.shadowNormalBias=Y.normalBias,q.shadowRadius=Y.radius,q.shadowMapSize=Y.mapSize,s.spotShadow[p]=q,s.spotShadowMap[p]=k,b++}p++}else if(L.isRectAreaLight){const H=e.get(L);H.color.copy(I).multiplyScalar(O),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),s.rectArea[v]=H,v++}else if(L.isPointLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity*y),H.distance=L.distance,H.decay=L.decay,L.castShadow){const Y=L.shadow,q=i.get(L);q.shadowBias=Y.bias,q.shadowNormalBias=Y.normalBias,q.shadowRadius=Y.radius,q.shadowMapSize=Y.mapSize,q.shadowCameraNear=Y.camera.near,q.shadowCameraFar=Y.camera.far,s.pointShadow[m]=q,s.pointShadowMap[m]=k,s.pointShadowMatrix[m]=L.shadow.matrix,w++}s.point[m]=H,m++}else if(L.isHemisphereLight){const H=e.get(L);H.skyColor.copy(L.color).multiplyScalar(O*y),H.groundColor.copy(L.groundColor).multiplyScalar(O*y),s.hemi[x]=H,x++}}v>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=vt.LTC_FLOAT_1,s.rectAreaLTC2=vt.LTC_FLOAT_2):(s.rectAreaLTC1=vt.LTC_HALF_1,s.rectAreaLTC2=vt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=vt.LTC_FLOAT_1,s.rectAreaLTC2=vt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=vt.LTC_HALF_1,s.rectAreaLTC2=vt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=g;const C=s.hash;(C.directionalLength!==_||C.pointLength!==m||C.spotLength!==p||C.rectAreaLength!==v||C.hemiLength!==x||C.numDirectionalShadows!==E||C.numPointShadows!==w||C.numSpotShadows!==b||C.numSpotMaps!==S||C.numLightProbes!==M)&&(s.directional.length=_,s.spot.length=p,s.rectArea.length=v,s.point.length=m,s.hemi.length=x,s.directionalShadow.length=E,s.directionalShadowMap.length=E,s.pointShadow.length=w,s.pointShadowMap.length=w,s.spotShadow.length=b,s.spotShadowMap.length=b,s.directionalShadowMatrix.length=E,s.pointShadowMatrix.length=w,s.spotLightMatrix.length=b+S-R,s.spotLightMap.length=S,s.numSpotLightShadowsWithMaps=R,s.numLightProbes=M,C.directionalLength=_,C.pointLength=m,C.spotLength=p,C.rectAreaLength=v,C.hemiLength=x,C.numDirectionalShadows=E,C.numPointShadows=w,C.numSpotShadows=b,C.numSpotMaps=S,C.numLightProbes=M,s.version=xm++)}function l(u,h){let d=0,f=0,g=0,_=0,m=0;const p=h.matrixWorldInverse;for(let v=0,x=u.length;v<x;v++){const E=u[v];if(E.isDirectionalLight){const w=s.directional[d];w.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),d++}else if(E.isSpotLight){const w=s.spot[g];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),g++}else if(E.isRectAreaLight){const w=s.rectArea[_];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(p),a.identity(),o.copy(E.matrixWorld),o.premultiply(p),a.extractRotation(o),w.halfWidth.set(E.width*.5,0,0),w.halfHeight.set(0,E.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){const w=s.point[f];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(p),f++}else if(E.isHemisphereLight){const w=s.hemi[m];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:c,setupView:l,state:s}}function Nl(n,t){const e=new ym(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(h){i.push(h)}function a(h){s.push(h)}function c(h){e.setup(i,h)}function l(h){e.setupView(i,h)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Sm(n,t){let e=new WeakMap;function i(r,o=0){const a=e.get(r);let c;return a===void 0?(c=new Nl(n,t),e.set(r,[c])):o>=a.length?(c=new Nl(n,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:i,dispose:s}}class Em extends ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class bm extends ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Tm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wm=`uniform sampler2D shadow_pass;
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
}`;function Am(n,t,e){let i=new Xa;const s=new ft,r=new ft,o=new Re,a=new Em({depthPacking:af}),c=new bm,l={},u=e.maxTextureSize,h={[Mi]:qe,[qe]:Mi,[Oe]:Oe},d=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:Tm,fragmentShader:wm}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new me;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ye(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=au;let p=this.type;this.render=function(b,S,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const M=n.getRenderTarget(),y=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),U=n.state;U.setBlending(pi),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const B=p!==qn&&this.type===qn,L=p===qn&&this.type!==qn;for(let I=0,O=b.length;I<O;I++){const V=b[I],k=V.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const H=k.getFrameExtents();if(s.multiply(H),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/H.x),s.x=r.x*H.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/H.y),s.y=r.y*H.y,k.mapSize.y=r.y)),k.map===null||B===!0||L===!0){const q=this.type!==qn?{minFilter:Ve,magFilter:Ve}:{};k.map!==null&&k.map.dispose(),k.map=new Xi(s.x,s.y,q),k.map.texture.name=V.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();const Y=k.getViewportCount();for(let q=0;q<Y;q++){const ut=k.getViewport(q);o.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),U.viewport(o),k.updateMatrices(V,q),i=k.getFrustum(),E(S,R,k.camera,V,this.type)}k.isPointLightShadow!==!0&&this.type===qn&&v(k,R),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(M,y,C)};function v(b,S){const R=t.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Xi(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(S,null,R,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(S,null,R,f,_,null)}function x(b,S,R,M){let y=null;const C=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)y=C;else if(y=R.isPointLight===!0?c:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const U=y.uuid,B=S.uuid;let L=l[U];L===void 0&&(L={},l[U]=L);let I=L[B];I===void 0&&(I=y.clone(),L[B]=I,S.addEventListener("dispose",w)),y=I}if(y.visible=S.visible,y.wireframe=S.wireframe,M===qn?y.side=S.shadowSide!==null?S.shadowSide:S.side:y.side=S.shadowSide!==null?S.shadowSide:h[S.side],y.alphaMap=S.alphaMap,y.alphaTest=S.alphaTest,y.map=S.map,y.clipShadows=S.clipShadows,y.clippingPlanes=S.clippingPlanes,y.clipIntersection=S.clipIntersection,y.displacementMap=S.displacementMap,y.displacementScale=S.displacementScale,y.displacementBias=S.displacementBias,y.wireframeLinewidth=S.wireframeLinewidth,y.linewidth=S.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const U=n.properties.get(y);U.light=R}return y}function E(b,S,R,M,y){if(b.visible===!1)return;if(b.layers.test(S.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===qn)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);const B=t.update(b),L=b.material;if(Array.isArray(L)){const I=B.groups;for(let O=0,V=I.length;O<V;O++){const k=I[O],H=L[k.materialIndex];if(H&&H.visible){const Y=x(b,H,M,y);b.onBeforeShadow(n,b,S,R,B,Y,k),n.renderBufferDirect(R,null,B,Y,b,k),b.onAfterShadow(n,b,S,R,B,Y,k)}}}else if(L.visible){const I=x(b,L,M,y);b.onBeforeShadow(n,b,S,R,B,I,null),n.renderBufferDirect(R,null,B,I,b,null),b.onAfterShadow(n,b,S,R,B,I,null)}}const U=b.children;for(let B=0,L=U.length;B<L;B++)E(U[B],S,R,M,y)}function w(b){b.target.removeEventListener("dispose",w);for(const R in l){const M=l[R],y=b.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}function Rm(n,t,e){const i=e.isWebGL2;function s(){let N=!1;const pt=new Re;let _t=null;const Rt=new Re(0,0,0,0);return{setMask:function(Lt){_t!==Lt&&!N&&(n.colorMask(Lt,Lt,Lt,Lt),_t=Lt)},setLocked:function(Lt){N=Lt},setClear:function(Lt,Qt,jt,te,oe){oe===!0&&(Lt*=te,Qt*=te,jt*=te),pt.set(Lt,Qt,jt,te),Rt.equals(pt)===!1&&(n.clearColor(Lt,Qt,jt,te),Rt.copy(pt))},reset:function(){N=!1,_t=null,Rt.set(-1,0,0,0)}}}function r(){let N=!1,pt=null,_t=null,Rt=null;return{setTest:function(Lt){Lt?St(n.DEPTH_TEST):Mt(n.DEPTH_TEST)},setMask:function(Lt){pt!==Lt&&!N&&(n.depthMask(Lt),pt=Lt)},setFunc:function(Lt){if(_t!==Lt){switch(Lt){case Nh:n.depthFunc(n.NEVER);break;case Fh:n.depthFunc(n.ALWAYS);break;case Oh:n.depthFunc(n.LESS);break;case vo:n.depthFunc(n.LEQUAL);break;case Bh:n.depthFunc(n.EQUAL);break;case zh:n.depthFunc(n.GEQUAL);break;case Gh:n.depthFunc(n.GREATER);break;case Hh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_t=Lt}},setLocked:function(Lt){N=Lt},setClear:function(Lt){Rt!==Lt&&(n.clearDepth(Lt),Rt=Lt)},reset:function(){N=!1,pt=null,_t=null,Rt=null}}}function o(){let N=!1,pt=null,_t=null,Rt=null,Lt=null,Qt=null,jt=null,te=null,oe=null;return{setTest:function($t){N||($t?St(n.STENCIL_TEST):Mt(n.STENCIL_TEST))},setMask:function($t){pt!==$t&&!N&&(n.stencilMask($t),pt=$t)},setFunc:function($t,de,ae){(_t!==$t||Rt!==de||Lt!==ae)&&(n.stencilFunc($t,de,ae),_t=$t,Rt=de,Lt=ae)},setOp:function($t,de,ae){(Qt!==$t||jt!==de||te!==ae)&&(n.stencilOp($t,de,ae),Qt=$t,jt=de,te=ae)},setLocked:function($t){N=$t},setClear:function($t){oe!==$t&&(n.clearStencil($t),oe=$t)},reset:function(){N=!1,pt=null,_t=null,Rt=null,Lt=null,Qt=null,jt=null,te=null,oe=null}}}const a=new s,c=new r,l=new o,u=new WeakMap,h=new WeakMap;let d={},f={},g=new WeakMap,_=[],m=null,p=!1,v=null,x=null,E=null,w=null,b=null,S=null,R=null,M=new Ot(0,0,0),y=0,C=!1,U=null,B=null,L=null,I=null,O=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,H=0;const Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(Y)[1]),k=H>=1):Y.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),k=H>=2);let q=null,ut={};const W=n.getParameter(n.SCISSOR_BOX),X=n.getParameter(n.VIEWPORT),ot=new Re().fromArray(W),nt=new Re().fromArray(X);function lt(N,pt,_t,Rt){const Lt=new Uint8Array(4),Qt=n.createTexture();n.bindTexture(N,Qt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let jt=0;jt<_t;jt++)i&&(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)?n.texImage3D(pt,0,n.RGBA,1,1,Rt,0,n.RGBA,n.UNSIGNED_BYTE,Lt):n.texImage2D(pt+jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Lt);return Qt}const yt={};yt[n.TEXTURE_2D]=lt(n.TEXTURE_2D,n.TEXTURE_2D,1),yt[n.TEXTURE_CUBE_MAP]=lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(yt[n.TEXTURE_2D_ARRAY]=lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),yt[n.TEXTURE_3D]=lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),St(n.DEPTH_TEST),c.setFunc(vo),dt(!1),A(gc),St(n.CULL_FACE),J(pi);function St(N){d[N]!==!0&&(n.enable(N),d[N]=!0)}function Mt(N){d[N]!==!1&&(n.disable(N),d[N]=!1)}function Pt(N,pt){return f[N]!==pt?(n.bindFramebuffer(N,pt),f[N]=pt,i&&(N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=pt),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=pt)),!0):!1}function D(N,pt){let _t=_,Rt=!1;if(N)if(_t=g.get(pt),_t===void 0&&(_t=[],g.set(pt,_t)),N.isWebGLMultipleRenderTargets){const Lt=N.texture;if(_t.length!==Lt.length||_t[0]!==n.COLOR_ATTACHMENT0){for(let Qt=0,jt=Lt.length;Qt<jt;Qt++)_t[Qt]=n.COLOR_ATTACHMENT0+Qt;_t.length=Lt.length,Rt=!0}}else _t[0]!==n.COLOR_ATTACHMENT0&&(_t[0]=n.COLOR_ATTACHMENT0,Rt=!0);else _t[0]!==n.BACK&&(_t[0]=n.BACK,Rt=!0);Rt&&(e.isWebGL2?n.drawBuffers(_t):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(_t))}function et(N){return m!==N?(n.useProgram(N),m=N,!0):!1}const j={[Fi]:n.FUNC_ADD,[Mh]:n.FUNC_SUBTRACT,[yh]:n.FUNC_REVERSE_SUBTRACT};if(i)j[Mc]=n.MIN,j[yc]=n.MAX;else{const N=t.get("EXT_blend_minmax");N!==null&&(j[Mc]=N.MIN_EXT,j[yc]=N.MAX_EXT)}const it={[Sh]:n.ZERO,[Eh]:n.ONE,[bh]:n.SRC_COLOR,[wa]:n.SRC_ALPHA,[Ph]:n.SRC_ALPHA_SATURATE,[Rh]:n.DST_COLOR,[wh]:n.DST_ALPHA,[Th]:n.ONE_MINUS_SRC_COLOR,[Aa]:n.ONE_MINUS_SRC_ALPHA,[Ch]:n.ONE_MINUS_DST_COLOR,[Ah]:n.ONE_MINUS_DST_ALPHA,[Lh]:n.CONSTANT_COLOR,[Uh]:n.ONE_MINUS_CONSTANT_COLOR,[Dh]:n.CONSTANT_ALPHA,[Ih]:n.ONE_MINUS_CONSTANT_ALPHA};function J(N,pt,_t,Rt,Lt,Qt,jt,te,oe,$t){if(N===pi){p===!0&&(Mt(n.BLEND),p=!1);return}if(p===!1&&(St(n.BLEND),p=!0),N!==xh){if(N!==v||$t!==C){if((x!==Fi||b!==Fi)&&(n.blendEquation(n.FUNC_ADD),x=Fi,b=Fi),$t)switch(N){case Us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _c:n.blendFunc(n.ONE,n.ONE);break;case vc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _c:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case vc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}E=null,w=null,S=null,R=null,M.set(0,0,0),y=0,v=N,C=$t}return}Lt=Lt||pt,Qt=Qt||_t,jt=jt||Rt,(pt!==x||Lt!==b)&&(n.blendEquationSeparate(j[pt],j[Lt]),x=pt,b=Lt),(_t!==E||Rt!==w||Qt!==S||jt!==R)&&(n.blendFuncSeparate(it[_t],it[Rt],it[Qt],it[jt]),E=_t,w=Rt,S=Qt,R=jt),(te.equals(M)===!1||oe!==y)&&(n.blendColor(te.r,te.g,te.b,oe),M.copy(te),y=oe),v=N,C=!1}function Et(N,pt){N.side===Oe?Mt(n.CULL_FACE):St(n.CULL_FACE);let _t=N.side===qe;pt&&(_t=!_t),dt(_t),N.blending===Us&&N.transparent===!1?J(pi):J(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),c.setFunc(N.depthFunc),c.setTest(N.depthTest),c.setMask(N.depthWrite),a.setMask(N.colorWrite);const Rt=N.stencilWrite;l.setTest(Rt),Rt&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),z(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?St(n.SAMPLE_ALPHA_TO_COVERAGE):Mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function dt(N){U!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),U=N)}function A(N){N!==_h?(St(n.CULL_FACE),N!==B&&(N===gc?n.cullFace(n.BACK):N===vh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Mt(n.CULL_FACE),B=N}function T(N){N!==L&&(k&&n.lineWidth(N),L=N)}function z(N,pt,_t){N?(St(n.POLYGON_OFFSET_FILL),(I!==pt||O!==_t)&&(n.polygonOffset(pt,_t),I=pt,O=_t)):Mt(n.POLYGON_OFFSET_FILL)}function st(N){N?St(n.SCISSOR_TEST):Mt(n.SCISSOR_TEST)}function at(N){N===void 0&&(N=n.TEXTURE0+V-1),q!==N&&(n.activeTexture(N),q=N)}function tt(N,pt,_t){_t===void 0&&(q===null?_t=n.TEXTURE0+V-1:_t=q);let Rt=ut[_t];Rt===void 0&&(Rt={type:void 0,texture:void 0},ut[_t]=Rt),(Rt.type!==N||Rt.texture!==pt)&&(q!==_t&&(n.activeTexture(_t),q=_t),n.bindTexture(N,pt||yt[N]),Rt.type=N,Rt.texture=pt)}function bt(){const N=ut[q];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function xt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function wt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ut(){try{n.texSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Bt(){try{n.texSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ct(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Zt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{n.texStorage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{n.texStorage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function gt(){try{n.texImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function mt(){try{n.texImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(N){ot.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),ot.copy(N))}function Ct(N){nt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),nt.copy(N))}function zt(N,pt){let _t=h.get(pt);_t===void 0&&(_t=new WeakMap,h.set(pt,_t));let Rt=_t.get(N);Rt===void 0&&(Rt=n.getUniformBlockIndex(pt,N.name),_t.set(N,Rt))}function Dt(N,pt){const Rt=h.get(pt).get(N);u.get(pt)!==Rt&&(n.uniformBlockBinding(pt,Rt,N.__bindingPointIndex),u.set(pt,Rt))}function ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},q=null,ut={},f={},g=new WeakMap,_=[],m=null,p=!1,v=null,x=null,E=null,w=null,b=null,S=null,R=null,M=new Ot(0,0,0),y=0,C=!1,U=null,B=null,L=null,I=null,O=null,ot.set(0,0,n.canvas.width,n.canvas.height),nt.set(0,0,n.canvas.width,n.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:St,disable:Mt,bindFramebuffer:Pt,drawBuffers:D,useProgram:et,setBlending:J,setMaterial:Et,setFlipSided:dt,setCullFace:A,setLineWidth:T,setPolygonOffset:z,setScissorTest:st,activeTexture:at,bindTexture:tt,unbindTexture:bt,compressedTexImage2D:xt,compressedTexImage3D:wt,texImage2D:gt,texImage3D:mt,updateUBOMapping:zt,uniformBlockBinding:Dt,texStorage2D:Q,texStorage3D:rt,texSubImage2D:Ut,texSubImage3D:Bt,compressedTexSubImage2D:ct,compressedTexSubImage3D:Zt,scissor:At,viewport:Ct,reset:ht}}function Cm(n,t,e,i,s,r,o){const a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,T){return f?new OffscreenCanvas(A,T):Sr("canvas")}function _(A,T,z,st){let at=1;if((A.width>st||A.height>st)&&(at=st/Math.max(A.width,A.height)),at<1||T===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){const tt=T?Eo:Math.floor,bt=tt(at*A.width),xt=tt(at*A.height);h===void 0&&(h=g(bt,xt));const wt=z?g(bt,xt):h;return wt.width=bt,wt.height=xt,wt.getContext("2d").drawImage(A,0,0,bt,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+bt+"x"+xt+")."),wt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function m(A){return Da(A.width)&&Da(A.height)}function p(A){return a?!1:A.wrapS!==wn||A.wrapT!==wn||A.minFilter!==Ve&&A.minFilter!==_n}function v(A,T){return A.generateMipmaps&&T&&A.minFilter!==Ve&&A.minFilter!==_n}function x(A){n.generateMipmap(A)}function E(A,T,z,st,at=!1){if(a===!1)return T;if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let tt=T;if(T===n.RED&&(z===n.FLOAT&&(tt=n.R32F),z===n.HALF_FLOAT&&(tt=n.R16F),z===n.UNSIGNED_BYTE&&(tt=n.R8)),T===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(tt=n.R8UI),z===n.UNSIGNED_SHORT&&(tt=n.R16UI),z===n.UNSIGNED_INT&&(tt=n.R32UI),z===n.BYTE&&(tt=n.R8I),z===n.SHORT&&(tt=n.R16I),z===n.INT&&(tt=n.R32I)),T===n.RG&&(z===n.FLOAT&&(tt=n.RG32F),z===n.HALF_FLOAT&&(tt=n.RG16F),z===n.UNSIGNED_BYTE&&(tt=n.RG8)),T===n.RGBA){const bt=at?xo:ee.getTransfer(st);z===n.FLOAT&&(tt=n.RGBA32F),z===n.HALF_FLOAT&&(tt=n.RGBA16F),z===n.UNSIGNED_BYTE&&(tt=bt===se?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function w(A,T,z){return v(A,z)===!0||A.isFramebufferTexture&&A.minFilter!==Ve&&A.minFilter!==_n?Math.log2(Math.max(T.width,T.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?T.mipmaps.length:1}function b(A){return A===Ve||A===Sc||A===qo?n.NEAREST:n.LINEAR}function S(A){const T=A.target;T.removeEventListener("dispose",S),M(T),T.isVideoTexture&&u.delete(T)}function R(A){const T=A.target;T.removeEventListener("dispose",R),C(T)}function M(A){const T=i.get(A);if(T.__webglInit===void 0)return;const z=A.source,st=d.get(z);if(st){const at=st[T.__cacheKey];at.usedTimes--,at.usedTimes===0&&y(A),Object.keys(st).length===0&&d.delete(z)}i.remove(A)}function y(A){const T=i.get(A);n.deleteTexture(T.__webglTexture);const z=A.source,st=d.get(z);delete st[T.__cacheKey],o.memory.textures--}function C(A){const T=A.texture,z=i.get(A),st=i.get(T);if(st.__webglTexture!==void 0&&(n.deleteTexture(st.__webglTexture),o.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(z.__webglFramebuffer[at]))for(let tt=0;tt<z.__webglFramebuffer[at].length;tt++)n.deleteFramebuffer(z.__webglFramebuffer[at][tt]);else n.deleteFramebuffer(z.__webglFramebuffer[at]);z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer[at])}else{if(Array.isArray(z.__webglFramebuffer))for(let at=0;at<z.__webglFramebuffer.length;at++)n.deleteFramebuffer(z.__webglFramebuffer[at]);else n.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&n.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let at=0;at<z.__webglColorRenderbuffer.length;at++)z.__webglColorRenderbuffer[at]&&n.deleteRenderbuffer(z.__webglColorRenderbuffer[at]);z.__webglDepthRenderbuffer&&n.deleteRenderbuffer(z.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let at=0,tt=T.length;at<tt;at++){const bt=i.get(T[at]);bt.__webglTexture&&(n.deleteTexture(bt.__webglTexture),o.memory.textures--),i.remove(T[at])}i.remove(T),i.remove(A)}let U=0;function B(){U=0}function L(){const A=U;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),U+=1,A}function I(A){const T=[];return T.push(A.wrapS),T.push(A.wrapT),T.push(A.wrapR||0),T.push(A.magFilter),T.push(A.minFilter),T.push(A.anisotropy),T.push(A.internalFormat),T.push(A.format),T.push(A.type),T.push(A.generateMipmaps),T.push(A.premultiplyAlpha),T.push(A.flipY),T.push(A.unpackAlignment),T.push(A.colorSpace),T.join()}function O(A,T){const z=i.get(A);if(A.isVideoTexture&&Et(A),A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){const st=A.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ot(z,A,T);return}}e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+T)}function V(A,T){const z=i.get(A);if(A.version>0&&z.__version!==A.version){ot(z,A,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+T)}function k(A,T){const z=i.get(A);if(A.version>0&&z.__version!==A.version){ot(z,A,T);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+T)}function H(A,T){const z=i.get(A);if(A.version>0&&z.__version!==A.version){nt(z,A,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+T)}const Y={[Pa]:n.REPEAT,[wn]:n.CLAMP_TO_EDGE,[La]:n.MIRRORED_REPEAT},q={[Ve]:n.NEAREST,[Sc]:n.NEAREST_MIPMAP_NEAREST,[qo]:n.NEAREST_MIPMAP_LINEAR,[_n]:n.LINEAR,[$h]:n.LINEAR_MIPMAP_NEAREST,[xr]:n.LINEAR_MIPMAP_LINEAR},ut={[lf]:n.NEVER,[mf]:n.ALWAYS,[uf]:n.LESS,[vu]:n.LEQUAL,[hf]:n.EQUAL,[pf]:n.GEQUAL,[ff]:n.GREATER,[df]:n.NOTEQUAL};function W(A,T,z){if(z?(n.texParameteri(A,n.TEXTURE_WRAP_S,Y[T.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Y[T.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Y[T.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,q[T.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,q[T.minFilter])):(n.texParameteri(A,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(A,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(T.wrapS!==wn||T.wrapT!==wn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(A,n.TEXTURE_MAG_FILTER,b(T.magFilter)),n.texParameteri(A,n.TEXTURE_MIN_FILTER,b(T.minFilter)),T.minFilter!==Ve&&T.minFilter!==_n&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),T.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,ut[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const st=t.get("EXT_texture_filter_anisotropic");if(T.magFilter===Ve||T.minFilter!==qo&&T.minFilter!==xr||T.type===li&&t.has("OES_texture_float_linear")===!1||a===!1&&T.type===Mr&&t.has("OES_texture_half_float_linear")===!1)return;(T.anisotropy>1||i.get(T).__currentAnisotropy)&&(n.texParameterf(A,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy)}}function X(A,T){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,T.addEventListener("dispose",S));const st=T.source;let at=d.get(st);at===void 0&&(at={},d.set(st,at));const tt=I(T);if(tt!==A.__cacheKey){at[tt]===void 0&&(at[tt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),at[tt].usedTimes++;const bt=at[A.__cacheKey];bt!==void 0&&(at[A.__cacheKey].usedTimes--,bt.usedTimes===0&&y(T)),A.__cacheKey=tt,A.__webglTexture=at[tt].texture}return z}function ot(A,T,z){let st=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(st=n.TEXTURE_3D);const at=X(A,T),tt=T.source;e.bindTexture(st,A.__webglTexture,n.TEXTURE0+z);const bt=i.get(tt);if(tt.version!==bt.__version||at===!0){e.activeTexture(n.TEXTURE0+z);const xt=ee.getPrimaries(ee.workingColorSpace),wt=T.colorSpace===Mn?null:ee.getPrimaries(T.colorSpace),Ut=T.colorSpace===Mn||xt===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);const Bt=p(T)&&m(T.image)===!1;let ct=_(T.image,Bt,!1,s.maxTextureSize);ct=dt(T,ct);const Zt=m(ct)||a,Q=r.convert(T.format,T.colorSpace);let rt=r.convert(T.type),gt=E(T.internalFormat,Q,rt,T.colorSpace,T.isVideoTexture);W(st,T,Zt);let mt;const At=T.mipmaps,Ct=a&&T.isVideoTexture!==!0&&gt!==gu,zt=bt.__version===void 0||at===!0,Dt=w(T,ct,Zt);if(T.isDepthTexture)gt=n.DEPTH_COMPONENT,a?T.type===li?gt=n.DEPTH_COMPONENT32F:T.type===ci?gt=n.DEPTH_COMPONENT24:T.type===zi?gt=n.DEPTH24_STENCIL8:gt=n.DEPTH_COMPONENT16:T.type===li&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),T.format===Gi&&gt===n.DEPTH_COMPONENT&&T.type!==Ha&&T.type!==ci&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),T.type=ci,rt=r.convert(T.type)),T.format===Bs&&gt===n.DEPTH_COMPONENT&&(gt=n.DEPTH_STENCIL,T.type!==zi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),T.type=zi,rt=r.convert(T.type))),zt&&(Ct?e.texStorage2D(n.TEXTURE_2D,1,gt,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,gt,ct.width,ct.height,0,Q,rt,null));else if(T.isDataTexture)if(At.length>0&&Zt){Ct&&zt&&e.texStorage2D(n.TEXTURE_2D,Dt,gt,At[0].width,At[0].height);for(let ht=0,N=At.length;ht<N;ht++)mt=At[ht],Ct?e.texSubImage2D(n.TEXTURE_2D,ht,0,0,mt.width,mt.height,Q,rt,mt.data):e.texImage2D(n.TEXTURE_2D,ht,gt,mt.width,mt.height,0,Q,rt,mt.data);T.generateMipmaps=!1}else Ct?(zt&&e.texStorage2D(n.TEXTURE_2D,Dt,gt,ct.width,ct.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct.width,ct.height,Q,rt,ct.data)):e.texImage2D(n.TEXTURE_2D,0,gt,ct.width,ct.height,0,Q,rt,ct.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ct&&zt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,gt,At[0].width,At[0].height,ct.depth);for(let ht=0,N=At.length;ht<N;ht++)mt=At[ht],T.format!==An?Q!==null?Ct?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,mt.width,mt.height,ct.depth,Q,mt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ht,gt,mt.width,mt.height,ct.depth,0,mt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?e.texSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,mt.width,mt.height,ct.depth,Q,rt,mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ht,gt,mt.width,mt.height,ct.depth,0,Q,rt,mt.data)}else{Ct&&zt&&e.texStorage2D(n.TEXTURE_2D,Dt,gt,At[0].width,At[0].height);for(let ht=0,N=At.length;ht<N;ht++)mt=At[ht],T.format!==An?Q!==null?Ct?e.compressedTexSubImage2D(n.TEXTURE_2D,ht,0,0,mt.width,mt.height,Q,mt.data):e.compressedTexImage2D(n.TEXTURE_2D,ht,gt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?e.texSubImage2D(n.TEXTURE_2D,ht,0,0,mt.width,mt.height,Q,rt,mt.data):e.texImage2D(n.TEXTURE_2D,ht,gt,mt.width,mt.height,0,Q,rt,mt.data)}else if(T.isDataArrayTexture)Ct?(zt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,gt,ct.width,ct.height,ct.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Q,rt,ct.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,gt,ct.width,ct.height,ct.depth,0,Q,rt,ct.data);else if(T.isData3DTexture)Ct?(zt&&e.texStorage3D(n.TEXTURE_3D,Dt,gt,ct.width,ct.height,ct.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Q,rt,ct.data)):e.texImage3D(n.TEXTURE_3D,0,gt,ct.width,ct.height,ct.depth,0,Q,rt,ct.data);else if(T.isFramebufferTexture){if(zt)if(Ct)e.texStorage2D(n.TEXTURE_2D,Dt,gt,ct.width,ct.height);else{let ht=ct.width,N=ct.height;for(let pt=0;pt<Dt;pt++)e.texImage2D(n.TEXTURE_2D,pt,gt,ht,N,0,Q,rt,null),ht>>=1,N>>=1}}else if(At.length>0&&Zt){Ct&&zt&&e.texStorage2D(n.TEXTURE_2D,Dt,gt,At[0].width,At[0].height);for(let ht=0,N=At.length;ht<N;ht++)mt=At[ht],Ct?e.texSubImage2D(n.TEXTURE_2D,ht,0,0,Q,rt,mt):e.texImage2D(n.TEXTURE_2D,ht,gt,Q,rt,mt);T.generateMipmaps=!1}else Ct?(zt&&e.texStorage2D(n.TEXTURE_2D,Dt,gt,ct.width,ct.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,Q,rt,ct)):e.texImage2D(n.TEXTURE_2D,0,gt,Q,rt,ct);v(T,Zt)&&x(st),bt.__version=tt.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function nt(A,T,z){if(T.image.length!==6)return;const st=X(A,T),at=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+z);const tt=i.get(at);if(at.version!==tt.__version||st===!0){e.activeTexture(n.TEXTURE0+z);const bt=ee.getPrimaries(ee.workingColorSpace),xt=T.colorSpace===Mn?null:ee.getPrimaries(T.colorSpace),wt=T.colorSpace===Mn||bt===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const Ut=T.isCompressedTexture||T.image[0].isCompressedTexture,Bt=T.image[0]&&T.image[0].isDataTexture,ct=[];for(let ht=0;ht<6;ht++)!Ut&&!Bt?ct[ht]=_(T.image[ht],!1,!0,s.maxCubemapSize):ct[ht]=Bt?T.image[ht].image:T.image[ht],ct[ht]=dt(T,ct[ht]);const Zt=ct[0],Q=m(Zt)||a,rt=r.convert(T.format,T.colorSpace),gt=r.convert(T.type),mt=E(T.internalFormat,rt,gt,T.colorSpace),At=a&&T.isVideoTexture!==!0,Ct=tt.__version===void 0||st===!0;let zt=w(T,Zt,Q);W(n.TEXTURE_CUBE_MAP,T,Q);let Dt;if(Ut){At&&Ct&&e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,mt,Zt.width,Zt.height);for(let ht=0;ht<6;ht++){Dt=ct[ht].mipmaps;for(let N=0;N<Dt.length;N++){const pt=Dt[N];T.format!==An?rt!==null?At?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,N,0,0,pt.width,pt.height,rt,pt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,N,mt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,N,0,0,pt.width,pt.height,rt,gt,pt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,N,mt,pt.width,pt.height,0,rt,gt,pt.data)}}}else{Dt=T.mipmaps,At&&Ct&&(Dt.length>0&&zt++,e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,mt,ct[0].width,ct[0].height));for(let ht=0;ht<6;ht++)if(Bt){At?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,ct[ht].width,ct[ht].height,rt,gt,ct[ht].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,mt,ct[ht].width,ct[ht].height,0,rt,gt,ct[ht].data);for(let N=0;N<Dt.length;N++){const _t=Dt[N].image[ht].image;At?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,N+1,0,0,_t.width,_t.height,rt,gt,_t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,N+1,mt,_t.width,_t.height,0,rt,gt,_t.data)}}else{At?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,rt,gt,ct[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,mt,rt,gt,ct[ht]);for(let N=0;N<Dt.length;N++){const pt=Dt[N];At?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,N+1,0,0,rt,gt,pt.image[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,N+1,mt,rt,gt,pt.image[ht])}}}v(T,Q)&&x(n.TEXTURE_CUBE_MAP),tt.__version=at.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function lt(A,T,z,st,at,tt){const bt=r.convert(z.format,z.colorSpace),xt=r.convert(z.type),wt=E(z.internalFormat,bt,xt,z.colorSpace);if(!i.get(T).__hasExternalTextures){const Bt=Math.max(1,T.width>>tt),ct=Math.max(1,T.height>>tt);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,tt,wt,Bt,ct,T.depth,0,bt,xt,null):e.texImage2D(at,tt,wt,Bt,ct,0,bt,xt,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),J(T)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,at,i.get(z).__webglTexture,0,it(T)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,at,i.get(z).__webglTexture,tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function yt(A,T,z){if(n.bindRenderbuffer(n.RENDERBUFFER,A),T.depthBuffer&&!T.stencilBuffer){let st=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(z||J(T)){const at=T.depthTexture;at&&at.isDepthTexture&&(at.type===li?st=n.DEPTH_COMPONENT32F:at.type===ci&&(st=n.DEPTH_COMPONENT24));const tt=it(T);J(T)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tt,st,T.width,T.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,st,T.width,T.height)}else n.renderbufferStorage(n.RENDERBUFFER,st,T.width,T.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,A)}else if(T.depthBuffer&&T.stencilBuffer){const st=it(T);z&&J(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,st,n.DEPTH24_STENCIL8,T.width,T.height):J(T)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,n.DEPTH24_STENCIL8,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,A)}else{const st=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let at=0;at<st.length;at++){const tt=st[at],bt=r.convert(tt.format,tt.colorSpace),xt=r.convert(tt.type),wt=E(tt.internalFormat,bt,xt,tt.colorSpace),Ut=it(T);z&&J(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut,wt,T.width,T.height):J(T)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut,wt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,wt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function St(A,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),O(T.depthTexture,0);const st=i.get(T.depthTexture).__webglTexture,at=it(T);if(T.depthTexture.format===Gi)J(T)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(T.depthTexture.format===Bs)J(T)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Mt(A){const T=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!T.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");St(T.__webglFramebuffer,A)}else if(z){T.__webglDepthbuffer=[];for(let st=0;st<6;st++)e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[st]),T.__webglDepthbuffer[st]=n.createRenderbuffer(),yt(T.__webglDepthbuffer[st],A,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=n.createRenderbuffer(),yt(T.__webglDepthbuffer,A,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function Pt(A,T,z){const st=i.get(A);T!==void 0&&lt(st.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Mt(A)}function D(A){const T=A.texture,z=i.get(A),st=i.get(T);A.addEventListener("dispose",R),A.isWebGLMultipleRenderTargets!==!0&&(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=T.version,o.memory.textures++);const at=A.isWebGLCubeRenderTarget===!0,tt=A.isWebGLMultipleRenderTargets===!0,bt=m(A)||a;if(at){z.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(a&&T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer[xt]=[];for(let wt=0;wt<T.mipmaps.length;wt++)z.__webglFramebuffer[xt][wt]=n.createFramebuffer()}else z.__webglFramebuffer[xt]=n.createFramebuffer()}else{if(a&&T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer=[];for(let xt=0;xt<T.mipmaps.length;xt++)z.__webglFramebuffer[xt]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(tt)if(s.drawBuffers){const xt=A.texture;for(let wt=0,Ut=xt.length;wt<Ut;wt++){const Bt=i.get(xt[wt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&A.samples>0&&J(A)===!1){const xt=tt?T:[T];z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let wt=0;wt<xt.length;wt++){const Ut=xt[wt];z.__webglColorRenderbuffer[wt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[wt]);const Bt=r.convert(Ut.format,Ut.colorSpace),ct=r.convert(Ut.type),Zt=E(Ut.internalFormat,Bt,ct,Ut.colorSpace,A.isXRRenderTarget===!0),Q=it(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,Zt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,z.__webglColorRenderbuffer[wt])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),yt(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(at){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),W(n.TEXTURE_CUBE_MAP,T,bt);for(let xt=0;xt<6;xt++)if(a&&T.mipmaps&&T.mipmaps.length>0)for(let wt=0;wt<T.mipmaps.length;wt++)lt(z.__webglFramebuffer[xt][wt],A,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,wt);else lt(z.__webglFramebuffer[xt],A,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);v(T,bt)&&x(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(tt){const xt=A.texture;for(let wt=0,Ut=xt.length;wt<Ut;wt++){const Bt=xt[wt],ct=i.get(Bt);e.bindTexture(n.TEXTURE_2D,ct.__webglTexture),W(n.TEXTURE_2D,Bt,bt),lt(z.__webglFramebuffer,A,Bt,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,0),v(Bt,bt)&&x(n.TEXTURE_2D)}e.unbindTexture()}else{let xt=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(a?xt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(xt,st.__webglTexture),W(xt,T,bt),a&&T.mipmaps&&T.mipmaps.length>0)for(let wt=0;wt<T.mipmaps.length;wt++)lt(z.__webglFramebuffer[wt],A,T,n.COLOR_ATTACHMENT0,xt,wt);else lt(z.__webglFramebuffer,A,T,n.COLOR_ATTACHMENT0,xt,0);v(T,bt)&&x(xt),e.unbindTexture()}A.depthBuffer&&Mt(A)}function et(A){const T=m(A)||a,z=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let st=0,at=z.length;st<at;st++){const tt=z[st];if(v(tt,T)){const bt=A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,xt=i.get(tt).__webglTexture;e.bindTexture(bt,xt),x(bt),e.unbindTexture()}}}function j(A){if(a&&A.samples>0&&J(A)===!1){const T=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],z=A.width,st=A.height;let at=n.COLOR_BUFFER_BIT;const tt=[],bt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(A),wt=A.isWebGLMultipleRenderTargets===!0;if(wt)for(let Ut=0;Ut<T.length;Ut++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Ut=0;Ut<T.length;Ut++){tt.push(n.COLOR_ATTACHMENT0+Ut),A.depthBuffer&&tt.push(bt);const Bt=xt.__ignoreDepthValues!==void 0?xt.__ignoreDepthValues:!1;if(Bt===!1&&(A.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),wt&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[Ut]),Bt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[bt]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[bt])),wt){const ct=i.get(T[Ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ct,0)}n.blitFramebuffer(0,0,z,st,0,0,z,st,at,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tt)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),wt)for(let Ut=0;Ut<T.length;Ut++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,xt.__webglColorRenderbuffer[Ut]);const Bt=i.get(T[Ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,Bt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}}function it(A){return Math.min(s.maxSamples,A.samples)}function J(A){const T=i.get(A);return a&&A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Et(A){const T=o.render.frame;u.get(A)!==T&&(u.set(A,T),A.update())}function dt(A,T){const z=A.colorSpace,st=A.format,at=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===Ua||z!==Jn&&z!==Mn&&(ee.getTransfer(z)===se?a===!1?t.has("EXT_sRGB")===!0&&st===An?(A.format=Ua,A.minFilter=_n,A.generateMipmaps=!1):T=yu.sRGBToLinear(T):(st!==An||at!==gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),T}this.allocateTextureUnit=L,this.resetTextureUnits=B,this.setTexture2D=O,this.setTexture2DArray=V,this.setTexture3D=k,this.setTextureCube=H,this.rebindTextures=Pt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=J}function Pm(n,t,e){const i=e.isWebGL2;function s(r,o=Mn){let a;const c=ee.getTransfer(o);if(r===gi)return n.UNSIGNED_BYTE;if(r===hu)return n.UNSIGNED_SHORT_4_4_4_4;if(r===fu)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Jh)return n.BYTE;if(r===Kh)return n.SHORT;if(r===Ha)return n.UNSIGNED_SHORT;if(r===uu)return n.INT;if(r===ci)return n.UNSIGNED_INT;if(r===li)return n.FLOAT;if(r===Mr)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Qh)return n.ALPHA;if(r===An)return n.RGBA;if(r===tf)return n.LUMINANCE;if(r===ef)return n.LUMINANCE_ALPHA;if(r===Gi)return n.DEPTH_COMPONENT;if(r===Bs)return n.DEPTH_STENCIL;if(r===Ua)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===nf)return n.RED;if(r===du)return n.RED_INTEGER;if(r===sf)return n.RG;if(r===pu)return n.RG_INTEGER;if(r===mu)return n.RGBA_INTEGER;if(r===Yo||r===jo||r===Zo||r===$o)if(c===se)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Yo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===jo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Zo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===$o)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Yo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===jo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Zo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===$o)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ec||r===bc||r===Tc||r===wc)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Ec)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===bc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Tc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===wc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===gu)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Ac||r===Rc)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Ac)return c===se?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Rc)return c===se?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Cc||r===Pc||r===Lc||r===Uc||r===Dc||r===Ic||r===Nc||r===Fc||r===Oc||r===Bc||r===zc||r===Gc||r===Hc||r===kc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Cc)return c===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Pc)return c===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Lc)return c===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Uc)return c===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Dc)return c===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ic)return c===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Nc)return c===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Fc)return c===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Oc)return c===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Bc)return c===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===zc)return c===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Gc)return c===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Hc)return c===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===kc)return c===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Jo||r===Vc||r===Wc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Jo)return c===se?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Vc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Wc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===rf||r===Xc||r===qc||r===Yc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Jo)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Xc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===qc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Yc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===zi?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}class Lm extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class In extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Um={type:"move"};class Ma{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Um)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new In;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Dm extends ks{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null;const _=e.getContextAttributes();let m=null,p=null;const v=[],x=[],E=new ft;let w=null;const b=new vn;b.layers.enable(1),b.viewport=new Re;const S=new vn;S.layers.enable(2),S.viewport=new Re;const R=[b,S],M=new Lm;M.layers.enable(1),M.layers.enable(2);let y=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let X=v[W];return X===void 0&&(X=new Ma,v[W]=X),X.getTargetRaySpace()},this.getControllerGrip=function(W){let X=v[W];return X===void 0&&(X=new Ma,v[W]=X),X.getGripSpace()},this.getHand=function(W){let X=v[W];return X===void 0&&(X=new Ma,v[W]=X),X.getHandSpace()};function U(W){const X=x.indexOf(W.inputSource);if(X===-1)return;const ot=v[X];ot!==void 0&&(ot.update(W.inputSource,W.frame,l||o),ot.dispatchEvent({type:W.type,data:W.inputSource}))}function B(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",L);for(let W=0;W<v.length;W++){const X=x[W];X!==null&&(x[W]=null,v[W].disconnect(X))}y=null,C=null,t.setRenderTarget(m),f=null,d=null,h=null,s=null,p=null,ut.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",B),s.addEventListener("inputsourceschange",L),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const X={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,X),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new Xi(f.framebufferWidth,f.framebufferHeight,{format:An,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let X=null,ot=null,nt=null;_.depth&&(nt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,X=_.stencil?Bs:Gi,ot=_.stencil?zi:ci);const lt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};h=new XRWebGLBinding(s,e),d=h.createProjectionLayer(lt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),p=new Xi(d.textureWidth,d.textureHeight,{format:An,type:gi,depthTexture:new Du(d.textureWidth,d.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});const yt=t.properties.get(p);yt.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ut.setContext(s),ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function L(W){for(let X=0;X<W.removed.length;X++){const ot=W.removed[X],nt=x.indexOf(ot);nt>=0&&(x[nt]=null,v[nt].disconnect(ot))}for(let X=0;X<W.added.length;X++){const ot=W.added[X];let nt=x.indexOf(ot);if(nt===-1){for(let yt=0;yt<v.length;yt++)if(yt>=x.length){x.push(ot),nt=yt;break}else if(x[yt]===null){x[yt]=ot,nt=yt;break}if(nt===-1)break}const lt=v[nt];lt&&lt.connect(ot)}}const I=new F,O=new F;function V(W,X,ot){I.setFromMatrixPosition(X.matrixWorld),O.setFromMatrixPosition(ot.matrixWorld);const nt=I.distanceTo(O),lt=X.projectionMatrix.elements,yt=ot.projectionMatrix.elements,St=lt[14]/(lt[10]-1),Mt=lt[14]/(lt[10]+1),Pt=(lt[9]+1)/lt[5],D=(lt[9]-1)/lt[5],et=(lt[8]-1)/lt[0],j=(yt[8]+1)/yt[0],it=St*et,J=St*j,Et=nt/(-et+j),dt=Et*-et;X.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(dt),W.translateZ(Et),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert();const A=St+Et,T=Mt+Et,z=it-dt,st=J+(nt-dt),at=Pt*Mt/T*A,tt=D*Mt/T*A;W.projectionMatrix.makePerspective(z,st,at,tt,A,T),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}function k(W,X){X===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(X.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;M.near=S.near=b.near=W.near,M.far=S.far=b.far=W.far,(y!==M.near||C!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),y=M.near,C=M.far);const X=W.parent,ot=M.cameras;k(M,X);for(let nt=0;nt<ot.length;nt++)k(ot[nt],X);ot.length===2?V(M,b,S):M.projectionMatrix.copy(b.projectionMatrix),H(W,M,X)};function H(W,X,ot){ot===null?W.matrix.copy(X.matrixWorld):(W.matrix.copy(ot.matrixWorld),W.matrix.invert(),W.matrix.multiply(X.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(X.projectionMatrix),W.projectionMatrixInverse.copy(X.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=yr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(W){c=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)};let Y=null;function q(W,X){if(u=X.getViewerPose(l||o),g=X,u!==null){const ot=u.views;f!==null&&(t.setRenderTargetFramebuffer(p,f.framebuffer),t.setRenderTarget(p));let nt=!1;ot.length!==M.cameras.length&&(M.cameras.length=0,nt=!0);for(let lt=0;lt<ot.length;lt++){const yt=ot[lt];let St=null;if(f!==null)St=f.getViewport(yt);else{const Pt=h.getViewSubImage(d,yt);St=Pt.viewport,lt===0&&(t.setRenderTargetTextures(p,Pt.colorTexture,d.ignoreDepthValues?void 0:Pt.depthStencilTexture),t.setRenderTarget(p))}let Mt=R[lt];Mt===void 0&&(Mt=new vn,Mt.layers.enable(lt),Mt.viewport=new Re,R[lt]=Mt),Mt.matrix.fromArray(yt.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray(yt.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(St.x,St.y,St.width,St.height),lt===0&&(M.matrix.copy(Mt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),nt===!0&&M.cameras.push(Mt)}}for(let ot=0;ot<v.length;ot++){const nt=x[ot],lt=v[ot];nt!==null&&lt!==void 0&&lt.update(nt,X,l||o)}Y&&Y(W,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),g=null}const ut=new Lu;ut.setAnimationLoop(q),this.setAnimationLoop=function(W){Y=W},this.dispose=function(){}}}function Im(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Ru(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,x,E){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,E)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=t.get(p).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;const x=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*x,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qe&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Nm(n,t,e,i){let s={},r={},o=[];const a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(v,x){const E=x.program;i.uniformBlockBinding(v,E)}function l(v,x){let E=s[v.id];E===void 0&&(g(v),E=u(v),s[v.id]=E,v.addEventListener("dispose",m));const w=x.program;i.updateUBOMapping(v,w);const b=t.render.frame;r[v.id]!==b&&(d(v),r[v.id]=b)}function u(v){const x=h();v.__bindingPointIndex=x;const E=n.createBuffer(),w=v.__size,b=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,w,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,E),E}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const x=s[v.id],E=v.uniforms,w=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let b=0,S=E.length;b<S;b++){const R=Array.isArray(E[b])?E[b]:[E[b]];for(let M=0,y=R.length;M<y;M++){const C=R[M];if(f(C,b,M,w)===!0){const U=C.__offset,B=Array.isArray(C.value)?C.value:[C.value];let L=0;for(let I=0;I<B.length;I++){const O=B[I],V=_(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,U+L,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,L),L+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,x,E,w){const b=v.value,S=x+"_"+E;if(w[S]===void 0)return typeof b=="number"||typeof b=="boolean"?w[S]=b:w[S]=b.clone(),!0;{const R=w[S];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return w[S]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function g(v){const x=v.uniforms;let E=0;const w=16;for(let S=0,R=x.length;S<R;S++){const M=Array.isArray(x[S])?x[S]:[x[S]];for(let y=0,C=M.length;y<C;y++){const U=M[y],B=Array.isArray(U.value)?U.value:[U.value];for(let L=0,I=B.length;L<I;L++){const O=B[L],V=_(O),k=E%w;k!==0&&w-k<V.boundary&&(E+=w-k),U.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=E,E+=V.storage}}}const b=E%w;return b>0&&(E+=w-b),v.__size=E,v.__cache={},this}function _(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){const x=v.target;x.removeEventListener("dispose",m);const E=o.indexOf(x.__bindingPointIndex);o.splice(E,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class zu{constructor(t={}){const{canvas:e=Pf(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;const f=new Uint32Array(4),g=new Int32Array(4);let _=null,m=null;const p=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xe,this._useLegacyLights=!1,this.toneMapping=mi,this.toneMappingExposure=1;const x=this;let E=!1,w=0,b=0,S=null,R=-1,M=null;const y=new Re,C=new Re;let U=null;const B=new Ot(0);let L=0,I=e.width,O=e.height,V=1,k=null,H=null;const Y=new Re(0,0,I,O),q=new Re(0,0,I,O);let ut=!1;const W=new Xa;let X=!1,ot=!1,nt=null;const lt=new re,yt=new ft,St=new F,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Pt(){return S===null?V:1}let D=i;function et(P,G){for(let $=0;$<P.length;$++){const K=P[$],Z=e.getContext(K,G);if(Z!==null)return Z}return null}try{const P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ga}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",N,!1),e.addEventListener("webglcontextcreationerror",pt,!1),D===null){const G=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&G.shift(),D=et(G,P),D===null)throw et(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&D instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),D.getShaderPrecisionFormat===void 0&&(D.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let j,it,J,Et,dt,A,T,z,st,at,tt,bt,xt,wt,Ut,Bt,ct,Zt,Q,rt,gt,mt,At,Ct;function zt(){j=new Xp(D),it=new zp(D,j,t),j.init(it),mt=new Pm(D,j,it),J=new Rm(D,j,it),Et=new jp(D),dt=new pm,A=new Cm(D,j,J,dt,it,mt,Et),T=new Hp(x),z=new Wp(x),st=new nd(D,it),At=new Op(D,j,st,it),at=new qp(D,st,Et,At),tt=new Kp(D,at,st,Et),Q=new Jp(D,it,A),Bt=new Gp(dt),bt=new dm(x,T,z,j,it,At,Bt),xt=new Im(x,dt),wt=new gm,Ut=new Sm(j,it),Zt=new Fp(x,T,z,J,tt,d,c),ct=new Am(x,tt,it),Ct=new Nm(D,Et,it,J),rt=new Bp(D,j,Et,it),gt=new Yp(D,j,Et,it),Et.programs=bt.programs,x.capabilities=it,x.extensions=j,x.properties=dt,x.renderLists=wt,x.shadowMap=ct,x.state=J,x.info=Et}zt();const Dt=new Dm(x,D);this.xr=Dt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const P=j.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=j.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(P){P!==void 0&&(V=P,this.setSize(I,O,!1))},this.getSize=function(P){return P.set(I,O)},this.setSize=function(P,G,$=!0){if(Dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=P,O=G,e.width=Math.floor(P*V),e.height=Math.floor(G*V),$===!0&&(e.style.width=P+"px",e.style.height=G+"px"),this.setViewport(0,0,P,G)},this.getDrawingBufferSize=function(P){return P.set(I*V,O*V).floor()},this.setDrawingBufferSize=function(P,G,$){I=P,O=G,V=$,e.width=Math.floor(P*$),e.height=Math.floor(G*$),this.setViewport(0,0,P,G)},this.getCurrentViewport=function(P){return P.copy(y)},this.getViewport=function(P){return P.copy(Y)},this.setViewport=function(P,G,$,K){P.isVector4?Y.set(P.x,P.y,P.z,P.w):Y.set(P,G,$,K),J.viewport(y.copy(Y).multiplyScalar(V).floor())},this.getScissor=function(P){return P.copy(q)},this.setScissor=function(P,G,$,K){P.isVector4?q.set(P.x,P.y,P.z,P.w):q.set(P,G,$,K),J.scissor(C.copy(q).multiplyScalar(V).floor())},this.getScissorTest=function(){return ut},this.setScissorTest=function(P){J.setScissorTest(ut=P)},this.setOpaqueSort=function(P){k=P},this.setTransparentSort=function(P){H=P},this.getClearColor=function(P){return P.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor.apply(Zt,arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha.apply(Zt,arguments)},this.clear=function(P=!0,G=!0,$=!0){let K=0;if(P){let Z=!1;if(S!==null){const Tt=S.texture.format;Z=Tt===mu||Tt===pu||Tt===du}if(Z){const Tt=S.texture.type,It=Tt===gi||Tt===ci||Tt===Ha||Tt===zi||Tt===hu||Tt===fu,Nt=Zt.getClearColor(),Ft=Zt.getClearAlpha(),Xt=Nt.r,Gt=Nt.g,Ht=Nt.b;It?(f[0]=Xt,f[1]=Gt,f[2]=Ht,f[3]=Ft,D.clearBufferuiv(D.COLOR,0,f)):(g[0]=Xt,g[1]=Gt,g[2]=Ht,g[3]=Ft,D.clearBufferiv(D.COLOR,0,g))}else K|=D.COLOR_BUFFER_BIT}G&&(K|=D.DEPTH_BUFFER_BIT),$&&(K|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",N,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),wt.dispose(),Ut.dispose(),dt.dispose(),T.dispose(),z.dispose(),tt.dispose(),At.dispose(),Ct.dispose(),bt.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",oe),Dt.removeEventListener("sessionend",$t),nt&&(nt.dispose(),nt=null),de.stop()};function ht(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const P=Et.autoReset,G=ct.enabled,$=ct.autoUpdate,K=ct.needsUpdate,Z=ct.type;zt(),Et.autoReset=P,ct.enabled=G,ct.autoUpdate=$,ct.needsUpdate=K,ct.type=Z}function pt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function _t(P){const G=P.target;G.removeEventListener("dispose",_t),Rt(G)}function Rt(P){Lt(P),dt.remove(P)}function Lt(P){const G=dt.get(P).programs;G!==void 0&&(G.forEach(function($){bt.releaseProgram($)}),P.isShaderMaterial&&bt.releaseShaderCache(P))}this.renderBufferDirect=function(P,G,$,K,Z,Tt){G===null&&(G=Mt);const It=Z.isMesh&&Z.matrixWorld.determinant()<0,Nt=dh(P,G,$,K,Z);J.setMaterial(K,It);let Ft=$.index,Xt=1;if(K.wireframe===!0){if(Ft=at.getWireframeAttribute($),Ft===void 0)return;Xt=2}const Gt=$.drawRange,Ht=$.attributes.position;let pe=Gt.start*Xt,en=(Gt.start+Gt.count)*Xt;Tt!==null&&(pe=Math.max(pe,Tt.start*Xt),en=Math.min(en,(Tt.start+Tt.count)*Xt)),Ft!==null?(pe=Math.max(pe,0),en=Math.min(en,Ft.count)):Ht!=null&&(pe=Math.max(pe,0),en=Math.min(en,Ht.count));const be=en-pe;if(be<0||be===1/0)return;At.setup(Z,K,Nt,$,Ft);let zn,ue=rt;if(Ft!==null&&(zn=st.get(Ft),ue=gt,ue.setIndex(zn)),Z.isMesh)K.wireframe===!0?(J.setLineWidth(K.wireframeLinewidth*Pt()),ue.setMode(D.LINES)):ue.setMode(D.TRIANGLES);else if(Z.isLine){let qt=K.linewidth;qt===void 0&&(qt=1),J.setLineWidth(qt*Pt()),Z.isLineSegments?ue.setMode(D.LINES):Z.isLineLoop?ue.setMode(D.LINE_LOOP):ue.setMode(D.LINE_STRIP)}else Z.isPoints?ue.setMode(D.POINTS):Z.isSprite&&ue.setMode(D.TRIANGLES);if(Z.isBatchedMesh)ue.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else if(Z.isInstancedMesh)ue.renderInstances(pe,be,Z.count);else if($.isInstancedBufferGeometry){const qt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,ko=Math.min($.instanceCount,qt);ue.renderInstances(pe,be,ko)}else ue.render(pe,be)};function Qt(P,G,$){P.transparent===!0&&P.side===Oe&&P.forceSinglePass===!1?(P.side=qe,P.needsUpdate=!0,Br(P,G,$),P.side=Mi,P.needsUpdate=!0,Br(P,G,$),P.side=Oe):Br(P,G,$)}this.compile=function(P,G,$=null){$===null&&($=P),m=Ut.get($),m.init(),v.push(m),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),P!==$&&P.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),m.setupLights(x._useLegacyLights);const K=new Set;return P.traverse(function(Z){const Tt=Z.material;if(Tt)if(Array.isArray(Tt))for(let It=0;It<Tt.length;It++){const Nt=Tt[It];Qt(Nt,$,Z),K.add(Nt)}else Qt(Tt,$,Z),K.add(Tt)}),v.pop(),m=null,K},this.compileAsync=function(P,G,$=null){const K=this.compile(P,G,$);return new Promise(Z=>{function Tt(){if(K.forEach(function(It){dt.get(It).currentProgram.isReady()&&K.delete(It)}),K.size===0){Z(P);return}setTimeout(Tt,10)}j.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let jt=null;function te(P){jt&&jt(P)}function oe(){de.stop()}function $t(){de.start()}const de=new Lu;de.setAnimationLoop(te),typeof self<"u"&&de.setContext(self),this.setAnimationLoop=function(P){jt=P,Dt.setAnimationLoop(P),P===null?de.stop():de.start()},Dt.addEventListener("sessionstart",oe),Dt.addEventListener("sessionend",$t),this.render=function(P,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(G),G=Dt.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,G,S),m=Ut.get(P,v.length),m.init(),v.push(m),lt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),W.setFromProjectionMatrix(lt),ot=this.localClippingEnabled,X=Bt.init(this.clippingPlanes,ot),_=wt.get(P,p.length),_.init(),p.push(_),ae(P,G,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(k,H),this.info.render.frame++,X===!0&&Bt.beginShadows();const $=m.state.shadowsArray;if(ct.render($,P,G),X===!0&&Bt.endShadows(),this.info.autoReset===!0&&this.info.reset(),Zt.render(_,P),m.setupLights(x._useLegacyLights),G.isArrayCamera){const K=G.cameras;for(let Z=0,Tt=K.length;Z<Tt;Z++){const It=K[Z];Ge(_,P,It,It.viewport)}}else Ge(_,P,G);S!==null&&(A.updateMultisampleRenderTarget(S),A.updateRenderTargetMipmap(S)),P.isScene===!0&&P.onAfterRender(x,P,G),At.resetDefaultState(),R=-1,M=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function ae(P,G,$,K){if(P.visible===!1)return;if(P.layers.test(G.layers)){if(P.isGroup)$=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(G);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||W.intersectsSprite(P)){K&&St.setFromMatrixPosition(P.matrixWorld).applyMatrix4(lt);const It=tt.update(P),Nt=P.material;Nt.visible&&_.push(P,It,Nt,$,St.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||W.intersectsObject(P))){const It=tt.update(P),Nt=P.material;if(K&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),St.copy(P.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),St.copy(It.boundingSphere.center)),St.applyMatrix4(P.matrixWorld).applyMatrix4(lt)),Array.isArray(Nt)){const Ft=It.groups;for(let Xt=0,Gt=Ft.length;Xt<Gt;Xt++){const Ht=Ft[Xt],pe=Nt[Ht.materialIndex];pe&&pe.visible&&_.push(P,It,pe,$,St.z,Ht)}}else Nt.visible&&_.push(P,It,Nt,$,St.z,null)}}const Tt=P.children;for(let It=0,Nt=Tt.length;It<Nt;It++)ae(Tt[It],G,$,K)}function Ge(P,G,$,K){const Z=P.opaque,Tt=P.transmissive,It=P.transparent;m.setupLightsView($),X===!0&&Bt.setGlobalState(x.clippingPlanes,$),Tt.length>0&&qs(Z,Tt,G,$),K&&J.viewport(y.copy(K)),Z.length>0&&Or(Z,G,$),Tt.length>0&&Or(Tt,G,$),It.length>0&&Or(It,G,$),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function qs(P,G,$,K){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;const Tt=it.isWebGL2;nt===null&&(nt=new Xi(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")?Mr:gi,minFilter:xr,samples:Tt?4:0})),x.getDrawingBufferSize(yt),Tt?nt.setSize(yt.x,yt.y):nt.setSize(Eo(yt.x),Eo(yt.y));const It=x.getRenderTarget();x.setRenderTarget(nt),x.getClearColor(B),L=x.getClearAlpha(),L<1&&x.setClearColor(16777215,.5),x.clear();const Nt=x.toneMapping;x.toneMapping=mi,Or(P,$,K),A.updateMultisampleRenderTarget(nt),A.updateRenderTargetMipmap(nt);let Ft=!1;for(let Xt=0,Gt=G.length;Xt<Gt;Xt++){const Ht=G[Xt],pe=Ht.object,en=Ht.geometry,be=Ht.material,zn=Ht.group;if(be.side===Oe&&pe.layers.test(K.layers)){const ue=be.side;be.side=qe,be.needsUpdate=!0,hc(pe,$,K,en,be,zn),be.side=ue,be.needsUpdate=!0,Ft=!0}}Ft===!0&&(A.updateMultisampleRenderTarget(nt),A.updateRenderTargetMipmap(nt)),x.setRenderTarget(It),x.setClearColor(B,L),x.toneMapping=Nt}function Or(P,G,$){const K=G.isScene===!0?G.overrideMaterial:null;for(let Z=0,Tt=P.length;Z<Tt;Z++){const It=P[Z],Nt=It.object,Ft=It.geometry,Xt=K===null?It.material:K,Gt=It.group;Nt.layers.test($.layers)&&hc(Nt,G,$,Ft,Xt,Gt)}}function hc(P,G,$,K,Z,Tt){P.onBeforeRender(x,G,$,K,Z,Tt),P.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Z.onBeforeRender(x,G,$,K,P,Tt),Z.transparent===!0&&Z.side===Oe&&Z.forceSinglePass===!1?(Z.side=qe,Z.needsUpdate=!0,x.renderBufferDirect($,G,K,Z,P,Tt),Z.side=Mi,Z.needsUpdate=!0,x.renderBufferDirect($,G,K,Z,P,Tt),Z.side=Oe):x.renderBufferDirect($,G,K,Z,P,Tt),P.onAfterRender(x,G,$,K,Z,Tt)}function Br(P,G,$){G.isScene!==!0&&(G=Mt);const K=dt.get(P),Z=m.state.lights,Tt=m.state.shadowsArray,It=Z.state.version,Nt=bt.getParameters(P,Z.state,Tt,G,$),Ft=bt.getProgramCacheKey(Nt);let Xt=K.programs;K.environment=P.isMeshStandardMaterial?G.environment:null,K.fog=G.fog,K.envMap=(P.isMeshStandardMaterial?z:T).get(P.envMap||K.environment),Xt===void 0&&(P.addEventListener("dispose",_t),Xt=new Map,K.programs=Xt);let Gt=Xt.get(Ft);if(Gt!==void 0){if(K.currentProgram===Gt&&K.lightsStateVersion===It)return dc(P,Nt),Gt}else Nt.uniforms=bt.getUniforms(P),P.onBuild($,Nt,x),P.onBeforeCompile(Nt,x),Gt=bt.acquireProgram(Nt,Ft),Xt.set(Ft,Gt),K.uniforms=Nt.uniforms;const Ht=K.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ht.clippingPlanes=Bt.uniform),dc(P,Nt),K.needsLights=mh(P),K.lightsStateVersion=It,K.needsLights&&(Ht.ambientLightColor.value=Z.state.ambient,Ht.lightProbe.value=Z.state.probe,Ht.directionalLights.value=Z.state.directional,Ht.directionalLightShadows.value=Z.state.directionalShadow,Ht.spotLights.value=Z.state.spot,Ht.spotLightShadows.value=Z.state.spotShadow,Ht.rectAreaLights.value=Z.state.rectArea,Ht.ltc_1.value=Z.state.rectAreaLTC1,Ht.ltc_2.value=Z.state.rectAreaLTC2,Ht.pointLights.value=Z.state.point,Ht.pointLightShadows.value=Z.state.pointShadow,Ht.hemisphereLights.value=Z.state.hemi,Ht.directionalShadowMap.value=Z.state.directionalShadowMap,Ht.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ht.spotShadowMap.value=Z.state.spotShadowMap,Ht.spotLightMatrix.value=Z.state.spotLightMatrix,Ht.spotLightMap.value=Z.state.spotLightMap,Ht.pointShadowMap.value=Z.state.pointShadowMap,Ht.pointShadowMatrix.value=Z.state.pointShadowMatrix),K.currentProgram=Gt,K.uniformsList=null,Gt}function fc(P){if(P.uniformsList===null){const G=P.currentProgram.getUniforms();P.uniformsList=_o.seqWithValue(G.seq,P.uniforms)}return P.uniformsList}function dc(P,G){const $=dt.get(P);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function dh(P,G,$,K,Z){G.isScene!==!0&&(G=Mt),A.resetTextureUnits();const Tt=G.fog,It=K.isMeshStandardMaterial?G.environment:null,Nt=S===null?x.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Jn,Ft=(K.isMeshStandardMaterial?z:T).get(K.envMap||It),Xt=K.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Gt=!!$.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ht=!!$.morphAttributes.position,pe=!!$.morphAttributes.normal,en=!!$.morphAttributes.color;let be=mi;K.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(be=x.toneMapping);const zn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ue=zn!==void 0?zn.length:0,qt=dt.get(K),ko=m.state.lights;if(X===!0&&(ot===!0||P!==M)){const hn=P===M&&K.id===R;Bt.setState(K,P,hn)}let fe=!1;K.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==ko.state.version||qt.outputColorSpace!==Nt||Z.isBatchedMesh&&qt.batching===!1||!Z.isBatchedMesh&&qt.batching===!0||Z.isInstancedMesh&&qt.instancing===!1||!Z.isInstancedMesh&&qt.instancing===!0||Z.isSkinnedMesh&&qt.skinning===!1||!Z.isSkinnedMesh&&qt.skinning===!0||Z.isInstancedMesh&&qt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&qt.instancingColor===!1&&Z.instanceColor!==null||qt.envMap!==Ft||K.fog===!0&&qt.fog!==Tt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==Bt.numPlanes||qt.numIntersection!==Bt.numIntersection)||qt.vertexAlphas!==Xt||qt.vertexTangents!==Gt||qt.morphTargets!==Ht||qt.morphNormals!==pe||qt.morphColors!==en||qt.toneMapping!==be||it.isWebGL2===!0&&qt.morphTargetsCount!==ue)&&(fe=!0):(fe=!0,qt.__version=K.version);let bi=qt.currentProgram;fe===!0&&(bi=Br(K,G,Z));let pc=!1,Ys=!1,Vo=!1;const Ue=bi.getUniforms(),Ti=qt.uniforms;if(J.useProgram(bi.program)&&(pc=!0,Ys=!0,Vo=!0),K.id!==R&&(R=K.id,Ys=!0),pc||M!==P){Ue.setValue(D,"projectionMatrix",P.projectionMatrix),Ue.setValue(D,"viewMatrix",P.matrixWorldInverse);const hn=Ue.map.cameraPosition;hn!==void 0&&hn.setValue(D,St.setFromMatrixPosition(P.matrixWorld)),it.logarithmicDepthBuffer&&Ue.setValue(D,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ue.setValue(D,"isOrthographic",P.isOrthographicCamera===!0),M!==P&&(M=P,Ys=!0,Vo=!0)}if(Z.isSkinnedMesh){Ue.setOptional(D,Z,"bindMatrix"),Ue.setOptional(D,Z,"bindMatrixInverse");const hn=Z.skeleton;hn&&(it.floatVertexTextures?(hn.boneTexture===null&&hn.computeBoneTexture(),Ue.setValue(D,"boneTexture",hn.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Z.isBatchedMesh&&(Ue.setOptional(D,Z,"batchingTexture"),Ue.setValue(D,"batchingTexture",Z._matricesTexture,A));const Wo=$.morphAttributes;if((Wo.position!==void 0||Wo.normal!==void 0||Wo.color!==void 0&&it.isWebGL2===!0)&&Q.update(Z,$,bi),(Ys||qt.receiveShadow!==Z.receiveShadow)&&(qt.receiveShadow=Z.receiveShadow,Ue.setValue(D,"receiveShadow",Z.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Ti.envMap.value=Ft,Ti.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),Ys&&(Ue.setValue(D,"toneMappingExposure",x.toneMappingExposure),qt.needsLights&&ph(Ti,Vo),Tt&&K.fog===!0&&xt.refreshFogUniforms(Ti,Tt),xt.refreshMaterialUniforms(Ti,K,V,O,nt),_o.upload(D,fc(qt),Ti,A)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(_o.upload(D,fc(qt),Ti,A),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ue.setValue(D,"center",Z.center),Ue.setValue(D,"modelViewMatrix",Z.modelViewMatrix),Ue.setValue(D,"normalMatrix",Z.normalMatrix),Ue.setValue(D,"modelMatrix",Z.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const hn=K.uniformsGroups;for(let Xo=0,gh=hn.length;Xo<gh;Xo++)if(it.isWebGL2){const mc=hn[Xo];Ct.update(mc,bi),Ct.bind(mc,bi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return bi}function ph(P,G){P.ambientLightColor.needsUpdate=G,P.lightProbe.needsUpdate=G,P.directionalLights.needsUpdate=G,P.directionalLightShadows.needsUpdate=G,P.pointLights.needsUpdate=G,P.pointLightShadows.needsUpdate=G,P.spotLights.needsUpdate=G,P.spotLightShadows.needsUpdate=G,P.rectAreaLights.needsUpdate=G,P.hemisphereLights.needsUpdate=G}function mh(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(P,G,$){dt.get(P.texture).__webglTexture=G,dt.get(P.depthTexture).__webglTexture=$;const K=dt.get(P);K.__hasExternalTextures=!0,K.__hasExternalTextures&&(K.__autoAllocateDepthBuffer=$===void 0,K.__autoAllocateDepthBuffer||j.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(P,G){const $=dt.get(P);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(P,G=0,$=0){S=P,w=G,b=$;let K=!0,Z=null,Tt=!1,It=!1;if(P){const Ft=dt.get(P);Ft.__useDefaultFramebuffer!==void 0?(J.bindFramebuffer(D.FRAMEBUFFER,null),K=!1):Ft.__webglFramebuffer===void 0?A.setupRenderTarget(P):Ft.__hasExternalTextures&&A.rebindTextures(P,dt.get(P.texture).__webglTexture,dt.get(P.depthTexture).__webglTexture);const Xt=P.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(It=!0);const Gt=dt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Gt[G])?Z=Gt[G][$]:Z=Gt[G],Tt=!0):it.isWebGL2&&P.samples>0&&A.useMultisampledRTT(P)===!1?Z=dt.get(P).__webglMultisampledFramebuffer:Array.isArray(Gt)?Z=Gt[$]:Z=Gt,y.copy(P.viewport),C.copy(P.scissor),U=P.scissorTest}else y.copy(Y).multiplyScalar(V).floor(),C.copy(q).multiplyScalar(V).floor(),U=ut;if(J.bindFramebuffer(D.FRAMEBUFFER,Z)&&it.drawBuffers&&K&&J.drawBuffers(P,Z),J.viewport(y),J.scissor(C),J.setScissorTest(U),Tt){const Ft=dt.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ft.__webglTexture,$)}else if(It){const Ft=dt.get(P.texture),Xt=G||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ft.__webglTexture,$||0,Xt)}R=-1},this.readRenderTargetPixels=function(P,G,$,K,Z,Tt,It){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=dt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&It!==void 0&&(Nt=Nt[It]),Nt){J.bindFramebuffer(D.FRAMEBUFFER,Nt);try{const Ft=P.texture,Xt=Ft.format,Gt=Ft.type;if(Xt!==An&&mt.convert(Xt)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Ht=Gt===Mr&&(j.has("EXT_color_buffer_half_float")||it.isWebGL2&&j.has("EXT_color_buffer_float"));if(Gt!==gi&&mt.convert(Gt)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Gt===li&&(it.isWebGL2||j.has("OES_texture_float")||j.has("WEBGL_color_buffer_float")))&&!Ht){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=P.width-K&&$>=0&&$<=P.height-Z&&D.readPixels(G,$,K,Z,mt.convert(Xt),mt.convert(Gt),Tt)}finally{const Ft=S!==null?dt.get(S).__webglFramebuffer:null;J.bindFramebuffer(D.FRAMEBUFFER,Ft)}}},this.copyFramebufferToTexture=function(P,G,$=0){const K=Math.pow(2,-$),Z=Math.floor(G.image.width*K),Tt=Math.floor(G.image.height*K);A.setTexture2D(G,0),D.copyTexSubImage2D(D.TEXTURE_2D,$,0,0,P.x,P.y,Z,Tt),J.unbindTexture()},this.copyTextureToTexture=function(P,G,$,K=0){const Z=G.image.width,Tt=G.image.height,It=mt.convert($.format),Nt=mt.convert($.type);A.setTexture2D($,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,$.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,$.unpackAlignment),G.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,K,P.x,P.y,Z,Tt,It,Nt,G.image.data):G.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,K,P.x,P.y,G.mipmaps[0].width,G.mipmaps[0].height,It,G.mipmaps[0].data):D.texSubImage2D(D.TEXTURE_2D,K,P.x,P.y,It,Nt,G.image),K===0&&$.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),J.unbindTexture()},this.copyTextureToTexture3D=function(P,G,$,K,Z=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Tt=P.max.x-P.min.x+1,It=P.max.y-P.min.y+1,Nt=P.max.z-P.min.z+1,Ft=mt.convert(K.format),Xt=mt.convert(K.type);let Gt;if(K.isData3DTexture)A.setTexture3D(K,0),Gt=D.TEXTURE_3D;else if(K.isDataArrayTexture||K.isCompressedArrayTexture)A.setTexture2DArray(K,0),Gt=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,K.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,K.unpackAlignment);const Ht=D.getParameter(D.UNPACK_ROW_LENGTH),pe=D.getParameter(D.UNPACK_IMAGE_HEIGHT),en=D.getParameter(D.UNPACK_SKIP_PIXELS),be=D.getParameter(D.UNPACK_SKIP_ROWS),zn=D.getParameter(D.UNPACK_SKIP_IMAGES),ue=$.isCompressedTexture?$.mipmaps[Z]:$.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,ue.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ue.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,P.min.x),D.pixelStorei(D.UNPACK_SKIP_ROWS,P.min.y),D.pixelStorei(D.UNPACK_SKIP_IMAGES,P.min.z),$.isDataTexture||$.isData3DTexture?D.texSubImage3D(Gt,Z,G.x,G.y,G.z,Tt,It,Nt,Ft,Xt,ue.data):$.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),D.compressedTexSubImage3D(Gt,Z,G.x,G.y,G.z,Tt,It,Nt,Ft,ue.data)):D.texSubImage3D(Gt,Z,G.x,G.y,G.z,Tt,It,Nt,Ft,Xt,ue),D.pixelStorei(D.UNPACK_ROW_LENGTH,Ht),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,pe),D.pixelStorei(D.UNPACK_SKIP_PIXELS,en),D.pixelStorei(D.UNPACK_SKIP_ROWS,be),D.pixelStorei(D.UNPACK_SKIP_IMAGES,zn),Z===0&&K.generateMipmaps&&D.generateMipmap(Gt),J.unbindTexture()},this.initTexture=function(P){P.isCubeTexture?A.setTextureCube(P,0):P.isData3DTexture?A.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?A.setTexture2DArray(P,0):A.setTexture2D(P,0),J.unbindTexture()},this.resetState=function(){w=0,b=0,S=null,J.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===ka?"display-p3":"srgb",e.unpackColorSpace=ee.workingColorSpace===Lo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===xe?Hi:_u}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Hi?xe:Jn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class Fm extends zu{}Fm.prototype.isWebGL1Renderer=!0;class Ya{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ot(t),this.near=e,this.far=i}clone(){return new Ya(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Om extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}class Fl extends tn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const vs=new re,Ol=new re,ao=[],Bl=new Qi,Bm=new re,Ks=new ye,Qs=new Vs;class ja extends ye{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fl(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Bm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vs),Bl.copy(t.boundingBox).applyMatrix4(vs),this.boundingBox.union(Bl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vs),Qs.copy(t.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(Qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Ks.geometry=this.geometry,Ks.material=this.material,Ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(i),t.ray.intersectsSphere(Qs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vs),Ol.multiplyMatrices(i,vs),Ks.matrixWorld=Ol,Ks.raycast(t,ao);for(let o=0,a=ao.length;o<a;o++){const c=ao[o];c.instanceId=r,c.object=this,e.push(c)}ao.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Fl(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class Za extends Ye{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Bn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const u=i[s],d=i[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ft:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new F,s=[],r=[],o=[],a=new F,c=new re;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ae(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ae(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class $a extends Bn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){const i=e||new ft,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class zm extends $a{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ja(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const co=new F,ya=new Ja,Sa=new Ja,Ea=new Ja;class Ur extends Bn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(co.subVectors(s[0],s[1]).add(s[0]),l=co);const h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(co.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=co),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ya.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,_,m),Sa.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,_,m),Ea.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(ya.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Sa.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Ea.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return i.set(ya.calc(c),Sa.calc(c),Ea.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function zl(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function Gm(n,t){const e=1-n;return e*e*t}function Hm(n,t){return 2*(1-n)*n*t}function km(n,t){return n*n*t}function fr(n,t,e,i){return Gm(n,t)+Hm(n,e)+km(n,i)}function Vm(n,t){const e=1-n;return e*e*e*t}function Wm(n,t){const e=1-n;return 3*e*e*n*t}function Xm(n,t){return 3*(1-n)*n*n*t}function qm(n,t){return n*n*n*t}function dr(n,t,e,i,s){return Vm(n,t)+Wm(n,e)+Xm(n,i)+qm(n,s)}class Gu extends Bn{constructor(t=new ft,e=new ft,i=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ft){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(dr(t,s.x,r.x,o.x,a.x),dr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ym extends Bn{constructor(t=new F,e=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new F){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(dr(t,s.x,r.x,o.x,a.x),dr(t,s.y,r.y,o.y,a.y),dr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Hu extends Bn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jm extends Bn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ku extends Bn{constructor(t=new ft,e=new ft,i=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ft){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(fr(t,s.x,r.x,o.x),fr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ka extends Bn{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(fr(t,s.x,r.x,o.x),fr(t,s.y,r.y,o.y),fr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vu extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(zl(a,c.x,l.x,u.x,h.x),zl(a,c.y,l.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new ft().fromArray(s))}return this}}var bo=Object.freeze({__proto__:null,ArcCurve:zm,CatmullRomCurve3:Ur,CubicBezierCurve:Gu,CubicBezierCurve3:Ym,EllipseCurve:$a,LineCurve:Hu,LineCurve3:jm,QuadraticBezierCurve:ku,QuadraticBezierCurve3:Ka,SplineCurve:Vu});class Zm extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bo[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new bo[s.type]().fromJSON(s))}return this}}class Gl extends Zm{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Hu(this.currentPoint.clone(),new ft(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new ku(this.currentPoint.clone(),new ft(t,e),new ft(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new Gu(this.currentPoint.clone(),new ft(t,e),new ft(i,s),new ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Vu(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){const l=new $a(t,e,i,s,r,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Qa extends me{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ae(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/e,h=new F,d=new ft,f=new F,g=new F,_=new F;let m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let v=0;v<=e;v++){const x=i+v*u*s,E=Math.sin(x),w=Math.cos(x);for(let b=0;b<=t.length-1;b++){h.x=t[b].x*E,h.y=t[b].y,h.z=t[b].x*w,o.push(h.x,h.y,h.z),d.x=v/e,d.y=b/(t.length-1),a.push(d.x,d.y);const S=c[3*b+0]*E,R=c[3*b+1],M=c[3*b+0]*w;l.push(S,R,M)}}for(let v=0;v<e;v++)for(let x=0;x<t.length-1;x++){const E=x+v*t.length,w=E,b=E+t.length,S=E+t.length+1,R=E+1;r.push(w,b,R),r.push(S,R,b)}this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("uv",new Wt(a,2)),this.setAttribute("normal",new Wt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qa(t.points,t.segments,t.phiStart,t.phiLength)}}class Dr extends me{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new F,u=new ft;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=i+h/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(a,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ir extends me{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],f=[];let g=0;const _=[],m=i/2;let p=0;v(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new Wt(h,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(f,2));function v(){const E=new F,w=new F;let b=0;const S=(e-t)/i;for(let R=0;R<=r;R++){const M=[],y=R/r,C=y*(e-t)+t;for(let U=0;U<=s;U++){const B=U/s,L=B*c+a,I=Math.sin(L),O=Math.cos(L);w.x=C*I,w.y=-y*i+m,w.z=C*O,h.push(w.x,w.y,w.z),E.set(I,S,O).normalize(),d.push(E.x,E.y,E.z),f.push(B,1-y),M.push(g++)}_.push(M)}for(let R=0;R<s;R++)for(let M=0;M<r;M++){const y=_[M][R],C=_[M+1][R],U=_[M+1][R+1],B=_[M][R+1];u.push(y,C,B),u.push(C,U,B),b+=6}l.addGroup(p,b,0),p+=b}function x(E){const w=g,b=new ft,S=new F;let R=0;const M=E===!0?t:e,y=E===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;const C=g;for(let U=0;U<=s;U++){const L=U/s*c+a,I=Math.cos(L),O=Math.sin(L);S.x=M*O,S.y=m*y,S.z=M*I,h.push(S.x,S.y,S.z),d.push(0,y,0),b.x=I*.5+.5,b.y=O*.5*y+.5,f.push(b.x,b.y),g++}for(let U=0;U<s;U++){const B=w+U,L=C+U;E===!0?u.push(L,L+1,B):u.push(L+1,L,B),R+=3}l.addGroup(p,R,E===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ir(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class tc extends Ir{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new tc(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ec extends me{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),l(i),u(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const x=new F,E=new F,w=new F;for(let b=0;b<e.length;b+=3)f(e[b+0],x),f(e[b+1],E),f(e[b+2],w),c(x,E,w,v)}function c(v,x,E,w){const b=w+1,S=[];for(let R=0;R<=b;R++){S[R]=[];const M=v.clone().lerp(E,R/b),y=x.clone().lerp(E,R/b),C=b-R;for(let U=0;U<=C;U++)U===0&&R===b?S[R][U]=M:S[R][U]=M.clone().lerp(y,U/C)}for(let R=0;R<b;R++)for(let M=0;M<2*(b-R)-1;M++){const y=Math.floor(M/2);M%2===0?(d(S[R][y+1]),d(S[R+1][y]),d(S[R][y])):(d(S[R][y+1]),d(S[R+1][y+1]),d(S[R+1][y]))}}function l(v){const x=new F;for(let E=0;E<r.length;E+=3)x.x=r[E+0],x.y=r[E+1],x.z=r[E+2],x.normalize().multiplyScalar(v),r[E+0]=x.x,r[E+1]=x.y,r[E+2]=x.z}function u(){const v=new F;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];const E=m(v)/2/Math.PI+.5,w=p(v)/Math.PI+.5;o.push(E,1-w)}g(),h()}function h(){for(let v=0;v<o.length;v+=6){const x=o[v+0],E=o[v+2],w=o[v+4],b=Math.max(x,E,w),S=Math.min(x,E,w);b>.9&&S<.1&&(x<.2&&(o[v+0]+=1),E<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,x){const E=v*3;x.x=t[E+0],x.y=t[E+1],x.z=t[E+2]}function g(){const v=new F,x=new F,E=new F,w=new F,b=new ft,S=new ft,R=new ft;for(let M=0,y=0;M<r.length;M+=9,y+=6){v.set(r[M+0],r[M+1],r[M+2]),x.set(r[M+3],r[M+4],r[M+5]),E.set(r[M+6],r[M+7],r[M+8]),b.set(o[y+0],o[y+1]),S.set(o[y+2],o[y+3]),R.set(o[y+4],o[y+5]),w.copy(v).add(x).add(E).divideScalar(3);const C=m(w);_(b,y+0,v,C),_(S,y+2,x,C),_(R,y+4,E,C)}}function _(v,x,E,w){w<0&&v.x===1&&(o[x]=v.x-1),E.x===0&&E.z===0&&(o[x]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ec(t.vertices,t.indices,t.radius,t.details)}}class yi extends Gl{constructor(t){super(t),this.uuid=Ki(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Gl().fromJSON(s))}return this}}const $m={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=Wu(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,h,d,f;if(i&&(r=e2(n,t,r,e)),n.length>80*e){a=l=n[0],c=u=n[1];for(let g=e;g<s;g+=e)h=n[g],d=n[g+1],h<a&&(a=h),d<c&&(c=d),h>l&&(l=h),d>u&&(u=d);f=Math.max(l-a,u-c),f=f!==0?32767/f:0}return Er(r,o,e,a,c,f,0),o}};function Wu(n,t,e,i,s){let r,o;if(s===f2(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Hl(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Hl(r,n[r],n[r+1],o);return o&&Do(o,o.next)&&(Tr(o),o=o.next),o}function qi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Do(e,e.next)||he(e.prev,e,e.next)===0)){if(Tr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Er(n,t,e,i,s,r,o){if(!n)return;!o&&r&&o2(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?Km(n,i,s,r):Jm(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),Tr(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Qm(qi(n),t,e),Er(n,t,e,i,s,r,2)):o===2&&t2(n,t,e,i,s,r):Er(qi(n),t,e,i,s,r,1);break}}}function Jm(n){const t=n.prev,e=n,i=n.next;if(he(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,u=s<r?s<o?s:o:r<o?r:o,h=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l;let g=i.next;for(;g!==t;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&Ts(s,a,r,c,o,l,g.x,g.y)&&he(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Km(n,t,e,i){const s=n.prev,r=n,o=n.next;if(he(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,g=u<h?u<d?u:d:h<d?h:d,_=a>c?a>l?a:l:c>l?c:l,m=u>h?u>d?u:d:h>d?h:d,p=Na(f,g,t,e,i),v=Na(_,m,t,e,i);let x=n.prevZ,E=n.nextZ;for(;x&&x.z>=p&&E&&E.z<=v;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Ts(a,u,c,h,l,d,x.x,x.y)&&he(x.prev,x,x.next)>=0||(x=x.prevZ,E.x>=f&&E.x<=_&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&Ts(a,u,c,h,l,d,E.x,E.y)&&he(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Ts(a,u,c,h,l,d,x.x,x.y)&&he(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;E&&E.z<=v;){if(E.x>=f&&E.x<=_&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&Ts(a,u,c,h,l,d,E.x,E.y)&&he(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Qm(n,t,e){let i=n;do{const s=i.prev,r=i.next.next;!Do(s,r)&&Xu(s,i,i.next,r)&&br(s,r)&&br(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Tr(i),Tr(i.next),i=n=r),i=i.next}while(i!==n);return qi(i)}function t2(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&l2(o,a)){let c=qu(o,a);o=qi(o,o.next),c=qi(c,c.next),Er(o,t,e,i,s,r,0),Er(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function e2(n,t,e,i){const s=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Wu(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(c2(l));for(s.sort(n2),r=0;r<s.length;r++)e=i2(s[r],e);return e}function n2(n,t){return n.x-t.x}function i2(n,t){const e=s2(n,t);if(!e)return t;const i=qu(e,n);return qi(i,i.next),qi(e,e.next)}function s2(n,t){let e=t,i=-1/0,s;const r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let u=1/0,h;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Ts(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),br(e,n)&&(h<u||h===u&&(e.x>s.x||e.x===s.x&&r2(s,e)))&&(s=e,u=h)),e=e.next;while(e!==a);return s}function r2(n,t){return he(n.prev,n,t.prev)<0&&he(t.next,n,n.next)<0}function o2(n,t,e,i){let s=n;do s.z===0&&(s.z=Na(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,a2(s)}function a2(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function Na(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function c2(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ts(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function l2(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!u2(n,t)&&(br(n,t)&&br(t,n)&&h2(n,t)&&(he(n.prev,n,t.prev)||he(n,t.prev,t))||Do(n,t)&&he(n.prev,n,n.next)>0&&he(t.prev,t,t.next)>0)}function he(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Do(n,t){return n.x===t.x&&n.y===t.y}function Xu(n,t,e,i){const s=uo(he(n,t,e)),r=uo(he(n,t,i)),o=uo(he(e,i,n)),a=uo(he(e,i,t));return!!(s!==r&&o!==a||s===0&&lo(n,e,t)||r===0&&lo(n,i,t)||o===0&&lo(e,n,i)||a===0&&lo(e,t,i))}function lo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function uo(n){return n>0?1:n<0?-1:0}function u2(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Xu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function br(n,t){return he(n.prev,n,n.next)<0?he(n,t,n.next)>=0&&he(n,n.prev,t)>=0:he(n,t,n.prev)<0||he(n,n.next,t)<0}function h2(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function qu(n,t){const e=new Fa(n.i,n.x,n.y),i=new Fa(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Hl(n,t,e,i){const s=new Fa(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Tr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Fa(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function f2(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class _i{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return _i.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];kl(t),Vl(i,t);let o=t.length;e.forEach(kl);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Vl(i,e[c]);const a=$m.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function kl(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Vl(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Io extends me{constructor(t=new yi([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Wt(s,3)),this.setAttribute("uv",new Wt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:d2;let x,E=!1,w,b,S,R;p&&(x=p.getSpacedPoints(u),E=!0,d=!1,w=p.computeFrenetFrames(u,!1),b=new F,S=new F,R=new F),d||(m=0,f=0,g=0,_=0);const M=a.extractPoints(l);let y=M.shape;const C=M.holes;if(!_i.isClockWise(y)){y=y.reverse();for(let D=0,et=C.length;D<et;D++){const j=C[D];_i.isClockWise(j)&&(C[D]=j.reverse())}}const B=_i.triangulateShape(y,C),L=y;for(let D=0,et=C.length;D<et;D++){const j=C[D];y=y.concat(j)}function I(D,et,j){return et||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(et,j)}const O=y.length,V=B.length;function k(D,et,j){let it,J,Et;const dt=D.x-et.x,A=D.y-et.y,T=j.x-D.x,z=j.y-D.y,st=dt*dt+A*A,at=dt*z-A*T;if(Math.abs(at)>Number.EPSILON){const tt=Math.sqrt(st),bt=Math.sqrt(T*T+z*z),xt=et.x-A/tt,wt=et.y+dt/tt,Ut=j.x-z/bt,Bt=j.y+T/bt,ct=((Ut-xt)*z-(Bt-wt)*T)/(dt*z-A*T);it=xt+dt*ct-D.x,J=wt+A*ct-D.y;const Zt=it*it+J*J;if(Zt<=2)return new ft(it,J);Et=Math.sqrt(Zt/2)}else{let tt=!1;dt>Number.EPSILON?T>Number.EPSILON&&(tt=!0):dt<-Number.EPSILON?T<-Number.EPSILON&&(tt=!0):Math.sign(A)===Math.sign(z)&&(tt=!0),tt?(it=-A,J=dt,Et=Math.sqrt(st)):(it=dt,J=A,Et=Math.sqrt(st/2))}return new ft(it/Et,J/Et)}const H=[];for(let D=0,et=L.length,j=et-1,it=D+1;D<et;D++,j++,it++)j===et&&(j=0),it===et&&(it=0),H[D]=k(L[D],L[j],L[it]);const Y=[];let q,ut=H.concat();for(let D=0,et=C.length;D<et;D++){const j=C[D];q=[];for(let it=0,J=j.length,Et=J-1,dt=it+1;it<J;it++,Et++,dt++)Et===J&&(Et=0),dt===J&&(dt=0),q[it]=k(j[it],j[Et],j[dt]);Y.push(q),ut=ut.concat(q)}for(let D=0;D<m;D++){const et=D/m,j=f*Math.cos(et*Math.PI/2),it=g*Math.sin(et*Math.PI/2)+_;for(let J=0,Et=L.length;J<Et;J++){const dt=I(L[J],H[J],it);lt(dt.x,dt.y,-j)}for(let J=0,Et=C.length;J<Et;J++){const dt=C[J];q=Y[J];for(let A=0,T=dt.length;A<T;A++){const z=I(dt[A],q[A],it);lt(z.x,z.y,-j)}}}const W=g+_;for(let D=0;D<O;D++){const et=d?I(y[D],ut[D],W):y[D];E?(S.copy(w.normals[0]).multiplyScalar(et.x),b.copy(w.binormals[0]).multiplyScalar(et.y),R.copy(x[0]).add(S).add(b),lt(R.x,R.y,R.z)):lt(et.x,et.y,0)}for(let D=1;D<=u;D++)for(let et=0;et<O;et++){const j=d?I(y[et],ut[et],W):y[et];E?(S.copy(w.normals[D]).multiplyScalar(j.x),b.copy(w.binormals[D]).multiplyScalar(j.y),R.copy(x[D]).add(S).add(b),lt(R.x,R.y,R.z)):lt(j.x,j.y,h/u*D)}for(let D=m-1;D>=0;D--){const et=D/m,j=f*Math.cos(et*Math.PI/2),it=g*Math.sin(et*Math.PI/2)+_;for(let J=0,Et=L.length;J<Et;J++){const dt=I(L[J],H[J],it);lt(dt.x,dt.y,h+j)}for(let J=0,Et=C.length;J<Et;J++){const dt=C[J];q=Y[J];for(let A=0,T=dt.length;A<T;A++){const z=I(dt[A],q[A],it);E?lt(z.x,z.y+x[u-1].y,x[u-1].x+j):lt(z.x,z.y,h+j)}}}X(),ot();function X(){const D=s.length/3;if(d){let et=0,j=O*et;for(let it=0;it<V;it++){const J=B[it];yt(J[2]+j,J[1]+j,J[0]+j)}et=u+m*2,j=O*et;for(let it=0;it<V;it++){const J=B[it];yt(J[0]+j,J[1]+j,J[2]+j)}}else{for(let et=0;et<V;et++){const j=B[et];yt(j[2],j[1],j[0])}for(let et=0;et<V;et++){const j=B[et];yt(j[0]+O*u,j[1]+O*u,j[2]+O*u)}}i.addGroup(D,s.length/3-D,0)}function ot(){const D=s.length/3;let et=0;nt(L,et),et+=L.length;for(let j=0,it=C.length;j<it;j++){const J=C[j];nt(J,et),et+=J.length}i.addGroup(D,s.length/3-D,1)}function nt(D,et){let j=D.length;for(;--j>=0;){const it=j;let J=j-1;J<0&&(J=D.length-1);for(let Et=0,dt=u+m*2;Et<dt;Et++){const A=O*Et,T=O*(Et+1),z=et+it+A,st=et+J+A,at=et+J+T,tt=et+it+T;St(z,st,at,tt)}}}function lt(D,et,j){c.push(D),c.push(et),c.push(j)}function yt(D,et,j){Mt(D),Mt(et),Mt(j);const it=s.length/3,J=v.generateTopUV(i,s,it-3,it-2,it-1);Pt(J[0]),Pt(J[1]),Pt(J[2])}function St(D,et,j,it){Mt(D),Mt(et),Mt(it),Mt(et),Mt(j),Mt(it);const J=s.length/3,Et=v.generateSideWallUV(i,s,J-6,J-3,J-2,J-1);Pt(Et[0]),Pt(Et[1]),Pt(Et[3]),Pt(Et[1]),Pt(Et[2]),Pt(Et[3])}function Mt(D){s.push(c[D*3+0]),s.push(c[D*3+1]),s.push(c[D*3+2])}function Pt(D){r.push(D.x),r.push(D.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return p2(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new bo[s.type]().fromJSON(s)),new Io(i,t.options)}}const d2={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],u=t[s*3+1];return[new ft(r,o),new ft(a,c),new ft(l,u)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],u=t[i*3+1],h=t[i*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new ft(o,1-c),new ft(l,1-h),new ft(d,1-g),new ft(_,1-p)]:[new ft(a,1-c),new ft(u,1-h),new ft(f,1-g),new ft(m,1-p)]}};function p2(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class No extends ec{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new No(t.radius,t.detail)}}class wr extends me{constructor(t=new yi([new ft(0,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Wt(s,3)),this.setAttribute("normal",new Wt(r,3)),this.setAttribute("uv",new Wt(o,2));function l(u){const h=s.length/3,d=u.extractPoints(e);let f=d.shape;const g=d.holes;_i.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const v=g[m];_i.isClockWise(v)===!0&&(g[m]=v.reverse())}const _=_i.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const v=g[m];f=f.concat(v)}for(let m=0,p=f.length;m<p;m++){const v=f[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,p=_.length;m<p;m++){const v=_[m],x=v[0]+h,E=v[1]+h,w=v[2]+h;i.push(x,E,w),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return m2(e,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];i.push(o)}return new wr(i,t.curveSegments)}}function m2(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class Si extends me{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new F,d=new F,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){const v=[],x=p/i;let E=0;p===0&&o===0?E=.5/e:p===i&&c===Math.PI&&(E=-.5/e);for(let w=0;w<=e;w++){const b=w/e;h.x=-t*Math.cos(s+b*r)*Math.sin(o+x*a),h.y=t*Math.cos(o+x*a),h.z=t*Math.sin(s+b*r)*Math.sin(o+x*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(b+E,1-x),v.push(l++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){const x=u[p][v+1],E=u[p][v],w=u[p+1][v],b=u[p+1][v+1];(p!==0||o>0)&&f.push(x,E,b),(p!==i-1||c<Math.PI)&&f.push(E,w,b)}this.setIndex(f),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Si(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ki extends me{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],c=[],l=[],u=new F,h=new F,d=new F;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){const _=g/s*r,m=f/i*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(_),h.y=(t+e*Math.cos(m))*Math.sin(_),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,v=(s+1)*f+g;o.push(_,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ki(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Nr extends me{constructor(t=new Ka(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new F,c=new F,l=new ft;let u=new F;const h=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Wt(h,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(f,2));function _(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),v(),p()}function m(x){u=t.getPointAt(x/e,u);const E=o.normals[x],w=o.binormals[x];for(let b=0;b<=s;b++){const S=b/s*Math.PI*2,R=Math.sin(S),M=-Math.cos(S);c.x=M*E.x+R*w.x,c.y=M*E.y+R*w.y,c.z=M*E.z+R*w.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let E=1;E<=s;E++){const w=(s+1)*(x-1)+(E-1),b=(s+1)*x+(E-1),S=(s+1)*x+E,R=(s+1)*(x-1)+E;g.push(w,b,R),g.push(b,S,R)}}function v(){for(let x=0;x<=e;x++)for(let E=0;E<=s;E++)l.x=x/e,l.y=E/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Nr(new bo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Yi extends ts{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Yu extends ts{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ot(16777215),this.specular=new Ot(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ju extends ts{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const Wl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class g2{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){const f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}}const _2=new g2;class nc{constructor(t){this.manager=t!==void 0?t:_2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}nc.DEFAULT_MATERIAL_NAME="__DEFAULT";class v2 extends nc{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Wl.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=Sr("img");function c(){u(),Wl.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(h){u(),s&&s(h),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class x2 extends nc{constructor(t){super(t)}load(t,e,i,s){const r=new Ye,o=new v2(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class Zu extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class M2 extends Zu{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ba=new re,Xl=new F,ql=new F;class y2{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xa,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Xl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xl),ql.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ql),e.updateMatrixWorld(),ba.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ba),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ba)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class S2 extends y2{constructor(){super(new Uu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yl extends Zu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new S2}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ga}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ga);const E2=[[.3,-172.4,215.7],[1.3,-104.5,259.2],[.9,-124.5,221],[-12.3,-48.8,240.8],[1.4,-86.8,265.2],[1.3,-64.6,259.3],[1.1,-10,221.6],[-110.6,-4.5,166.1],[.7,39.8,210.7],[.7,64.3,211.6],[.1,150.6,186.2],[.3,-179.1,213.2],[.4,-185.5,207.7],[.4,-190.8,199.3],[.6,-201.2,198.7],[.5,-209.7,198.9],[.5,-220.1,201.1],[.5,-230.3,198.1],[.8,-238.7,184.1],[1.2,-114.5,251],[-11.7,-116.8,230.9],[-184.9,64.3,80.6],[-70.8,-18,179.9],[-85.5,-19.2,178.6],[-100.7,-19,174.6],[-119.9,-11,163.6],[-58.2,-14.3,178.2],[-95.1,32.4,186.2],[-76.7,30.8,185.6],[-111.9,28.7,181.5],[-122.6,20.9,175.7],[-137.3,-22.3,155.8],[-57.9,-258.4,167],[-116.3,-1.2,161.8],[-192.7,-11.9,77.2],[-158.2,-9.8,137.6],[-79.6,-93.2,188.7],[-16.7,-169,214.1],[-14.1,-185.1,205.8],[-32,-175,205.3],[-42.3,-181.6,195.2],[-25.9,-186.5,200.6],[-35.1,-188.5,191.6],[-69.5,-206.1,173],[-11.5,-104.5,257.9],[-13.6,-87.2,263],[-146,35.9,168.9],[-47.5,-48.4,193.8],[-43.8,-103.3,219.7],[-45.6,-94.2,216],[-131.5,-91.1,171.1],[-12.8,-66.3,254.4],[-108.4,57.9,193.8],[-130.1,49.7,182.8],[-166.3,101.7,111.3],[-36.4,46.4,206.5],[-60.2,22.8,181.4],[-80.6,-189.6,170.4],[-171.5,-183.6,34],[-31,-113.7,214.5],[-20,-119.5,216.6],[-53.4,-193.7,172.4],[-48.9,-193.3,176.6],[-139.7,60.8,174.4],[-43.5,-112.1,211.1],[-78.6,58.7,201.8],[-81.5,73.8,203],[-97,142.7,169.2],[-153.5,79.7,147.5],[-88,112.1,186.5],[-157,43.5,153.2],[-171.7,53.4,118.4],[-15.8,-177.6,211.6],[-28.9,-181,203.8],[-38.9,-184.8,194.8],[-25.3,-117.5,213.6],[-51.3,-193.5,174.7],[-47.3,-198.4,183],[-46.7,-193.2,177],[-26.8,-106.2,235.4],[-32.2,-190.9,188.4],[-23.5,-189.9,193.7],[-12.6,-190,198],[-20.4,-237.6,184.1],[-18.9,-227.6,197.8],[-17.8,-217.5,200.3],[-15.9,-207.6,197.6],[-13.3,-199.5,197.4],[-33.2,-195.3,188.1],[-37.5,-199.2,189.5],[-41.8,-204.4,191.6],[-45.6,-209.8,189],[-62.5,-158.5,192.5],[-196,-92.1,12.4],[1,-119.8,231.3],[-39.3,-194,182],[-43.1,-196.4,183],[-17.5,-124.6,216.7],[-38.2,-122.9,200.3],[-25.2,-122.4,209.3],[-64.8,-59.2,188.1],[-92.8,-70.7,183],[-47.9,-102.9,207],[-138.5,127.3,145.3],[-127.2,102.3,169.4],[-115.1,71.7,189.5],[-57,-217.4,178.7],[-41.5,69.8,210.2],[-46.5,112.3,196.6],[-52.2,149.6,183.2],[-112.7,-16.3,168.7],[-156.5,-34.4,143.2],[-50.1,-9.8,176.3],[-139,12.3,163.2],[-36.3,-36.7,199.8],[-36.6,-95.3,235],[-177,-46.5,119.9],[-144.8,-46.5,158.5],[-123.3,-52.7,172.4],[-91,-49.7,178.7],[-67.2,-42.6,182.3],[-50,-34.6,186.4],[-14.7,-13.9,215.7],[-172.8,-84.6,122.7],[-153.5,14.8,153.3],[-6.4,-113.9,250.2],[-44.1,-66.3,199.2],[-200.3,-10.8,27.7],[-37,-24.9,188.8],[-49.6,-104.5,192.5],[-127.6,-1,159.2],[-37.3,-84.2,230.1],[-186.8,-136.6,17.7],[-50.4,-4.1,173],[-25.9,-73,245.3],[-129.5,-223.1,118.1],[-131,-244.5,90.9],[-190.9,-88.8,65.5],[-150.9,-200.2,98.6],[-183.4,23.5,93.3],[-62.6,-275.4,157.4],[-4.6,-119.4,230.6],[-58.5,-80.1,192.7],[-173.8,-12.6,117.5],[-97,-8.2,174.4],[-85.4,-9.1,177.7],[-50.9,-201.4,180.5],[-166.6,-121,117.6],[-33.6,-299,151.1],[-83.9,-279.2,125.4],[-105.8,-265.5,110.3],[.4,110.9,199.7],[.9,-301.6,154.8],[-73.6,-8.4,178.3],[-62.6,-6.4,176.4],[-54.8,-5.3,173.2],[-167.2,18.4,133.8],[-63,4.3,179.1],[-75.5,6.9,181.8],[-87.2,7.1,181],[-98.6,5.5,177.6],[-108.2,2.5,170.9],[-195.6,30.5,50.5],[-104.8,-6.4,170],[.7,-140.5,215.6],[-46.9,-148.4,200.1],[-25.6,-112,225.1],[-18.9,-141.3,214],[.9,13,211.1],[-107.6,-244.7,130.5],[-86.2,-260.3,143.3],[-33.5,-286.1,170.1],[-151.8,-219.7,62.7],[-54.4,-.4,175.7],[-24.5,-41.4,219.4],[.8,-288.6,173.1],[-60.6,-290.4,140.9],[-182.6,-129.5,66.8],[-24.7,-197.4,193.2],[-28.7,-203.3,194.2],[-32.3,-211.3,196.5],[-35,-220.1,194.3],[-41.1,-229,183.3],[-42.3,-190.9,183.7],[-46,-189.4,183.9],[-49.3,-187.7,183.9],[-74,-172.9,181.8],[-141.8,-129.7,152.8],[-25.5,-23.9,206.9],[-36.9,11.5,183.2],[-47.3,8.3,177.9],[-38.9,-192.1,181.9],[-142,-173.5,128.9],[-19.8,11.6,201.7],[-49.8,-242.9,174.4],[1.3,-46.2,245.7],[-13.5,-32.3,229.4],[1.1,-29,233],[-33.9,-69.3,218],[.7,-271.9,181.8],[.8,-253.8,182.4],[-25,-252.1,180.3],[-85.9,-212.2,163.5],[-64.5,-118,187.7],[-69.8,-229.8,168.7],[-105.1,-113.9,181.9],[-80.3,-135.1,184.9],[-117.4,-143,169.2],[-30.5,-270,178.2],[-42.3,-80.2,207],[-101,-224.8,148.6],[-80,-242.9,156.1],[-98.5,-190.9,162.9],[-159.8,-152,112.8],[-120.2,-192.8,148.1],[-170.5,-167.1,74.5],[-92.3,-158.7,176.8],[-34.1,-53.4,208.7],[-31.4,-102.9,238],[-38.5,-109,221.4],[-26.1,-90,249.6],[-50.5,30.3,187.4],[-77.2,41.5,189.7],[-100.2,42.4,189.1],[-119.3,37.2,183.4],[-132.3,27.4,174.5],[-141.1,-5.1,152.7],[-194.4,-49.9,70.5],[-127.8,-29.3,162.8],[-111.3,-33.8,171],[-89.2,-33.4,176.8],[-68.9,-29.5,179.8],[-53.6,-23.7,180.2],[-42.6,-18.1,181.4],[-199.2,-50.8,15.1],[-34.2,-115.3,212.7],[-23.7,-56.9,230.3],[-21.9,-102.7,250.3],[-14.2,-111.9,244.3],[-21.5,-106.4,243],[-33.3,-120.3,208.7],[-11.4,-113.1,248.1],[-11.9,-120.3,224.4],[-44.2,-4,175.1],[-34.1,-7.8,183.5],[-27.3,-11.1,193.6],[-113.3,.4,165.4],[-128.8,11.2,167.5],[14.7,-48.8,240.6],[111.6,-4.2,165.5],[15,-115,236.7],[182.9,63.9,80.1],[71.6,-17.9,179.5],[86.3,-19.3,178.2],[101.6,-18.9,174],[120.6,-10.8,163],[58.8,-14.2,177.9],[95.3,32.3,185.7],[77,30.6,185.2],[112.1,28.6,180.9],[122.9,21,175.1],[137.7,-22.2,155.1],[59.6,-258.5,166.7],[117.1,-.7,161.2],[191.4,-12.3,76.4],[158.2,-9.8,136.8],[81.1,-93.7,188.3],[17.2,-169.6,213.9],[15.1,-185.6,205.7],[32.9,-176.3,205.1],[43.9,-183.2,194.9],[27.2,-187.7,200.4],[36.9,-189.9,191.3],[71.3,-207,172.6],[13.9,-104.5,257.7],[16.2,-87.4,262.8],[145.7,35.4,168.2],[48.9,-48.7,193.5],[45.6,-103.9,219.3],[47.3,-94.8,215.6],[132.9,-91.4,170.5],[15.3,-66.3,254.3],[108.2,57.1,193.4],[129.9,49,182.2],[164.7,101.2,111],[37.4,45.8,206.3],[60.7,22.8,181.1],[82.4,-190.4,169.9],[171,-183.8,33.3],[32.5,-114.3,214.2],[25.8,-116,218],[55.9,-196,172],[51.4,-195.5,176.3],[139.1,60,173.8],[45.3,-112.8,210.8],[78.8,57.9,201.5],[81.6,72.8,202.7],[96.3,142.3,168.8],[152.3,79.2,147.1],[87.8,111.6,186.1],[156.3,43,152.5],[170.3,53.1,118],[16.5,-178.2,211.5],[30.1,-182.2,203.5],[40.6,-186.5,194.5],[29.2,-117.7,211],[54,-195.7,174.3],[49.8,-200.4,182.7],[49.4,-195.3,176.6],[28.6,-106.5,235],[34,-192.3,188.1],[25,-191,193.4],[13.8,-190.6,197.9],[22.1,-237.6,184],[20.1,-228.2,197.7],[19,-218.2,200.1],[17.2,-208.1,197.5],[14.7,-200.2,197.3],[35.2,-196.8,187.8],[39.6,-200.7,189.3],[43.9,-206.1,191.3],[47.8,-211.4,188.7],[64.1,-159.2,192.1],[194.4,-92.8,11.6],[41.7,-195.8,181.6],[45.4,-198.3,182.7],[19.2,-124.9,216.5],[39.8,-123.7,200],[20.6,-122.3,216.5],[66.2,-59.4,187.7],[94.2,-71,182.5],[49.6,-103.6,206.7],[137.4,126.9,144.7],[126.4,101.7,168.8],[114.7,70.7,189.1],[58.7,-217.9,178.4],[42.2,69.1,210.1],[46.9,112.1,196.5],[52.1,149.3,183],[113.6,-16.1,168.1],[156.7,-34.5,142.3],[50.9,-9.8,176.1],[139.2,12.2,162.4],[37.7,-36.8,199.6],[38.5,-95.7,234.7],[177.2,-46.7,118.9],[145.4,-46.6,157.7],[124.3,-52.9,171.8],[92.2,-49.9,178.2],[68.4,-42.8,182],[51,-34.7,186.1],[16.6,-13.9,215.6],[173.4,-85,121.6],[153.3,14.5,152.5],[8.6,-113.9,250.1],[45.8,-66.7,198.9],[197.9,-11.4,26.8],[38.3,-25,188.6],[51.2,-105.2,192.1],[128.1,-.7,158.6],[39.2,-84.6,229.8],[185.8,-137.2,16.9],[51,-4,172.8],[28.1,-73.2,245],[130.6,-223.2,117.4],[131.6,-244.4,90.3],[190.5,-89.2,64.6],[151.5,-200.3,97.6],[182.1,23.1,92.7],[64.4,-275.3,157.1],[6.7,-119.4,230.5],[60.1,-80.6,192.3],[173.4,-12.7,116.8],[97.9,-8,173.9],[86.3,-8.9,177.3],[53.5,-203.3,180.1],[167.5,-121.4,116.4],[35.4,-299.1,150.9],[85.4,-279.1,125],[106.9,-265.3,109.8],[74.1,-8.3,177.9],[63.2,-6.4,176],[55.5,-5.2,172.9],[166.7,18,133.1],[63.3,4.3,178.7],[75.9,6.9,181.3],[88,7.2,180.5],[99.3,5.7,177],[104.9,4.2,174.5],[193.3,30.1,49.8],[105.7,-6.3,169.4],[48.5,-149.1,199.8],[26.8,-112.8,224.3],[20.5,-141.6,213.8],[108.8,-244.5,130],[87.7,-260.2,142.9],[35.3,-286.2,169.9],[151.9,-219.8,61.9],[55,-.3,175.4],[26.4,-41.6,219.2],[62.4,-290.4,140.6],[182.5,-130,65.9],[26.5,-198.4,193],[30.3,-204.6,194],[34,-212.6,196.4],[36.7,-221.2,194.1],[42.9,-229.4,183.1],[44.6,-192.9,183.3],[48.2,-191.2,183.5],[51.4,-189.7,183.5],[75.8,-173.8,181.4],[143.1,-130.1,151.9],[27.1,-24,206.7],[37.8,11.4,183],[48,8.3,177.6],[41.1,-193.9,181.6],[143.1,-173.9,128],[21.3,11.3,201.6],[51.5,-243,174.2],[15.8,-32.4,229.4],[35.8,-69.5,217.8],[26.7,-252.3,180.1],[87.8,-212.6,163.1],[66.1,-118.6,187.3],[71.5,-229.9,168.4],[106.7,-114.4,181.4],[82.1,-135.7,184.5],[118.9,-143.3,168.6],[32.4,-270.1,178.1],[44.1,-80.7,206.7],[102.4,-224.9,148.1],[81.7,-242.8,155.8],[100.2,-191.3,162.4],[160.6,-152.3,111.7],[121.7,-193,147.5],[170.8,-167.5,73.6],[94,-159.3,176.4],[35.8,-53.6,208.5],[33.2,-103.2,237.7],[40.1,-109.6,221],[28.3,-90.1,249.3],[51.2,30.1,187.1],[77.5,41.3,189.4],[100.5,42,188.6],[119.5,36.9,182.8],[132.4,27.3,173.9],[141.4,-5,152],[193.4,-50.4,69.6],[128.5,-29.3,162.2],[112.1,-33.8,170.4],[90.2,-33.5,176.3],[69.8,-29.5,179.5],[54.5,-23.7,180],[43.5,-18.1,181.2],[197.2,-51.4,14.2],[39,-115.1,213.5],[25.9,-57,230.1],[24.1,-102.8,250],[16.2,-112,244.1],[23.4,-106.7,242.7],[30.8,-120.5,211.6],[13.5,-113.1,248],[11.4,-118.4,230.5],[44.9,-4,174.8],[35.1,-7.9,183.3],[28.8,-11.2,193.5],[112.7,1.2,167.7],[129.3,11.3,166.8]],b2=[[2.9,-139.3,228.8],[2.6,-101.5,268.7],[2.5,-117.3,232.2],[-12.9,-46.2,246.1],[2.4,-83.4,273.4],[2,-61.4,266.8],[1.6,-10.6,221.8],[-118.9,-2.6,162.6],[1.2,31.4,204.7],[1.1,53.8,203.1],[.8,129.5,170.1],[2.9,-145.1,227.3],[2.9,-150.6,223.8],[2.7,-154.3,218.5],[3.1,-206.8,192.9],[3.2,-213.3,196.2],[3.2,-222,199.6],[3.2,-231.6,196.9],[3,-243.2,187],[2.5,-111.6,261.2],[-14.8,-112,241.6],[-182.5,44.1,72],[-75.3,-14.6,177.2],[-90.1,-14.1,176.7],[-106.2,-14.5,173],[-128.8,-10,160.9],[-62.8,-14.7,175.1],[-98.6,23.7,179],[-80.9,21.3,177.8],[-116.3,21,175],[-128.1,14.7,169.7],[-145,-21.8,153.3],[-68.7,-257.4,170.2],[-126,-1.9,157.3],[-194.2,-25.3,73.4],[-163.8,-15.2,132.2],[-95.2,-81.5,198.1],[-29.4,-136.1,227.5],[-27.6,-149.5,221.2],[-60,-140.1,216.7],[-79.9,-145.2,198.8],[-52.7,-149.5,211.9],[-71.4,-151.3,195.9],[-98.8,-186,164],[-13,-101.7,267.4],[-14.7,-83.4,271.7],[-150.9,27.8,161.2],[-53,-44.6,196.5],[-61.5,-93,232],[-62.6,-83.5,227.2],[-149.9,-77.8,177.2],[-13.9,-62.9,262.1],[-110.7,48.7,185.6],[-134.2,41.3,175.3],[-164.7,75.4,99.8],[-36.3,36.4,199.8],[-66.5,14.4,174],[-114.2,-160,165.7],[-183.8,-186.2,47],[-47.6,-104.3,226.1],[-30.8,-110.7,228.4],[-101.1,-160,163.9],[-95.6,-160.4,166.8],[-142.8,50.6,165.8],[-64.6,-98.8,224.3],[-79.1,49,194.1],[-81.7,62.1,194.9],[-96.6,120.5,152.9],[-153.5,63.2,136.3],[-87.2,92.7,174],[-160.7,33.4,144.3],[-171.7,37.4,108.6],[-29,-143.1,225.4],[-56.2,-145.1,214.3],[-75.6,-148.2,198.4],[-39.6,-107.8,225.9],[-98.6,-160.2,165.4],[-88,-179.7,169.4],[-93.3,-160.9,167],[-35.2,-102.2,245.9],[-67.9,-152.9,194.5],[-49.4,-151.9,207],[-25.8,-153,215.9],[-30.4,-241.1,185.8],[-29.7,-228.6,195.3],[-28.8,-219.1,196.9],[-27,-210.8,193.1],[-24.4,-204.9,190.4],[-65.2,-190.6,175.8],[-69.3,-192.3,178.3],[-74.2,-196.2,180.1],[-77.6,-200.7,177.4],[-91.6,-134.3,195.4],[-200.1,-103.3,20.8],[2.6,-115.7,242.3],[-78.3,-179.6,168.2],[-83.2,-179.4,169.7],[-26.2,-115.2,228.8],[-60,-107.3,213.5],[-39.6,-110.9,220.8],[-73.1,-51.9,192.9],[-104.1,-59.9,190.2],[-67.7,-90,219],[-137.5,103.2,130.2],[-126.8,82.1,157.5],[-116.3,60.8,180.5],[-82.6,-208.1,169.9],[-41.2,58.7,201.8],[-45.9,94.2,183.7],[-51.9,128.2,167],[-120.1,-12.9,167],[-164.5,-33.5,140.2],[-55.3,-12.7,172.8],[-145.3,6.3,156.4],[-39.5,-35.3,201.4],[-47,-89,246],[-184.3,-48.6,118.6],[-153.3,-40.1,158.2],[-131.7,-43.2,174.8],[-97.9,-41.7,181.4],[-72.7,-37.6,183.7],[-54.2,-32.3,186.8],[-15.1,-14.8,215.9],[-187.6,-79.1,124],[-158.2,7.1,146],[-7.2,-110.9,260.4],[-53.8,-59.6,205.2],[-198.4,-28.1,26.6],[-40.7,-24.5,188.4],[-70.3,-90.2,203.3],[-135.9,-3.4,154.5],[-47.8,-77.2,240],[-196.3,-143.7,29.6],[-56.8,-8.6,167.8],[-30.5,-68.3,253.9],[-144.7,-217,123.4],[-140.7,-242.4,104.5],[-202.1,-93.5,70.8],[-169.9,-196.7,103.5],[-183.2,8.1,87.1],[-69.2,-275.9,165.3],[-5.1,-115.1,241.4],[-72.1,-69.7,200.8],[-178.2,-20.6,112.8],[-102.4,-2.7,171.5],[-90,-3.3,174.8],[-91.5,-181.4,167.8],[-188.9,-114.1,120.2],[-35.1,-300.3,165.3],[-89.6,-277.8,136.3],[-112.6,-263.1,121.4],[1,92.9,187.1],[3,-303,168.9],[-78.3,-4.6,174.9],[-67.7,-6.6,172.2],[-60.5,-8.1,168.4],[-170.2,8.2,126.9],[-69.9,0,172.6],[-82.2,4.3,175.1],[-94.4,6.1,174.8],[-107,5.3,171.8],[-118.1,1.8,165.4],[-192.8,11.3,46.2],[-111.5,-2.7,166.9],[2.5,-125.2,227.5],[-70.8,-127.1,209.5],[-35.9,-105.6,236.8],[-29.1,-124.4,225.8],[1.3,8.8,208.3],[-117.9,-239.1,134.3],[-94.5,-257.4,148.8],[-36.1,-288.3,179.5],[-163.6,-219.4,76.8],[-61.2,-5.3,169.6],[-26.7,-39.5,222.5],[3.1,-291.4,182.3],[-65,-290.7,153.3],[-199.8,-131.5,74.5],[-47,-199.5,183.9],[-51.1,-203.2,186],[-54.9,-210,188],[-57.1,-218.1,185.6],[-61.1,-228.2,178.2],[-86.6,-154.8,180.6],[-90.2,-153.3,179.8],[-93.6,-151.6,180.1],[-107.3,-144.6,179],[-167.7,-117.9,155.1],[-26.7,-24.3,207.6],[-40.1,5.5,177.9],[-53,1.9,171.8],[-83.3,-155.5,180],[-167.8,-164.4,130.2],[-21.8,6.9,198.2],[-65.1,-240.6,173.9],[1.9,-43.9,250.8],[-13.8,-31.1,231.8],[1.7,-28.1,235.1],[-41.6,-63.3,224.9],[3.1,-274.9,187.2],[3.1,-257.2,186.7],[-32.7,-254.5,183.5],[-106.6,-194.8,158.2],[-85.1,-102.4,197.8],[-88,-220.3,164.4],[-126.4,-100.5,191.3],[-103,-117.9,190.9],[-142.4,-127.4,175.4],[-35.7,-272,183.8],[-55.2,-71.5,215.2],[-116.1,-213.6,148],[-92.7,-236.8,157.1],[-123.5,-167.5,161.7],[-184.9,-145.5,115.2],[-143.5,-178.7,149.6],[-189.7,-167.1,81.9],[-119.4,-135,179.8],[-39.6,-49.7,213.1],[-40.6,-98.3,248.9],[-55.3,-99.9,233.8],[-31.2,-86.1,259.6],[-53.3,21.2,179.5],[-79.7,31.7,181.2],[-103.3,33.6,180.8],[-123.7,29.5,175.7],[-138,20.7,167.4],[-147.8,-9.3,147.2],[-199.6,-59.2,71.2],[-135.3,-25.7,162.2],[-117.1,-28.5,170.7],[-94.2,-28,176.6],[-73.2,-26.2,178.7],[-57.5,-23.4,178.7],[-46.5,-19.6,179.4],[-199.6,-65.2,18.7],[-51.9,-104.1,225.6],[-27,-53.3,236.2],[-26.5,-100,260.2],[-17.3,-108.9,254.5],[-27.3,-103.6,253],[-53,-107.1,221.6],[-13.6,-110.2,258.4],[-16.4,-114,235.1],[-49.7,-8.6,170.8],[-37.8,-10.9,180.7],[-30.6,-12.7,192.3],[-123.3,-.5,160.3],[-136.1,6.5,162.1],[16.6,-46.1,245.8],[120.5,-2.9,160],[21.2,-110.4,247],[179.2,43.5,68.9],[77.3,-14.5,175.6],[91.7,-14.2,174.7],[107.6,-14.5,170.7],[129.9,-10.2,158.1],[65.1,-14.6,173.9],[99.7,23,176.9],[82.4,20.6,176.2],[117.1,20.4,172.6],[128.9,14.3,167.1],[145.6,-21.7,150.3],[73.4,-255.7,169],[127.6,-2.1,154.6],[191.9,-25.2,69.6],[163.6,-15.3,128.9],[98,-81.4,196.3],[34.3,-135.8,227],[32.5,-149.1,220.8],[64.1,-139.2,215.7],[83.6,-144.1,197.4],[56.8,-149,211],[75.1,-150.4,194.8],[102.3,-184.9,162.3],[17.9,-101.6,267.2],[19.2,-83.5,271.5],[150.2,26.9,158.3],[55.7,-44.6,195.4],[65.2,-92.8,231],[65.8,-83.4,226.1],[151.7,-77.3,173.9],[17.8,-62.8,261.7],[110.9,47.3,183.5],[133.9,40,172.7],[162.2,74.3,97.1],[38.2,36,199.2],[68.5,13.9,172.7],[117.2,-158.8,163.6],[182.4,-183.9,43.7],[51.5,-104.1,225.3],[41.8,-107.1,229.7],[104.4,-158.8,162.1],[98.7,-159.4,165.2],[141.8,49,163.1],[68.1,-98.5,223.3],[80.1,47.9,192.7],[82.4,60.8,193.5],[96.5,119.4,151],[151.8,62.1,133.6],[87.8,91.5,172.3],[159.4,32.3,141.5],[169.5,36.8,105.7],[34,-142.9,224.9],[60.5,-144.4,213.4],[79.4,-147.3,197.1],[48.2,-106.6,222.4],[101.9,-159,163.8],[91.8,-178.8,168],[96.4,-159.9,165.4],[39.4,-102,245.2],[71.4,-152,193.4],[53.6,-151.3,206.2],[30.6,-152.8,215.4],[35.8,-240.4,185.3],[35.6,-228.3,194.8],[34.6,-218.9,196.3],[32.8,-210.4,192.5],[30,-204.8,189.8],[69.3,-190,174.7],[73.6,-191.6,177.1],[78.5,-195.5,178.9],[82.1,-200,176.1],[95,-133.5,193.8],[197.6,-102.2,16.7],[82,-178.8,166.8],[86.9,-178.5,168.3],[30.7,-115.1,228.4],[63.7,-107.1,212.6],[33.3,-112.7,228.4],[75.6,-51.7,191.4],[106.4,-59.7,188.2],[71,-89.7,217.9],[136.1,101.8,127.4],[126.1,80.7,155],[116.1,59.1,178.3],[86.7,-207,168.4],[42.7,58,201.1],[47.4,93.6,182.8],[52.8,127.6,166],[121.4,-12.9,164.4],[164.6,-33.4,136.8],[58.1,-12.7,171.6],[145.6,6,153.4],[42.2,-35.4,200.6],[50.9,-89,245.1],[183.9,-48.1,114.9],[154,-39.9,154.9],[133,-43.1,172.1],[100,-41.7,179.3],[75.1,-37.6,182.2],[56.7,-32.2,185.7],[18.1,-14.8,215.5],[188,-78.3,120.2],[157.6,6.6,142.9],[12,-110.8,260.3],[56.8,-59.6,204.1],[195.1,-28,22.5],[43.5,-24.5,187.6],[73.5,-90,202.2],[137,-3.7,151.7],[51.4,-77.1,239.2],[194.2,-142,25.8],[59.5,-8.6,166.6],[34.2,-68.3,253.3],[146.4,-214.3,120.4],[141.5,-238.9,101.7],[201.3,-92.4,66.7],[170.5,-194.2,100],[180.8,7.7,83.8],[74,-273.8,164],[10.2,-115,241.3],[75,-69.6,199.5],[177.2,-20.5,109.4],[104.1,-2.7,169.2],[91.8,-3.2,172.8],[95.4,-180.3,166.3],[189.6,-113,116.5],[40.5,-299.1,164.5],[93,-274.9,134.5],[114.9,-259.6,119.2],[80.3,-4.6,173.2],[70,-6.6,170.7],[63.3,-8.1,167.2],[168.9,7.8,123.8],[71.9,-.2,171.1],[83.9,4.1,173.4],[96.1,5.9,172.8],[108.4,5.1,169.5],[113.8,3.2,166.7],[189.5,11.1,42.5],[113.1,-2.9,164.4],[74.5,-126.5,208.4],[37.7,-105.3,234],[33.7,-124.2,225.3],[120.6,-236.2,132.1],[98,-254.7,147],[41.7,-287.3,178.8],[163.3,-216.6,73.6],[63.7,-5.2,168.3],[30,-39.5,221.9],[69.5,-288.5,151.9],[199.1,-130.1,70.7],[52,-199,183],[56.1,-202.9,185],[60,-209.7,187],[62.4,-217.5,184.6],[65.9,-227.4,177.1],[89.8,-153.9,179.2],[93.6,-152.2,178.3],[97,-150.4,178.5],[110.5,-143.7,177.1],[169.3,-117,151.5],[29.5,-24.3,207],[42.7,5.4,177.1],[55.6,1.7,170.7],[86.3,-154.5,178.6],[169.2,-162.8,126.6],[24.4,6.8,197.7],[69.8,-239.2,172.8],[17.2,-31.2,231.4],[45,-63.2,224.1],[38.2,-253.9,183],[110.1,-193.3,156.2],[88.2,-102,196.4],[91.9,-218.6,162.9],[129,-100.1,189.1],[106.1,-117.4,189.1],[144.7,-126.5,172.5],[41.4,-271.2,183.1],[58.3,-71.4,214.2],[119.2,-211.4,145.9],[96.5,-234.6,155.5],[126.5,-166,159.4],[185.5,-143.9,111.6],[145.9,-176.9,146.5],[189.5,-165.1,78.2],[122.1,-134.3,177.7],[42.7,-49.7,212.2],[44.5,-98.1,248.1],[59.1,-99.7,232.9],[35.5,-86,259],[55.4,20.8,178.4],[81.2,30.9,179.7],[104.3,32.6,178.8],[124.2,28.7,173.3],[138.4,20.2,164.6],[148.3,-9.4,144.1],[198,-58.6,67.1],[136.4,-25.7,159.4],[118.5,-28.4,168.3],[95.9,-28,174.7],[75.3,-26.1,177.2],[60,-23.4,177.6],[49.1,-19.6,178.5],[196.7,-64.7,14.5],[60.1,-102.5,225.7],[30.6,-53.2,235.6],[31,-99.8,259.7],[21.8,-108.7,254.2],[31.5,-103.4,252.5],[48,-107.6,223.1],[18.2,-110,258.2],[16.7,-113.6,241.1],[52.5,-8.7,169.8],[40.6,-11,180],[33.3,-12.9,191.7],[123.2,-.2,160.7],[137,6.2,159.3]],T2=JSON.parse("[127,34,139,11,0,37,232,231,120,72,37,39,128,121,47,232,121,128,104,69,67,175,171,148,118,50,101,73,39,40,9,151,108,48,115,131,194,204,211,74,40,185,80,42,183,40,92,186,230,229,118,202,212,214,83,18,17,76,61,146,160,29,30,56,157,173,106,204,194,135,214,192,203,165,98,21,71,68,51,45,4,144,24,23,77,146,91,205,50,187,201,200,18,91,106,182,90,91,181,85,84,17,206,203,36,148,171,140,92,40,39,193,189,244,159,158,28,247,246,161,236,3,196,54,68,104,193,168,8,117,228,31,189,193,55,98,97,99,126,47,100,166,79,218,155,154,26,209,49,131,135,136,150,47,126,217,223,52,53,45,51,134,211,170,140,67,69,108,43,106,91,230,119,120,226,130,247,63,53,52,238,20,242,46,70,156,78,62,96,46,53,63,143,34,227,123,117,111,44,125,19,236,134,51,216,206,205,154,153,22,39,37,167,200,201,208,36,142,100,57,212,202,20,60,99,28,158,157,35,226,113,160,159,27,204,202,210,113,225,46,43,202,204,62,76,77,137,123,116,41,38,72,203,129,142,64,98,240,49,102,64,41,73,74,212,216,207,42,74,184,169,170,211,170,149,176,105,66,69,122,6,168,123,147,187,96,77,90,65,55,107,89,90,180,101,100,120,63,105,104,93,137,227,15,86,85,129,102,49,14,87,86,55,8,9,100,47,121,145,23,22,88,89,179,6,122,196,88,95,96,138,172,136,215,58,172,115,48,219,42,80,81,195,3,51,43,146,61,171,175,199,81,82,38,53,46,225,144,163,110,52,65,66,229,228,117,34,127,234,107,108,69,109,108,151,48,64,235,62,78,191,129,209,126,111,35,143,117,123,50,222,65,52,19,125,141,221,55,65,3,195,197,25,7,33,220,237,44,70,71,139,122,193,245,247,130,33,71,21,162,170,169,150,188,174,196,216,186,92,2,97,167,141,125,241,164,167,37,72,38,12,38,82,13,63,68,71,226,35,111,101,50,205,206,92,165,209,198,217,165,167,97,220,115,218,133,112,243,239,238,241,214,135,169,190,173,133,171,208,32,125,44,237,86,87,178,85,86,179,84,85,180,83,84,181,201,83,182,137,93,132,76,62,183,61,76,184,57,61,185,212,57,186,214,207,187,34,143,156,79,239,237,123,137,177,44,1,4,201,194,32,64,102,129,213,215,138,59,166,219,242,99,97,2,94,141,75,59,235,24,110,228,25,130,226,23,24,229,22,23,230,26,22,231,112,26,232,189,190,243,221,56,190,28,56,221,27,28,222,29,27,223,30,29,224,247,30,225,238,79,20,166,59,75,60,75,240,147,177,215,20,79,166,187,147,213,112,233,244,233,128,245,128,114,188,114,217,174,131,115,220,217,198,236,198,131,134,177,132,58,143,35,124,110,163,7,228,110,25,356,389,368,11,302,267,452,350,349,302,303,269,357,343,277,452,453,357,333,332,297,175,152,377,347,348,330,303,304,270,9,336,337,278,279,360,418,262,431,304,408,409,310,415,407,270,409,410,450,348,347,422,430,434,313,314,17,306,307,375,387,388,260,286,414,398,335,406,418,364,367,416,423,358,327,251,284,298,281,5,4,373,374,253,307,320,321,425,427,411,421,313,18,321,405,406,320,404,405,315,16,17,426,425,266,377,400,369,322,391,269,417,465,464,386,257,258,466,260,388,456,399,419,284,332,333,417,285,8,346,340,261,413,441,285,327,460,328,355,371,329,392,439,438,382,341,256,429,420,360,364,394,379,277,343,437,443,444,283,275,440,363,431,262,369,297,338,337,273,375,321,450,451,349,446,342,467,293,334,282,458,461,462,276,353,383,308,324,325,276,300,293,372,345,447,352,345,340,274,1,19,456,248,281,436,427,425,381,256,252,269,391,393,200,199,428,266,330,329,287,273,422,250,462,328,258,286,384,265,353,342,387,259,257,424,431,430,342,353,276,273,335,424,292,325,307,366,447,345,271,303,302,423,266,371,294,455,460,279,278,294,271,272,304,432,434,427,272,407,408,394,430,431,395,369,400,334,333,299,351,417,168,352,280,411,325,319,320,295,296,336,319,403,404,330,348,349,293,298,333,323,454,447,15,16,315,358,429,279,14,15,316,285,336,9,329,349,350,374,380,252,318,402,403,6,197,419,318,319,325,367,364,365,435,367,397,344,438,439,272,271,311,195,5,281,273,287,291,396,428,199,311,271,268,283,444,445,373,254,339,282,334,296,449,347,346,264,447,454,336,296,299,338,10,151,278,439,455,292,407,415,358,371,355,340,345,372,346,347,280,442,443,282,19,94,370,441,442,295,248,419,197,263,255,359,440,275,274,300,383,368,351,412,465,263,467,466,301,368,389,395,378,379,412,351,419,436,426,322,2,164,393,370,462,461,164,0,267,302,11,12,268,12,13,293,300,301,446,261,340,330,266,425,426,423,391,429,355,437,391,327,326,440,457,438,341,382,362,459,457,461,434,430,394,414,463,362,396,369,262,354,461,457,316,403,402,315,404,403,314,405,404,313,406,405,421,418,406,366,401,361,306,408,407,291,409,408,287,410,409,432,436,410,434,416,411,264,368,383,309,438,457,352,376,401,274,275,4,421,428,262,294,327,358,433,416,367,289,455,439,462,370,326,2,326,370,305,460,455,254,449,448,255,261,446,253,450,449,252,451,450,256,452,451,341,453,452,413,464,463,441,413,414,258,442,441,257,443,442,259,444,443,260,445,444,467,342,445,459,458,250,289,392,290,290,328,460,376,433,435,250,290,392,411,416,433,341,463,464,453,464,465,357,465,412,343,412,399,360,363,440,437,399,456,420,456,363,401,435,288,372,383,353,339,255,249,448,261,255,133,243,190,133,155,112,33,246,247,33,130,25,398,384,286,362,398,414,362,463,341,263,359,467,263,249,255,466,467,260,75,60,166,238,239,79,162,127,139,72,11,37,121,232,120,73,72,39,114,128,47,233,232,128,103,104,67,152,175,148,119,118,101,74,73,40,107,9,108,49,48,131,32,194,211,184,74,185,191,80,183,185,40,186,119,230,118,210,202,214,84,83,17,77,76,146,161,160,30,190,56,173,182,106,194,138,135,192,129,203,98,54,21,68,5,51,4,145,144,23,90,77,91,207,205,187,83,201,18,181,91,182,180,90,181,16,85,17,205,206,36,176,148,140,165,92,39,245,193,244,27,159,28,30,247,161,174,236,196,103,54,104,55,193,8,111,117,31,221,189,55,240,98,99,142,126,100,219,166,218,112,155,26,198,209,131,169,135,150,114,47,217,224,223,53,220,45,134,32,211,140,109,67,108,146,43,91,231,230,120,113,226,247,105,63,52,241,238,242,124,46,156,95,78,96,70,46,63,116,143,227,116,123,111,1,44,19,3,236,51,207,216,205,26,154,22,165,39,167,199,200,208,101,36,100,43,57,202,242,20,99,56,28,157,124,35,113,29,160,27,211,204,210,124,113,46,106,43,204,96,62,77,227,137,116,73,41,72,36,203,142,235,64,240,48,49,64,42,41,74,214,212,207,183,42,184,210,169,211,140,170,176,104,105,69,193,122,168,50,123,187,89,96,90,66,65,107,179,89,180,119,101,120,68,63,104,234,93,227,16,15,85,209,129,49,15,14,86,107,55,9,120,100,121,153,145,22,178,88,179,197,6,196,89,88,96,135,138,136,138,215,172,218,115,219,41,42,81,5,195,51,57,43,61,208,171,199,41,81,38,224,53,225,24,144,110,105,52,66,118,229,117,227,34,234,66,107,69,10,109,151,219,48,235,183,62,191,142,129,126,116,111,143,118,117,50,223,222,52,94,19,141,222,221,65,196,3,197,45,220,44,156,70,139,188,122,245,139,71,162,149,170,150,122,188,196,206,216,92,164,2,167,242,141,241,0,164,37,11,72,12,12,38,13,70,63,71,31,226,111,36,101,205,203,206,165,126,209,217,98,165,97,237,220,218,237,239,241,210,214,169,140,171,32,241,125,237,179,86,178,180,85,179,181,84,180,182,83,181,194,201,182,177,137,132,184,76,183,185,61,184,186,57,185,216,212,186,192,214,187,139,34,156,218,79,237,147,123,177,45,44,4,208,201,32,98,64,129,192,213,138,235,59,219,141,242,97,97,2,141,240,75,235,229,24,228,31,25,226,230,23,229,231,22,230,232,26,231,233,112,232,244,189,243,189,221,190,222,28,221,223,27,222,224,29,223,225,30,224,113,247,225,99,60,240,213,147,215,60,20,166,192,187,213,243,112,244,244,233,245,245,128,188,188,114,174,134,131,220,174,217,236,236,198,134,215,177,58,156,143,124,25,110,7,31,228,25,264,356,368,0,11,267,451,452,349,267,302,269,350,357,277,350,452,357,299,333,297,396,175,377,280,347,330,269,303,270,151,9,337,344,278,360,424,418,431,270,304,409,272,310,407,322,270,410,449,450,347,432,422,434,18,313,17,291,306,375,259,387,260,424,335,418,434,364,416,391,423,327,301,251,298,275,281,4,254,373,253,375,307,321,280,425,411,200,421,18,335,321,406,321,320,405,314,315,17,423,426,266,396,377,369,270,322,269,413,417,464,385,386,258,248,456,419,298,284,333,168,417,8,448,346,261,417,413,285,326,327,328,277,355,329,309,392,438,381,382,256,279,429,360,365,364,379,355,277,437,282,443,283,281,275,363,395,431,369,299,297,337,335,273,321,348,450,349,359,446,467,283,293,282,250,458,462,300,276,383,292,308,325,283,276,293,264,372,447,346,352,340,354,274,19,363,456,281,426,436,425,380,381,252,267,269,393,421,200,428,371,266,329,432,287,422,290,250,328,385,258,384,446,265,342,386,387,257,422,424,430,445,342,276,422,273,424,306,292,307,352,366,345,268,271,302,358,423,371,327,294,460,331,279,294,303,271,304,436,432,427,304,272,408,395,394,431,378,395,400,296,334,299,6,351,168,376,352,411,307,325,320,285,295,336,320,319,404,329,330,349,334,293,333,366,323,447,316,15,315,331,358,279,317,14,316,8,285,9,277,329,350,253,374,252,319,318,403,351,6,419,324,318,325,397,367,365,288,435,397,278,344,439,310,272,311,248,195,281,375,273,291,175,396,199,312,311,268,276,283,445,390,373,339,295,282,296,448,449,346,356,264,454,337,336,299,337,338,151,294,278,455,308,292,415,429,358,355,265,340,372,352,346,280,295,442,282,354,19,370,285,441,295,195,248,197,457,440,274,301,300,368,417,351,465,251,301,389,394,395,379,399,412,419,410,436,322,326,2,393,354,370,461,393,164,267,268,302,12,312,268,13,298,293,301,265,446,340,280,330,425,322,426,391,420,429,437,393,391,326,344,440,438,458,459,461,364,434,394,428,396,262,274,354,457,317,316,402,316,315,403,315,314,404,314,313,405,313,421,406,323,366,361,292,306,407,306,291,408,291,287,409,287,432,410,427,434,411,372,264,383,459,309,457,366,352,401,1,274,4,418,421,262,331,294,358,435,433,367,392,289,439,328,462,326,94,2,370,289,305,455,339,254,448,359,255,446,254,253,449,253,252,450,252,256,451,256,341,452,414,413,463,286,441,414,286,258,441,258,257,442,257,259,443,259,260,444,260,467,445,309,459,250,305,289,290,305,290,460,401,376,435,309,250,392,376,411,433,453,341,464,357,453,465,343,357,412,437,343,399,344,360,440,420,437,456,360,420,363,361,401,288,265,372,353,390,339,249,339,448,255,33,7,246,246,7,161,7,163,161,161,163,160,163,144,160,160,144,159,144,145,159,159,145,158,145,153,158,158,153,157,153,154,157,157,154,173,154,155,173,173,155,133,362,382,398,398,382,384,382,381,384,384,381,385,381,380,385,385,380,386,380,374,386,386,374,387,374,373,387,387,373,388,373,390,388,388,390,466,390,249,466,466,249,263,78,95,191,191,95,80,95,88,80,80,88,81,88,178,81,81,178,82,178,87,82,82,87,13,87,14,13,13,14,312,14,317,312,312,317,311,317,402,311,311,402,310,402,318,310,310,318,415,318,324,415,415,324,308]"),w2=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109],A2=[[33,246,161,160,159,158,157,173,133],[33,7,163,144,145,153,154,155,133]],R2=[[362,398,384,385,386,387,388,466,263],[362,382,381,380,374,373,390,249,263]],C2=[[78,191,80,81,82,13,312,311,310,415,308],[78,95,88,178,87,14,317,402,318,324,308]],$u={tri:T2,outline:w2,eye1:A2,eye2:R2,mouth:C2},P2=""+new URL("suitor-CCID5AO1.webp",import.meta.url).href,L2=""+new URL("regent-uPZ8ChrV.webp",import.meta.url).href,{min:Oa,max:Ju,sin:jl,cos:U2,exp:D2,abs:ws,PI:Zl,pow:I2}=Math,Cn=n=>Oa(1,Ju(0,n)),rn=n=>D2(-n*n),tr=(n,t,e)=>n+(t-n)*e,Ar=[],Ku=Promise.all([P2,L2].map(async(n,t)=>{const e=await new x2().loadAsync(n);return e.colorSpace=xe,e.anisotropy=4,Ar[t]=e,e})),{outline:As,eye1:N2,eye2:F2,mouth:er}=$u;function O2(n,t,e){const i=As.length;let s=As;for(let o=0;o<9;o++){const a=[];for(let c=0;c<i;c++){const[l,u,h]=n[As[c]],d=c*2*Zl/i,f=Cn((u+22)/156),g=Cn((-u-91)/205),_=ws(jl(d)),m=l*(1.026+.102*f),p=u+f*(47+9*_)-g*2,v=h-13-28*_,x=l*(1.014+.126*f+.06*g),E=u+f*82+g*(26+35*_),w=h*.48-48-27*_;let b;if(o===0)b=[tr(l,m,.48),tr(u,p,.46),tr(h,v,.38)];else if(o===1)b=[m,p,v];else if(o===2)b=[x,E,w];else{const S=(o-2)/7,R=S*Zl*.5,M=U2(R),y=jl(R);b=[x*M,tr(E,7,1-M)+g*62*M*y,tr(w,-209,y)]}a.push(n.length),n.push(b),e.push(e[As[c]]*(o===0?.58:o===1?.15:0))}for(let c=0;c<i;c++){const l=(c+1)%i;t.push(s[c],s[l],a[c],a[c],s[l],a[l])}s=a}const r=n.length;n.push([0,7,-209]),e.push(0);for(let o=0;o<i;o++)t.push(s[o],s[(o+1)%i],r)}function B2(n,t,e,i){const s=new Map,r=[],o=[],a=n.length;function c(h,d,f){const g=Oa(h,d)*a+Ju(h,d);if(s.has(g)){const m=s.get(g);return r[m][3]=f,a+m}const _=r.length;return r.push([h,d,f,f]),s.set(g,_),a+_}for(let h=0;h<t.length;h+=3){const d=t[h],f=t[h+1],g=t[h+2],_=c(d,f,g),m=c(f,g,d),p=c(g,d,f);o.push(d,_,p,_,f,m,p,m,g,_,m,p)}for(const h of r){const[d,f]=h,g=n[d],_=n[f],m=g.map((E,w)=>(E+_[w])/2),[p,v]=m,x=Math.hypot(g[0]-_[0],g[1]-_[1],g[2]-_[2]);h.push(Oa(.075,x*.00155)*(ws(p)<140&&v>-240&&v<45?.36:1)),n.push(m),i.push(i[d].map((E,w)=>(E+i[f][w])*.5)),e.push((e[d]+e[f])/2)}const l=new Float32Array(n.flat());function u(){for(let h=0;h<r.length;h++){const d=r[h],f=d[0]*3,g=d[1]*3,_=d[2]*3,m=d[3]*3,p=d[4];for(let v=0;v<3;v++)l[(h+a)*3+v]=(l[f+v]+l[g+v])*(.5-p)+(l[_+v]+l[m+v])*p}}return u(),{coords:l,index:o,update:u}}function z2(n){return new Qn({side:Oe,uniforms:{atlas:{value:Ar[+n]},skinTone:{value:new Ot(n?12876893:13210743)},blush:{value:0},ready:{value:Ar[+n]?1:0}},vertexShader:`
      attribute vec2 pigment;
      varying vec2 vUv,vPigment;
      varying vec3 vN,vEye,vL;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        vUv=uv;
        vPigment=pigment;
        vN=normalMatrix*normal;
        vL=mat3(viewMatrix)*normalize(vec3(-.6,1.,.86));
        vEye=-p.xyz;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      uniform sampler2D atlas;
      uniform vec3 skinTone;
      uniform float blush,ready;
      varying vec2 vUv,vPigment;
      varying vec3 vN,vEye,vL;
      void main(){
        vec3 n=normalize(vN),v=normalize(vEye);
        vec3 c=mix(skinTone,texture2D(atlas,vUv).rgb,vPigment.x*ready);
        c=mix(c,vec3(.87,.108,.09),blush*vPigment.y);
        float facing=clamp(dot(n,v),0.,1.);
        float soft=clamp(dot(n,vL)*.5+.5,0.,1.);
        float rim=pow(1.-facing,3.)*(.28+.72*soft);
        float gloss=pow(max(0.,dot(n,normalize(vL+v))),19.)*.029;
        c*=vec3(.674,.643,.62)+soft*vec3(.47,.51,.535);
        c+=vec3(1.,.86,.76)*(gloss*.68+rim*.054);
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function G2(n,t){const e=t?b2:E2,i=e.map(v=>v.slice()),s=$u.tri.slice(),r=i.map(([v,x])=>Cn((198-ws(v))/40)*Cn((312+x)/31)*Cn((164-x)/55));O2(i,s,r);const o=i.map((v,x)=>x<e.length?v:e[As[(x-e.length)%As.length]]),a=B2(i,s,r,o),c=new me,l=new tn(a.coords,3),u=[],h=[];for(let v=0;v<i.length;v++){const[x,E]=i[v],[w,b]=o[v];u.push((255.5+w*(1.06+.12*(w/200)**2))/512,1-(180.5-b*.995)/512),h.push(r[v],rn((ws(x)-122)/59)*rn((E+89)/45))}l.setUsage(Va),c.setAttribute("position",l),c.setAttribute("uv",new Wt(u,2)),c.setAttribute("pigment",new Wt(h,2)),c.setIndex(a.index),c.boundingSphere=new Vs(new F(0,-22,15),362);const d=z2(t);Ar[+t]||Ku.then(()=>{d.uniforms.atlas.value=Ar[+t],d.uniforms.ready.value=1});const f=new ye(c,d);f.name="Facial rig",f.castShadow=!0,n.add(f);const g=new Float32Array(e.length);for(const[v,x]of[N2,F2])for(let E=1;E<v.length-1;E++){const w=e[v[E]][1]-e[x[E]][1];g[v[E]]=w*.68,g[x[E]]=-w*.32}const _=new Float32Array(e.length);for(let v=1;v<er[0].length-1;v++){const x=er[0][v],E=er[1][v];_[x]=(e[E][1]-e[x][1])*.43,_[E]=(e[x][1]-e[E][1])*.57}if(t)for(const[v,x]of[[[183,42,41,38,12,268,271,272,407],-.39],[[184,74,73,72,11,302,303,304,408],-.34],[[185,40,39,37,0,267,269,270,409],-.28],[[96,89,179,86,15,316,403,319,325],.52],[[77,90,180,85,16,315,404,320,307],.44],[[146,91,181,84,17,314,405,321,375],.35]])v.forEach((E,w)=>{const b=e[er[0][w+1]][1]-e[er[1][w+1]][1];_[E]=x*b});const m=e.map(([v,x,E],w)=>{const b=ws(v),S=v>0?1:-1,R=rn(v/148)*Cn((-x-152)/85)*Cn((E-80)/65),M=rn(I2(v/(t?105:66),2))*rn((x-(t?-181:-195))/41),y=rn((b-(t?101:55))/(t?42:33))*rn((x+(t?159:194))/37),C=rn((b-118)/59)*rn((x+105)/54),U=rn((b-91)/64)*rn((x-55)/27),B=rn((b-88)/36)*rn(x/14);return{jaw:R,lip:M,corners:y,cheek:C,brow:U,orbit:B,s:S}});let p="";return v=>{const x=Object.values(v).map(Y=>Math.round(Y*55)).join(",");if(x===p)return;p=x;const{shock:E,smug:w,shy:b,laugh:S,happy:R,sad:M,cold:y,talk:C,pout:U,evil:B,flick:L,wink:I,blink:O}=v,V=Cn(.43*R+.83*B+.58*S),k=t?Cn(.31+.54*y+.36*b+.28*M-.31*V-.32*C-.26*E):0,H=E*.85+C*.62+S*.46;d.uniforms.blush.value=.32*b+.12*R;for(let Y=0;Y<e.length;Y++){const[q,ut,W]=e[Y],{s:X,jaw:ot,lip:nt,corners:lt,cheek:yt,brow:St,orbit:Mt}=m[Y],Pt=Cn(O+I*(X>0?1:0)+.73*S+.21*b+.1*w+.06*B),D=X>0?w:-.19*w,et=V*(X>0?.49:1),j=et+D,it=14*E+X*10*L+(X>0?17:-4)*w+B*X*8+M*(91-ws(q))*.26-6*y,J=X*yt*V*2.8+lt*X*(6*j-6*y-6*k)-nt*q*(.19*U+.12*E)+Mt*v.look*.22,Et=g[Y]*(E*.71-Pt)+St*it+yt*(V*7+D*5)+lt*(15*D+9*et-11*k-8*M-3*b)-ot*H*14+_[Y]*k-nt*(3*U+1.8*C),dt=yt*(3*j+3*V)+nt*(18*U+6*E)-lt*5*j-ot*H*4;l.setXYZ(Y,q+J,ut+Et,W+dt)}a.update(),l.needsUpdate=!0,c.computeVertexNormals()}}const nr=new F;function dn(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;nr.copy(t),nr[i]=0,nr.normalize();const l=.5*o/(o+a),u=1-nr.angleTo(n)/c;return Math.sign(nr[e])===1?u*l:a/(o+a)+l+l*(1-u)}class H2 extends Ei{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new F,c=new F,l=new F(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,f=u.length/6,g=new F,_=.5/s;for(let m=0,p=0;m<u.length;m+=3,p+=2)switch(a.fromArray(u,m),c.copy(a),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),u[m+0]=l.x*Math.sign(a.x)+c.x*r,u[m+1]=l.y*Math.sign(a.y)+c.y*r,u[m+2]=l.z*Math.sign(a.z)+c.z*r,h[m+0]=c.x,h[m+1]=c.y,h[m+2]=c.z,Math.floor(m/f)){case 0:g.set(1,0,0),d[p+0]=dn(g,c,"z","y",r,i),d[p+1]=1-dn(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),d[p+0]=1-dn(g,c,"z","y",r,i),d[p+1]=1-dn(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),d[p+0]=1-dn(g,c,"x","z",r,t),d[p+1]=dn(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),d[p+0]=1-dn(g,c,"x","z",r,t),d[p+1]=1-dn(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),d[p+0]=1-dn(g,c,"x","y",r,t),d[p+1]=1-dn(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),d[p+0]=dn(g,c,"x","y",r,t),d[p+1]=1-dn(g,c,"y","x",r,e);break}}}const{PI:ic,sin:an,cos:Pn,pow:pr,abs:$l,max:Qu,min:k2,exp:V2,acos:W2}=Math,mr=2*ic,Rr=n=>k2(1,Qu(0,n)),ir=(n,t,e)=>n+(t-n)*e,Ln=n=>V2(-n*n),Pi=n=>Rr(n)**2*(3-2*Rr(n)),Cr=(n,t,e)=>new F(n,t,e),sc=n=>new Ot(n);function th(n){return()=>(n=n*16807%2147483647)/2147483647}const Ba=[[2,472],[480,746],[754,1021]];let Li;function X2(){if(Li)return Li;const n=document.createElement("canvas");n.width=n.height=1024;const t=n.getContext("2d"),e=th(7919);t.lineCap="round";for(let i=0;i<Ba.length;i++){const[s,r]=Ba[i],o=r-s;if(t.save(),t.beginPath(),t.rect(s-1,0,o+3,1024),t.clip(),i===0)t.fillStyle="#1a1819",t.fillRect(s-2,0,o+4,1024);else if(i===1){const c=t.createLinearGradient(0,0,0,1024);c.addColorStop(0,"#261b1700"),c.addColorStop(.06,"#251b1740"),c.addColorStop(.155,"#151113"),c.addColorStop(1,"#151416"),t.fillStyle=c,t.fillRect(s,0,o,1024)}const a=i===0?2200:i===1?710:148;for(let c=0;c<a;c++){const l=i===2,u=e(),h=s+o*u,d=l?1.3+e()*2:.44+e()*1.04,f=(e()-.5)*(l?59:12),g=i===0?-50:i===1?43+e()*67:-10,_=l?890+e()*134:1100,m=e(),p=m<.26?6:m<.91?16+e()*21:45+e()*30,v=p>40,x="rgb("+Math.round(p*(v?.93:1.02))+","+Math.round(p)+","+Math.round(p*1.08)+")",E=l?.65:.3;if(t.globalAlpha=l?.75+e()*.22:.21+e()*.65,t.strokeStyle=x,t.lineWidth=d,t.beginPath(),t.moveTo(h,g),t.bezierCurveTo(h+f,g+330,h-f*.3,_-300,h+f*E,_),t.stroke(),v){const w=90+e()*720;t.globalAlpha=.11+e()*.22,t.lineWidth=d*.67,t.strokeStyle="#c9cec9",t.beginPath(),t.moveTo(h+f*.2,w),t.lineTo(h+f*.25,w+18+e()*135),t.stroke()}}if(i===2){t.globalCompositeOperation="destination-in",t.globalAlpha=1;const c=t.createLinearGradient(0,0,0,1024);for(const[u,h]of[[0,0],[.12,.66],[.25,1],[.69,.93],[.93,.46],[1,0]])c.addColorStop(u,"rgba(0,0,0,"+h+")");t.fillStyle=c,t.fillRect(s-1,0,o+3,1024);const l=t.createLinearGradient(s,0,r,0);for(const[u,h]of[[0,0],[.18,.82],[.48,1],[.84,.82],[1,0]])l.addColorStop(u,"rgba(0,0,0,"+h+")");t.fillStyle=l,t.fillRect(s-1,0,o+3,1024)}t.restore()}return Li=new Za(n),Li.colorSpace=xe,Li.anisotropy=2,Li.name="Combed hair",Li}function ho(n,t,e,i,s,r=!1){const o=new Ur(t.map(d=>Cr(...d))),a=r?12:15,c=r?7:10,l=[];let u;for(let d=0;d<=a;d++){const f=d/a,g=o.getPoint(f),_=o.getTangent(f),m=_.clone().cross(g.clone().sub(Cr(0,8,-12))).normalize();u&&m.dot(u)<0&&m.negate(),u=m.clone();const p=m.clone().cross(_).normalize(),v=pr(Qu(1e-4,an(ic*pr(f,.78))),.63);l.push([g,m.multiplyScalar(e*v),p.multiplyScalar(i*v)])}const h=.42+.087*an(s*3.07);n(c,a,(d,f)=>{const[g,_,m]=l[Math.round(f*a)],p=mr*d;return g.clone().addScaledVector(_,an(p)).addScaledVector(m,Pn(p))},(d,f)=>{const g=Rr(Pn(mr*d)),_=f-h-.06*an(mr*d),m=.59*Ln(_/.21)+.54*Ln((_-.04)/.08)+.14*an(s*2.8);return sc(16316156).multiplyScalar((r?.61:.83)*(.45+g*(.56+m)))},0,s*.18)}function Ta(n,t,e,i){const s=new Ur(t.map(c=>Cr(...c))),r=t.length*2+1,o=[];let a;for(let c=0;c<=r;c++){const l=c/r,u=s.getPoint(l),h=s.getTangent(l).cross(u.clone().sub(Cr(0,6,-22))).normalize();a&&h.dot(a)<0&&h.negate(),a=h.clone();const d=e*(.46+.74*an(ic*l))*(1-.88*l*l);o.push([u,h.multiplyScalar(d)])}n(1,r,(c,l)=>{const[u,h]=o[Math.round(l*r)];return u.clone().addScaledVector(h,2*c-1)},(c,l)=>sc(16513006).multiplyScalar(.83+.35*Ln((l-.46)/.15)),2,i)}const q2=[[[[-57,241,-8],[-117,218,-25],[-162,166,-56],[-175,119,-87]],45,18],[[[-103,236,41],[-130,214,57],[-162,181,38],[-190,124,-24]],39,18],[[[-111,136,146],[-135,166,145],[-153,181,102],[-158,183,19],[-151,159,-82]],39,22],[[[-139,113,147],[-130,148,165],[-106,178,155],[-68,214,127],[-51,219,93]],22,15],[[[-117,139,155],[-153,147,145],[-181,126,116],[-200,59,92]],23,15],[[[-122,146,103],[-84,227,70],[8,262,5],[114,230,-62],[176,152,-108]],62,26],[[[-118,158,116],[-61,233,113],[55,244,69],[146,201,18],[215,93,-46]],66,23],[[[-115,157,118],[-74,211,144],[40,230,114],[164,170,81],[221,76,-4]],58,20],[[[-120,144,123],[-83,193,166],[25,206,156],[158,164,100],[216,66,13]],50,19],[[[-124,124,126],[-88,176,161],[8,186,176],[125,164,130],[205,79,68]],37,15],[[[-126,115,123],[-93,158,161],[6,170,181],[117,153,143],[188,95,105]],23,10],[[[-127,112,125],[-100,150,160],[-21,167,179],[85,160,152],[144,134,132]],13,8],[[[-124,176,52],[-154,185,72],[-203,130,42],[-219,40,-17]],48,21],[[[-114,166,100],[-150,165,110],[-190,120,91],[-213,40,33]],40,18],[[[-119,149,133],[-150,146,137],[-183,96,112],[-200,19,69]],26,10],[[[-124,127,133],[-147,130,137],[-170,95,120],[-188,42,101]],15,8]],Y2=[[[[81,181,82],[27,208,116],[-83,183,135],[-173,120,98],[-214,48,36]],47,16],[[[87,166,105],[47,187,142],[-52,172,163],[-154,117,120],[-204,46,74]],40,16],[[[86,162,119],[32,168,167],[-53,156,178],[-140,107,147],[-183,38,105]],30,12],[[[84,160,130],[49,159,163],[-40,151,180],[-136,105,151],[-178,51,123]],19,10],[[[87,165,113],[131,172,112],[181,116,90],[215,32,28]],40,17],[[[82,164,128],[113,153,147],[171,96,112],[197,15,77]],29,13],[[[76,163,133],[101,141,151],[146,109,135],[179,54,116]],14,8]],j2=[[[-130,136,148],[-133,170,164],[-115,197,147],[-65,228,134]],[[-123,132,149],[-154,161,152],[-191,115,119],[-212,54,61]],[[-123,123,128],[-102,190,164],[16,211,170],[137,172,133],[205,96,75]],[[-118,140,142],[-88,201,168],[22,229,136],[152,198,66],[214,115,8]],[[-121,149,105],[-89,236,127],[36,259,96],[156,209,64],[209,139,18]],[[-119,162,77],[-72,242,82],[25,273,40],[176,193,7]],[[-122,134,127],[-165,173,115],[-211,114,80],[-228,37,18]],[[-129,136,135],[-162,142,144],[-205,69,107],[-216,25,62]],[[-126,114,131],[-93,158,175],[-18,161,187],[91,160,170],[156,126,125]],[[-131,128,119],[-84,150,166],[-4,160,189],[71,154,172]],[[31,164,179],[120,143,161],[178,108,113],[209,24,71]]],Z2=[[[90,154,137],[35,154,179],[-55,146,190],[-152,90,157],[-189,23,101]],[[74,157,137],[17,148,184],[-50,143,188],[-133,107,163],[-164,60,128]],[[63,156,141],[3,144,184],[-64,133,190],[-141,90,149]],[[65,153,146],[19,141,180],[-56,125,187],[-123,76,144]],[[81,161,117],[39,177,168],[-71,166,181],[-173,121,124],[-215,28,63]],[[77,161,132],[106,149,165],[157,93,147],[192,27,98]],[[81,161,141],[96,138,165],[140,106,155],[175,58,126]],[[73,159,149],[84,139,168],[114,112,166],[159,81,143]],[[75,164,127],[141,156,143],[194,103,110],[218,42,46]],[[61,164,141],[32,157,163],[4,141,174],[-68,135,176]]];function $2(n,t,e){const i=new e,s=[],r=th(n?12321:1232);function o(u,h,d,f,g=0,_=0){i.grid(u,h,(x,E)=>{const w=d(x,E);if(!n){const b=Pi((w.y+8)/145);w.x*=1+.063*Pi((w.y+54)/156),w.y+=b*(25+5*Pi((w.y-122)/115)),w.z-=b*5}return w},f);const[m,p]=Ba[g],v=g===0?.08+.025*an(_):.01;for(let x=0;x<=h;x++)for(let E=0;E<=u;E++){const b=x/h,S=g===1?1-$l(E*10/u%2-1):E/u,R=ir(v,1-v,S);s.push(ir(m,p,R)/1024,1-b)}}function a(u){const h=$l(u),d=n?.48:-.63,f=151-24*pr(h,1.58)-4*Ln(u/.23),g=Pi((h-.64)/.67);return ir(f,n?-76:-38,g)-(n?144:181)*pr(Pi((h-1.41)/1.29),.315)+5*Ln((u-d)/.16)+2.6*an(u*19)+1.6*an(u*47)}function c(u,h){const d=a(u),f=ir(W2((d-16)/250),0,h),g=16+250*Pn(f),_=Ln((Pn(f)-.55)/.29),m=(1-Pi(h/.16))*Rr(Pn(u)*1.4),p=an(f)*(218+6*_-6*m),v=an(f)*(222+15*_-17*m),x=n?0:Ln((u+.92)/.65)*Ln((g-186)/44),E=Ln((g+176)/79)*Pi((-Pn(u)+.06)/.6);return Cr(an(u)*(p+21*x+23*E),g,-12+Pn(u)*(v+36*x+20*E))}o(110,17,(u,h)=>c((u-.5)*mr,h),(u,h)=>sc(15130328).multiplyScalar(.7+.23*Ln((h-.45)/.22)),1);for(let u=0;u<16;u++){const h=1.26+u*(mr-2.52)/15,d=(p,v,x=0)=>[an(h+x)*p,v,-13+Pn(h+x)*p],f=Pn(u*3.5)*9,g=pr(Rr(-Pn(h)*1.17),.49),_=n?-.27:.31,m=[d(55,254,_*2),d(186,166,_),d(223,49,_*.19),d(202,-43-78*g+f,-_*.18),d(119-21*g,-78-142*g+f,-_*.43)];ho(o,m,41+u%3*3,9+u%3,u,!0)}for(const u of[-1,1]){const h=n?-54:-18;ho(o,[[u*139,138,111],[u*182,104,108],[u*197,31,88],[u*201,h,57]],32,14,3),ho(o,[[u*146,122,124],[u*175,87,121],[u*189,27,104],[u*188,h+3,91]],18,8,2);for(let d=0;d<13;d++){const f=r(),g=18*r();Ta(o,[[u*(124+24*f),131,128],[u*(166+21*f),95,135-27*f],[u*(184+28*f),19+g,117-41*f],[u*(190+17*f),h-g,92-32*f]],2.5+r()*4,d)}}for(const[u,[h,d,f]]of(n?Y2:q2).entries())ho(o,h,d,f,u);for(const[u,h]of(n?Z2:j2).entries())for(let d=0;d<8;d++){const f=19*(r()-.5),g=16*(r()-.5),_=h.map(([m,p,v])=>[m+f+5*r(),p+g+6*r(),v+9*r()-5]);Ta(o,_,d<2?5:1.4+r()*3,u)}for(let u=0;u<56;u++){const h=ir(-1.29,1.29,(u+r())/56),d=h<(n?.52:-.66)?-1:1,f=(.08+.14*r())*d,g=c(h,.023+r()*.033),_=c(h+f*.32,.085),m=c(h+f,.192),p=c(h+f*1.6,.31);_.z+=9*r(),Ta(o,[g,_,m,p].map(v=>v.toArray()),1.8+2*r(),u)}const l=i.build(t,"Natural side part",new Yi({vertexColors:!0,map:X2(),roughness:.68,metalness:0,alphaTest:.28,alphaToCoverage:!0,side:Oe}));return l.geometry.setAttribute("uv",new Wt(s,2)),l}function J2(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new me;let l=0;for(let u=0;u<n.length;++u){const h=n[u];let d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(e){let u=0;const h=[];for(let d=0;d<n.length;++d){const f=n[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=n[d].attributes.position.count}c.setIndex(h)}for(const u in r){const h=Jl(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){const f=[];for(let _=0;_<o[u].length;++_)f.push(o[u][_][d]);const g=Jl(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Jl(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){const u=n[l];if(u.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.array.length}const o=new t(r);let a=0;for(let l=0;l<n.length;++l)o.set(n[l].array,a),a+=n[l].array.length;const c=new tn(o,e,i);return s!==void 0&&(c.gpuType=s),c}const Fo=(n=0,t=0,e=0)=>new F(n,t,e),{sin:_e,cos:Is,max:ui,min:K2,abs:Pr,PI:Hs,exp:eh,pow:gr}=Math,Zn=Hs*2,fo=(n,t,e)=>n+(t-n)*e,we=n=>K2(1,ui(0,n)),nh=n=>eh(-n*n),Le=n=>new Ot(n),Q2=()=>new Yi({vertexColors:!0,roughness:.78,side:Oe});class ji{constructor(){this.parts=[]}add(t,e){const{position:i}=t.attributes,s=new Float32Array(3*i.count),r=typeof e!="function"&&Le(e);for(let o=0;o<i.count;o++)(r||e(i.getX(o),i.getY(o),i.getZ(o),o)).toArray(s,o*3);return t.deleteAttribute("uv"),t.setAttribute("color",new tn(s,3)),this.parts.push(t),t}grid(t,e,i,s){const r=[],o=[],a=[];for(let l=0;l<=e;l++)for(let u=0;u<=t;u++){const h=u/t,d=l/e,f=l*(t+1)+u,g=f+t+1;r.push(i(h,d)),a.push(typeof s=="function"?s(h,d):Le(s)),u<t&&l<e&&o.push(f,f+1,g,g,f+1,g+1)}const c=new me().setFromPoints(r);return c.setIndex(o),c.computeVertexNormals(),this.add(c,(l,u,h,d)=>a[d])}ball(t,e,i,s,r,o,a,c=0,l=10){this.add(new Si(1,l,Math.max(5,Math.round(.7*l))).scale(s,r,o).rotateZ(c).translate(t,e,i),a)}path(t,e,i,s=12,r=6,o=!1){const a=new Ur(t.map(c=>Fo(...c)),o);return this.add(new Nr(a,s,e,r,o),i)}build(t,e,i=Q2()){const s=J2(this.parts),r=new ye(s,i);return r.name=e,r.castShadow=!0,t.add(r),this.parts.length=0,r}}const Rs=16760133,tg=14843947,Yn=16772504,eg=9715746;function ng(n,t){const e=new ji,i=[];for(const r of[-1,1]){if(!n){e.ball(r*203,-36,-8,38,57,28,13012849,-r*.19,16),e.ball(r*214,-32,12,19,36,10,9981495,-r*.12),e.ball(r*210,-46,20,11,20,8,13406068,-r*.69),e.path([[199*r,-8,20],[225*r,-4,16],[227*r,-26,22],[216*r,-48,23]],4,14392705);continue}const o=(c,l)=>{const u=Zn*c,h=171+281*l,d=78*gr(ui(1e-4,1-l),.8)*(.84+.44*_e(l*Hs)),f=-42+103*l+14*_e(2*Hs*(l-.46)),g=4-44*l+29*Is(u)*gr(1-l,.55),_=34*gr(ui(0,1-l),.8)*nh((Pr(_e(u))-.74)/.21)*ui(0,Is(u));return Fo(r*h,f+d*_e(u),g+_)};e.grid(20,14,o,(c,l)=>{const u=Pr(_e(c*Zn)),h=we((u-.24)*1.73),d=Le(7843129).lerp(Le(14870123),we(.1+.49*l+.22*_e(Zn*c)));return Le(8418603).lerp(Le(16763466),l).lerp(d,Is(Zn*c)>0?h:1)});const a=[];for(let c=0;c<=10;c++)a.push(o(.157,.04+c*.085).toArray());e.path(a,4,16768373,16);for(let c=0;c<2;c++){const l=new ji,u=o(.88,c===0?.283:.45),h=c===0?26:19;l.ball(0,0,0,8,8,7,Yn),l.ball(0,0,5,5,5,5,c?16763208:10749234),l.add(new ki(h,c===0?5.5:4.5,7,18).scale(.83,1,.91).rotateY(.29*r).translate(0,-h,-2),(f,g,_)=>Le(Rs).lerp(Le(Yn),we(.45+.035*f+.03*_)));const d=l.build(t,"Pierced gold");d.position.copy(u),d.position.y+=6,d.userData.anchorY=d.position.y,i.push(d)}}return{outer:e.build(t,"Ears"),rings:i}}function ig(n){const t=new ji,e=new ji;for(const a of[-1,1]){const c=(h,d)=>[a*h,d-20,237-.00152*h*h],l=[[26,36],[97,44],[166,40],[180,26],[174,-38],[159,-54],[87,-59],[45,-49],[34,-29],[21,16]].map(h=>c(...h));e.path(l,3.65,(h,d)=>Le(8933688).lerp(Le(3284512),we(.66+.014*d)),52,8,!0),e.path([[30,32],[83,37],[153,36],[170,32]].map(h=>c(...h)),1.35,14063973,18,6);const u=(h,d)=>{const f=c(h,d);return f[2]+=1,f};e.path([u(131,29),u(151,25),u(158,17)],1.45,16769992,8),e.path([u(154,32),u(161,29),u(165,25)],1,16776435,6),e.path([[20,33],[46,41],[132,42],[184,34]].map(h=>c(...h)),4,4530984,24),e.path([[a*178,10,190],[a*200,13,119],[a*215,10,42],[a*233,-2,-5]],6,3808560,15),e.ball(a*179,10,191,6,6,6,Yn),e.path([[a*183,13,165],[a*188,13,155],[a*192,13,142]],6.6,Rs,5),e.path([[45,-49],[82,-59],[139,-58],[157,-54]].map(([h,d])=>{const f=c(h,d);return f[2]+=3.9,f}),1.3,15906667,16,5),t.grid(18,12,(h,d)=>{const f=16*gr(1.001-d,.74),g=a*(91+6*d-5*d*d),_=-228+49*d;return Fo(g+f*_e(Zn*h),_,165+f*Is(Zn*h)+33*d-6*d*d)},(h,d)=>Le(13263637).lerp(Le(16773035),we(d*1.5+.21))),t.ball(a*91,-228,165,16,6,15,15050810)}e.path([[-23,4,236],[0,6,240],[23,4,236]],5,5779494);const i=t.build(n,"Ivory"),s=e.build(n,"Spectacles");s.castShadow=!1;const r=new yi;for(let a=0;a<=8;a++){const c=a*Hs/4,l=a%2?.21:1,u=_e(c)*l,h=Is(c)*l*1.28;a?r.lineTo(u,h):r.moveTo(u,h)}const o=new ye(new wr(r),new Fn({color:16776151,side:Oe,depthWrite:!1,transparent:!0}));return o.name="Glint",o.position.set(158,16,213),s.add(o),{frames:s,pin:o,ivory:i}}function sg(n){const t=new In;t.name="Coronet",t.position.set(0,.196,.009),t.rotation.set(-.048,.06,.137),t.scale.setScalar(.001),n.add(t);const e=new ji,i=new ji,s=183;function r(l,u,h){return Fo(_e(l)*h,u,Is(l)*h)}function o(l,u,h,d){e.add(new Ir(h,h,u-l,56,1,!0).translate(0,(l+u)/2,0),d)}function a(l,u,h,d){e.add(new ki(u,h,7,56).rotateX(Hs/2).translate(0,l,0),d)}o(0,48,s,eg),o(10,36,s+1,11817257),a(1,s,7.5,Rs),a(8,s+4,3.4,Yn),a(39,s,8,tg),a(43,s+3,3.7,Yn);for(let l=0;l<48;l++){const u=Zn*l/48,h=r(u,23,s+4);e.ball(...h.toArray(),6,6,6,l%3===0?Rs:Yn,0,6)}const c=8;for(let l=0;l<c;l++){const u=l*Zn/c,h=Hs/c,d=l===0?193:l%2===0?149:127,f=l===0?105:l%2===0?94:85,g=l===0?36:22,_=(b,S)=>{const R=(2*b-1)*h,M=43+S*((d-43)*gr(1-Pr(2*b-1),2)+12);return r(u+R,M,s+(M-43)*.165)};e.grid(16,3,_,(b,S)=>Le(14447649).lerp(Le(16762450),.28+.48*S+.22*_e(Zn*b)));const m=[];for(let b=0;b<=16;b++)m.push(_(b/16,1).toArray());e.path(m,6.3,Rs,24,7),e.ball(..._(.5,1).toArray(),12,12,12,Yn);const p=r(u,f,s+15),v=new ki(g+6,6.8,7,20);v.scale(1,1.31,1).rotateX(.15).rotateY(u).translate(...p.toArray()),e.add(v,Rs);const x=new ki(g+1,2.5,5,20);x.scale(1,1.31,1).rotateX(.15).rotateY(u).translate(...r(u,f,s+20).toArray()),e.add(x,Yn),i.add(new Si(g,10,7).scale(1,1.29,.65).rotateX(.15).rotateY(u).translate(...r(u,f,s+18).toArray()),(b,S,R)=>Le(8717859).lerp(Le(16717882),we(.5+(S-f)/g)));const E=r(u-.07,f+g*.6,s+18+g*.58);e.ball(...E.toArray(),4,6,4,16776934,0,6);const w=r(u+h,63,s+2);e.ball(...w.toArray(),9,12,9,Yn,0,7)}return e.build(t,"Filigree",new Yi({vertexColors:!0,side:Oe,roughness:.39,metalness:.18})),i.build(t,"Rubies",new Yi({vertexColors:!0,flatShading:!0,roughness:.23,metalness:.05})),t}function rg(n=!1){const t=new In;t.name=n?"Regent":"Suitor";const e=new In;e.scale.setScalar(.001),t.scale.setScalar(.89),t.position.z=-.009,t.add(e);const i=G2(e,n),s=$2(n,e,ji),{outer:r,rings:o}=ng(n,e),a=r.geometry.attributes.color,c=Le(16733256),l=n?a.array.slice():null;let u=0;const h=n?ig(e):null,d=n?sg(t):null;let f=-1;const g={blink:0,shock:0,smug:0,shy:0,laugh:0,happy:0,sad:0,cold:0,look:0,wink:0,talk:0,pout:0,evil:0,flick:0};function _(m,p="idle",v=!1,x=1,E={}){const w=f<0?1:we(m-f);f=m;const{stride:b=0,pace:S=0,run:R=0}=E,M=m+(n?.813:0),y=1-eh(-w*13),C=(...H)=>H.includes(p)?we(x):0,U=(H,Y)=>{g[H]=fo(g[H],Y,y)},B=E.elapsed??M,L=C("laugh"),I=n?0:C("smug","pose"),O=(H,Y)=>nh((B-H)/Y);U("flick",(O(.16,.075)-O(.36,.07)+.65*O(1.16,.095))*I),U("evil",n?C("grin")*(.32+.68*we((B-.17)/.36)):0),U("shock",C("shock")),U("shy",C("shy","love")),U("smug",ui(C("smug","pose","collar"),n?0:.045*C("idle"))),U("sad",C("sad","bow")),U("laugh",L),U("cold",C("cold","glasses")),U("happy",ui(.65*C("grin","love","laugh","wave"),.24*C("pose"))),U("wink",ui(C("wave")*we(.12+2*_e(M*4)),I*we((B-.47)*19)*we((.95-B)*23))),U("pout",n?0:ui(C("collar"),C("pose")*we((B-.4)*9)*we((1.22-B)*12))),g.blink=we((.092-Pr(M%3.95-2.17))/.068),g.look=Math.round((n?-6:8)*(.58+.42*Math.tanh(_e(M*1.67)*7))+11*g.smug-7*g.shy-8*g.evil);const V=Math.floor(M*24)/24;g.talk=v?Math.round((.55+.26*_e(24*V)+.19*_e(38*V))*8)/8:0,i(g);const k=_e(b)*S*(1+.5*R);if(s.rotation.set(.011*_e(2*M)+.029*k,0,.011*k),n){const H=we(g.shy+.44*g.happy+.3*g.shock),Y=Math.round(H*20);if(u!==Y){u=Y;const nt=r.geometry.attributes.position;for(let lt=0;lt<nt.count;lt++){const yt=Y*.047*we((Pr(nt.getX(lt))-200)/182);a.setXYZ(lt,fo(l[3*lt],c.r,yt),fo(l[3*lt+1],c.g,yt),fo(l[3*lt+2],c.b,yt))}a.needsUpdate=!0}const q=(O(.63,.085)+.7*O(.88,.09))*g.evil;r.scale.y=1+.038*_e(M*4)+.2*g.shock-.08*g.shy+.2*q,o.forEach((nt,lt)=>{nt.position.y=nt.userData.anchorY*r.scale.y,nt.rotation.x=.09*_e(M*4+lt)+.34*k,nt.rotation.z=.05*_e(M*3+lt)+.11*k});const{frames:ut,pin:W,ivory:X}=h;X.position.y=3*g.evil-5*g.talk-7*g.shock,X.position.z=-2*g.talk+3*g.evil,ut.position.y=C("glasses")*(8+6*_e(5*M));const ot=g.evil*O(.69,.14)+C("glasses")*O(.5,.12);W.visible=ot>.025,W.visible&&(W.scale.setScalar(32*ot),W.rotation.z=(B-.69)*3+.2,W.material.opacity=we(2*ot))}}return _(0),{root:t,update:_,crown:d}}const{sin:kt,cos:Kt,PI:xn,abs:Ns,max:vi,min:To,sqrt:og}=Math,Oo=2*xn,ve=(n=0,t=0,e=0)=>new F(n,t,e),oi=n=>ve(...n),Be=n=>To(1,vi(0,n)),Pe=(n,t,e)=>n+(t-n)*e,Kl=(n,t)=>Math.sign(n)*Math.pow(Ns(n),t),wo=ve(0,-1,0),Fe=[-1,1],$e=2105400,hi=2437202,Vi=5399942,Cs=16774101,xi=16776184,za=13488875,cn=14228802,Bi=16731995,mn=10097972,rr=6428212,ai=3810112,Lr=5780290,Jt=16759380,on=16770450,Rn=11296562,ag=15141955,cg=new Yi({vertexColors:!0,roughness:.73,metalness:.03,side:Oe});function Je(n,t,e=0,i=0,s=0){const r=new In;return r.position.set(e,i,s),r.name=t,n.add(r),r}class ln{constructor(){this.p=[],this.c=[],this.i=[]}vertex(t,e,i=1){const s=new Ot(e);this.p.push(...t),this.c.push(s.r*i,s.g*i,s.b*i)}grid(t,e,i,s,r){const o=this.p.length/3,a=i?t:t+1;for(let c=0;c<=e;c++)for(let l=0;l<a;l++){const u=o+c*a+l,h=o+c*a+(l+1)%a,[d,f,g,_=1]=s(l/t,c/e,c);this.vertex([d,f,g],typeof r=="function"?r(l/t,c/e,c):r,_),c<e&&l<t&&this.i.push(u,h,u+a,h,h+a,u+a)}return this}loft(t,e,i=20,s,r=1){return this.grid(i,e.length-1,!0,(o,a,c)=>{const[l,u,h=u,d=0,f=0,g=1]=e[c],_=o*Oo,m=[f+u*Kl(kt(_),r),l,d+h*Kl(Kt(_),r),g];return s?s(m,_,a,c):m},t)}add(t,e,i,s=[1,1,1],r=[0,0,0]){const o=t.attributes.position,a=this.p.length/3,c=new re().compose(oi(i),new Kn().setFromEuler(new We(...r)),oi(s)),l=ve();for(let h=0;h<o.count;h++)this.vertex(l.fromBufferAttribute(o,h).applyMatrix4(c).toArray(),e);const u=t.index?.count??o.count;for(let h=0;h<u;h++)this.i.push(a+(t.index?t.index.getX(h):h));return t.dispose(),this}ball(t,e,i,s,r=12){return this.add(new Si(1,r,Math.max(5,r>>1)),t,e,i,s)}box(t,e,i,s=.005,r){return this.add(new H2(...i,1,s),t,e,[1,1,1],r)}line(t,e,...i){const s=new Ur(i.map(oi));return this.add(new Nr(s,i.length===2?1:i.length*2,e,5,!1),t,[0,0,0])}band(t,e,i=.004){return this.grid(4,e.length-1,!1,(s,r,o)=>{const[a,c,l,u,h,d]=e[o],f=kt(xn*s);return[Pe(a,u,s),Pe(c,h,s),Pe(l,d,s)+f*i,.78+f*.22]},t)}jewel(t,e,i=ag){const[s,r,o]=t;return this.ball(Rn,[s,r,o],[1.18*e,1.35*e,.48*e]),this.ball(on,[s,r,o+.14*e],[1.08*e,1.25*e,.54*e]),this.ball(i,[s,r,o+.38*e],[.88*e,1.06*e,.57*e]),this.ball(xi,[s-.3*e,r+.42*e,o+.86*e],[.22*e,.29*e,.09*e],void 0,8),this}finish(t,e="Costume"){const i=new me;i.setAttribute("position",new Wt(this.p,3)),i.setAttribute("color",new Wt(this.c,3)),i.setIndex(this.i),i.computeVertexNormals();const s=new ye(i,cg);return s.castShadow=!0,s.name=e,t.add(s),s}}function lg(n){n.box($e,[0,1.165,-.205],[.39,.475,.195],.071),n.box(hi,[0,1.19,-.268],[.37,.398,.11],.055),n.box($e,[0,1.073,-.319],[.331,.198,.085],.035),n.box(3030108,[0,1.068,-.338],[.315,.16,.062],.029),n.line($e,.019,[-.087,1.374,-.192],[-.063,1.442,-.184],[.061,1.442,-.184],[.087,1.374,-.192]),n.line(Vi,.004,[-.152,.956,-.303],[-.178,1.213,-.301],[-.147,1.355,-.3],[0,1.378,-.3],[.147,1.355,-.3],[.178,1.213,-.301],[.152,.956,-.303]),n.line(Jt,.003,[-.14,1.128,-.364],[.142,1.128,-.364]),n.box(Jt,[.104,1.105,-.376],[.015,.053,.009],.004,[0,0,-.2]),n.box(13735001,[0,1.261,-.324],[.15,.101,.012],.009),n.box(Cs,[0,1.261,-.33],[.14,.091,.012],.006);for(const t of Fe)n.line(Rn,.003,[.065*t,1.298,-.337],[0,1.253,-.338]),n.ball(cn,[.011*t,1.25,-.34],[.014,.024,.005],[0,0,-t*.62]),n.box($e,[.189*t,1.06,-.2],[.052,.17,.142],.024),n.box(Vi,[.192*t,1.114,-.2],[.053,.018,.146],.006),n.box(Bi,[.117*t,1.019,-.368],[.04,.017,.005],.002)}function ug(n,t){const e=new ln;e.loft(t,[[1.365,.106,.092],[1.443,.087,.083],[1.49,.086,.084],[1.555,.086,.084],[1.63,.098,.097]],28,([r,o,a],c,l)=>[r,o,a,.8-.32*l-.13*Math.max(0,Math.cos(c))]),e.loft(hi,[[.792,.023,.038],[.831,.117,.089],[.86,.176,.116],[.9,.197,.131],[.94,.197,.138],[.98,.186,.125]],28,void 0,.75),e.loft($e,[[.936,.195,.14],[.94,.199,.144],[.98,.192,.138],[.984,.187,.132]],28,void 0,.74),e.line($e,.0028,[.025,.936,.139],[.025,.897,.131],[.024,.861,.117],[.004,.835,.096]),e.box(Vi,[0,.959,.145],[.091,.052,.012],.005),e.box($e,[0,.959,.152],[.071,.037,.01],.003),e.box(12895964,[.025,.959,.158],[.035,.008,.006],.002);for(const r of Fe)e.box(hi,[r*.116,.957,.125],[.023,.069,.019],.004,[0,r*.42,0]),e.line($e,.004,[r*.126,.932,.112],[r*.176,.889,.082],[r*.192,.873,.045]);e.loft(xi,[[.94,.165,.11],[.98,.181,.122],[.989,.182,.125],[1.015,.194,.134],[1.052,.183,.123],[1.124,.182,.125],[1.224,.213,.15],[1.31,.235,.148],[1.373,.245,.125],[1.408,.21,.105],[1.435,.119,.089],[1.451,.084,.076]],36,([r,o,a],c,l)=>{const h=(.005*kt(9*c+l*1.2)+.003*kt(14*c-l*2))*(1-l*.9);return[r+h*kt(c),o+.008*Kt(4*c+l*3)*(1-l),a+h*Kt(c),.98+h*15]},.92),e.line(za,.003,[0,.984,.128],[0,1.017,.138],[0,1.106,.13],[0,1.237,.154],[0,1.36,.135]);for(const[r,o]of[[1.012,.136],[1.092,.128],[1.18,.145],[1.27,.154]])e.ball(7569066,[0,r,o+.004],[.009,.009,.004]),e.ball(xi,[0,r,o+.007],[.006,.006,.003]);lg(e);for(const r of Fe){const o=[[.182,.958,-.136],[.205,1.008,-.036],[.207,1.065,.05],[.175,1.118,.106],[.147,1.2,.145],[.15,1.301,.143],[.163,1.38,.107],[.165,1.425,.043],[.16,1.429,-.022],[.16,1.401,-.087],[.16,1.329,-.194]],a=o.map(([l,u,h],d)=>[(l-.04)*r,u,h-.014,(l+.04)*r,u,h-.014]),c=o.map(([l,u,h])=>[(l-.04)*r,u,h,(l+.04)*r,u,h]);e.band($e,a),e.band($e,c,.009);for(const l of Fe)e.line(l===r?Vi:hi,.004,...o.map(([u,h,d])=>[u*r+l*.035,h,d+.003]));e.box(9605797,[.152*r,1.191,.154],[.089,.045,.014],.005,[.22,r*.16,r*.14]),e.box($e,[.152*r,1.191,.161],[.069,.025,.012],.003,[.22,r*.16,r*.14]),e.box(Bi,[.151*r,1.16,.149],[.042,.01,.009],.003,[.22,r*.16,r*.14]),e.band(za,[[r*.105,1.319,.153,r*.11,1.319,.154],[r*.03,1.375,.151,r*.142,1.397,.132],[r*.063,1.475,.07,r*.125,1.431,.066]]),e.band(xi,[[r*.104,1.323,.156,r*.107,1.323,.157],[r*.025,1.379,.155,r*.14,1.399,.137],[r*.056,1.47,.081,r*.12,1.435,.074]],.009),e.band(cn,[[0,1.343,.165,r*.012,1.391,.164],[r*.069,1.372,.163,r*.067,1.411,.156],[r*.129,1.394,.143,r*.121,1.432,.117],[r*.141,1.424,.057,r*.126,1.446,.039],[r*.095,1.419,-.074,r*.089,1.456,-.069],[0,1.418,-.098,0,1.446,-.109]],.008),e.line(Bi,.003,[.016*r,1.38,.173],[.084*r,1.397,.166],[.121*r,1.416,.137])}e.ball(mn,[0,1.361,.159],[.049,.049,.036]),e.box(cn,[0,1.364,.181],[.077,.069,.055],.016,[.03,-.1,-.12]),e.line(Bi,.004,[-.033,1.374,.201],[0,1.387,.208],[.034,1.379,.199]),e.finish(n,"Oxford shirt and leather satchel");const i=Je(n,"Neckerchief",0,1.345,.174),s=new ln;return s.band(cn,[[.071,-.361,0,.072,-.361,0],[.012,-.262,.009,.089,-.273,.008],[-.02,-.18,.011,.067,-.179,.01],[-.031,-.099,.013,.042,-.096,.01],[-.023,-.021,.012,.027,-.021,.009],[-.022,.01,.008,.023,.01,.008]],.015),s.line(Bi,.003,[.006,-.004,.031],[.014,-.102,.027],[.045,-.196,.023],[.057,-.277,.016]),s.band(mn,[[-.07,-.227,-.006,-.069,-.226,-.007],[-.082,-.139,-.004,-.034,-.149,-.007],[-.065,-.071,.001,-.006,-.071,.002],[-.029,.012,.002,.021,.005,.002]],.008),s.finish(i,"Twin silk tails"),i}function hg(n,t){const e=new ln;e.loft(t,[[1.245,.102,.086],[1.358,.078,.074],[1.539,.095,.088]]),e.loft(ai,[[.842,.185,.116],[.908,.178,.123],[.974,.157,.113],[1.042,.147,.109],[1.117,.161,.122,.006],[1.182,.193,.147,.012],[1.227,.196,.154,.009],[1.272,.202,.128],[1.312,.18,.105],[1.342,.114,.083],[1.363,.082,.078]],28,([_,m,p],v)=>[_,m,p,.84+.14*Kt(10*v)]),e.band(6764366,[[0,.906,.132,0,.906,.132],[-.071,1.035,.115,.071,1.035,.115],[-.109,1.181,.149,.109,1.181,.149],[-.117,1.22,.161,.117,1.22,.161],[-.069,1.273,.131,.069,1.273,.131]],.016);for(const _ of Fe)e.line(Jt,.006,[0,.932,.128],[.068*_,1.027,.12],[.1*_,1.151,.144],[.12*_,1.226,.152],[.086*_,1.274,.138]),e.line(Rn,.004,[.061*_,.964,.116],[.106*_,1.064,.09],[.144*_,1.159,.111],[.17*_,1.228,.091]),e.line(on,.006,[0,1.092,.139],[.044*_,1.156,.164],[.134*_,1.202,.151],[.155*_,1.239,.137]),e.line(Jt,.004,[0,1.055,.138],[.049*_,1.128,.15],[.075*_,1.153,.153]),e.line(on,.003,[0,1.147,.164],[.022*_,1.187,.178],[0,1.222,.18]);e.loft(Lr,[[.911,.174,.128],[.923,.182,.135],[.99,.167,.124],[.997,.163,.121]],24);for(const[_,m,p]of[[.924,.181,.135],[.985,.169,.126]])e.loft(Jt,[[_-.005,m,p],[_,m+.003,p+.003],[_+.005,m,p]]);e.box(Rn,[0,.952,.136],[.106,.106,.017],.007,[0,0,xn/4]),e.box(Jt,[0,.952,.148],[.09,.09,.012],.005,[0,0,xn/4]),e.box(rr,[0,.952,.158],[.067,.067,.012],.004,[0,0,xn/4]),e.jewel([0,.952,.169],.027),e.jewel([0,1.181,.177],.014,7984590),e.loft((_,m)=>m<.3?mn:cn,[[1.265,.23,.156,.02],[1.273,.26,.168,.018],[1.294,.268,.173,.016],[1.319,.245,.159,.008],[1.337,.213,.143],[1.33,.201,.133],[1.356,.196,.136,-.01],[1.377,.171,.121,-.017],[1.398,.126,.105,-.022],[1.395,.087,.088,-.018],[1.339,.075,.073]],36,([_,m,p],v,x)=>{const E=vi(0,Kt(v)),w=kt(6*v+x*2);return[_,m-.078*E**3*(1-x**1.75)+.018*kt(v*2)*x+.008*w,p+.005*w,.91+.13*w]});for(const _ of Fe){const m=[[0,1.192,.176],[.086*_,1.207,.171],[.168*_,1.243,.143],[.23*_,1.262,.092],[.251*_,1.265,.012],[.222*_,1.271,-.079]];e.line(Jt,.007,...m),e.line(Bi,.004,[0,1.222,.191],[.12*_,1.248,.166],[.209*_,1.285,.124],[.256*_,1.299,.047]);for(let p=0;p<5;p++){const v=p/4;e.ball(on,[_*(.052+.12*v),1.186+v*v*.048,.178-.037*v*v],[.007,.007,.006],void 0,8)}e.ball(Rn,[_*.177,1.26,.141],[.031,.036,.015]),e.ball(Jt,[_*.177,1.26,.15],[.027,.03,.014]),e.ball(rr,[_*.177,1.26,.161],[.02,.022,.008]);for(const p of Fe)e.ball(on,[_*.177,1.26,.169],[.005,.019,.003],[0,0,p*.73],8)}for(const _ of Fe)for(let m=0;m<3;m++)e.ball(m===0?on:Jt,[_*(.051-.006*m),1.229-.019*m,.196],[.012,.042-m*.006,.009],[0,0,-_*(.92+m*.31)],10);e.jewel([0,1.212,.197],.039),e.ball(Cs,[0,1.146,.203],[.009,.016,.008]),e.band(mn,[[-.168,1.264,.123,-.16,1.272,.131],[-.124,1.25,.154,-.132,1.286,.154],[-.06,1.239,.183,-.057,1.294,.162],[.015,1.243,.187,.026,1.308,.153],[.096,1.274,.164,.117,1.326,.133],[.164,1.299,.125,.179,1.333,.105],[.209,1.314,.084,.215,1.325,.078]],.013),e.line(Bi,.004,[-.14,1.28,.151],[-.074,1.289,.169],[0,1.302,.163],[.113,1.322,.138],[.177,1.33,.111]),e.finish(n,"Mantle, embroidered doublet and brooch");const i=Je(n,"Pleated overskirt",0,.928,0),s=new ln,r=([_,m,p],v,x)=>{const E=.72*Kt(10*v)+.28*Kt(20*v),w=(1-x*.91)*E,b=1-.14*Be((x-.84)/.16);return[_*(1+.082*w)*b,m-.022*Kt(10*v)*(1-x*.96)-.038*(1-Kt(v))*(1-x),p*(1+.083*w)*b,1+.31*w]},o=[[-.421,.315,.309],[-.409,.324,.316],[-.382,.316,.305],[-.368,.329,.315],[-.353,.334,.318],[-.346,.335,.319],[-.335,.332,.316],[-.324,.326,.311],[-.299,.317,.296],[-.29,.314,.294],[-.18,.266,.242],[-.07,.209,.167],[-.01,.182,.135],[.022,.168,.117]],a=[Cs,Cs,Cs,mn,Jt,on,ai,ai,Rn,Lr,ai,ai,rr,rr];s.loft((_,m,p)=>a[p],o,80,r);for(const[_,m,p]of[[.009,Jt,.005],[0,mn,.013]])s.band(m,[[0,-.356-_,.363+p,0,-.356-_,.363+p],[-.084-_,-.257,.299+p,.084+_,-.257,.299+p],[-.064-_,-.107,.198+p,.064+_,-.107,.198+p],[-.048-_,0,.14+p,.048+_,0,.14+p]],.018);for(const _ of Fe){s.line(Jt,.005,[0,-.306,.36],[_*.037,-.249,.33],[0,-.166,.273]),s.line(on,.003,[0,-.268,.346],[_*.015,-.24,.327],[0,-.21,.31]);for(let m=0;m<2;m++){const p=_*(m+1)*Oo/10,v=([x,E,w])=>[E*kt(p),x,w*Kt(p)];s.line(Jt,.004,v([-.007,.184,.142]),v([-.125,.254,.212]),v([-.253,.322,.307]),v([-.346,.357,.34])),s.ball(Jt,v([-.303,.35,.33]),[.012,.023,.01],void 0,8)}}const c=s.finish(i,"Layered brocade"),l=c.geometry;l.morphTargetsRelative=!0,l.morphAttributes.position=Fe.map(_=>{const m=l.attributes.position,p=m.clone();for(let v=0;v<m.count;v++){const x=m.getX(v),E=m.getY(v),w=m.getZ(v),b=Be(1.25-3.8*Ns(x-.106*_))*Be((w+.01)/.134),S=Be((-E-.034)/.223)*b;p.setXYZ(v,_*.015*S,.042*S,.214*S)}return p}),c.updateMorphTargets();const u=Je(n,"Windblown cloak",0,1.29,-.008),h=new ln,d=(_,m)=>{const p=2*_-1,v=p*(1.48-.39*m),x=.017*Kt(p*6*xn)+.008*Kt(p*11*xn),E=.249+.234*m+x,w=.156+.29*m+x;return[kt(v)*E,.026-m*(1.063-.211*p*p+.029*Kt(p*5*xn)),-Kt(v)*w-.106*m,.93+x*8]},f=[0,.043,.181,.37,.53,.71,.87,.89,.913,.926,.957,.974,.988,1];h.grid(48,f.length-1,!1,(_,m,p)=>d(_,f[p]),(_,m,p)=>[mn,cn,cn,cn,cn,cn,mn,Jt,mn,mn,mn,Jt,on,mn][p]);for(const _ of Fe){const m=f.map(p=>d((_+1)/2,p).slice(0,3));h.line(Jt,.009,...m);for(let p=1;p<=3;p++){const v=d(.5+_*p/8,.844);h.ball(Jt,v.slice(0,3),[.014,.029,.014],void 0,8)}}function g(_,m,p){const v=p.map(([x,E])=>{const[w,b,S]=d(.5+x,E);return[w,b,S-.014]});h.line(_,m,...v)}for(const _ of Fe){g(Jt,.004,[[0,.41],[_*.053,.429],[_*.098,.409],[_*.128,.323],[_*.135,.264],[_*.069,.31],[0,.233]]),g(on,.003,[[0,.379],[_*.035,.354],[0,.302]]),g(Jt,.004,[[0,.445],[_*.057,.46],[_*.094,.439]]);const[m,p,v]=d(.5+_*.135,.264);h.ball(on,[m,p,v-.015],[.013,.013,.01],void 0,8)}return h.finish(u),{skirt:i,cape:u,skirtMesh:c}}function fg(n,t,e){const i=t?.849:.89,s=t?[.381,.379]:[.403,.398],r=Je(n,"Thigh"),o=Je(n,"Shin"),a=Je(n,"Foot"),[c,l]=s,u=new ln,h=new ln,d=new ln;if(u.loft(t?3482688:hi,[[-c-.054,.004,.006],[-c-.043,.052,.057],[-c,.076,.081],[-c+.027,.079,.083],[-c+.05,.073,.082],[-c+.117,.085,.093],[-.13,.093,.103],[-.084,.096,.103],[-.038,.09,.093],[.002,.083,.082],[.029,.062,.059],[.045,.004,.006]],20,([g,_,m],p,v)=>[g,_+.006*Kt(3*p)*kt(8*v),m,.8+.12*Kt(p)]),t||u.line(Vi,.0025,[e*.095,-.085,0],[e*.093,-.145,0],[e*.081,-.313,0],[e*.076,-c,0]),u.finish(r),t){h.loft(Lr,[[-l-.033,.048,.062],[-l,.056,.068],[-l+.052,.052,.06],[-.259,.06,.068,-.005],[-.184,.071,.084,-.011],[-.132,.078,.087,-.007],[-.049,.071,.076],[.012,.072,.081],[.032,.057,.063],[.04,.015,.017]]),h.loft(rr,[[-.106,.076,.086],[-.077,.087,.09],[-.049,.088,.091]]),h.loft(Jt,[[-.058,.088,.093],[-.043,.092,.095],[-.036,.089,.093]]),h.loft(Rn,[[-.111,.075,.088],[-.102,.079,.091]]);for(const g of Fe)h.line(Jt,.004,[g*.055,-.072,.07],[g*.036,-.141,.071],[g*.023,-.239,.062],[g*.021,-.321,.058]),h.line(Rn,.004,[g*.063,-.129,.049],[g*.054,-.223,.045],[g*.03,-.29,.048]);h.jewel([0,-.083,.093],.019),h.loft(Jt,[[-l+.023,.059,.071],[-l+.038,.058,.07]])}else h.loft(hi,[[-l+.003,.065,.079],[-l+.018,.076,.086],[-l+.033,.077,.086],[-l+.053,.069,.078],[-l+.071,.071,.083],[-l+.093,.068,.077],[-.188,.072,.086,-.007],[-.133,.077,.089,-.012],[-.06,.077,.082,-.004],[-.032,.08,.086],[.004,.076,.082],[.028,.066,.069],[.041,.022,.024]],20,([g,_,m],p,v)=>[g,_+.004*kt(4*p)*Kt(v*13),m,.92+.09*Kt(8*p)]),h.loft($e,[[-l-.002,.071,.082],[-l+.006,.077,.086],[-l+.023,.078,.087]]),h.line(Vi,.0025,[e*.076,0,0],[e*.077,-.12,-.008],[e*.072,-.22,-.005],[e*.07,-.38,0]);h.finish(o);const f=(g,_)=>[g[0]*(1+.13*Kt(_)),g[1],g[2],g[3]];d.loft($e,[[-.1,0,0,.052],[-.1,.064,.137,.052],[-.098,.074,.143,.052],[-.086,.076,.146,.052],[-.078,.074,.141,.052]],24,f,.73);for(let g=0;g<5;g++){const _=-.045+g*.048,m=.036+.009*kt(g*xn/4);d.line(t?Rn:Vi,.003,[-m,-.101,_],[0,-.101,_+.013],[m,-.101,_])}if(d.loft(t?Rn:xi,[[-.089,.075,.144,.052],[-.084,.078,.147,.052],[-.063,.078,.146,.052],[-.056,.073,.142,.052]],24,f,.77),d.loft(t?ai:xi,[[-.067,.074,.143,.052],[-.05,.075,.141,.05],[-.029,.072,.131,.046],[-.016,.069,.117,.036],[-.005,.064,.09,.012],[.025,.064,.075,-.006],[.035,.06,.069,-.007],[.036,.046,.058,-.01]],24,f,.84),d.loft(t?Jt:hi,[[.006,.066,.086,.001],[.025,.067,.085,-.005],[.037,.066,.082,-.005],[.038,.033,.038,-.005]],20),d.line(t?Jt:cn,.005,[-.068,-.036,.111],[-.043,-.023,.137],[0,-.018,.146],[.043,-.023,.137],[.068,-.036,.111]),t)d.jewel([0,-.015,.122],.013),d.ball(Jt,[0,-.057,.184],[.048,.012,.009]);else{for(let g=0;g<3;g++)d.line(hi,.004,[-.039,.006-.008*g,.068+.022*g],[0,.012-.008*g,.074+.022*g],[.039,.006-.008*g,.068+.022*g]);d.line(cn,.008,[.064*e,-.039,-.046],[.076*e,-.043,.039],[.078*e,-.024,.073]),d.box(cn,[0,.019,-.081],[.029,.055,.014],.004)}return d.finish(a),{s:e,thigh:r,shin:o,foot:a,a:c,b:l,hipY:i}}function dg(n,t,e,i){const s=ve(e*(t?.212:.229),t?1.267:1.352,0),r=Je(n,"Upper arm"),o=Je(n,"Forearm"),a=Je(n,"Palm"),c=Je(a,"Fingers",0,-.079,.012),l=Je(a,"Index",0,-.079,.012),u=new ln,h=t?.281:.306,d=t?.257:.266,f=new ln,g=new ln,_=new ln,m=new ln,p=t?ai:i;if(f.loft(p,[[-h-.045,.007,.008],[-h-.034,.039,.044],[-h,.056,.06],[-h+.05,.06,.064],[-.139,.068,.077],[-.09,.07,.079],[0,.064,.063],[.019,.015,.018]],16),t){f.ball(ai,[0,.005,0],[.084,.09,.095]),f.loft(5518147,[[-.168,.078,.085],[-.161,.084,.09],[-.096,.078,.087],[-.046,.084,.091],[0,.075,.078],[.039,.032,.036]],20),f.loft(Jt,[[-.171,.079,.086],[-.166,.085,.091],[-.155,.085,.091]]);const E=([w,b,S],R,M)=>[w+.008*e,b-.032*vi(0,e*kt(R))*(1-M),S,.91+.18*Kt(8*R)];f.loft(Lr,[[-.093,.101,.119],[-.08,.105,.12],[-.048,.104,.119],[.016,.094,.11],[.052,.068,.079],[.067,.037,.055],[.075,0,0]],24,E),f.loft(Jt,[[-.097,.104,.12],[-.09,.107,.121],[-.081,.106,.12]],24,(w,b)=>E(w,b,0)),f.line(on,.005,[e*.032,-.091,.118],[e*.069,-.048,.098],[e*.087,.003,.063],[e*.053,.051,.033]),f.ball(Jt,[e*.101,-.045,.051],[.013,.023,.014]),f.loft(Rn,[[-h+.023,.061,.065],[-h+.037,.061,.066]])}else f.loft(xi,[[-.223,.068,.076],[-.219,.083,.098],[-.197,.089,.099],[-.169,.085,.095],[-.126,.092,.101],[-.053,.095,.105],[.002,.089,.099],[.04,.076,.079],[.055,.057,.06],[.062,.032,.043],[.065,.005,.005]],22,([E,w,b],S,R)=>[E,w-.012*kt(S)*e+.005*kt(5*S+R*2),b,.9+.075*Kt(6*S+R)]),f.loft(za,[[-.229,.081,.093],[-.226,.087,.099],[-.194,.09,.101]],20,([E,w,b],S)=>[E,w-.012*kt(S)*e,b]),f.loft(xi,[[-.221,.088,.1],[-.2,.091,.102]],20,([E,w,b],S)=>[E,w-.012*kt(S)*e,b]),e>0&&(f.ball(2717825,[e*.067,-.125,.074],[.038,.044,.016],[0,.68,0]),f.ball(7720893,[e*.072,-.125,.079],[.031,.037,.014],[0,.68,0]),f.ball(Cs,[e*.079,-.125,.088],[.019,.025,.008],[0,.68,.55]));if(f.finish(r),g.loft(p,[[-d-.014,.03,.037],[-d,.034,.041],[-d+.039,.037,.044],[-.162,.044,.049],[-.092,.054,.061],[-.043,.059,.063],[.003,.056,.058],[.028,.041,.044],[.037,.007,.009]],16,E=>t&&E[1]<-d+.016?[E[0]*.8,E[1]+.023,E[2]*.8]:E),t){g.loft(Lr,[[-d,.015,.019],[-d,.044,.047],[-d+.015,.047,.053],[-.151,.052,.06],[-.075,.065,.071],[-.066,.069,.074]]);for(const[E,w,b]of[[-d+.012,.047,.054],[-d+.042,.047,.054],[-.077,.068,.074]])g.loft(Jt,[[E-.008,w,b],[E,w+.003,b+.003],[E+.008,w,b]],16);for(const E of Fe)g.line(Jt,.003,[e*.05,-.183,0],[e*.056,-.14,.026*E],[e*.064,-.094,0]);g.ball(on,[e*.055,-.136,0],[.007,.022,.015])}else e===1&&(g.loft($e,[[-d+.011,.038,.046],[-d+.044,.042,.049]],16),g.box(Jt,[.041,-d+.027,0],[.016,.044,.047],.006),g.box(1586499,[.051,-d+.027,0],[.01,.035,.039],.004),g.line(8579800,.002,[.058,-d+.035,-.007],[.058,-d+.025,.01]));g.finish(o),_.loft(i,[[-.092,.016,.037],[-.077,.023,.046],[-.049,.029,.048],[-.029,.03,.043],[-.006,.032,.039],[.016,.033,.038],[.019,.019,.026]],14);const v=_.p.length/3;_.ball(i,[-e*.017,-.054,.044],[.017,.038,.017],[-.51,0,-e*.39]),_.ball(i,[-e*.034,-.078,.057],[.014,.024,.014],[-.18,0,-e*.62]);for(let E=0;E<4;E++){const w=[.078,.085,.078,.064][E],b=.0117-5e-4*E,S=.021-E*.021;(E===0?u:m).loft(i,[[-w,.002,.002,S-.001,-e*.016],[-w+.006,b*.79,b*.79,S,-e*.015],[-w*.56,b*.92,b*.92,S,-e*.006],[-.011,b,b,S-.001,0],[.01,b,b,S-.002,0]],9)}const x=_.finish(a);if(!t&&e===-1){const E=x.geometry,w=E.attributes.position,b=new Wt(new Float32Array(w.array.length),3),S=ve(.009,-.027,.033);for(let R=v;R<w.count;R++){const M=ve().fromBufferAttribute(w,R),y=M.clone().sub(S).applyAxisAngle(ve(1,0,0),-1.07).applyAxisAngle(ve(0,1,0),-.215).add(S).sub(M);b.setXYZ(R,y.x,y.y,y.z)}E.morphTargetsRelative=!0,E.morphAttributes.position=[b],x.updateMorphTargets()}return m.finish(c),u.finish(l),{s:e,shoulder:s,upper:r,lower:o,hand:a,fingers:c,pointer:l,palmMesh:x,a:h,b:d}}function ih(n,t,e,i,s,r,o){const a=i.clone().sub(e),c=vi(1e-4,a.length());a.multiplyScalar(1/c);const l=To(r+o-1e-4,vi(Ns(r-o)+1e-4,c)),u=(r*r-o*o+l*l)/(2*l),h=og(vi(0,r*r-u*u)),d=a.clone().multiplyScalar(u).addScaledVector(s.addScaledVector(a,-s.dot(a)).normalize(),h);i.copy(e).addScaledVector(a,l),n.position.copy(e),t.position.copy(e).add(d),n.quaternion.setFromUnitVectors(wo,d.normalize()),t.quaternion.setFromUnitVectors(wo,i.clone().sub(t.position).normalize())}function pg(n,t,e,i,s,r,o,a,c,l){const{s:u,thigh:h,shin:d,foot:f,a:g,b:_}=n,m=(t/Oo+(u>0?.5:0)+.75+.5*c)%1,p=Be((m-c)/(1-c)),v=p>0?-Kt(xn*p):1-2*m/c,x=kt(xn*p),E=e*(.084+.115*i)*x**1.5,w=ve(u*(s?.091:.102)+r,o,.033*v*e),b=(s?.111:.136)+.036*a,S=e*((.147+.056*i)*(-v)**3+(.266+.22*i)*x*(1-v)),R=.1*Kt(S)+(S>0?.182:-.079)*kt(S),M=ve(u*Pe(b,.104,e),R+E,.005+u*(.036+.044*a)*(1-e)+v*l*e);ih(h,d,w,M,ve(.093*u,0,1),g,_),f.position.copy(M),f.rotation.set(S,u*Pe(.095+a*.25,.042,e),0)}function or(n,t,e){const i=Be((n-t)/(e-t));return i*i*(3-2*i)}function mg(n,t,e){const i=(f,g,_)=>n<f?or(n,f-g,f):1-or(n,f,f+_),s=i(.18,.16,.15)-i(.39,.13,.17),r=or(n,.38,.61),o=i(.62,.15,.32),a=i(1.22,.13,.26),c=i(.65,.13,.16)+.84*i(.86,.105,.19),l=or(n,.13,.46),u=kt(12*n)*(.66+.34*Kt(4*n)),h=t?0:e.pose+e.smug,d=t?e.grin:0;return{feint:s,present:r,snap:o,echo:a,chuckle:c,scheme:l,pulse:u,boast:h,delight:d}}function gg(n,t,e,i,s,r,o,a,c,l,u,h,d){const{s:f,shoulder:g,upper:_,lower:m,hand:p,fingers:v,pointer:x,a:E,b:w}=n,{feint:b,present:S,snap:R,echo:M,chuckle:y,scheme:C,pulse:U,boast:B,delight:L}=d,I=f<0;g.y=(t?1.267:1.352)+B*(.036*f*b+.017*R+.011*M)+L*(.016*C+.016*y-.004*f*U),g.z=B*f*(.027*b-.015*S)-L*.018*C;const O=g.y,V=o*f*Kt(r-.17),k=kt(9*s),H=kt(2.3*s+f),Y=.46*V+.018*H+.032,q=ve(f*((t?.299:.306)+.014*H),O-(E+w-.028)*Kt(Y)+a*(.13+.086*V),.046+(E+w)*kt(Y)+a*.131),ut=ve(.01*f,-1,.13+Y+a*.94),W=ve(.33*f,-.27,-1);let X=.15+a*.29,ot=0;function nt(et,j,it,J=[.9*f,-1,.42],Et=.1,dt=0){et<.001||(q.lerp(oi(j),et),ut.lerp(oi(it),et),W.lerp(oi(J),et),X=Pe(X,Et,et),ot=Pe(ot,dt,et))}function lt(et,j,it,J,Et,dt=0){if(et<.001)return;const A=ve(j,i-e.position.y+it,J).applyQuaternion(e.quaternion).add(e.position),T=oi(Et).normalize();nt(et,A.addScaledVector(T,-.151).toArray(),Et,[.95*f,-1,.7],.08,dt)}function yt(et){nt(et,[.229*f,O-.342,.082],[-.55*f,-.73,.18],[f,.05,-.91],.25,-.19*f)}function St(et,j,it,J,Et){const dt=oi(it).normalize(),A=new Kn().setFromUnitVectors(wo,dt).multiply(new Kn().setFromAxisAngle(ve(0,1,0),J)),T=ve(-f*.018,-.153,.033).applyQuaternion(A);nt(et,j.sub(T).toArray(),dt.toArray(),Et,.34,J)}if(I){if(t)yt(c.smug*.99+c.glasses*.72),nt(c.pose,[f*.462,O+.019,.456],[-.9,-.23,.72],[f,-.42,-.68],1.16,.74*f);else if(B>.001){nt(B,[-.352-.076*b,1.192+.145*b,.297],[-.58,.44+.38*b,.52],[-1,-.72,-.41],.16,-.92);const et=R+.68*M;if(nt(c.pose*S,[-.218-.011*et,O+.029+.051*et,.406+.124*et],[-.91,-.15+.5*et,.668],[-1,-.35,-.82],1.13,-1.13),c.smug>.001){const j=ve(-.124-.013*M,i-e.position.y-.128+.012*et,.14).applyQuaternion(e.quaternion).add(e.position);St(c.smug*S,j,[.79-.11*et,.5+.19*et,-.23],-.7,[-1,-.71,.21])}}nt(c.wave,[f*(.41+.052*k),O+.209,.246],[f*(.23+.47*k),.98,-.08],[f,-1,-.32],.05,f*1.45),nt(c.love,[f*.142,O-.148,.221],[.86,.42,-.21],[-1,-1,.04]),nt(c.bow,[f*.096,O-.197,.313],[.98,.17,-.19]),t?(nt(c.shy,[f*.146,1.033,.229],[.94,.08,-.12]),nt(c.laugh,[f*.138,1.044,.209],[.97,-.06,-.16])):(nt(c.collar,[f*(.123+.021*kt(s*8)),1.316+.019*kt(s*8),.218],[.72,.54,-.42],[-1,-.79,.7],.76),nt(c.laugh,[f*.152,1.079,.194],[.92,-.21,-.15]),nt(c.shy,[-.252,1.587,-.038],[.29,.59,-.79],[-1,-.56,.16],.36,-.28))}else yt(Be(c.pose+.79*c.wave+.32*c.collar+(t?0:c.smug))),t&&nt(c.smug,[f*.283,O-.232,.315],[-.22*f,.71,.64],[1,-1,-.2],.18,-1),nt(c.love,[f*.114,O-.221,.243],[-.82,.48,-.24]),t?(lt(c.glasses,.01,.006+.011*kt(s*5),.259,[-.44,.83,-.247],.53),lt(c.shy+.9*c.laugh,.022,-.122,.235,[-.77,.56,-.13],.31)):yt(.6*c.shy+.75*c.laugh);nt(c.shock,[f*.355,O+.014,.248],[f*.17,.9,.23],[f,-1,-.25],.04,1.34*f),nt(c.cold,[f*-.045,O-.214+.051*f,.248],[f*-.94,.14,-.32],[f,-1,.26],.16,-.45*f),nt(c.sad,[f*.193,O-.523,.146],[-f*.32,-.94,-.04],[f,-.3,-1],.28);const Mt=Be(c.grin+l*.29*(1-Be(c.glasses+c.shy+c.love+c.cold+c.shock+c.laugh+c.pose+c.smug+c.collar)))*(1-o);if(I||nt(Mt,[f*.362,O-.245+.04*k,.364],[f*.51,.28,.74],[f,-1,-.39],.15,-1.2),L>.001){const et=.004*U,j=ve(f*(.005+.022*(1-C)),1.258+.068*C+.012*y+f*et,.321+et);St(L,j,[-.58*f,.804+.036*U,.16],-f*3.08,[f*.86,-1,-.11])}u&&t===I&&nt(h,u.toArray(),[f*.75,-.62,.015],[f*.24,-.3,-1],.9,1.52),ih(_,m,g,q,W,E,w),p.position.copy(q),p.quaternion.setFromUnitVectors(wo,ut.normalize()),p.rotateY(ot);const Pt=Be((t&&!I?c.glasses:0)+(I?t?c.pose:B*S:0)),D=Pe(Pe(X,2.19,Pt),.22+.13*U,L);!t&&I&&(n.palmMesh.morphTargetInfluences[0]=c.pose*S),v.rotation.z=-f*D,x.rotation.z=-f*Pe(X,.03,Be(Pt+L))}function Ql(n=!1){const t=new In;t.name=n?"Queen":"Traveler";const e=n?1.64:1.72,i=n?.849:.89,s=n?14061417:14855561,r=Je(t,"Torso",0,i,0),o=Je(r,"Upper body",0,-i,0),a=Je(o,"Neck",0,e-.223,0),c=rg(n);a.add(c.root),c.root.position.y=e-a.position.y+.029;const{skirt:l,cape:u,skirtMesh:h,tie:d}=n?hg(o,s):{tie:ug(o,s)},f=Fe.map(C=>dg(o,n,C,s)),g=Fe.map(C=>fg(t,n,C)),_={smug:0,laugh:0,shy:0,shock:0,cold:0,grin:0,sad:0,love:0,glasses:0,collar:0,pose:0,bow:0,wave:0};let m=0,p=0,v=0,x=0,E=0,w=0,b="",S=0,R=null,M=null;function y(C,U,{speed:B=0,mood:L="idle",talk:I=!1,strength:O=1,look:V=0,handTarget:k=null,handWeight:H=1}={}){b!==L&&(M=R),S=b===L?S+U:0,b=L;const Y=1-Math.exp(-To(U,.12)*12);p=Pe(p,Be(B/1.54),Y),v=Pe(v,Be((B-2.31)/1.8),Y),x=Pe(x,V,Y),E=Pe(E,I?1:0,Y),w=Pe(w,B,Y);const q=.49-.135*v,ut=(.254+.16*Be((w-1.54)/2.7))*(n?.89:1),W=To(13.2,xn*q*vi(1.54,w)/ut);m=(m+U*W*(p>.15?1:p/.15))%Oo;for(const tt in _)_[tt]=Pe(_[tt],L===tt?O*(1-.78*p):0,Y);const X=mg(S,n,_);if(M&&S<.14){const tt=or(S,0,.14);for(const bt of["present","feint","snap","echo","scheme","chuckle"])X[bt]=Pe(M[bt],X[bt],tt)}R=X;const{boast:ot,feint:nt,present:lt,snap:yt,echo:St,delight:Mt,chuckle:Pt,scheme:D}=X,et=C+(n?1.4:0),j=kt(et*2.35),it=_.laugh*kt(C*17),J=kt(et*1.67)*(1-p),Et=(n?-.013:.014)*(1-p)+.013*J+.015*p*kt(m)-.024*_.pose+.016*_.smug+ot*(.032*nt+.062*lt+.011*St)-.021*Mt*D,dt=(.019+.027*v)*p*Kt(m*2),A=i+.003*j-.022*p-dt+.007*it-.036*_.bow-.022*_.shock-ot*(.032*Ns(nt)+.013*lt-.01*yt)+.005*Mt*Pt,T=.009*j+.018*p+.125*v+.51*_.bow+.095*_.shy+.071*_.sad-.063*_.pose-.084*_.shock-.065*_.smug+.027*it+ot*(.049*Ns(nt)-.043*yt-.023*St)+Mt*(.045*D-.02*Pt),z=-.068*p*Kt(m)+.018*J+.18*x+.34*_.pose+.18*_.smug-.11*_.collar+ot*(.175*nt+.066*yt-.094*St)-.085*Mt*D,st=(n?-.019:.018)*(1-p)-.02*J+.025*p*kt(m)+.069*_.pose-.051*_.collar+.029*_.love+ot*(.096*nt+.072*lt+.029*St)-.044*Mt*D;r.position.set(Et,A,0),r.rotation.set(T,z,st,"YXZ"),a.rotation.set(-.59*T+.075*_.shy+.119*_.sad+.08*_.collar+.036*_.glasses-.134*_.smug-.064*_.laugh+.018*j+.031*E*kt(C*8.1)+.031*p*kt(2*m)+ot*(.08*Ns(nt)-.112*yt-.081*St)+Mt*(.044*D+.037*Pt),x-.8*z+.054*J+.096*_.collar-.045*_.pose+ot*(.079*nt-.079*St),-.76*st+.13*_.shy+(n?.154:-.071)*_.smug-.091*_.grin+.106*_.love+.029*kt(et*2.1)+ot*(.076*nt+.058*yt-.05*St)+.138*_.pose*lt-.051*Mt*D,"YXZ"),n?(u.rotation.set(.011+.028*j+.12*p+.17*v-.74*T,.034*kt(C*1.52)-.04*p*Kt(m),.018*kt(C*1.81)-.72*st),l.rotation.set(-T+.022*kt(et)+.025*p*Kt(m*2),-.81*z+.086*p*Kt(m-.58),-.75*st+.018*kt(et*2))):d.rotation.set(-.033-.021*j-.067*p*(1+kt(2*m))-.16*v-.63*vi(0,T),.052*kt(C*2.7),.058*kt(C*2.45)+.172*p*Kt(m-.32)-.61*st+ot*(-.14*nt+.142*yt-.073*St));for(const tt of g)pg(tt,m,p,v,n,Et,A,_.pose+_.shock,q,ut);if(n)for(let tt=0;tt<2;tt++){const bt=g[tt].shin.position;h.morphTargetInfluences[tt]=Be((bt.z-.122)*4.85)}const at=k&&H>0?o.worldToLocal(k.clone().add(ve(n?.062:-.062,.048,n?.019:-.019))):null;for(const tt of f)gg(tt,n,a,e,C,m,p,v,_,E,at,Be(H),X);c.update(C,L,I,O,{stride:m,pace:p,run:v,elapsed:S})}return y(0,0),{root:t,head:c,update:y}}const Un=Math.PI*2,{sin:Ss,cos:Ps}=Math;function Bo(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));const s=new Za(i);return s.colorSpace=xe,s.anisotropy=t===2048?4:1,s}function Xe(n,t,e,i,s,r,o){n.beginPath(),n.fillStyle=o,n.ellipse(t,e,i,s,r,0,Un),n.fill()}function $n(n,t,e,i,s,r,o="#ffb856"){for(let a=0;a<5;a++){const c=s+a*Un/5;Xe(n,t+Ps(c)*i*.52,e+Ss(c)*i*.52,i*.49,i*.35,c,r)}Xe(n,t,e,i*.24,i*.24,0,o)}function _g(n){return Bo(256,256,t=>{for(let i=0;i<19;i++){const s=i*2.4,r=n(50,111),o=128+Ps(s)*r,a=128+Ss(s)*r;t.strokeStyle="#b26482",t.lineWidth=1.5,t.beginPath(),t.moveTo(128,126),t.quadraticCurveTo(o-5,128+Ss(s)*45,o,a),t.stroke(),$n(t,o,a,11,s,"#f4b0cd")}for(let i=0;i<90;i++){const s=i*2.4,r=n(0,85);Xe(t,128+Ps(s)*r,130+Ss(s)*r,n(17,29),n(15,24),s,["#ffa4cb","#ffbfd5","#ffb7d0","#ffceda"][i%4])}const e=Array.from({length:115},(i,s)=>{const r=2.4*s,o=104*Math.sqrt(n(0,1));return[128+Ps(r)*o,127+Ss(r)*o,n(8,21),r]});e.sort((i,s)=>s[1]-i[1]);for(const[i,s,r,o]of e){const a=s>150?["#ffb4d4","#ffcae0","#ff9bc5","#ffc7db"]:["#fff3f3","#ffdde6","#ffe9e7","#ffd2e4"];$n(t,i+1,s+3,r,o,"#d9569030","#d9569030"),$n(t,i,s,r,o,a[Math.floor(n(0,4))],"#ff81ab");for(let c=0;c<5;c++){const l=o+c*Un/5;Xe(t,i+Ps(l)*r*.27,s+Ss(l)*r*.27,r*.08,r*.07,l,"#fff3cc")}}})}function tu(n,t){return Bo(256,160,e=>{for(let i=0;i<100;i++){const s=n(15,241),r=n(30,127)+(s-128)**2*.0027;e.fillStyle="#558b66",e.fillRect(s-1.5,r,3,166-r),Xe(e,s,r,10,22,n(-1.25,1.25),["#559872","#72b775","#7ac898","#9fce70"][i%4]),Xe(e,s-6,r+23,7,15,-1.1,"#427d53"),Xe(e,s+6,r+33,8,17,.85,"#9dc65d")}for(let i=0;i<27;i++){const s=n(20,236),r=n(20,97)+(s-128)**2*.0027,o=n(6,18);t?($n(e,s,r+2,o,s,"#c42e60"),$n(e,s,r,o,s,i%2?"#ff4990":"#ff7895"),$n(e,s,r-2,o*.69,s+.6,"#ffbbbc","#d63262")):$n(e,s,r,o*.88,s,i%2?"#ffdf67":"#fffdf0","#e99747")}})}function vg(n,t){return Bo(2048,2048,e=>{e.setTransform(64,0,0,64,1024,1024),e.fillStyle="#91c480",e.fillRect(-16,-16,32,32);for(let c=0;c<11e3;c++){const l=c%6?n(.01,.085):n(.4,.9);Xe(e,n(-16,16),n(-16,16),l,l*.49,n(-1,1),c%3?"#d6ec931a":"#2f957820")}for(let c=0;c<4400;c++){const l=n(-14,14),u=n(-15,15);c%23===0?$n(e,l,u,n(.04,.1),l,"#ffffec"):Xe(e,l,u,.025,n(.04,.1),n(-.75,.75),c%2?"#639e65":"#c3dc77")}function s(){e.beginPath(),e.rect(-2.8,-16,5.6,32),e.moveTo(6.45,-3),e.arc(0,-3,6.45,0,Un),e.rect(-16,-4.36,32,2.72),e.moveTo(3.68,8),e.arc(0,8,3.68,0,Un),e.rect(-16,6.85,32,2.3)}e.save(),s(),e.clip(),e.fillStyle="#c99fa0",e.fillRect(-16,-16,32,32),e.lineJoin="round";const r=.8;for(let c=-21;c<21;c++)for(let l=-21;l<21;l++){const u=r*(l+.5*(c&1)),h=r*c;e.fillStyle="#fff4dd",e.fillRect(u+.009,h+.009,r-.018,r-.018),e.fillStyle=["#ffe6cf","#f1cebb","#f4d7bd","#fce1c6","#ffebd9","#ffdfce"][Math.floor(n(0,6))],e.fillRect(u+.025,h+.03,r-.05,r-.047)}for(const c of[-1,1])for(const[l,u]of[[.26,"#a3626d"],[.22,"#fdd68d"],[.15,"#af6d79"],[.06,"#ef9c85"]])e.fillStyle=u,e.fillRect(2.6*c-l/2,-15,l,30),e.fillRect(-16,-3+1.18*c-l/2,32,l),e.fillRect(-16,8+.99*c-l/2,32,l);function o(c,l,u){e.save(),e.translate(0,c);for(let d=0;d<u;d++)e.rotate(Un/u),e.beginPath(),e.moveTo(0,0),e.arc(0,0,l,-.004,Un/u),e.fillStyle=d%2?"#fff0d2":"#ffe5ce",e.fill(),e.lineWidth=.014,e.strokeStyle="#d6ad98",e.stroke();const h=(d,f,g)=>{e.beginPath(),e.arc(0,0,d,0,Un),e.lineWidth=f,e.strokeStyle=g,e.stroke()};for(let d=l-.4;d>1;d-=.84)h(d,.023,"#cca792"),h(d+.018,.016,"#fffaf0");h(l-.22,.42,"#ae6d7b"),h(l-.22,.35,"#ffd994"),h(l-.22,.27,"#d7898b"),h(l-.22,.18,"#bd707e"),h(l-.6,.055,"#e1a691"),h(l-.7,.028,"#ffd577");for(let d=0;d<u;d++)e.rotate(Un/u),e.fillStyle="#ffe8a5",e.beginPath(),e.moveTo(l-.37,0),e.lineTo(l-.22,.21),e.lineTo(l-.07,0),e.lineTo(l-.22,-.21),e.fill(),d%2===0&&$n(e,l-.53,0,.16,Math.PI,"#f4a497");e.restore()}o(8,3.68,24),o(-3,6.45,40);for(let c=0;c<16e3;c++)Xe(e,n(-16,16),n(-16,16),n(.008,.04),.012,.15,"#bf7c7625");e.restore();function a(c,l,u,h){const d=e.createRadialGradient(c,l,0,c,l,u);d.addColorStop(0,"rgba(81,36,82,"+h+")"),d.addColorStop(1,"rgba(81,36,82,0)"),e.fillStyle=d,e.fillRect(c-u,l-u,u*2,u*2)}a(0,-3,3.8,.85);for(const[c,l]of t){a(c,l,3.7,.44),a(c,l,1.15,.55);for(let u=0;u<90;u++)a(c+n(-2.3,3.2),l+n(-3.2,2.3),n(.13,.7),.13)}for(let c=0;c<4200;c++){const[l,u]=t[c%t.length],h=c%3?l+n(-4,4):n(-12,12),d=c%3?u+n(-4,4):n(-13,13),f=n(0,Un),g=n(.023,.067);Xe(e,h,d+.014,g,g*.59,f,"#af526a60"),Xe(e,h,d,g,g*.59,f,["#ff9ec5","#fff8fc","#ffbbd6"][c%3])}})}function xg(n){return Bo(2048,1024,t=>{const e=t.createLinearGradient(0,0,0,552);for(const[i,s]of[[0,"#3868cf"],[.58,"#55a8fc"],[.78,"#82d3ff"],[.94,"#fff4ed"],[1,"#f5d0e2"]])e.addColorStop(i,s);t.fillStyle=e,t.fillRect(0,0,2048,1024);for(let i=0;i<140;i++){const s=n(0,2048),r=n(188,448),o=n(22,128);for(const a of[s,s-2048,s+2048])Xe(t,a,r,o,n(.5,2.6),-.018,"#fffaf550")}for(let i=0;i<18;i++){const s=n(0,2048),r=n(384,510),o=n(.45,1.08);for(let a=0;a<35;a++){const c=n(-76,76),l=4+(.3+.7*Ps(c/50))*n(4,32),u=n(-9,12)-l*.5;for(const h of[s,s+2048,s-2048])Xe(t,h+c*o,r+u*o+5,l*1.31*o,l*o,0,"#eadff4aa"),Xe(t,h+c*o,r+u*o,l*1.36*o,l*o,0,"#fffef4de")}}})}const{PI:Ke,sin:le,cos:ce,abs:ri}=Math,Zi=Ke*2;function rc(){let n=58393;return(t,e)=>(n=Math.imul(1664525,n)+1013904223>>>0,t+(e-t)*n/4294967296)}function Mg(n){const t=rc(),e=new Map,i=new re,s=new Me,r=new ju,o=new Yu({specular:16768410,shininess:28}),a=new Fn,c=new Ei,l=new Si(1,8,5),u=new Map,h=new F(0,1,0),d=new F,f=new Kn,g=[];function _(b,S,R,M,y,C,U,B,L=0,I=r){const O=I.id+":"+b.id;e.has(O)||e.set(O,{geo:b,mat:I,items:[]});const V=e.get(O);s.position.set(S,R,M),s.scale.set(y,C,U),typeof L=="number"?s.rotation.set(0,L,0):L.isQuaternion?s.quaternion.copy(L):s.rotation.copy(L),s.updateMatrix(),V.items.push([s.matrix.clone().premultiply(i),new Ot(B)])}function m(...b){_(c,...b)}function p(b,S,R,M,y,C,U=1,B=1){_(l,b,S,R,M,M*U,M*B,y,0,C)}function v(b,S=12){const R=b+":"+S;return u.has(R)||u.set(R,new Ir(b,1,1,S)),u.get(R)}function x(b,S,R,M,y,C,U=1,B=12,L=r){_(v(U,B),b,S,R,M,y,M,C,0,L)}function E(b,S,R,M,y,C=6,U=r){d.set(S[0]-b[0],S[1]-b[1],S[2]-b[2]);const B=d.length();f.setFromUnitVectors(h,d.normalize()),_(v(M,C),(b[0]+S[0])/2,(b[1]+S[1])/2,(b[2]+S[2])/2,R,B,R,y,f,U)}function w(){for(const{geo:b,mat:S,items:R}of e.values()){const M=new ja(b,S,R.length);R.forEach(([y,C],U)=>{M.setMatrixAt(U,y),M.setColorAt(U,C)}),M.receiveShadow=!S.isMeshBasicMaterial,M.castShadow=S===r||S===o,n.add(M)}e.clear()}return{rand:t,stamp:_,box:m,ball:p,drum:x,limb:E,lit:a,gold:o,stone:r,finish:w,obstacles:g,frame:i}}function yg(n,{rand:t,stamp:e,lit:i}){n.background=new Ot(16771815),n.fog=new Ya(16771565,11,53);const s=new ye(new Si(49,48,28),new Fn({map:xg(rc()),side:qe,fog:!1,depthWrite:!1}));s.renderOrder=10,n.add(s);const r=new Si(1,10,6);for(let o=0;o<36;o++){const a=o*Zi/36,c=t(35,42);e(r,ce(a)*c,-4,le(a)*c,t(6,13),t(6,12),t(5,11),[8631508,9024196,9621452,8834494][o%4],a,i)}return s}function Sg(n,t){const{rand:e,stamp:i,drum:s,limb:r,box:o,ball:a,lit:c,gold:l,obstacles:u}=t,h=[];for(const M of[-1,1]){for(const y of[-10.4,-5.2,.85,5.7,11.65])h.push([M*e(7.15,7.75),y+e(-.33,.33)]);for(let y=0;y<4;y++)h.push([M*e(13.4,15.1),-11+y*7.3]);for(const y of[3.4,9.5])h.push([y*M,15.7])}const d=new ye(new Gs(32,32),new ju({map:vg(e,h)}));d.rotation.x=-Ke/2,d.receiveShadow=!0,n.add(d);const f=new ye(new Dr(51,48),new Fn({color:9090197}));f.rotation.x=-Ke/2,f.position.y=-.15,n.add(f);const g=new Gs;function _(M){const y=new Fn({map:M,alphaTest:.43});return y.onBeforeCompile=C=>{C.vertexShader=C.vertexShader.replace("#include <project_vertex>",`
        vec4 center = modelViewMatrix * instanceMatrix[3];
        vec2 scale = vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz));
        float turn = instanceMatrix[0].y * .6 / scale.x;
        vec2 rot = vec2(cos(turn), sin(turn));
        vec4 mvPosition = center;
        mvPosition.xy += mat2(rot.x,rot.y,-rot.y,rot.x) * (position.xy * scale);
        gl_Position = projectionMatrix * mvPosition;
      `)},y}const m=_(_g(e)),p=_(tu(e,!0)),v=_(tu(e,!1)),x=[6831699,8475749,7948380,7029329],E=new No(1,0);function w(M,y,C,U,B){i(E,M,y,C,U*.62,U*.3,U*.57,16749245,B);const L=U<1.06||ri(M)>11||C>14?9:14;for(let I=0;I<L;I++){const O=2.4*I,V=2*I/(L-1)-1,k=Math.sqrt(1-V*V),H=U*e(.64,1.26),Y=new We(e(-.7,.7)-V*.65,Ke/2-O,e(-1,1),"YXZ"),q=V+e(-.4,.4)+(le(O)-ce(O))*.23;i(g,M+ce(O)*U*.71*k,y+V*U*.42,C+le(O)*U*.71*k,H,H*.83,1,q>.38?16776698:q>-.1?16771318:q>-.67?16759508:15175868,Y,m)}}function b(M,y,C){const U=x[C%4],B=-Math.sign(M),L=e(.88,1.14),I=[M+e(-.28,.28),e(1.03,1.37),y+e(-.27,.27)],O=[M+.49*B,e(2.16,2.55),y+e(-.27,.27)];r([M,0,y],I,.39,.67,U,9),i(E,...I,.302,.36,.302,U),i(E,...O,.258,.28,.258,U),r(I,O,.28,.83,U,9);for(let k=0;k<6;k++){const H=k*Ke/3;r([M,.48,y],[M+ce(H)*.78,0,y+le(H)*.78],.22,.08,U)}for(let k=0;k<7;k++){const H=k*2.4+C*.23,Y=k===6?.33:e(1.35,2.37)*L,q=M+B*.82+ce(H)*Y,ut=y+le(H)*Y,W=(k===6?6.27:e(4.05,5.49))*L,X=[q*.5+O[0]*.5+e(-.3,.3),(W+O[1])/2-.3,ut*.5+y*.5],ot=[q,W,ut];r(O,X,.165,.67,U),i(E,...X,.12,.131,.12,U),r(X,ot,.115,.18,U);const nt=[q+ce(H-.8),W-e(.44,.9),ut+le(H-.8)];if(r(X,nt,.073,.18,U),ri(M)<8&&y<14){const[lt,yt,St]=X,Mt=[lt+.45*le(H*3),yt+.26,St+.4*ce(H*3)];r(X,Mt,.046,.18,U),i(g,...Mt,.42,.36,1,16760539,1+k*2.4,m),i(g,...Mt,.47,.34,1,16763621,2.5+k*2.4,m)}w(q,W,ut,e(1.25,1.87)*L,k),ri(M)<8&&y<14&&w(...nt,e(.61,1.05),k)}ri(M)<12&&y<13&&u.push({x:M,z:y,r:.49})}h.forEach(([M,y],C)=>b(M,y,C));function S(M,y,C,U,B,L=1){const I=Math.ceil(U*11);i(E,M,y+.06,C,U*.96,.34*L,U*.96,5542241,M),i(g,M,y+.343*L,C,U*1.96,.68*L,1,16776698,M,B);for(let O=0;O<I;O++){const V=Zi*O/I,k=e(.7,1.2)*L,H=k*.68,Y=U*e(.65,.98);i(g,M+ce(V)*Y,y+H*.46,C+le(V)*Y,k,H,1,O%3?16777215:16046842,new We(-.23,Ke/2-V,e(-.18,.18),"YXZ"),B)}}for(const[M,y]of h)S(M,.015,y,.92,M*y>0?p:v,1.19);for(const M of[-1,1]){for(let y=0;y<34;y++){const C=-12+y*.75;if(ri(C+3)<1.67||ri(C-8)<1.48)continue;const U=ri(C+3)<6.45?Math.sqrt(6.45**2-(C+3)**2):0,B=Math.max(2.95,U,3.12+ce(C*.8)*.2,C>0&&C<3.8?6.25-C*.16:0);S(M*(B+.47),.01,C,.43,y%5<3?p:v,.86),S(M*11.74,.01,C,.56,y%4?v:p,1.21)}for(let y=0;y<8;y++)S(M*(3.6+y),.01,-11.7,.62,p,1.1),S(M*(3.6+y),.01,12.8,.62,v,1.15)}function R(M,y){s(M,.11,y,.26,.22,16180693),s(M,.285,y,.21,.16,14393440,.7,12,l),s(M,1.24,y,.089,1.94,5455960,.62);for(const C of[.48,1.8,2.06,2.77])s(M,C,y,.107,.072,15840092,1,12,l);s(M,2.18,y,.125,.22,5650768,2.3,6),s(M,2.48,y,.221,.48,16775100,1.14,6,c),s(M,2.82,y,.318,.28,7358315,.18,6);for(let C=0;C<6;C++){const U=C*Zi/6;r([M+le(U)*.22,2.24,y+ce(U)*.22],[M+le(U)*.265,2.73,y+ce(U)*.265],.019,1,9921357)}a(M,3,y,.074,16763246,l,1.5),u.push({x:M,z:y,r:.235})}for(const M of[-1,1]){for(const[y,C]of[[4.1,-9.65],[6.96,-1.23],[4.1,6.34],[4.1,10.14]])R(y*M,C);for(const y of[3.38,-8.05]){const C=9.52*M;for(let U=0;U<5;U++)o(C+.141*(U-2),.47,y,.128,.072,2.18,13007204),U<4&&o(C+M*(.3+.035*U),.645+U*.15,y,.069,.135,2.18,11891034);for(const U of[-1,1]){o(C,.368,y+U*.91,.78,.105,.081,5455961),o(C+M*.33,.765,y+U*.91,.07,.82,.072,5455961),o(C,.77,y+U*.91,.72,.073,.1,16760176,0,l);for(const B of[-1,1])o(C+B*.278,.38,y+U*.91,.062,.76,.062,5455961)}for(const U of[-.72,0,.72])u.push({x:C,z:y+U,r:.42})}}}function Eg({box:n,stamp:t,drum:e,ball:i,gold:s,lit:r,frame:o}){o.makeScale(.78,.72,.78).setPosition(0,.92,-6.96);const a=16772822,c=14922140,l=12802693,u=16763748,h=new yi;h.moveTo(-.5,0),h.lineTo(-.5,.68),h.quadraticCurveTo(-.5,.91,0,1),h.quadraticCurveTo(.5,.91,.5,.68),h.lineTo(.5,0),h.closePath();const d=new wr(h,5);function f(S,R,M,y,C,U=0){const B=le(U),L=ce(U);t(d,S,R-.042,M,y+.23,C+.22,1,c,U),t(d,S+B*.021,R,M+L*.021,y+.14,C+.13,1,16776923,U),t(d,S+B*.042,R+.02,M+L*.042,y,C,1,4878754,U),n(S+B*.051,R+.46*C,M+L*.051,.048,C*.91,.04,16766870,U),n(S+B*.051,R+.64*C,M+L*.051,y,.05,.04,16766870,U),n(S,R-.032,M,y+.34,.118,.28,a,U)}function g(S,R,M,y,C,U,B){e(S,M/2,R,y,M,a,1,18);for(const I of[.53,M-2.8,M-.58,M-.08])e(S,I,R,y*1.08,.19,c,1,18),e(S,I+.105,R,y*1.12,.11,a,1,18);if(y>1.3)for(const I of[-1.03,0,1.03])f(S+le(I)*y,M-2.35,R+ce(I)*y,y*.34,1.41,I),M>6.2&&f(S+le(I)*y,M-5.25,R+ce(I)*y,y*.33,1.55,I);else f(S,M-2.24,R+y,.33,1.32);e(S,M+.07,R,y*1.22,.16,u,1,18,s),e(S,M+C*.158,R,y*1.24,C*.268,U,.59,18),e(S,M+C*.63,R,y*.785,C*.78,U,.031,18),e(S,M+C*.28,R,y*.8,.076,u,1,18,s),e(S,M+C*.84,R,y*.221,.071,u,1,18,s);const L=M+C;if(i(S,L,R,.158,u,s,1.18),e(S,L+.37,R,.047,.79,u,.15,7,s),B){const I=Math.min(y,1.55);e(S,L+.46*I,R,.037,.92*I,11955284),t(m,S,L+.888*I,R,I,I,I,16729721,0,r)}}const _=new yi;_.moveTo(0,0),_.lineTo(.44,.03),_.lineTo(.74,-.066),_.lineTo(1.36,-.038),_.lineTo(1.04,-.245),_.lineTo(1.27,-.45),_.lineTo(.73,-.52),_.lineTo(.35,-.41),_.lineTo(0,-.45);const m=new wr(_);n(0,3.32,-21,22,6.65,4.2,16767956),n(0,6.58,-21,22.46,.34,4.46,a),n(0,6.87,-21,21.5,.35,4.23,9074861),n(0,5.5,-19.8,5,11,4,16771802),n(0,10.98,-19.8,5.42,.32,4.44,c),n(0,11.18,-19.8,5.44,.132,4.46,u,0,s);for(let S=-8;S<=8;S++)n(S*1.25,7.15,-19,.68,.87,.42,a);g(0,-21.35,11.35,2.04,4.74,6444180,!0);for(const S of[-1,1]){g(S*2.38,-18.98,9.96,.91,3.84,10700154,!1),g(S*5.38,-20.46,8.64,1.82,4.71,6448812,!0),g(S*8.1,-22.5,7.86,1.07,3.14,10110589,!1),g(S*10.64,-19.7,6.45,1.42,3.55,5461133,!0),g(S*3.36,-15.61,4.18,1.3,2.48,9458061,!1);for(let R=0;R<4;R++)f((R*1.51+3.43)*S,3.6,-18.86,.63,1.98),n(S*(2.85+R*1.51),3.11,-18.82,.32,6.2,.36,a);for(const R of[1.1,1.64])f(S*R*.73,5.17,-17.75,.25,1.01);n(S*1.63,3.04,-17.65,.34,6.08,.45,c),n(S*1.63,6.12,-17.65,.51,.22,.56,u,0,s),n(S*1.63,3.8,-17.376,.52,3.19,.025,l),n(S*1.63,3.85,-17.333,.224,.224,.022,u,new We(0,0,Ke/4),s)}t(d,0,0,-17.74,3.02,5.01,1,u),t(d,0,0,-17.69,2.72,4.89,1,6895441);for(let S=-5;S<=5;S++){const R=4.73-ri(S)*.15;n(S*.237,R/2,-17.65,.22,R,.061,11297634)}for(const S of[-1,1]){for(const R of[.42,2.81,3.67]){n(S*.676,R,-17.586,1.21,.106,.08,5846100);for(let M=0;M<3;M++)i(S*(.25+M*.4),R,-17.512,.041,u,s)}i(.32*S,1.64,-17.516,.143,u,s),n(.32*S,1.64,-17.548,.271,.271,.06,5846100,new We(0,0,Ke/4))}const p=new Dr(1,40);for(const[S,R,M]of[[1.39,-17.78,l],[1.28,-17.76,u],[1.13,-17.74,6313337],[1.05,-17.72,16773065]])t(p,0,9.28,R,S,S,1,M);for(let S=0;S<12;S++){const R=S*Zi/12;n(le(R)*.891,9.28+ce(R)*.891,-17.69,.074,.2,.033,11757911,new We(0,0,-R))}n(.27,9.52,-17.64,.071,.85,.036,4730197,new We(0,0,-.84)),n(-.14,9.47,-17.63,.09,.54,.036,4730197,new We(0,0,.65)),i(0,9.28,-17.57,.117,u,s),o.identity(),n(0,.35,-22,18,1.12,6,12290202),n(0,.835,-22,18.38,.183,6.4,a);for(let S=0;S<8;S++){const R=(8-S)*.115;n(0,R/2,-18.67+S*.39,4.29,R,.4,c),n(0,R-.035,-18.67+S*.39,4.3,.075,.438,a)}function v(S,R,M,y,C){const U=B=>[S+B*ce(M),R-B*le(M)];for(let B=-y;B<=y;B++){if(C&&B===0)continue;const[L,I]=U(B*2.64);if(n(L,.82,I,.49,1.64,.49,a),n(L,1.62,I,.63,.13,.63,c),n(L,1.731,I,.58,.146,.58,a),i(L,1.96,I,.174,u,s,1.34),B===y||C&&B===-1)continue;const[O,V]=U((B+.5)*2.64);n(O,.289,V,2.65,.58,.4,16109506,M),n(O,.608,V,2.65,.097,.478,a,M);for(const k of[.79,1.36])n(O,k,V,2.66,.054,.065,6705521,M);for(let k=0;k<7;k++){const[H,Y]=U(B*2.64+.42+k*.3);n(H,1.01,Y,.043,.94,.043,6441825),e(H,1.555,Y,.061,.15,u,.04,4,s)}}}v(0,-12.68,0,5,!0),v(0,13.65,0,5,!1),v(-12.68,.5,Ke/2,5,!1),v(12.68,.5,Ke/2,5,!1);const x=rc(),E=new Qa([new ft(.44,-.5),new ft(1,-.3),new ft(.8,.054),new ft(.45,.329),new ft(.08,.496),new ft(0,.5)],6),w=new tc(1,1,4),b=new Ei;for(let S=0;S<62;S++){const R=(S/62+.5)*Zi,M=le(R),y=ce(R);if(y<-.92)continue;const C=x(28,33),U=x(1.8,3.5),B=x(1.34,3.82);t(b,M*C,B/2-.17,y*C,U,B,U*.8,[16767932,16102822,16772055][S%3],R,r),t(w,M*C,B+.66,y*C,U*.78,1.68,U*.78,[7757709,13074586,7641002][S%3],R+Ke/4,r);for(const L of[-1,0,1]){const I=L*U*.26;t(b,M*(C-U*.4)+y*I,B-.91,y*(C-U*.4)-M*I,.31,.68,.09,6642304,R,r)}for(let L=0;L<3;L++){const I=R+.027*L,O=x(17,22),V=x(1.6,3.85);t(E,le(I)*O,V/2-.32,ce(I)*O,.958,V,.958,[8109217,7518362,11522447][L],I)}}for(const S of[-1,1]){for(let R=0;R<6;R++){const M=S*(2.74+.98*R),y=R%3===0?2.35:1.26;t(E,M,y/2,-18.12,.64,y,.64,R%2?5805184:8500342)}for(let R=0;R<4;R++){const M=.21*(4-R);n(S*2.28,M/2,-18.47+R*.8,.39,M,.81,a),n(S*2.28,M,-18.47+R*.8,.43,.084,.82,c)}}}function bg(n,t){const{stamp:e,drum:i,ball:s,gold:r,obstacles:o}=t,a=16772053,c=16761948,l=12225167;o.push({x:0,z:-3,r:2.45});function u(S,R,M,y,C=1){i(0,R+M/2,-3,S,M,y,C,48,y===c?r:void 0)}u(2.45,0,.096,l),u(2.43,.096,.097,a,.97),u(2.35,.19,.046,c),u(2.29,.236,.31,15911358),u(2.34,.546,.055,c),u(2.4,.6,.117,a);const h=new ki(1,.056,8,48),d=new We(Ke/2,0,0);e(h,0,.719,-3,2.253,2.253,1.62,a,d);for(let S=0;S<32;S++){const R=Zi*S/32,M=new We(0,R,Ke/4,"YXZ");t.box(le(R)*2.28,.376,-3+ce(R)*2.28,.174,.174,.06,c,M,r),t.box(le(R)*2.316,.376,-3+ce(R)*2.316,.114,.114,.02,S%2?12146037:4962999,M,r)}u(.75,.7,.225,a,.67),u(.562,.916,.075,c),u(.47,.99,.885,a,.73),u(.42,1.58,.09,c),u(.47,1.66,.34,a,2.32),u(1.107,1.98,.074,c),u(1.15,2.05,.13,a),e(h,0,2.184,-3,1.08,1.08,.89,c,d,r),u(.435,2.18,.142,a,.79),u(.278,2.31,.235,c,.47);const f=new yi;f.moveTo(0,.58),f.bezierCurveTo(-.2,.86,-.56,.69,-.4,.385),f.quadraticCurveTo(-.32,.23,0,0),f.quadraticCurveTo(.32,.23,.4,.385),f.bezierCurveTo(.56,.69,.2,.86,0,.58);const g=new Io(f,{depth:.12,bevelSegments:2,bevelThickness:.062,bevelSize:.054,curveSegments:11});e(g,0,2.56,-3.06,1,1,1,c,-.12,r),e(g,0,2.62,-3.095,.79,.79,1.56,15024758,-.12,r),s(-.15,3.09,-2.828,.053,16774898,t.lit,1.31);const _={value:0},m=new Qn({uniforms:{t:_},vertexShader:`
      varying vec2 p;
      void main() {
        p = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 p;
      uniform float t;
      void main(){
        float r = length(p);
        vec2 q = p;
        q += sin(19. * p + t * .91) * .013;
        q += cos(34. * p.yx - t) * .008;
        float light = sin(58.*q.x + t)*cos(43.*q.y-t*1.2) + cos(37.*(q.x-q.y)+t*1.7);
        float rim = smoothstep(.95, 1., r);
        float ripple = pow(max(0.,cos((length(q)-.845)*75.-t*4.)),8.);
        vec3 sea = mix(vec3(.039,.42,.67),vec3(.09,.91,.97),r);
        sea += .045 * light + .29 * smoothstep(1.5,1.82,light);
        sea += .7 * ripple * smoothstep(.45,.78,r) + rim * .56;
        gl_FragColor = vec4(sea, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),p=new Dr(1,56);for(const[S,R]of[[2.18,.732],[1.035,2.195]])e(p,0,R,-3,S,S,S,16777215,new We(-Ke/2,0,0),m);const v=new Yu({color:7857663,emissive:4360620,shininess:36,specular:13434879}),x=[];for(let S=0;S<2;S++){const R=S?[[.27,2.319,0],[1.1,3.21,0],[1.912,.729,0]]:[[1.02,2.183,0],[1.45,2.37,0],[1.6,.729,0]],M=new Ka(...R.map(U=>new F(...U))),y=new Nr(M,22,S?.029:.046,6,!1),C=S?8:12;for(let U=0;U<C;U++){const B=U*Zi/C+(S?.35:.18);e(y,0,0,-3,1,1,1,16777215,B,v),x.push({curve:M,a:B,x:ce(B),z:-le(B),rate:1.02+S*.33}),s(R[2][0]*ce(B),.74,-3-R[2][0]*le(B),.116,12779518,t.lit,.32)}}const E=new ja(new No(1,0),new Fn({color:14876671}),x.length*8);E.instanceMatrix.setUsage(Va),n.add(E);const w=new Me,b=new F;return S=>{_.value=S,x.forEach((R,M)=>{for(let y=0;y<8;y++){const C=(S*R.rate+y*.125+M*.611)%1;if(R.curve.getPoint(C,b),y<5){w.position.set(R.x*b.x,b.y,-3+R.z*b.x);const U=le(R.a*5.12+y*8.7);w.position.x-=R.z*U*.084,w.position.y+=U*.042,w.position.z+=R.x*U*.084,w.scale.set(.021,.048,.021)}else{R.curve.getPoint(1,b);const U=le(M*17+y*7.6)*C*.26;w.position.set(R.x*b.x+U,.746+C*(1-C)*(M%3+.92)*.48,-3+R.z*b.x-.5*U),w.scale.setScalar(.031*(1.3-C))}w.updateMatrix(),E.setMatrixAt(M*8+y,w.matrix)}}),E.instanceMatrix.needsUpdate=!0}}function Tg(n,t){const e=new me;e.setAttribute("position",new Wt([0,-.28,0,.55,.04,0,.4,.13,.64,.14,.2,.92,0,.18,.68,-.18,.2,.95,-.48,.14,.69,-.54,.04,-.13,0,-.09,-.84],3));const i=[];for(let c=1;c<9;c++)i.push(0,c,c%8+1);e.setIndex(i);const s=470,r=new ja(e,new Fn({side:Oe}),s);r.instanceMatrix.setUsage(Va),r.frustumCulled=!1,n.add(r);const o=new Me,a=[];for(let c=0;c<s;c++)a.push([t(-13,13),t(-14,14),t(0,8),t(.37,.86),t(.027,.075)]),r.setColorAt(c,new Ot([16772345,16757200,16747959,16767194][c%4]));return(c,l)=>{for(let u=0;u<s;u++){const[h,d,f,g,_]=a[u],m=c*g,p=8-(m+f)%8;o.position.set(h+.73*le(m+u)+1.05*ce(m*.55+d),p,d+.91*ce(m+u)),o.rotation.set(f+m*2.7,3*m+h,f+2.1*m);const v=l?xu.smoothstep(o.position.distanceTo(l.position),.75,2.85):1;o.scale.setScalar(_*v*Math.min(1,p*4,(8-p)*4)),o.updateMatrix(),r.setMatrixAt(u,o.matrix)}r.instanceMatrix.needsUpdate=!0}}function wg(n){const t=Mg(n),e=yg(n,t);Sg(n,t),Eg(t);const i=bg(n,t),s=Tg(n,t.rand);return t.finish(),{obstacles:t.obstacles,update(r,o,a){a&&e.position.copy(a.position),i(r),s(r,a)}}}function Ag(n){const t=new yi;t.moveTo(0,-.9),t.bezierCurveTo(-.22,-.65,-1,.01,-.94,.46),t.bezierCurveTo(-.88,1.02,-.24,1.07,0,.54),t.bezierCurveTo(.24,1.07,.88,1.02,.94,.46),t.bezierCurveTo(1,.01,.22,-.65,0,-.9);const e=new yi;e.moveTo(0,1.3);for(let c=1;c<=8;c++){const l=c*Math.PI/4,u=c%2?.31:1;e.lineTo(.87*u*Math.sin(l),1.3*u*Math.cos(l))}const i=new Yi({color:16761666,emissive:9916685,roughness:.41}),s=new Yi({color:16524122,emissive:8917305,roughness:.3}),r=[t,e].map(c=>new Io(c,{depth:.16,bevelThickness:.12,bevelSize:.09,bevelSegments:2,curveSegments:9})),o=new In,a=Array.from({length:16},(c,l)=>{const u=new ye(r[l%2],l%2?i:s);return o.add(u),u});return n.add(o),(c,l,u,h,d,f)=>{const g=u==="end",_=u==="menu",m=u==="reply";o.visible=g||_||m,o.visible&&(o.position.lerpVectors(c,l,.5),o.rotation.y=h,a.forEach((p,v)=>{const x=v%2===0,E=(v>>1)%2?-1:1,w=_?4.9:g?3.75:2.3,b=(d/w+v*.381)%1;if(p.visible=(f||!x)&&(g||v<8)&&(!m||d<w),!p.visible)return;const S=.79+.24*(.5+.5*Math.sin(v*11+3*b))+b*.12,R=(x?.049:.028)*Math.sin(b*Math.PI)*(m?Math.min(d*4,1,(w-d)*3):1);p.scale.setScalar(R),p.position.set(E*S,.94+b*1.35,.015+Math.sin(v*.37)*.12),p.rotation.set(-.19,.4*Math.sin(d*2+v),x?E*(.32+.22*Math.sin(v+d)):d*1.1)}))}}const $i=[{title:"城门口的惯犯",place:"樱花大道",ask:"站住！这个月你已经路过本王的城堡三十二次了。今天又想干什么？",opts:[["我只是路过，顺便路过你的心。",5,8,"那你走慢点。上次路过得太快，本王还没来得及……收过路费。","pose","shy"],["听说这里有 Wi-Fi，我来蹭网。",0,18,"密码是「离我远点」，全小写。……哎！站近点，外面信号差。","smug","glasses"],["想看一下王冠，淘宝同款吗？",-4,25,"对，买一送一。下单三年了，今天才把你这个赠品送到。","shock","grin"]]},{title:"耳朵的秘密",place:"花径转角",ask:"盯着本王的耳朵看了一路。你那颗心，隔着三棵树都听得见。",opts:[["我可以把心跳调成蓝牙模式。",7,5,"不许配对其他设备。……上面写着「连接成功」，你别乱按。","smug","love"],["像两片尊贵的薯片。",-2,16,"你凑这么近，是想听海，还是想听本王嚼碎你的年终奖？","laugh","cold"],["我能摸一下吗？就一下！",2,22,"不行。……手伸出来，掌心朝上。是我的耳朵想碰你。","shy","shy"]]},{title:"暖气的阴谋",place:"东侧花廊",ask:"本王从不脸红。刚才只是城堡的暖气开太大了。对，露天的也开了。",opts:[["把空调调成「心动制冷」。",8,7,"遥控器给我。你刚才按的是「送风」，怎么把手也送过来了？","wave","shy"],["你脸红得像熟透的番茄。",-5,20,"厨房！今晚加一道番茄炒蛋。番茄在这儿，笨蛋也在这儿。","shock","grin"],["遵命，陛下。臣先跪为敬。",3,12,"平身！……你先别起来。管家！把订婚用的地毯撤了，谁让你铺的！","bow","shock"]]},{title:"落水考验",place:"许愿喷泉",ask:"认真回答。我跟王冠一起掉水里，你先捞谁？",opts:[["先救你，因为王冠会游泳。",9,4,"它不会。……但本王会。练了三年，就等你跳下来，换我把你捞走。","pose","love"],["先救王冠，毕竟它比较贵。",-8,10,"恭喜，你和它很般配。婚礼就在水底办，我负责往里扔硬币。","collar","cold"],["我先拍照发朋友圈。",-3,30,"记得选双人合照。三、二、一……你也给本王下来吧！","shock","laugh"]]},{title:"最后的告白",place:"城堡台阶",ask:"最后一个问题。把王冠摘下来，城堡也搬走……你喜欢的是本王，还是本王的王位？",opts:[["喜欢你。王位可以留给我们的猫。",12,3,"我们的……猫？本王没同意啊。……橘的吧，显得富贵。","shy","love"],["王位。你可以坐我旁边。",-10,12,"行。王位刚送去翻修。你先在旁边扎个马步，本王坐哪儿你知道吧？","collar","glasses"],["我喜欢你头上的 Wi-Fi 信号。",-2,28,"很好。即日起更改密码。大写的「滚」，后面加五百二十个感叹号。","laugh","grin"]]}],zo=[{name:"王冠共享协议",kind:"真爱",hint:"好感至少 32，精神污染低于 65",mood:["shy","love"],body:"天王踮起脚，把王冠往他头上一扣。「从今天起，你就是本王唯一认可的麻烦。」刀疤男难得没接话。他正忙着把两个人牵着的手，偷偷换成十指相扣。"},{name:"本王才没有喜欢你",kind:"傲娇",hint:"好感 12～31，精神污染低于 65",mood:["smug","shy"],body:"「只是暂时允许你留下。」她说。刀疤男低头看见，王座旁的小凳子上刻着自己的名字。下面还有一行小字，「暂时，期限九十九年」。"},{name:"请勿靠近王室",kind:"普通",hint:"好感低于 12，精神污染低于 65",mood:["collar","cold"],body:"刀疤男被封为「王国一级噪音源」，礼送出城。他对着禁入告示整理领口，发现背面有一行熟悉的字迹。「下次走侧门。别嚷嚷。」"},{name:"精神污染统治世界",kind:"隐藏",hint:"把精神污染推到 65 或以上",mood:["laugh","grin"],body:"这场告白最终发展成了双人脱口秀。天王负责捧哏，刀疤男负责冷场。第二天王国取消供暖，全靠臣民跺脚取暖。两人巡演的第一站叫「蜜月」。"}],eu=n=>Math.min(100,Math.max(0,n));function oc(n,t){return n>=32&&t<65?0:t>=65?3:n<12?2:1}function Rg(){return{answers:[],used:!1,stage:"walk"}}function Cg(n){return!!n&&Array.isArray(n.answers)&&n.answers.length<=5&&n.answers.every(t=>Number.isInteger(t)&&t>=0&&t<3)&&typeof n.used=="boolean"&&(n.stage==="reply"?n.answers.length>0:["walk","ask"].includes(n.stage)&&n.answers.length<5)}function ac(n){let t=0,e=0;return n.forEach((i,s)=>{const[,r,o]=$i[s].opts[i];t=eu(t+r),e=eu(e+o)}),{affection:t,chaos:e,ending:zo[oc(t,e)].name}}function Pg(n,t){return n.stage!=="ask"||n.answers.length>=$i.length||![0,1,2].includes(t)?!1:(n.stage="reply",n.answers.push(t),!0)}function Lg(n){return!n.answers.length||n.used||n.stage==="end"?!1:(n.answers.pop(),n.used=!0,n.stage="ask",!0)}function Ug(n){return n.stage!=="reply"?!1:(n.stage=n.answers.length===$i.length?"end":"walk",!0)}const{sin:Ze,cos:pn,atan2:cc,abs:po,hypot:Ui,min:xs,max:Xn,exp:ar,PI:Ms}=Math,{clamp:je,lerp:Dg}=xu,sr=(n,t,e)=>new F(n,t,e),cr=n=>cc(Ze(n),pn(n)),nu=[[1.2,3.5,.1],[4.8,1.5,.35],[4.8,-3.5,-.25],[3.1,-6.6,.72],[0,-9,.07]],Di=(n,t)=>cc(t.x-n.x,n.z-t.z),mo=(n,t,e)=>{n.rotation.y+=cr(t-n.rotation.y)*(1-ar(-e*13))};function Ig({root:n,marker:t,stick:e,stickPad:i,quality:s}){const r=new Om,o=new vn(50,1,.04,120),a=new zu({antialias:!0,alpha:!1,powerPreference:"high-performance"});a.shadowMap.enabled=!0,a.shadowMap.type=cu;const c=a.domElement;c.setAttribute("aria-label","樱花庭院 · 拖动转向"),n.appendChild(c);const l=new Yl(16772827,2);l.position.set(-6,12,8),l.castShadow=!0,Object.assign(l.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:.1,far:46}),l.shadow.camera.updateProjectionMatrix(),l.shadow.mapSize.set(2048,2048),l.shadow.bias=-4e-4,l.shadow.normalBias=.016;const u=new Yl(16772601,1.06);u.position.set(4,4,-7),r.add(new M2(16774906,15975132,1.85),l,u);const h=wg(r),d=Ag(r),f=Ql(!1),g=Ql(!0),_=f.root,m=g.root,p=_.position,v=m.position;r.add(_,m);const x=document.createElement("canvas");x.width=x.height=96;const E=x.getContext("2d"),w=E.createRadialGradient(48,48,0,48,48,47);w.addColorStop(0,"#53233888"),w.addColorStop(.65,"#61234544"),w.addColorStop(1,"#54243200"),E.fillStyle=w,E.fillRect(0,0,96,96);const b=new Fn({map:new Za(x),transparent:!0,depthWrite:!1});for(const Q of[_,m]){const rt=new ye(new Gs(1.08,.72),b);rt.rotation.x=-Ms/2,rt.position.y=.027,Q.add(rt)}const S=g.head.crown,R=S.position.clone();function M(Q){const rt=Q?f:g;S.parent!==rt.head.root&&(rt.head.root.add(S),S.position.copy(R),Q&&(S.position.y+=.012))}let y,C,U,B,L;function I(){y=innerWidth,C=innerHeight,U=y/C,B=U<=1.1,L=C<=600&&!B,o.aspect=U,a.shadowMap.enabled=s,a.setPixelRatio(xs(devicePixelRatio,s?1.85:1,Math.sqrt((s?28e5:95e4)/(y*C)))),a.setSize(y,C),o.updateProjectionMatrix()}I(),addEventListener("resize",I);const O=new Set;let V=null,k=null,H=0,Y=0,q=0,ut=.25,W=3.6,X="",ot=0,nt=0,lt=0,yt=0,St=sr(),Mt=0,Pt=0,D=null,et=!1,j=null,it=0,J=0,Et=performance.now(),dt=null;function A(Q,rt){for(const gt of[f,g]){const mt=gt.head.root.getWorldPosition(sr()),At=mt.clone();if(At.y=.63,mt.project(o),At.project(o),mt.z>1||mt.z<0)continue;const Ct=Xn(55,(mt.y-At.y)*.5*C),zt=(Q-(.5+mt.x*.5)*y)/Ct,Dt=(rt-(.5-mt.y*.5)*C)/Ct;if(po(zt)<.36&&Dt>-.39&&Dt<.98)return gt}}function T(){z()&&(it=2.25)}const z=()=>!et&&X==="walk";function st(){z()&&(j=Di(p,v))}function at(){H=Y=0,k=null,i.style.translate="0 0"}function tt(){at(),V=null,O.clear()}addEventListener("blur",tt),document.addEventListener("visibilitychange",tt),addEventListener("keydown",Q=>{if(!z()||Q.metaKey||Q.altKey||Q.ctrlKey)return;const rt=Q.key.toLowerCase();["w","a","s","d","shift","arrowleft","arrowright","arrowup","arrowdown"].includes(rt)&&(Q.repeat||O.add(rt),Q.preventDefault()),rt==="f"&&!Q.repeat&&st(),rt==="q"&&!Q.repeat&&T()}),addEventListener("keyup",Q=>O.delete(Q.key.toLowerCase())),c.addEventListener("pointerdown",Q=>{if(!et&&X==="menu"){const rt=A(Q.clientX,Q.clientY);rt&&(dt={time:0,first:rt});return}!z()||V||(c.setPointerCapture(Q.pointerId),V={id:Q.pointerId,x:Q.clientX,y:Q.clientY,travel:0},j=null)}),c.addEventListener("pointermove",Q=>{!z()||V?.id!==Q.pointerId||(V.travel+=Ui(Q.clientX-V.x,Q.clientY-V.y),q=cr(q+(Q.clientX-V.x)*.0055),ut=je(ut+(Q.clientY-V.y)*.004,-.12,.91),V.x=Q.clientX,V.y=Q.clientY)}),c.addEventListener("wheel",Q=>{z()&&(W=je(W+Q.deltaY*.0025,2.35,5.2))},{passive:!0});function bt(Q){const rt=e.getBoundingClientRect(),gt=rt.width*.365,mt=Q.clientX-rt.left-rt.width/2,At=Q.clientY-rt.top-rt.height/2,Ct=Xn(gt,Ui(mt,At));H=mt/Ct,Y=-At/Ct,i.style.translate=H*gt+"px "+-Y*gt+"px"}e.addEventListener("pointerdown",Q=>{!z()||k!==null||(e.setPointerCapture(Q.pointerId),k=Q.pointerId,bt(Q))}),e.addEventListener("pointermove",Q=>{Q.pointerId===k&&bt(Q)});for(const Q of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(Q,rt=>{rt.pointerId===k&&at()}),c.addEventListener(Q,rt=>{rt.pointerId===V?.id&&(Q==="pointerup"&&V.travel<9&&z()&&A(rt.clientX,rt.clientY)===f&&T(),V=null)});function xt(Q,rt){D=Q,X=D?.stage||"menu",ot=0,it=0,j=null,dt=null,tt();const gt=D?D.answers.length-+(X==="reply"||X==="end"):0;nt=gt;const[mt,At,Ct]=nu[gt];if(J=Ct,St.set(mt,0,At),X==="menu")p.set(-.452,0,4.54),v.set(.452,0,4.47),J=0,yt=0,_.rotation.y=-.075,m.rotation.y=-.066;else if(X==="walk"){if(gt||(p.set(-1.25,0,8),v.copy(St),m.rotation.y=Ms-Di(v,p)),q=Di(p,St),ut=.245,W=3.6,rt?.length===8&&rt.every(Number.isFinite)){const[zt,Dt,ht,N,pt,_t,Rt,Lt]=rt;p.set(je(zt,-12,12),0,je(Dt,-12,13)),v.set(ht,0,N),q=pt,ut=_t,W=Rt,m.rotation.y=Lt}else if(gt&&(v.distanceTo(St)>6.9||rt===!0)){const[zt,Dt,ht]=nu[gt-1];p.set(zt-.96*pn(ht),0,Dt+.96*Ze(ht)),v.copy(St),q=Di(p,v)}_.rotation.y=Ms-q}else if(v.copy(St),p.set(mt-.94*pn(Ct)+.07*Ze(Ct),0,At+.94*Ze(Ct)+.07*pn(Ct)),_.rotation.y=Ct+.46,m.rotation.y=Ct-.44,X==="end"){const{affection:zt,chaos:Dt}=ac(D.answers);Pt=oc(zt,Dt),J=.02,p.set(-.45,0,4.48),v.set(.45,0,4.4),_.rotation.y=J+.15,m.rotation.y=J-.25}M(X==="end"&&Pt===0)}function wt(Q,rt){let gt=!1;for(let mt=0;mt<2;mt++)for(const At of[...h.obstacles,{x:v.x,z:v.z,r:.25}]){const Ct=At.r+.32,zt=Q-At.x,Dt=rt-At.z,ht=Ui(zt,Dt);ht<Ct&&(gt=!0,Q=At.x+(ht?zt/ht:1)*Ct,rt=At.z+(ht?Dt/ht:0)*Ct)}(gt||po(Q)>12||rt>13||rt<-12)&&(Mt=.82),p.set(je(Q,-12,12),0,je(rt,-12,13))}const Ut=(...Q)=>Q.some(rt=>O.has(rt))?1:0;function Bt(Q){j!==null&&(q+=cr(j-q)*(1-ar(-Q*10)),po(cr(j-q))<.02&&(j=null),ut=Dg(ut,.245,1-ar(-Q*10)));const rt=v.distanceTo(St),gt=rt>.01?xs(rt/Q,2.25):0;gt?(mo(m,Ms-Di(v,St),Q),v.lerp(St,xs(1,gt*Q/rt))):mo(m,Ms-Di(v,p),Q);const mt=Ut("d","arrowright")-Ut("a","arrowleft")+H,At=Ut("w","arrowup")-Ut("s","arrowdown")+Y,Ct=Ui(mt,At);let zt=0;if(Mt-=Q,it-=Q,Ct>.07){const jt=(Ze(q)*At+pn(q)*mt)/Ct,te=(-pn(q)*At+Ze(q)*mt)/Ct;zt=(Ut("shift")||Ui(H,Y)>.88?4.2:2.5)*xs(1,Ct),mo(_,cc(jt,te),Q),wt(p.x+jt*zt*Q,p.z+te*zt*Q),it=0}else it>0&&mo(_,-q,Q);f.update(lt,Q,{speed:zt,mood:it>1.96?"collar":it>0?"pose":Mt>0?"collar":"idle"}),g.update(lt,Q,{speed:gt,mood:gt?"idle":it>0&&it<1.84?"grin":ot%6<1.1?"wave":"idle"});const Dt=W*pn(ut),ht=je(xs(it,2.25-it)*3,0,1),N=B?1.08-.55*ht:1.32-.36*ht,pt=sr(p.x-Dt*Ze(q)+N*pn(q),1.28+W*Ze(ut),p.z+Dt*pn(q)+N*Ze(q)),_t=sr(p.x,1.34,p.z);for(const jt of h.obstacles){const te=pt.x-p.x,oe=pt.z-p.z,$t=jt.x-p.x,de=jt.z-p.z,ae=je((te*$t+oe*de)/(te*te+oe*oe),0,1),Ge=Ui($t-te*ae,de-oe*ae);if(Ge<jt.r+.1&&ae>.01){const qs=ae-Math.sqrt((jt.r+.1)**2-Ge**2)/Ui(te,oe);pt.lerp(_t,1-je(qs,.19,1))}}pt.y=Xn(1.64,pt.y),o.position.copy(pt),o.lookAt(p.x+.52*Ze(q)+.53*N*pn(q),1.15,p.z-.52*pn(q)+.53*N*Ze(q)),o.clearViewOffset(),o.fov=B?64:50,o.updateProjectionMatrix(),o.updateMatrixWorld();const Rt=v.clone();Rt.y=2.21,Rt.project(o);const Lt=Rt.z<1&&Rt.z>0&&po(Rt.x)<.94&&Rt.y<.77&&Rt.y>-.77,Qt=cr(Di(p,v)-q);t(Lt,je(y*(Lt?.5+.5*Rt.x:Qt>=0?.945:.055),32,y-32),je(C*(Lt?.5-.5*Rt.y:.5),xs(C*.34,116),C-65),p.distanceTo(v),rt>.05,Qt)}function ct(Q){const rt=X==="menu",gt=X==="end",mt=X==="ask",At=rt||gt;yt+=Q;let Ct,zt=0;if(rt){const ae=yt%10;if(Ct=[ae<3.6?"smug":ae<5.9?"pose":ae<7.25?"collar":ae<8.65?"idle":"smug",ae<3.55?"grin":ae<5.2?"glasses":ae<6.9?"shy":ae<8.23?"cold":"grin"],dt){const Ge=dt.time+=Q,qs=dt.first===f;zt=1-ar(-Ge*6),zt*=je((3.55-Ge)*2,0,1),Ct=qs?[Ge<.24?"idle":Ge<1.95?"pose":"smug",Ge<.68?"glasses":"grin"]:[Ge<.58?"smug":Ge<1.85?"shock":"collar",Ge<.32?"cold":"grin"],Ge>=3.55&&(dt=null,yt=0)}}else gt?Ct=zo[Pt].mood:mt?Ct=[["smug","pose","collar","shock","shy"][nt],["glasses","smug","shy","cold","love"][nt]]:Ct=$i[nt].opts[D.answers[nt]].slice(4,6);const Dt=!At&&ot>.1&&ot<3.5,ht=gt&&Pt===0?sr(0,.89,4.62):null,N=je(ot*1.45,0,1);f.update(lt,Q,{mood:Ct[0],look:At?.13:.1,talk:!1,handTarget:ht,handWeight:N}),g.update(lt,Q,{mood:Ct[1],look:At?.02:-.12,talk:Dt,handTarget:ht,handWeight:N});const pt=p.clone().lerp(v,.5),_t=Ze(lt*.51)*.019,Rt=J+_t,Lt=rt?B?.49:.653:gt&&!B?L?.728:.686:.5,Qt=rt?B?Xn(2.7,1.88/U):Xn(1.64,3.13/U):gt?B?Xn(3,1.96/U):Xn(1.84,(L?3.52:3.3)/U):B?Xn(3.06,2/U):Xn(1.97,2.68/U),jt=rt?B?.46:.43:gt?B?.3:.387:B?.31:L?.319:.335,te=Qt*(1+ar(-ot*4)*.045)*(1+zt*(B?.078:.061)),oe=rt?43:B?54:42,$t=te/(2*Math.tan(oe*Ms/360)),de=1.685;o.position.set(pt.x+Ze(Rt)*$t,de+(rt?.11:.056)+Ze(lt*.7)*.016,pt.z+pn(Rt)*$t),o.lookAt(pt.x,de,pt.z),o.fov=oe,o.setViewOffset(y,C,(.5-Lt)*y,(.5-jt)*C,y,C),o.updateProjectionMatrix()}function Zt(Q){if(requestAnimationFrame(Zt),document.hidden||et){Et=Q;return}const rt=je((Q-Et)/1e3,.001,.1);Et=Q,lt+=rt,ot+=rt,z()?Bt(rt):ct(rt);const gt=X==="menu"||X==="end"&&Pt<=1||X==="reply"&&$i[nt].opts[D.answers[nt]][1]>0;d(p,v,X,J,ot,gt),h.update(lt,rt,o),a.render(r,o)}return xt(null),requestAnimationFrame(Zt),{change:xt,straighten:st,canTalk:()=>z()&&v.distanceTo(St)<.05&&p.distanceTo(v)<2.12,moving:()=>v.distanceTo(St)>=.05,save:()=>[p.x,p.z,v.x,v.z,q,ut,W,m.rotation.y],pause(Q){et=Q,tt()},quality(Q){s=Q,I()},release:tt,pose:T}}const Ng={heart:'<path d="M12 21C7 17 2 13 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 5-5 9-10 13" fill="#ff506f"/><path d="M5 8q.3-2 2-2" stroke="#fff" stroke-width="1.5"/>',play:'<path d="m6 3 15 9-15 9z" fill="#5ad5b5"/>',crown:'<path d="M4 17 2 5l5 5 5-8 5 8 5-5-2 12zM5 20h14" fill="#ffcb45"/><path d="m12 10-1.5 2 1.5 2 1.5-2z" fill="#fa5574" stroke-width="1"/>',book:'<path d="M2 4q5-2 10 2 5-4 10-2v15q-6-1-10 2-4-3-10-2Z" fill="#ffa079"/><path d="M12 6v15M5 8l4 1m-4 3 4 1m6-4 4-1m-4 5 4-1"/>',gear:'<path fill="#90d8ea" d="m10 2-1 3-2 1-3-1-2 4 2 2v2l-2 2 2 4 3-1 2 1 1 3h4l1-3 2-1 3 1 2-4-2-2v-2l2-2-2-4-3 1-2-1-1-3Z"/><circle fill="#fffaed" cx="12" cy="12" r="3.5"/>',star:'<path d="m12 1 3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#ffdc67"/>',sound:'<path fill="#ff9d7a" d="M3 9h4l6-5v16l-6-5H3Z"/><path d="M16 8q4 4 0 8m3-11q6 7 0 14"/>',muted:'<path d="M3 9h4l6-5v16l-6-5H3Z" fill="#fff"/><path d="m16 9 6 6m0-6-6 6"/>',ghost:'<path fill="#c19bff" d="M3 21V11a9 9 0 0 1 18 0v10l-5-3-4 3-4-3Z"/><path d="M8 10l1 1m7-1-1 1" stroke-width="2.7"/>',help:'<path d="M7 8C6 1 18 1 17 8c0 4-5 3-5 7" stroke-width="3"/><circle cx="12" cy="20" r="1" fill="currentColor"/>',full:'<path d="M3 9V4h6m6 0h6v5m0 6v5h-6m-6 0H3v-5" stroke-width="2.6"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16" stroke-width="3"/>',x:'<path d="m5 5 14 14M19 5 5 19" stroke-width="3"/>',home:'<path d="M2 11 12 2l10 9h-3v10h-5v-7h-4v7H5V11Z" fill="#ffa47d"/>',pin:'<path d="M12 22Q4 15 4 10a8 8 0 1 1 16 0q0 5-8 12z" fill="#ff7396"/><circle cx="12" cy="10" r="3" fill="#fff"/>',undo:'<path d="m8 3-6 6 6 6V11h6q7 0 4 6-1 2-5 2h-1q7 3 10-3 2-9-8-9H8Z" fill="#ff8aaa"/>',chat:'<path d="M3 3h18v15h-9l-6 4v-4H3z" fill="#fff6da"/><path d="M7 10h.1m4.8 0h.2m4.8 0h.2" stroke-width="2.8"/>',next:'<path d="m8 4 8 8-8 8" stroke-width="3"/>'},un=n=>'<svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" fill="none" aria-hidden="true">'+Ng[n]+"</svg>";function Fg(){document.querySelectorAll("[data-i]").forEach(n=>n.innerHTML=un(n.dataset.i))}const Og=""+new URL("garden-Bz2cW7Rr.mp3",import.meta.url).href,ie=n=>document.getElementById(n),Ce=(n,t)=>ie(n).hidden=!t,gn=(n,t)=>ie(n).textContent=t,Ne=(n,t)=>ie(n).addEventListener("click",t),_r=new Audio(Og);_r.loop=!0;_r.volume=.38;const sh="heart-recall-v2";let Ji={};try{Ji=JSON.parse(localStorage.getItem(sh))||{}}catch{}let Nn=Cg(Ji.draft)?Ji.draft:null,fi=new Set(Array.isArray(Ji.found)?Ji.found.filter(n=>Number.isInteger(n)&&n>=0&&n<=3):[]),di=Ji.sound!==!1,Ls=Ji.quality!==!1,ne=null,yn,iu,rh=0,lc=!1,oh=!1;const ze=ie("panel");function Go(){try{localStorage.setItem(sh,JSON.stringify({draft:Nn,found:[...fi],sound:di,quality:Ls}))}catch{oh=!0}}function vr(){ne&&ne.stage!=="end"&&(Nn={...ne,answers:ne.answers.slice(),location:ne.stage==="walk"?yn.save():null},Go())}function es(n,t=2250){clearTimeout(iu),gn("toast",n),ie("toast").classList.toggle("on",!!n),n&&(iu=setTimeout(()=>es(""),t))}function Ho(){ie("sound").innerHTML=un(di?"sound":"muted"),ie("sound").title=di?"关闭音乐":"打开音乐",ie("sound").setAttribute("aria-pressed",String(di)),di&&!document.hidden&&lc?_r.paused&&_r.play().catch(()=>{}):_r.pause()}function ah(){di=!di,lc=!0,Ho(),Go()}function Xs(n,t){yn.pause(!0),ze.querySelector("h2").textContent=n,ie("content").replaceChildren();for(const e of t)typeof e=="string"?ie("content").insertAdjacentHTML("beforeend",e):ie("content").append(e);ze.open||ze.showModal(),ze.scrollTop=0,ie("close").focus({preventScroll:!0})}function On(){ze.close(),yn.pause(!1)}ze.addEventListener("cancel",n=>{n.preventDefault(),On()});ze.addEventListener("click",n=>{if(n.target===ze){const{top:t,bottom:e,left:i,right:s}=ze.getBoundingClientRect();(n.clientX<i||n.clientX>s||n.clientY<t||n.clientY>e)&&On()}});function Qe(n,t,e=""){const i=document.createElement("button");return i.innerHTML=n,i.className=e,i.onclick=t,i}function Wi(n,...t){const e=document.createElement("div");return e.className=n,e.append(...t),e}function ch(){Xs("庭院漫游指南",["<article><h3>"+un("pin")+"找到天王</h3>跟着爱心走近天王，等她停下再互动。点爱心或上方地名可转向她。每次聊完，她都会换个地方等你。</article>","<article><h3>"+un("play")+"电脑与手机</h3>电脑用 <b>WASD</b> 或方向键移动，按住 <b>Shift</b> 跑步。拖动转向，滚轮调远近，<b>E</b> 互动，<b>F</b> 找人，<b>Q</b> 摆姿势。<br>手机用左下摇杆，推到底奔跑。右侧滑动转向，点「互动」对话。轻点刀疤男可以耍宝。</article>","<article><h3>"+un("undo")+"一次心动撤回</h3>每局能重选一次。最后一句说出口后，点「查看结局」之前还能反悔。好感度和精神污染共同决定四种结局。</article>",Wi("actions",Qe("知道了",On,"main"))])}function Bg(){Xs("角色档案",["<article><h3>"+un("heart")+"刀疤男 · 23 岁</h3>王国见习邮差，负责把信送到，顺便把自己也送到。每次碰壁先整理领巾，声称是墙主动靠近的。<small>口头禅　「我没迷路。我在等你来指路。」</small></article>","<article><h3>"+un("crown")+"哥布林天王5.0 · 25 岁</h3>掌管樱花庭院的女王。拒绝过四次王室相亲，刚更新了第五版择偶标准。表情管理满分，耳朵保密性为零。<small>未公开条款　「来信的人最好亲自送。」</small></article>","<small>回到主菜单，点一点两位主角，看看谁先绷不住。</small>",Wi("actions",Qe("收起档案",On))])}function zg(){Xs("结局图鉴　"+fi.size+" / 4",zo.map((n,t)=>"<article><h3>"+un(fi.has(t)?["heart","crown","book","ghost"][t]:"star")+(fi.has(t)?n.name:n.kind+"结局 · 未解锁")+"</h3>"+(fi.has(t)?n.body:"<small>"+n.hint+"</small>")+"</article>"))}function Ao(){Xs("游戏设置",[Wi("row","背景音乐",Qe(di?"已开启":"已关闭",()=>{ah(),Ao()})),Wi("row","画质",Qe(Ls?"高清 · 开启阴影":"流畅 · 关闭阴影",()=>{Ls=!Ls,yn.quality(Ls),Go(),Ao()})),"<article><small>"+(oh?"浏览器限制了本地存档，本次游玩仍可继续。":"剧情和已解锁结局保存在当前浏览器。")+" 如果画面卡顿，可以切换到流畅模式。</small></article>",Wi("actions",Qe("完成",On,"main"))])}function su(){Xs("暂停一下",[Wi("stack",Qe("继续游戏",On,"main"),Qe("玩法说明",ch),Qe("游戏设置",Ao),Qe("保存并回主菜单",()=>{vr(),On(),uc()}))])}function uc(){ne=null,es(""),yn.change(null),Ce("menu",!0),Ce("tools",!0),Ce("stats",!1),Ce("pause",!1),Ce("walk",!1),Ce("dialog",!1),Ce("ending",!1),Ce("resume",!!Nn),ie("start").classList.toggle("main",!Nn),ie("start").innerHTML=un("heart")+(Nn?"重新开始":"开始游戏"),gn("count",fi.size+"/4")}function go(n){ze.open&&On(),ne=n?Rg():{...Nn,answers:Nn.answers.slice()},lc=!0,Ho(),Fr(n?null:ne.location||!0),n&&es(matchMedia("(pointer:coarse)").matches?"左手推摇杆，右手滑动转向，靠近天王再互动":"走到爱心下方，靠近天王按 E 互动",2900)}function ru(){if(!(ne?.stage!=="walk"||ze.open)){if(!yn.canTalk()){yn.straighten(),es(yn.moving()?"她在前面等你，跟上去吧！":"再靠近一点，她可不想隔空喊话。",1600);return}ne.stage="ask",Fr()}}function lh(n){!ne||ze.open||!Pg(ne,n)||(Fr(),rh=performance.now()+410)}function uh(){!ne||ze.open||performance.now()<rh||!Ug(ne)||Fr()}function ou(){!ne||ze.open||!Lg(ne)||(Fr(),es("「你撤回了，本王又没失忆。」",2e3))}function Gg(){const n=ac(ne.answers);for(const[t,e]of[["aff",n.affection],["chaos",n.chaos]])gn(t+"Text",e),ie(t).style.width=e+"%";return Ce("back",!!ne.answers.length&&!ne.used),n}function Fr(n){es(""),document.activeElement instanceof HTMLElement&&document.activeElement.blur();const{answers:t,stage:e}=ne,i=t.length-+(e==="reply"||e==="end"),s=$i[i],r=Gg();if(yn.change(ne,n),Ce("menu",!1),Ce("stats",e!=="end"),Ce("walk",e==="walk"),Ce("dialog",e==="ask"||e==="reply"),Ce("ending",e==="end"),Ce("pause",e!=="end"),e==="walk")gn("task",s.place+" · 找到天王"),gn("rounds",i+1+" / 5"),ie("interact").classList.remove("near"),fh(!0);else if(e==="end"){const o=oc(r.affection,r.chaos),a=zo[o];gn("endType",a.kind+"结局"+(fi.has(o)?"":" · 新解锁")),gn("endName",a.name),gn("story",a.body),gn("endStats","好感度 "+r.affection+"　·　精神污染 "+r.chaos),fi.add(o),Nn=null,Go()}else{const o=e==="ask";gn("who","哥布林天王5.0"),gn("chapter","第 "+(i+1)+" 幕　·　"+s.title);const a=s.opts[t[i]],c=ac(t.slice(0,-1));gn("line",o?s.ask:a[3]);const l=u=>u>0?"+"+u:String(u);ie("changes").innerHTML=o?"":"<b>"+un("heart")+"好感度 "+l(r.affection-c.affection)+"</b><b>"+un("ghost")+"精神污染 "+l(r.chaos-c.chaos)+"</b>",ie("choices").replaceChildren(...o?s.opts.map(([u],h)=>Qe("<b>"+(h+1)+"</b>"+u,()=>lh(h))):[Qe((i===4?"查看结局":"去"+$i[i+1].place)+un("next"),uh,"main")])}vr()}let hh=!1;function fh(n){hh=n,ie("pin").classList.toggle("off",n),ie("pin").firstElementChild.innerHTML=un(n?"next":"heart")}function Hg(n,t,e,i,s,r){const o=ie("pin");n===hh&&fh(!n),o.style.left=t+"px",o.style.top=e+"px",o.style.setProperty("--arrow",n||r>=0?"0deg":"180deg");const a=!s&&i<2.12;o.lastElementChild.textContent=a?"天王":i.toFixed(1)+" m",ie("interact").classList.toggle("near",a)}function kg(){Ne("start",()=>{Nn?Xs("重新开始？",["<p>这会替换当前进度。已经解锁的结局会保留。</p>",Wi("actions",Qe("先等等",On),Qe("重新开始",()=>go(!0),"main"))]):go(!0)}),Ne("resume",()=>{Nn&&go(!1)}),Ne("profiles",Bg),Ne("gallery",zg),Ne("settings",Ao),Ne("sound",ah),Ne("pause",su),Ne("close",On),Ne("help",ch),Ne("back",ou),Ne("interact",ru),Ne("pin",yn.straighten),Ne("quest",yn.straighten),Ne("again",()=>go(!0)),Ne("home",uc),Ce("full",!!document.fullscreenEnabled),Ne("full",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{es("当前窗口不支持全屏")}}),addEventListener("keydown",n=>{if(n.repeat||ze.open||!ne||n.ctrlKey||n.altKey||n.metaKey)return;const t=n.key.toLowerCase();t==="escape"&&ne.stage!=="end"?(n.preventDefault(),su()):t==="e"&&ne.stage==="walk"?ru():t==="r"?ou():t>="1"&&t<="3"&&t.length===1&&ne.stage==="ask"?lh(+t-1):(t==="enter"||t===" "||t==="e")&&ne.stage==="reply"&&document.activeElement.tagName!=="BUTTON"&&(n.preventDefault(),uh())}),addEventListener("pagehide",vr),document.addEventListener("visibilitychange",()=>{document.hidden&&vr(),Ho()}),setInterval(()=>{ne?.stage==="walk"&&!ze.open&&vr()},2500)}Fg();Ku.then(()=>{yn=Ig({root:ie("game"),marker:Hg,stick:ie("joystick"),stickPad:ie("joystick").firstElementChild,quality:Ls}),kg(),uc(),Ho(),requestAnimationFrame(()=>Ce("loading",!1))}).catch(n=>{console.error(n),ie("loading").innerHTML="<b>庭院没能打开</b><p>请在支持 WebGL 的浏览器中启用硬件加速。</p>",ie("loading").append(Qe("重新载入",()=>location.reload()))});
