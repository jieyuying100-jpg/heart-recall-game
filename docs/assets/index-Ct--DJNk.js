(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Na="160",tu=0,oc=1,eu=2,Yl=1,Zl=2,Xn=3,vi=0,Ye=1,We=2,fi=0,Us=1,ac=2,cc=3,lc=4,nu=5,Oi=100,iu=101,su=102,hc=103,uc=104,ru=200,ou=201,au=202,cu=203,ya=204,Sa=205,lu=206,hu=207,uu=208,fu=209,du=210,pu=211,mu=212,gu=213,_u=214,vu=0,xu=1,Mu=2,co=3,yu=4,Su=5,Eu=6,bu=7,Eo=0,Tu=1,wu=2,di=0,Au=1,Ru=2,Cu=3,Pu=4,Lu=5,Uu=6,jl=300,Fs=301,Os=302,Ea=303,ba=304,bo=306,lo=1e3,An=1001,Ta=1002,Ve=1003,fc=1004,ko=1005,vn=1006,Du=1007,pr=1008,pi=1009,Iu=1010,Nu=1011,Fa=1012,Jl=1013,oi=1014,ai=1015,mr=1016,$l=1017,Kl=1018,Hi=1020,Fu=1021,Rn=1023,Ou=1024,Bu=1025,ki=1026,Bs=1027,zu=1028,Ql=1029,Gu=1030,th=1031,eh=1033,Vo=33776,Wo=33777,Xo=33778,qo=33779,dc=35840,pc=35841,mc=35842,gc=35843,nh=36196,_c=37492,vc=37496,xc=37808,Mc=37809,yc=37810,Sc=37811,Ec=37812,bc=37813,Tc=37814,wc=37815,Ac=37816,Rc=37817,Cc=37818,Pc=37819,Lc=37820,Uc=37821,Yo=36492,Dc=36494,Ic=36495,Hu=36283,Nc=36284,Fc=36285,Oc=36286,ih=3e3,Vi=3001,ku=3200,Vu=3201,To=0,Wu=1,yn="",ye="srgb",Jn="srgb-linear",Oa="display-p3",wo="display-p3-linear",ho="linear",re="srgb",uo="rec709",fo="p3",ss=7680,Bc=519,Xu=512,qu=513,Yu=514,sh=515,Zu=516,ju=517,Ju=518,$u=519,zc=35044,rh=35048,Gc="300 es",wa=1035,Yn=2e3,po=2001;class ks{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Hc=1234567;const or=Math.PI/180,gr=180/Math.PI;function ts(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[i&255]+Ie[i>>8&255]+Ie[i>>16&255]+Ie[i>>24&255]).toLowerCase()}function Re(n,t,e){return Math.max(t,Math.min(e,n))}function Ba(n,t){return(n%t+t)%t}function Ku(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Qu(n,t,e){return n!==t?(e-n)/(t-n):0}function ar(n,t,e){return(1-e)*n+e*t}function tf(n,t,e,i){return ar(n,t,1-Math.exp(-e*i))}function ef(n,t=1){return t-Math.abs(Ba(n,t*2)-t)}function nf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function sf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function rf(n,t){return n+Math.floor(Math.random()*(t-n+1))}function of(n,t){return n+Math.random()*(t-n)}function af(n){return n*(.5-Math.random())}function cf(n){n!==void 0&&(Hc=n);let t=Hc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function lf(n){return n*or}function hf(n){return n*gr}function Aa(n){return(n&n-1)===0&&n!==0}function uf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function mo(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ff(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),p=o((t-i)/2),d=r((i-t)/2),_=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*p,a*l);break;case"YZY":n.set(c*p,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*p,a*h,a*l);break;case"XZX":n.set(a*h,c*_,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*_,a*l);break;case"ZYZ":n.set(c*_,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Es(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function He(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const oh={DEG2RAD:or,RAD2DEG:gr,generateUUID:ts,clamp:Re,euclideanModulo:Ba,mapLinear:Ku,inverseLerp:Qu,lerp:ar,damp:tf,pingpong:ef,smoothstep:nf,smootherstep:sf,randInt:rf,randFloat:of,randFloatSpread:af,seededRandom:cf,degToRad:lf,radToDeg:hf,isPowerOfTwo:Aa,ceilPowerOfTwo:uf,floorPowerOfTwo:mo,setQuaternionFromProperEuler:ff,normalize:He,denormalize:Es};class ft{constructor(t=0,e=0){ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Yt{constructor(t,e,i,s,r,o,a,c,l){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],p=i[2],d=i[5],_=i[8],g=s[0],m=s[3],f=s[6],M=s[1],x=s[4],E=s[7],P=s[2],w=s[5],S=s[8];return r[0]=o*g+a*M+c*P,r[3]=o*m+a*x+c*w,r[6]=o*f+a*E+c*S,r[1]=l*g+h*M+u*P,r[4]=l*m+h*x+u*w,r[7]=l*f+h*E+u*S,r[2]=p*g+d*M+_*P,r[5]=p*m+d*x+_*w,r[8]=p*f+d*E+_*S,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,p=a*c-h*r,d=l*r-o*c,_=e*u+i*p+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return t[0]=u*g,t[1]=(s*l-h*i)*g,t[2]=(a*i-s*o)*g,t[3]=p*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(i*c-l*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Zo.makeScale(t,e)),this}rotate(t){return this.premultiply(Zo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Zo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Zo=new Yt;function ah(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function go(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function df(){const n=go("canvas");return n.style.display="block",n}const kc={};function cr(n){n in kc||(kc[n]=!0,console.warn(n))}const Vc=new Yt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Wc=new Yt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ur={[Jn]:{transfer:ho,primaries:uo,toReference:n=>n,fromReference:n=>n},[ye]:{transfer:re,primaries:uo,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[wo]:{transfer:ho,primaries:fo,toReference:n=>n.applyMatrix3(Wc),fromReference:n=>n.applyMatrix3(Vc)},[Oa]:{transfer:re,primaries:fo,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Wc),fromReference:n=>n.applyMatrix3(Vc).convertLinearToSRGB()}},pf=new Set([Jn,wo]),ee={enabled:!0,_workingColorSpace:Jn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!pf.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;const i=Ur[t].toReference,s=Ur[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Ur[n].primaries},getTransfer:function(n){return n===yn?ho:Ur[n].transfer}};function Ds(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function jo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let rs;class ch{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{rs===void 0&&(rs=go("canvas")),rs.width=t.width,rs.height=t.height;const i=rs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=rs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=go("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ds(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ds(e[i]/255)*255):e[i]=Ds(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let mf=0;class lh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=ts(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Jo(s[o].image)):r.push(Jo(s[o]))}else r=Jo(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Jo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ch.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let gf=0;class tn extends ks{constructor(t=tn.DEFAULT_IMAGE,e=tn.DEFAULT_MAPPING,i=An,s=An,r=vn,o=pr,a=Rn,c=pi,l=tn.DEFAULT_ANISOTROPY,h=yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=ts(),this.name="",this.source=new lh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(cr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Vi?ye:yn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case lo:t.x=t.x-Math.floor(t.x);break;case An:t.x=t.x<0?0:1;break;case Ta:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case lo:t.y=t.y-Math.floor(t.y);break;case An:t.y=t.y<0?0:1;break;case Ta:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return cr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ye?Vi:ih}set encoding(t){cr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Vi?ye:yn}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=jl;tn.DEFAULT_ANISOTROPY=1;class Ce{constructor(t=0,e=0,i=0,s=1){Ce.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],p=c[1],d=c[5],_=c[9],g=c[2],m=c[6],f=c[10];if(Math.abs(h-p)<.01&&Math.abs(u-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+g)<.1&&Math.abs(_+m)<.1&&Math.abs(l+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,E=(d+1)/2,P=(f+1)/2,w=(h+p)/4,S=(u+g)/4,T=(_+m)/4;return x>E&&x>P?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=w/i,r=S/i):E>P?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=w/s,r=T/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=S/r,s=T/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-_)*(m-_)+(u-g)*(u-g)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(m-_)/M,this.y=(u-g)/M,this.z=(p-h)/M,this.w=Math.acos((l+d+f-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _f extends ks{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e);const s={width:t,height:e,depth:1};i.encoding!==void 0&&(cr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Vi?ye:yn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new tn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new lh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yi extends _f{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class hh extends tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vf extends tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $n{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3];const p=r[o+0],d=r[o+1],_=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=p,t[e+1]=d,t[e+2]=_,t[e+3]=g;return}if(u!==g||c!==p||l!==d||h!==_){let m=1-a;const f=c*p+l*d+h*_+u*g,M=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){const P=Math.sqrt(x),w=Math.atan2(P,f*M);m=Math.sin(m*w)/P,a=Math.sin(a*w)/P}const E=a*M;if(c=c*m+p*E,l=l*m+d*E,h=h*m+_*E,u=u*m+g*E,m===1-a){const P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],p=r[o+1],d=r[o+2],_=r[o+3];return t[e]=a*_+h*u+c*d-l*p,t[e+1]=c*_+h*p+l*u-a*d,t[e+2]=l*_+h*d+a*p-c*u,t[e+3]=h*_-a*u-c*p-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),p=c(i/2),d=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=p*h*u+l*d*_,this._y=l*d*u-p*h*_,this._z=l*h*_+p*d*u,this._w=l*h*u-p*d*_;break;case"YXZ":this._x=p*h*u+l*d*_,this._y=l*d*u-p*h*_,this._z=l*h*_-p*d*u,this._w=l*h*u+p*d*_;break;case"ZXY":this._x=p*h*u-l*d*_,this._y=l*d*u+p*h*_,this._z=l*h*_+p*d*u,this._w=l*h*u-p*d*_;break;case"ZYX":this._x=p*h*u-l*d*_,this._y=l*d*u+p*h*_,this._z=l*h*_-p*d*u,this._w=l*h*u+p*d*_;break;case"YZX":this._x=p*h*u+l*d*_,this._y=l*d*u+p*h*_,this._z=l*h*_-p*d*u,this._w=l*h*u-p*d*_;break;case"XZY":this._x=p*h*u-l*d*_,this._y=l*d*u-p*h*_,this._z=l*h*_+p*d*u,this._w=l*h*u+p*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],p=i+a+u;if(p>0){const d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=o*u+this._w*p,this._x=i*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,i=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return $o.copy(this).projectOnVector(t),this.sub($o)}reflect(t){return this.sub($o.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $o=new F,Xc=new $n;class es{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,En):En.fromBufferAttribute(r,o),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Dr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Dr.copy(i.boundingBox)),Dr.applyMatrix4(t.matrixWorld),this.union(Dr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ys),Ir.subVectors(this.max,Ys),os.subVectors(t.a,Ys),as.subVectors(t.b,Ys),cs.subVectors(t.c,Ys),Kn.subVectors(as,os),Qn.subVectors(cs,as),wi.subVectors(os,cs);let e=[0,-Kn.z,Kn.y,0,-Qn.z,Qn.y,0,-wi.z,wi.y,Kn.z,0,-Kn.x,Qn.z,0,-Qn.x,wi.z,0,-wi.x,-Kn.y,Kn.x,0,-Qn.y,Qn.x,0,-wi.y,wi.x,0];return!Ko(e,os,as,cs,Ir)||(e=[1,0,0,0,1,0,0,0,1],!Ko(e,os,as,cs,Ir))?!1:(Nr.crossVectors(Kn,Qn),e=[Nr.x,Nr.y,Nr.z],Ko(e,os,as,cs,Ir))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const zn=[new F,new F,new F,new F,new F,new F,new F,new F],En=new F,Dr=new es,os=new F,as=new F,cs=new F,Kn=new F,Qn=new F,wi=new F,Ys=new F,Ir=new F,Nr=new F,Ai=new F;function Ko(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ai.fromArray(n,r);const a=s.x*Math.abs(Ai.x)+s.y*Math.abs(Ai.y)+s.z*Math.abs(Ai.z),c=t.dot(Ai),l=e.dot(Ai),h=i.dot(Ai);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const xf=new es,Zs=new F,Qo=new F;class br{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):xf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zs.subVectors(t,this.center);const e=Zs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Zs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zs.copy(t.center).add(Qo)),this.expandByPoint(Zs.copy(t.center).sub(Qo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Gn=new F,ta=new F,Fr=new F,ti=new F,ea=new F,Or=new F,na=new F;class Mf{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ta.copy(t).add(e).multiplyScalar(.5),Fr.copy(e).sub(t).normalize(),ti.copy(this.origin).sub(ta);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Fr),a=ti.dot(this.direction),c=-ti.dot(Fr),l=ti.lengthSq(),h=Math.abs(1-o*o);let u,p,d,_;if(h>0)if(u=o*c-a,p=o*a-c,_=r*h,u>=0)if(p>=-_)if(p<=_){const g=1/h;u*=g,p*=g,d=u*(u+o*p+2*a)+p*(o*u+p+2*c)+l}else p=r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*c)+l;else p=-r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*c)+l;else p<=-_?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+p*(p+2*c)+l):p<=_?(u=0,p=Math.min(Math.max(-r,-c),r),d=p*(p+2*c)+l):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+p*(p+2*c)+l);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ta).addScaledVector(Fr,p),d}intersectSphere(t,e){Gn.subVectors(t.center,this.origin);const i=Gn.dot(this.direction),s=Gn.dot(Gn)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(i=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(i=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-p.z)*u,c=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,c=(t.min.z-p.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,i,s,r){ea.subVectors(e,t),Or.subVectors(i,t),na.crossVectors(ea,Or);let o=this.direction.dot(na),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ti.subVectors(this.origin,t);const c=a*this.direction.dot(Or.crossVectors(ti,Or));if(c<0)return null;const l=a*this.direction.dot(ea.cross(ti));if(l<0||c+l>o)return null;const h=-a*ti.dot(na);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oe{constructor(t,e,i,s,r,o,a,c,l,h,u,p,d,_,g,m){oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,p,d,_,g,m)}set(t,e,i,s,r,o,a,c,l,h,u,p,d,_,g,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=p,f[3]=d,f[7]=_,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/ls.setFromMatrixColumn(t,0).length(),r=1/ls.setFromMatrixColumn(t,1).length(),o=1/ls.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const p=o*h,d=o*u,_=a*h,g=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+_*l,e[5]=p-g*l,e[9]=-a*c,e[2]=g-p*l,e[6]=_+d*l,e[10]=o*c}else if(t.order==="YXZ"){const p=c*h,d=c*u,_=l*h,g=l*u;e[0]=p+g*a,e[4]=_*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-_,e[6]=g+p*a,e[10]=o*c}else if(t.order==="ZXY"){const p=c*h,d=c*u,_=l*h,g=l*u;e[0]=p-g*a,e[4]=-o*u,e[8]=_+d*a,e[1]=d+_*a,e[5]=o*h,e[9]=g-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const p=o*h,d=o*u,_=a*h,g=a*u;e[0]=c*h,e[4]=_*l-d,e[8]=p*l+g,e[1]=c*u,e[5]=g*l+p,e[9]=d*l-_,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const p=o*c,d=o*l,_=a*c,g=a*l;e[0]=c*h,e[4]=g-p*u,e[8]=_*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+_,e[10]=p-g*u}else if(t.order==="XZY"){const p=o*c,d=o*l,_=a*c,g=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=p*u+g,e[5]=o*h,e[9]=d*u-_,e[2]=_*u-d,e[6]=a*h,e[10]=g*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yf,t,Sf)}lookAt(t,e,i){const s=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ei.crossVectors(i,nn),ei.lengthSq()===0&&(Math.abs(i.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ei.crossVectors(i,nn)),ei.normalize(),Br.crossVectors(nn,ei),s[0]=ei.x,s[4]=Br.x,s[8]=nn.x,s[1]=ei.y,s[5]=Br.y,s[9]=nn.y,s[2]=ei.z,s[6]=Br.z,s[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],p=i[9],d=i[13],_=i[2],g=i[6],m=i[10],f=i[14],M=i[3],x=i[7],E=i[11],P=i[15],w=s[0],S=s[4],T=s[8],v=s[12],y=s[1],A=s[5],U=s[9],O=s[13],L=s[2],I=s[6],B=s[10],V=s[14],H=s[3],W=s[7],$=s[11],X=s[15];return r[0]=o*w+a*y+c*L+l*H,r[4]=o*S+a*A+c*I+l*W,r[8]=o*T+a*U+c*B+l*$,r[12]=o*v+a*O+c*V+l*X,r[1]=h*w+u*y+p*L+d*H,r[5]=h*S+u*A+p*I+d*W,r[9]=h*T+u*U+p*B+d*$,r[13]=h*v+u*O+p*V+d*X,r[2]=_*w+g*y+m*L+f*H,r[6]=_*S+g*A+m*I+f*W,r[10]=_*T+g*U+m*B+f*$,r[14]=_*v+g*O+m*V+f*X,r[3]=M*w+x*y+E*L+P*H,r[7]=M*S+x*A+E*I+P*W,r[11]=M*T+x*U+E*B+P*$,r[15]=M*v+x*O+E*V+P*X,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],p=t[10],d=t[14],_=t[3],g=t[7],m=t[11],f=t[15];return _*(+r*c*u-s*l*u-r*a*p+i*l*p+s*a*d-i*c*d)+g*(+e*c*d-e*l*p+r*o*p-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+f*(-s*a*h-e*c*u+e*a*p+s*o*u-i*o*p+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],p=t[10],d=t[11],_=t[12],g=t[13],m=t[14],f=t[15],M=u*m*l-g*p*l+g*c*d-a*m*d-u*c*f+a*p*f,x=_*p*l-h*m*l-_*c*d+o*m*d+h*c*f-o*p*f,E=h*g*l-_*u*l+_*a*d-o*g*d-h*a*f+o*u*f,P=_*u*c-h*g*c-_*a*p+o*g*p+h*a*m-o*u*m,w=e*M+i*x+s*E+r*P;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/w;return t[0]=M*S,t[1]=(g*p*r-u*m*r-g*s*d+i*m*d+u*s*f-i*p*f)*S,t[2]=(a*m*r-g*c*r+g*s*l-i*m*l-a*s*f+i*c*f)*S,t[3]=(u*c*r-a*p*r-u*s*l+i*p*l+a*s*d-i*c*d)*S,t[4]=x*S,t[5]=(h*m*r-_*p*r+_*s*d-e*m*d-h*s*f+e*p*f)*S,t[6]=(_*c*r-o*m*r-_*s*l+e*m*l+o*s*f-e*c*f)*S,t[7]=(o*p*r-h*c*r+h*s*l-e*p*l-o*s*d+e*c*d)*S,t[8]=E*S,t[9]=(_*u*r-h*g*r-_*i*d+e*g*d+h*i*f-e*u*f)*S,t[10]=(o*g*r-_*a*r+_*i*l-e*g*l-o*i*f+e*a*f)*S,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*d-e*a*d)*S,t[12]=P*S,t[13]=(h*g*s-_*u*s+_*i*p-e*g*p-h*i*m+e*u*m)*S,t[14]=(_*a*s-o*g*s-_*i*c+e*g*c+o*i*m-e*a*m)*S,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*p+e*a*p)*S,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,p=r*l,d=r*h,_=r*u,g=o*h,m=o*u,f=a*u,M=c*l,x=c*h,E=c*u,P=i.x,w=i.y,S=i.z;return s[0]=(1-(g+f))*P,s[1]=(d+E)*P,s[2]=(_-x)*P,s[3]=0,s[4]=(d-E)*w,s[5]=(1-(p+f))*w,s[6]=(m+M)*w,s[7]=0,s[8]=(_+x)*S,s[9]=(m-M)*S,s[10]=(1-(p+g))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=ls.set(s[0],s[1],s[2]).length();const o=ls.set(s[4],s[5],s[6]).length(),a=ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],bn.copy(this);const l=1/r,h=1/o,u=1/a;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,e.setFromRotationMatrix(bn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Yn){const c=this.elements,l=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),p=(i+s)/(i-s);let d,_;if(a===Yn)d=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===po)d=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Yn){const c=this.elements,l=1/(e-t),h=1/(i-s),u=1/(o-r),p=(e+t)*l,d=(i+s)*h;let _,g;if(a===Yn)_=(o+r)*u,g=-2*u;else if(a===po)_=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=g,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const ls=new F,bn=new oe,yf=new F(0,0,0),Sf=new F(1,1,1),ei=new F,Br=new F,nn=new F,qc=new oe,Yc=new $n;class Xe{constructor(t=0,e=0,i=0,s=Xe.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return qc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yc.setFromEuler(this),this.setFromQuaternion(Yc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xe.DEFAULT_ORDER="XYZ";class uh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ef=0;const Zc=new F,hs=new $n,Hn=new oe,zr=new F,js=new F,bf=new F,Tf=new $n,jc=new F(1,0,0),Jc=new F(0,1,0),$c=new F(0,0,1),wf={type:"added"},Af={type:"removed"};class Se extends ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Se.DEFAULT_UP.clone();const t=new F,e=new Xe,i=new $n,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Yt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=Se.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(jc,t)}rotateY(t){return this.rotateOnAxis(Jc,t)}rotateZ(t){return this.rotateOnAxis($c,t)}translateOnAxis(t,e){return Zc.copy(t).applyQuaternion(this.quaternion),this.position.add(Zc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jc,t)}translateY(t){return this.translateOnAxis(Jc,t)}translateZ(t){return this.translateOnAxis($c,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?zr.copy(t):zr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(js,zr,this.up):Hn.lookAt(zr,js,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(Hn),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(wf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Af)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,bf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,Tf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++){const r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++){const a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),d=o(t.animations),_=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Se.DEFAULT_UP=new F(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Tn=new F,kn=new F,ia=new F,Vn=new F,us=new F,fs=new F,Kc=new F,sa=new F,ra=new F,oa=new F;let Gr=!1;class wn{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Tn.subVectors(t,e),s.cross(Tn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Tn.subVectors(s,e),kn.subVectors(i,e),ia.subVectors(t,e);const o=Tn.dot(Tn),a=Tn.dot(kn),c=Tn.dot(ia),l=kn.dot(kn),h=kn.dot(ia),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const p=1/u,d=(l*c-a*h)*p,_=(o*h-a*c)*p;return r.set(1-d-_,_,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getUV(t,e,i,s,r,o,a,c){return Gr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Gr=!0),this.getInterpolation(t,e,i,s,r,o,a,c)}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vn.x),c.addScaledVector(o,Vn.y),c.addScaledVector(a,Vn.z),c)}static isFrontFacing(t,e,i,s){return Tn.subVectors(i,e),kn.subVectors(t,e),Tn.cross(kn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),Tn.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return wn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return wn.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return Gr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Gr=!0),wn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return wn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return wn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return wn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;us.subVectors(s,i),fs.subVectors(r,i),sa.subVectors(t,i);const c=us.dot(sa),l=fs.dot(sa);if(c<=0&&l<=0)return e.copy(i);ra.subVectors(t,s);const h=us.dot(ra),u=fs.dot(ra);if(h>=0&&u<=h)return e.copy(s);const p=c*u-h*l;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(us,o);oa.subVectors(t,r);const d=us.dot(oa),_=fs.dot(oa);if(_>=0&&d<=_)return e.copy(r);const g=d*l-c*_;if(g<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(i).addScaledVector(fs,a);const m=h*_-d*u;if(m<=0&&u-h>=0&&d-_>=0)return Kc.subVectors(r,s),a=(u-h)/(u-h+(d-_)),e.copy(s).addScaledVector(Kc,a);const f=1/(m+g+p);return o=g*f,a=p*f,e.copy(i).addScaledVector(us,o).addScaledVector(fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},Hr={h:0,s:0,l:0};function aa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Ot{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ee.workingColorSpace){if(t=Ba(t,1),e=Re(e,0,1),i=Re(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=aa(o,r,t+1/3),this.g=aa(o,r,t),this.b=aa(o,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=ye){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ye){const i=fh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}copyLinearToSRGB(t){return this.r=jo(t.r),this.g=jo(t.g),this.b=jo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ye){return ee.fromWorkingColorSpace(Ne.copy(this),t),Math.round(Re(Ne.r*255,0,255))*65536+Math.round(Re(Ne.g*255,0,255))*256+Math.round(Re(Ne.b*255,0,255))}getHexString(t=ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Ne.copy(this),e);const i=Ne.r,s=Ne.g,r=Ne.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=ye){ee.fromWorkingColorSpace(Ne.copy(this),t);const e=Ne.r,i=Ne.g,s=Ne.b;return t!==ye?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(Hr);const i=ar(ni.h,Hr.h,e),s=ar(ni.s,Hr.s,e),r=ar(ni.l,Hr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ne=new Ot;Ot.NAMES=fh;let Rf=0;class ns extends ks{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=Us,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ya,this.blendDst=Sa,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(i.blending=this.blending),this.side!==vi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ya&&(i.blendSrc=this.blendSrc),this.blendDst!==Sa&&(i.blendDst=this.blendDst),this.blendEquation!==Oi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==co&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Nn extends ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const xe=new F,kr=new ft;class ln{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=zc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)kr.fromBufferAttribute(this,e),kr.applyMatrix3(t),this.setXY(e,kr.x,kr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Es(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=He(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Es(e,this.array)),e}setX(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Es(e,this.array)),e}setY(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Es(e,this.array)),e}setZ(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Es(e,this.array)),e}setW(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),i=He(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),i=He(i,this.array),s=He(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),i=He(i,this.array),s=He(s,this.array),r=He(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zc&&(t.usage=this.usage),t}}class dh extends ln{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class ph extends ln{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Wt extends ln{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Cf=0;const fn=new oe,ca=new Se,ds=new F,sn=new es,Js=new es,Ae=new F;class ve extends ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ah(t)?ph:dh)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,i){return fn.makeTranslation(t,e,i),this.applyMatrix4(fn),this}scale(t,e,i){return fn.makeScale(t,e,i),this.applyMatrix4(fn),this}lookAt(t){return ca.lookAt(t),ca.updateMatrix(),this.applyMatrix4(ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(t){const e=[];for(let i=0,s=t.length;i<s;i++){const r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Wt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new br);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new F,1/0);return}if(t){const i=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Js.setFromBufferAttribute(a),this.morphTargetsRelative?(Ae.addVectors(sn.min,Js.min),sn.expandByPoint(Ae),Ae.addVectors(sn.max,Js.max),sn.expandByPoint(Ae)):(sn.expandByPoint(Js.min),sn.expandByPoint(Js.max))}sn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ae.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ae));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ae.fromBufferAttribute(a,l),c&&(ds.fromBufferAttribute(t,l),Ae.add(ds)),s=Math.max(s,i.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*a),4));const c=this.getAttribute("tangent").array,l=[],h=[];for(let y=0;y<a;y++)l[y]=new F,h[y]=new F;const u=new F,p=new F,d=new F,_=new ft,g=new ft,m=new ft,f=new F,M=new F;function x(y,A,U){u.fromArray(s,y*3),p.fromArray(s,A*3),d.fromArray(s,U*3),_.fromArray(o,y*2),g.fromArray(o,A*2),m.fromArray(o,U*2),p.sub(u),d.sub(u),g.sub(_),m.sub(_);const O=1/(g.x*m.y-m.x*g.y);isFinite(O)&&(f.copy(p).multiplyScalar(m.y).addScaledVector(d,-g.y).multiplyScalar(O),M.copy(d).multiplyScalar(g.x).addScaledVector(p,-m.x).multiplyScalar(O),l[y].add(f),l[A].add(f),l[U].add(f),h[y].add(M),h[A].add(M),h[U].add(M))}let E=this.groups;E.length===0&&(E=[{start:0,count:i.length}]);for(let y=0,A=E.length;y<A;++y){const U=E[y],O=U.start,L=U.count;for(let I=O,B=O+L;I<B;I+=3)x(i[I+0],i[I+1],i[I+2])}const P=new F,w=new F,S=new F,T=new F;function v(y){S.fromArray(r,y*3),T.copy(S);const A=l[y];P.copy(A),P.sub(S.multiplyScalar(S.dot(A))).normalize(),w.crossVectors(T,A);const O=w.dot(h[y])<0?-1:1;c[y*4]=P.x,c[y*4+1]=P.y,c[y*4+2]=P.z,c[y*4+3]=O}for(let y=0,A=E.length;y<A;++y){const U=E[y],O=U.start,L=U.count;for(let I=O,B=O+L;I<B;I+=3)v(i[I+0]),v(i[I+1]),v(i[I+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ln(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);const s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,h=new F,u=new F;if(t)for(let p=0,d=t.count;p<d;p+=3){const _=t.getX(p+0),g=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,p=new l.constructor(c.length*h);let d=0,_=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*h;for(let f=0;f<h;f++)p[_++]=l[d++]}return new ln(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ve,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const p=l[h],d=t(p,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,p=l.length;u<p;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qc=new oe,Ri=new Mf,Vr=new br,tl=new F,ps=new F,ms=new F,gs=new F,la=new F,Wr=new F,Xr=new ft,qr=new ft,Yr=new ft,el=new F,nl=new F,il=new F,Zr=new F,jr=new F;class Ee extends Se{constructor(t=new ve,e=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Wr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(la.fromBufferAttribute(u,t),o?Wr.addScaledVector(la,h):Wr.addScaledVector(la.sub(e),h))}e.add(Wr)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vr.copy(i.boundingSphere),Vr.applyMatrix4(r),Ri.copy(t.ray).recast(t.near),!(Vr.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(Vr,tl)===null||Ri.origin.distanceToSquared(tl)>(t.far-t.near)**2))&&(Qc.copy(r).invert(),Ri.copy(t.ray).applyMatrix4(Qc),!(i.boundingBox!==null&&Ri.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ri)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=p.length;_<g;_++){const m=p[_],f=o[m.materialIndex],M=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let E=M,P=x;E<P;E+=3){const w=a.getX(E),S=a.getX(E+1),T=a.getX(E+2);s=Jr(this,f,t,i,l,h,u,w,S,T),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const _=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=_,f=g;m<f;m+=3){const M=a.getX(m),x=a.getX(m+1),E=a.getX(m+2);s=Jr(this,o,t,i,l,h,u,M,x,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,g=p.length;_<g;_++){const m=p[_],f=o[m.materialIndex],M=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let E=M,P=x;E<P;E+=3){const w=E,S=E+1,T=E+2;s=Jr(this,f,t,i,l,h,u,w,S,T),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const _=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let m=_,f=g;m<f;m+=3){const M=m,x=m+1,E=m+2;s=Jr(this,o,t,i,l,h,u,M,x,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Pf(n,t,e,i,s,r,o,a){let c;if(t.side===Ye?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===vi,a),c===null)return null;jr.copy(a),jr.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(jr);return l<e.near||l>e.far?null:{distance:l,point:jr.clone(),object:n}}function Jr(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,ps),n.getVertexPosition(c,ms),n.getVertexPosition(l,gs);const h=Pf(n,t,e,i,ps,ms,gs,Zr);if(h){s&&(Xr.fromBufferAttribute(s,a),qr.fromBufferAttribute(s,c),Yr.fromBufferAttribute(s,l),h.uv=wn.getInterpolation(Zr,ps,ms,gs,Xr,qr,Yr,new ft)),r&&(Xr.fromBufferAttribute(r,a),qr.fromBufferAttribute(r,c),Yr.fromBufferAttribute(r,l),h.uv1=wn.getInterpolation(Zr,ps,ms,gs,Xr,qr,Yr,new ft),h.uv2=h.uv1),o&&(el.fromBufferAttribute(o,a),nl.fromBufferAttribute(o,c),il.fromBufferAttribute(o,l),h.normal=wn.getInterpolation(Zr,ps,ms,gs,el,nl,il,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new F,materialIndex:0};wn.getNormal(ps,ms,gs,u.normal),h.face=u}return h}class Ei extends ve{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let p=0,d=0;_("z","y","x",-1,-1,i,e,t,o,r,0),_("z","y","x",1,-1,i,e,-t,o,r,1),_("x","z","y",1,1,t,i,e,s,o,2),_("x","z","y",1,-1,t,i,-e,s,o,3),_("x","y","z",1,-1,t,e,i,s,r,4),_("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2));function _(g,m,f,M,x,E,P,w,S,T,v){const y=E/S,A=P/T,U=E/2,O=P/2,L=w/2,I=S+1,B=T+1;let V=0,H=0;const W=new F;for(let $=0;$<B;$++){const X=$*A-O;for(let rt=0;rt<I;rt++){const G=rt*y-U;W[g]=G*M,W[m]=X*x,W[f]=L,l.push(W.x,W.y,W.z),W[g]=0,W[m]=0,W[f]=w>0?1:-1,h.push(W.x,W.y,W.z),u.push(rt/S),u.push(1-$/T),V+=1}}for(let $=0;$<T;$++)for(let X=0;X<S;X++){const rt=p+X+I*$,G=p+X+I*($+1),q=p+(X+1)+I*($+1),st=p+(X+1)+I*$;c.push(rt,G,st),c.push(G,q,st),H+=6}a.addGroup(d,H,v),d+=H,p+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ei(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function zs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ke(n){const t={};for(let e=0;e<n.length;e++){const i=zs(n[e]);for(const s in i)t[s]=i[s]}return t}function Lf(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function mh(n){return n.getRenderTarget()===null?n.outputColorSpace:ee.workingColorSpace}const Uf={clone:zs,merge:ke};var Df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,If=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xi extends ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Df,this.fragmentShader=If,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=Lf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class gh extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class xn extends gh{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(or*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(or*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const _s=-90,vs=1;class Nf extends Se{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new xn(_s,vs,t,e);s.layers=this.layers,this.add(s);const r=new xn(_s,vs,t,e);r.layers=this.layers,this.add(r);const o=new xn(_s,vs,t,e);o.layers=this.layers,this.add(o);const a=new xn(_s,vs,t,e);a.layers=this.layers,this.add(a);const c=new xn(_s,vs,t,e);c.layers=this.layers,this.add(c);const l=new xn(_s,vs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Yn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===po)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,p,d),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class _h extends tn{constructor(t,e,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Fs,super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ff extends Yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(cr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Vi?ye:yn),this.texture=new _h(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:vn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ei(5,5,5),r=new xi({name:"CubemapFromEquirect",uniforms:zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ye,blending:fi});r.uniforms.tEquirect.value=e;const o=new Ee(s,r),a=e.minFilter;return e.minFilter===pr&&(e.minFilter=vn),new Nf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}const ha=new F,Of=new F,Bf=new Yt;class Ni{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=ha.subVectors(i,e).cross(Of.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ha),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Bf.getNormalMatrix(t),s=this.coplanarPoint(ha).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ci=new br,$r=new F;class za{constructor(t=new Ni,e=new Ni,i=new Ni,s=new Ni,r=new Ni,o=new Ni){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Yn){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],p=s[7],d=s[8],_=s[9],g=s[10],m=s[11],f=s[12],M=s[13],x=s[14],E=s[15];if(i[0].setComponents(c-r,p-l,m-d,E-f).normalize(),i[1].setComponents(c+r,p+l,m+d,E+f).normalize(),i[2].setComponents(c+o,p+h,m+_,E+M).normalize(),i[3].setComponents(c-o,p-h,m-_,E-M).normalize(),i[4].setComponents(c-a,p-u,m-g,E-x).normalize(),e===Yn)i[5].setComponents(c+a,p+u,m+g,E+x).normalize();else if(e===po)i[5].setComponents(a,u,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(t){return Ci.center.set(0,0,0),Ci.radius=.7071067811865476,Ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if($r.x=s.normal.x>0?t.max.x:t.min.x,$r.y=s.normal.y>0?t.max.y:t.min.y,$r.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($r)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function vh(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function zf(n,t){const e=t.isWebGL2,i=new WeakMap;function s(l,h){const u=l.array,p=l.usage,d=u.byteLength,_=n.createBuffer();n.bindBuffer(h,_),n.bufferData(h,u,p),l.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)g=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:_,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function r(l,h,u){const p=h.array,d=h._updateRange,_=h.updateRanges;if(n.bindBuffer(u,l),d.count===-1&&_.length===0&&n.bufferSubData(u,0,p),_.length!==0){for(let g=0,m=_.length;g<m;g++){const f=_[g];e?n.bufferSubData(u,f.start*p.BYTES_PER_ELEMENT,p,f.start,f.count):n.bufferSubData(u,f.start*p.BYTES_PER_ELEMENT,p.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}d.count!==-1&&(e?n.bufferSubData(u,d.offset*p.BYTES_PER_ELEMENT,p,d.offset,d.count):n.bufferSubData(u,d.offset*p.BYTES_PER_ELEMENT,p.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const h=i.get(l);h&&(n.deleteBuffer(h.buffer),i.delete(l))}function c(l,h){if(l.isGLBufferAttribute){const p=i.get(l);(!p||p.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);const u=i.get(l);if(u===void 0)i.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}class Gs extends ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,p=e/c,d=[],_=[],g=[],m=[];for(let f=0;f<h;f++){const M=f*p-o;for(let x=0;x<l;x++){const E=x*u-r;_.push(E,-M,0),g.push(0,0,1),m.push(x/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let M=0;M<a;M++){const x=M+l*f,E=M+l*(f+1),P=M+1+l*(f+1),w=M+1+l*f;d.push(x,E,w),d.push(E,P,w)}this.setIndex(d),this.setAttribute("position",new Wt(_,3)),this.setAttribute("normal",new Wt(g,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gs(t.width,t.height,t.widthSegments,t.heightSegments)}}var Gf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hf=`#ifdef USE_ALPHAHASH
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
#endif`,kf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Xf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qf=`#ifdef USE_AOMAP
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
#endif`,Yf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zf=`#ifdef USE_BATCHING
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
#endif`,jf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Jf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qf=`#ifdef USE_IRIDESCENCE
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
#endif`,td=`#ifdef USE_BUMPMAP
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
#endif`,ed=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,cd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,ld=`#define PI 3.141592653589793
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
} // validated`,hd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ud=`vec3 transformedNormal = objectNormal;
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
#endif`,fd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,md=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gd="gl_FragColor = linearToOutputTexel( gl_FragColor );",_d=`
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
}`,vd=`#ifdef USE_ENVMAP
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
#endif`,xd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Md=`#ifdef USE_ENVMAP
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
#endif`,yd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sd=`#ifdef USE_ENVMAP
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
#endif`,Ed=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Td=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ad=`#ifdef USE_GRADIENTMAP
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
}`,Rd=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Cd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ud=`uniform bool receiveShadow;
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
#endif`,Dd=`#ifdef USE_ENVMAP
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
#endif`,Id=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bd=`PhysicalMaterial material;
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
#endif`,zd=`struct PhysicalMaterial {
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
}`,Gd=`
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
#endif`,Hd=`#if defined( RE_IndirectDiffuse )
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
#endif`,kd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,qd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Yd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jd=`#if defined( USE_POINTS_UV )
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
#endif`,$d=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qd=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tp=`#ifdef USE_MORPHNORMALS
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
#endif`,ep=`#ifdef USE_MORPHTARGETS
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
#endif`,np=`#ifdef USE_MORPHTARGETS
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
#endif`,ip=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cp=`#ifdef USE_NORMALMAP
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
#endif`,lp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,up=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ep=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bp=`float getShadowMask() {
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
}`,Tp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wp=`#ifdef USE_SKINNING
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
#endif`,Ap=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rp=`#ifdef USE_SKINNING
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
#endif`,Cp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Up=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dp=`#ifdef USE_TRANSMISSION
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
#endif`,Ip=`#ifdef USE_TRANSMISSION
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gp=`uniform sampler2D t2D;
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`#include <common>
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
}`,qp=`#if DEPTH_PACKING == 3200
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
}`,Yp=`#define DISTANCE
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
}`,Zp=`#define DISTANCE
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`uniform float scale;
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
}`,Kp=`uniform vec3 diffuse;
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
}`,Qp=`#include <common>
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
}`,t0=`uniform vec3 diffuse;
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
}`,e0=`#define LAMBERT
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
}`,n0=`#define LAMBERT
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
}`,i0=`#define MATCAP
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
}`,s0=`#define MATCAP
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
}`,r0=`#define NORMAL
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
}`,o0=`#define NORMAL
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
}`,a0=`#define PHONG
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
}`,c0=`#define PHONG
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
}`,l0=`#define STANDARD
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
}`,h0=`#define STANDARD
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
}`,u0=`#define TOON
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
}`,f0=`#define TOON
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
}`,d0=`uniform float size;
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#include <common>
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
}`,g0=`uniform vec3 color;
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
}`,_0=`uniform float rotation;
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
}`,v0=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:Gf,alphahash_pars_fragment:Hf,alphamap_fragment:kf,alphamap_pars_fragment:Vf,alphatest_fragment:Wf,alphatest_pars_fragment:Xf,aomap_fragment:qf,aomap_pars_fragment:Yf,batching_pars_vertex:Zf,batching_vertex:jf,begin_vertex:Jf,beginnormal_vertex:$f,bsdfs:Kf,iridescence_fragment:Qf,bumpmap_pars_fragment:td,clipping_planes_fragment:ed,clipping_planes_pars_fragment:nd,clipping_planes_pars_vertex:id,clipping_planes_vertex:sd,color_fragment:rd,color_pars_fragment:od,color_pars_vertex:ad,color_vertex:cd,common:ld,cube_uv_reflection_fragment:hd,defaultnormal_vertex:ud,displacementmap_pars_vertex:fd,displacementmap_vertex:dd,emissivemap_fragment:pd,emissivemap_pars_fragment:md,colorspace_fragment:gd,colorspace_pars_fragment:_d,envmap_fragment:vd,envmap_common_pars_fragment:xd,envmap_pars_fragment:Md,envmap_pars_vertex:yd,envmap_physical_pars_fragment:Dd,envmap_vertex:Sd,fog_vertex:Ed,fog_pars_vertex:bd,fog_fragment:Td,fog_pars_fragment:wd,gradientmap_pars_fragment:Ad,lightmap_fragment:Rd,lightmap_pars_fragment:Cd,lights_lambert_fragment:Pd,lights_lambert_pars_fragment:Ld,lights_pars_begin:Ud,lights_toon_fragment:Id,lights_toon_pars_fragment:Nd,lights_phong_fragment:Fd,lights_phong_pars_fragment:Od,lights_physical_fragment:Bd,lights_physical_pars_fragment:zd,lights_fragment_begin:Gd,lights_fragment_maps:Hd,lights_fragment_end:kd,logdepthbuf_fragment:Vd,logdepthbuf_pars_fragment:Wd,logdepthbuf_pars_vertex:Xd,logdepthbuf_vertex:qd,map_fragment:Yd,map_pars_fragment:Zd,map_particle_fragment:jd,map_particle_pars_fragment:Jd,metalnessmap_fragment:$d,metalnessmap_pars_fragment:Kd,morphcolor_vertex:Qd,morphnormal_vertex:tp,morphtarget_pars_vertex:ep,morphtarget_vertex:np,normal_fragment_begin:ip,normal_fragment_maps:sp,normal_pars_fragment:rp,normal_pars_vertex:op,normal_vertex:ap,normalmap_pars_fragment:cp,clearcoat_normal_fragment_begin:lp,clearcoat_normal_fragment_maps:hp,clearcoat_pars_fragment:up,iridescence_pars_fragment:fp,opaque_fragment:dp,packing:pp,premultiplied_alpha_fragment:mp,project_vertex:gp,dithering_fragment:_p,dithering_pars_fragment:vp,roughnessmap_fragment:xp,roughnessmap_pars_fragment:Mp,shadowmap_pars_fragment:yp,shadowmap_pars_vertex:Sp,shadowmap_vertex:Ep,shadowmask_pars_fragment:bp,skinbase_vertex:Tp,skinning_pars_vertex:wp,skinning_vertex:Ap,skinnormal_vertex:Rp,specularmap_fragment:Cp,specularmap_pars_fragment:Pp,tonemapping_fragment:Lp,tonemapping_pars_fragment:Up,transmission_fragment:Dp,transmission_pars_fragment:Ip,uv_pars_fragment:Np,uv_pars_vertex:Fp,uv_vertex:Op,worldpos_vertex:Bp,background_vert:zp,background_frag:Gp,backgroundCube_vert:Hp,backgroundCube_frag:kp,cube_vert:Vp,cube_frag:Wp,depth_vert:Xp,depth_frag:qp,distanceRGBA_vert:Yp,distanceRGBA_frag:Zp,equirect_vert:jp,equirect_frag:Jp,linedashed_vert:$p,linedashed_frag:Kp,meshbasic_vert:Qp,meshbasic_frag:t0,meshlambert_vert:e0,meshlambert_frag:n0,meshmatcap_vert:i0,meshmatcap_frag:s0,meshnormal_vert:r0,meshnormal_frag:o0,meshphong_vert:a0,meshphong_frag:c0,meshphysical_vert:l0,meshphysical_frag:h0,meshtoon_vert:u0,meshtoon_frag:f0,points_vert:d0,points_frag:p0,shadow_vert:m0,shadow_frag:g0,sprite_vert:_0,sprite_frag:v0},Mt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Un={basic:{uniforms:ke([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:ke([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:ke([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:ke([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:ke([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:ke([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:ke([Mt.points,Mt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:ke([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:ke([Mt.common,Mt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:ke([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:ke([Mt.sprite,Mt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:ke([Mt.common,Mt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:ke([Mt.lights,Mt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Un.physical={uniforms:ke([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const Kr={r:0,b:0,g:0};function x0(n,t,e,i,s,r,o){const a=new Ot(0);let c=r===!0?0:1,l,h,u=null,p=0,d=null;function _(m,f){let M=!1,x=f.isScene===!0?f.background:null;x&&x.isTexture&&(x=(f.backgroundBlurriness>0?e:t).get(x)),x===null?g(a,c):x&&x.isColor&&(g(x,1),M=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),x&&(x.isCubeTexture||x.mapping===bo)?(h===void 0&&(h=new Ee(new Ei(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:zs(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=ee.getTransfer(x.colorSpace)!==re,(u!==x||p!==x.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=x,p=x.version,d=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ee(new Gs(2,2),new xi({name:"BackgroundMaterial",uniforms:zs(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=ee.getTransfer(x.colorSpace)!==re,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||p!==x.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,p=x.version,d=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,f){m.getRGB(Kr,mh(n)),i.buffers.color.setClear(Kr.r,Kr.g,Kr.b,f,o)}return{getClearColor:function(){return a},setClearColor:function(m,f=1){a.set(m),c=f,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,g(a,c)},render:_}}function M0(n,t,e,i){const s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},c=m(null);let l=c,h=!1;function u(L,I,B,V,H){let W=!1;if(o){const $=g(V,B,I);l!==$&&(l=$,d(l.object)),W=f(L,V,B,H),W&&M(L,V,B,H)}else{const $=I.wireframe===!0;(l.geometry!==V.id||l.program!==B.id||l.wireframe!==$)&&(l.geometry=V.id,l.program=B.id,l.wireframe=$,W=!0)}H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(W||h)&&(h=!1,T(L,I,B,V),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function p(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function d(L){return i.isWebGL2?n.bindVertexArray(L):r.bindVertexArrayOES(L)}function _(L){return i.isWebGL2?n.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function g(L,I,B){const V=B.wireframe===!0;let H=a[L.id];H===void 0&&(H={},a[L.id]=H);let W=H[I.id];W===void 0&&(W={},H[I.id]=W);let $=W[V];return $===void 0&&($=m(p()),W[V]=$),$}function m(L){const I=[],B=[],V=[];for(let H=0;H<s;H++)I[H]=0,B[H]=0,V[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:B,attributeDivisors:V,object:L,attributes:{},index:null}}function f(L,I,B,V){const H=l.attributes,W=I.attributes;let $=0;const X=B.getAttributes();for(const rt in X)if(X[rt].location>=0){const q=H[rt];let st=W[rt];if(st===void 0&&(rt==="instanceMatrix"&&L.instanceMatrix&&(st=L.instanceMatrix),rt==="instanceColor"&&L.instanceColor&&(st=L.instanceColor)),q===void 0||q.attribute!==st||st&&q.data!==st.data)return!0;$++}return l.attributesNum!==$||l.index!==V}function M(L,I,B,V){const H={},W=I.attributes;let $=0;const X=B.getAttributes();for(const rt in X)if(X[rt].location>=0){let q=W[rt];q===void 0&&(rt==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),rt==="instanceColor"&&L.instanceColor&&(q=L.instanceColor));const st={};st.attribute=q,q&&q.data&&(st.data=q.data),H[rt]=st,$++}l.attributes=H,l.attributesNum=$,l.index=V}function x(){const L=l.newAttributes;for(let I=0,B=L.length;I<B;I++)L[I]=0}function E(L){P(L,0)}function P(L,I){const B=l.newAttributes,V=l.enabledAttributes,H=l.attributeDivisors;B[L]=1,V[L]===0&&(n.enableVertexAttribArray(L),V[L]=1),H[L]!==I&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,I),H[L]=I)}function w(){const L=l.newAttributes,I=l.enabledAttributes;for(let B=0,V=I.length;B<V;B++)I[B]!==L[B]&&(n.disableVertexAttribArray(B),I[B]=0)}function S(L,I,B,V,H,W,$){$===!0?n.vertexAttribIPointer(L,I,B,H,W):n.vertexAttribPointer(L,I,B,V,H,W)}function T(L,I,B,V){if(i.isWebGL2===!1&&(L.isInstancedMesh||V.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();const H=V.attributes,W=B.getAttributes(),$=I.defaultAttributeValues;for(const X in W){const rt=W[X];if(rt.location>=0){let G=H[X];if(G===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(G=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(G=L.instanceColor)),G!==void 0){const q=G.normalized,st=G.itemSize,K=e.get(G);if(K===void 0)continue;const ut=K.buffer,gt=K.type,_t=K.bytesPerElement,yt=i.isWebGL2===!0&&(gt===n.INT||gt===n.UNSIGNED_INT||G.gpuType===Jl);if(G.isInterleavedBufferAttribute){const Pt=G.data,D=Pt.stride,nt=G.offset;if(Pt.isInstancedInterleavedBuffer){for(let Z=0;Z<rt.locationSize;Z++)P(rt.location+Z,Pt.meshPerAttribute);L.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Pt.meshPerAttribute*Pt.count)}else for(let Z=0;Z<rt.locationSize;Z++)E(rt.location+Z);n.bindBuffer(n.ARRAY_BUFFER,ut);for(let Z=0;Z<rt.locationSize;Z++)S(rt.location+Z,st/rt.locationSize,gt,q,D*_t,(nt+st/rt.locationSize*Z)*_t,yt)}else{if(G.isInstancedBufferAttribute){for(let Pt=0;Pt<rt.locationSize;Pt++)P(rt.location+Pt,G.meshPerAttribute);L.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Pt=0;Pt<rt.locationSize;Pt++)E(rt.location+Pt);n.bindBuffer(n.ARRAY_BUFFER,ut);for(let Pt=0;Pt<rt.locationSize;Pt++)S(rt.location+Pt,st/rt.locationSize,gt,q,st*_t,st/rt.locationSize*Pt*_t,yt)}}else if($!==void 0){const q=$[X];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(rt.location,q);break;case 3:n.vertexAttrib3fv(rt.location,q);break;case 4:n.vertexAttrib4fv(rt.location,q);break;default:n.vertexAttrib1fv(rt.location,q)}}}}w()}function v(){U();for(const L in a){const I=a[L];for(const B in I){const V=I[B];for(const H in V)_(V[H].object),delete V[H];delete I[B]}delete a[L]}}function y(L){if(a[L.id]===void 0)return;const I=a[L.id];for(const B in I){const V=I[B];for(const H in V)_(V[H].object),delete V[H];delete I[B]}delete a[L.id]}function A(L){for(const I in a){const B=a[I];if(B[L.id]===void 0)continue;const V=B[L.id];for(const H in V)_(V[H].object),delete V[H];delete B[L.id]}}function U(){O(),h=!0,l!==c&&(l=c,d(l.object))}function O(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:U,resetDefaultState:O,dispose:v,releaseStatesOfGeometry:y,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:E,disableUnusedAttributes:w}}function y0(n,t,e,i){const s=i.isWebGL2;let r;function o(h){r=h}function a(h,u){n.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,p){if(p===0)return;let d,_;if(s)d=n,_="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),_="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[_](r,h,u,p),e.update(u,r,p)}function l(h,u,p){if(p===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<p;_++)this.render(h[_],u[_]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,p);let _=0;for(let g=0;g<p;g++)_+=u[g];e.update(_,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function S0(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const S=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext";let a=e.precision!==void 0?e.precision:"highp";const c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);const l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),f=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),x=p>0,E=o||t.has("OES_texture_float"),P=x&&E,w=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:p,maxTextureSize:d,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:m,maxVaryings:f,maxFragmentUniforms:M,vertexTextures:x,floatFragmentTextures:E,floatVertexTextures:P,maxSamples:w}}function E0(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new Ni,a=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const d=u.length!==0||p||i!==0||s;return s=p,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,d){const _=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!s||_===null||_.length===0||r&&!m)r?h(null):l();else{const M=r?0:i,x=M*4;let E=f.clippingState||null;c.value=E,E=h(_,p,x,d);for(let P=0;P!==x;++P)E[P]=e[P];f.clippingState=E,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,p,d,_){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=c.value,_!==!0||m===null){const f=d+g*4,M=p.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,E=d;x!==g;++x,E+=4)o.copy(u[x]).applyMatrix4(M,a),o.normal.toArray(m,E),m[E+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function b0(n){let t=new WeakMap;function e(o,a){return a===Ea?o.mapping=Fs:a===ba&&(o.mapping=Os),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ea||a===ba)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Ff(c.height/2);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class xh extends gh{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ts=4,sl=[.125,.215,.35,.446,.526,.582],Bi=20,ua=new xh,rl=new Ot;let fa=null,da=0,pa=0;const Fi=(1+Math.sqrt(5))/2,xs=1/Fi,ol=[new F(1,1,1),new F(-1,1,1),new F(1,1,-1),new F(-1,1,-1),new F(0,Fi,xs),new F(0,Fi,-xs),new F(xs,0,Fi),new F(-xs,0,Fi),new F(Fi,xs,0),new F(-Fi,xs,0)];class al{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){fa=this._renderer.getRenderTarget(),da=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ll(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fa,da,pa),t.scissorTest=!1,Qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fs||t.mapping===Os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fa=this._renderer.getRenderTarget(),da=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel();const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:mr,format:Rn,colorSpace:Jn,depthBuffer:!1},s=cl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cl(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=T0(r)),this._blurMaterial=w0(r,t,e)}return s}_compileMaterial(t){const e=new Ee(this._lodPlanes[0],t);this._renderer.compile(e,ua)}_sceneToCubeUV(t,e,i,s){const a=new xn(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(rl),h.toneMapping=di,h.autoClear=!1;const d=new Nn({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),_=new Ee(new Ei,d);let g=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,g=!0):(d.color.copy(rl),g=!0);for(let f=0;f<6;f++){const M=f%3;M===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):M===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));const x=this._cubeSize;Qr(s,M*x,f>2?x:0,x,x),h.setRenderTarget(s),g&&h.render(_,a),h.render(t,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=p,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Fs||t.mapping===Os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ll());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Qr(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,ua)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ol[(s-1)%ol.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ee(this._lodPlanes[s],l),p=l.uniforms,d=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Bi-1),g=r/_,m=isFinite(r)?1+Math.floor(h*g):Bi;m>Bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Bi}`);const f=[];let M=0;for(let S=0;S<Bi;++S){const T=S/g,v=Math.exp(-T*T/2);f.push(v),S===0?M+=v:S<m&&(M+=2*v)}for(let S=0;S<f.length;S++)f[S]=f[S]/M;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:x}=this;p.dTheta.value=_,p.mipInt.value=x-i;const E=this._sizeLods[s],P=3*E*(s>x-Ts?s-x+Ts:0),w=4*(this._cubeSize-E);Qr(e,P,w,3*E,2*E),c.setRenderTarget(e),c.render(u,ua)}}function T0(n){const t=[],e=[],i=[];let s=n;const r=n-Ts+1+sl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Ts?c=sl[o-n+Ts-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,u=1+l,p=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,_=6,g=3,m=2,f=1,M=new Float32Array(g*_*d),x=new Float32Array(m*_*d),E=new Float32Array(f*_*d);for(let w=0;w<d;w++){const S=w%3*2/3-1,T=w>2?0:-1,v=[S,T,0,S+2/3,T,0,S+2/3,T+1,0,S,T,0,S+2/3,T+1,0,S,T+1,0];M.set(v,g*_*w),x.set(p,m*_*w);const y=[w,w,w,w,w,w];E.set(y,f*_*w)}const P=new ve;P.setAttribute("position",new ln(M,g)),P.setAttribute("uv",new ln(x,m)),P.setAttribute("faceIndex",new ln(E,f)),t.push(P),s>Ts&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function cl(n,t,e){const i=new Yi(n,t,e);return i.texture.mapping=bo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function w0(n,t,e){const i=new Float32Array(Bi),s=new F(0,1,0);return new xi({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ga(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function ll(){return new xi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ga(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function hl(){return new xi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ga(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Ga(){return`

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
	`}function A0(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ea||c===ba,h=c===Fs||c===Os;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new al(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{const u=a.image;if(l&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new al(n));const p=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,p),a.addEventListener("dispose",r),p.texture}else return null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function R0(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){const s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function C0(n,t,e,i){const s={},r=new WeakMap;function o(u){const p=u.target;p.index!==null&&t.remove(p.index);for(const _ in p.attributes)t.remove(p.attributes[_]);for(const _ in p.morphAttributes){const g=p.morphAttributes[_];for(let m=0,f=g.length;m<f;m++)t.remove(g[m])}p.removeEventListener("dispose",o),delete s[p.id];const d=r.get(p);d&&(t.remove(d),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function c(u){const p=u.attributes;for(const _ in p)t.update(p[_],n.ARRAY_BUFFER);const d=u.morphAttributes;for(const _ in d){const g=d[_];for(let m=0,f=g.length;m<f;m++)t.update(g[m],n.ARRAY_BUFFER)}}function l(u){const p=[],d=u.index,_=u.attributes.position;let g=0;if(d!==null){const M=d.array;g=d.version;for(let x=0,E=M.length;x<E;x+=3){const P=M[x+0],w=M[x+1],S=M[x+2];p.push(P,w,w,S,S,P)}}else if(_!==void 0){const M=_.array;g=_.version;for(let x=0,E=M.length/3-1;x<E;x+=3){const P=x+0,w=x+1,S=x+2;p.push(P,w,w,S,S,P)}}else return;const m=new(ah(p)?ph:dh)(p,1);m.version=g;const f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){const p=r.get(u);if(p){const d=u.index;d!==null&&p.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function P0(n,t,e,i){const s=i.isWebGL2;let r;function o(d){r=d}let a,c;function l(d){a=d.type,c=d.bytesPerElement}function h(d,_){n.drawElements(r,_,a,d*c),e.update(_,r,1)}function u(d,_,g){if(g===0)return;let m,f;if(s)m=n,f="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[f](r,_,a,d*c,g),e.update(_,r,g)}function p(d,_,g){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<g;f++)this.render(d[f]/c,_[f]);else{m.multiDrawElementsWEBGL(r,_,0,a,d,0,g);let f=0;for(let M=0;M<g;M++)f+=_[M];e.update(f,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=p}function L0(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function U0(n,t){return n[0]-t[0]}function D0(n,t){return Math.abs(t[1])-Math.abs(n[1])}function I0(n,t,e){const i={},s=new Float32Array(8),r=new WeakMap,o=new Ce,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){const p=l.morphTargetInfluences;if(t.isWebGL2===!0){const d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=d!==void 0?d.length:0;let g=r.get(h);if(g===void 0||g.count!==_){let L=function(){U.dispose(),r.delete(h),h.removeEventListener("dispose",L)};g!==void 0&&g.texture.dispose();const M=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,E=h.morphAttributes.color!==void 0,P=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],S=h.morphAttributes.color||[];let T=0;M===!0&&(T=1),x===!0&&(T=2),E===!0&&(T=3);let v=h.attributes.position.count*T,y=1;v>t.maxTextureSize&&(y=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const A=new Float32Array(v*y*4*_),U=new hh(A,v,y,_);U.type=ai,U.needsUpdate=!0;const O=T*4;for(let I=0;I<_;I++){const B=P[I],V=w[I],H=S[I],W=v*y*4*I;for(let $=0;$<B.count;$++){const X=$*O;M===!0&&(o.fromBufferAttribute(B,$),A[W+X+0]=o.x,A[W+X+1]=o.y,A[W+X+2]=o.z,A[W+X+3]=0),x===!0&&(o.fromBufferAttribute(V,$),A[W+X+4]=o.x,A[W+X+5]=o.y,A[W+X+6]=o.z,A[W+X+7]=0),E===!0&&(o.fromBufferAttribute(H,$),A[W+X+8]=o.x,A[W+X+9]=o.y,A[W+X+10]=o.z,A[W+X+11]=H.itemSize===4?o.w:1)}}g={count:_,texture:U,size:new ft(v,y)},r.set(h,g),h.addEventListener("dispose",L)}let m=0;for(let M=0;M<p.length;M++)m+=p[M];const f=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",f),u.getUniforms().setValue(n,"morphTargetInfluences",p),u.getUniforms().setValue(n,"morphTargetsTexture",g.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}else{const d=p===void 0?0:p.length;let _=i[h.id];if(_===void 0||_.length!==d){_=[];for(let x=0;x<d;x++)_[x]=[x,0];i[h.id]=_}for(let x=0;x<d;x++){const E=_[x];E[0]=x,E[1]=p[x]}_.sort(D0);for(let x=0;x<8;x++)x<d&&_[x][1]?(a[x][0]=_[x][0],a[x][1]=_[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(U0);const g=h.morphAttributes.position,m=h.morphAttributes.normal;let f=0;for(let x=0;x<8;x++){const E=a[x],P=E[0],w=E[1];P!==Number.MAX_SAFE_INTEGER&&w?(g&&h.getAttribute("morphTarget"+x)!==g[P]&&h.setAttribute("morphTarget"+x,g[P]),m&&h.getAttribute("morphNormal"+x)!==m[P]&&h.setAttribute("morphNormal"+x,m[P]),s[x]=w,f+=w):(g&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}const M=h.morphTargetsRelative?1:1-f;u.getUniforms().setValue(n,"morphTargetBaseInfluence",M),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function N0(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class Mh extends tn{constructor(t,e,i,s,r,o,a,c,l,h){if(h=h!==void 0?h:ki,h!==ki&&h!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ki&&(i=oi),i===void 0&&h===Bs&&(i=Hi),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ve,this.minFilter=c!==void 0?c:Ve,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const yh=new tn,Sh=new Mh(1,1);Sh.compareFunction=sh;const Eh=new hh,bh=new vf,Th=new _h,ul=[],fl=[],dl=new Float32Array(16),pl=new Float32Array(9),ml=new Float32Array(4);function Vs(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=ul[s];if(r===void 0&&(r=new Float32Array(s),ul[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function be(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Te(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ao(n,t){let e=fl[t];e===void 0&&(e=new Int32Array(t),fl[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function F0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function O0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;n.uniform2fv(this.addr,t),Te(e,t)}}function B0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;n.uniform3fv(this.addr,t),Te(e,t)}}function z0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;n.uniform4fv(this.addr,t),Te(e,t)}}function G0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(be(e,i))return;ml.set(i),n.uniformMatrix2fv(this.addr,!1,ml),Te(e,i)}}function H0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(be(e,i))return;pl.set(i),n.uniformMatrix3fv(this.addr,!1,pl),Te(e,i)}}function k0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(be(e,i))return;dl.set(i),n.uniformMatrix4fv(this.addr,!1,dl),Te(e,i)}}function V0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function W0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;n.uniform2iv(this.addr,t),Te(e,t)}}function X0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;n.uniform3iv(this.addr,t),Te(e,t)}}function q0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;n.uniform4iv(this.addr,t),Te(e,t)}}function Y0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Z0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;n.uniform2uiv(this.addr,t),Te(e,t)}}function j0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;n.uniform3uiv(this.addr,t),Te(e,t)}}function J0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;n.uniform4uiv(this.addr,t),Te(e,t)}}function $0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);const r=this.type===n.SAMPLER_2D_SHADOW?Sh:yh;e.setTexture2D(t||r,s)}function K0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||bh,s)}function Q0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Th,s)}function tm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Eh,s)}function em(n){switch(n){case 5126:return F0;case 35664:return O0;case 35665:return B0;case 35666:return z0;case 35674:return G0;case 35675:return H0;case 35676:return k0;case 5124:case 35670:return V0;case 35667:case 35671:return W0;case 35668:case 35672:return X0;case 35669:case 35673:return q0;case 5125:return Y0;case 36294:return Z0;case 36295:return j0;case 36296:return J0;case 35678:case 36198:case 36298:case 36306:case 35682:return $0;case 35679:case 36299:case 36307:return K0;case 35680:case 36300:case 36308:case 36293:return Q0;case 36289:case 36303:case 36311:case 36292:return tm}}function nm(n,t){n.uniform1fv(this.addr,t)}function im(n,t){const e=Vs(t,this.size,2);n.uniform2fv(this.addr,e)}function sm(n,t){const e=Vs(t,this.size,3);n.uniform3fv(this.addr,e)}function rm(n,t){const e=Vs(t,this.size,4);n.uniform4fv(this.addr,e)}function om(n,t){const e=Vs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function am(n,t){const e=Vs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function cm(n,t){const e=Vs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function lm(n,t){n.uniform1iv(this.addr,t)}function hm(n,t){n.uniform2iv(this.addr,t)}function um(n,t){n.uniform3iv(this.addr,t)}function fm(n,t){n.uniform4iv(this.addr,t)}function dm(n,t){n.uniform1uiv(this.addr,t)}function pm(n,t){n.uniform2uiv(this.addr,t)}function mm(n,t){n.uniform3uiv(this.addr,t)}function gm(n,t){n.uniform4uiv(this.addr,t)}function _m(n,t,e){const i=this.cache,s=t.length,r=Ao(e,s);be(i,r)||(n.uniform1iv(this.addr,r),Te(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||yh,r[o])}function vm(n,t,e){const i=this.cache,s=t.length,r=Ao(e,s);be(i,r)||(n.uniform1iv(this.addr,r),Te(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||bh,r[o])}function xm(n,t,e){const i=this.cache,s=t.length,r=Ao(e,s);be(i,r)||(n.uniform1iv(this.addr,r),Te(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Th,r[o])}function Mm(n,t,e){const i=this.cache,s=t.length,r=Ao(e,s);be(i,r)||(n.uniform1iv(this.addr,r),Te(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Eh,r[o])}function ym(n){switch(n){case 5126:return nm;case 35664:return im;case 35665:return sm;case 35666:return rm;case 35674:return om;case 35675:return am;case 35676:return cm;case 5124:case 35670:return lm;case 35667:case 35671:return hm;case 35668:case 35672:return um;case 35669:case 35673:return fm;case 5125:return dm;case 36294:return pm;case 36295:return mm;case 36296:return gm;case 35678:case 36198:case 36298:case 36306:case 35682:return _m;case 35679:case 36299:case 36307:return vm;case 35680:case 36300:case 36308:case 36293:return xm;case 36289:case 36303:case 36311:case 36292:return Mm}}class Sm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=em(e.type)}}class Em{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ym(e.type)}}class bm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const ma=/(\w+)(\])?(\[|\.)?/g;function gl(n,t){n.seq.push(t),n.map[t.id]=t}function Tm(n,t,e){const i=n.name,s=i.length;for(ma.lastIndex=0;;){const r=ma.exec(i),o=ma.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){gl(e,l===void 0?new Sm(a,n,t):new Em(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new bm(a),gl(e,u)),e=u}}}class ao{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Tm(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function _l(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const wm=37297;let Am=0;function Rm(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function Cm(n){const t=ee.getPrimaries(ee.workingColorSpace),e=ee.getPrimaries(n);let i;switch(t===e?i="":t===fo&&e===uo?i="LinearDisplayP3ToLinearSRGB":t===uo&&e===fo&&(i="LinearSRGBToLinearDisplayP3"),n){case Jn:case wo:return[i,"LinearTransferOETF"];case ye:case Oa:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function vl(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Rm(n.getShaderSource(t),o)}else return s}function Pm(n,t){const e=Cm(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Lm(n,t){let e;switch(t){case Au:e="Linear";break;case Ru:e="Reinhard";break;case Cu:e="OptimizedCineon";break;case Pu:e="ACESFilmic";break;case Uu:e="AgX";break;case Lu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Um(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ws).join(`
`)}function Dm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ws).join(`
`)}function Im(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Nm(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ws(n){return n!==""}function xl(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ml(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Fm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ra(n){return n.replace(Fm,Bm)}const Om=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Bm(n,t){let e=Vt[t];if(e===void 0){const i=Om.get(t);if(i!==void 0)e=Vt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ra(e)}const zm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yl(n){return n.replace(zm,Gm)}function Gm(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sl(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Hm(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Yl?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Zl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function km(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Fs:case Os:t="ENVMAP_TYPE_CUBE";break;case bo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Vm(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Os&&(t="ENVMAP_MODE_REFRACTION"),t}function Wm(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Eo:t="ENVMAP_BLENDING_MULTIPLY";break;case Tu:t="ENVMAP_BLENDING_MIX";break;case wu:t="ENVMAP_BLENDING_ADD";break}return t}function Xm(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function qm(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Hm(e),l=km(e),h=Vm(e),u=Wm(e),p=Xm(e),d=e.isWebGL2?"":Um(e),_=Dm(e),g=Im(r),m=s.createProgram();let f,M,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ws).join(`
`),f.length>0&&(f+=`
`),M=[d,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ws).join(`
`),M.length>0&&(M+=`
`)):(f=[Sl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ws).join(`
`),M=[d,Sl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?Vt.tonemapping_pars_fragment:"",e.toneMapping!==di?Lm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,Pm("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ws).join(`
`)),o=Ra(o),o=xl(o,e),o=Ml(o,e),a=Ra(a),a=xl(a,e),a=Ml(a,e),o=yl(o),a=yl(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[_,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,M=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const E=x+f+o,P=x+M+a,w=_l(s,s.VERTEX_SHADER,E),S=_l(s,s.FRAGMENT_SHADER,P);s.attachShader(m,w),s.attachShader(m,S),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(U){if(n.debug.checkShaderErrors){const O=s.getProgramInfoLog(m).trim(),L=s.getShaderInfoLog(w).trim(),I=s.getShaderInfoLog(S).trim();let B=!0,V=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,w,S);else{const H=vl(s,w,"vertex"),W=vl(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+O+`
`+H+`
`+W)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(L===""||I==="")&&(V=!1);V&&(U.diagnostics={runnable:B,programLog:O,vertexShader:{log:L,prefix:f},fragmentShader:{log:I,prefix:M}})}s.deleteShader(w),s.deleteShader(S),v=new ao(s,m),y=Nm(s,m)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(m,wm)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Am++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=S,this}let Ym=0;class Zm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new jm(t),e.set(t,i)),i}}class jm{constructor(t){this.id=Ym++,this.code=t,this.usedTimes=0}}function Jm(n,t,e,i,s,r,o){const a=new uh,c=new Zm,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,p=s.vertexTextures;let d=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return v===0?"uv":`uv${v}`}function m(v,y,A,U,O){const L=U.fog,I=O.geometry,B=v.isMeshStandardMaterial?U.environment:null,V=(v.isMeshStandardMaterial?e:t).get(v.envMap||B),H=V&&V.mapping===bo?V.image.height:null,W=_[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));const $=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,X=$!==void 0?$.length:0;let rt=0;I.morphAttributes.position!==void 0&&(rt=1),I.morphAttributes.normal!==void 0&&(rt=2),I.morphAttributes.color!==void 0&&(rt=3);let G,q,st,K;if(W){const ae=Un[W];G=ae.vertexShader,q=ae.fragmentShader}else G=v.vertexShader,q=v.fragmentShader,c.update(v),st=c.getVertexShaderID(v),K=c.getFragmentShaderID(v);const ut=n.getRenderTarget(),gt=O.isInstancedMesh===!0,_t=O.isBatchedMesh===!0,yt=!!v.map,Pt=!!v.matcap,D=!!V,nt=!!v.aoMap,Z=!!v.lightMap,it=!!v.bumpMap,j=!!v.normalMap,Et=!!v.displacementMap,dt=!!v.emissiveMap,R=!!v.metalnessMap,b=!!v.roughnessMap,z=v.anisotropy>0,ot=v.clearcoat>0,at=v.iridescence>0,et=v.sheen>0,bt=v.transmission>0,St=z&&!!v.anisotropyMap,wt=ot&&!!v.clearcoatMap,Ut=ot&&!!v.clearcoatNormalMap,Bt=ot&&!!v.clearcoatRoughnessMap,lt=at&&!!v.iridescenceMap,jt=at&&!!v.iridescenceThicknessMap,tt=et&&!!v.sheenColorMap,ct=et&&!!v.sheenRoughnessMap,vt=!!v.specularMap,mt=!!v.specularColorMap,At=!!v.specularIntensityMap,Ct=bt&&!!v.transmissionMap,zt=bt&&!!v.thicknessMap,Dt=!!v.gradientMap,ht=!!v.alphaMap,N=v.alphaTest>0,pt=!!v.alphaHash,xt=!!v.extensions,Rt=!!I.attributes.uv1,Lt=!!I.attributes.uv2,Qt=!!I.attributes.uv3;let Zt=di;return v.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Zt=n.toneMapping),{isWebGL2:h,shaderID:W,shaderType:v.type,shaderName:v.name,vertexShader:G,fragmentShader:q,defines:v.defines,customVertexShaderID:st,customFragmentShaderID:K,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:_t,instancing:gt,instancingColor:gt&&O.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:ut===null?n.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Jn,map:yt,matcap:Pt,envMap:D,envMapMode:D&&V.mapping,envMapCubeUVHeight:H,aoMap:nt,lightMap:Z,bumpMap:it,normalMap:j,displacementMap:p&&Et,emissiveMap:dt,normalMapObjectSpace:j&&v.normalMapType===Wu,normalMapTangentSpace:j&&v.normalMapType===To,metalnessMap:R,roughnessMap:b,anisotropy:z,anisotropyMap:St,clearcoat:ot,clearcoatMap:wt,clearcoatNormalMap:Ut,clearcoatRoughnessMap:Bt,iridescence:at,iridescenceMap:lt,iridescenceThicknessMap:jt,sheen:et,sheenColorMap:tt,sheenRoughnessMap:ct,specularMap:vt,specularColorMap:mt,specularIntensityMap:At,transmission:bt,transmissionMap:Ct,thicknessMap:zt,gradientMap:Dt,opaque:v.transparent===!1&&v.blending===Us,alphaMap:ht,alphaTest:N,alphaHash:pt,combine:v.combine,mapUv:yt&&g(v.map.channel),aoMapUv:nt&&g(v.aoMap.channel),lightMapUv:Z&&g(v.lightMap.channel),bumpMapUv:it&&g(v.bumpMap.channel),normalMapUv:j&&g(v.normalMap.channel),displacementMapUv:Et&&g(v.displacementMap.channel),emissiveMapUv:dt&&g(v.emissiveMap.channel),metalnessMapUv:R&&g(v.metalnessMap.channel),roughnessMapUv:b&&g(v.roughnessMap.channel),anisotropyMapUv:St&&g(v.anisotropyMap.channel),clearcoatMapUv:wt&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:Ut&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Bt&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:lt&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:jt&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:ct&&g(v.sheenRoughnessMap.channel),specularMapUv:vt&&g(v.specularMap.channel),specularColorMapUv:mt&&g(v.specularColorMap.channel),specularIntensityMapUv:At&&g(v.specularIntensityMap.channel),transmissionMapUv:Ct&&g(v.transmissionMap.channel),thicknessMapUv:zt&&g(v.thicknessMap.channel),alphaMapUv:ht&&g(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(j||z),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,vertexUv1s:Rt,vertexUv2s:Lt,vertexUv3s:Qt,pointsUvs:O.isPoints===!0&&!!I.attributes.uv&&(yt||ht),fog:!!L,useFog:v.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:O.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:rt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Zt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:yt&&v.map.isVideoTexture===!0&&ee.getTransfer(v.map.colorSpace)===re,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===We,flipSided:v.side===Ye,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:xt&&v.extensions.derivatives===!0,extensionFragDepth:xt&&v.extensions.fragDepth===!0,extensionDrawBuffers:xt&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:xt&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:xt&&v.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function f(v){const y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(const A in v.defines)y.push(A),y.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(M(y,v),x(y,v),y.push(n.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function M(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function x(v,y){a.disableAll(),y.isWebGL2&&a.enable(0),y.supportsVertexTextures&&a.enable(1),y.instancing&&a.enable(2),y.instancingColor&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.skinning&&a.enable(4),y.morphTargets&&a.enable(5),y.morphNormals&&a.enable(6),y.morphColors&&a.enable(7),y.premultipliedAlpha&&a.enable(8),y.shadowMapEnabled&&a.enable(9),y.useLegacyLights&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),v.push(a.mask)}function E(v){const y=_[v.type];let A;if(y){const U=Un[y];A=Uf.clone(U.uniforms)}else A=v.uniforms;return A}function P(v,y){let A;for(let U=0,O=l.length;U<O;U++){const L=l[U];if(L.cacheKey===y){A=L,++A.usedTimes;break}}return A===void 0&&(A=new qm(n,y,v,r),l.push(A)),A}function w(v){if(--v.usedTimes===0){const y=l.indexOf(v);l[y]=l[l.length-1],l.pop(),v.destroy()}}function S(v){c.remove(v)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:E,acquireProgram:P,releaseProgram:w,releaseShaderCache:S,programs:l,dispose:T}}function $m(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function Km(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function El(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function bl(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,p,d,_,g,m){let f=n[t];return f===void 0?(f={id:u.id,object:u,geometry:p,material:d,groupOrder:_,renderOrder:u.renderOrder,z:g,group:m},n[t]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=d,f.groupOrder=_,f.renderOrder=u.renderOrder,f.z=g,f.group=m),t++,f}function a(u,p,d,_,g,m){const f=o(u,p,d,_,g,m);d.transmission>0?i.push(f):d.transparent===!0?s.push(f):e.push(f)}function c(u,p,d,_,g,m){const f=o(u,p,d,_,g,m);d.transmission>0?i.unshift(f):d.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,p){e.length>1&&e.sort(u||Km),i.length>1&&i.sort(p||El),s.length>1&&s.sort(p||El)}function h(){for(let u=t,p=n.length;u<p;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Qm(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new bl,n.set(i,[o])):s>=r.length?(o=new bl,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function t1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Ot};break;case"SpotLight":e={position:new F,direction:new F,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function e1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let n1=0;function i1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function s1(n,t){const e=new t1,i=e1(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new F);const r=new F,o=new oe,a=new oe;function c(h,u){let p=0,d=0,_=0;for(let U=0;U<9;U++)s.probe[U].set(0,0,0);let g=0,m=0,f=0,M=0,x=0,E=0,P=0,w=0,S=0,T=0,v=0;h.sort(i1);const y=u===!0?Math.PI:1;for(let U=0,O=h.length;U<O;U++){const L=h[U],I=L.color,B=L.intensity,V=L.distance,H=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)p+=I.r*B*y,d+=I.g*B*y,_+=I.b*B*y;else if(L.isLightProbe){for(let W=0;W<9;W++)s.probe[W].addScaledVector(L.sh.coefficients[W],B);v++}else if(L.isDirectionalLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity*y),L.castShadow){const $=L.shadow,X=i.get(L);X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize=$.mapSize,s.directionalShadow[g]=X,s.directionalShadowMap[g]=H,s.directionalShadowMatrix[g]=L.shadow.matrix,E++}s.directional[g]=W,g++}else if(L.isSpotLight){const W=e.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(I).multiplyScalar(B*y),W.distance=V,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,s.spot[f]=W;const $=L.shadow;if(L.map&&(s.spotLightMap[S]=L.map,S++,$.updateMatrices(L),L.castShadow&&T++),s.spotLightMatrix[f]=$.matrix,L.castShadow){const X=i.get(L);X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize=$.mapSize,s.spotShadow[f]=X,s.spotShadowMap[f]=H,w++}f++}else if(L.isRectAreaLight){const W=e.get(L);W.color.copy(I).multiplyScalar(B),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),s.rectArea[M]=W,M++}else if(L.isPointLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity*y),W.distance=L.distance,W.decay=L.decay,L.castShadow){const $=L.shadow,X=i.get(L);X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize=$.mapSize,X.shadowCameraNear=$.camera.near,X.shadowCameraFar=$.camera.far,s.pointShadow[m]=X,s.pointShadowMap[m]=H,s.pointShadowMatrix[m]=L.shadow.matrix,P++}s.point[m]=W,m++}else if(L.isHemisphereLight){const W=e.get(L);W.skyColor.copy(L.color).multiplyScalar(B*y),W.groundColor.copy(L.groundColor).multiplyScalar(B*y),s.hemi[x]=W,x++}}M>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Mt.LTC_FLOAT_1,s.rectAreaLTC2=Mt.LTC_FLOAT_2):(s.rectAreaLTC1=Mt.LTC_HALF_1,s.rectAreaLTC2=Mt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Mt.LTC_FLOAT_1,s.rectAreaLTC2=Mt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Mt.LTC_HALF_1,s.rectAreaLTC2=Mt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=p,s.ambient[1]=d,s.ambient[2]=_;const A=s.hash;(A.directionalLength!==g||A.pointLength!==m||A.spotLength!==f||A.rectAreaLength!==M||A.hemiLength!==x||A.numDirectionalShadows!==E||A.numPointShadows!==P||A.numSpotShadows!==w||A.numSpotMaps!==S||A.numLightProbes!==v)&&(s.directional.length=g,s.spot.length=f,s.rectArea.length=M,s.point.length=m,s.hemi.length=x,s.directionalShadow.length=E,s.directionalShadowMap.length=E,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=E,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=w+S-T,s.spotLightMap.length=S,s.numSpotLightShadowsWithMaps=T,s.numLightProbes=v,A.directionalLength=g,A.pointLength=m,A.spotLength=f,A.rectAreaLength=M,A.hemiLength=x,A.numDirectionalShadows=E,A.numPointShadows=P,A.numSpotShadows=w,A.numSpotMaps=S,A.numLightProbes=v,s.version=n1++)}function l(h,u){let p=0,d=0,_=0,g=0,m=0;const f=u.matrixWorldInverse;for(let M=0,x=h.length;M<x;M++){const E=h[M];if(E.isDirectionalLight){const P=s.directional[p];P.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(f),p++}else if(E.isSpotLight){const P=s.spot[_];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(f),P.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(f),_++}else if(E.isRectAreaLight){const P=s.rectArea[g];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(f),a.identity(),o.copy(E.matrixWorld),o.premultiply(f),a.extractRotation(o),P.halfWidth.set(E.width*.5,0,0),P.halfHeight.set(0,E.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){const P=s.point[d];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(f),d++}else if(E.isHemisphereLight){const P=s.hemi[m];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(f),m++}}}return{setup:c,setupView:l,state:s}}function Tl(n,t){const e=new s1(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(u){i.push(u)}function a(u){s.push(u)}function c(u){e.setup(i,u)}function l(u){e.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function r1(n,t){let e=new WeakMap;function i(r,o=0){const a=e.get(r);let c;return a===void 0?(c=new Tl(n,t),e.set(r,[c])):o>=a.length?(c=new Tl(n,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:i,dispose:s}}class o1 extends ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class a1 extends ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const c1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l1=`uniform sampler2D shadow_pass;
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
}`;function h1(n,t,e){let i=new za;const s=new ft,r=new ft,o=new Ce,a=new o1({depthPacking:Vu}),c=new a1,l={},h=e.maxTextureSize,u={[vi]:Ye,[Ye]:vi,[We]:We},p=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:c1,fragmentShader:l1}),d=p.clone();d.defines.HORIZONTAL_PASS=1;const _=new ve;_.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Ee(_,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yl;let f=this.type;this.render=function(w,S,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const v=n.getRenderTarget(),y=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),U=n.state;U.setBlending(fi),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const O=f!==Xn&&this.type===Xn,L=f===Xn&&this.type!==Xn;for(let I=0,B=w.length;I<B;I++){const V=w[I],H=V.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const W=H.getFrameExtents();if(s.multiply(W),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,H.mapSize.y=r.y)),H.map===null||O===!0||L===!0){const X=this.type!==Xn?{minFilter:Ve,magFilter:Ve}:{};H.map!==null&&H.map.dispose(),H.map=new Yi(s.x,s.y,X),H.map.texture.name=V.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();const $=H.getViewportCount();for(let X=0;X<$;X++){const rt=H.getViewport(X);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),U.viewport(o),H.updateMatrices(V,X),i=H.getFrustum(),E(S,T,H.camera,V,this.type)}H.isPointLightShadow!==!0&&this.type===Xn&&M(H,T),H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(v,y,A)};function M(w,S){const T=t.update(g);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Yi(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(S,null,T,p,g,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(S,null,T,d,g,null)}function x(w,S,T,v){let y=null;const A=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)y=A;else if(y=T.isPointLight===!0?c:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const U=y.uuid,O=S.uuid;let L=l[U];L===void 0&&(L={},l[U]=L);let I=L[O];I===void 0&&(I=y.clone(),L[O]=I,S.addEventListener("dispose",P)),y=I}if(y.visible=S.visible,y.wireframe=S.wireframe,v===Xn?y.side=S.shadowSide!==null?S.shadowSide:S.side:y.side=S.shadowSide!==null?S.shadowSide:u[S.side],y.alphaMap=S.alphaMap,y.alphaTest=S.alphaTest,y.map=S.map,y.clipShadows=S.clipShadows,y.clippingPlanes=S.clippingPlanes,y.clipIntersection=S.clipIntersection,y.displacementMap=S.displacementMap,y.displacementScale=S.displacementScale,y.displacementBias=S.displacementBias,y.wireframeLinewidth=S.wireframeLinewidth,y.linewidth=S.linewidth,T.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const U=n.properties.get(y);U.light=T}return y}function E(w,S,T,v,y){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Xn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);const O=t.update(w),L=w.material;if(Array.isArray(L)){const I=O.groups;for(let B=0,V=I.length;B<V;B++){const H=I[B],W=L[H.materialIndex];if(W&&W.visible){const $=x(w,W,v,y);w.onBeforeShadow(n,w,S,T,O,$,H),n.renderBufferDirect(T,null,O,$,w,H),w.onAfterShadow(n,w,S,T,O,$,H)}}}else if(L.visible){const I=x(w,L,v,y);w.onBeforeShadow(n,w,S,T,O,I,null),n.renderBufferDirect(T,null,O,I,w,null),w.onAfterShadow(n,w,S,T,O,I,null)}}const U=w.children;for(let O=0,L=U.length;O<L;O++)E(U[O],S,T,v,y)}function P(w){w.target.removeEventListener("dispose",P);for(const T in l){const v=l[T],y=w.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}function u1(n,t,e){const i=e.isWebGL2;function s(){let N=!1;const pt=new Ce;let xt=null;const Rt=new Ce(0,0,0,0);return{setMask:function(Lt){xt!==Lt&&!N&&(n.colorMask(Lt,Lt,Lt,Lt),xt=Lt)},setLocked:function(Lt){N=Lt},setClear:function(Lt,Qt,Zt,te,ae){ae===!0&&(Lt*=te,Qt*=te,Zt*=te),pt.set(Lt,Qt,Zt,te),Rt.equals(pt)===!1&&(n.clearColor(Lt,Qt,Zt,te),Rt.copy(pt))},reset:function(){N=!1,xt=null,Rt.set(-1,0,0,0)}}}function r(){let N=!1,pt=null,xt=null,Rt=null;return{setTest:function(Lt){Lt?_t(n.DEPTH_TEST):yt(n.DEPTH_TEST)},setMask:function(Lt){pt!==Lt&&!N&&(n.depthMask(Lt),pt=Lt)},setFunc:function(Lt){if(xt!==Lt){switch(Lt){case vu:n.depthFunc(n.NEVER);break;case xu:n.depthFunc(n.ALWAYS);break;case Mu:n.depthFunc(n.LESS);break;case co:n.depthFunc(n.LEQUAL);break;case yu:n.depthFunc(n.EQUAL);break;case Su:n.depthFunc(n.GEQUAL);break;case Eu:n.depthFunc(n.GREATER);break;case bu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xt=Lt}},setLocked:function(Lt){N=Lt},setClear:function(Lt){Rt!==Lt&&(n.clearDepth(Lt),Rt=Lt)},reset:function(){N=!1,pt=null,xt=null,Rt=null}}}function o(){let N=!1,pt=null,xt=null,Rt=null,Lt=null,Qt=null,Zt=null,te=null,ae=null;return{setTest:function(Jt){N||(Jt?_t(n.STENCIL_TEST):yt(n.STENCIL_TEST))},setMask:function(Jt){pt!==Jt&&!N&&(n.stencilMask(Jt),pt=Jt)},setFunc:function(Jt,ge,ce){(xt!==Jt||Rt!==ge||Lt!==ce)&&(n.stencilFunc(Jt,ge,ce),xt=Jt,Rt=ge,Lt=ce)},setOp:function(Jt,ge,ce){(Qt!==Jt||Zt!==ge||te!==ce)&&(n.stencilOp(Jt,ge,ce),Qt=Jt,Zt=ge,te=ce)},setLocked:function(Jt){N=Jt},setClear:function(Jt){ae!==Jt&&(n.clearStencil(Jt),ae=Jt)},reset:function(){N=!1,pt=null,xt=null,Rt=null,Lt=null,Qt=null,Zt=null,te=null,ae=null}}}const a=new s,c=new r,l=new o,h=new WeakMap,u=new WeakMap;let p={},d={},_=new WeakMap,g=[],m=null,f=!1,M=null,x=null,E=null,P=null,w=null,S=null,T=null,v=new Ot(0,0,0),y=0,A=!1,U=null,O=null,L=null,I=null,B=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,W=0;const $=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec($)[1]),H=W>=1):$.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),H=W>=2);let X=null,rt={};const G=n.getParameter(n.SCISSOR_BOX),q=n.getParameter(n.VIEWPORT),st=new Ce().fromArray(G),K=new Ce().fromArray(q);function ut(N,pt,xt,Rt){const Lt=new Uint8Array(4),Qt=n.createTexture();n.bindTexture(N,Qt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Zt=0;Zt<xt;Zt++)i&&(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)?n.texImage3D(pt,0,n.RGBA,1,1,Rt,0,n.RGBA,n.UNSIGNED_BYTE,Lt):n.texImage2D(pt+Zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Lt);return Qt}const gt={};gt[n.TEXTURE_2D]=ut(n.TEXTURE_2D,n.TEXTURE_2D,1),gt[n.TEXTURE_CUBE_MAP]=ut(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(gt[n.TEXTURE_2D_ARRAY]=ut(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),gt[n.TEXTURE_3D]=ut(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),_t(n.DEPTH_TEST),c.setFunc(co),dt(!1),R(oc),_t(n.CULL_FACE),j(fi);function _t(N){p[N]!==!0&&(n.enable(N),p[N]=!0)}function yt(N){p[N]!==!1&&(n.disable(N),p[N]=!1)}function Pt(N,pt){return d[N]!==pt?(n.bindFramebuffer(N,pt),d[N]=pt,i&&(N===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=pt),N===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=pt)),!0):!1}function D(N,pt){let xt=g,Rt=!1;if(N)if(xt=_.get(pt),xt===void 0&&(xt=[],_.set(pt,xt)),N.isWebGLMultipleRenderTargets){const Lt=N.texture;if(xt.length!==Lt.length||xt[0]!==n.COLOR_ATTACHMENT0){for(let Qt=0,Zt=Lt.length;Qt<Zt;Qt++)xt[Qt]=n.COLOR_ATTACHMENT0+Qt;xt.length=Lt.length,Rt=!0}}else xt[0]!==n.COLOR_ATTACHMENT0&&(xt[0]=n.COLOR_ATTACHMENT0,Rt=!0);else xt[0]!==n.BACK&&(xt[0]=n.BACK,Rt=!0);Rt&&(e.isWebGL2?n.drawBuffers(xt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(xt))}function nt(N){return m!==N?(n.useProgram(N),m=N,!0):!1}const Z={[Oi]:n.FUNC_ADD,[iu]:n.FUNC_SUBTRACT,[su]:n.FUNC_REVERSE_SUBTRACT};if(i)Z[hc]=n.MIN,Z[uc]=n.MAX;else{const N=t.get("EXT_blend_minmax");N!==null&&(Z[hc]=N.MIN_EXT,Z[uc]=N.MAX_EXT)}const it={[ru]:n.ZERO,[ou]:n.ONE,[au]:n.SRC_COLOR,[ya]:n.SRC_ALPHA,[du]:n.SRC_ALPHA_SATURATE,[uu]:n.DST_COLOR,[lu]:n.DST_ALPHA,[cu]:n.ONE_MINUS_SRC_COLOR,[Sa]:n.ONE_MINUS_SRC_ALPHA,[fu]:n.ONE_MINUS_DST_COLOR,[hu]:n.ONE_MINUS_DST_ALPHA,[pu]:n.CONSTANT_COLOR,[mu]:n.ONE_MINUS_CONSTANT_COLOR,[gu]:n.CONSTANT_ALPHA,[_u]:n.ONE_MINUS_CONSTANT_ALPHA};function j(N,pt,xt,Rt,Lt,Qt,Zt,te,ae,Jt){if(N===fi){f===!0&&(yt(n.BLEND),f=!1);return}if(f===!1&&(_t(n.BLEND),f=!0),N!==nu){if(N!==M||Jt!==A){if((x!==Oi||w!==Oi)&&(n.blendEquation(n.FUNC_ADD),x=Oi,w=Oi),Jt)switch(N){case Us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ac:n.blendFunc(n.ONE,n.ONE);break;case cc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ac:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case cc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}E=null,P=null,S=null,T=null,v.set(0,0,0),y=0,M=N,A=Jt}return}Lt=Lt||pt,Qt=Qt||xt,Zt=Zt||Rt,(pt!==x||Lt!==w)&&(n.blendEquationSeparate(Z[pt],Z[Lt]),x=pt,w=Lt),(xt!==E||Rt!==P||Qt!==S||Zt!==T)&&(n.blendFuncSeparate(it[xt],it[Rt],it[Qt],it[Zt]),E=xt,P=Rt,S=Qt,T=Zt),(te.equals(v)===!1||ae!==y)&&(n.blendColor(te.r,te.g,te.b,ae),v.copy(te),y=ae),M=N,A=!1}function Et(N,pt){N.side===We?yt(n.CULL_FACE):_t(n.CULL_FACE);let xt=N.side===Ye;pt&&(xt=!xt),dt(xt),N.blending===Us&&N.transparent===!1?j(fi):j(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),c.setFunc(N.depthFunc),c.setTest(N.depthTest),c.setMask(N.depthWrite),a.setMask(N.colorWrite);const Rt=N.stencilWrite;l.setTest(Rt),Rt&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),z(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?_t(n.SAMPLE_ALPHA_TO_COVERAGE):yt(n.SAMPLE_ALPHA_TO_COVERAGE)}function dt(N){U!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),U=N)}function R(N){N!==tu?(_t(n.CULL_FACE),N!==O&&(N===oc?n.cullFace(n.BACK):N===eu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):yt(n.CULL_FACE),O=N}function b(N){N!==L&&(H&&n.lineWidth(N),L=N)}function z(N,pt,xt){N?(_t(n.POLYGON_OFFSET_FILL),(I!==pt||B!==xt)&&(n.polygonOffset(pt,xt),I=pt,B=xt)):yt(n.POLYGON_OFFSET_FILL)}function ot(N){N?_t(n.SCISSOR_TEST):yt(n.SCISSOR_TEST)}function at(N){N===void 0&&(N=n.TEXTURE0+V-1),X!==N&&(n.activeTexture(N),X=N)}function et(N,pt,xt){xt===void 0&&(X===null?xt=n.TEXTURE0+V-1:xt=X);let Rt=rt[xt];Rt===void 0&&(Rt={type:void 0,texture:void 0},rt[xt]=Rt),(Rt.type!==N||Rt.texture!==pt)&&(X!==xt&&(n.activeTexture(xt),X=xt),n.bindTexture(N,pt||gt[N]),Rt.type=N,Rt.texture=pt)}function bt(){const N=rt[X];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function St(){try{n.compressedTexImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function wt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ut(){try{n.texSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Bt(){try{n.texSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function jt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{n.texStorage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ct(){try{n.texStorage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function vt(){try{n.texImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function mt(){try{n.texImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(N){st.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),st.copy(N))}function Ct(N){K.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),K.copy(N))}function zt(N,pt){let xt=u.get(pt);xt===void 0&&(xt=new WeakMap,u.set(pt,xt));let Rt=xt.get(N);Rt===void 0&&(Rt=n.getUniformBlockIndex(pt,N.name),xt.set(N,Rt))}function Dt(N,pt){const Rt=u.get(pt).get(N);h.get(pt)!==Rt&&(n.uniformBlockBinding(pt,Rt,N.__bindingPointIndex),h.set(pt,Rt))}function ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),p={},X=null,rt={},d={},_=new WeakMap,g=[],m=null,f=!1,M=null,x=null,E=null,P=null,w=null,S=null,T=null,v=new Ot(0,0,0),y=0,A=!1,U=null,O=null,L=null,I=null,B=null,st.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:_t,disable:yt,bindFramebuffer:Pt,drawBuffers:D,useProgram:nt,setBlending:j,setMaterial:Et,setFlipSided:dt,setCullFace:R,setLineWidth:b,setPolygonOffset:z,setScissorTest:ot,activeTexture:at,bindTexture:et,unbindTexture:bt,compressedTexImage2D:St,compressedTexImage3D:wt,texImage2D:vt,texImage3D:mt,updateUBOMapping:zt,uniformBlockBinding:Dt,texStorage2D:tt,texStorage3D:ct,texSubImage2D:Ut,texSubImage3D:Bt,compressedTexSubImage2D:lt,compressedTexSubImage3D:jt,scissor:At,viewport:Ct,reset:ht}}function f1(n,t,e,i,s,r,o){const a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap;let u;const p=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,b){return d?new OffscreenCanvas(R,b):go("canvas")}function g(R,b,z,ot){let at=1;if((R.width>ot||R.height>ot)&&(at=ot/Math.max(R.width,R.height)),at<1||b===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){const et=b?mo:Math.floor,bt=et(at*R.width),St=et(at*R.height);u===void 0&&(u=_(bt,St));const wt=z?_(bt,St):u;return wt.width=bt,wt.height=St,wt.getContext("2d").drawImage(R,0,0,bt,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+bt+"x"+St+")."),wt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function m(R){return Aa(R.width)&&Aa(R.height)}function f(R){return a?!1:R.wrapS!==An||R.wrapT!==An||R.minFilter!==Ve&&R.minFilter!==vn}function M(R,b){return R.generateMipmaps&&b&&R.minFilter!==Ve&&R.minFilter!==vn}function x(R){n.generateMipmap(R)}function E(R,b,z,ot,at=!1){if(a===!1)return b;if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let et=b;if(b===n.RED&&(z===n.FLOAT&&(et=n.R32F),z===n.HALF_FLOAT&&(et=n.R16F),z===n.UNSIGNED_BYTE&&(et=n.R8)),b===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(et=n.R8UI),z===n.UNSIGNED_SHORT&&(et=n.R16UI),z===n.UNSIGNED_INT&&(et=n.R32UI),z===n.BYTE&&(et=n.R8I),z===n.SHORT&&(et=n.R16I),z===n.INT&&(et=n.R32I)),b===n.RG&&(z===n.FLOAT&&(et=n.RG32F),z===n.HALF_FLOAT&&(et=n.RG16F),z===n.UNSIGNED_BYTE&&(et=n.RG8)),b===n.RGBA){const bt=at?ho:ee.getTransfer(ot);z===n.FLOAT&&(et=n.RGBA32F),z===n.HALF_FLOAT&&(et=n.RGBA16F),z===n.UNSIGNED_BYTE&&(et=bt===re?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function P(R,b,z){return M(R,z)===!0||R.isFramebufferTexture&&R.minFilter!==Ve&&R.minFilter!==vn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function w(R){return R===Ve||R===fc||R===ko?n.NEAREST:n.LINEAR}function S(R){const b=R.target;b.removeEventListener("dispose",S),v(b),b.isVideoTexture&&h.delete(b)}function T(R){const b=R.target;b.removeEventListener("dispose",T),A(b)}function v(R){const b=i.get(R);if(b.__webglInit===void 0)return;const z=R.source,ot=p.get(z);if(ot){const at=ot[b.__cacheKey];at.usedTimes--,at.usedTimes===0&&y(R),Object.keys(ot).length===0&&p.delete(z)}i.remove(R)}function y(R){const b=i.get(R);n.deleteTexture(b.__webglTexture);const z=R.source,ot=p.get(z);delete ot[b.__cacheKey],o.memory.textures--}function A(R){const b=R.texture,z=i.get(R),ot=i.get(b);if(ot.__webglTexture!==void 0&&(n.deleteTexture(ot.__webglTexture),o.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(z.__webglFramebuffer[at]))for(let et=0;et<z.__webglFramebuffer[at].length;et++)n.deleteFramebuffer(z.__webglFramebuffer[at][et]);else n.deleteFramebuffer(z.__webglFramebuffer[at]);z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer[at])}else{if(Array.isArray(z.__webglFramebuffer))for(let at=0;at<z.__webglFramebuffer.length;at++)n.deleteFramebuffer(z.__webglFramebuffer[at]);else n.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&n.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let at=0;at<z.__webglColorRenderbuffer.length;at++)z.__webglColorRenderbuffer[at]&&n.deleteRenderbuffer(z.__webglColorRenderbuffer[at]);z.__webglDepthRenderbuffer&&n.deleteRenderbuffer(z.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let at=0,et=b.length;at<et;at++){const bt=i.get(b[at]);bt.__webglTexture&&(n.deleteTexture(bt.__webglTexture),o.memory.textures--),i.remove(b[at])}i.remove(b),i.remove(R)}let U=0;function O(){U=0}function L(){const R=U;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),U+=1,R}function I(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function B(R,b){const z=i.get(R);if(R.isVideoTexture&&Et(R),R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){const ot=R.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st(z,R,b);return}}e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+b)}function V(R,b){const z=i.get(R);if(R.version>0&&z.__version!==R.version){st(z,R,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+b)}function H(R,b){const z=i.get(R);if(R.version>0&&z.__version!==R.version){st(z,R,b);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+b)}function W(R,b){const z=i.get(R);if(R.version>0&&z.__version!==R.version){K(z,R,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+b)}const $={[lo]:n.REPEAT,[An]:n.CLAMP_TO_EDGE,[Ta]:n.MIRRORED_REPEAT},X={[Ve]:n.NEAREST,[fc]:n.NEAREST_MIPMAP_NEAREST,[ko]:n.NEAREST_MIPMAP_LINEAR,[vn]:n.LINEAR,[Du]:n.LINEAR_MIPMAP_NEAREST,[pr]:n.LINEAR_MIPMAP_LINEAR},rt={[Xu]:n.NEVER,[$u]:n.ALWAYS,[qu]:n.LESS,[sh]:n.LEQUAL,[Yu]:n.EQUAL,[Ju]:n.GEQUAL,[Zu]:n.GREATER,[ju]:n.NOTEQUAL};function G(R,b,z){if(z?(n.texParameteri(R,n.TEXTURE_WRAP_S,$[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,$[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,$[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,X[b.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,X[b.minFilter])):(n.texParameteri(R,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(R,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(b.wrapS!==An||b.wrapT!==An)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(R,n.TEXTURE_MAG_FILTER,w(b.magFilter)),n.texParameteri(R,n.TEXTURE_MIN_FILTER,w(b.minFilter)),b.minFilter!==Ve&&b.minFilter!==vn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,rt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const ot=t.get("EXT_texture_filter_anisotropic");if(b.magFilter===Ve||b.minFilter!==ko&&b.minFilter!==pr||b.type===ai&&t.has("OES_texture_float_linear")===!1||a===!1&&b.type===mr&&t.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||i.get(b).__currentAnisotropy)&&(n.texParameterf(R,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy)}}function q(R,b){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",S));const ot=b.source;let at=p.get(ot);at===void 0&&(at={},p.set(ot,at));const et=I(b);if(et!==R.__cacheKey){at[et]===void 0&&(at[et]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),at[et].usedTimes++;const bt=at[R.__cacheKey];bt!==void 0&&(at[R.__cacheKey].usedTimes--,bt.usedTimes===0&&y(b)),R.__cacheKey=et,R.__webglTexture=at[et].texture}return z}function st(R,b,z){let ot=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ot=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ot=n.TEXTURE_3D);const at=q(R,b),et=b.source;e.bindTexture(ot,R.__webglTexture,n.TEXTURE0+z);const bt=i.get(et);if(et.version!==bt.__version||at===!0){e.activeTexture(n.TEXTURE0+z);const St=ee.getPrimaries(ee.workingColorSpace),wt=b.colorSpace===yn?null:ee.getPrimaries(b.colorSpace),Ut=b.colorSpace===yn||St===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);const Bt=f(b)&&m(b.image)===!1;let lt=g(b.image,Bt,!1,s.maxTextureSize);lt=dt(b,lt);const jt=m(lt)||a,tt=r.convert(b.format,b.colorSpace);let ct=r.convert(b.type),vt=E(b.internalFormat,tt,ct,b.colorSpace,b.isVideoTexture);G(ot,b,jt);let mt;const At=b.mipmaps,Ct=a&&b.isVideoTexture!==!0&&vt!==nh,zt=bt.__version===void 0||at===!0,Dt=P(b,lt,jt);if(b.isDepthTexture)vt=n.DEPTH_COMPONENT,a?b.type===ai?vt=n.DEPTH_COMPONENT32F:b.type===oi?vt=n.DEPTH_COMPONENT24:b.type===Hi?vt=n.DEPTH24_STENCIL8:vt=n.DEPTH_COMPONENT16:b.type===ai&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===ki&&vt===n.DEPTH_COMPONENT&&b.type!==Fa&&b.type!==oi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=oi,ct=r.convert(b.type)),b.format===Bs&&vt===n.DEPTH_COMPONENT&&(vt=n.DEPTH_STENCIL,b.type!==Hi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=Hi,ct=r.convert(b.type))),zt&&(Ct?e.texStorage2D(n.TEXTURE_2D,1,vt,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,vt,lt.width,lt.height,0,tt,ct,null));else if(b.isDataTexture)if(At.length>0&&jt){Ct&&zt&&e.texStorage2D(n.TEXTURE_2D,Dt,vt,At[0].width,At[0].height);for(let ht=0,N=At.length;ht<N;ht++)mt=At[ht],Ct?e.texSubImage2D(n.TEXTURE_2D,ht,0,0,mt.width,mt.height,tt,ct,mt.data):e.texImage2D(n.TEXTURE_2D,ht,vt,mt.width,mt.height,0,tt,ct,mt.data);b.generateMipmaps=!1}else Ct?(zt&&e.texStorage2D(n.TEXTURE_2D,Dt,vt,lt.width,lt.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,lt.width,lt.height,tt,ct,lt.data)):e.texImage2D(n.TEXTURE_2D,0,vt,lt.width,lt.height,0,tt,ct,lt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ct&&zt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,vt,At[0].width,At[0].height,lt.depth);for(let ht=0,N=At.length;ht<N;ht++)mt=At[ht],b.format!==Rn?tt!==null?Ct?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,mt.width,mt.height,lt.depth,tt,mt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ht,vt,mt.width,mt.height,lt.depth,0,mt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?e.texSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,mt.width,mt.height,lt.depth,tt,ct,mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ht,vt,mt.width,mt.height,lt.depth,0,tt,ct,mt.data)}else{Ct&&zt&&e.texStorage2D(n.TEXTURE_2D,Dt,vt,At[0].width,At[0].height);for(let ht=0,N=At.length;ht<N;ht++)mt=At[ht],b.format!==Rn?tt!==null?Ct?e.compressedTexSubImage2D(n.TEXTURE_2D,ht,0,0,mt.width,mt.height,tt,mt.data):e.compressedTexImage2D(n.TEXTURE_2D,ht,vt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?e.texSubImage2D(n.TEXTURE_2D,ht,0,0,mt.width,mt.height,tt,ct,mt.data):e.texImage2D(n.TEXTURE_2D,ht,vt,mt.width,mt.height,0,tt,ct,mt.data)}else if(b.isDataArrayTexture)Ct?(zt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,vt,lt.width,lt.height,lt.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,tt,ct,lt.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,vt,lt.width,lt.height,lt.depth,0,tt,ct,lt.data);else if(b.isData3DTexture)Ct?(zt&&e.texStorage3D(n.TEXTURE_3D,Dt,vt,lt.width,lt.height,lt.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,tt,ct,lt.data)):e.texImage3D(n.TEXTURE_3D,0,vt,lt.width,lt.height,lt.depth,0,tt,ct,lt.data);else if(b.isFramebufferTexture){if(zt)if(Ct)e.texStorage2D(n.TEXTURE_2D,Dt,vt,lt.width,lt.height);else{let ht=lt.width,N=lt.height;for(let pt=0;pt<Dt;pt++)e.texImage2D(n.TEXTURE_2D,pt,vt,ht,N,0,tt,ct,null),ht>>=1,N>>=1}}else if(At.length>0&&jt){Ct&&zt&&e.texStorage2D(n.TEXTURE_2D,Dt,vt,At[0].width,At[0].height);for(let ht=0,N=At.length;ht<N;ht++)mt=At[ht],Ct?e.texSubImage2D(n.TEXTURE_2D,ht,0,0,tt,ct,mt):e.texImage2D(n.TEXTURE_2D,ht,vt,tt,ct,mt);b.generateMipmaps=!1}else Ct?(zt&&e.texStorage2D(n.TEXTURE_2D,Dt,vt,lt.width,lt.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,tt,ct,lt)):e.texImage2D(n.TEXTURE_2D,0,vt,tt,ct,lt);M(b,jt)&&x(ot),bt.__version=et.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function K(R,b,z){if(b.image.length!==6)return;const ot=q(R,b),at=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+z);const et=i.get(at);if(at.version!==et.__version||ot===!0){e.activeTexture(n.TEXTURE0+z);const bt=ee.getPrimaries(ee.workingColorSpace),St=b.colorSpace===yn?null:ee.getPrimaries(b.colorSpace),wt=b.colorSpace===yn||bt===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const Ut=b.isCompressedTexture||b.image[0].isCompressedTexture,Bt=b.image[0]&&b.image[0].isDataTexture,lt=[];for(let ht=0;ht<6;ht++)!Ut&&!Bt?lt[ht]=g(b.image[ht],!1,!0,s.maxCubemapSize):lt[ht]=Bt?b.image[ht].image:b.image[ht],lt[ht]=dt(b,lt[ht]);const jt=lt[0],tt=m(jt)||a,ct=r.convert(b.format,b.colorSpace),vt=r.convert(b.type),mt=E(b.internalFormat,ct,vt,b.colorSpace),At=a&&b.isVideoTexture!==!0,Ct=et.__version===void 0||ot===!0;let zt=P(b,jt,tt);G(n.TEXTURE_CUBE_MAP,b,tt);let Dt;if(Ut){At&&Ct&&e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,mt,jt.width,jt.height);for(let ht=0;ht<6;ht++){Dt=lt[ht].mipmaps;for(let N=0;N<Dt.length;N++){const pt=Dt[N];b.format!==Rn?ct!==null?At?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,N,0,0,pt.width,pt.height,ct,pt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,N,mt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,N,0,0,pt.width,pt.height,ct,vt,pt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,N,mt,pt.width,pt.height,0,ct,vt,pt.data)}}}else{Dt=b.mipmaps,At&&Ct&&(Dt.length>0&&zt++,e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,mt,lt[0].width,lt[0].height));for(let ht=0;ht<6;ht++)if(Bt){At?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,lt[ht].width,lt[ht].height,ct,vt,lt[ht].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,mt,lt[ht].width,lt[ht].height,0,ct,vt,lt[ht].data);for(let N=0;N<Dt.length;N++){const xt=Dt[N].image[ht].image;At?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,N+1,0,0,xt.width,xt.height,ct,vt,xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,N+1,mt,xt.width,xt.height,0,ct,vt,xt.data)}}else{At?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,ct,vt,lt[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,mt,ct,vt,lt[ht]);for(let N=0;N<Dt.length;N++){const pt=Dt[N];At?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,N+1,0,0,ct,vt,pt.image[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,N+1,mt,ct,vt,pt.image[ht])}}}M(b,tt)&&x(n.TEXTURE_CUBE_MAP),et.__version=at.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ut(R,b,z,ot,at,et){const bt=r.convert(z.format,z.colorSpace),St=r.convert(z.type),wt=E(z.internalFormat,bt,St,z.colorSpace);if(!i.get(b).__hasExternalTextures){const Bt=Math.max(1,b.width>>et),lt=Math.max(1,b.height>>et);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,et,wt,Bt,lt,b.depth,0,bt,St,null):e.texImage2D(at,et,wt,Bt,lt,0,bt,St,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),j(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,at,i.get(z).__webglTexture,0,it(b)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ot,at,i.get(z).__webglTexture,et),e.bindFramebuffer(n.FRAMEBUFFER,null)}function gt(R,b,z){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer&&!b.stencilBuffer){let ot=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(z||j(b)){const at=b.depthTexture;at&&at.isDepthTexture&&(at.type===ai?ot=n.DEPTH_COMPONENT32F:at.type===oi&&(ot=n.DEPTH_COMPONENT24));const et=it(b);j(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,et,ot,b.width,b.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,et,ot,b.width,b.height)}else n.renderbufferStorage(n.RENDERBUFFER,ot,b.width,b.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,R)}else if(b.depthBuffer&&b.stencilBuffer){const ot=it(b);z&&j(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,n.DEPTH24_STENCIL8,b.width,b.height):j(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot,n.DEPTH24_STENCIL8,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,R)}else{const ot=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let at=0;at<ot.length;at++){const et=ot[at],bt=r.convert(et.format,et.colorSpace),St=r.convert(et.type),wt=E(et.internalFormat,bt,St,et.colorSpace),Ut=it(b);z&&j(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut,wt,b.width,b.height):j(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut,wt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,wt,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _t(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),B(b.depthTexture,0);const ot=i.get(b.depthTexture).__webglTexture,at=it(b);if(b.depthTexture.format===ki)j(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ot,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ot,0);else if(b.depthTexture.format===Bs)j(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ot,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function yt(R){const b=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");_t(b.__webglFramebuffer,R)}else if(z){b.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ot]),b.__webglDepthbuffer[ot]=n.createRenderbuffer(),gt(b.__webglDepthbuffer[ot],R,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=n.createRenderbuffer(),gt(b.__webglDepthbuffer,R,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function Pt(R,b,z){const ot=i.get(R);b!==void 0&&ut(ot.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&yt(R)}function D(R){const b=R.texture,z=i.get(R),ot=i.get(b);R.addEventListener("dispose",T),R.isWebGLMultipleRenderTargets!==!0&&(ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture()),ot.__version=b.version,o.memory.textures++);const at=R.isWebGLCubeRenderTarget===!0,et=R.isWebGLMultipleRenderTargets===!0,bt=m(R)||a;if(at){z.__webglFramebuffer=[];for(let St=0;St<6;St++)if(a&&b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[St]=[];for(let wt=0;wt<b.mipmaps.length;wt++)z.__webglFramebuffer[St][wt]=n.createFramebuffer()}else z.__webglFramebuffer[St]=n.createFramebuffer()}else{if(a&&b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let St=0;St<b.mipmaps.length;St++)z.__webglFramebuffer[St]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(et)if(s.drawBuffers){const St=R.texture;for(let wt=0,Ut=St.length;wt<Ut;wt++){const Bt=i.get(St[wt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&R.samples>0&&j(R)===!1){const St=et?b:[b];z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let wt=0;wt<St.length;wt++){const Ut=St[wt];z.__webglColorRenderbuffer[wt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[wt]);const Bt=r.convert(Ut.format,Ut.colorSpace),lt=r.convert(Ut.type),jt=E(Ut.internalFormat,Bt,lt,Ut.colorSpace,R.isXRRenderTarget===!0),tt=it(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,jt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,z.__webglColorRenderbuffer[wt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),gt(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(at){e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),G(n.TEXTURE_CUBE_MAP,b,bt);for(let St=0;St<6;St++)if(a&&b.mipmaps&&b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)ut(z.__webglFramebuffer[St][wt],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,wt);else ut(z.__webglFramebuffer[St],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);M(b,bt)&&x(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(et){const St=R.texture;for(let wt=0,Ut=St.length;wt<Ut;wt++){const Bt=St[wt],lt=i.get(Bt);e.bindTexture(n.TEXTURE_2D,lt.__webglTexture),G(n.TEXTURE_2D,Bt,bt),ut(z.__webglFramebuffer,R,Bt,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,0),M(Bt,bt)&&x(n.TEXTURE_2D)}e.unbindTexture()}else{let St=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(a?St=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(St,ot.__webglTexture),G(St,b,bt),a&&b.mipmaps&&b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)ut(z.__webglFramebuffer[wt],R,b,n.COLOR_ATTACHMENT0,St,wt);else ut(z.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,St,0);M(b,bt)&&x(St),e.unbindTexture()}R.depthBuffer&&yt(R)}function nt(R){const b=m(R)||a,z=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let ot=0,at=z.length;ot<at;ot++){const et=z[ot];if(M(et,b)){const bt=R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,St=i.get(et).__webglTexture;e.bindTexture(bt,St),x(bt),e.unbindTexture()}}}function Z(R){if(a&&R.samples>0&&j(R)===!1){const b=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],z=R.width,ot=R.height;let at=n.COLOR_BUFFER_BIT;const et=[],bt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=i.get(R),wt=R.isWebGLMultipleRenderTargets===!0;if(wt)for(let Ut=0;Ut<b.length;Ut++)e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Ut=0;Ut<b.length;Ut++){et.push(n.COLOR_ATTACHMENT0+Ut),R.depthBuffer&&et.push(bt);const Bt=St.__ignoreDepthValues!==void 0?St.__ignoreDepthValues:!1;if(Bt===!1&&(R.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),wt&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,St.__webglColorRenderbuffer[Ut]),Bt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[bt]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[bt])),wt){const lt=i.get(b[Ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,lt,0)}n.blitFramebuffer(0,0,z,ot,0,0,z,ot,at,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,et)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),wt)for(let Ut=0;Ut<b.length;Ut++){e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,St.__webglColorRenderbuffer[Ut]);const Bt=i.get(b[Ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,Bt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}}function it(R){return Math.min(s.maxSamples,R.samples)}function j(R){const b=i.get(R);return a&&R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Et(R){const b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function dt(R,b){const z=R.colorSpace,ot=R.format,at=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===wa||z!==Jn&&z!==yn&&(ee.getTransfer(z)===re?a===!1?t.has("EXT_sRGB")===!0&&ot===Rn?(R.format=wa,R.minFilter=vn,R.generateMipmaps=!1):b=ch.sRGBToLinear(b):(ot!==Rn||at!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}this.allocateTextureUnit=L,this.resetTextureUnits=O,this.setTexture2D=B,this.setTexture2DArray=V,this.setTexture3D=H,this.setTextureCube=W,this.rebindTextures=Pt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=j}function d1(n,t,e){const i=e.isWebGL2;function s(r,o=yn){let a;const c=ee.getTransfer(o);if(r===pi)return n.UNSIGNED_BYTE;if(r===$l)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Kl)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Iu)return n.BYTE;if(r===Nu)return n.SHORT;if(r===Fa)return n.UNSIGNED_SHORT;if(r===Jl)return n.INT;if(r===oi)return n.UNSIGNED_INT;if(r===ai)return n.FLOAT;if(r===mr)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Fu)return n.ALPHA;if(r===Rn)return n.RGBA;if(r===Ou)return n.LUMINANCE;if(r===Bu)return n.LUMINANCE_ALPHA;if(r===ki)return n.DEPTH_COMPONENT;if(r===Bs)return n.DEPTH_STENCIL;if(r===wa)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===zu)return n.RED;if(r===Ql)return n.RED_INTEGER;if(r===Gu)return n.RG;if(r===th)return n.RG_INTEGER;if(r===eh)return n.RGBA_INTEGER;if(r===Vo||r===Wo||r===Xo||r===qo)if(c===re)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Vo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Wo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Xo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===qo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Vo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Wo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Xo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===qo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===dc||r===pc||r===mc||r===gc)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===dc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===pc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===mc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===gc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===nh)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===_c||r===vc)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===_c)return c===re?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===vc)return c===re?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===xc||r===Mc||r===yc||r===Sc||r===Ec||r===bc||r===Tc||r===wc||r===Ac||r===Rc||r===Cc||r===Pc||r===Lc||r===Uc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===xc)return c===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Mc)return c===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===yc)return c===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Sc)return c===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ec)return c===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===bc)return c===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Tc)return c===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===wc)return c===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ac)return c===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Rc)return c===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Cc)return c===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Pc)return c===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Lc)return c===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Uc)return c===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Yo||r===Dc||r===Ic)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Yo)return c===re?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Dc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ic)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Hu||r===Nc||r===Fc||r===Oc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Yo)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Nc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Fc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Oc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Hi?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}class p1 extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Dn extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}}const m1={type:"move"};class ga{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,i),f=this._getHandJoint(l,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,_=.005;l.inputState.pinching&&p>d+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=d-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(m1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Dn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class g1 extends ks{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,p=null,d=null,_=null;const g=e.getContextAttributes();let m=null,f=null;const M=[],x=[],E=new ft;let P=null;const w=new xn;w.layers.enable(1),w.viewport=new Ce;const S=new xn;S.layers.enable(2),S.viewport=new Ce;const T=[w,S],v=new p1;v.layers.enable(1),v.layers.enable(2);let y=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let q=M[G];return q===void 0&&(q=new ga,M[G]=q),q.getTargetRaySpace()},this.getControllerGrip=function(G){let q=M[G];return q===void 0&&(q=new ga,M[G]=q),q.getGripSpace()},this.getHand=function(G){let q=M[G];return q===void 0&&(q=new ga,M[G]=q),q.getHandSpace()};function U(G){const q=x.indexOf(G.inputSource);if(q===-1)return;const st=M[q];st!==void 0&&(st.update(G.inputSource,G.frame,l||o),st.dispatchEvent({type:G.type,data:G.inputSource}))}function O(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",L);for(let G=0;G<M.length;G++){const q=x[G];q!==null&&(x[G]=null,M[G].disconnect(q))}y=null,A=null,t.setRenderTarget(m),d=null,p=null,u=null,s=null,f=null,rt.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",O),s.addEventListener("inputsourceschange",L),g.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const q={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,q),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),f=new Yi(d.framebufferWidth,d.framebufferHeight,{format:Rn,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let q=null,st=null,K=null;g.depth&&(K=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=g.stencil?Bs:ki,st=g.stencil?Hi:oi);const ut={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};u=new XRWebGLBinding(s,e),p=u.createProjectionLayer(ut),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),f=new Yi(p.textureWidth,p.textureHeight,{format:Rn,type:pi,depthTexture:new Mh(p.textureWidth,p.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0});const gt=t.properties.get(f);gt.__ignoreDepthValues=p.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),rt.setContext(s),rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function L(G){for(let q=0;q<G.removed.length;q++){const st=G.removed[q],K=x.indexOf(st);K>=0&&(x[K]=null,M[K].disconnect(st))}for(let q=0;q<G.added.length;q++){const st=G.added[q];let K=x.indexOf(st);if(K===-1){for(let gt=0;gt<M.length;gt++)if(gt>=x.length){x.push(st),K=gt;break}else if(x[gt]===null){x[gt]=st,K=gt;break}if(K===-1)break}const ut=M[K];ut&&ut.connect(st)}}const I=new F,B=new F;function V(G,q,st){I.setFromMatrixPosition(q.matrixWorld),B.setFromMatrixPosition(st.matrixWorld);const K=I.distanceTo(B),ut=q.projectionMatrix.elements,gt=st.projectionMatrix.elements,_t=ut[14]/(ut[10]-1),yt=ut[14]/(ut[10]+1),Pt=(ut[9]+1)/ut[5],D=(ut[9]-1)/ut[5],nt=(ut[8]-1)/ut[0],Z=(gt[8]+1)/gt[0],it=_t*nt,j=_t*Z,Et=K/(-nt+Z),dt=Et*-nt;q.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(dt),G.translateZ(Et),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert();const R=_t+Et,b=yt+Et,z=it-dt,ot=j+(K-dt),at=Pt*yt/b*R,et=D*yt/b*R;G.projectionMatrix.makePerspective(z,ot,at,et,R,b),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}function H(G,q){q===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(q.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;v.near=S.near=w.near=G.near,v.far=S.far=w.far=G.far,(y!==v.near||A!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),y=v.near,A=v.far);const q=G.parent,st=v.cameras;H(v,q);for(let K=0;K<st.length;K++)H(st[K],q);st.length===2?V(v,w,S):v.projectionMatrix.copy(w.projectionMatrix),W(G,v,q)};function W(G,q,st){st===null?G.matrix.copy(q.matrixWorld):(G.matrix.copy(st.matrixWorld),G.matrix.invert(),G.matrix.multiply(q.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(q.projectionMatrix),G.projectionMatrixInverse.copy(q.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=gr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(G){c=G,p!==null&&(p.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)};let $=null;function X(G,q){if(h=q.getViewerPose(l||o),_=q,h!==null){const st=h.views;d!==null&&(t.setRenderTargetFramebuffer(f,d.framebuffer),t.setRenderTarget(f));let K=!1;st.length!==v.cameras.length&&(v.cameras.length=0,K=!0);for(let ut=0;ut<st.length;ut++){const gt=st[ut];let _t=null;if(d!==null)_t=d.getViewport(gt);else{const Pt=u.getViewSubImage(p,gt);_t=Pt.viewport,ut===0&&(t.setRenderTargetTextures(f,Pt.colorTexture,p.ignoreDepthValues?void 0:Pt.depthStencilTexture),t.setRenderTarget(f))}let yt=T[ut];yt===void 0&&(yt=new xn,yt.layers.enable(ut),yt.viewport=new Ce,T[ut]=yt),yt.matrix.fromArray(gt.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(gt.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(_t.x,_t.y,_t.width,_t.height),ut===0&&(v.matrix.copy(yt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),K===!0&&v.cameras.push(yt)}}for(let st=0;st<M.length;st++){const K=x[st],ut=M[st];K!==null&&ut!==void 0&&ut.update(K,q,l||o)}$&&$(G,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),_=null}const rt=new vh;rt.setAnimationLoop(X),this.setAnimationLoop=function(G){$=G},this.dispose=function(){}}}function _1(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,mh(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,M,x,E){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),p(m,f),f.isMeshPhysicalMaterial&&d(m,f,E)):f.isMeshMatcapMaterial?(r(m,f),_(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),g(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,M,x):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ye&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ye&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const M=t.get(f).envMap;if(M&&(m.envMap.value=M,m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap){m.lightMap.value=f.lightMap;const x=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=f.lightMapIntensity*x,e(f.lightMap,m.lightMapTransform)}f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,M,x){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=x*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),t.get(f).envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function d(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ye&&m.clearcoatNormalScale.value.negate())),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){const M=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function v1(n,t,e,i){let s={},r={},o=[];const a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(M,x){const E=x.program;i.uniformBlockBinding(M,E)}function l(M,x){let E=s[M.id];E===void 0&&(_(M),E=h(M),s[M.id]=E,M.addEventListener("dispose",m));const P=x.program;i.updateUBOMapping(M,P);const w=t.render.frame;r[M.id]!==w&&(p(M),r[M.id]=w)}function h(M){const x=u();M.__bindingPointIndex=x;const E=n.createBuffer(),P=M.__size,w=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,P,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,E),E}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){const x=s[M.id],E=M.uniforms,P=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let w=0,S=E.length;w<S;w++){const T=Array.isArray(E[w])?E[w]:[E[w]];for(let v=0,y=T.length;v<y;v++){const A=T[v];if(d(A,w,v,P)===!0){const U=A.__offset,O=Array.isArray(A.value)?A.value:[A.value];let L=0;for(let I=0;I<O.length;I++){const B=O[I],V=g(B);typeof B=="number"||typeof B=="boolean"?(A.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,U+L,A.__data)):B.isMatrix3?(A.__data[0]=B.elements[0],A.__data[1]=B.elements[1],A.__data[2]=B.elements[2],A.__data[3]=0,A.__data[4]=B.elements[3],A.__data[5]=B.elements[4],A.__data[6]=B.elements[5],A.__data[7]=0,A.__data[8]=B.elements[6],A.__data[9]=B.elements[7],A.__data[10]=B.elements[8],A.__data[11]=0):(B.toArray(A.__data,L),L+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,x,E,P){const w=M.value,S=x+"_"+E;if(P[S]===void 0)return typeof w=="number"||typeof w=="boolean"?P[S]=w:P[S]=w.clone(),!0;{const T=P[S];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return P[S]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function _(M){const x=M.uniforms;let E=0;const P=16;for(let S=0,T=x.length;S<T;S++){const v=Array.isArray(x[S])?x[S]:[x[S]];for(let y=0,A=v.length;y<A;y++){const U=v[y],O=Array.isArray(U.value)?U.value:[U.value];for(let L=0,I=O.length;L<I;L++){const B=O[L],V=g(B),H=E%P;H!==0&&P-H<V.boundary&&(E+=P-H),U.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=E,E+=V.storage}}}const w=E%P;return w>0&&(E+=P-w),M.__size=E,M.__cache={},this}function g(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function m(M){const x=M.target;x.removeEventListener("dispose",m);const E=o.indexOf(x.__bindingPointIndex);o.splice(E,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function f(){for(const M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}class wh{constructor(t={}){const{canvas:e=df(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let p;i!==null?p=i.getContextAttributes().alpha:p=o;const d=new Uint32Array(4),_=new Int32Array(4);let g=null,m=null;const f=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ye,this._useLegacyLights=!1,this.toneMapping=di,this.toneMappingExposure=1;const x=this;let E=!1,P=0,w=0,S=null,T=-1,v=null;const y=new Ce,A=new Ce;let U=null;const O=new Ot(0);let L=0,I=e.width,B=e.height,V=1,H=null,W=null;const $=new Ce(0,0,I,B),X=new Ce(0,0,I,B);let rt=!1;const G=new za;let q=!1,st=!1,K=null;const ut=new oe,gt=new ft,_t=new F,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Pt(){return S===null?V:1}let D=i;function nt(C,k){for(let J=0;J<C.length;J++){const Q=C[J],Y=e.getContext(Q,k);if(Y!==null)return Y}return null}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Na}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",N,!1),e.addEventListener("webglcontextcreationerror",pt,!1),D===null){const k=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&k.shift(),D=nt(k,C),D===null)throw nt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&D instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),D.getShaderPrecisionFormat===void 0&&(D.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Z,it,j,Et,dt,R,b,z,ot,at,et,bt,St,wt,Ut,Bt,lt,jt,tt,ct,vt,mt,At,Ct;function zt(){Z=new R0(D),it=new S0(D,Z,t),Z.init(it),mt=new d1(D,Z,it),j=new u1(D,Z,it),Et=new L0(D),dt=new $m,R=new f1(D,Z,j,dt,it,mt,Et),b=new b0(x),z=new A0(x),ot=new zf(D,it),At=new M0(D,Z,ot,it),at=new C0(D,ot,Et,At),et=new N0(D,at,ot,Et),tt=new I0(D,it,R),Bt=new E0(dt),bt=new Jm(x,b,z,Z,it,At,Bt),St=new _1(x,dt),wt=new Qm,Ut=new r1(Z,it),jt=new x0(x,b,z,j,et,p,c),lt=new h1(x,et,it),Ct=new v1(D,Et,it,j),ct=new y0(D,Z,Et,it),vt=new P0(D,Z,Et,it),Et.programs=bt.programs,x.capabilities=it,x.extensions=Z,x.properties=dt,x.renderLists=wt,x.shadowMap=lt,x.state=j,x.info=Et}zt();const Dt=new g1(x,D);this.xr=Dt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const C=Z.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Z.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(C){C!==void 0&&(V=C,this.setSize(I,B,!1))},this.getSize=function(C){return C.set(I,B)},this.setSize=function(C,k,J=!0){if(Dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=C,B=k,e.width=Math.floor(C*V),e.height=Math.floor(k*V),J===!0&&(e.style.width=C+"px",e.style.height=k+"px"),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(I*V,B*V).floor()},this.setDrawingBufferSize=function(C,k,J){I=C,B=k,V=J,e.width=Math.floor(C*J),e.height=Math.floor(k*J),this.setViewport(0,0,C,k)},this.getCurrentViewport=function(C){return C.copy(y)},this.getViewport=function(C){return C.copy($)},this.setViewport=function(C,k,J,Q){C.isVector4?$.set(C.x,C.y,C.z,C.w):$.set(C,k,J,Q),j.viewport(y.copy($).multiplyScalar(V).floor())},this.getScissor=function(C){return C.copy(X)},this.setScissor=function(C,k,J,Q){C.isVector4?X.set(C.x,C.y,C.z,C.w):X.set(C,k,J,Q),j.scissor(A.copy(X).multiplyScalar(V).floor())},this.getScissorTest=function(){return rt},this.setScissorTest=function(C){j.setScissorTest(rt=C)},this.setOpaqueSort=function(C){H=C},this.setTransparentSort=function(C){W=C},this.getClearColor=function(C){return C.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor.apply(jt,arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha.apply(jt,arguments)},this.clear=function(C=!0,k=!0,J=!0){let Q=0;if(C){let Y=!1;if(S!==null){const Tt=S.texture.format;Y=Tt===eh||Tt===th||Tt===Ql}if(Y){const Tt=S.texture.type,It=Tt===pi||Tt===oi||Tt===Fa||Tt===Hi||Tt===$l||Tt===Kl,Nt=jt.getClearColor(),Ft=jt.getClearAlpha(),Xt=Nt.r,Gt=Nt.g,Ht=Nt.b;It?(d[0]=Xt,d[1]=Gt,d[2]=Ht,d[3]=Ft,D.clearBufferuiv(D.COLOR,0,d)):(_[0]=Xt,_[1]=Gt,_[2]=Ht,_[3]=Ft,D.clearBufferiv(D.COLOR,0,_))}else Q|=D.COLOR_BUFFER_BIT}k&&(Q|=D.DEPTH_BUFFER_BIT),J&&(Q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",N,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),wt.dispose(),Ut.dispose(),dt.dispose(),b.dispose(),z.dispose(),et.dispose(),At.dispose(),Ct.dispose(),bt.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",ae),Dt.removeEventListener("sessionend",Jt),K&&(K.dispose(),K=null),ge.stop()};function ht(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const C=Et.autoReset,k=lt.enabled,J=lt.autoUpdate,Q=lt.needsUpdate,Y=lt.type;zt(),Et.autoReset=C,lt.enabled=k,lt.autoUpdate=J,lt.needsUpdate=Q,lt.type=Y}function pt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function xt(C){const k=C.target;k.removeEventListener("dispose",xt),Rt(k)}function Rt(C){Lt(C),dt.remove(C)}function Lt(C){const k=dt.get(C).programs;k!==void 0&&(k.forEach(function(J){bt.releaseProgram(J)}),C.isShaderMaterial&&bt.releaseShaderCache(C))}this.renderBufferDirect=function(C,k,J,Q,Y,Tt){k===null&&(k=yt);const It=Y.isMesh&&Y.matrixWorld.determinant()<0,Nt=Jh(C,k,J,Q,Y);j.setMaterial(Q,It);let Ft=J.index,Xt=1;if(Q.wireframe===!0){if(Ft=at.getWireframeAttribute(J),Ft===void 0)return;Xt=2}const Gt=J.drawRange,Ht=J.attributes.position;let _e=Gt.start*Xt,en=(Gt.start+Gt.count)*Xt;Tt!==null&&(_e=Math.max(_e,Tt.start*Xt),en=Math.min(en,(Tt.start+Tt.count)*Xt)),Ft!==null?(_e=Math.max(_e,0),en=Math.min(en,Ft.count)):Ht!=null&&(_e=Math.max(_e,0),en=Math.min(en,Ht.count));const we=en-_e;if(we<0||we===1/0)return;At.setup(Y,Q,Nt,J,Ft);let Bn,ue=ct;if(Ft!==null&&(Bn=ot.get(Ft),ue=vt,ue.setIndex(Bn)),Y.isMesh)Q.wireframe===!0?(j.setLineWidth(Q.wireframeLinewidth*Pt()),ue.setMode(D.LINES)):ue.setMode(D.TRIANGLES);else if(Y.isLine){let qt=Q.linewidth;qt===void 0&&(qt=1),j.setLineWidth(qt*Pt()),Y.isLineSegments?ue.setMode(D.LINES):Y.isLineLoop?ue.setMode(D.LINE_LOOP):ue.setMode(D.LINE_STRIP)}else Y.isPoints?ue.setMode(D.POINTS):Y.isSprite&&ue.setMode(D.TRIANGLES);if(Y.isBatchedMesh)ue.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)ue.renderInstances(_e,we,Y.count);else if(J.isInstancedBufferGeometry){const qt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Bo=Math.min(J.instanceCount,qt);ue.renderInstances(_e,we,Bo)}else ue.render(_e,we)};function Qt(C,k,J){C.transparent===!0&&C.side===We&&C.forceSinglePass===!1?(C.side=Ye,C.needsUpdate=!0,Lr(C,k,J),C.side=vi,C.needsUpdate=!0,Lr(C,k,J),C.side=We):Lr(C,k,J)}this.compile=function(C,k,J=null){J===null&&(J=C),m=Ut.get(J),m.init(),M.push(m),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),C!==J&&C.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights(x._useLegacyLights);const Q=new Set;return C.traverse(function(Y){const Tt=Y.material;if(Tt)if(Array.isArray(Tt))for(let It=0;It<Tt.length;It++){const Nt=Tt[It];Qt(Nt,J,Y),Q.add(Nt)}else Qt(Tt,J,Y),Q.add(Tt)}),M.pop(),m=null,Q},this.compileAsync=function(C,k,J=null){const Q=this.compile(C,k,J);return new Promise(Y=>{function Tt(){if(Q.forEach(function(It){dt.get(It).currentProgram.isReady()&&Q.delete(It)}),Q.size===0){Y(C);return}setTimeout(Tt,10)}Z.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Zt=null;function te(C){Zt&&Zt(C)}function ae(){ge.stop()}function Jt(){ge.start()}const ge=new vh;ge.setAnimationLoop(te),typeof self<"u"&&ge.setContext(self),this.setAnimationLoop=function(C){Zt=C,Dt.setAnimationLoop(C),C===null?ge.stop():ge.start()},Dt.addEventListener("sessionstart",ae),Dt.addEventListener("sessionend",Jt),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(k),k=Dt.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,k,S),m=Ut.get(C,M.length),m.init(),M.push(m),ut.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),G.setFromProjectionMatrix(ut),st=this.localClippingEnabled,q=Bt.init(this.clippingPlanes,st),g=wt.get(C,f.length),g.init(),f.push(g),ce(C,k,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(H,W),this.info.render.frame++,q===!0&&Bt.beginShadows();const J=m.state.shadowsArray;if(lt.render(J,C,k),q===!0&&Bt.endShadows(),this.info.autoReset===!0&&this.info.reset(),jt.render(g,C),m.setupLights(x._useLegacyLights),k.isArrayCamera){const Q=k.cameras;for(let Y=0,Tt=Q.length;Y<Tt;Y++){const It=Q[Y];Ge(g,C,It,It.viewport)}}else Ge(g,C,k);S!==null&&(R.updateMultisampleRenderTarget(S),R.updateRenderTargetMipmap(S)),C.isScene===!0&&C.onAfterRender(x,C,k),At.resetDefaultState(),T=-1,v=null,M.pop(),M.length>0?m=M[M.length-1]:m=null,f.pop(),f.length>0?g=f[f.length-1]:g=null};function ce(C,k,J,Q){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)J=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||G.intersectsSprite(C)){Q&&_t.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ut);const It=et.update(C),Nt=C.material;Nt.visible&&g.push(C,It,Nt,J,_t.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||G.intersectsObject(C))){const It=et.update(C),Nt=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),_t.copy(C.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),_t.copy(It.boundingSphere.center)),_t.applyMatrix4(C.matrixWorld).applyMatrix4(ut)),Array.isArray(Nt)){const Ft=It.groups;for(let Xt=0,Gt=Ft.length;Xt<Gt;Xt++){const Ht=Ft[Xt],_e=Nt[Ht.materialIndex];_e&&_e.visible&&g.push(C,It,_e,J,_t.z,Ht)}}else Nt.visible&&g.push(C,It,Nt,J,_t.z,null)}}const Tt=C.children;for(let It=0,Nt=Tt.length;It<Nt;It++)ce(Tt[It],k,J,Q)}function Ge(C,k,J,Q){const Y=C.opaque,Tt=C.transmissive,It=C.transparent;m.setupLightsView(J),q===!0&&Bt.setGlobalState(x.clippingPlanes,J),Tt.length>0&&Xs(Y,Tt,k,J),Q&&j.viewport(y.copy(Q)),Y.length>0&&Pr(Y,k,J),Tt.length>0&&Pr(Tt,k,J),It.length>0&&Pr(It,k,J),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Xs(C,k,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;const Tt=it.isWebGL2;K===null&&(K=new Yi(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")?mr:pi,minFilter:pr,samples:Tt?4:0})),x.getDrawingBufferSize(gt),Tt?K.setSize(gt.x,gt.y):K.setSize(mo(gt.x),mo(gt.y));const It=x.getRenderTarget();x.setRenderTarget(K),x.getClearColor(O),L=x.getClearAlpha(),L<1&&x.setClearColor(16777215,.5),x.clear();const Nt=x.toneMapping;x.toneMapping=di,Pr(C,J,Q),R.updateMultisampleRenderTarget(K),R.updateRenderTargetMipmap(K);let Ft=!1;for(let Xt=0,Gt=k.length;Xt<Gt;Xt++){const Ht=k[Xt],_e=Ht.object,en=Ht.geometry,we=Ht.material,Bn=Ht.group;if(we.side===We&&_e.layers.test(Q.layers)){const ue=we.side;we.side=Ye,we.needsUpdate=!0,ec(_e,J,Q,en,we,Bn),we.side=ue,we.needsUpdate=!0,Ft=!0}}Ft===!0&&(R.updateMultisampleRenderTarget(K),R.updateRenderTargetMipmap(K)),x.setRenderTarget(It),x.setClearColor(O,L),x.toneMapping=Nt}function Pr(C,k,J){const Q=k.isScene===!0?k.overrideMaterial:null;for(let Y=0,Tt=C.length;Y<Tt;Y++){const It=C[Y],Nt=It.object,Ft=It.geometry,Xt=Q===null?It.material:Q,Gt=It.group;Nt.layers.test(J.layers)&&ec(Nt,k,J,Ft,Xt,Gt)}}function ec(C,k,J,Q,Y,Tt){C.onBeforeRender(x,k,J,Q,Y,Tt),C.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Y.onBeforeRender(x,k,J,Q,C,Tt),Y.transparent===!0&&Y.side===We&&Y.forceSinglePass===!1?(Y.side=Ye,Y.needsUpdate=!0,x.renderBufferDirect(J,k,Q,Y,C,Tt),Y.side=vi,Y.needsUpdate=!0,x.renderBufferDirect(J,k,Q,Y,C,Tt),Y.side=We):x.renderBufferDirect(J,k,Q,Y,C,Tt),C.onAfterRender(x,k,J,Q,Y,Tt)}function Lr(C,k,J){k.isScene!==!0&&(k=yt);const Q=dt.get(C),Y=m.state.lights,Tt=m.state.shadowsArray,It=Y.state.version,Nt=bt.getParameters(C,Y.state,Tt,k,J),Ft=bt.getProgramCacheKey(Nt);let Xt=Q.programs;Q.environment=C.isMeshStandardMaterial?k.environment:null,Q.fog=k.fog,Q.envMap=(C.isMeshStandardMaterial?z:b).get(C.envMap||Q.environment),Xt===void 0&&(C.addEventListener("dispose",xt),Xt=new Map,Q.programs=Xt);let Gt=Xt.get(Ft);if(Gt!==void 0){if(Q.currentProgram===Gt&&Q.lightsStateVersion===It)return ic(C,Nt),Gt}else Nt.uniforms=bt.getUniforms(C),C.onBuild(J,Nt,x),C.onBeforeCompile(Nt,x),Gt=bt.acquireProgram(Nt,Ft),Xt.set(Ft,Gt),Q.uniforms=Nt.uniforms;const Ht=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ht.clippingPlanes=Bt.uniform),ic(C,Nt),Q.needsLights=Kh(C),Q.lightsStateVersion=It,Q.needsLights&&(Ht.ambientLightColor.value=Y.state.ambient,Ht.lightProbe.value=Y.state.probe,Ht.directionalLights.value=Y.state.directional,Ht.directionalLightShadows.value=Y.state.directionalShadow,Ht.spotLights.value=Y.state.spot,Ht.spotLightShadows.value=Y.state.spotShadow,Ht.rectAreaLights.value=Y.state.rectArea,Ht.ltc_1.value=Y.state.rectAreaLTC1,Ht.ltc_2.value=Y.state.rectAreaLTC2,Ht.pointLights.value=Y.state.point,Ht.pointLightShadows.value=Y.state.pointShadow,Ht.hemisphereLights.value=Y.state.hemi,Ht.directionalShadowMap.value=Y.state.directionalShadowMap,Ht.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ht.spotShadowMap.value=Y.state.spotShadowMap,Ht.spotLightMatrix.value=Y.state.spotLightMatrix,Ht.spotLightMap.value=Y.state.spotLightMap,Ht.pointShadowMap.value=Y.state.pointShadowMap,Ht.pointShadowMatrix.value=Y.state.pointShadowMatrix),Q.currentProgram=Gt,Q.uniformsList=null,Gt}function nc(C){if(C.uniformsList===null){const k=C.currentProgram.getUniforms();C.uniformsList=ao.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function ic(C,k){const J=dt.get(C);J.outputColorSpace=k.outputColorSpace,J.batching=k.batching,J.instancing=k.instancing,J.instancingColor=k.instancingColor,J.skinning=k.skinning,J.morphTargets=k.morphTargets,J.morphNormals=k.morphNormals,J.morphColors=k.morphColors,J.morphTargetsCount=k.morphTargetsCount,J.numClippingPlanes=k.numClippingPlanes,J.numIntersection=k.numClipIntersection,J.vertexAlphas=k.vertexAlphas,J.vertexTangents=k.vertexTangents,J.toneMapping=k.toneMapping}function Jh(C,k,J,Q,Y){k.isScene!==!0&&(k=yt),R.resetTextureUnits();const Tt=k.fog,It=Q.isMeshStandardMaterial?k.environment:null,Nt=S===null?x.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Jn,Ft=(Q.isMeshStandardMaterial?z:b).get(Q.envMap||It),Xt=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Gt=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ht=!!J.morphAttributes.position,_e=!!J.morphAttributes.normal,en=!!J.morphAttributes.color;let we=di;Q.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(we=x.toneMapping);const Bn=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ue=Bn!==void 0?Bn.length:0,qt=dt.get(Q),Bo=m.state.lights;if(q===!0&&(st===!0||C!==v)){const un=C===v&&Q.id===T;Bt.setState(Q,C,un)}let pe=!1;Q.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Bo.state.version||qt.outputColorSpace!==Nt||Y.isBatchedMesh&&qt.batching===!1||!Y.isBatchedMesh&&qt.batching===!0||Y.isInstancedMesh&&qt.instancing===!1||!Y.isInstancedMesh&&qt.instancing===!0||Y.isSkinnedMesh&&qt.skinning===!1||!Y.isSkinnedMesh&&qt.skinning===!0||Y.isInstancedMesh&&qt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&qt.instancingColor===!1&&Y.instanceColor!==null||qt.envMap!==Ft||Q.fog===!0&&qt.fog!==Tt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==Bt.numPlanes||qt.numIntersection!==Bt.numIntersection)||qt.vertexAlphas!==Xt||qt.vertexTangents!==Gt||qt.morphTargets!==Ht||qt.morphNormals!==_e||qt.morphColors!==en||qt.toneMapping!==we||it.isWebGL2===!0&&qt.morphTargetsCount!==ue)&&(pe=!0):(pe=!0,qt.__version=Q.version);let bi=qt.currentProgram;pe===!0&&(bi=Lr(Q,k,Y));let sc=!1,qs=!1,zo=!1;const De=bi.getUniforms(),Ti=qt.uniforms;if(j.useProgram(bi.program)&&(sc=!0,qs=!0,zo=!0),Q.id!==T&&(T=Q.id,qs=!0),sc||v!==C){De.setValue(D,"projectionMatrix",C.projectionMatrix),De.setValue(D,"viewMatrix",C.matrixWorldInverse);const un=De.map.cameraPosition;un!==void 0&&un.setValue(D,_t.setFromMatrixPosition(C.matrixWorld)),it.logarithmicDepthBuffer&&De.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&De.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),v!==C&&(v=C,qs=!0,zo=!0)}if(Y.isSkinnedMesh){De.setOptional(D,Y,"bindMatrix"),De.setOptional(D,Y,"bindMatrixInverse");const un=Y.skeleton;un&&(it.floatVertexTextures?(un.boneTexture===null&&un.computeBoneTexture(),De.setValue(D,"boneTexture",un.boneTexture,R)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Y.isBatchedMesh&&(De.setOptional(D,Y,"batchingTexture"),De.setValue(D,"batchingTexture",Y._matricesTexture,R));const Go=J.morphAttributes;if((Go.position!==void 0||Go.normal!==void 0||Go.color!==void 0&&it.isWebGL2===!0)&&tt.update(Y,J,bi),(qs||qt.receiveShadow!==Y.receiveShadow)&&(qt.receiveShadow=Y.receiveShadow,De.setValue(D,"receiveShadow",Y.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Ti.envMap.value=Ft,Ti.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),qs&&(De.setValue(D,"toneMappingExposure",x.toneMappingExposure),qt.needsLights&&$h(Ti,zo),Tt&&Q.fog===!0&&St.refreshFogUniforms(Ti,Tt),St.refreshMaterialUniforms(Ti,Q,V,B,K),ao.upload(D,nc(qt),Ti,R)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ao.upload(D,nc(qt),Ti,R),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&De.setValue(D,"center",Y.center),De.setValue(D,"modelViewMatrix",Y.modelViewMatrix),De.setValue(D,"normalMatrix",Y.normalMatrix),De.setValue(D,"modelMatrix",Y.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const un=Q.uniformsGroups;for(let Ho=0,Qh=un.length;Ho<Qh;Ho++)if(it.isWebGL2){const rc=un[Ho];Ct.update(rc,bi),Ct.bind(rc,bi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return bi}function $h(C,k){C.ambientLightColor.needsUpdate=k,C.lightProbe.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function Kh(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(C,k,J){dt.get(C.texture).__webglTexture=k,dt.get(C.depthTexture).__webglTexture=J;const Q=dt.get(C);Q.__hasExternalTextures=!0,Q.__hasExternalTextures&&(Q.__autoAllocateDepthBuffer=J===void 0,Q.__autoAllocateDepthBuffer||Z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,k){const J=dt.get(C);J.__webglFramebuffer=k,J.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(C,k=0,J=0){S=C,P=k,w=J;let Q=!0,Y=null,Tt=!1,It=!1;if(C){const Ft=dt.get(C);Ft.__useDefaultFramebuffer!==void 0?(j.bindFramebuffer(D.FRAMEBUFFER,null),Q=!1):Ft.__webglFramebuffer===void 0?R.setupRenderTarget(C):Ft.__hasExternalTextures&&R.rebindTextures(C,dt.get(C.texture).__webglTexture,dt.get(C.depthTexture).__webglTexture);const Xt=C.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(It=!0);const Gt=dt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Gt[k])?Y=Gt[k][J]:Y=Gt[k],Tt=!0):it.isWebGL2&&C.samples>0&&R.useMultisampledRTT(C)===!1?Y=dt.get(C).__webglMultisampledFramebuffer:Array.isArray(Gt)?Y=Gt[J]:Y=Gt,y.copy(C.viewport),A.copy(C.scissor),U=C.scissorTest}else y.copy($).multiplyScalar(V).floor(),A.copy(X).multiplyScalar(V).floor(),U=rt;if(j.bindFramebuffer(D.FRAMEBUFFER,Y)&&it.drawBuffers&&Q&&j.drawBuffers(C,Y),j.viewport(y),j.scissor(A),j.setScissorTest(U),Tt){const Ft=dt.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ft.__webglTexture,J)}else if(It){const Ft=dt.get(C.texture),Xt=k||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ft.__webglTexture,J||0,Xt)}T=-1},this.readRenderTargetPixels=function(C,k,J,Q,Y,Tt,It){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=dt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&It!==void 0&&(Nt=Nt[It]),Nt){j.bindFramebuffer(D.FRAMEBUFFER,Nt);try{const Ft=C.texture,Xt=Ft.format,Gt=Ft.type;if(Xt!==Rn&&mt.convert(Xt)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Ht=Gt===mr&&(Z.has("EXT_color_buffer_half_float")||it.isWebGL2&&Z.has("EXT_color_buffer_float"));if(Gt!==pi&&mt.convert(Gt)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Gt===ai&&(it.isWebGL2||Z.has("OES_texture_float")||Z.has("WEBGL_color_buffer_float")))&&!Ht){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-Q&&J>=0&&J<=C.height-Y&&D.readPixels(k,J,Q,Y,mt.convert(Xt),mt.convert(Gt),Tt)}finally{const Ft=S!==null?dt.get(S).__webglFramebuffer:null;j.bindFramebuffer(D.FRAMEBUFFER,Ft)}}},this.copyFramebufferToTexture=function(C,k,J=0){const Q=Math.pow(2,-J),Y=Math.floor(k.image.width*Q),Tt=Math.floor(k.image.height*Q);R.setTexture2D(k,0),D.copyTexSubImage2D(D.TEXTURE_2D,J,0,0,C.x,C.y,Y,Tt),j.unbindTexture()},this.copyTextureToTexture=function(C,k,J,Q=0){const Y=k.image.width,Tt=k.image.height,It=mt.convert(J.format),Nt=mt.convert(J.type);R.setTexture2D(J,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,J.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,J.unpackAlignment),k.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Q,C.x,C.y,Y,Tt,It,Nt,k.image.data):k.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Q,C.x,C.y,k.mipmaps[0].width,k.mipmaps[0].height,It,k.mipmaps[0].data):D.texSubImage2D(D.TEXTURE_2D,Q,C.x,C.y,It,Nt,k.image),Q===0&&J.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),j.unbindTexture()},this.copyTextureToTexture3D=function(C,k,J,Q,Y=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Tt=C.max.x-C.min.x+1,It=C.max.y-C.min.y+1,Nt=C.max.z-C.min.z+1,Ft=mt.convert(Q.format),Xt=mt.convert(Q.type);let Gt;if(Q.isData3DTexture)R.setTexture3D(Q,0),Gt=D.TEXTURE_3D;else if(Q.isDataArrayTexture||Q.isCompressedArrayTexture)R.setTexture2DArray(Q,0),Gt=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,Q.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,Q.unpackAlignment);const Ht=D.getParameter(D.UNPACK_ROW_LENGTH),_e=D.getParameter(D.UNPACK_IMAGE_HEIGHT),en=D.getParameter(D.UNPACK_SKIP_PIXELS),we=D.getParameter(D.UNPACK_SKIP_ROWS),Bn=D.getParameter(D.UNPACK_SKIP_IMAGES),ue=J.isCompressedTexture?J.mipmaps[Y]:J.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,ue.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ue.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,C.min.x),D.pixelStorei(D.UNPACK_SKIP_ROWS,C.min.y),D.pixelStorei(D.UNPACK_SKIP_IMAGES,C.min.z),J.isDataTexture||J.isData3DTexture?D.texSubImage3D(Gt,Y,k.x,k.y,k.z,Tt,It,Nt,Ft,Xt,ue.data):J.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),D.compressedTexSubImage3D(Gt,Y,k.x,k.y,k.z,Tt,It,Nt,Ft,ue.data)):D.texSubImage3D(Gt,Y,k.x,k.y,k.z,Tt,It,Nt,Ft,Xt,ue),D.pixelStorei(D.UNPACK_ROW_LENGTH,Ht),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,_e),D.pixelStorei(D.UNPACK_SKIP_PIXELS,en),D.pixelStorei(D.UNPACK_SKIP_ROWS,we),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Bn),Y===0&&Q.generateMipmaps&&D.generateMipmap(Gt),j.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?R.setTextureCube(C,0):C.isData3DTexture?R.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?R.setTexture2DArray(C,0):R.setTexture2D(C,0),j.unbindTexture()},this.resetState=function(){P=0,w=0,S=null,j.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Oa?"display-p3":"srgb",e.unpackColorSpace=ee.workingColorSpace===wo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ye?Vi:ih}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Vi?ye:Jn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class x1 extends wh{}x1.prototype.isWebGL1Renderer=!0;class Ha{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ot(t),this.near=e,this.far=i}clone(){return new Ha(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class M1 extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}class wl extends ln{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ms=new oe,Al=new oe,to=[],Rl=new es,y1=new oe,$s=new Ee,Ks=new br;class ka extends Ee{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wl(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,y1)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new es),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ms),Rl.copy(t.boundingBox).applyMatrix4(Ms),this.boundingBox.union(Rl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new br),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ms),Ks.copy(t.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(Ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){const i=this.matrixWorld,s=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(i),t.ray.intersectsSphere(Ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ms),Al.multiplyMatrices(i,Ms),$s.matrixWorld=Al,$s.raycast(t,to);for(let o=0,a=to.length;o<a;o++){const c=to[o];c.instanceId=r,c.object=this,e.push(c)}to.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new wl(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class Ro extends tn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class On{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const h=i[s],p=i[s+1]-h,d=(o-h)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ft:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new F,s=[],r=[],o=[],a=new F,c=new oe;for(let d=0;d<=t;d++){const _=d/t;s[d]=this.getTangentAt(_,new F)}r[0]=new F,o[0]=new F;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),p<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(Re(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,_))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Re(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let _=1;_<=t;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],d*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Va extends On{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){const i=e||new ft,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,d=l-this.aY;c=p*h-d*u+this.aX,l=p*u+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class S1 extends Va{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Wa(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let p=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;p*=h,d*=h,s(o,a,p,d)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const eo=new F,_a=new Wa,va=new Wa,xa=new Wa;class Co extends On{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(eo.subVectors(s[0],s[1]).add(s[0]),l=eo);const u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(eo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=eo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let _=Math.pow(l.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(h),d);g<1e-4&&(g=1),_<1e-4&&(_=g),m<1e-4&&(m=g),_a.initNonuniformCatmullRom(l.x,u.x,p.x,h.x,_,g,m),va.initNonuniformCatmullRom(l.y,u.y,p.y,h.y,_,g,m),xa.initNonuniformCatmullRom(l.z,u.z,p.z,h.z,_,g,m)}else this.curveType==="catmullrom"&&(_a.initCatmullRom(l.x,u.x,p.x,h.x,this.tension),va.initCatmullRom(l.y,u.y,p.y,h.y,this.tension),xa.initCatmullRom(l.z,u.z,p.z,h.z,this.tension));return i.set(_a.calc(c),va.calc(c),xa.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Cl(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function E1(n,t){const e=1-n;return e*e*t}function b1(n,t){return 2*(1-n)*n*t}function T1(n,t){return n*n*t}function lr(n,t,e,i){return E1(n,t)+b1(n,e)+T1(n,i)}function w1(n,t){const e=1-n;return e*e*e*t}function A1(n,t){const e=1-n;return 3*e*e*n*t}function R1(n,t){return 3*(1-n)*n*n*t}function C1(n,t){return n*n*n*t}function hr(n,t,e,i,s){return w1(n,t)+A1(n,e)+R1(n,i)+C1(n,s)}class Ah extends On{constructor(t=new ft,e=new ft,i=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ft){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(hr(t,s.x,r.x,o.x,a.x),hr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class P1 extends On{constructor(t=new F,e=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new F){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(hr(t,s.x,r.x,o.x,a.x),hr(t,s.y,r.y,o.y,a.y),hr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Rh extends On{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class L1 extends On{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ch extends On{constructor(t=new ft,e=new ft,i=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ft){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(lr(t,s.x,r.x,o.x),lr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xa extends On{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(lr(t,s.x,r.x,o.x),lr(t,s.y,r.y,o.y),lr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ph extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Cl(a,c.x,l.x,h.x,u.x),Cl(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new ft().fromArray(s))}return this}}var _o=Object.freeze({__proto__:null,ArcCurve:S1,CatmullRomCurve3:Co,CubicBezierCurve:Ah,CubicBezierCurve3:P1,EllipseCurve:Va,LineCurve:Rh,LineCurve3:L1,QuadraticBezierCurve:Ch,QuadraticBezierCurve3:Xa,SplineCurve:Ph});class U1 extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _o[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new _o[s.type]().fromJSON(s))}return this}}class Pl extends U1{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Rh(this.currentPoint.clone(),new ft(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new Ch(this.currentPoint.clone(),new ft(t,e),new ft(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new Ah(this.currentPoint.clone(),new ft(t,e),new ft(i,s),new ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Ph(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){const l=new Va(t,e,i,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class qa extends ve{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Re(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new F,p=new ft,d=new F,_=new F,g=new F;let m=0,f=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,f=t[M+1].y-t[M].y,d.x=f*1,d.y=-m,d.z=f*0,g.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:m=t[M+1].x-t[M].x,f=t[M+1].y-t[M].y,d.x=f*1,d.y=-m,d.z=f*0,_.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),c.push(d.x,d.y,d.z),g.copy(_)}for(let M=0;M<=e;M++){const x=i+M*h*s,E=Math.sin(x),P=Math.cos(x);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*E,u.y=t[w].y,u.z=t[w].x*P,o.push(u.x,u.y,u.z),p.x=M/e,p.y=w/(t.length-1),a.push(p.x,p.y);const S=c[3*w+0]*E,T=c[3*w+1],v=c[3*w+0]*P;l.push(S,T,v)}}for(let M=0;M<e;M++)for(let x=0;x<t.length-1;x++){const E=x+M*t.length,P=E,w=E+t.length,S=E+t.length+1,T=E+1;r.push(P,w,T),r.push(S,T,w)}this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("uv",new Wt(a,2)),this.setAttribute("normal",new Wt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qa(t.points,t.segments,t.phiStart,t.phiLength)}}class Tr extends ve{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new F,h=new ft;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){const d=i+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(a,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class wr extends ve{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],p=[],d=[];let _=0;const g=[],m=i/2;let f=0;M(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(p,3)),this.setAttribute("uv",new Wt(d,2));function M(){const E=new F,P=new F;let w=0;const S=(e-t)/i;for(let T=0;T<=r;T++){const v=[],y=T/r,A=y*(e-t)+t;for(let U=0;U<=s;U++){const O=U/s,L=O*c+a,I=Math.sin(L),B=Math.cos(L);P.x=A*I,P.y=-y*i+m,P.z=A*B,u.push(P.x,P.y,P.z),E.set(I,S,B).normalize(),p.push(E.x,E.y,E.z),d.push(O,1-y),v.push(_++)}g.push(v)}for(let T=0;T<s;T++)for(let v=0;v<r;v++){const y=g[v][T],A=g[v+1][T],U=g[v+1][T+1],O=g[v][T+1];h.push(y,A,O),h.push(A,U,O),w+=6}l.addGroup(f,w,0),f+=w}function x(E){const P=_,w=new ft,S=new F;let T=0;const v=E===!0?t:e,y=E===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*y,0),p.push(0,y,0),d.push(.5,.5),_++;const A=_;for(let U=0;U<=s;U++){const L=U/s*c+a,I=Math.cos(L),B=Math.sin(L);S.x=v*B,S.y=m*y,S.z=v*I,u.push(S.x,S.y,S.z),p.push(0,y,0),w.x=I*.5+.5,w.y=B*.5*y+.5,d.push(w.x,w.y),_++}for(let U=0;U<s;U++){const O=P+U,L=A+U;E===!0?h.push(L,L+1,O):h.push(L+1,L,O),T+=3}l.addGroup(f,T,E===!0?1:2),f+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ya extends wr{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Ya(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Za extends ve{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const x=new F,E=new F,P=new F;for(let w=0;w<e.length;w+=3)d(e[w+0],x),d(e[w+1],E),d(e[w+2],P),c(x,E,P,M)}function c(M,x,E,P){const w=P+1,S=[];for(let T=0;T<=w;T++){S[T]=[];const v=M.clone().lerp(E,T/w),y=x.clone().lerp(E,T/w),A=w-T;for(let U=0;U<=A;U++)U===0&&T===w?S[T][U]=v:S[T][U]=v.clone().lerp(y,U/A)}for(let T=0;T<w;T++)for(let v=0;v<2*(w-T)-1;v++){const y=Math.floor(v/2);v%2===0?(p(S[T][y+1]),p(S[T+1][y]),p(S[T][y])):(p(S[T][y+1]),p(S[T+1][y+1]),p(S[T+1][y]))}}function l(M){const x=new F;for(let E=0;E<r.length;E+=3)x.x=r[E+0],x.y=r[E+1],x.z=r[E+2],x.normalize().multiplyScalar(M),r[E+0]=x.x,r[E+1]=x.y,r[E+2]=x.z}function h(){const M=new F;for(let x=0;x<r.length;x+=3){M.x=r[x+0],M.y=r[x+1],M.z=r[x+2];const E=m(M)/2/Math.PI+.5,P=f(M)/Math.PI+.5;o.push(E,1-P)}_(),u()}function u(){for(let M=0;M<o.length;M+=6){const x=o[M+0],E=o[M+2],P=o[M+4],w=Math.max(x,E,P),S=Math.min(x,E,P);w>.9&&S<.1&&(x<.2&&(o[M+0]+=1),E<.2&&(o[M+2]+=1),P<.2&&(o[M+4]+=1))}}function p(M){r.push(M.x,M.y,M.z)}function d(M,x){const E=M*3;x.x=t[E+0],x.y=t[E+1],x.z=t[E+2]}function _(){const M=new F,x=new F,E=new F,P=new F,w=new ft,S=new ft,T=new ft;for(let v=0,y=0;v<r.length;v+=9,y+=6){M.set(r[v+0],r[v+1],r[v+2]),x.set(r[v+3],r[v+4],r[v+5]),E.set(r[v+6],r[v+7],r[v+8]),w.set(o[y+0],o[y+1]),S.set(o[y+2],o[y+3]),T.set(o[y+4],o[y+5]),P.copy(M).add(x).add(E).divideScalar(3);const A=m(P);g(w,y+0,M,A),g(S,y+2,x,A),g(T,y+4,E,A)}}function g(M,x,E,P){P<0&&M.x===1&&(o[x]=M.x-1),E.x===0&&E.z===0&&(o[x]=P/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Za(t.vertices,t.indices,t.radius,t.details)}}class Mi extends Pl{constructor(t){super(t),this.uuid=ts(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Pl().fromJSON(s))}return this}}const D1={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=Lh(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,p,d;if(i&&(r=B1(n,t,r,e)),n.length>80*e){a=l=n[0],c=h=n[1];for(let _=e;_<s;_+=e)u=n[_],p=n[_+1],u<a&&(a=u),p<c&&(c=p),u>l&&(l=u),p>h&&(h=p);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return _r(r,o,e,a,c,d,0),o}};function Lh(n,t,e,i,s){let r,o;if(s===j1(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Ll(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Ll(r,n[r],n[r+1],o);return o&&Po(o,o.next)&&(xr(o),o=o.next),o}function Zi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Po(e,e.next)||de(e.prev,e,e.next)===0)){if(xr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function _r(n,t,e,i,s,r,o){if(!n)return;!o&&r&&V1(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?N1(n,i,s,r):I1(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),xr(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=F1(Zi(n),t,e),_r(n,t,e,i,s,r,2)):o===2&&O1(n,t,e,i,s,r):_r(Zi(n),t,e,i,s,r,1);break}}}function I1(n){const t=n.prev,e=n,i=n.next;if(de(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,p=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l;let _=i.next;for(;_!==t;){if(_.x>=h&&_.x<=p&&_.y>=u&&_.y<=d&&As(s,a,r,c,o,l,_.x,_.y)&&de(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function N1(n,t,e,i){const s=n.prev,r=n,o=n.next;if(de(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,p=o.y,d=a<c?a<l?a:l:c<l?c:l,_=h<u?h<p?h:p:u<p?u:p,g=a>c?a>l?a:l:c>l?c:l,m=h>u?h>p?h:p:u>p?u:p,f=Ca(d,_,t,e,i),M=Ca(g,m,t,e,i);let x=n.prevZ,E=n.nextZ;for(;x&&x.z>=f&&E&&E.z<=M;){if(x.x>=d&&x.x<=g&&x.y>=_&&x.y<=m&&x!==s&&x!==o&&As(a,h,c,u,l,p,x.x,x.y)&&de(x.prev,x,x.next)>=0||(x=x.prevZ,E.x>=d&&E.x<=g&&E.y>=_&&E.y<=m&&E!==s&&E!==o&&As(a,h,c,u,l,p,E.x,E.y)&&de(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;x&&x.z>=f;){if(x.x>=d&&x.x<=g&&x.y>=_&&x.y<=m&&x!==s&&x!==o&&As(a,h,c,u,l,p,x.x,x.y)&&de(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;E&&E.z<=M;){if(E.x>=d&&E.x<=g&&E.y>=_&&E.y<=m&&E!==s&&E!==o&&As(a,h,c,u,l,p,E.x,E.y)&&de(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function F1(n,t,e){let i=n;do{const s=i.prev,r=i.next.next;!Po(s,r)&&Uh(s,i,i.next,r)&&vr(s,r)&&vr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),xr(i),xr(i.next),i=n=r),i=i.next}while(i!==n);return Zi(i)}function O1(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&q1(o,a)){let c=Dh(o,a);o=Zi(o,o.next),c=Zi(c,c.next),_r(o,t,e,i,s,r,0),_r(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function B1(n,t,e,i){const s=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Lh(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(X1(l));for(s.sort(z1),r=0;r<s.length;r++)e=G1(s[r],e);return e}function z1(n,t){return n.x-t.x}function G1(n,t){const e=H1(n,t);if(!e)return t;const i=Dh(e,n);return Zi(i,i.next),Zi(e,e.next)}function H1(n,t){let e=t,i=-1/0,s;const r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const p=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>i&&(i=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&As(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),vr(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&k1(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function k1(n,t){return de(n.prev,n,t.prev)<0&&de(t.next,n,n.next)<0}function V1(n,t,e,i){let s=n;do s.z===0&&(s.z=Ca(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,W1(s)}function W1(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function Ca(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function X1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function As(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function q1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Y1(n,t)&&(vr(n,t)&&vr(t,n)&&Z1(n,t)&&(de(n.prev,n,t.prev)||de(n,t.prev,t))||Po(n,t)&&de(n.prev,n,n.next)>0&&de(t.prev,t,t.next)>0)}function de(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Po(n,t){return n.x===t.x&&n.y===t.y}function Uh(n,t,e,i){const s=io(de(n,t,e)),r=io(de(n,t,i)),o=io(de(e,i,n)),a=io(de(e,i,t));return!!(s!==r&&o!==a||s===0&&no(n,e,t)||r===0&&no(n,i,t)||o===0&&no(e,n,i)||a===0&&no(e,t,i))}function no(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function io(n){return n>0?1:n<0?-1:0}function Y1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Uh(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function vr(n,t){return de(n.prev,n,n.next)<0?de(n,t,n.next)>=0&&de(n,n.prev,t)>=0:de(n,t,n.prev)<0||de(n,n.next,t)<0}function Z1(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Dh(n,t){const e=new Pa(n.i,n.x,n.y),i=new Pa(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Ll(n,t,e,i){const s=new Pa(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function xr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Pa(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function j1(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class mi{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return mi.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];Ul(t),Dl(i,t);let o=t.length;e.forEach(Ul);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Dl(i,e[c]);const a=D1.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Ul(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Dl(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Lo extends ve{constructor(t=new Mi([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Wt(s,3)),this.setAttribute("uv",new Wt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:J1;let x,E=!1,P,w,S,T;f&&(x=f.getSpacedPoints(h),E=!0,p=!1,P=f.computeFrenetFrames(h,!1),w=new F,S=new F,T=new F),p||(m=0,d=0,_=0,g=0);const v=a.extractPoints(l);let y=v.shape;const A=v.holes;if(!mi.isClockWise(y)){y=y.reverse();for(let D=0,nt=A.length;D<nt;D++){const Z=A[D];mi.isClockWise(Z)&&(A[D]=Z.reverse())}}const O=mi.triangulateShape(y,A),L=y;for(let D=0,nt=A.length;D<nt;D++){const Z=A[D];y=y.concat(Z)}function I(D,nt,Z){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(nt,Z)}const B=y.length,V=O.length;function H(D,nt,Z){let it,j,Et;const dt=D.x-nt.x,R=D.y-nt.y,b=Z.x-D.x,z=Z.y-D.y,ot=dt*dt+R*R,at=dt*z-R*b;if(Math.abs(at)>Number.EPSILON){const et=Math.sqrt(ot),bt=Math.sqrt(b*b+z*z),St=nt.x-R/et,wt=nt.y+dt/et,Ut=Z.x-z/bt,Bt=Z.y+b/bt,lt=((Ut-St)*z-(Bt-wt)*b)/(dt*z-R*b);it=St+dt*lt-D.x,j=wt+R*lt-D.y;const jt=it*it+j*j;if(jt<=2)return new ft(it,j);Et=Math.sqrt(jt/2)}else{let et=!1;dt>Number.EPSILON?b>Number.EPSILON&&(et=!0):dt<-Number.EPSILON?b<-Number.EPSILON&&(et=!0):Math.sign(R)===Math.sign(z)&&(et=!0),et?(it=-R,j=dt,Et=Math.sqrt(ot)):(it=dt,j=R,Et=Math.sqrt(ot/2))}return new ft(it/Et,j/Et)}const W=[];for(let D=0,nt=L.length,Z=nt-1,it=D+1;D<nt;D++,Z++,it++)Z===nt&&(Z=0),it===nt&&(it=0),W[D]=H(L[D],L[Z],L[it]);const $=[];let X,rt=W.concat();for(let D=0,nt=A.length;D<nt;D++){const Z=A[D];X=[];for(let it=0,j=Z.length,Et=j-1,dt=it+1;it<j;it++,Et++,dt++)Et===j&&(Et=0),dt===j&&(dt=0),X[it]=H(Z[it],Z[Et],Z[dt]);$.push(X),rt=rt.concat(X)}for(let D=0;D<m;D++){const nt=D/m,Z=d*Math.cos(nt*Math.PI/2),it=_*Math.sin(nt*Math.PI/2)+g;for(let j=0,Et=L.length;j<Et;j++){const dt=I(L[j],W[j],it);ut(dt.x,dt.y,-Z)}for(let j=0,Et=A.length;j<Et;j++){const dt=A[j];X=$[j];for(let R=0,b=dt.length;R<b;R++){const z=I(dt[R],X[R],it);ut(z.x,z.y,-Z)}}}const G=_+g;for(let D=0;D<B;D++){const nt=p?I(y[D],rt[D],G):y[D];E?(S.copy(P.normals[0]).multiplyScalar(nt.x),w.copy(P.binormals[0]).multiplyScalar(nt.y),T.copy(x[0]).add(S).add(w),ut(T.x,T.y,T.z)):ut(nt.x,nt.y,0)}for(let D=1;D<=h;D++)for(let nt=0;nt<B;nt++){const Z=p?I(y[nt],rt[nt],G):y[nt];E?(S.copy(P.normals[D]).multiplyScalar(Z.x),w.copy(P.binormals[D]).multiplyScalar(Z.y),T.copy(x[D]).add(S).add(w),ut(T.x,T.y,T.z)):ut(Z.x,Z.y,u/h*D)}for(let D=m-1;D>=0;D--){const nt=D/m,Z=d*Math.cos(nt*Math.PI/2),it=_*Math.sin(nt*Math.PI/2)+g;for(let j=0,Et=L.length;j<Et;j++){const dt=I(L[j],W[j],it);ut(dt.x,dt.y,u+Z)}for(let j=0,Et=A.length;j<Et;j++){const dt=A[j];X=$[j];for(let R=0,b=dt.length;R<b;R++){const z=I(dt[R],X[R],it);E?ut(z.x,z.y+x[h-1].y,x[h-1].x+Z):ut(z.x,z.y,u+Z)}}}q(),st();function q(){const D=s.length/3;if(p){let nt=0,Z=B*nt;for(let it=0;it<V;it++){const j=O[it];gt(j[2]+Z,j[1]+Z,j[0]+Z)}nt=h+m*2,Z=B*nt;for(let it=0;it<V;it++){const j=O[it];gt(j[0]+Z,j[1]+Z,j[2]+Z)}}else{for(let nt=0;nt<V;nt++){const Z=O[nt];gt(Z[2],Z[1],Z[0])}for(let nt=0;nt<V;nt++){const Z=O[nt];gt(Z[0]+B*h,Z[1]+B*h,Z[2]+B*h)}}i.addGroup(D,s.length/3-D,0)}function st(){const D=s.length/3;let nt=0;K(L,nt),nt+=L.length;for(let Z=0,it=A.length;Z<it;Z++){const j=A[Z];K(j,nt),nt+=j.length}i.addGroup(D,s.length/3-D,1)}function K(D,nt){let Z=D.length;for(;--Z>=0;){const it=Z;let j=Z-1;j<0&&(j=D.length-1);for(let Et=0,dt=h+m*2;Et<dt;Et++){const R=B*Et,b=B*(Et+1),z=nt+it+R,ot=nt+j+R,at=nt+j+b,et=nt+it+b;_t(z,ot,at,et)}}}function ut(D,nt,Z){c.push(D),c.push(nt),c.push(Z)}function gt(D,nt,Z){yt(D),yt(nt),yt(Z);const it=s.length/3,j=M.generateTopUV(i,s,it-3,it-2,it-1);Pt(j[0]),Pt(j[1]),Pt(j[2])}function _t(D,nt,Z,it){yt(D),yt(nt),yt(it),yt(nt),yt(Z),yt(it);const j=s.length/3,Et=M.generateSideWallUV(i,s,j-6,j-3,j-2,j-1);Pt(Et[0]),Pt(Et[1]),Pt(Et[3]),Pt(Et[1]),Pt(Et[2]),Pt(Et[3])}function yt(D){s.push(c[D*3+0]),s.push(c[D*3+1]),s.push(c[D*3+2])}function Pt(D){r.push(D.x),r.push(D.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return $1(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new _o[s.type]().fromJSON(s)),new Lo(i,t.options)}}const J1={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new ft(r,o),new ft(a,c),new ft(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],p=t[s*3],d=t[s*3+1],_=t[s*3+2],g=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ft(o,1-c),new ft(l,1-u),new ft(p,1-_),new ft(g,1-f)]:[new ft(a,1-c),new ft(h,1-u),new ft(d,1-_),new ft(m,1-f)]}};function $1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Uo extends Za{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Uo(t.radius,t.detail)}}class Mr extends ve{constructor(t=new Mi([new ft(0,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Wt(s,3)),this.setAttribute("normal",new Wt(r,3)),this.setAttribute("uv",new Wt(o,2));function l(h){const u=s.length/3,p=h.extractPoints(e);let d=p.shape;const _=p.holes;mi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,f=_.length;m<f;m++){const M=_[m];mi.isClockWise(M)===!0&&(_[m]=M.reverse())}const g=mi.triangulateShape(d,_);for(let m=0,f=_.length;m<f;m++){const M=_[m];d=d.concat(M)}for(let m=0,f=d.length;m<f;m++){const M=d[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,f=g.length;m<f;m++){const M=g[m],x=M[0]+u,E=M[1]+u,P=M[2]+u;i.push(x,E,P),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return K1(e,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];i.push(o)}return new Mr(i,t.curveSegments)}}function K1(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class yi extends ve{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new F,p=new F,d=[],_=[],g=[],m=[];for(let f=0;f<=i;f++){const M=[],x=f/i;let E=0;f===0&&o===0?E=.5/e:f===i&&c===Math.PI&&(E=-.5/e);for(let P=0;P<=e;P++){const w=P/e;u.x=-t*Math.cos(s+w*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+w*r)*Math.sin(o+x*a),_.push(u.x,u.y,u.z),p.copy(u).normalize(),g.push(p.x,p.y,p.z),m.push(w+E,1-x),M.push(l++)}h.push(M)}for(let f=0;f<i;f++)for(let M=0;M<e;M++){const x=h[f][M+1],E=h[f][M],P=h[f+1][M],w=h[f+1][M+1];(f!==0||o>0)&&d.push(x,E,w),(f!==i-1||c<Math.PI)&&d.push(E,P,w)}this.setIndex(d),this.setAttribute("position",new Wt(_,3)),this.setAttribute("normal",new Wt(g,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Wi extends ve{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new F,u=new F,p=new F;for(let d=0;d<=i;d++)for(let _=0;_<=s;_++){const g=_/s*r,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),p.subVectors(u,h).normalize(),c.push(p.x,p.y,p.z),l.push(_/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let _=1;_<=s;_++){const g=(s+1)*d+_-1,m=(s+1)*(d-1)+_-1,f=(s+1)*(d-1)+_,M=(s+1)*d+_;o.push(g,m,M),o.push(m,f,M)}this.setIndex(o),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ar extends ve{constructor(t=new Xa(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new F,c=new F,l=new ft;let h=new F;const u=[],p=[],d=[],_=[];g(),this.setIndex(_),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(p,3)),this.setAttribute("uv",new Wt(d,2));function g(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),M(),f()}function m(x){h=t.getPointAt(x/e,h);const E=o.normals[x],P=o.binormals[x];for(let w=0;w<=s;w++){const S=w/s*Math.PI*2,T=Math.sin(S),v=-Math.cos(S);c.x=v*E.x+T*P.x,c.y=v*E.y+T*P.y,c.z=v*E.z+T*P.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function f(){for(let x=1;x<=e;x++)for(let E=1;E<=s;E++){const P=(s+1)*(x-1)+(E-1),w=(s+1)*x+(E-1),S=(s+1)*x+E,T=(s+1)*(x-1)+E;_.push(P,w,T),_.push(w,S,T)}}function M(){for(let x=0;x<=e;x++)for(let E=0;E<=s;E++)l.x=x/e,l.y=E/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ar(new _o[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Si extends ns{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ih extends ns{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ot(16777215),this.specular=new Ot(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Nh extends ns{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Fh extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class Q1 extends Fh{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ma=new oe,Il=new F,Nl=new F;class tg{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new za,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Il.setFromMatrixPosition(t.matrixWorld),e.position.copy(Il),Nl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nl),e.updateMatrixWorld(),Ma.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ma),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ma)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class eg extends tg{constructor(){super(new xh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Fl extends Fh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new eg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Na}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Na);const Qs=new F;function dn(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Qs.copy(t),Qs[i]=0,Qs.normalize();const l=.5*o/(o+a),h=1-Qs.angleTo(n)/c;return Math.sign(Qs[e])===1?h*l:a/(o+a)+l+l*(1-h)}class ng extends Ei{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new F,c=new F,l=new F(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,d=h.length/6,_=new F,g=.5/s;for(let m=0,f=0;m<h.length;m+=3,f+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*r,h[m+1]=l.y*Math.sign(a.y)+c.y*r,h[m+2]=l.z*Math.sign(a.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/d)){case 0:_.set(1,0,0),p[f+0]=dn(_,c,"z","y",r,i),p[f+1]=1-dn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),p[f+0]=1-dn(_,c,"z","y",r,i),p[f+1]=1-dn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),p[f+0]=1-dn(_,c,"x","z",r,t),p[f+1]=dn(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),p[f+0]=1-dn(_,c,"x","z",r,t),p[f+1]=1-dn(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),p[f+0]=1-dn(_,c,"x","y",r,t),p[f+1]=1-dn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),p[f+0]=dn(_,c,"x","y",r,t),p[f+1]=1-dn(_,c,"y","x",r,e);break}}}const La=(...n)=>new F(...n),{sin:ci,cos:gn,max:yr,min:ig,PI:Ua,pow:ur,exp:sg}=Math,zi=2*Ua,rg=n=>yr(0,ig(1,n)),og=(n,t,e)=>n+(t-n)*e,vo=n=>sg(-n*n),xo=n=>new Ot(n);let Pi;function ag(){if(Pi)return Pi;const n=document.createElement("canvas");n.width=n.height=512;const t=n.getContext("2d");let e=7849;const i=()=>(e=e*16807%2147483647)/2147483647;t.fillStyle="#e1e3ea",t.fillRect(0,0,512,512),t.lineCap="round";for(let s=0;s<950;s++){const r=i()*512,o=-80+i()*430,a=7+i()*6,c=80+i()*400,l=i()<.62;t.strokeStyle=l?"#18111e":"#fffaff",t.lineWidth=.8+i()*(s<40?8:2.3),t.globalAlpha=l?.06+i()*.22:.14+i()*.69,t.beginPath(),t.moveTo(r,o),t.bezierCurveTo(r+a,o+c*.28,r-a*.75,o+c*.6,r+3,o+c),t.stroke()}return Pi=new Ro(n),Pi.wrapS=lo,Pi.colorSpace=ye,Pi.anisotropy=2,Pi}function Li(n,t,e,i,s,r=!1){const o=new Co(t.map(_=>La(..._))),a=e<=6,c=a?4:r?8:10,l=a?10:r?12:15,h=[];let u;for(let _=0;_<=l;_++){const g=_/l,m=o.getPoint(g),f=o.getTangent(g);let M=m.clone().sub(La(0,6,-24)).normalize();const x=f.clone().cross(M).normalize();u&&x.dot(u)<0&&x.negate(),M=x.clone().cross(f).normalize(),u=x.clone();const E=ur(yr(1e-5,ci(Ua*ur(g,.72))),a?.5:.74);h.push([m,x.multiplyScalar(E*e),M.multiplyScalar(E*i)])}const p=xo(723731),d=xo(r?2831430:4608370);n(c,l,(_,g)=>{const[m,f,M]=h[Math.round(g*l)];return m.clone().addScaledVector(f,ci(_*zi)).addScaledVector(M,gn(_*zi))},(_,g)=>{const m=yr(0,gn(_*zi)),f=.39+.067*gn(s*3.8)+.06*ci(_*zi),M=.24*vo((g-f)/.19)+.22*vo((g-f-.056)/.081);return p.clone().lerp(d,.01+.025*(s%3)+m*(.14+M)).multiplyScalar(.58+.47*m+.18*ci(Ua*g))},s)}const cg=[[[[-119,133,127],[-89,212,94],[-24,254,52],[96,248,12],[164,186,-12]],52,27],[[[-125,160,74],[-89,228,48],[14,265,3],[127,226,-49],[179,166,-89]],67,23],[[[-109,164,113],[-62,239,119],[50,242,92],[160,185,52],[213,88,-15]],65,28],[[[-113,142,128],[-58,200,168],[57,205,157],[169,164,82],[211,55,27]],55,23],[[[-132,100,131],[-75,166,183],[38,177,183],[139,159,124],[208,72,74]],43,18],[[[-126,91,141],[-82,144,173],[7,151,191],[113,153,149],[172,101,126]],22,12],[[[-134,102,135],[-115,160,169],[-46,186,181],[39,186,179],[126,156,152]],13,10],[[[-127,141,97],[-177,163,71],[-213,113,39],[-219,49,6]],44,22],[[[-130,121,127],[-156,144,130],[-193,107,103],[-207,29,67]],32,17],[[[-119,120,131],[-153,120,134],[-173,75,125],[-188,44,114]],22,12],[[[-110,159,112],[-128,172,122],[-164,127,118],[-205,51,74]],32,15],[[[-109,168,129],[-93,214,125],[-17,254,81],[80,254,59],[139,228,28]],24,13],[[[-102,154,144],[-84,215,148],[31,229,127],[158,190,53],[221,115,-4]],22,12],[[[-112,118,144],[-70,169,186],[13,168,193],[86,171,171]],15,9]],lg=[[[[92,156,123],[51,178,161],[-16,182,169],[-93,168,163],[-165,109,128]],24,11],[[[69,158,137],[97,165,155],[143,145,129],[197,73,70]],23,11],[[[85,184,63],[32,216,116],[-80,167,162],[-165,109,121],[-206,51,39]],41,16],[[[85,181,72],[23,197,131],[-81,169,146],[-166,105,116],[-215,40,33]],50,20],[[[85,171,106],[32,168,165],[-80,146,172],[-162,86,138],[-193,29,85]],36,16],[[[95,165,113],[26,149,182],[-48,139,185],[-134,96,149],[-172,39,132]],27,12],[[[88,171,124],[21,139,181],[-70,119,189],[-152,58,146]],17,10],[[[64,170,135],[14,132,186],[-76,108,184],[-119,72,168]],10,6],[[[45,181,126],[37,150,177],[2,119,192],[-66,87,184]],11,7],[[[90,185,90],[133,165,118],[186,112,94],[211,48,36]],39,17],[[[79,174,127],[112,147,153],[167,91,130],[190,17,102]],30,13],[[[75,163,139],[100,132,164],[133,111,151],[166,60,126]],19,9],[[[68,157,151],[86,124,182],[128,84,161]],11,6],[[[88,174,113],[66,185,138],[-12,182,164],[-111,151,151],[-171,96,122]],20,11]],hg=[[[-129,109,132],[-94,138,174],[-43,136,199],[18,149,194],[91,150,178]],[[-132,111,121],[-103,152,158],[-82,157,180],[-44,154,192]],[[-95,196,80],[-50,244,78],[21,284,56],[105,259,28]],[[-116,126,142],[-97,191,158],[-36,220,165],[38,218,162],[106,195,148]],[[-110,158,137],[-71,220,153],[24,234,142],[136,215,101],[188,175,48]],[[-99,155,134],[-74,214,129],[-6,260,108],[79,252,74]],[[-99,191,95],[-47,250,68],[47,277,42],[148,221,8]],[[-143,85,120],[-163,151,124],[-208,117,96],[-225,42,40]],[[-142,115,108],[-178,173,69],[-226,114,25],[-227,36,-8]],[[-118,107,148],[-91,157,185],[-19,147,203],[72,161,183]],[[-123,109,151],[-109,138,166],[-89,138,176],[-57,133,188]],[[25,164,179],[102,140,169],[162,118,137],[194,55,82]],[[68,189,160],[142,174,132],[188,116,85],[213,66,42]],[[92,167,105],[181,161,72],[208,117,19],[221,37,-11]]],ug=[[[80,161,128],[20,150,178],[-83,127,187],[-159,70,145],[-172,37,114]],[[58,155,150],[20,127,190],[-65,112,186],[-133,55,161]],[[73,168,137],[2,133,187],[-51,127,196],[-106,97,180]],[[60,153,163],[35,125,180],[24,97,197],[5,82,200]],[[56,154,153],[14,131,184],[-35,104,192],[-88,84,179]],[[80,169,147],[109,125,169],[155,95,147],[182,37,131]],[[82,173,129],[128,153,149],[181,113,115],[215,8,57]],[[80,159,136],[70,141,166],[89,108,179],[136,68,161]],[[43,159,134],[-101,172,152],[-173,126,132],[-201,64,90]],[[-36,159,141],[-162,123,139],[-201,65,117],[-217,-1,49]],[[62,167,103],[171,147,119],[215,83,61],[230,4,25]]];function fg(n,t,e){const i=new e,s=[];function r(c,l,h,u,p=0){i.grid(c,l,h,u);const d=c>24?6:c===4?.12:1;for(let _=0;_<=l;_++)for(let g=0;g<=c;g++)s.push(d*g/c+p*.38,_/l)}const o=c=>{const l=yr(0,gn(c)),h=ur(yr(0,-gn(c)),.48);return(n?-58:-37)+(n?214:191)*ur(l,1.25)-h*(n?142:152)};r(56,16,(c,l)=>{const h=c*zi,u=o(h),p=og(Math.acos((u-18)/248),0,l),d=vo((gn(p)-.57)/.285),_=ci(p)*(216+6*d),g=ci(p)*(222+17*d);return La(ci(h)*_,18+248*gn(p),-12+gn(h)*g)},(c,l)=>xo(723732).lerp(xo(2500665),(.55+.35*gn(c*zi*17))*vo((l-.55)/.25)));for(let c=0;c<15;c++){const l=1.25+c*(zi-2.5)/14,h=(g,m,f=0)=>[ci(l+f)*g,m,-13+gn(l+f)*g],u=gn(c*3.5)*11,p=ur(rg(-gn(l)*1.17),.53),d=n?-.19:.27,_=[h(47,251,d*2),h(178,165,d),h(218,45,d*.19),h(196,-42-65*p+u,-d*.18),h(134-18*p,-71-131*p+u,-d*.43)];Li(r,_,41+c%3*3,11+c%3,c,!0)}for(const c of[-1,1]){const l=n?-70:-17;Li(r,[[c*116,164,121],[c*172,115,115],[c*195,37,89],[c*197,l,63]],35,15,4),Li(r,[[c*146,124,118],[c*185,73,99],[c*189,24,96],[c*193,l+3,87]],17,8,2),Li(r,[[c*160,117,125],[c*194,74,104],[c*193,35,108],[c*197,l+15,98]],3,2,1),n&&Li(r,[[c*162,109,126],[c*189,53,106],[c*188,-38,95],[c*166,-90,82]],10,6,0)}for(const[c,[l,h,u]]of(n?lg:cg).entries())Li(r,l,h,u,c);for(const[c,l]of(n?ug:hg).entries())Li(r,l,1.8+c%3,1.6+c%2,c);const a=i.build(t,"Swept fringe",new Si({vertexColors:!0,roughness:.72,metalness:.025,side:We,map:ag()}));return a.geometry.setAttribute("uv",new Wt(s,2)),a}function dg(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new ve;let l=0;for(let h=0;h<n.length;++h){const u=n[h];let p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let p=0;p<n.length;++p){const d=n[p].index;for(let _=0;_<d.count;++_)u.push(d.getX(_)+h);h+=n[p].attributes.position.count}c.setIndex(u)}for(const h in r){const u=Ol(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<u;++p){const d=[];for(let g=0;g<o[h].length;++g)d.push(o[h][g][p]);const _=Ol(d);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(_)}}return c}function Ol(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){const h=n[l];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}const o=new t(r);let a=0;for(let l=0;l<n.length;++l)o.set(n[l].array,a),a+=n[l].array.length;const c=new ln(o,e,i);return s!==void 0&&(c.gpuType=s),c}const Rr=(n=0,t=0,e=0)=>new F(n,t,e),{sin:me,cos:jn,max:cn,min:Oh,abs:Hs,sqrt:pg,PI:ji,exp:Bh,pow:Is}=Math,Cn=ji*2,er=(n,t,e)=>n+(t-n)*e,se=n=>Oh(1,cn(0,n)),fe=n=>Bh(-n*n),Ue=n=>new Ot(n),mg=()=>new Si({vertexColors:!0,roughness:.78,side:We});class Ji{constructor(){this.parts=[]}add(t,e){const{position:i}=t.attributes,s=new Float32Array(3*i.count),r=typeof e!="function"&&Ue(e);for(let o=0;o<i.count;o++)(r||e(i.getX(o),i.getY(o),i.getZ(o),o)).toArray(s,o*3);return t.deleteAttribute("uv"),t.setAttribute("color",new ln(s,3)),this.parts.push(t),t}grid(t,e,i,s){const r=[],o=[],a=[];for(let l=0;l<=e;l++)for(let h=0;h<=t;h++){const u=h/t,p=l/e,d=l*(t+1)+h,_=d+t+1;r.push(i(u,p)),a.push(typeof s=="function"?s(u,p):Ue(s)),h<t&&l<e&&o.push(d,d+1,_,_,d+1,_+1)}const c=new ve().setFromPoints(r);return c.setIndex(o),c.computeVertexNormals(),this.add(c,(l,h,u,p)=>a[p])}ball(t,e,i,s,r,o,a,c=0,l=10){this.add(new yi(1,l,Math.max(5,Math.round(.7*l))).scale(s,r,o).rotateZ(c).translate(t,e,i),a)}path(t,e,i,s=12,r=6,o=!1){const a=new Co(t.map(c=>Rr(...c)),o);return this.add(new Ar(a,s,e,r,o),i)}build(t,e,i=mg()){const s=dg(this.parts),r=new Ee(s,i);return r.name=e,r.castShadow=!0,t.add(r),this.parts.length=0,r}}const Ui=[[-223,1,60,60],[-215,50,112,-3],[-195,93,147,-53],[-165,134,169,-101],[-129,166,180,-141],[-86,192,187,-174],[-47,202,193,-189],[0,204,195,-202],[48,205,196,-207],[105,197,188,-197],[166,170,155,-174],[215,107,98,-128],[238,59,50,-78],[245,1,-10,-10]];function Sr(n,t){let e=0;for(;e<Ui.length-2&&n>Ui[e+1][0];)e++;const i=Ui[cn(0,e-1)],s=Ui[e],r=Ui[e+1],o=Ui[Oh(e+2,Ui.length-1)],a=r[0]-s[0],c=(n-s[0])/a,l=1-c,h=(r[t]-i[t])*a/(r[0]-i[0]),u=(o[t]-s[t])*a/(o[0]-s[0]);return s[t]*l*l*(1+2*c)+r[t]*c*c*(1+2*l)+l*c*(l*h-c*u)}function zh(n,t){const e=fe((n+191)/49),i=fe((n+99)/65);return Sr(n,1)*(t?1+.025*i+.052*e:1+.048*i+.106*e)}function Da(n,t,e){const i=Hs(n),s=zh(t,e),r=pg(cn(0,1-(n/s)**2)),o=Sr(t,2),a=Sr(t,3),c=(o+a)/2+(o-a)/2*Is(r,.8),l=(e?26:28)*fe(i/(e?33:28))*fe((t+(e?51:54))/19),h=(e?13:16)*fe(i/21)*fe((t+24)/53)+l+10*fe((i-(e?31:24))/15)*fe((t+60)/13),u=(e?8:14)*fe((t+111)/30)*fe(i/66),d=fe((i-83)/48)*(9*fe(t/29)-5*fe((t-32)/19)+5*fe((t-56)/18)),_=(e?16:12)*fe((i-115)/59)*fe((t+74)/51);return c+r*(h+u+d+_)}function gg(n,t){const e=document.createElement("canvas");e.width=e.height=640;const i=e.getContext("2d"),s=new Ro(e);s.colorSpace=ye;const r=[],o=[],a=[],c=61,l=72;for(let T=0;T<=c;T++){const v=er(-223,245,T/c),y=zh(v,t),A=Sr(v,3),U=Sr(v,2);for(let O=0;O<=l;O++){let L=O/l*Cn-ji;L-=.48*me(L);const I=me(L)*y,B=jn(L)>=0?Da(I,v,t):(U+A)/2+jn(L)*(U-A)/2;r.push(Rr(I,v,B)),o.push(jn(L)>-.02?.5+I/512:L>0?.995:.005,.5+v/512);const V=T*(l+1)+O,H=V+l+1;O<l&&T<c&&a.push(V,V+1,H,H,V+1,H+1)}}const h=new ve().setFromPoints(r);h.setIndex(a),h.setAttribute("uv",new Wt(o,2)),h.computeVertexNormals(),h.morphTargetsRelative=!0;const u=[],p=[],d=[];for(const T of r){const v=fe(T.x/83)*se((T.z+50)/180),y=v*se((-T.y-80)/85);u.push(0,-11*y,-4*y);const A=v*fe((T.y+103)/22)*fe(T.x/29);p.push(-.12*T.x*A,0,22*A);const U=fe((Math.abs(T.x)-116)/55)*fe((T.y+71)/41)*se(T.z/120);d.push(Math.sign(T.x)*4.2*U,8*U,7*U)}h.morphAttributes.position=[u,p,d].map(T=>new Wt(T,3));const _=new Ee(h,new Si({map:s,roughness:.93}));_.name="Portrait",_.castShadow=!0,n.add(_);const g=i,m=(T,v,y,A,U)=>{g.fillStyle=U,g.beginPath(),g.ellipse(T,v,y,A,0,0,Cn),g.fill()};function f(T,v,y,A,U){g.save(),g.translate(T,v),g.scale(y,A);const O=g.createRadialGradient(0,0,0,0,0,1);O.addColorStop(0,U),O.addColorStop(1,U.slice(0,7)+"00"),m(0,0,1,1,O),g.restore()}function M(T,v){g.fillStyle=v,g.fill(new Path2D(T))}function x(T,v,y){g.strokeStyle=v,g.lineWidth=y,g.lineCap="round",g.stroke(new Path2D(T))}function E(T,v,y){const A=g.createLinearGradient(0,T,0,v);return y.forEach((U,O)=>A.addColorStop(O/(y.length-1),U)),A}function P(T,v){g.save(),g.translate((t?86:81)*T,t?0:1),g.scale(t?.96:.89,1),g.scale(T,1);const{blink:y,shock:A,smug:U,shy:O,laugh:L,happy:I,sad:B,cold:V,look:H,wink:W}=v,$=se(1-y-L*.94-(T===1?W:0)),X=(t?29:22)+(t?12:19)*A-7*U-8*V-5*O+4*B-12*v.evil,rt=3+$*X,G=(t?5:2)+9*V+5*U-16*B+(T<0?6:1)*v.evil,q=-1-2*A+4*O-2*v.evil,st=q-rt,K=q+rt*.67-3*I-v.evil*10,ut="M -51 7 C -32 "+st+" 15 "+(st-4)+" 51 "+(-G+7*v.evil),gt=ut+" Q 17 "+K+" -14 "+K*.88+" Q -37 "+K*.81+" -51 7 Z";if(f(8,-10,68,42,"#b348584a"),$>.14){g.save(),g.clip(new Path2D(gt)),g.fillStyle=E(-22,15,["#b5a4b8","#fff1eb","#fffefa"]),g.fillRect(-58,-46,118,95);const _t=(t?23:20)-7*A-3*v.evil;g.translate(T*H-3,-2-4*A+4*O-4*v.evil),g.scale(1,1.18),m(0,0,_t,_t,"#261525"),m(0,0,_t-3,_t-3,E(-16,24,t?["#201733","#522638","#b74422","#ffa420"]:["#170f29","#3b2235","#7d3627","#ffb34a"])),m(0,-2,_t*.55,_t*.68,"#1b1325"),m(-T*7,-7,5.3,4.4,"#fffaf1"),m(T*10,6,2.8,2.8,"#fff7df"),g.restore(),x("M 12 "+(K*.74-G*.12)+" Q 31 "+(K*.62-G*.31)+" 51 "+-G,"#84413f",2.5);const yt=t?11:4;M(ut+" L "+(51+yt)+" "+(-G-10)+" Q 57 "+(-G-8)+" 53 "+(-G-7)+" C 19 "+(st-18)+" -30 "+(st-8)+" -51 7 Z","#281624"),t&&(M("M 34 "+(-G-11)+" l 17 -11 l -5 15 Z","#281624"),M("M 45 "+(-G-6)+" l 17 -10 l -9 15 Z","#281624")),x("M -38 "+(st*.62-7)+" Q -12 "+(st-12)+" 16 "+(st-11),"#9b4b465e",2.5)}else{const _t=8-28*cn(L,W);M("M -47 6 Q 9 "+(_t-17)+" 59 -4 Q 9 "+(_t+3)+" -47 6","#2a1421")}t&&(g.globalAlpha=.68*v.evil,x("M-39 12 Q 5 26 44 9","#aa5048",2.4),x("M 51 9 q 10 -2 16 -9","#9c4c43",2.3),g.globalAlpha=1),g.translate(0,(t?-64:-56)-18*A-(T===1?24:-7)*U+7*V+5*O-6*I+(T===1?-12:7)*v.evil-(T===1?1:-.62)*v.flick*12),g.rotate((t?-.01:.04)-V*.3+B*.37+O*.14-(T===1?.03:.24)*U-.22*v.evil),g.scale(1.03,t?1.15:.72+.18*U),M(t?"M-48 5 C -48 -2 -40 -5 -26 -6 Q 26 -18 53 9 Q 22 -6 -19 4 Q -45 11 -48 5":"M-51 6 Q -51 -4 -37 -7 C 5 -17 30 -21 56 8 Q 20 -5 -5 4 L-40 14 Q-50 15 -51 6",t?"#4a2631":"#291925"),g.restore()}function w(T){const{shock:v,smug:y,shy:A,laugh:U,happy:O,sad:L,cold:I,talk:B,pout:V}=T;if(g.save(),g.translate(t?0:y*7,111+v*6),t&&T.evil>.04){const K=T.evil,ut=67+28*K,gt=19+24*K+B*14;g.scale(ut/90,1);const _t=-10-19*K,yt=-13-4*K,Pt="M-90 "+_t+" C-58 0 -14 -11 0 -9 C23 -10 45 -1 90 "+yt,D=Pt+" C62 "+gt*.92+" 27 "+gt*1.1+" 0 "+gt+" C-40 "+gt+" -72 "+gt*.66+" -90 "+_t+" Z";f(0,5,124,57,"#bd4e49a3"),x("M-100 -9 Q-100 -26 -80 -30 M84 -26 Q98 -22 99 -12","#af584a",3),M(D,"#50172b"),g.save(),g.clip(new Path2D(D)),m(2,gt*1.08,60,gt*.48,"#ec7272");const nt=E(-14,19,["#cc8556","#ffe6ac","#fff7d9"]),Z=[-73,-63,-50,-36,-20,0,20,36,50,63,73];for(let it=0;it<10;it++){const j=Z[it],Et=Z[it+1],dt=(j+Et)/2,R=Math.abs(dt)/73,b=16+4*K-R*R*13+B*2+dt*.034+(it===2||it===7?1.8:0),z=-17-7*R,ot=2.6+3.2*R,at="M"+j+" "+z+" L"+Et+" "+z+" L"+(Et-.25)+" "+(b-ot)+" Q"+(Et-1.3)+" "+(b+.8)+" "+dt+" "+b+" Q"+(j+.5)+" "+b+" "+(j+.4)+" "+(b-ot)+" Z";M(at,nt),x(at,"#b2744875",1.05)}g.restore(),x(Pt,"#6f2630",5),x("M-37 "+(gt+3)+" Q 0 "+(gt+14)+" 36 "+(gt+4),"#d45e62",5),x("M-11 "+(gt+8)+" l 21 0","#ffac95",2.6),g.restore();return}if(!t&&y>.06&&V<.48){const K=y;g.rotate(-.045*K);const ut="M-58 0 C-22 5 -5 7 18 1 Q49 -5 66 "+-24*K;f(0,3,67,27,"#b55856a0");const gt=ut+" Q 47 "+(11+K*13)+" 12 "+(12+K*11)+" Q-22 22 -58 0 Z";M(gt,"#722737"),g.save(),g.clip(new Path2D(gt)),M("M-37 -18 L64 -30 Q48 16 3 14 Q-24 12 -37 -18","#fff3d6"),g.restore(),x(ut,"#753238",5.2),x("M57 "+-23*K+" q 11 -4 14 8","#96473e",3),x("M-10 26 q18 5 31 0","#c6635c",4.5),g.restore();return}if(!t&&V<.48&&Math.max(v,U,O,L,A,I,B)<.1){f(-2,2,65,21,"#bf515887"),M("M-53 1 Q-26 -9 -11 -10 Q-4 -10 1 -7 Q17 -13 50 -2 Q30 13 2 14 Q-26 15 -53 1",E(-12,14,["#ae5957","#c86860","#eb9887"])),x("M-53 1 Q-21 -2 -8 2 Q14 3 50 -2","#8b4743",3.6),g.restore();return}g.rotate((t?.02:-.06)-y*.13);const H=t?0:se(.13+.71*y+v*.8-O*.8);if(V>=.48){const K=5+B*11;M("M-21 -1 C -9 -22 -4 -22 0 -16 C 12 -23 15 -7 23 2 Q 2 29 -21 -1",E(-20,17,["#b34348","#e87469","#f98679"])),m(0,0,12,K,"#612136"),x("M -5 10 Q -1 13 5 11","#ffb599",3),g.restore();return}const W=(t?65:52)+O*9+9*U-18*A-14*I-31*v,$=cn(20,W*(1-H*.56)),X=(t?12:9)+O*5+10*y-22*L-11*I-12*v,rt=cn(1,(t?22:3)+B*(t?20:26)+26*O+15*U+29*v-22*A-23*I-17*L);g.scale($/60,1);const G=-X,q="M -60 "+G+" Q -33 "+(-rt*.2+X*.33)+" 0 "+-rt*.24+" Q 25 "+(-rt*.26+X*.23)+" 60 "+(G-y*10),st=q+" C 39 "+(rt*1.17+X*.23)+" -36 "+(rt*1.17+X*.23)+" -60 "+G+" Z";if(f(0,0,82,23+rt*.39,"#f4646577"),g.save(),g.clip(new Path2D(st)),g.fillStyle="#571429",g.fillRect(-61,-60,122,162),rt>9&&v<.5){const K=rt*.12+4;M("M -58 "+(G-12)+" L 58 "+(G-12)+" L 43 "+(K-5)+" Q 4 "+(K+8)+" -43 "+(K-4)+" Z",E(-14,12,["#d6bec0","#fffcdf","#ffffff"]))}rt>18&&m(0,rt*.91,36,rt*.36,"#ed5a6c"),g.restore(),x(q,"#692138",t?4:5),x("M -13 "+(rt*.85+8)+" Q 0 "+(rt*.85+12)+" 14 "+(rt*.85+7),"#dd7363",3),H>.53&&(g.globalAlpha=.18*H,M("M-47 0 Q -17 -27 0 -14 Q 23 -22 39 0 Q 24 -7 0 -5 Q -20 -7 -47 0","#ce5160")),g.restore()}let S="";return T=>{_.morphTargetInfluences[0]=se(.7*T.talk+.53*T.happy+.4*T.shock),_.morphTargetInfluences[1]=T.pout,_.morphTargetInfluences[2]=se(T.evil+.56*T.happy+.3*T.smug);const v=Object.values(T).map(y=>Math.round(y*12)).join(":");if(v!==S){S=v,g.setTransform(1.25,0,0,1.25,320,320),g.fillStyle=E(-256,256,t?["#d77856","#ffb891","#ffba94","#ffb08a","#eb855f"]:["#d38962","#ffc49d","#ffc099","#ffbb93","#e9936c"]),g.fillRect(-256,-256,512,512);for(const y of[-1,1]){f(122*y,53,77,45,t?"#fc546878":"#f55a695c"),g.globalAlpha=se(.04+.7*T.shy+.4*T.happy),f(102*y,50,107,61,"#fa1b57cc"),g.globalAlpha=t?.65:.42;for(let A=0;A<3;A++)x("M "+y*(107+A*14)+" 54 l 6 -10","#f83f5d",3.5);g.globalAlpha=1,m(y*142,40,6,3,"#ffe2bb"),P(y,T),m(y*(t?25:20),64,6.8,2.7,"#a85445")}f(0,50,39,22,"#eb7f6778"),m(-5,47,8,3,"#ffdeb7"),t?m(128,76,2.4,2.4,"#8d4f48"):(M("M -148 58 L -113 103 L -133 86 Z","#b5504e"),x("M -144 84 L -129 77 M -136 93 L -119 86","#b35249",2.8)),w(T),s.needsUpdate=!0}}}const Rs=16760133,_g=14843947,qn=16772504,vg=9715746;function xg(n,t){const e=new Ji,i=[];for(const r of[-1,1]){if(!n){e.ball(r*203,-36,-8,38,57,28,16360318,-r*.19,16),e.ball(r*214,-32,12,19,36,10,14181719,-r*.12),e.ball(r*210,-46,20,11,20,8,16756363,-r*.69),e.path([[199*r,-8,20],[225*r,-4,16],[227*r,-26,22],[216*r,-48,23]],4,16758418);continue}const o=(c,l)=>{const h=Cn*c,u=171+281*l,p=78*Is(cn(1e-4,1-l),.8)*(.84+.44*me(l*ji)),d=-42+103*l+14*me(2*ji*(l-.46)),_=4-44*l+29*jn(h)*Is(1-l,.55),g=34*Is(cn(0,1-l),.8)*fe((Hs(me(h))-.74)/.21)*cn(0,jn(h));return Rr(r*u,d+p*me(h),_+g)};e.grid(20,14,o,(c,l)=>{const h=Hs(me(c*Cn)),u=se((h-.24)*1.73),p=Ue(7843129).lerp(Ue(14870123),se(.1+.49*l+.22*me(Cn*c)));return Ue(8418603).lerp(Ue(16763466),l).lerp(p,jn(Cn*c)>0?u:1)});const a=[];for(let c=0;c<=10;c++)a.push(o(.157,.04+c*.085).toArray());e.path(a,4,16768373,16);for(let c=0;c<2;c++){const l=new Ji,h=o(.88,c===0?.283:.45),u=c===0?26:19;l.ball(0,0,0,8,8,7,qn),l.ball(0,0,5,5,5,5,c?16763208:10749234),l.add(new Wi(u,c===0?5.5:4.5,7,18).scale(.83,1,.91).rotateY(.29*r).translate(0,-u,-2),(d,_,g)=>Ue(Rs).lerp(Ue(qn),se(.45+.035*d+.03*g)));const p=l.build(t,"Pierced gold");p.position.copy(h),p.position.y+=6,p.userData.anchorY=p.position.y,i.push(p)}}return{outer:e.build(t,"Ears"),rings:i}}function Mg(n){const t=new Ji,e=new Ji;for(const o of[-1,1]){const a=(h,u)=>[o*h,u,226-.00135*h*h],c=[[26,36],[97,42],[166,40],[180,26],[174,-31],[159,-49],[87,-52],[40,-45],[23,-25],[17,18]].map(h=>a(...h));e.path(c,4.45,(h,u)=>Ue(8933688).lerp(Ue(3284512),se(.66+.014*u)),52,8,!0),e.path([[30,32],[83,37],[153,36],[170,32]].map(h=>a(...h)),1.35,14063973,18,6);const l=(h,u)=>{const p=a(h,u);return p[2]+=1,p};e.path([l(131,29),l(151,25),l(158,17)],1.45,16769992,8),e.path([l(154,32),l(161,29),l(165,25)],1,16776435,6),e.path([[20,35],[46,41],[132,42],[184,38]].map(h=>a(...h)),4,4530984,24),e.path([[o*178,29,183],[o*200,29,119],[o*215,24,42],[o*239,-3,-5]],6,3808560,15),e.ball(o*179,28,188,6,6,6,qn),e.path([[o*183,32,165],[o*188,32,155],[o*192,31,142]],6.6,Rs,5),e.path([[40,-45],[82,-52],[139,-52],[157,-49]].map(([h,u])=>{const p=a(h,u);return p[2]+=3.9,p}),1.3,15906667,16,5),t.grid(18,12,(h,u)=>{const p=15*Is(1.001-u,.74),d=o*(87+6*u-5*u*u),_=-142+47*u;return Rr(d+p*me(Cn*h),_,Da(d,_,!0)+3+p*jn(Cn*h)+23*u-6*u*u)},(h,u)=>Ue(15636791).lerp(Ue(16777182),se(u*1.6+.25))),t.ball(o*87,-142,Da(87,-142,!0)+3,15,6,13,16762477)}e.path([[-20,19,225],[0,21,232],[20,19,225]],5,5779494),t.build(n,"Ivory");const i=e.build(n,"Spectacles");i.castShadow=!1;const s=new Mi;for(let o=0;o<=8;o++){const a=o*ji/4,c=o%2?.21:1,l=me(a)*c,h=jn(a)*c*1.28;o?s.lineTo(l,h):s.moveTo(l,h)}const r=new Ee(new Mr(s),new Nn({color:16776151,side:We,depthWrite:!1,transparent:!0}));return r.name="Glint",r.position.set(158,35,206),i.add(r),{frames:i,pin:r}}function yg(n){const t=new Dn;t.name="Coronet",t.position.set(0,.196,.009),t.rotation.set(-.048,.06,.137),t.scale.setScalar(.001),n.add(t);const e=new Ji,i=new Ji,s=183;function r(l,h,u){return Rr(me(l)*u,h,jn(l)*u)}function o(l,h,u,p){e.add(new wr(u,u,h-l,56,1,!0).translate(0,(l+h)/2,0),p)}function a(l,h,u,p){e.add(new Wi(h,u,7,56).rotateX(ji/2).translate(0,l,0),p)}o(0,48,s,vg),o(10,36,s+1,11817257),a(1,s,7.5,Rs),a(8,s+4,3.4,qn),a(39,s,8,_g),a(43,s+3,3.7,qn);for(let l=0;l<48;l++){const h=Cn*l/48,u=r(h,23,s+4);e.ball(...u.toArray(),6,6,6,l%3===0?Rs:qn,0,6)}const c=8;for(let l=0;l<c;l++){const h=l*Cn/c,u=ji/c,p=l===0?193:l%2===0?149:127,d=l===0?105:l%2===0?94:85,_=l===0?36:22,g=(w,S)=>{const T=(2*w-1)*u,v=43+S*((p-43)*Is(1-Hs(2*w-1),2)+12);return r(h+T,v,s+(v-43)*.165)};e.grid(16,3,g,(w,S)=>Ue(14447649).lerp(Ue(16762450),.28+.48*S+.22*me(Cn*w)));const m=[];for(let w=0;w<=16;w++)m.push(g(w/16,1).toArray());e.path(m,6.3,Rs,24,7),e.ball(...g(.5,1).toArray(),12,12,12,qn);const f=r(h,d,s+15),M=new Wi(_+6,6.8,7,20);M.scale(1,1.31,1).rotateX(.15).rotateY(h).translate(...f.toArray()),e.add(M,Rs);const x=new Wi(_+1,2.5,5,20);x.scale(1,1.31,1).rotateX(.15).rotateY(h).translate(...r(h,d,s+20).toArray()),e.add(x,qn),i.add(new yi(_,10,7).scale(1,1.29,.65).rotateX(.15).rotateY(h).translate(...r(h,d,s+18).toArray()),(w,S,T)=>Ue(8717859).lerp(Ue(16717882),se(.5+(S-d)/_)));const E=r(h-.07,d+_*.6,s+18+_*.58);e.ball(...E.toArray(),4,6,4,16776934,0,6);const P=r(h+u,63,s+2);e.ball(...P.toArray(),9,12,9,qn,0,7)}return e.build(t,"Filigree",new Si({vertexColors:!0,side:We,roughness:.39,metalness:.18})),i.build(t,"Rubies",new Si({vertexColors:!0,flatShading:!0,roughness:.23,metalness:.05})),t}function Sg(n=!1){const t=new Dn;t.name=n?"Regent":"Suitor";const e=new Dn;e.scale.setScalar(.001),t.add(e);const i=gg(e,n),s=fg(n,e,Ji),{outer:r,rings:o}=xg(n,e),a=r.geometry.attributes.color,c=Ue(16733256),l=n?a.array.slice():null;let h=0;const u=n?Mg(e):null,p=n?yg(t):null;let d=-1;const _={blink:0,shock:0,smug:0,shy:0,laugh:0,happy:0,sad:0,cold:0,look:0,wink:0,talk:0,pout:0,evil:0,flick:0};function g(m,f="idle",M=!1,x=1,E={}){const P=d<0?1:se(m-d);d=m;const{stride:w=0,pace:S=0,run:T=0}=E,v=m+(n?.813:0),y=1-Bh(-P*13),A=(...W)=>W.includes(f)?se(x):0,U=(W,$)=>{_[W]=er(_[W],$,y)},O=E.elapsed??v,L=A("laugh"),I=n?0:A("smug","pose"),B=(W,$)=>fe((O-W)/$);U("flick",(B(.16,.075)-B(.36,.07)+.65*B(1.16,.095))*I),U("evil",n?A("grin")*(.32+.68*se((O-.17)/.36)):0),U("shock",A("shock")),U("shy",A("shy","love")),U("smug",cn(A("smug","pose","collar"),n?0:.045*A("idle"))),U("sad",A("sad","bow")),U("laugh",L),U("cold",A("cold","glasses")),U("happy",cn(.65*A("grin","love","laugh","wave"),.24*A("pose"))),U("wink",cn(A("wave")*se(.12+2*me(v*4)),I*se((O-.47)*19)*se((.95-O)*23))),U("pout",n?0:cn(A("collar"),A("pose")*se((O-.4)*9)*se((1.22-O)*12))),_.blink=se((.092-Hs(v%3.95-2.17))/.068),_.look=Math.round((n?-6:8)*(.58+.42*Math.tanh(me(v*1.67)*7))+11*_.smug-7*_.shy-8*_.evil);const V=Math.floor(v*24)/24;_.talk=M?Math.round((.55+.26*me(24*V)+.19*me(38*V))*8)/8:0,i(_);const H=me(w)*S*(1+.5*T);if(s.rotation.set(.011*me(2*v)+.029*H,0,.011*H),n){const W=se(_.shy+.44*_.happy+.3*_.shock),$=Math.round(W*20);if(h!==$){h=$;const st=r.geometry.attributes.position;for(let K=0;K<st.count;K++){const ut=$*.047*se((Hs(st.getX(K))-200)/182);a.setXYZ(K,er(l[3*K],c.r,ut),er(l[3*K+1],c.g,ut),er(l[3*K+2],c.b,ut))}a.needsUpdate=!0}const X=(B(.63,.085)+.7*B(.88,.09))*_.evil;r.scale.y=1+.038*me(v*4)+.2*_.shock-.08*_.shy+.2*X,o.forEach((st,K)=>{st.position.y=st.userData.anchorY*r.scale.y,st.rotation.x=.09*me(v*4+K)+.34*H,st.rotation.z=.05*me(v*3+K)+.11*H});const{frames:rt,pin:G}=u;rt.position.y=A("glasses")*(8+6*me(5*v));const q=_.evil*B(.69,.14)+A("glasses")*B(.5,.12);G.visible=q>.025,G.visible&&(G.scale.setScalar(32*q),G.rotation.z=(O-.69)*3+.2,G.material.opacity=se(2*q))}}return g(0),{root:t,update:g,crown:p}}const{sin:kt,cos:Kt,PI:Mn,abs:Ns,max:gi,min:Mo,sqrt:Eg}=Math,Do=2*Mn,Me=(n=0,t=0,e=0)=>new F(n,t,e),si=n=>Me(...n),Be=n=>Mo(1,gi(0,n)),Le=(n,t,e)=>n+(t-n)*e,Bl=(n,t)=>Math.sign(n)*Math.pow(Ns(n),t),yo=Me(0,-1,0),Oe=[-1,1],Je=2105400,li=2437202,Xi=5399942,Cs=16774101,_i=16776184,Ia=13488875,on=14228802,Gi=16731995,mn=10097972,nr=6428212,ri=3810112,Er=5780290,$t=16759380,rn=16770450,Pn=11296562,bg=15141955,Tg=new Si({vertexColors:!0,roughness:.73,metalness:.03,side:We});function $e(n,t,e=0,i=0,s=0){const r=new Dn;return r.position.set(e,i,s),r.name=t,n.add(r),r}class an{constructor(){this.p=[],this.c=[],this.i=[]}vertex(t,e,i=1){const s=new Ot(e);this.p.push(...t),this.c.push(s.r*i,s.g*i,s.b*i)}grid(t,e,i,s,r){const o=this.p.length/3,a=i?t:t+1;for(let c=0;c<=e;c++)for(let l=0;l<a;l++){const h=o+c*a+l,u=o+c*a+(l+1)%a,[p,d,_,g=1]=s(l/t,c/e,c);this.vertex([p,d,_],typeof r=="function"?r(l/t,c/e,c):r,g),c<e&&l<t&&this.i.push(h,u,h+a,u,u+a,h+a)}return this}loft(t,e,i=20,s,r=1){return this.grid(i,e.length-1,!0,(o,a,c)=>{const[l,h,u=h,p=0,d=0,_=1]=e[c],g=o*Do,m=[d+h*Bl(kt(g),r),l,p+u*Bl(Kt(g),r),_];return s?s(m,g,a,c):m},t)}add(t,e,i,s=[1,1,1],r=[0,0,0]){const o=t.attributes.position,a=this.p.length/3,c=new oe().compose(si(i),new $n().setFromEuler(new Xe(...r)),si(s)),l=Me();for(let u=0;u<o.count;u++)this.vertex(l.fromBufferAttribute(o,u).applyMatrix4(c).toArray(),e);const h=t.index?.count??o.count;for(let u=0;u<h;u++)this.i.push(a+(t.index?t.index.getX(u):u));return t.dispose(),this}ball(t,e,i,s,r=12){return this.add(new yi(1,r,Math.max(5,r>>1)),t,e,i,s)}box(t,e,i,s=.005,r){return this.add(new ng(...i,1,s),t,e,[1,1,1],r)}line(t,e,...i){const s=new Co(i.map(si));return this.add(new Ar(s,i.length===2?1:i.length*2,e,5,!1),t,[0,0,0])}band(t,e,i=.004){return this.grid(4,e.length-1,!1,(s,r,o)=>{const[a,c,l,h,u,p]=e[o],d=kt(Mn*s);return[Le(a,h,s),Le(c,u,s),Le(l,p,s)+d*i,.78+d*.22]},t)}jewel(t,e,i=bg){const[s,r,o]=t;return this.ball(Pn,[s,r,o],[1.18*e,1.35*e,.48*e]),this.ball(rn,[s,r,o+.14*e],[1.08*e,1.25*e,.54*e]),this.ball(i,[s,r,o+.38*e],[.88*e,1.06*e,.57*e]),this.ball(_i,[s-.3*e,r+.42*e,o+.86*e],[.22*e,.29*e,.09*e],void 0,8),this}finish(t,e="Costume"){const i=new ve;i.setAttribute("position",new Wt(this.p,3)),i.setAttribute("color",new Wt(this.c,3)),i.setIndex(this.i),i.computeVertexNormals();const s=new Ee(i,Tg);return s.castShadow=!0,s.name=e,t.add(s),s}}function wg(n){n.box(Je,[0,1.165,-.205],[.39,.475,.195],.071),n.box(li,[0,1.19,-.268],[.37,.398,.11],.055),n.box(Je,[0,1.073,-.319],[.331,.198,.085],.035),n.box(3030108,[0,1.068,-.338],[.315,.16,.062],.029),n.line(Je,.019,[-.087,1.374,-.192],[-.063,1.442,-.184],[.061,1.442,-.184],[.087,1.374,-.192]),n.line(Xi,.004,[-.152,.956,-.303],[-.178,1.213,-.301],[-.147,1.355,-.3],[0,1.378,-.3],[.147,1.355,-.3],[.178,1.213,-.301],[.152,.956,-.303]),n.line($t,.003,[-.14,1.128,-.364],[.142,1.128,-.364]),n.box($t,[.104,1.105,-.376],[.015,.053,.009],.004,[0,0,-.2]),n.box(13735001,[0,1.261,-.324],[.15,.101,.012],.009),n.box(Cs,[0,1.261,-.33],[.14,.091,.012],.006);for(const t of Oe)n.line(Pn,.003,[.065*t,1.298,-.337],[0,1.253,-.338]),n.ball(on,[.011*t,1.25,-.34],[.014,.024,.005],[0,0,-t*.62]),n.box(Je,[.189*t,1.06,-.2],[.052,.17,.142],.024),n.box(Xi,[.192*t,1.114,-.2],[.053,.018,.146],.006),n.box(Gi,[.117*t,1.019,-.368],[.04,.017,.005],.002)}function Ag(n,t){const e=new an;e.loft(t,[[1.365,.106,.092],[1.443,.087,.083],[1.555,.086,.084],[1.63,.098,.097]]),e.loft(li,[[.792,.023,.038],[.831,.117,.089],[.86,.176,.116],[.9,.197,.131],[.94,.197,.138],[.98,.186,.125]],28,void 0,.75),e.loft(Je,[[.936,.195,.14],[.94,.199,.144],[.98,.192,.138],[.984,.187,.132]],28,void 0,.74),e.line(Je,.0028,[.025,.936,.139],[.025,.897,.131],[.024,.861,.117],[.004,.835,.096]),e.box(Xi,[0,.959,.145],[.091,.052,.012],.005),e.box(Je,[0,.959,.152],[.071,.037,.01],.003),e.box(12895964,[.025,.959,.158],[.035,.008,.006],.002);for(const r of Oe)e.box(li,[r*.116,.957,.125],[.023,.069,.019],.004,[0,r*.42,0]),e.line(Je,.004,[r*.126,.932,.112],[r*.176,.889,.082],[r*.192,.873,.045]);e.loft(_i,[[.94,.165,.11],[.98,.181,.122],[.989,.182,.125],[1.015,.194,.134],[1.052,.183,.123],[1.124,.182,.125],[1.224,.213,.15],[1.31,.235,.148],[1.373,.245,.125],[1.408,.21,.105],[1.435,.119,.089],[1.451,.084,.076]],36,([r,o,a],c,l)=>{const u=(.005*kt(9*c+l*1.2)+.003*kt(14*c-l*2))*(1-l*.9);return[r+u*kt(c),o+.008*Kt(4*c+l*3)*(1-l),a+u*Kt(c),.98+u*15]},.92),e.line(Ia,.003,[0,.984,.128],[0,1.017,.138],[0,1.106,.13],[0,1.237,.154],[0,1.36,.135]);for(const[r,o]of[[1.012,.136],[1.092,.128],[1.18,.145],[1.27,.154]])e.ball(7569066,[0,r,o+.004],[.009,.009,.004]),e.ball(_i,[0,r,o+.007],[.006,.006,.003]);wg(e);for(const r of Oe){const o=[[.182,.958,-.136],[.205,1.008,-.036],[.207,1.065,.05],[.175,1.118,.106],[.147,1.2,.145],[.15,1.301,.143],[.163,1.38,.107],[.165,1.425,.043],[.16,1.429,-.022],[.16,1.401,-.087],[.16,1.329,-.194]],a=o.map(([l,h,u],p)=>[(l-.04)*r,h,u-.014,(l+.04)*r,h,u-.014]),c=o.map(([l,h,u])=>[(l-.04)*r,h,u,(l+.04)*r,h,u]);e.band(Je,a),e.band(Je,c,.009);for(const l of Oe)e.line(l===r?Xi:li,.004,...o.map(([h,u,p])=>[h*r+l*.035,u,p+.003]));e.box(9605797,[.152*r,1.191,.154],[.089,.045,.014],.005,[.22,r*.16,r*.14]),e.box(Je,[.152*r,1.191,.161],[.069,.025,.012],.003,[.22,r*.16,r*.14]),e.box(Gi,[.151*r,1.16,.149],[.042,.01,.009],.003,[.22,r*.16,r*.14]),e.band(Ia,[[r*.105,1.319,.153,r*.11,1.319,.154],[r*.03,1.375,.151,r*.142,1.397,.132],[r*.063,1.475,.07,r*.125,1.431,.066]]),e.band(_i,[[r*.104,1.323,.156,r*.107,1.323,.157],[r*.025,1.379,.155,r*.14,1.399,.137],[r*.056,1.47,.081,r*.12,1.435,.074]],.009),e.band(on,[[0,1.343,.165,r*.012,1.391,.164],[r*.069,1.372,.163,r*.067,1.411,.156],[r*.129,1.394,.143,r*.121,1.432,.117],[r*.141,1.424,.057,r*.126,1.446,.039],[r*.095,1.419,-.074,r*.089,1.456,-.069],[0,1.418,-.098,0,1.446,-.109]],.008),e.line(Gi,.003,[.016*r,1.38,.173],[.084*r,1.397,.166],[.121*r,1.416,.137])}e.ball(mn,[0,1.361,.159],[.049,.049,.036]),e.box(on,[0,1.364,.181],[.077,.069,.055],.016,[.03,-.1,-.12]),e.line(Gi,.004,[-.033,1.374,.201],[0,1.387,.208],[.034,1.379,.199]),e.finish(n,"Oxford shirt and leather satchel");const i=$e(n,"Neckerchief",0,1.345,.174),s=new an;return s.band(on,[[.071,-.361,0,.072,-.361,0],[.012,-.262,.009,.089,-.273,.008],[-.02,-.18,.011,.067,-.179,.01],[-.031,-.099,.013,.042,-.096,.01],[-.023,-.021,.012,.027,-.021,.009],[-.022,.01,.008,.023,.01,.008]],.015),s.line(Gi,.003,[.006,-.004,.031],[.014,-.102,.027],[.045,-.196,.023],[.057,-.277,.016]),s.band(mn,[[-.07,-.227,-.006,-.069,-.226,-.007],[-.082,-.139,-.004,-.034,-.149,-.007],[-.065,-.071,.001,-.006,-.071,.002],[-.029,.012,.002,.021,.005,.002]],.008),s.finish(i,"Twin silk tails"),i}function Rg(n,t){const e=new an;e.loft(t,[[1.245,.102,.086],[1.358,.078,.074],[1.539,.095,.088]]),e.loft(ri,[[.842,.185,.116],[.908,.178,.123],[.974,.157,.113],[1.042,.147,.109],[1.117,.161,.122,.006],[1.182,.193,.147,.012],[1.227,.196,.154,.009],[1.272,.202,.128],[1.312,.18,.105],[1.342,.114,.083],[1.363,.082,.078]],28,([g,m,f],M)=>[g,m,f,.84+.14*Kt(10*M)]),e.band(6764366,[[0,.906,.132,0,.906,.132],[-.071,1.035,.115,.071,1.035,.115],[-.109,1.181,.149,.109,1.181,.149],[-.117,1.22,.161,.117,1.22,.161],[-.069,1.273,.131,.069,1.273,.131]],.016);for(const g of Oe)e.line($t,.006,[0,.932,.128],[.068*g,1.027,.12],[.1*g,1.151,.144],[.12*g,1.226,.152],[.086*g,1.274,.138]),e.line(Pn,.004,[.061*g,.964,.116],[.106*g,1.064,.09],[.144*g,1.159,.111],[.17*g,1.228,.091]),e.line(rn,.006,[0,1.092,.139],[.044*g,1.156,.164],[.134*g,1.202,.151],[.155*g,1.239,.137]),e.line($t,.004,[0,1.055,.138],[.049*g,1.128,.15],[.075*g,1.153,.153]),e.line(rn,.003,[0,1.147,.164],[.022*g,1.187,.178],[0,1.222,.18]);e.loft(Er,[[.911,.174,.128],[.923,.182,.135],[.99,.167,.124],[.997,.163,.121]],24);for(const[g,m,f]of[[.924,.181,.135],[.985,.169,.126]])e.loft($t,[[g-.005,m,f],[g,m+.003,f+.003],[g+.005,m,f]]);e.box(Pn,[0,.952,.136],[.106,.106,.017],.007,[0,0,Mn/4]),e.box($t,[0,.952,.148],[.09,.09,.012],.005,[0,0,Mn/4]),e.box(nr,[0,.952,.158],[.067,.067,.012],.004,[0,0,Mn/4]),e.jewel([0,.952,.169],.027),e.jewel([0,1.181,.177],.014,7984590),e.loft((g,m)=>m<.3?mn:on,[[1.265,.23,.156,.02],[1.273,.26,.168,.018],[1.294,.268,.173,.016],[1.319,.245,.159,.008],[1.337,.213,.143],[1.33,.201,.133],[1.356,.196,.136,-.01],[1.377,.171,.121,-.017],[1.398,.126,.105,-.022],[1.395,.087,.088,-.018],[1.339,.075,.073]],36,([g,m,f],M,x)=>{const E=gi(0,Kt(M)),P=kt(6*M+x*2);return[g,m-.078*E**3*(1-x**1.75)+.018*kt(M*2)*x+.008*P,f+.005*P,.91+.13*P]});for(const g of Oe){const m=[[0,1.192,.176],[.086*g,1.207,.171],[.168*g,1.243,.143],[.23*g,1.262,.092],[.251*g,1.265,.012],[.222*g,1.271,-.079]];e.line($t,.007,...m),e.line(Gi,.004,[0,1.222,.191],[.12*g,1.248,.166],[.209*g,1.285,.124],[.256*g,1.299,.047]);for(let f=0;f<5;f++){const M=f/4;e.ball(rn,[g*(.052+.12*M),1.186+M*M*.048,.178-.037*M*M],[.007,.007,.006],void 0,8)}e.ball(Pn,[g*.177,1.26,.141],[.031,.036,.015]),e.ball($t,[g*.177,1.26,.15],[.027,.03,.014]),e.ball(nr,[g*.177,1.26,.161],[.02,.022,.008]);for(const f of Oe)e.ball(rn,[g*.177,1.26,.169],[.005,.019,.003],[0,0,f*.73],8)}for(const g of Oe)for(let m=0;m<3;m++)e.ball(m===0?rn:$t,[g*(.051-.006*m),1.229-.019*m,.196],[.012,.042-m*.006,.009],[0,0,-g*(.92+m*.31)],10);e.jewel([0,1.212,.197],.039),e.ball(Cs,[0,1.146,.203],[.009,.016,.008]),e.band(mn,[[-.168,1.264,.123,-.16,1.272,.131],[-.124,1.25,.154,-.132,1.286,.154],[-.06,1.239,.183,-.057,1.294,.162],[.015,1.243,.187,.026,1.308,.153],[.096,1.274,.164,.117,1.326,.133],[.164,1.299,.125,.179,1.333,.105],[.209,1.314,.084,.215,1.325,.078]],.013),e.line(Gi,.004,[-.14,1.28,.151],[-.074,1.289,.169],[0,1.302,.163],[.113,1.322,.138],[.177,1.33,.111]),e.finish(n,"Mantle, embroidered doublet and brooch");const i=$e(n,"Pleated overskirt",0,.928,0),s=new an,r=([g,m,f],M,x)=>{const E=.72*Kt(10*M)+.28*Kt(20*M),P=(1-x*.91)*E,w=1-.14*Be((x-.84)/.16);return[g*(1+.082*P)*w,m-.022*Kt(10*M)*(1-x*.96)-.038*(1-Kt(M))*(1-x),f*(1+.083*P)*w,1+.31*P]},o=[[-.421,.315,.309],[-.409,.324,.316],[-.382,.316,.305],[-.368,.329,.315],[-.353,.334,.318],[-.346,.335,.319],[-.335,.332,.316],[-.324,.326,.311],[-.299,.317,.296],[-.29,.314,.294],[-.18,.266,.242],[-.07,.209,.167],[-.01,.182,.135],[.022,.168,.117]],a=[Cs,Cs,Cs,mn,$t,rn,ri,ri,Pn,Er,ri,ri,nr,nr];s.loft((g,m,f)=>a[f],o,80,r);for(const[g,m,f]of[[.009,$t,.005],[0,mn,.013]])s.band(m,[[0,-.356-g,.363+f,0,-.356-g,.363+f],[-.084-g,-.257,.299+f,.084+g,-.257,.299+f],[-.064-g,-.107,.198+f,.064+g,-.107,.198+f],[-.048-g,0,.14+f,.048+g,0,.14+f]],.018);for(const g of Oe){s.line($t,.005,[0,-.306,.36],[g*.037,-.249,.33],[0,-.166,.273]),s.line(rn,.003,[0,-.268,.346],[g*.015,-.24,.327],[0,-.21,.31]);for(let m=0;m<2;m++){const f=g*(m+1)*Do/10,M=([x,E,P])=>[E*kt(f),x,P*Kt(f)];s.line($t,.004,M([-.007,.184,.142]),M([-.125,.254,.212]),M([-.253,.322,.307]),M([-.346,.357,.34])),s.ball($t,M([-.303,.35,.33]),[.012,.023,.01],void 0,8)}}const c=s.finish(i,"Layered brocade"),l=c.geometry;l.morphTargetsRelative=!0,l.morphAttributes.position=Oe.map(g=>{const m=l.attributes.position,f=m.clone();for(let M=0;M<m.count;M++){const x=m.getX(M),E=m.getY(M),P=m.getZ(M),w=Be(1.25-3.8*Ns(x-.106*g))*Be((P+.01)/.134),S=Be((-E-.034)/.223)*w;f.setXYZ(M,g*.015*S,.042*S,.214*S)}return f}),c.updateMorphTargets();const h=$e(n,"Windblown cloak",0,1.29,-.008),u=new an,p=(g,m)=>{const f=2*g-1,M=f*(1.48-.39*m),x=.017*Kt(f*6*Mn)+.008*Kt(f*11*Mn),E=.249+.234*m+x,P=.156+.29*m+x;return[kt(M)*E,.026-m*(1.063-.211*f*f+.029*Kt(f*5*Mn)),-Kt(M)*P-.106*m,.93+x*8]},d=[0,.043,.181,.37,.53,.71,.87,.89,.913,.926,.957,.974,.988,1];u.grid(48,d.length-1,!1,(g,m,f)=>p(g,d[f]),(g,m,f)=>[mn,on,on,on,on,on,mn,$t,mn,mn,mn,$t,rn,mn][f]);for(const g of Oe){const m=d.map(f=>p((g+1)/2,f).slice(0,3));u.line($t,.009,...m);for(let f=1;f<=3;f++){const M=p(.5+g*f/8,.844);u.ball($t,M.slice(0,3),[.014,.029,.014],void 0,8)}}function _(g,m,f){const M=f.map(([x,E])=>{const[P,w,S]=p(.5+x,E);return[P,w,S-.014]});u.line(g,m,...M)}for(const g of Oe){_($t,.004,[[0,.41],[g*.053,.429],[g*.098,.409],[g*.128,.323],[g*.135,.264],[g*.069,.31],[0,.233]]),_(rn,.003,[[0,.379],[g*.035,.354],[0,.302]]),_($t,.004,[[0,.445],[g*.057,.46],[g*.094,.439]]);const[m,f,M]=p(.5+g*.135,.264);u.ball(rn,[m,f,M-.015],[.013,.013,.01],void 0,8)}return u.finish(h),{skirt:i,cape:h,skirtMesh:c}}function Cg(n,t,e){const i=t?.849:.89,s=t?[.381,.379]:[.403,.398],r=$e(n,"Thigh"),o=$e(n,"Shin"),a=$e(n,"Foot"),[c,l]=s,h=new an,u=new an,p=new an;if(h.loft(t?3482688:li,[[-c-.054,.004,.006],[-c-.043,.052,.057],[-c,.076,.081],[-c+.027,.079,.083],[-c+.05,.073,.082],[-c+.117,.085,.093],[-.13,.093,.103],[-.084,.096,.103],[-.038,.09,.093],[.002,.083,.082],[.029,.062,.059],[.045,.004,.006]],20,([_,g,m],f,M)=>[_,g+.006*Kt(3*f)*kt(8*M),m,.8+.12*Kt(f)]),t||h.line(Xi,.0025,[e*.095,-.085,0],[e*.093,-.145,0],[e*.081,-.313,0],[e*.076,-c,0]),h.finish(r),t){u.loft(Er,[[-l-.033,.048,.062],[-l,.056,.068],[-l+.052,.052,.06],[-.259,.06,.068,-.005],[-.184,.071,.084,-.011],[-.132,.078,.087,-.007],[-.049,.071,.076],[.012,.072,.081],[.032,.057,.063],[.04,.015,.017]]),u.loft(nr,[[-.106,.076,.086],[-.077,.087,.09],[-.049,.088,.091]]),u.loft($t,[[-.058,.088,.093],[-.043,.092,.095],[-.036,.089,.093]]),u.loft(Pn,[[-.111,.075,.088],[-.102,.079,.091]]);for(const _ of Oe)u.line($t,.004,[_*.055,-.072,.07],[_*.036,-.141,.071],[_*.023,-.239,.062],[_*.021,-.321,.058]),u.line(Pn,.004,[_*.063,-.129,.049],[_*.054,-.223,.045],[_*.03,-.29,.048]);u.jewel([0,-.083,.093],.019),u.loft($t,[[-l+.023,.059,.071],[-l+.038,.058,.07]])}else u.loft(li,[[-l+.003,.065,.079],[-l+.018,.076,.086],[-l+.033,.077,.086],[-l+.053,.069,.078],[-l+.071,.071,.083],[-l+.093,.068,.077],[-.188,.072,.086,-.007],[-.133,.077,.089,-.012],[-.06,.077,.082,-.004],[-.032,.08,.086],[.004,.076,.082],[.028,.066,.069],[.041,.022,.024]],20,([_,g,m],f,M)=>[_,g+.004*kt(4*f)*Kt(M*13),m,.92+.09*Kt(8*f)]),u.loft(Je,[[-l-.002,.071,.082],[-l+.006,.077,.086],[-l+.023,.078,.087]]),u.line(Xi,.0025,[e*.076,0,0],[e*.077,-.12,-.008],[e*.072,-.22,-.005],[e*.07,-.38,0]);u.finish(o);const d=(_,g)=>[_[0]*(1+.13*Kt(g)),_[1],_[2],_[3]];p.loft(Je,[[-.1,0,0,.052],[-.1,.064,.137,.052],[-.098,.074,.143,.052],[-.086,.076,.146,.052],[-.078,.074,.141,.052]],24,d,.73);for(let _=0;_<5;_++){const g=-.045+_*.048,m=.036+.009*kt(_*Mn/4);p.line(t?Pn:Xi,.003,[-m,-.101,g],[0,-.101,g+.013],[m,-.101,g])}if(p.loft(t?Pn:_i,[[-.089,.075,.144,.052],[-.084,.078,.147,.052],[-.063,.078,.146,.052],[-.056,.073,.142,.052]],24,d,.77),p.loft(t?ri:_i,[[-.067,.074,.143,.052],[-.05,.075,.141,.05],[-.029,.072,.131,.046],[-.016,.069,.117,.036],[-.005,.064,.09,.012],[.025,.064,.075,-.006],[.035,.06,.069,-.007],[.036,.046,.058,-.01]],24,d,.84),p.loft(t?$t:li,[[.006,.066,.086,.001],[.025,.067,.085,-.005],[.037,.066,.082,-.005],[.038,.033,.038,-.005]],20),p.line(t?$t:on,.005,[-.068,-.036,.111],[-.043,-.023,.137],[0,-.018,.146],[.043,-.023,.137],[.068,-.036,.111]),t)p.jewel([0,-.015,.122],.013),p.ball($t,[0,-.057,.184],[.048,.012,.009]);else{for(let _=0;_<3;_++)p.line(li,.004,[-.039,.006-.008*_,.068+.022*_],[0,.012-.008*_,.074+.022*_],[.039,.006-.008*_,.068+.022*_]);p.line(on,.008,[.064*e,-.039,-.046],[.076*e,-.043,.039],[.078*e,-.024,.073]),p.box(on,[0,.019,-.081],[.029,.055,.014],.004)}return p.finish(a),{s:e,thigh:r,shin:o,foot:a,a:c,b:l,hipY:i}}function Pg(n,t,e,i){const s=Me(e*(t?.212:.229),t?1.267:1.352,0),r=$e(n,"Upper arm"),o=$e(n,"Forearm"),a=$e(n,"Palm"),c=$e(a,"Fingers",0,-.079,.012),l=$e(a,"Index",0,-.079,.012),h=new an,u=t?.281:.306,p=t?.257:.266,d=new an,_=new an,g=new an,m=new an,f=t?ri:i;if(d.loft(f,[[-u-.045,.007,.008],[-u-.034,.039,.044],[-u,.056,.06],[-u+.05,.06,.064],[-.139,.068,.077],[-.09,.07,.079],[0,.064,.063],[.019,.015,.018]],16),t){d.ball(ri,[0,.005,0],[.084,.09,.095]),d.loft(5518147,[[-.168,.078,.085],[-.161,.084,.09],[-.096,.078,.087],[-.046,.084,.091],[0,.075,.078],[.039,.032,.036]],20),d.loft($t,[[-.171,.079,.086],[-.166,.085,.091],[-.155,.085,.091]]);const E=([P,w,S],T,v)=>[P+.008*e,w-.032*gi(0,e*kt(T))*(1-v),S,.91+.18*Kt(8*T)];d.loft(Er,[[-.093,.101,.119],[-.08,.105,.12],[-.048,.104,.119],[.016,.094,.11],[.052,.068,.079],[.067,.037,.055],[.075,0,0]],24,E),d.loft($t,[[-.097,.104,.12],[-.09,.107,.121],[-.081,.106,.12]],24,(P,w)=>E(P,w,0)),d.line(rn,.005,[e*.032,-.091,.118],[e*.069,-.048,.098],[e*.087,.003,.063],[e*.053,.051,.033]),d.ball($t,[e*.101,-.045,.051],[.013,.023,.014]),d.loft(Pn,[[-u+.023,.061,.065],[-u+.037,.061,.066]])}else d.loft(_i,[[-.223,.068,.076],[-.219,.083,.098],[-.197,.089,.099],[-.169,.085,.095],[-.126,.092,.101],[-.053,.095,.105],[.002,.089,.099],[.04,.076,.079],[.055,.057,.06],[.062,.032,.043],[.065,.005,.005]],22,([E,P,w],S,T)=>[E,P-.012*kt(S)*e+.005*kt(5*S+T*2),w,.9+.075*Kt(6*S+T)]),d.loft(Ia,[[-.229,.081,.093],[-.226,.087,.099],[-.194,.09,.101]],20,([E,P,w],S)=>[E,P-.012*kt(S)*e,w]),d.loft(_i,[[-.221,.088,.1],[-.2,.091,.102]],20,([E,P,w],S)=>[E,P-.012*kt(S)*e,w]),e>0&&(d.ball(2717825,[e*.067,-.125,.074],[.038,.044,.016],[0,.68,0]),d.ball(7720893,[e*.072,-.125,.079],[.031,.037,.014],[0,.68,0]),d.ball(Cs,[e*.079,-.125,.088],[.019,.025,.008],[0,.68,.55]));if(d.finish(r),_.loft(f,[[-p-.014,.03,.037],[-p,.034,.041],[-p+.039,.037,.044],[-.162,.044,.049],[-.092,.054,.061],[-.043,.059,.063],[.003,.056,.058],[.028,.041,.044],[.037,.007,.009]],16,E=>t&&E[1]<-p+.016?[E[0]*.8,E[1]+.023,E[2]*.8]:E),t){_.loft(Er,[[-p,.015,.019],[-p,.044,.047],[-p+.015,.047,.053],[-.151,.052,.06],[-.075,.065,.071],[-.066,.069,.074]]);for(const[E,P,w]of[[-p+.012,.047,.054],[-p+.042,.047,.054],[-.077,.068,.074]])_.loft($t,[[E-.008,P,w],[E,P+.003,w+.003],[E+.008,P,w]],16);for(const E of Oe)_.line($t,.003,[e*.05,-.183,0],[e*.056,-.14,.026*E],[e*.064,-.094,0]);_.ball(rn,[e*.055,-.136,0],[.007,.022,.015])}else e===1&&(_.loft(Je,[[-p+.011,.038,.046],[-p+.044,.042,.049]],16),_.box($t,[.041,-p+.027,0],[.016,.044,.047],.006),_.box(1586499,[.051,-p+.027,0],[.01,.035,.039],.004),_.line(8579800,.002,[.058,-p+.035,-.007],[.058,-p+.025,.01]));_.finish(o),g.loft(i,[[-.092,.016,.037],[-.077,.023,.046],[-.049,.029,.048],[-.029,.03,.043],[-.006,.032,.039],[.016,.033,.038],[.019,.019,.026]],14);const M=g.p.length/3;g.ball(i,[-e*.017,-.054,.044],[.017,.038,.017],[-.51,0,-e*.39]),g.ball(i,[-e*.034,-.078,.057],[.014,.024,.014],[-.18,0,-e*.62]);for(let E=0;E<4;E++){const P=[.078,.085,.078,.064][E],w=.0117-5e-4*E,S=.021-E*.021;(E===0?h:m).loft(i,[[-P,.002,.002,S-.001,-e*.016],[-P+.006,w*.79,w*.79,S,-e*.015],[-P*.56,w*.92,w*.92,S,-e*.006],[-.011,w,w,S-.001,0],[.01,w,w,S-.002,0]],9)}const x=g.finish(a);if(!t&&e===-1){const E=x.geometry,P=E.attributes.position,w=new Wt(new Float32Array(P.array.length),3),S=Me(.009,-.027,.033);for(let T=M;T<P.count;T++){const v=Me().fromBufferAttribute(P,T),y=v.clone().sub(S).applyAxisAngle(Me(1,0,0),-1.07).applyAxisAngle(Me(0,1,0),-.215).add(S).sub(v);w.setXYZ(T,y.x,y.y,y.z)}E.morphTargetsRelative=!0,E.morphAttributes.position=[w],x.updateMorphTargets()}return m.finish(c),h.finish(l),{s:e,shoulder:s,upper:r,lower:o,hand:a,fingers:c,pointer:l,palmMesh:x,a:u,b:p}}function Gh(n,t,e,i,s,r,o){const a=i.clone().sub(e),c=gi(1e-4,a.length());a.multiplyScalar(1/c);const l=Mo(r+o-1e-4,gi(Ns(r-o)+1e-4,c)),h=(r*r-o*o+l*l)/(2*l),u=Eg(gi(0,r*r-h*h)),p=a.clone().multiplyScalar(h).addScaledVector(s.addScaledVector(a,-s.dot(a)).normalize(),u);i.copy(e).addScaledVector(a,l),n.position.copy(e),t.position.copy(e).add(p),n.quaternion.setFromUnitVectors(yo,p.normalize()),t.quaternion.setFromUnitVectors(yo,i.clone().sub(t.position).normalize())}function Lg(n,t,e,i,s,r,o,a,c,l){const{s:h,thigh:u,shin:p,foot:d,a:_,b:g}=n,m=(t/Do+(h>0?.5:0)+.75+.5*c)%1,f=Be((m-c)/(1-c)),M=f>0?-Kt(Mn*f):1-2*m/c,x=kt(Mn*f),E=e*(.084+.115*i)*x**1.5,P=Me(h*(s?.091:.102)+r,o,.033*M*e),w=(s?.111:.136)+.036*a,S=e*((.147+.056*i)*(-M)**3+(.266+.22*i)*x*(1-M)),T=.1*Kt(S)+(S>0?.182:-.079)*kt(S),v=Me(h*Le(w,.104,e),T+E,.005+h*(.036+.044*a)*(1-e)+M*l*e);Gh(u,p,P,v,Me(.093*h,0,1),_,g),d.position.copy(v),d.rotation.set(S,h*Le(.095+a*.25,.042,e),0)}function ir(n,t,e){const i=Be((n-t)/(e-t));return i*i*(3-2*i)}function Ug(n,t,e){const i=(d,_,g)=>n<d?ir(n,d-_,d):1-ir(n,d,d+g),s=i(.18,.16,.15)-i(.39,.13,.17),r=ir(n,.38,.61),o=i(.62,.15,.32),a=i(1.22,.13,.26),c=i(.65,.13,.16)+.84*i(.86,.105,.19),l=ir(n,.13,.46),h=kt(12*n)*(.66+.34*Kt(4*n)),u=t?0:e.pose+e.smug,p=t?e.grin:0;return{feint:s,present:r,snap:o,echo:a,chuckle:c,scheme:l,pulse:h,boast:u,delight:p}}function Dg(n,t,e,i,s,r,o,a,c,l,h,u,p){const{s:d,shoulder:_,upper:g,lower:m,hand:f,fingers:M,pointer:x,a:E,b:P}=n,{feint:w,present:S,snap:T,echo:v,chuckle:y,scheme:A,pulse:U,boast:O,delight:L}=p,I=d<0;_.y=(t?1.267:1.352)+O*(.036*d*w+.017*T+.011*v)+L*(.016*A+.016*y-.004*d*U),_.z=O*d*(.027*w-.015*S)-L*.018*A;const B=_.y,V=o*d*Kt(r-.17),H=kt(9*s),W=kt(2.3*s+d),$=.46*V+.018*W+.032,X=Me(d*((t?.299:.306)+.014*W),B-(E+P-.028)*Kt($)+a*(.13+.086*V),.046+(E+P)*kt($)+a*.131),rt=Me(.01*d,-1,.13+$+a*.94),G=Me(.33*d,-.27,-1);let q=.15+a*.29,st=0;function K(nt,Z,it,j=[.9*d,-1,.42],Et=.1,dt=0){nt<.001||(X.lerp(si(Z),nt),rt.lerp(si(it),nt),G.lerp(si(j),nt),q=Le(q,Et,nt),st=Le(st,dt,nt))}function ut(nt,Z,it,j,Et,dt=0){if(nt<.001)return;const R=Me(Z,i-e.position.y+it,j).applyQuaternion(e.quaternion).add(e.position),b=si(Et).normalize();K(nt,R.addScaledVector(b,-.151).toArray(),Et,[.95*d,-1,.7],.08,dt)}function gt(nt){K(nt,[.229*d,B-.342,.082],[-.55*d,-.73,.18],[d,.05,-.91],.25,-.19*d)}function _t(nt,Z,it,j,Et){const dt=si(it).normalize(),R=new $n().setFromUnitVectors(yo,dt).multiply(new $n().setFromAxisAngle(Me(0,1,0),j)),b=Me(-d*.018,-.153,.033).applyQuaternion(R);K(nt,Z.sub(b).toArray(),dt.toArray(),Et,.34,j)}if(I){if(t)gt(c.smug*.99+c.glasses*.72),K(c.pose,[d*.462,B+.019,.456],[-.9,-.23,.72],[d,-.42,-.68],1.16,.74*d);else if(O>.001){K(O,[-.352-.076*w,1.192+.145*w,.297],[-.58,.44+.38*w,.52],[-1,-.72,-.41],.16,-.92);const nt=T+.68*v;if(K(c.pose*S,[-.218-.011*nt,B+.029+.051*nt,.406+.124*nt],[-.91,-.15+.5*nt,.668],[-1,-.35,-.82],1.13,-1.13),c.smug>.001){const Z=Me(-.136-.015*v,i-e.position.y-.161+.012*nt,.163).applyQuaternion(e.quaternion).add(e.position);_t(c.smug*S,Z,[.79-.11*nt,.5+.19*nt,-.23],-.7,[-1,-.71,.21])}}K(c.wave,[d*(.41+.052*H),B+.209,.246],[d*(.23+.47*H),.98,-.08],[d,-1,-.32],.05,d*1.45),K(c.love,[d*.142,B-.148,.221],[.86,.42,-.21],[-1,-1,.04]),K(c.bow,[d*.096,B-.197,.313],[.98,.17,-.19]),t?(K(c.shy,[d*.146,1.033,.229],[.94,.08,-.12]),K(c.laugh,[d*.138,1.044,.209],[.97,-.06,-.16])):(K(c.collar,[d*(.123+.021*kt(s*8)),1.316+.019*kt(s*8),.218],[.72,.54,-.42],[-1,-.79,.7],.76),K(c.laugh,[d*.152,1.079,.194],[.92,-.21,-.15]),K(c.shy,[-.252,1.587,-.038],[.29,.59,-.79],[-1,-.56,.16],.36,-.28))}else gt(Be(c.pose+.79*c.wave+.32*c.collar+(t?0:c.smug))),t&&K(c.smug,[d*.283,B-.232,.315],[-.22*d,.71,.64],[1,-1,-.2],.18,-1),K(c.love,[d*.114,B-.221,.243],[-.82,.48,-.24]),t?(ut(c.glasses,.01,.006+.011*kt(s*5),.259,[-.44,.83,-.247],.53),ut(c.shy+.9*c.laugh,.022,-.122,.235,[-.77,.56,-.13],.31)):gt(.6*c.shy+.75*c.laugh);K(c.shock,[d*.355,B+.014,.248],[d*.17,.9,.23],[d,-1,-.25],.04,1.34*d),K(c.cold,[d*-.045,B-.214+.051*d,.248],[d*-.94,.14,-.32],[d,-1,.26],.16,-.45*d),K(c.sad,[d*.193,B-.523,.146],[-d*.32,-.94,-.04],[d,-.3,-1],.28);const yt=Be(c.grin+l*.29*(1-Be(c.glasses+c.shy+c.love+c.cold+c.shock+c.laugh+c.pose+c.smug+c.collar)))*(1-o);if(I||K(yt,[d*.362,B-.245+.04*H,.364],[d*.51,.28,.74],[d,-1,-.39],.15,-1.2),L>.001){const nt=.004*U,Z=Me(d*(.005+.022*(1-A)),1.258+.068*A+.012*y+d*nt,.321+nt);_t(L,Z,[-.58*d,.804+.036*U,.16],-d*3.08,[d*.86,-1,-.11])}h&&t===I&&K(u,h.toArray(),[d*.75,-.62,.015],[d*.24,-.3,-1],.9,1.52),Gh(g,m,_,X,G,E,P),f.position.copy(X),f.quaternion.setFromUnitVectors(yo,rt.normalize()),f.rotateY(st);const Pt=Be((t&&!I?c.glasses:0)+(I?t?c.pose:O*S:0)),D=Le(Le(q,2.19,Pt),.22+.13*U,L);!t&&I&&(n.palmMesh.morphTargetInfluences[0]=c.pose*S),M.rotation.z=-d*D,x.rotation.z=-d*Le(q,.03,Be(Pt+L))}function zl(n=!1){const t=new Dn;t.name=n?"Queen":"Traveler";const e=n?1.64:1.72,i=n?.849:.89,s=n?16757645:16759956,r=$e(t,"Torso",0,i,0),o=$e(r,"Upper body",0,-i,0),a=$e(o,"Neck",0,e-.223,0),c=Sg(n);a.add(c.root),c.root.position.y=e-a.position.y;const{skirt:l,cape:h,skirtMesh:u,tie:p}=n?Rg(o,s):{tie:Ag(o,s)},d=Oe.map(A=>Pg(o,n,A,s)),_=Oe.map(A=>Cg(t,n,A)),g={smug:0,laugh:0,shy:0,shock:0,cold:0,grin:0,sad:0,love:0,glasses:0,collar:0,pose:0,bow:0,wave:0};let m=0,f=0,M=0,x=0,E=0,P=0,w="",S=0,T=null,v=null;function y(A,U,{speed:O=0,mood:L="idle",talk:I=!1,strength:B=1,look:V=0,handTarget:H=null,handWeight:W=1}={}){w!==L&&(v=T),S=w===L?S+U:0,w=L;const $=1-Math.exp(-Mo(U,.12)*12);f=Le(f,Be(O/1.54),$),M=Le(M,Be((O-2.31)/1.8),$),x=Le(x,V,$),E=Le(E,I?1:0,$),P=Le(P,O,$);const X=.49-.135*M,rt=(.254+.16*Be((P-1.54)/2.7))*(n?.89:1),G=Mo(13.2,Mn*X*gi(1.54,P)/rt);m=(m+U*G*(f>.15?1:f/.15))%Do;for(const et in g)g[et]=Le(g[et],L===et?B*(1-.78*f):0,$);const q=Ug(S,n,g);if(v&&S<.14){const et=ir(S,0,.14);for(const bt of["present","feint","snap","echo","scheme","chuckle"])q[bt]=Le(v[bt],q[bt],et)}T=q;const{boast:st,feint:K,present:ut,snap:gt,echo:_t,delight:yt,chuckle:Pt,scheme:D}=q,nt=A+(n?1.4:0),Z=kt(nt*2.35),it=g.laugh*kt(A*17),j=kt(nt*1.67)*(1-f),Et=(n?-.013:.014)*(1-f)+.013*j+.015*f*kt(m)-.024*g.pose+.016*g.smug+st*(.032*K+.062*ut+.011*_t)-.021*yt*D,dt=(.019+.027*M)*f*Kt(m*2),R=i+.003*Z-.022*f-dt+.007*it-.036*g.bow-.022*g.shock-st*(.032*Ns(K)+.013*ut-.01*gt)+.005*yt*Pt,b=.009*Z+.018*f+.125*M+.51*g.bow+.095*g.shy+.071*g.sad-.063*g.pose-.084*g.shock-.065*g.smug+.027*it+st*(.049*Ns(K)-.043*gt-.023*_t)+yt*(.045*D-.02*Pt),z=-.068*f*Kt(m)+.018*j+.18*x+.34*g.pose+.18*g.smug-.11*g.collar+st*(.175*K+.066*gt-.094*_t)-.085*yt*D,ot=(n?-.019:.018)*(1-f)-.02*j+.025*f*kt(m)+.069*g.pose-.051*g.collar+.029*g.love+st*(.096*K+.072*ut+.029*_t)-.044*yt*D;r.position.set(Et,R,0),r.rotation.set(b,z,ot,"YXZ"),a.rotation.set(-.59*b+.075*g.shy+.119*g.sad+.08*g.collar+.036*g.glasses-.134*g.smug-.064*g.laugh+.018*Z+.031*E*kt(A*8.1)+.031*f*kt(2*m)+st*(.08*Ns(K)-.112*gt-.081*_t)+yt*(.044*D+.037*Pt),x-.8*z+.054*j+.096*g.collar-.045*g.pose+st*(.079*K-.079*_t),-.76*ot+.13*g.shy+.154*g.smug-.091*g.grin+.106*g.love+.029*kt(nt*2.1)+st*(.076*K+.058*gt-.05*_t)+.138*g.pose*ut-.051*yt*D,"YXZ"),n?(h.rotation.set(.011+.028*Z+.12*f+.17*M-.74*b,.034*kt(A*1.52)-.04*f*Kt(m),.018*kt(A*1.81)-.72*ot),l.rotation.set(-b+.022*kt(nt)+.025*f*Kt(m*2),-.81*z+.086*f*Kt(m-.58),-.75*ot+.018*kt(nt*2))):p.rotation.set(-.033-.021*Z-.067*f*(1+kt(2*m))-.16*M-.63*gi(0,b),.052*kt(A*2.7),.058*kt(A*2.45)+.172*f*Kt(m-.32)-.61*ot+st*(-.14*K+.142*gt-.073*_t));for(const et of _)Lg(et,m,f,M,n,Et,R,g.pose+g.shock,X,rt);if(n)for(let et=0;et<2;et++){const bt=_[et].shin.position;u.morphTargetInfluences[et]=Be((bt.z-.122)*4.85)}const at=H&&W>0?o.worldToLocal(H.clone().add(Me(n?.062:-.062,.048,n?.019:-.019))):null;for(const et of d)Dg(et,n,a,e,A,m,f,M,g,E,at,Be(W),q);c.update(A,L,I,B,{stride:m,pace:f,run:M,elapsed:S})}return y(0,0),{root:t,head:c,update:y}}const Ln=Math.PI*2,{sin:bs,cos:Ps}=Math;function Io(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));const s=new Ro(i);return s.colorSpace=ye,s.anisotropy=t===2048?4:1,s}function qe(n,t,e,i,s,r,o){n.beginPath(),n.fillStyle=o,n.ellipse(t,e,i,s,r,0,Ln),n.fill()}function Zn(n,t,e,i,s,r,o="#ffb856"){for(let a=0;a<5;a++){const c=s+a*Ln/5;qe(n,t+Ps(c)*i*.52,e+bs(c)*i*.52,i*.49,i*.35,c,r)}qe(n,t,e,i*.24,i*.24,0,o)}function Ig(n){return Io(256,256,t=>{for(let i=0;i<19;i++){const s=i*2.4,r=n(50,111),o=128+Ps(s)*r,a=128+bs(s)*r;t.strokeStyle="#b26482",t.lineWidth=1.5,t.beginPath(),t.moveTo(128,126),t.quadraticCurveTo(o-5,128+bs(s)*45,o,a),t.stroke(),Zn(t,o,a,11,s,"#f4b0cd")}for(let i=0;i<90;i++){const s=i*2.4,r=n(0,85);qe(t,128+Ps(s)*r,130+bs(s)*r,n(17,29),n(15,24),s,["#ffa4cb","#ffbfd5","#ffb7d0","#ffceda"][i%4])}const e=Array.from({length:115},(i,s)=>{const r=2.4*s,o=104*Math.sqrt(n(0,1));return[128+Ps(r)*o,127+bs(r)*o,n(8,21),r]});e.sort((i,s)=>s[1]-i[1]);for(const[i,s,r,o]of e){const a=s>150?["#ffb4d4","#ffcae0","#ff9bc5","#ffc7db"]:["#fff3f3","#ffdde6","#ffe9e7","#ffd2e4"];Zn(t,i+1,s+3,r,o,"#d9569030","#d9569030"),Zn(t,i,s,r,o,a[Math.floor(n(0,4))],"#ff81ab");for(let c=0;c<5;c++){const l=o+c*Ln/5;qe(t,i+Ps(l)*r*.27,s+bs(l)*r*.27,r*.08,r*.07,l,"#fff3cc")}}})}function Gl(n,t){return Io(256,160,e=>{for(let i=0;i<100;i++){const s=n(15,241),r=n(30,127)+(s-128)**2*.0027;e.fillStyle="#558b66",e.fillRect(s-1.5,r,3,166-r),qe(e,s,r,10,22,n(-1.25,1.25),["#559872","#72b775","#7ac898","#9fce70"][i%4]),qe(e,s-6,r+23,7,15,-1.1,"#427d53"),qe(e,s+6,r+33,8,17,.85,"#9dc65d")}for(let i=0;i<27;i++){const s=n(20,236),r=n(20,97)+(s-128)**2*.0027,o=n(6,18);t?(Zn(e,s,r+2,o,s,"#c42e60"),Zn(e,s,r,o,s,i%2?"#ff4990":"#ff7895"),Zn(e,s,r-2,o*.69,s+.6,"#ffbbbc","#d63262")):Zn(e,s,r,o*.88,s,i%2?"#ffdf67":"#fffdf0","#e99747")}})}function Ng(n,t){return Io(2048,2048,e=>{e.setTransform(64,0,0,64,1024,1024),e.fillStyle="#91c480",e.fillRect(-16,-16,32,32);for(let c=0;c<11e3;c++){const l=c%6?n(.01,.085):n(.4,.9);qe(e,n(-16,16),n(-16,16),l,l*.49,n(-1,1),c%3?"#d6ec931a":"#2f957820")}for(let c=0;c<4400;c++){const l=n(-14,14),h=n(-15,15);c%23===0?Zn(e,l,h,n(.04,.1),l,"#ffffec"):qe(e,l,h,.025,n(.04,.1),n(-.75,.75),c%2?"#639e65":"#c3dc77")}function s(){e.beginPath(),e.rect(-2.8,-16,5.6,32),e.moveTo(6.45,-3),e.arc(0,-3,6.45,0,Ln),e.rect(-16,-4.36,32,2.72),e.moveTo(3.68,8),e.arc(0,8,3.68,0,Ln),e.rect(-16,6.85,32,2.3)}e.save(),s(),e.clip(),e.fillStyle="#c99fa0",e.fillRect(-16,-16,32,32),e.lineJoin="round";const r=.8;for(let c=-21;c<21;c++)for(let l=-21;l<21;l++){const h=r*(l+.5*(c&1)),u=r*c;e.fillStyle="#fff4dd",e.fillRect(h+.009,u+.009,r-.018,r-.018),e.fillStyle=["#ffe6cf","#f1cebb","#f4d7bd","#fce1c6","#ffebd9","#ffdfce"][Math.floor(n(0,6))],e.fillRect(h+.025,u+.03,r-.05,r-.047)}for(const c of[-1,1])for(const[l,h]of[[.26,"#a3626d"],[.22,"#fdd68d"],[.15,"#af6d79"],[.06,"#ef9c85"]])e.fillStyle=h,e.fillRect(2.6*c-l/2,-15,l,30),e.fillRect(-16,-3+1.18*c-l/2,32,l),e.fillRect(-16,8+.99*c-l/2,32,l);function o(c,l,h){e.save(),e.translate(0,c);for(let p=0;p<h;p++)e.rotate(Ln/h),e.beginPath(),e.moveTo(0,0),e.arc(0,0,l,-.004,Ln/h),e.fillStyle=p%2?"#fff0d2":"#ffe5ce",e.fill(),e.lineWidth=.014,e.strokeStyle="#d6ad98",e.stroke();const u=(p,d,_)=>{e.beginPath(),e.arc(0,0,p,0,Ln),e.lineWidth=d,e.strokeStyle=_,e.stroke()};for(let p=l-.4;p>1;p-=.84)u(p,.023,"#cca792"),u(p+.018,.016,"#fffaf0");u(l-.22,.42,"#ae6d7b"),u(l-.22,.35,"#ffd994"),u(l-.22,.27,"#d7898b"),u(l-.22,.18,"#bd707e"),u(l-.6,.055,"#e1a691"),u(l-.7,.028,"#ffd577");for(let p=0;p<h;p++)e.rotate(Ln/h),e.fillStyle="#ffe8a5",e.beginPath(),e.moveTo(l-.37,0),e.lineTo(l-.22,.21),e.lineTo(l-.07,0),e.lineTo(l-.22,-.21),e.fill(),p%2===0&&Zn(e,l-.53,0,.16,Math.PI,"#f4a497");e.restore()}o(8,3.68,24),o(-3,6.45,40);for(let c=0;c<16e3;c++)qe(e,n(-16,16),n(-16,16),n(.008,.04),.012,.15,"#bf7c7625");e.restore();function a(c,l,h,u){const p=e.createRadialGradient(c,l,0,c,l,h);p.addColorStop(0,"rgba(81,36,82,"+u+")"),p.addColorStop(1,"rgba(81,36,82,0)"),e.fillStyle=p,e.fillRect(c-h,l-h,h*2,h*2)}a(0,-3,3.8,.85);for(const[c,l]of t){a(c,l,3.7,.44),a(c,l,1.15,.55);for(let h=0;h<90;h++)a(c+n(-2.3,3.2),l+n(-3.2,2.3),n(.13,.7),.13)}for(let c=0;c<4200;c++){const[l,h]=t[c%t.length],u=c%3?l+n(-4,4):n(-12,12),p=c%3?h+n(-4,4):n(-13,13),d=n(0,Ln),_=n(.023,.067);qe(e,u,p+.014,_,_*.59,d,"#af526a60"),qe(e,u,p,_,_*.59,d,["#ff9ec5","#fff8fc","#ffbbd6"][c%3])}})}function Fg(n){return Io(2048,1024,t=>{const e=t.createLinearGradient(0,0,0,552);for(const[i,s]of[[0,"#3868cf"],[.58,"#55a8fc"],[.78,"#82d3ff"],[.94,"#fff4ed"],[1,"#f5d0e2"]])e.addColorStop(i,s);t.fillStyle=e,t.fillRect(0,0,2048,1024);for(let i=0;i<140;i++){const s=n(0,2048),r=n(188,448),o=n(22,128);for(const a of[s,s-2048,s+2048])qe(t,a,r,o,n(.5,2.6),-.018,"#fffaf550")}for(let i=0;i<18;i++){const s=n(0,2048),r=n(384,510),o=n(.45,1.08);for(let a=0;a<35;a++){const c=n(-76,76),l=4+(.3+.7*Ps(c/50))*n(4,32),h=n(-9,12)-l*.5;for(const u of[s,s+2048,s-2048])qe(t,u+c*o,r+h*o+5,l*1.31*o,l*o,0,"#eadff4aa"),qe(t,u+c*o,r+h*o,l*1.36*o,l*o,0,"#fffef4de")}}})}const{PI:Ke,sin:he,cos:le,abs:ii}=Math,$i=Ke*2;function ja(){let n=58393;return(t,e)=>(n=Math.imul(1664525,n)+1013904223>>>0,t+(e-t)*n/4294967296)}function Og(n){const t=ja(),e=new Map,i=new oe,s=new Se,r=new Nh,o=new Ih({specular:16768410,shininess:28}),a=new Nn,c=new Ei,l=new yi(1,8,5),h=new Map,u=new F(0,1,0),p=new F,d=new $n,_=[];function g(w,S,T,v,y,A,U,O,L=0,I=r){const B=I.id+":"+w.id;e.has(B)||e.set(B,{geo:w,mat:I,items:[]});const V=e.get(B);s.position.set(S,T,v),s.scale.set(y,A,U),typeof L=="number"?s.rotation.set(0,L,0):L.isQuaternion?s.quaternion.copy(L):s.rotation.copy(L),s.updateMatrix(),V.items.push([s.matrix.clone().premultiply(i),new Ot(O)])}function m(...w){g(c,...w)}function f(w,S,T,v,y,A,U=1,O=1){g(l,w,S,T,v,v*U,v*O,y,0,A)}function M(w,S=12){const T=w+":"+S;return h.has(T)||h.set(T,new wr(w,1,1,S)),h.get(T)}function x(w,S,T,v,y,A,U=1,O=12,L=r){g(M(U,O),w,S,T,v,y,v,A,0,L)}function E(w,S,T,v,y,A=6,U=r){p.set(S[0]-w[0],S[1]-w[1],S[2]-w[2]);const O=p.length();d.setFromUnitVectors(u,p.normalize()),g(M(v,A),(w[0]+S[0])/2,(w[1]+S[1])/2,(w[2]+S[2])/2,T,O,T,y,d,U)}function P(){for(const{geo:w,mat:S,items:T}of e.values()){const v=new ka(w,S,T.length);T.forEach(([y,A],U)=>{v.setMatrixAt(U,y),v.setColorAt(U,A)}),v.receiveShadow=!S.isMeshBasicMaterial,v.castShadow=S===r||S===o,n.add(v)}e.clear()}return{rand:t,stamp:g,box:m,ball:f,drum:x,limb:E,lit:a,gold:o,stone:r,finish:P,obstacles:_,frame:i}}function Bg(n,{rand:t,stamp:e,lit:i}){n.background=new Ot(16771815),n.fog=new Ha(16771565,11,53);const s=new Ee(new yi(49,48,28),new Nn({map:Fg(ja()),side:Ye,fog:!1,depthWrite:!1}));s.renderOrder=10,n.add(s);const r=new yi(1,10,6);for(let o=0;o<36;o++){const a=o*$i/36,c=t(35,42);e(r,le(a)*c,-4,he(a)*c,t(6,13),t(6,12),t(5,11),[8631508,9024196,9621452,8834494][o%4],a,i)}return s}function zg(n,t){const{rand:e,stamp:i,drum:s,limb:r,box:o,ball:a,lit:c,gold:l,obstacles:h}=t,u=[];for(const v of[-1,1]){for(const y of[-10.4,-5.2,.85,5.7,11.65])u.push([v*e(7.15,7.75),y+e(-.33,.33)]);for(let y=0;y<4;y++)u.push([v*e(13.4,15.1),-11+y*7.3]);for(const y of[3.4,9.5])u.push([y*v,15.7])}const p=new Ee(new Gs(32,32),new Nh({map:Ng(e,u)}));p.rotation.x=-Ke/2,p.receiveShadow=!0,n.add(p);const d=new Ee(new Tr(51,48),new Nn({color:9090197}));d.rotation.x=-Ke/2,d.position.y=-.15,n.add(d);const _=new Gs;function g(v){const y=new Nn({map:v,alphaTest:.43});return y.onBeforeCompile=A=>{A.vertexShader=A.vertexShader.replace("#include <project_vertex>",`
        vec4 center = modelViewMatrix * instanceMatrix[3];
        vec2 scale = vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz));
        float turn = instanceMatrix[0].y * .6 / scale.x;
        vec2 rot = vec2(cos(turn), sin(turn));
        vec4 mvPosition = center;
        mvPosition.xy += mat2(rot.x,rot.y,-rot.y,rot.x) * (position.xy * scale);
        gl_Position = projectionMatrix * mvPosition;
      `)},y}const m=g(Ig(e)),f=g(Gl(e,!0)),M=g(Gl(e,!1)),x=[6831699,8475749,7948380,7029329],E=new Uo(1,0);function P(v,y,A,U,O){i(E,v,y,A,U*.62,U*.3,U*.57,16749245,O);const L=U<1.06||ii(v)>11||A>14?9:14;for(let I=0;I<L;I++){const B=2.4*I,V=2*I/(L-1)-1,H=Math.sqrt(1-V*V),W=U*e(.64,1.26),$=new Xe(e(-.7,.7)-V*.65,Ke/2-B,e(-1,1),"YXZ"),X=V+e(-.4,.4)+(he(B)-le(B))*.23;i(_,v+le(B)*U*.71*H,y+V*U*.42,A+he(B)*U*.71*H,W,W*.83,1,X>.38?16776698:X>-.1?16771318:X>-.67?16759508:15175868,$,m)}}function w(v,y,A){const U=x[A%4],O=-Math.sign(v),L=e(.88,1.14),I=[v+e(-.28,.28),e(1.03,1.37),y+e(-.27,.27)],B=[v+.49*O,e(2.16,2.55),y+e(-.27,.27)];r([v,0,y],I,.39,.67,U,9),i(E,...I,.302,.36,.302,U),i(E,...B,.258,.28,.258,U),r(I,B,.28,.83,U,9);for(let H=0;H<6;H++){const W=H*Ke/3;r([v,.48,y],[v+le(W)*.78,0,y+he(W)*.78],.22,.08,U)}for(let H=0;H<7;H++){const W=H*2.4+A*.23,$=H===6?.33:e(1.35,2.37)*L,X=v+O*.82+le(W)*$,rt=y+he(W)*$,G=(H===6?6.27:e(4.05,5.49))*L,q=[X*.5+B[0]*.5+e(-.3,.3),(G+B[1])/2-.3,rt*.5+y*.5],st=[X,G,rt];r(B,q,.165,.67,U),i(E,...q,.12,.131,.12,U),r(q,st,.115,.18,U);const K=[X+le(W-.8),G-e(.44,.9),rt+he(W-.8)];if(r(q,K,.073,.18,U),ii(v)<8&&y<14){const[ut,gt,_t]=q,yt=[ut+.45*he(W*3),gt+.26,_t+.4*le(W*3)];r(q,yt,.046,.18,U),i(_,...yt,.42,.36,1,16760539,1+H*2.4,m),i(_,...yt,.47,.34,1,16763621,2.5+H*2.4,m)}P(X,G,rt,e(1.25,1.87)*L,H),ii(v)<8&&y<14&&P(...K,e(.61,1.05),H)}ii(v)<12&&y<13&&h.push({x:v,z:y,r:.49})}u.forEach(([v,y],A)=>w(v,y,A));function S(v,y,A,U,O,L=1){const I=Math.ceil(U*11);i(E,v,y+.06,A,U*.96,.34*L,U*.96,5542241,v),i(_,v,y+.343*L,A,U*1.96,.68*L,1,16776698,v,O);for(let B=0;B<I;B++){const V=$i*B/I,H=e(.7,1.2)*L,W=H*.68,$=U*e(.65,.98);i(_,v+le(V)*$,y+W*.46,A+he(V)*$,H,W,1,B%3?16777215:16046842,new Xe(-.23,Ke/2-V,e(-.18,.18),"YXZ"),O)}}for(const[v,y]of u)S(v,.015,y,.92,v*y>0?f:M,1.19);for(const v of[-1,1]){for(let y=0;y<34;y++){const A=-12+y*.75;if(ii(A+3)<1.67||ii(A-8)<1.48)continue;const U=ii(A+3)<6.45?Math.sqrt(6.45**2-(A+3)**2):0,O=Math.max(2.95,U,3.12+le(A*.8)*.2,A>0&&A<3.8?6.25-A*.16:0);S(v*(O+.47),.01,A,.43,y%5<3?f:M,.86),S(v*11.74,.01,A,.56,y%4?M:f,1.21)}for(let y=0;y<8;y++)S(v*(3.6+y),.01,-11.7,.62,f,1.1),S(v*(3.6+y),.01,12.8,.62,M,1.15)}function T(v,y){s(v,.11,y,.26,.22,16180693),s(v,.285,y,.21,.16,14393440,.7,12,l),s(v,1.24,y,.089,1.94,5455960,.62);for(const A of[.48,1.8,2.06,2.77])s(v,A,y,.107,.072,15840092,1,12,l);s(v,2.18,y,.125,.22,5650768,2.3,6),s(v,2.48,y,.221,.48,16775100,1.14,6,c),s(v,2.82,y,.318,.28,7358315,.18,6);for(let A=0;A<6;A++){const U=A*$i/6;r([v+he(U)*.22,2.24,y+le(U)*.22],[v+he(U)*.265,2.73,y+le(U)*.265],.019,1,9921357)}a(v,3,y,.074,16763246,l,1.5),h.push({x:v,z:y,r:.235})}for(const v of[-1,1]){for(const[y,A]of[[4.1,-9.65],[6.96,-1.23],[4.1,6.34],[4.1,10.14]])T(y*v,A);for(const y of[3.38,-8.05]){const A=9.52*v;for(let U=0;U<5;U++)o(A+.141*(U-2),.47,y,.128,.072,2.18,13007204),U<4&&o(A+v*(.3+.035*U),.645+U*.15,y,.069,.135,2.18,11891034);for(const U of[-1,1]){o(A,.368,y+U*.91,.78,.105,.081,5455961),o(A+v*.33,.765,y+U*.91,.07,.82,.072,5455961),o(A,.77,y+U*.91,.72,.073,.1,16760176,0,l);for(const O of[-1,1])o(A+O*.278,.38,y+U*.91,.062,.76,.062,5455961)}for(const U of[-.72,0,.72])h.push({x:A,z:y+U,r:.42})}}}function Gg({box:n,stamp:t,drum:e,ball:i,gold:s,lit:r,frame:o}){o.makeScale(.78,.72,.78).setPosition(0,.92,-6.96);const a=16772822,c=14922140,l=12802693,h=16763748,u=new Mi;u.moveTo(-.5,0),u.lineTo(-.5,.68),u.quadraticCurveTo(-.5,.91,0,1),u.quadraticCurveTo(.5,.91,.5,.68),u.lineTo(.5,0),u.closePath();const p=new Mr(u,5);function d(S,T,v,y,A,U=0){const O=he(U),L=le(U);t(p,S,T-.042,v,y+.23,A+.22,1,c,U),t(p,S+O*.021,T,v+L*.021,y+.14,A+.13,1,16776923,U),t(p,S+O*.042,T+.02,v+L*.042,y,A,1,4878754,U),n(S+O*.051,T+.46*A,v+L*.051,.048,A*.91,.04,16766870,U),n(S+O*.051,T+.64*A,v+L*.051,y,.05,.04,16766870,U),n(S,T-.032,v,y+.34,.118,.28,a,U)}function _(S,T,v,y,A,U,O){e(S,v/2,T,y,v,a,1,18);for(const I of[.53,v-2.8,v-.58,v-.08])e(S,I,T,y*1.08,.19,c,1,18),e(S,I+.105,T,y*1.12,.11,a,1,18);if(y>1.3)for(const I of[-1.03,0,1.03])d(S+he(I)*y,v-2.35,T+le(I)*y,y*.34,1.41,I),v>6.2&&d(S+he(I)*y,v-5.25,T+le(I)*y,y*.33,1.55,I);else d(S,v-2.24,T+y,.33,1.32);e(S,v+.07,T,y*1.22,.16,h,1,18,s),e(S,v+A*.158,T,y*1.24,A*.268,U,.59,18),e(S,v+A*.63,T,y*.785,A*.78,U,.031,18),e(S,v+A*.28,T,y*.8,.076,h,1,18,s),e(S,v+A*.84,T,y*.221,.071,h,1,18,s);const L=v+A;if(i(S,L,T,.158,h,s,1.18),e(S,L+.37,T,.047,.79,h,.15,7,s),O){const I=Math.min(y,1.55);e(S,L+.46*I,T,.037,.92*I,11955284),t(m,S,L+.888*I,T,I,I,I,16729721,0,r)}}const g=new Mi;g.moveTo(0,0),g.lineTo(.44,.03),g.lineTo(.74,-.066),g.lineTo(1.36,-.038),g.lineTo(1.04,-.245),g.lineTo(1.27,-.45),g.lineTo(.73,-.52),g.lineTo(.35,-.41),g.lineTo(0,-.45);const m=new Mr(g);n(0,3.32,-21,22,6.65,4.2,16767956),n(0,6.58,-21,22.46,.34,4.46,a),n(0,6.87,-21,21.5,.35,4.23,9074861),n(0,5.5,-19.8,5,11,4,16771802),n(0,10.98,-19.8,5.42,.32,4.44,c),n(0,11.18,-19.8,5.44,.132,4.46,h,0,s);for(let S=-8;S<=8;S++)n(S*1.25,7.15,-19,.68,.87,.42,a);_(0,-21.35,11.35,2.04,4.74,6444180,!0);for(const S of[-1,1]){_(S*2.38,-18.98,9.96,.91,3.84,10700154,!1),_(S*5.38,-20.46,8.64,1.82,4.71,6448812,!0),_(S*8.1,-22.5,7.86,1.07,3.14,10110589,!1),_(S*10.64,-19.7,6.45,1.42,3.55,5461133,!0),_(S*3.36,-15.61,4.18,1.3,2.48,9458061,!1);for(let T=0;T<4;T++)d((T*1.51+3.43)*S,3.6,-18.86,.63,1.98),n(S*(2.85+T*1.51),3.11,-18.82,.32,6.2,.36,a);for(const T of[1.1,1.64])d(S*T*.73,5.17,-17.75,.25,1.01);n(S*1.63,3.04,-17.65,.34,6.08,.45,c),n(S*1.63,6.12,-17.65,.51,.22,.56,h,0,s),n(S*1.63,3.8,-17.376,.52,3.19,.025,l),n(S*1.63,3.85,-17.333,.224,.224,.022,h,new Xe(0,0,Ke/4),s)}t(p,0,0,-17.74,3.02,5.01,1,h),t(p,0,0,-17.69,2.72,4.89,1,6895441);for(let S=-5;S<=5;S++){const T=4.73-ii(S)*.15;n(S*.237,T/2,-17.65,.22,T,.061,11297634)}for(const S of[-1,1]){for(const T of[.42,2.81,3.67]){n(S*.676,T,-17.586,1.21,.106,.08,5846100);for(let v=0;v<3;v++)i(S*(.25+v*.4),T,-17.512,.041,h,s)}i(.32*S,1.64,-17.516,.143,h,s),n(.32*S,1.64,-17.548,.271,.271,.06,5846100,new Xe(0,0,Ke/4))}const f=new Tr(1,40);for(const[S,T,v]of[[1.39,-17.78,l],[1.28,-17.76,h],[1.13,-17.74,6313337],[1.05,-17.72,16773065]])t(f,0,9.28,T,S,S,1,v);for(let S=0;S<12;S++){const T=S*$i/12;n(he(T)*.891,9.28+le(T)*.891,-17.69,.074,.2,.033,11757911,new Xe(0,0,-T))}n(.27,9.52,-17.64,.071,.85,.036,4730197,new Xe(0,0,-.84)),n(-.14,9.47,-17.63,.09,.54,.036,4730197,new Xe(0,0,.65)),i(0,9.28,-17.57,.117,h,s),o.identity(),n(0,.35,-22,18,1.12,6,12290202),n(0,.835,-22,18.38,.183,6.4,a);for(let S=0;S<8;S++){const T=(8-S)*.115;n(0,T/2,-18.67+S*.39,4.29,T,.4,c),n(0,T-.035,-18.67+S*.39,4.3,.075,.438,a)}function M(S,T,v,y,A){const U=O=>[S+O*le(v),T-O*he(v)];for(let O=-y;O<=y;O++){if(A&&O===0)continue;const[L,I]=U(O*2.64);if(n(L,.82,I,.49,1.64,.49,a),n(L,1.62,I,.63,.13,.63,c),n(L,1.731,I,.58,.146,.58,a),i(L,1.96,I,.174,h,s,1.34),O===y||A&&O===-1)continue;const[B,V]=U((O+.5)*2.64);n(B,.289,V,2.65,.58,.4,16109506,v),n(B,.608,V,2.65,.097,.478,a,v);for(const H of[.79,1.36])n(B,H,V,2.66,.054,.065,6705521,v);for(let H=0;H<7;H++){const[W,$]=U(O*2.64+.42+H*.3);n(W,1.01,$,.043,.94,.043,6441825),e(W,1.555,$,.061,.15,h,.04,4,s)}}}M(0,-12.68,0,5,!0),M(0,13.65,0,5,!1),M(-12.68,.5,Ke/2,5,!1),M(12.68,.5,Ke/2,5,!1);const x=ja(),E=new qa([new ft(.44,-.5),new ft(1,-.3),new ft(.8,.054),new ft(.45,.329),new ft(.08,.496),new ft(0,.5)],6),P=new Ya(1,1,4),w=new Ei;for(let S=0;S<62;S++){const T=(S/62+.5)*$i,v=he(T),y=le(T);if(y<-.92)continue;const A=x(28,33),U=x(1.8,3.5),O=x(1.34,3.82);t(w,v*A,O/2-.17,y*A,U,O,U*.8,[16767932,16102822,16772055][S%3],T,r),t(P,v*A,O+.66,y*A,U*.78,1.68,U*.78,[7757709,13074586,7641002][S%3],T+Ke/4,r);for(const L of[-1,0,1]){const I=L*U*.26;t(w,v*(A-U*.4)+y*I,O-.91,y*(A-U*.4)-v*I,.31,.68,.09,6642304,T,r)}for(let L=0;L<3;L++){const I=T+.027*L,B=x(17,22),V=x(1.6,3.85);t(E,he(I)*B,V/2-.32,le(I)*B,.958,V,.958,[8109217,7518362,11522447][L],I)}}for(const S of[-1,1]){for(let T=0;T<6;T++){const v=S*(2.74+.98*T),y=T%3===0?2.35:1.26;t(E,v,y/2,-18.12,.64,y,.64,T%2?5805184:8500342)}for(let T=0;T<4;T++){const v=.21*(4-T);n(S*2.28,v/2,-18.47+T*.8,.39,v,.81,a),n(S*2.28,v,-18.47+T*.8,.43,.084,.82,c)}}}function Hg(n,t){const{stamp:e,drum:i,ball:s,gold:r,obstacles:o}=t,a=16772053,c=16761948,l=12225167;o.push({x:0,z:-3,r:2.45});function h(S,T,v,y,A=1){i(0,T+v/2,-3,S,v,y,A,48,y===c?r:void 0)}h(2.45,0,.096,l),h(2.43,.096,.097,a,.97),h(2.35,.19,.046,c),h(2.29,.236,.31,15911358),h(2.34,.546,.055,c),h(2.4,.6,.117,a);const u=new Wi(1,.056,8,48),p=new Xe(Ke/2,0,0);e(u,0,.719,-3,2.253,2.253,1.62,a,p);for(let S=0;S<32;S++){const T=$i*S/32,v=new Xe(0,T,Ke/4,"YXZ");t.box(he(T)*2.28,.376,-3+le(T)*2.28,.174,.174,.06,c,v,r),t.box(he(T)*2.316,.376,-3+le(T)*2.316,.114,.114,.02,S%2?12146037:4962999,v,r)}h(.75,.7,.225,a,.67),h(.562,.916,.075,c),h(.47,.99,.885,a,.73),h(.42,1.58,.09,c),h(.47,1.66,.34,a,2.32),h(1.107,1.98,.074,c),h(1.15,2.05,.13,a),e(u,0,2.184,-3,1.08,1.08,.89,c,p,r),h(.435,2.18,.142,a,.79),h(.278,2.31,.235,c,.47);const d=new Mi;d.moveTo(0,.58),d.bezierCurveTo(-.2,.86,-.56,.69,-.4,.385),d.quadraticCurveTo(-.32,.23,0,0),d.quadraticCurveTo(.32,.23,.4,.385),d.bezierCurveTo(.56,.69,.2,.86,0,.58);const _=new Lo(d,{depth:.12,bevelSegments:2,bevelThickness:.062,bevelSize:.054,curveSegments:11});e(_,0,2.56,-3.06,1,1,1,c,-.12,r),e(_,0,2.62,-3.095,.79,.79,1.56,15024758,-.12,r),s(-.15,3.09,-2.828,.053,16774898,t.lit,1.31);const g={value:0},m=new xi({uniforms:{t:g},vertexShader:`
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
      }`}),f=new Tr(1,56);for(const[S,T]of[[2.18,.732],[1.035,2.195]])e(f,0,T,-3,S,S,S,16777215,new Xe(-Ke/2,0,0),m);const M=new Ih({color:7857663,emissive:4360620,shininess:36,specular:13434879}),x=[];for(let S=0;S<2;S++){const T=S?[[.27,2.319,0],[1.1,3.21,0],[1.912,.729,0]]:[[1.02,2.183,0],[1.45,2.37,0],[1.6,.729,0]],v=new Xa(...T.map(U=>new F(...U))),y=new Ar(v,22,S?.029:.046,6,!1),A=S?8:12;for(let U=0;U<A;U++){const O=U*$i/A+(S?.35:.18);e(y,0,0,-3,1,1,1,16777215,O,M),x.push({curve:v,a:O,x:le(O),z:-he(O),rate:1.02+S*.33}),s(T[2][0]*le(O),.74,-3-T[2][0]*he(O),.116,12779518,t.lit,.32)}}const E=new ka(new Uo(1,0),new Nn({color:14876671}),x.length*8);E.instanceMatrix.setUsage(rh),n.add(E);const P=new Se,w=new F;return S=>{g.value=S,x.forEach((T,v)=>{for(let y=0;y<8;y++){const A=(S*T.rate+y*.125+v*.611)%1;if(T.curve.getPoint(A,w),y<5){P.position.set(T.x*w.x,w.y,-3+T.z*w.x);const U=he(T.a*5.12+y*8.7);P.position.x-=T.z*U*.084,P.position.y+=U*.042,P.position.z+=T.x*U*.084,P.scale.set(.021,.048,.021)}else{T.curve.getPoint(1,w);const U=he(v*17+y*7.6)*A*.26;P.position.set(T.x*w.x+U,.746+A*(1-A)*(v%3+.92)*.48,-3+T.z*w.x-.5*U),P.scale.setScalar(.031*(1.3-A))}P.updateMatrix(),E.setMatrixAt(v*8+y,P.matrix)}}),E.instanceMatrix.needsUpdate=!0}}function kg(n,t){const e=new ve;e.setAttribute("position",new Wt([0,-.28,0,.55,.04,0,.4,.13,.64,.14,.2,.92,0,.18,.68,-.18,.2,.95,-.48,.14,.69,-.54,.04,-.13,0,-.09,-.84],3));const i=[];for(let c=1;c<9;c++)i.push(0,c,c%8+1);e.setIndex(i);const s=470,r=new ka(e,new Nn({side:We}),s);r.instanceMatrix.setUsage(rh),r.frustumCulled=!1,n.add(r);const o=new Se,a=[];for(let c=0;c<s;c++)a.push([t(-13,13),t(-14,14),t(0,8),t(.37,.86),t(.027,.075)]),r.setColorAt(c,new Ot([16772345,16757200,16747959,16767194][c%4]));return(c,l)=>{for(let h=0;h<s;h++){const[u,p,d,_,g]=a[h],m=c*_,f=8-(m+d)%8;o.position.set(u+.73*he(m+h)+1.05*le(m*.55+p),f,p+.91*le(m+h)),o.rotation.set(d+m*2.7,3*m+u,d+2.1*m);const M=l?oh.smoothstep(o.position.distanceTo(l.position),.75,2.85):1;o.scale.setScalar(g*M*Math.min(1,f*4,(8-f)*4)),o.updateMatrix(),r.setMatrixAt(h,o.matrix)}r.instanceMatrix.needsUpdate=!0}}function Vg(n){const t=Og(n),e=Bg(n,t);zg(n,t),Gg(t);const i=Hg(n,t),s=kg(n,t.rand);return t.finish(),{obstacles:t.obstacles,update(r,o,a){a&&e.position.copy(a.position),i(r),s(r,a)}}}function Wg(n){const t=new Mi;t.moveTo(0,-.9),t.bezierCurveTo(-.22,-.65,-1,.01,-.94,.46),t.bezierCurveTo(-.88,1.02,-.24,1.07,0,.54),t.bezierCurveTo(.24,1.07,.88,1.02,.94,.46),t.bezierCurveTo(1,.01,.22,-.65,0,-.9);const e=new Mi;e.moveTo(0,1.3);for(let c=1;c<=8;c++){const l=c*Math.PI/4,h=c%2?.31:1;e.lineTo(.87*h*Math.sin(l),1.3*h*Math.cos(l))}const i=new Si({color:16761666,emissive:9916685,roughness:.41}),s=new Si({color:16524122,emissive:8917305,roughness:.3}),r=[t,e].map(c=>new Lo(c,{depth:.16,bevelThickness:.12,bevelSize:.09,bevelSegments:2,curveSegments:9})),o=new Dn,a=Array.from({length:16},(c,l)=>{const h=new Ee(r[l%2],l%2?i:s);return o.add(h),h});return n.add(o),(c,l,h,u,p,d)=>{const _=h==="end",g=h==="menu",m=h==="reply";o.visible=_||g||m,o.visible&&(o.position.lerpVectors(c,l,.5),o.rotation.y=u,a.forEach((f,M)=>{const x=M%2===0,E=(M>>1)%2?-1:1,P=g?4.9:_?3.75:2.3,w=(p/P+M*.381)%1;if(f.visible=(d||!x)&&(_||M<8)&&(!m||p<P),!f.visible)return;const S=.79+.24*(.5+.5*Math.sin(M*11+3*w))+w*.12,T=(x?.049:.028)*Math.sin(w*Math.PI)*(m?Math.min(p*4,1,(P-p)*3):1);f.scale.setScalar(T),f.position.set(E*S,.94+w*1.35,.015+Math.sin(M*.37)*.12),f.rotation.set(-.19,.4*Math.sin(p*2+M),x?E*(.32+.22*Math.sin(M+p)):p*1.1)}))}}const Ki=[{title:"城门口的惯犯",place:"樱花大道",ask:"站住！这个月你已经路过本王的城堡三十二次了。今天又想干什么？",opts:[["我只是路过，顺便路过你的心。",5,8,"那你走慢点。上次路过得太快，本王还没来得及……收过路费。","pose","shy"],["听说这里有 Wi-Fi，我来蹭网。",0,18,"密码是「离我远点」，全小写。……哎！站近点，外面信号差。","smug","glasses"],["想看一下王冠，淘宝同款吗？",-4,25,"对，买一送一。下单三年了，今天才把你这个赠品送到。","shock","grin"]]},{title:"耳朵的秘密",place:"花径转角",ask:"盯着本王的耳朵看了一路。你那颗心，隔着三棵树都听得见。",opts:[["我可以把心跳调成蓝牙模式。",7,5,"不许配对其他设备。……上面写着「连接成功」，你别乱按。","smug","love"],["像两片尊贵的薯片。",-2,16,"你凑这么近，是想听海，还是想听本王嚼碎你的年终奖？","laugh","cold"],["我能摸一下吗？就一下！",2,22,"不行。……手伸出来，掌心朝上。是我的耳朵想碰你。","shy","shy"]]},{title:"暖气的阴谋",place:"东侧花廊",ask:"本王从不脸红。刚才只是城堡的暖气开太大了。对，露天的也开了。",opts:[["把空调调成「心动制冷」。",8,7,"遥控器给我。你刚才按的是「送风」，怎么把手也送过来了？","wave","shy"],["你脸红得像熟透的番茄。",-5,20,"厨房！今晚加一道番茄炒蛋。番茄在这儿，笨蛋也在这儿。","shock","grin"],["遵命，陛下。臣先跪为敬。",3,12,"平身！……你先别起来。管家！把订婚用的地毯撤了，谁让你铺的！","bow","shock"]]},{title:"落水考验",place:"许愿喷泉",ask:"认真回答。我跟王冠一起掉水里，你先捞谁？",opts:[["先救你，因为王冠会游泳。",9,4,"它不会。……但本王会。练了三年，就等你跳下来，换我把你捞走。","pose","love"],["先救王冠，毕竟它比较贵。",-8,10,"恭喜，你和它很般配。婚礼就在水底办，我负责往里扔硬币。","collar","cold"],["我先拍照发朋友圈。",-3,30,"记得选双人合照。三、二、一……你也给本王下来吧！","shock","laugh"]]},{title:"最后的告白",place:"城堡台阶",ask:"最后一个问题。把王冠摘下来，城堡也搬走……你喜欢的是本王，还是本王的王位？",opts:[["喜欢你。王位可以留给我们的猫。",12,3,"我们的……猫？本王没同意啊。……橘的吧，显得富贵。","shy","love"],["王位。你可以坐我旁边。",-10,12,"行。王位刚送去翻修。你先在旁边扎个马步，本王坐哪儿你知道吧？","collar","glasses"],["我喜欢你头上的 Wi-Fi 信号。",-2,28,"很好。即日起更改密码。大写的「滚」，后面加五百二十个感叹号。","laugh","grin"]]}],No=[{name:"王冠共享协议",kind:"真爱",hint:"好感至少 32，精神污染低于 65",mood:["shy","love"],body:"天王踮起脚，把王冠往他头上一扣。「从今天起，你就是本王唯一认可的麻烦。」刀疤男难得没接话。他正忙着把两个人牵着的手，偷偷换成十指相扣。"},{name:"本王才没有喜欢你",kind:"傲娇",hint:"好感 12～31，精神污染低于 65",mood:["smug","shy"],body:"「只是暂时允许你留下。」她说。刀疤男低头看见，王座旁的小凳子上刻着自己的名字。下面还有一行小字，「暂时，期限九十九年」。"},{name:"请勿靠近王室",kind:"普通",hint:"好感低于 12，精神污染低于 65",mood:["collar","cold"],body:"刀疤男被封为「王国一级噪音源」，礼送出城。他对着禁入告示整理领口，发现背面有一行熟悉的字迹。「下次走侧门。别嚷嚷。」"},{name:"精神污染统治世界",kind:"隐藏",hint:"把精神污染推到 65 或以上",mood:["laugh","grin"],body:"这场告白最终发展成了双人脱口秀。天王负责捧哏，刀疤男负责冷场。第二天王国取消供暖，全靠臣民跺脚取暖。两人巡演的第一站叫「蜜月」。"}],Hl=n=>Math.min(100,Math.max(0,n));function Ja(n,t){return n>=32&&t<65?0:t>=65?3:n<12?2:1}function Xg(){return{answers:[],used:!1,stage:"walk"}}function qg(n){return!!n&&Array.isArray(n.answers)&&n.answers.length<=5&&n.answers.every(t=>Number.isInteger(t)&&t>=0&&t<3)&&typeof n.used=="boolean"&&(n.stage==="reply"?n.answers.length>0:["walk","ask"].includes(n.stage)&&n.answers.length<5)}function $a(n){let t=0,e=0;return n.forEach((i,s)=>{const[,r,o]=Ki[s].opts[i];t=Hl(t+r),e=Hl(e+o)}),{affection:t,chaos:e,ending:No[Ja(t,e)].name}}function Yg(n,t){return n.stage!=="ask"||n.answers.length>=Ki.length||![0,1,2].includes(t)?!1:(n.stage="reply",n.answers.push(t),!0)}function Zg(n){return!n.answers.length||n.used||n.stage==="end"?!1:(n.answers.pop(),n.used=!0,n.stage="ask",!0)}function jg(n){return n.stage!=="reply"?!1:(n.stage=n.answers.length===Ki.length?"end":"walk",!0)}const{sin:je,cos:pn,atan2:Ka,abs:so,hypot:Di,min:ys,max:Wn,exp:sr,PI:Ss}=Math,{clamp:Ze,lerp:Jg}=oh,tr=(n,t,e)=>new F(n,t,e),rr=n=>Ka(je(n),pn(n)),kl=[[1.2,3.5,.1],[4.8,1.5,.35],[4.8,-3.5,-.25],[3.1,-6.6,.72],[0,-9,.07]],Ii=(n,t)=>Ka(t.x-n.x,n.z-t.z),ro=(n,t,e)=>{n.rotation.y+=rr(t-n.rotation.y)*(1-sr(-e*13))};function $g({root:n,marker:t,stick:e,stickPad:i,quality:s}){const r=new M1,o=new xn(50,1,.04,120),a=new wh({antialias:!0,alpha:!1,powerPreference:"high-performance"});a.shadowMap.enabled=!0,a.shadowMap.type=Zl;const c=a.domElement;c.setAttribute("aria-label","樱花庭院 · 拖动转向"),n.appendChild(c);const l=new Fl(16772827,2);l.position.set(-6,12,8),l.castShadow=!0,Object.assign(l.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:.1,far:46}),l.shadow.camera.updateProjectionMatrix(),l.shadow.mapSize.set(2048,2048),l.shadow.bias=-4e-4,l.shadow.normalBias=.016;const h=new Fl(16772601,1.06);h.position.set(4,4,-7),r.add(new Q1(16774906,15975132,1.85),l,h);const u=Vg(r),p=Wg(r),d=zl(!1),_=zl(!0),g=d.root,m=_.root,f=g.position,M=m.position;r.add(g,m);const x=document.createElement("canvas");x.width=x.height=96;const E=x.getContext("2d"),P=E.createRadialGradient(48,48,0,48,48,47);P.addColorStop(0,"#53233888"),P.addColorStop(.65,"#61234544"),P.addColorStop(1,"#54243200"),E.fillStyle=P,E.fillRect(0,0,96,96);const w=new Nn({map:new Ro(x),transparent:!0,depthWrite:!1});for(const tt of[g,m]){const ct=new Ee(new Gs(1.08,.72),w);ct.rotation.x=-Ss/2,ct.position.y=.027,tt.add(ct)}const S=_.head.crown,T=S.position.clone();function v(tt){const ct=tt?d:_;S.parent!==ct.head.root&&(ct.head.root.add(S),S.position.copy(T),tt&&(S.position.y+=.012))}let y,A,U,O,L;function I(){y=innerWidth,A=innerHeight,U=y/A,O=U<=1.1,L=A<=600&&!O,o.aspect=U,a.shadowMap.enabled=s,a.setPixelRatio(ys(devicePixelRatio,s?1.85:1,Math.sqrt((s?28e5:95e4)/(y*A)))),a.setSize(y,A),o.updateProjectionMatrix()}I(),addEventListener("resize",I);const B=new Set;let V=null,H=null,W=0,$=0,X=0,rt=.25,G=3.6,q="",st=0,K=0,ut=0,gt=0,_t=tr(),yt=0,Pt=0,D=null,nt=!1,Z=null,it=0,j=0,Et=performance.now(),dt=null;function R(tt,ct){for(const vt of[d,_]){const mt=vt.head.root.getWorldPosition(tr()),At=mt.clone();if(At.y=.63,mt.project(o),At.project(o),mt.z>1||mt.z<0)continue;const Ct=Wn(55,(mt.y-At.y)*.5*A),zt=(tt-(.5+mt.x*.5)*y)/Ct,Dt=(ct-(.5-mt.y*.5)*A)/Ct;if(so(zt)<.36&&Dt>-.39&&Dt<.98)return vt}}function b(){z()&&(it=2.25)}const z=()=>!nt&&q==="walk";function ot(){z()&&(Z=Ii(f,M))}function at(){W=$=0,H=null,i.style.translate="0 0"}function et(){at(),V=null,B.clear()}addEventListener("blur",et),document.addEventListener("visibilitychange",et),addEventListener("keydown",tt=>{if(!z()||tt.metaKey||tt.altKey||tt.ctrlKey)return;const ct=tt.key.toLowerCase();["w","a","s","d","shift","arrowleft","arrowright","arrowup","arrowdown"].includes(ct)&&(tt.repeat||B.add(ct),tt.preventDefault()),ct==="f"&&!tt.repeat&&ot(),ct==="q"&&!tt.repeat&&b()}),addEventListener("keyup",tt=>B.delete(tt.key.toLowerCase())),c.addEventListener("pointerdown",tt=>{if(!nt&&q==="menu"){const ct=R(tt.clientX,tt.clientY);ct&&(dt={time:0,first:ct});return}!z()||V||(c.setPointerCapture(tt.pointerId),V={id:tt.pointerId,x:tt.clientX,y:tt.clientY,travel:0},Z=null)}),c.addEventListener("pointermove",tt=>{!z()||V?.id!==tt.pointerId||(V.travel+=Di(tt.clientX-V.x,tt.clientY-V.y),X=rr(X+(tt.clientX-V.x)*.0055),rt=Ze(rt+(tt.clientY-V.y)*.004,-.12,.91),V.x=tt.clientX,V.y=tt.clientY)}),c.addEventListener("wheel",tt=>{z()&&(G=Ze(G+tt.deltaY*.0025,2.35,5.2))},{passive:!0});function bt(tt){const ct=e.getBoundingClientRect(),vt=ct.width*.365,mt=tt.clientX-ct.left-ct.width/2,At=tt.clientY-ct.top-ct.height/2,Ct=Wn(vt,Di(mt,At));W=mt/Ct,$=-At/Ct,i.style.translate=W*vt+"px "+-$*vt+"px"}e.addEventListener("pointerdown",tt=>{!z()||H!==null||(e.setPointerCapture(tt.pointerId),H=tt.pointerId,bt(tt))}),e.addEventListener("pointermove",tt=>{tt.pointerId===H&&bt(tt)});for(const tt of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(tt,ct=>{ct.pointerId===H&&at()}),c.addEventListener(tt,ct=>{ct.pointerId===V?.id&&(tt==="pointerup"&&V.travel<9&&z()&&R(ct.clientX,ct.clientY)===d&&b(),V=null)});function St(tt,ct){D=tt,q=D?.stage||"menu",st=0,it=0,Z=null,dt=null,et();const vt=D?D.answers.length-+(q==="reply"||q==="end"):0;K=vt;const[mt,At,Ct]=kl[vt];if(j=Ct,_t.set(mt,0,At),q==="menu")f.set(-.452,0,4.54),M.set(.452,0,4.47),j=0,gt=0,g.rotation.y=.03,m.rotation.y=-.17;else if(q==="walk"){if(vt||(f.set(-1.25,0,8),M.copy(_t),m.rotation.y=Ss-Ii(M,f)),X=Ii(f,_t),rt=.245,G=3.6,ct?.length===8&&ct.every(Number.isFinite)){const[zt,Dt,ht,N,pt,xt,Rt,Lt]=ct;f.set(Ze(zt,-12,12),0,Ze(Dt,-12,13)),M.set(ht,0,N),X=pt,rt=xt,G=Rt,m.rotation.y=Lt}else if(vt&&(M.distanceTo(_t)>6.9||ct===!0)){const[zt,Dt,ht]=kl[vt-1];f.set(zt-.96*pn(ht),0,Dt+.96*je(ht)),M.copy(_t),X=Ii(f,M)}g.rotation.y=Ss-X}else if(M.copy(_t),f.set(mt-.94*pn(Ct)+.07*je(Ct),0,At+.94*je(Ct)+.07*pn(Ct)),g.rotation.y=Ct+.46,m.rotation.y=Ct-.44,q==="end"){const{affection:zt,chaos:Dt}=$a(D.answers);Pt=Ja(zt,Dt),j=.02,f.set(-.45,0,4.48),M.set(.45,0,4.4),g.rotation.y=j+.15,m.rotation.y=j-.25}v(q==="end"&&Pt===0)}function wt(tt,ct){let vt=!1;for(let mt=0;mt<2;mt++)for(const At of[...u.obstacles,{x:M.x,z:M.z,r:.25}]){const Ct=At.r+.32,zt=tt-At.x,Dt=ct-At.z,ht=Di(zt,Dt);ht<Ct&&(vt=!0,tt=At.x+(ht?zt/ht:1)*Ct,ct=At.z+(ht?Dt/ht:0)*Ct)}(vt||so(tt)>12||ct>13||ct<-12)&&(yt=.82),f.set(Ze(tt,-12,12),0,Ze(ct,-12,13))}const Ut=(...tt)=>tt.some(ct=>B.has(ct))?1:0;function Bt(tt){Z!==null&&(X+=rr(Z-X)*(1-sr(-tt*10)),so(rr(Z-X))<.02&&(Z=null),rt=Jg(rt,.245,1-sr(-tt*10)));const ct=M.distanceTo(_t),vt=ct>.01?ys(ct/tt,2.25):0;vt?(ro(m,Ss-Ii(M,_t),tt),M.lerp(_t,ys(1,vt*tt/ct))):ro(m,Ss-Ii(M,f),tt);const mt=Ut("d","arrowright")-Ut("a","arrowleft")+W,At=Ut("w","arrowup")-Ut("s","arrowdown")+$,Ct=Di(mt,At);let zt=0;if(yt-=tt,it-=tt,Ct>.07){const Zt=(je(X)*At+pn(X)*mt)/Ct,te=(-pn(X)*At+je(X)*mt)/Ct;zt=(Ut("shift")||Di(W,$)>.88?4.2:2.5)*ys(1,Ct),ro(g,Ka(Zt,te),tt),wt(f.x+Zt*zt*tt,f.z+te*zt*tt),it=0}else it>0&&ro(g,-X,tt);d.update(ut,tt,{speed:zt,mood:it>1.96?"collar":it>0?"pose":yt>0?"collar":"idle"}),_.update(ut,tt,{speed:vt,mood:vt?"idle":it>0&&it<1.84?"grin":st%6<1.1?"wave":"idle"});const Dt=G*pn(rt),ht=Ze(ys(it,2.25-it)*3,0,1),N=O?1.08-.55*ht:1.32-.36*ht,pt=tr(f.x-Dt*je(X)+N*pn(X),1.28+G*je(rt),f.z+Dt*pn(X)+N*je(X)),xt=tr(f.x,1.34,f.z);for(const Zt of u.obstacles){const te=pt.x-f.x,ae=pt.z-f.z,Jt=Zt.x-f.x,ge=Zt.z-f.z,ce=Ze((te*Jt+ae*ge)/(te*te+ae*ae),0,1),Ge=Di(Jt-te*ce,ge-ae*ce);if(Ge<Zt.r+.1&&ce>.01){const Xs=ce-Math.sqrt((Zt.r+.1)**2-Ge**2)/Di(te,ae);pt.lerp(xt,1-Ze(Xs,.19,1))}}pt.y=Wn(1.64,pt.y),o.position.copy(pt),o.lookAt(f.x+.52*je(X)+.53*N*pn(X),1.15,f.z-.52*pn(X)+.53*N*je(X)),o.clearViewOffset(),o.fov=O?64:50,o.updateProjectionMatrix(),o.updateMatrixWorld();const Rt=M.clone();Rt.y=2.21,Rt.project(o);const Lt=Rt.z<1&&Rt.z>0&&so(Rt.x)<.94&&Rt.y<.77&&Rt.y>-.77,Qt=rr(Ii(f,M)-X);t(Lt,Ze(y*(Lt?.5+.5*Rt.x:Qt>=0?.945:.055),32,y-32),Ze(A*(Lt?.5-.5*Rt.y:.5),ys(A*.34,116),A-65),f.distanceTo(M),ct>.05,Qt)}function lt(tt){const ct=q==="menu",vt=q==="end",mt=q==="ask",At=ct||vt;gt+=tt;let Ct,zt=0;if(ct){const ce=gt%10;if(Ct=[ce<3.6?"smug":ce<5.9?"pose":ce<7.25?"collar":ce<8.65?"idle":"smug",ce<3.55?"grin":ce<5.2?"glasses":ce<6.9?"shy":ce<8.23?"cold":"grin"],dt){const Ge=dt.time+=tt,Xs=dt.first===d;zt=1-sr(-Ge*6),zt*=Ze((3.55-Ge)*2,0,1),Ct=Xs?[Ge<.24?"idle":Ge<1.95?"pose":"smug",Ge<.68?"glasses":"grin"]:[Ge<.58?"smug":Ge<1.85?"shock":"collar",Ge<.32?"cold":"grin"],Ge>=3.55&&(dt=null,gt=0)}}else vt?Ct=No[Pt].mood:mt?Ct=[["smug","pose","collar","shock","shy"][K],["glasses","smug","shy","cold","love"][K]]:Ct=Ki[K].opts[D.answers[K]].slice(4,6);const Dt=!At&&st>.1&&st<3.5,ht=vt&&Pt===0?tr(0,.89,4.62):null,N=Ze(st*1.45,0,1);d.update(ut,tt,{mood:Ct[0],look:At?.13:.1,talk:!1,handTarget:ht,handWeight:N}),_.update(ut,tt,{mood:Ct[1],look:At?.02:-.12,talk:Dt,handTarget:ht,handWeight:N});const pt=f.clone().lerp(M,.5),xt=je(ut*.51)*.019,Rt=j+xt,Lt=ct?O?.49:.653:vt&&!O?L?.728:.686:.5,Qt=ct?O?Wn(2.7,1.88/U):Wn(1.64,3.13/U):vt?O?Wn(3,1.96/U):Wn(1.84,(L?3.52:3.3)/U):O?Wn(3.06,2/U):Wn(1.97,2.68/U),Zt=ct?O?.46:.43:vt?O?.3:.387:O?.31:L?.319:.335,te=Qt*(1+sr(-st*4)*.045)*(1+zt*(O?.078:.061)),ae=ct?43:O?54:42,Jt=te/(2*Math.tan(ae*Ss/360)),ge=1.685;o.position.set(pt.x+je(Rt)*Jt,ge-(ct?.1:.018)+je(ut*.7)*.016,pt.z+pn(Rt)*Jt),o.lookAt(pt.x,ge,pt.z),o.fov=ae,o.setViewOffset(y,A,(.5-Lt)*y,(.5-Zt)*A,y,A),o.updateProjectionMatrix()}function jt(tt){if(requestAnimationFrame(jt),document.hidden||nt){Et=tt;return}const ct=Ze((tt-Et)/1e3,.001,.1);Et=tt,ut+=ct,st+=ct,z()?Bt(ct):lt(ct);const vt=q==="menu"||q==="end"&&Pt<=1||q==="reply"&&Ki[K].opts[D.answers[K]][1]>0;p(f,M,q,j,st,vt),u.update(ut,ct,o),a.render(r,o)}return St(null),requestAnimationFrame(jt),{change:St,straighten:ot,canTalk:()=>z()&&M.distanceTo(_t)<.05&&f.distanceTo(M)<2.12,moving:()=>M.distanceTo(_t)>=.05,save:()=>[f.x,f.z,M.x,M.z,X,rt,G,m.rotation.y],pause(tt){nt=tt,et()},quality(tt){s=tt,I()},release:et,pose:b}}const Kg={heart:'<path d="M12 21C7 17 2 13 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 5-5 9-10 13" fill="#ff506f"/><path d="M5 8q.3-2 2-2" stroke="#fff" stroke-width="1.5"/>',play:'<path d="m6 3 15 9-15 9z" fill="#5ad5b5"/>',crown:'<path d="M4 17 2 5l5 5 5-8 5 8 5-5-2 12zM5 20h14" fill="#ffcb45"/><path d="m12 10-1.5 2 1.5 2 1.5-2z" fill="#fa5574" stroke-width="1"/>',book:'<path d="M2 4q5-2 10 2 5-4 10-2v15q-6-1-10 2-4-3-10-2Z" fill="#ffa079"/><path d="M12 6v15M5 8l4 1m-4 3 4 1m6-4 4-1m-4 5 4-1"/>',gear:'<path fill="#90d8ea" d="m10 2-1 3-2 1-3-1-2 4 2 2v2l-2 2 2 4 3-1 2 1 1 3h4l1-3 2-1 3 1 2-4-2-2v-2l2-2-2-4-3 1-2-1-1-3Z"/><circle fill="#fffaed" cx="12" cy="12" r="3.5"/>',star:'<path d="m12 1 3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#ffdc67"/>',sound:'<path fill="#ff9d7a" d="M3 9h4l6-5v16l-6-5H3Z"/><path d="M16 8q4 4 0 8m3-11q6 7 0 14"/>',muted:'<path d="M3 9h4l6-5v16l-6-5H3Z" fill="#fff"/><path d="m16 9 6 6m0-6-6 6"/>',ghost:'<path fill="#c19bff" d="M3 21V11a9 9 0 0 1 18 0v10l-5-3-4 3-4-3Z"/><path d="M8 10l1 1m7-1-1 1" stroke-width="2.7"/>',help:'<path d="M7 8C6 1 18 1 17 8c0 4-5 3-5 7" stroke-width="3"/><circle cx="12" cy="20" r="1" fill="currentColor"/>',full:'<path d="M3 9V4h6m6 0h6v5m0 6v5h-6m-6 0H3v-5" stroke-width="2.6"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16" stroke-width="3"/>',x:'<path d="m5 5 14 14M19 5 5 19" stroke-width="3"/>',home:'<path d="M2 11 12 2l10 9h-3v10h-5v-7h-4v7H5V11Z" fill="#ffa47d"/>',pin:'<path d="M12 22Q4 15 4 10a8 8 0 1 1 16 0q0 5-8 12z" fill="#ff7396"/><circle cx="12" cy="10" r="3" fill="#fff"/>',undo:'<path d="m8 3-6 6 6 6V11h6q7 0 4 6-1 2-5 2h-1q7 3 10-3 2-9-8-9H8Z" fill="#ff8aaa"/>',chat:'<path d="M3 3h18v15h-9l-6 4v-4H3z" fill="#fff6da"/><path d="M7 10h.1m4.8 0h.2m4.8 0h.2" stroke-width="2.8"/>',next:'<path d="m8 4 8 8-8 8" stroke-width="3"/>'},hn=n=>'<svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" fill="none" aria-hidden="true">'+Kg[n]+"</svg>";function Qg(){document.querySelectorAll("[data-i]").forEach(n=>n.innerHTML=hn(n.dataset.i))}const t_=""+new URL("garden-Bz2cW7Rr.mp3",import.meta.url).href,ie=n=>document.getElementById(n),Pe=(n,t)=>ie(n).hidden=!t,_n=(n,t)=>ie(n).textContent=t,Fe=(n,t)=>ie(n).addEventListener("click",t),fr=new Audio(t_);fr.loop=!0;fr.volume=.38;const Hh="heart-recall-v2";let Qi={};try{Qi=JSON.parse(localStorage.getItem(Hh))||{}}catch{}let In=qg(Qi.draft)?Qi.draft:null,hi=new Set(Array.isArray(Qi.found)?Qi.found.filter(n=>Number.isInteger(n)&&n>=0&&n<=3):[]),ui=Qi.sound!==!1,Ls=Qi.quality!==!1,ne=null,Sn,Vl,kh=0,Qa=!1,Vh=!1;const ze=ie("panel");function Fo(){try{localStorage.setItem(Hh,JSON.stringify({draft:In,found:[...hi],sound:ui,quality:Ls}))}catch{Vh=!0}}function dr(){ne&&ne.stage!=="end"&&(In={...ne,answers:ne.answers.slice(),location:ne.stage==="walk"?Sn.save():null},Fo())}function is(n,t=2250){clearTimeout(Vl),_n("toast",n),ie("toast").classList.toggle("on",!!n),n&&(Vl=setTimeout(()=>is(""),t))}function Oo(){ie("sound").innerHTML=hn(ui?"sound":"muted"),ie("sound").title=ui?"关闭音乐":"打开音乐",ie("sound").setAttribute("aria-pressed",String(ui)),ui&&!document.hidden&&Qa?fr.paused&&fr.play().catch(()=>{}):fr.pause()}function Wh(){ui=!ui,Qa=!0,Oo(),Fo()}function Ws(n,t){Sn.pause(!0),ze.querySelector("h2").textContent=n,ie("content").replaceChildren();for(const e of t)typeof e=="string"?ie("content").insertAdjacentHTML("beforeend",e):ie("content").append(e);ze.open||ze.showModal(),ze.scrollTop=0,ie("close").focus({preventScroll:!0})}function Fn(){ze.close(),Sn.pause(!1)}ze.addEventListener("cancel",n=>{n.preventDefault(),Fn()});ze.addEventListener("click",n=>{if(n.target===ze){const{top:t,bottom:e,left:i,right:s}=ze.getBoundingClientRect();(n.clientX<i||n.clientX>s||n.clientY<t||n.clientY>e)&&Fn()}});function Qe(n,t,e=""){const i=document.createElement("button");return i.innerHTML=n,i.className=e,i.onclick=t,i}function qi(n,...t){const e=document.createElement("div");return e.className=n,e.append(...t),e}function Xh(){Ws("庭院漫游指南",["<article><h3>"+hn("pin")+"找到天王</h3>跟着爱心走近天王，等她停下再互动。点爱心或上方地名可转向她。每次聊完，她都会换个地方等你。</article>","<article><h3>"+hn("play")+"电脑与手机</h3>电脑用 <b>WASD</b> 或方向键移动，按住 <b>Shift</b> 跑步。拖动转向，滚轮调远近，<b>E</b> 互动，<b>F</b> 找人，<b>Q</b> 摆姿势。<br>手机用左下摇杆，推到底奔跑。右侧滑动转向，点「互动」对话。轻点刀疤男可以耍宝。</article>","<article><h3>"+hn("undo")+"一次心动撤回</h3>每局能重选一次。最后一句说出口后，点「查看结局」之前还能反悔。好感度和精神污染共同决定四种结局。</article>",qi("actions",Qe("知道了",Fn,"main"))])}function e_(){Ws("角色档案",["<article><h3>"+hn("heart")+"刀疤男 · 23 岁</h3>王国见习邮差，负责把信送到，顺便把自己也送到。每次碰壁先整理领巾，声称是墙主动靠近的。<small>口头禅　「我没迷路。我在等你来指路。」</small></article>","<article><h3>"+hn("crown")+"哥布林天王5.0 · 25 岁</h3>掌管樱花庭院的女王。拒绝过四次王室相亲，刚更新了第五版择偶标准。表情管理满分，耳朵保密性为零。<small>未公开条款　「来信的人最好亲自送。」</small></article>","<small>回到主菜单，点一点两位主角，看看谁先绷不住。</small>",qi("actions",Qe("收起档案",Fn))])}function n_(){Ws("结局图鉴　"+hi.size+" / 4",No.map((n,t)=>"<article><h3>"+hn(hi.has(t)?["heart","crown","book","ghost"][t]:"star")+(hi.has(t)?n.name:n.kind+"结局 · 未解锁")+"</h3>"+(hi.has(t)?n.body:"<small>"+n.hint+"</small>")+"</article>"))}function So(){Ws("游戏设置",[qi("row","背景音乐",Qe(ui?"已开启":"已关闭",()=>{Wh(),So()})),qi("row","画质",Qe(Ls?"高清 · 开启阴影":"流畅 · 关闭阴影",()=>{Ls=!Ls,Sn.quality(Ls),Fo(),So()})),"<article><small>"+(Vh?"浏览器限制了本地存档，本次游玩仍可继续。":"剧情和已解锁结局保存在当前浏览器。")+" 如果画面卡顿，可以切换到流畅模式。</small></article>",qi("actions",Qe("完成",Fn,"main"))])}function Wl(){Ws("暂停一下",[qi("stack",Qe("继续游戏",Fn,"main"),Qe("玩法说明",Xh),Qe("游戏设置",So),Qe("保存并回主菜单",()=>{dr(),Fn(),tc()}))])}function tc(){ne=null,is(""),Sn.change(null),Pe("menu",!0),Pe("tools",!0),Pe("stats",!1),Pe("pause",!1),Pe("walk",!1),Pe("dialog",!1),Pe("ending",!1),Pe("resume",!!In),ie("start").classList.toggle("main",!In),ie("start").innerHTML=hn("heart")+(In?"重新开始":"开始游戏"),_n("count",hi.size+"/4")}function oo(n){ze.open&&Fn(),ne=n?Xg():{...In,answers:In.answers.slice()},Qa=!0,Oo(),Cr(n?null:ne.location||!0),n&&is(matchMedia("(pointer:coarse)").matches?"左手推摇杆，右手滑动转向，靠近天王再互动":"走到爱心下方，靠近天王按 E 互动",2900)}function Xl(){if(!(ne?.stage!=="walk"||ze.open)){if(!Sn.canTalk()){Sn.straighten(),is(Sn.moving()?"她在前面等你，跟上去吧！":"再靠近一点，她可不想隔空喊话。",1600);return}ne.stage="ask",Cr()}}function qh(n){!ne||ze.open||!Yg(ne,n)||(Cr(),kh=performance.now()+410)}function Yh(){!ne||ze.open||performance.now()<kh||!jg(ne)||Cr()}function ql(){!ne||ze.open||!Zg(ne)||(Cr(),is("「你撤回了，本王又没失忆。」",2e3))}function i_(){const n=$a(ne.answers);for(const[t,e]of[["aff",n.affection],["chaos",n.chaos]])_n(t+"Text",e),ie(t).style.width=e+"%";return Pe("back",!!ne.answers.length&&!ne.used),n}function Cr(n){is(""),document.activeElement instanceof HTMLElement&&document.activeElement.blur();const{answers:t,stage:e}=ne,i=t.length-+(e==="reply"||e==="end"),s=Ki[i],r=i_();if(Sn.change(ne,n),Pe("menu",!1),Pe("stats",e!=="end"),Pe("walk",e==="walk"),Pe("dialog",e==="ask"||e==="reply"),Pe("ending",e==="end"),Pe("pause",e!=="end"),e==="walk")_n("task",s.place+" · 找到天王"),_n("rounds",i+1+" / 5"),ie("interact").classList.remove("near"),jh(!0);else if(e==="end"){const o=Ja(r.affection,r.chaos),a=No[o];_n("endType",a.kind+"结局"+(hi.has(o)?"":" · 新解锁")),_n("endName",a.name),_n("story",a.body),_n("endStats","好感度 "+r.affection+"　·　精神污染 "+r.chaos),hi.add(o),In=null,Fo()}else{const o=e==="ask";_n("who","哥布林天王5.0"),_n("chapter","第 "+(i+1)+" 幕　·　"+s.title);const a=s.opts[t[i]],c=$a(t.slice(0,-1));_n("line",o?s.ask:a[3]);const l=h=>h>0?"+"+h:String(h);ie("changes").innerHTML=o?"":"<b>"+hn("heart")+"好感度 "+l(r.affection-c.affection)+"</b><b>"+hn("ghost")+"精神污染 "+l(r.chaos-c.chaos)+"</b>",ie("choices").replaceChildren(...o?s.opts.map(([h],u)=>Qe("<b>"+(u+1)+"</b>"+h,()=>qh(u))):[Qe((i===4?"查看结局":"去"+Ki[i+1].place)+hn("next"),Yh,"main")])}dr()}let Zh=!1;function jh(n){Zh=n,ie("pin").classList.toggle("off",n),ie("pin").firstElementChild.innerHTML=hn(n?"next":"heart")}function s_(n,t,e,i,s,r){const o=ie("pin");n===Zh&&jh(!n),o.style.left=t+"px",o.style.top=e+"px",o.style.setProperty("--arrow",n||r>=0?"0deg":"180deg");const a=!s&&i<2.12;o.lastElementChild.textContent=a?"天王":i.toFixed(1)+" m",ie("interact").classList.toggle("near",a)}function r_(){Fe("start",()=>{In?Ws("重新开始？",["<p>这会替换当前进度。已经解锁的结局会保留。</p>",qi("actions",Qe("先等等",Fn),Qe("重新开始",()=>oo(!0),"main"))]):oo(!0)}),Fe("resume",()=>{In&&oo(!1)}),Fe("profiles",e_),Fe("gallery",n_),Fe("settings",So),Fe("sound",Wh),Fe("pause",Wl),Fe("close",Fn),Fe("help",Xh),Fe("back",ql),Fe("interact",Xl),Fe("pin",Sn.straighten),Fe("quest",Sn.straighten),Fe("again",()=>oo(!0)),Fe("home",tc),Pe("full",!!document.fullscreenEnabled),Fe("full",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{is("当前窗口不支持全屏")}}),addEventListener("keydown",n=>{if(n.repeat||ze.open||!ne||n.ctrlKey||n.altKey||n.metaKey)return;const t=n.key.toLowerCase();t==="escape"&&ne.stage!=="end"?(n.preventDefault(),Wl()):t==="e"&&ne.stage==="walk"?Xl():t==="r"?ql():t>="1"&&t<="3"&&t.length===1&&ne.stage==="ask"?qh(+t-1):(t==="enter"||t===" "||t==="e")&&ne.stage==="reply"&&document.activeElement.tagName!=="BUTTON"&&(n.preventDefault(),Yh())}),addEventListener("pagehide",dr),document.addEventListener("visibilitychange",()=>{document.hidden&&dr(),Oo()}),setInterval(()=>{ne?.stage==="walk"&&!ze.open&&dr()},2500)}Qg();try{Sn=$g({root:ie("game"),marker:s_,stick:ie("joystick"),stickPad:ie("joystick").firstElementChild,quality:Ls}),r_(),tc(),Oo(),requestAnimationFrame(()=>Pe("loading",!1))}catch(n){console.error(n),ie("loading").innerHTML="<b>庭院没能打开</b><p>请在支持 WebGL 的浏览器中启用硬件加速。</p>",ie("loading").append(Qe("重新载入",()=>location.reload()))}
